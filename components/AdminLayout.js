import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

export default function AdminLayout({ children }) {
  const { profile, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!profile || profile.role !== 'admin')) {
      router.push('/');
    }
  }, [profile, loading]);

  if (loading || !profile || profile.role !== 'admin') {
    return <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>Verifying Admin Access...</div>;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8f9fa' }}>
      {/* Sidebar */}
      <aside style={{ width: '260px', background: '#1a1a1a', color: 'white', padding: '2rem 1rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '3rem', padding: '0 1rem', letterSpacing: '0.1em' }}>ADMIN PANEL</h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <Link href="/admin" style={{ padding: '0.75rem 1rem', borderRadius: '4px', background: router.pathname === '/admin' ? '#333' : 'transparent' }}>
            Dashboard
          </Link>
          <Link href="/admin/products" style={{ padding: '0.75rem 1rem', borderRadius: '4px', background: router.pathname === '/admin/products' ? '#333' : 'transparent' }}>
            Products
          </Link>
          <Link href="/admin/orders" style={{ padding: '0.75rem 1rem', borderRadius: '4px', background: router.pathname === '/admin/orders' ? '#333' : 'transparent' }}>
            Orders
          </Link>
          <div style={{ marginTop: '2rem', borderTop: '1px solid #333', paddingTop: '2rem' }}>
            <Link href="/" style={{ padding: '0.75rem 1rem', opacity: 0.6 }}>Back to Store</Link>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '2rem 3rem' }}>
        {children}
      </main>

      <style jsx global>{`
        /* Override global layout styles for admin */
        nav.navbar { display: none; }
        footer { display: none; }
      `}</style>
    </div>
  );
}
