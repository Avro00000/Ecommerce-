import Navbar from './Navbar'

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main className="container" style={{ padding: '2rem 2rem' }}>
        {children}
      </main>
      <footer style={{ borderTop: '1px solid var(--border)', marginTop: '4rem', padding: '2rem 0' }}>
        <div className="container" style={{ textAlign: 'center', color: 'var(--secondary)', fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} Modern Store. Powered by Next.js & Supabase.
        </div>
      </footer>
    </>
  )
}
