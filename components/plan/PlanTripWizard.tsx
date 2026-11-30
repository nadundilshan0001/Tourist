'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  MapPin,
  Minus,
  Plus,
  Sparkles,
  Wallet,
  User,
  Baby,
  type LucideIcon,
  Users,
  Compass,
  Send,
  MessageCircle,
} from 'lucide-react';
import RouteMap from '@/components/map/RouteMap';
import { PlacePicker, RouteStops } from '@/components/map/PlacePicker';
import PlanTripButton from '@/components/ui/PlanTripButton';
import { PLACE_BY_SLUG } from '@/lib/data/destinations';
import { ITINERARY_BY_SLUG } from '@/lib/data/itineraries';
import {
  INTERESTS,
  TRANSPORT_OPTIONS,
  TRAVEL_STYLES,
  comfortFromBudget,
  type InterestValue,
  type TransportValue,
  type TravelStyleValue,
} from '@/lib/data/trip-options';
import { optimiseRoute } from '@/lib/route';
import { cn } from '@/lib/utils';

const STEPS = [
  { key: 'when', label: 'Dates & travellers', icon: CalendarDays },
  { key: 'budget', label: 'Budget', icon: Wallet },
  { key: 'places', label: 'Places', icon: MapPin },
  { key: 'style', label: 'Style & transport', icon: Compass },
  { key: 'contact', label: 'Your details', icon: Send },
] as const;

const BUDGET_PRESETS = [1500, 3000, 5000, 8000, 12000];
const BUDGET_MIN = 300;
const BUDGET_MAX = 30000;

const TIER_INFO = {
  budget: { label: 'Budget explorer', color: '#16A34A', desc: 'Guesthouses, trains & buses, local eateries' },
  'mid-range': { label: 'Comfort', color: '#2E91D6', desc: '3–4 star hotels, private car, guided highlights' },
  premium: { label: 'Premium', color: '#8D153A', desc: 'Boutique villas, private guides, signature experiences' },
} as const;

type Errors = Partial<Record<string, string>>;

interface FormState {
  arrival: string;
  departure: string;
  adults: number;
  children: number;
  budget: number;
  places: string[];
  suggest: boolean;
  interests: InterestValue[];
  style: TravelStyleValue | '';
  transport: TransportValue | '';
  name: string;
  email: string;
  whatsapp: string;
  country: string;
  notes: string;
  honey: string;
  itinerary: string;
}

function initialState(sp: URLSearchParams): FormState {
  const list = (k: string) => (sp.get(k) ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const num = (k: string, fallback: number) => {
    const n = parseInt(sp.get(k) ?? '', 10);
    return Number.isFinite(n) && n > 0 ? n : fallback;
  };
  const interestValues = INTERESTS.map((i) => i.value) as string[];
  const styleValues = TRAVEL_STYLES.map((s) => s.value) as string[];
  const transportValues = TRANSPORT_OPTIONS.map((t) => t.value) as string[];
  const style = sp.get('style') ?? '';
  const transport = sp.get('transport') ?? '';
  const itinerary = sp.get('itinerary') ?? '';

  return {
    arrival: sp.get('arrival') ?? '',
    departure: sp.get('departure') ?? '',
    adults: Math.min(num('adults', 2), 50),
    children: 0,
    budget: Math.min(Math.max(num('budget', 3000), BUDGET_MIN), 1_000_000),
    places: list('places').filter((s) => PLACE_BY_SLUG[s]),
    suggest: false,
    interests: list('interests').filter((i) => interestValues.includes(i)) as InterestValue[],
    style: (styleValues.includes(style) ? style : '') as TravelStyleValue | '',
    transport: (transportValues.includes(transport) ? transport : '') as TransportValue | '',
    name: '',
    email: '',
    whatsapp: '',
    country: '',
    notes: '',
    honey: '',
    itinerary: ITINERARY_BY_SLUG[itinerary] ? itinerary : '',
  };
}

function nightsBetween(a: string, b: string) {
  if (!a || !b) return 0;
  const n = Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86_400_000);
  return n > 0 ? n : 0;
}

