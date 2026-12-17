import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
};

export default function PrivacyPage() {
  return (
    <div className="section-padding container-tight max-w-2xl">
      <h1 className="text-3xl font-bold mb-6" style={{ color: 'var(--color-text-primary)' }}>
        Privacy Policy
      </h1>
      <div className="prose text-sm space-y-4" style={{ color: 'var(--color-text-muted)' }}>
        <p>
          Budget Roam collects only the personal information you provide in enquiry and feedback
          forms (name, email, WhatsApp number). This data is used solely to prepare and deliver
          your custom travel quotation.
        </p>
        <p>
          Your details are never sold or shared with third parties. You may request deletion
          of your data at any time by contacting us.
        </p>
        <p>Last updated: November 2026.</p>
      </div>
    </div>
  );
}

