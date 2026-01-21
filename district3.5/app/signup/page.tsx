'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // TEMP: just log the data (backend later)
    console.log({
      username,
      email,
      password,
    });

    alert('Account created (mock). Backend coming next.');

    // Later this can route to feed or profile
    router.push('/');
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
        onSubmit={handleSubmit}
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
          Join District88
        </h1>

        <p
          style={{
            textAlign: 'center',
            marginBottom: '2rem',
            color: '#aaa',
          }}
        >
          The hub for sneakers, streetwear, and connection
        </p>

        {/* Username */}
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Username
        </label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          placeholder="districtmember"
          style={inputStyle}
        />

        {/* Email */}
        <label style={{ display: 'block', marginBottom: '0.5rem', marginTop: '1.2rem' }}>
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
        <label style={{ display: 'block', marginBottom: '0.5rem', marginTop: '1.2rem' }}>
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
          Create Account
        </button>

        <p
          style={{
            textAlign: 'center',
            marginTop: '1.5rem',
            color: '#888',
            fontSize: '0.9rem',
          }}
        >
          Already in the District?{' '}
          <span
            style={{ color: 'red', cursor: 'pointer' }}
            onClick={() => router.push('/')}
          >
            Go back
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
