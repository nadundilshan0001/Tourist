import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Login',
};

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="w-full max-w-sm p-8 rounded-2xl shadow-sm" style={{ backgroundColor: 'var(--color-surface)' }}>
        <h1 className="text-2xl font-bold mb-1" style={{ color: 'var(--color-text-primary)' }}>
          Admin login
        </h1>
        <p className="text-sm mb-6" style={{ color: 'var(--color-text-muted)' }}>
          Budget Roam dashboard
        </p>
        <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
          Full login form coming in Phase 3.
        </p>
      </div>
    </div>
  );
}

