'use client';

import { useRouter } from 'next/navigation';

export default function Navbar() {
  const router = useRouter();

  return (
    <nav
      style={{
        width: '100%',
        backgroundColor: 'black',
        color: 'white',
        padding: '1rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid #222',
      }}
    >
      {/* Brand */}
      <div
        style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          cursor: 'pointer',
        }}
        onClick={() => router.push('/')}
      >
        District88
      </div>

      {/* Links */}
      <div
        style={{
          display: 'flex',
          gap: '1.5rem',
          alignItems: 'center',
        }}
      >
        <span style={linkStyle} onClick={() => router.push('/')}>
          Home
        </span>

        <span style={linkStyle} onClick={() => router.push('/login')}>
          Login
        </span>

        <button
          onClick={() => router.push('/signup')}
          style={{
            backgroundColor: 'red',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1.2rem',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '0.95rem',
          }}
          onMouseOver={(e) =>
            ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
              '#cc0000')
          }
          onMouseOut={(e) =>
            ((e.currentTarget as HTMLButtonElement).style.backgroundColor = 'red')
          }
        >
          Join
        </button>
      </div>
    </nav>
  );
}

const linkStyle: React.CSSProperties = {
  cursor: 'pointer',
  color: 'white',
  transition: 'color 0.2s ease',
};
