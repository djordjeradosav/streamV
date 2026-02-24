import { useApp } from '@/context/AppContext';

export default function Footer() {
  const { navigate } = useApp();

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border)',
        padding: '48px clamp(20px, 5vw, 60px) 36px',
        marginTop: '40px',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.4rem',
          letterSpacing: '0.22em',
          background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '28px',
          cursor: 'pointer',
          display: 'inline-block',
        }}
        onClick={() => navigate('home')}
      >
        STREAMVAULT
      </div>

      <div
        style={{
          display: 'flex',
          gap: '30px',
          flexWrap: 'wrap',
          marginBottom: '28px',
        }}
      >
        {['FAQ', 'Help Centre', 'Account', 'Media Centre', 'Privacy', 'Cookie Preferences', 'Terms of Use', 'Contact Us'].map(
          (link) => (
            <a
              key={link}
              href="#"
              style={{
                color: 'var(--text-muted)',
                fontSize: '0.78rem',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-secondary)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-muted)')}
            >
              {link}
            </a>
          )
        )}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <p style={{ color: '#2e2e2e', fontSize: '0.72rem' }}>
          © 2024 StreamVault — A demo project. All content is fictional.
        </p>
        <div style={{ display: 'flex', gap: '12px' }}>
          {['4K', 'HDR', 'DOLBY ATMOS'].map((badge) => (
            <span
              key={badge}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.6rem',
                letterSpacing: '0.15em',
                color: 'var(--text-muted)',
                border: '1px solid #2a2a2a',
                padding: '3px 8px',
                borderRadius: '3px',
              }}
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
