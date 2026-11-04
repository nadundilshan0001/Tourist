import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Travel Plan',
};

export default function PlanDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  return (
    <div className="section-padding container-tight">
      <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--color-text-primary)' }}>
        {params.slug.replace(/-/g, ' ')}
      </h1>
      <p style={{ color: 'var(--color-text-muted)' }}>
        Plan detail page — Coming soon.
      </p>
    </div>
  );
}

