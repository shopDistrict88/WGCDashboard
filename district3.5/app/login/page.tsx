'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // TEMP mock login (real auth later)
    console.log({ email, password });

    alert('Logged in (mock). Welcome back to District88.');

    // Redirect to feed after login
    router.push('/feed');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'black',
        color: 'white',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          width: '100%',
          maxWidth: '400px',
          backgroundColor: '#111',
          padding: '2.5rem',
          borderRadius: '8px',
          boxShadow: '0 0 40px rgba(255,0,0,0.15)',
        }}
      >
        <h1
          style={{
            textAlign: 'center',
            marginBottom: '0.5rem',
            fontSize: '2.2rem',
          }}
        >
          Welcome Back
        </h1>

        <p
          style={{
            textAlign: 'center',
            marginBottom: '2rem',
            color: '#aaa',
          }}
        >
          Log in to District88
        </p>

        {/* Email */}
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Email
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="you@email.com"
          style={inputStyle}
        />

        {/* Password */}
        <label
          style={{
            display: 'block',
            marginBottom: '0.5rem',
            marginTop: '1.2rem',
          }}
        >
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="••••••••"
          style={inputStyle}
        />

        <button
          type="submit"
          style={{
            width: '100%',
            marginTop: '2rem',
            padding: '0.9rem',
            backgroundColor: 'red',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            fontSize: '1.1rem',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseOver={(e) =>
            ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
              '#cc0000')
          }
          onMouseOut={(e) =>
            ((e.currentTarget as HTMLButtonElement).style.backgroundColor = 'red')
          }
        >
          Log In
        </button>

        <p
          style={{
            textAlign: 'center',
            marginTop: '1.5rem',
            color: '#888',
            fontSize: '0.9rem',
          }}
        >
          New to District88?{' '}
          <span
            style={{ color: 'red', cursor: 'pointer' }}
            onClick={() => router.push('/signup')}
          >
            Join the District
          </span>
        </p>
      </form>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.75rem',
  borderRadius: '5px',
  border: '1px solid #333',
  backgroundColor: 'black',
  color: 'white',
  outline: 'none',
};
