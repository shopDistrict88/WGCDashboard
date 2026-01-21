'use client';

import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  const handleJoinClick = () => {
    router.push('/signup');
  };

  return (
    <div
      style={{
        height: '100vh',
        backgroundColor: 'black',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '2rem',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h1
        style={{
          fontSize: '4rem',
          marginBottom: '1rem',
          opacity: 0,
          animation: 'fadeIn 1s forwards 0.2s',
        }}
      >
        District88
      </h1>

      <h2
        style={{
          fontSize: '2rem',
          marginBottom: '2rem',
          fontWeight: 'normal',
          opacity: 0,
          animation: 'fadeIn 1s forwards 0.5s',
        }}
      >
        The hub for sneakers, streetwear, and connection
      </h2>

      <ul
        style={{
          listStyle: 'none',
          padding: 0,
          marginBottom: '3rem',
          fontSize: '1.2rem',
          lineHeight: '2',
          opacity: 0,
          animation: 'fadeIn 1s forwards 0.8s',
        }}
      >
        <li>• Shop</li>
        <li>• Connect</li>
        <li>• Learn</li>
        <li>• Sell</li>
        <li>• More</li>
      </ul>

      <button
        onClick={handleJoinClick}
        style={{
          backgroundColor: 'red',
          color: 'white',
          padding: '1rem 2rem',
          border: 'none',
          borderRadius: '5px',
          fontSize: '1.2rem',
          cursor: 'pointer',
          transition: 'all 0.3s ease-in-out',
          opacity: 0,
          animation: 'fadeIn 1s forwards 1.1s',
        }}
        onMouseOver={(e) => {
          const btn = e.currentTarget as HTMLButtonElement;
          btn.style.backgroundColor = '#cc0000';
          btn.style.transform = 'scale(1.05)';
        }}
        onMouseOut={(e) => {
          const btn = e.currentTarget as HTMLButtonElement;
          btn.style.backgroundColor = 'red';
          btn.style.transform = 'scale(1)';
        }}
      >
        Join The District
      </button>

      <style jsx>{`
        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
