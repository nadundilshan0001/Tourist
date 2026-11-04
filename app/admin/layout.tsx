// Admin dashboard layout — no public header/footer
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-background)' }}>
      {children}
    </div>
  );
}

