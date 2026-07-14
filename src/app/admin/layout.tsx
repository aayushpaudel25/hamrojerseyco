import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin — Hamro Jersey Co.',
  description: 'Admin panel for managing products and orders',
  robots: 'noindex, nofollow', // Don't let search engines index the admin panel
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Admin uses its own layout — no Navbar/Footer from the store
  return <>{children}</>;
}
