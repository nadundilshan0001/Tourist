import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { createClient } from '@/lib/supabase/server';
import { tripRequestSchema, type TripRequestInput } from '@/lib/validations';
import { PLACE_BY_SLUG } from '@/lib/data/destinations';
import { INTERESTS, TRANSPORT_OPTIONS, TRAVEL_STYLES, comfortFromBudget } from '@/lib/data/trip-options';
import { optimiseRoute } from '@/lib/route';

function nightsBetween(a: string, b: string) {
  return Math.max(1, Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86_400_000));
}

function isRealKey(v?: string) {
  return !!v && !v.includes('placeholder') && !v.includes('your_') && !v.includes('your-');
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function summaryRows(d: TripRequestInput) {
  const travellers = d.adults + d.children;
  const nights = nightsBetween(d.arrival_date, d.departure_date);
  const route = optimiseRoute(d.destinations_of_interest);
  const label = <T extends { value: string; label: string }>(list: readonly T[], v: string) =>
    list.find((x) => x.value === v)?.label ?? v;

  return [
    ['Name', d.name],
    ['Email', d.email],
    ['WhatsApp', d.whatsapp || '—'],
    ['Country', d.country || '—'],
    ['Dates', `${d.arrival_date} → ${d.departure_date} (${nights} nights)`],
    ['Travellers', `${d.adults} adult(s), ${d.children} child(ren)`],
    ['Total budget', `USD ${d.total_budget.toLocaleString()} (≈ USD ${Math.round(d.total_budget / travellers).toLocaleString()} per person)`],
    [
      'Places',
      route.length
        ? route.map((s) => PLACE_BY_SLUG[s]?.name ?? s).join(' → ') + (d.suggest_destinations ? ' (+ open to suggestions)' : '')
        : 'Please suggest',
    ],
    ['Interests', d.interests.map((i) => label(INTERESTS, i)).join(', ')],
    ['Travel style', label(TRAVEL_STYLES, d.travel_style)],
    ['Transport', label(TRANSPORT_OPTIONS, d.transport_preference)],
    ['Based on itinerary', d.itinerary || '—'],
    ['Notes', d.notes || '—'],
  ] as const;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body' }, { status: 400 });
  }

  const parsed = tripRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Please check the highlighted fields', issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const d = parsed.data;
  // Honeypot filled → pretend success, store nothing
  if (d._honey) return NextResponse.json({ ok: true });

  const travellers = d.adults + d.children;
  const nights = nightsBetween(d.arrival_date, d.departure_date);
  const perPerson = d.total_budget / travellers;
  const comfort = comfortFromBudget(perPerson / nights);

  let stored = false;
  let emailed = false;
  const errors: string[] = [];

  // 1. Persist to Supabase (requires migrations 0001 + 0002)
  const supabase = await createClient();
  if (supabase) {
    const { error } = await supabase.from('trip_requests').insert({
      name: d.name,
      email: d.email,
      whatsapp: d.whatsapp || null,
      country: d.country || null,
      arrival_date: d.arrival_date,
      departure_date: d.departure_date,
      adults: d.adults,
      children: d.children,
      total_budget: d.total_budget,
      budget_per_person: Math.round(perPerson),
      currency: d.currency,
      interests: d.interests,
      comfort_level: comfort,
      travel_style: d.travel_style,
      transport_preference: d.transport_preference,
      destinations_of_interest: d.destinations_of_interest,
      notes: [d.itinerary ? `Based on sample itinerary: ${d.itinerary}` : '', d.suggest_destinations ? 'Open to destination suggestions.' : '', d.notes ?? '']
        .filter(Boolean)
        .join('\n') || null,
    });
    if (error) errors.push(`supabase: ${error.message}`);
    else stored = true;
  }

  // 2. Notify the team by email
  const resendKey = process.env.RESEND_API_KEY;
  const adminEmail = process.env.ADMIN_EMAIL;
  if (isRealKey(resendKey) && adminEmail) {
    try {
      const resend = new Resend(resendKey);
      const rows = summaryRows(d)
        .map(
          ([k, v]) =>
            `<tr><td style="padding:6px 12px;font-weight:600;color:#0F1E2E;vertical-align:top">${k}</td><td style="padding:6px 12px;color:#334155">${escapeHtml(String(v))}</td></tr>`
        )
        .join('');
      const { error } = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || 'Budget Roam <onboarding@resend.dev>',
        to: adminEmail,
        replyTo: d.email,
        subject: `New trip request: ${d.name} · ${nights} nights · USD ${d.total_budget.toLocaleString()}`,
        html: `<div style="font-family:Inter,Arial,sans-serif"><h2 style="color:#0B4F8A">New Plan My Trip request</h2><table style="border-collapse:collapse">${rows}</table></div>`,
      });
      if (error) errors.push(`resend: ${error.message}`);
      else emailed = true;
    } catch (e) {
      errors.push(`resend: ${(e as Error).message}`);
    }
  }

  if (!supabase && !isRealKey(resendKey)) {
    // Nothing configured yet (local development). Log so the request isn't lost.
    console.warn('[enquiry] Supabase and Resend are not configured — request logged only:\n', summaryRows(d));
    return NextResponse.json({ ok: true, delivered: false });
  }

  if (!stored && !emailed) {
    console.error('[enquiry] Failed to deliver trip request', errors);
    return NextResponse.json(
      { ok: false, error: 'We could not send your request right now. Please try again or message us on WhatsApp.' },
      { status: 502 }
    );
  }

  if (errors.length) console.warn('[enquiry] Partial delivery', errors);
  return NextResponse.json({ ok: true, delivered: true });
}
