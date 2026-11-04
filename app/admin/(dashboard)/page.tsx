import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard',
};

export default function AdminDashboardPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-2" style={{ color: 'var(--color-text-primary)' }}>
        Dashboard
      </h1>
      <p style={{ color: 'var(--color-text-muted)' }}>
        Admin dashboard — coming in Phase 3.
      </p>
    </div>
  );
}