export default function PlanTripWizard() {
  const sp = useSearchParams();
  const [form, setForm] = useState<FormState>(() => initialState(new URLSearchParams(sp.toString())));
  const [today] = useState(() => new Date().toISOString().slice(0, 10));
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [serverError, setServerError] = useState('');

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const route = useMemo(() => optimiseRoute(form.places), [form.places]);
  const suggestedNights = Math.max(route.length * 2 - 1, 1);
  const nights = nightsBetween(form.arrival, form.departure);
  const travellers = form.adults + form.children;
  const perPerson = travellers ? form.budget / travellers : 0;
  const perDay = nights ? perPerson / nights : 0;
  const tier = comfortFromBudget(perDay || perPerson / 7);
  const sourceItinerary = form.itinerary ? ITINERARY_BY_SLUG[form.itinerary] : null;

  const togglePlace = (slug: string) =>
    set('places', form.places.includes(slug) ? form.places.filter((s) => s !== slug) : [...form.places, slug]);
  const toggleInterest = (v: InterestValue) =>
    set('interests', form.interests.includes(v) ? form.interests.filter((s) => s !== v) : [...form.interests, v]);

  const validate = (s: number): Errors => {
    const e: Errors = {};
    if (s === 0) {
      if (!form.arrival) e.arrival = 'When do you land?';
      if (!form.departure) e.departure = 'When do you fly home?';
      if (form.arrival && form.departure && nights <= 0) e.departure = 'Departure must be after arrival';
      if (form.adults < 1) e.adults = 'At least one adult';
    }
    if (s === 1 && (!form.budget || form.budget < 100)) e.budget = 'Please enter your total budget';
    if (s === 2 && !form.places.length && !form.suggest) e.places = 'Pick at least one place — or let us suggest';
    if (s === 3) {
      if (!form.interests.length) e.interests = 'Choose at least one interest';
      if (!form.style) e.style = 'Choose a travel style';
      if (!form.transport) e.transport = 'Choose how you’d like to get around';
    }
    if (s === 4) {
      if (form.name.trim().length < 2) e.name = 'Please tell us your name';
      if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = 'A valid email so we can send your itinerary';
    }
    return e;
  };

  const go = (to: number) => {
    if (to > step) {
      for (let s = step; s < to; s++) {
        const e = validate(s);
        if (Object.keys(e).length) {
          setErrors(e);
          setDir(1);
          setStep(s);
          return;
        }
      }
    }
    setDir(to > step ? 1 : -1);
    setStep(to);
    setErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submit = async () => {
    for (let s = 0; s < STEPS.length; s++) {
      const e = validate(s);
      if (Object.keys(e).length) {
        setErrors(e);
        setDir(s > step ? 1 : -1);
        setStep(s);
        return;
      }
    }
    setStatus('sending');
    setServerError('');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          whatsapp: form.whatsapp || undefined,
          country: form.country || undefined,
          arrival_date: form.arrival,
          departure_date: form.departure,
          adults: form.adults,
          children: form.children,
          total_budget: form.budget,
          currency: 'USD',
          interests: form.interests,
          travel_style: form.style,
          transport_preference: form.transport,
          destinations_of_interest: route,
          suggest_destinations: form.suggest,
          itinerary: form.itinerary || undefined,
          notes: form.notes || undefined,
          _honey: form.honey || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setServerError(data.error ?? 'Something went wrong. Please try again.');
        setStatus('error');
        return;
      }
      setStatus('done');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setServerError('Network error — please check your connection and try again.');
      setStatus('error');
    }
  };

  if (status === 'done') return <SuccessScreen name={form.name} />;

  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '94771234567';

  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
      <div>
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between gap-1 sm:gap-2">
            {STEPS.map((s, i) => {
              const done = i < step;
              const current = i === step;
              const Icon = s.icon;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => go(i)}
                  className="group flex-1 flex flex-col items-center gap-2 min-w-0"
                  aria-current={current ? 'step' : undefined}
                >
                  <span
                    className={cn(
                      'relative w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-500',
                      current && 'bg-linear-to-br from-saffron to-lanka-orange text-primary-900 shadow-lg shadow-lanka-orange/30 scale-110',
                      done && 'bg-primary-900 text-saffron',
                      !current && !done && 'bg-white text-primary-900/40 border border-primary-900/10'
                    )}
                  >
                    {done ? <Check size={18} strokeWidth={3} /> : <Icon size={18} />}
                    {current && <span className="absolute inset-0 rounded-full border-2 border-saffron animate-ping opacity-40" />}
                  </span>
                  <span
                    className={cn(
                      'hidden sm:block text-[11px] font-bold uppercase tracking-wider truncate max-w-full',
                      current ? 'text-primary-900' : 'text-primary-900/40'
                    )}
                  >
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="relative h-1.5 rounded-full bg-primary-900/10 mt-4 overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{ background: 'linear-gradient(90deg,#FFBE29,#E57200,#8D153A)' }}
              animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            />
          </div>
          <p className="sm:hidden mt-3 text-sm font-semibold text-primary-900">
            Step {step + 1} of {STEPS.length}: {STEPS[step].label}
          </p>
        </div>

        {sourceItinerary && (
          <div className="mb-6 flex items-center gap-3 rounded-2xl bg-saffron/15 border border-saffron/40 px-4 py-3 text-sm text-primary-900">
            <Sparkles size={16} className="text-lanka-orange shrink-0" />
            <span>
              Starting from our <strong>{sourceItinerary.title}</strong> sample itinerary — change anything you like.
            </span>
          </div>
        )}

        {/* Step card */}
        <div className="relative rounded-[2rem] bg-white shadow-[0_30px_80px_-30px_rgba(15,30,46,0.35)] border border-primary-900/5 p-6 sm:p-10 overflow-hidden min-h-[480px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60, filter: 'blur(4px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: dir * -60, filter: 'blur(4px)' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {step === 0 && (
                <StepShell title="When are you coming?" subtitle="Your arrival and departure dates, and who’s travelling.">
                  <div className="grid sm:grid-cols-2 gap-5 mb-6">
                    <Field label="Arrival date" error={errors.arrival}>
                      <input
                        type="date"
                        min={today}
                        value={form.arrival}
                        onChange={(e) => set('arrival', e.target.value)}
                        className="input-field"
                      />
                    </Field>
                    <Field label="Departure date" error={errors.departure}>
                      <input
                        type="date"
                        min={form.arrival || today}
                        value={form.departure}
                        onChange={(e) => set('departure', e.target.value)}
                        className="input-field"
                      />
                    </Field>
                  </div>
                  <AnimatePresence>
                    {nights > 0 && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mb-8 overflow-hidden"
                      >
                        <div className="flex items-center gap-3 rounded-2xl bg-primary-50 px-5 py-4">
                          <span className="font-display text-4xl font-bold text-primary-900">{nights}</span>
                          <span className="text-sm text-primary-900/70">
                            nights in paradise
                            {nights < 5 && ' — short but sweet!'}
                            {nights >= 5 && nights < 10 && ' — perfect for the highlights.'}
                            {nights >= 10 && nights < 16 && ' — time to see the whole island.'}
                            {nights >= 16 && ' — the full Sri Lankan experience.'}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <p className="label mb-3">Number of travellers</p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Stepper label="Adults" hint="Age 12+" value={form.adults} min={1} onChange={(v) => set('adults', v)} />
                    <Stepper label="Children" hint="Under 12" value={form.children} min={0} onChange={(v) => set('children', v)} />
                  </div>
                  <div className="mt-4 flex gap-1 flex-wrap" aria-hidden>
                    {Array.from({ length: Math.min(travellers, 20) }).map((_, i) => (
                      <motion.span
                        key={i}
                        initial={{ scale: 0, y: 10 }}
                        animate={{ scale: 1, y: 0 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-50 text-primary-700"
                      >
                        {i < form.adults ? <User size={16} /> : <Baby size={16} />}
                      </motion.span>
                    ))}
                    {travellers > 20 && <span className="text-sm text-text-muted self-center">+{travellers - 20}</span>}
                  </div>
                </StepShell>
              )}

              {step === 1 && (
                <StepShell title="What’s your total budget?" subtitle="For the whole group, in US dollars — excluding international flights.">
                  <Field label="Total budget (USD)" error={errors.budget}>
                    <div className="flex items-center gap-3 rounded-2xl border-2 border-primary-900/10 focus-within:border-saffron px-5 py-3 transition-colors">
                      <span className="font-display text-3xl text-primary-900/40">$</span>
                      <input
                        inputMode="numeric"
                        value={form.budget ? form.budget.toLocaleString('en-US') : ''}
                        onChange={(e) => set('budget', parseInt(e.target.value.replace(/[^0-9]/g, '') || '0', 10))}
                        className="w-full font-display text-4xl md:text-5xl font-bold text-primary-900 outline-none bg-transparent"
                        aria-label="Total budget in US dollars"
                      />
                      <span className="text-sm font-bold text-primary-900/40">USD</span>
                    </div>
                  </Field>

                  <input
                    type="range"
                    min={BUDGET_MIN}
                    max={BUDGET_MAX}
                    step={100}
                    value={Math.min(Math.max(form.budget, BUDGET_MIN), BUDGET_MAX)}
                    onChange={(e) => set('budget', parseInt(e.target.value, 10))}
                    className="w-full mt-6 accent-lanka-orange h-2 cursor-pointer"
                    aria-label="Budget slider"
                  />
                  <div className="flex justify-between text-xs text-text-muted mt-1">
                    <span>${BUDGET_MIN.toLocaleString()}</span>
                    <span>${BUDGET_MAX.toLocaleString()}+</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-5">
                    {BUDGET_PRESETS.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => set('budget', b)}
                        className={cn(
                          'px-4 py-2 rounded-full text-sm font-semibold border transition-all',
                          form.budget === b
                            ? 'bg-primary-900 text-white border-primary-900'
                            : 'border-primary-900/15 text-primary-900 hover:border-primary-900/40'
                        )}
                      >
                        ${b.toLocaleString()}
                      </button>
                    ))}
                  </div>

                  <div className="grid sm:grid-cols-3 gap-3 mt-8">
                    <Stat label="Per person" value={`$${Math.round(perPerson).toLocaleString()}`} />
                    <Stat label="Per person / day" value={nights ? `$${Math.round(perDay).toLocaleString()}` : '—'} />
                    <motion.div
                      key={tier}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="rounded-2xl p-4 text-white"
                      style={{ background: TIER_INFO[tier].color }}
                    >
                      <p className="text-[11px] font-bold uppercase tracking-wider opacity-80">Comfort level</p>
                      <p className="font-display text-xl font-bold">{TIER_INFO[tier].label}</p>
                      <p className="text-xs opacity-85 mt-1">
                        {nights ? TIER_INFO[tier].desc : 'Estimated for a 7-night trip — add your dates for accuracy'}
                      </p>
                    </motion.div>
                  </div>
                </StepShell>
              )}

              {step === 2 && (
                <StepShell title="Where do you want to go?" subtitle="Tick places in the list or click them on the map. We’ll arrange them in a practical order from the airport.">
                  <div className="grid md:grid-cols-2 gap-6 items-start">
                    <div>
                      <PlacePicker selected={form.places} onToggle={togglePlace} onClear={() => set('places', [])} />
                      <label className="mt-5 flex items-start gap-3 rounded-2xl bg-sand px-4 py-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.suggest}
                          onChange={(e) => set('suggest', e.target.checked)}
                          className="mt-1 w-4 h-4 accent-lanka-orange"
                        />
                        <span className="text-sm text-primary-900">
                          <strong>Not sure yet?</strong> Let our local experts suggest places that match your interests.
                        </span>
                      </label>
                      {errors.places && <ErrorText>{errors.places}</ErrorText>}
                      {route.length > 0 && nights > 0 && suggestedNights > nights && (
                        <p className="mt-4 text-xs text-lanka-orange font-semibold">
                          Heads up: {route.length} stops usually need ~{suggestedNights} nights. We’ll help you balance it.
                        </p>
                      )}
                    </div>
                    <div className="space-y-4">
                      <RouteMap
                        stops={route}
                        selected={form.places}
                        onToggle={togglePlace}
                        showAllPlaces
                        className="mx-auto h-[480px] w-full max-w-[360px]"
                      />
                      <div className="rounded-xl border border-gray-200 p-4">
                        <p className="mb-2 text-sm font-semibold text-gray-900">Your route</p>
                        <RouteStops stops={route} onRemove={togglePlace} />
                      </div>
                    </div>
                  </div>
                </StepShell>
              )}

              {step === 3 && (
                <StepShell title="How do you like to travel?" subtitle="Your interests, travel style and preferred transport.">
                  <p className="label">Travel interests <span className="text-text-muted font-normal">(choose any)</span></p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 mb-2">
                    {INTERESTS.map((it) => {
                      const on = form.interests.includes(it.value);
                      return (
                        <motion.button
                          type="button"
                          key={it.value}
                          whileHover={{ y: -3 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => toggleInterest(it.value)}
                          aria-pressed={on}
                          className={cn(
                            'relative rounded-2xl border-2 px-3 py-4 text-center transition-colors',
                            on ? 'border-lanka-orange bg-saffron/10' : 'border-primary-900/8 hover:border-primary-900/20'
                          )}
                        >
                          {on && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-lanka-orange text-white flex items-center justify-center"
                            >
                              <Check size={12} strokeWidth={3} />
                            </motion.span>
                          )}
                          <it.icon size={24} strokeWidth={1.75} className={cn('mx-auto mb-2', on ? 'text-lanka-orange' : 'text-primary-700')} />
                          <span className="block text-xs font-semibold text-primary-900 leading-tight">{it.label}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                  {errors.interests && <ErrorText>{errors.interests}</ErrorText>}

                  <p className="label mt-8">Preferred travel style</p>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-2">
                    {TRAVEL_STYLES.map((s) => (
                      <ChoiceCard
                        key={s.value}
                        selected={form.style === s.value}
                        onClick={() => set('style', s.value)}
                        icon={s.icon}
                        title={s.label}
                        desc={s.desc}
                      />
                    ))}
                  </div>
                  {errors.style && <ErrorText>{errors.style}</ErrorText>}

                  <p className="label mt-8">Getting around</p>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {TRANSPORT_OPTIONS.map((t) => (
                      <ChoiceCard
                        key={t.value}
                        selected={form.transport === t.value}
                        onClick={() => set('transport', t.value)}
                        icon={t.icon}
                        title={t.label}
                        desc={t.desc}
                        large
                      />
                    ))}
                  </div>
                  {errors.transport && <ErrorText>{errors.transport}</ErrorText>}
                </StepShell>
              )}

              {step === 4 && (
                <StepShell title="Where should we send your itinerary?" subtitle="We reply within 24–48 hours with a custom plan and quotation.">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Your name" error={errors.name}>
                      <input value={form.name} onChange={(e) => set('name', e.target.value)} className="input-field" placeholder="Full name" autoComplete="name" />
                    </Field>
                    <Field label="Email" error={errors.email}>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => set('email', e.target.value)}
                        className="input-field"
                        placeholder="you@example.com"
                        autoComplete="email"
                      />
                    </Field>
                    <Field label="WhatsApp (optional)">
                      <input
                        type="tel"
                        value={form.whatsapp}
                        onChange={(e) => set('whatsapp', e.target.value)}
                        className="input-field"
                        placeholder="+44 7700 900000"
                        autoComplete="tel"
                      />
                    </Field>
                    <Field label="Country (optional)">
                      <input value={form.country} onChange={(e) => set('country', e.target.value)} className="input-field" placeholder="United Kingdom" autoComplete="country-name" />
                    </Field>
                    <div className="sm:col-span-2">
                      <Field label="Anything else? (optional)">
                        <textarea
                          rows={3}
                          value={form.notes}
                          onChange={(e) => set('notes', e.target.value)}
                          className="input-field resize-none"
                          placeholder="Special occasions, dietary needs, must-see places…"
                        />
                      </Field>
                    </div>
                    {/* Honeypot */}
                    <input
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.honey}
                      onChange={(e) => set('honey', e.target.value)}
                      className="hidden"
                      aria-hidden
                      name="website"
                    />
                  </div>

                  {/* Review */}
                  <div className="mt-8 rounded-2xl bg-sand p-5">
                    <p className="text-xs font-bold uppercase tracking-widest text-primary-900/50 mb-3">Your trip at a glance</p>
                    <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                      <Review label="Dates" value={form.arrival && form.departure ? `${form.arrival} → ${form.departure} (${nights} nights)` : '—'} onEdit={() => go(0)} />
                      <Review label="Travellers" value={`${form.adults} adult${form.adults > 1 ? 's' : ''}${form.children ? `, ${form.children} child${form.children > 1 ? 'ren' : ''}` : ''}`} onEdit={() => go(0)} />
                      <Review label="Total budget" value={`$${form.budget.toLocaleString()} USD`} onEdit={() => go(1)} />
                      <Review
                        label="Places"
                        value={route.length ? route.map((s) => PLACE_BY_SLUG[s].name).join(' → ') : form.suggest ? 'You suggest' : '—'}
                        onEdit={() => go(2)}
                      />
                      <Review label="Interests" value={form.interests.map((i) => INTERESTS.find((x) => x.value === i)?.label).join(', ') || '—'} onEdit={() => go(3)} />
                      <Review
                        label="Style / transport"
                        value={`${TRAVEL_STYLES.find((s) => s.value === form.style)?.label ?? '—'} · ${TRANSPORT_OPTIONS.find((t) => t.value === form.transport)?.label ?? '—'}`}
                        onEdit={() => go(3)}
                      />
                    </dl>
                  </div>

                  {status === 'error' && (
                    <div className="mt-6 rounded-2xl bg-red-50 border border-red-200 px-5 py-4 text-sm text-red-800">
                      {serverError}{' '}
                      <a
                        href={`https://wa.me/${whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold underline"
                      >
                        <MessageCircle size={14} /> WhatsApp us
                      </a>
                    </div>
                  )}
                </StepShell>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Nav */}
        <div className="flex items-center justify-between mt-6 gap-4">
          <button
            type="button"
            onClick={() => go(step - 1)}
            disabled={step === 0}
            className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-primary-900 hover:bg-white disabled:opacity-0 transition"
          >
            <ArrowLeft size={16} /> Back
          </button>
          {step < STEPS.length - 1 ? (
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => go(step + 1)}
              className="group inline-flex items-center gap-2 rounded-full bg-primary-900 text-white px-7 py-3.5 text-sm font-bold shadow-lg shadow-primary-900/20"
            >
              Continue
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </motion.button>
          ) : (
            <PlanTripButton
              type="button"
              onClick={submit}
              disabled={status === 'sending'}
              size="md"
              label={status === 'sending' ? 'Sending…' : 'Get my free itinerary'}
            />
          )}
        </div>
      </div>

      {/* Live summary */}
      <aside className="hidden lg:block sticky top-24">
        <div className="rounded-[2rem] bg-primary-950 text-white p-6 overflow-hidden relative">
          <div aria-hidden className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-lanka-orange/20 blur-3xl" />
          <p className="eyebrow text-saffron mb-4 relative">Your trip so far</p>
          <div className="relative">
            <RouteMap stops={route} labels="hover" className="mx-auto h-72 w-full max-w-[220px]" />
          </div>
          <ul className="relative mt-4 space-y-2.5 text-sm">
            <SummaryItem icon={CalendarDays} label={nights ? `${nights} nights` : 'Dates not set'} />
            <SummaryItem icon={Users} label={`${travellers} traveller${travellers > 1 ? 's' : ''}`} />
            <SummaryItem icon={Wallet} label={`$${form.budget.toLocaleString()}${nights ? ` · ${TIER_INFO[tier].label}` : ''}`} />
            <SummaryItem icon={MapPin} label={route.length ? `${route.length} stop${route.length > 1 ? 's' : ''}` : form.suggest ? 'You’ll suggest places' : 'No places yet'} />
          </ul>
        </div>
      </aside>
    </div>
  );
}

// ─── Building blocks ──────────────────────────────────────────────────────────

function StepShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-900 mb-2">{title}</h2>
      <p className="text-text-muted mb-8">{subtitle}</p>
      {children}
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
      {error && <ErrorText>{error}</ErrorText>}
    </label>
  );
}

function ErrorText({ children }: { children: React.ReactNode }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0, x: [0, -6, 6, -3, 3, 0] }}
      transition={{ duration: 0.4 }}
      className="block mt-1.5 text-xs font-semibold text-red-600"
      role="alert"
    >
      {children}
    </motion.span>
  );
}

function Stepper({ label, hint, value, min, onChange }: { label: string; hint: string; value: number; min: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-primary-900/10 px-5 py-4">
      <div>
        <p className="font-semibold text-primary-900">{label}</p>
        <p className="text-xs text-text-muted">{hint}</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={`Fewer ${label.toLowerCase()}`}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="w-9 h-9 rounded-full border border-primary-900/15 flex items-center justify-center hover:bg-primary-900 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-current transition"
        >
          <Minus size={15} />
        </button>
        <motion.span key={value} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-6 text-center font-display text-2xl font-bold text-primary-900">
          {value}
        </motion.span>
        <button
          type="button"
          aria-label={`More ${label.toLowerCase()}`}
          onClick={() => onChange(Math.min(50, value + 1))}
          className="w-9 h-9 rounded-full border border-primary-900/15 flex items-center justify-center hover:bg-primary-900 hover:text-white transition"
        >
          <Plus size={15} />
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-primary-50 p-4">
      <p className="text-[11px] font-bold uppercase tracking-wider text-primary-900/50">{label}</p>
      <motion.p key={value} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-2xl font-bold text-primary-900">
        {value}
      </motion.p>
    </div>
  );
}

function ChoiceCard({
  selected,
  onClick,
  icon: Icon,
  title,
  desc,
  large,
}: {
  selected: boolean;
  onClick: () => void;
  icon: LucideIcon;
  title: string;
  desc: string;
  large?: boolean;
}) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        'relative text-left rounded-2xl border-2 p-4 transition-colors overflow-hidden',
        selected ? 'border-lanka-orange bg-saffron/10' : 'border-primary-900/8 hover:border-primary-900/20',
        large && 'p-5'
      )}
    >
      {selected && (
        <motion.span
          layoutId={large ? 'transport-pick' : 'style-pick'}
          className="absolute top-3 right-3 w-6 h-6 rounded-full bg-lanka-orange text-white flex items-center justify-center"
        >
          <Check size={14} strokeWidth={3} />
        </motion.span>
      )}
      <span
        className={cn(
          'mb-3 flex items-center justify-center rounded-xl',
          large ? 'h-12 w-12' : 'h-10 w-10',
          selected ? 'bg-lanka-orange text-white' : 'bg-primary-50 text-primary-700'
        )}
      >
        <Icon size={large ? 24 : 20} strokeWidth={1.75} />
      </span>
      <span className="block font-bold text-primary-900">{title}</span>
      <span className="block text-xs text-text-muted mt-1 leading-relaxed">{desc}</span>
    </motion.button>
  );
}

function Review({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  return (
    <div className="flex items-start justify-between gap-2 py-1">
      <div>
        <dt className="text-[11px] font-bold uppercase tracking-wider text-primary-900/50">{label}</dt>
        <dd className="text-primary-900">{value}</dd>
      </div>
      <button type="button" onClick={onEdit} className="text-xs font-semibold text-lanka-orange hover:underline shrink-0">
        Edit
      </button>
    </div>
  );
}

function SummaryItem({ icon: Icon, label }: { icon: typeof MapPin; label: string }) {
  return (
    <li className="flex items-center gap-3 text-white/85">
      <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
        <Icon size={15} className="text-saffron" />
      </span>
      {label}
    </li>
  );
}

// Deterministic confetti pieces
const CONFETTI = Array.from({ length: 36 }, (_, i) => ({
  x: ((i * 47) % 100) - 50,
  rot: (i * 73) % 360,
  color: ['#FFBE29', '#E57200', '#8D153A', '#00534E', '#2E91D6'][i % 5],
  delay: (i % 6) * 0.05,
  dist: 180 + ((i * 31) % 160),
}));

function SuccessScreen({ name }: { name: string }) {
  return (
    <div className="relative max-w-2xl mx-auto text-center py-10">
      <div aria-hidden className="absolute left-1/2 top-24 pointer-events-none">
        {CONFETTI.map((c, i) => (
          <motion.span
            key={i}
            className="absolute w-2.5 h-4 rounded-sm"
            style={{ background: c.color }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            animate={{ x: c.x * 8, y: [0, -c.dist, c.dist * 0.6], opacity: [1, 1, 0], rotate: c.rot * 3 }}
            transition={{ duration: 2.2, delay: c.delay, ease: 'easeOut' }}
          />
        ))}
      </div>
      <motion.div
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 15 }}
        className="mx-auto w-24 h-24 rounded-full bg-linear-to-br from-saffron to-lanka-orange flex items-center justify-center shadow-2xl shadow-lanka-orange/40 mb-8"
      >
        <Check size={44} strokeWidth={3} className="text-primary-900" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="font-display text-4xl md:text-5xl font-bold text-primary-900 mb-4"
      >
        Istuti, {name.split(' ')[0]}!
      </motion.h2>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="text-text-muted text-lg mb-8">
        (That’s “thank you” in Sinhala.) Your trip request is with our team — expect your personalised itinerary and
        quotation within 24–48 hours.
      </motion.p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn-primary">Back to home</Link>
        <Link href="/plans" className="btn-outline">Browse sample itineraries</Link>
      </div>
    </div>
  );
}
