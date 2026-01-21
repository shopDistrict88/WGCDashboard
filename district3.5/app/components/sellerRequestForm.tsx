'use client';

import { useState } from 'react';

export default function SellerRequestForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you can handle the form submission (send to backend)
    setSubmitted(true);
  };

  if (submitted) {
    return <p style={{ color: 'white', marginTop: '1rem' }}>Request submitted! We will review your application.</p>;
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '500px', marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <h2 style={{ color: 'white' }}>Request to Become a Seller</h2>
      <input
        type="text"
        placeholder="Full Name"
        required
        style={{ padding: '0.5rem', borderRadius: '5px', border: 'none' }}
      />
      <input
        type="email"
        placeholder="Email"
        required
        style={{ padding: '0.5rem', borderRadius: '5px', border: 'none' }}
      />
      <textarea
        placeholder="Why do you want to become a seller?"
        required
        maxLength={300}
        style={{ padding: '0.5rem', borderRadius: '5px', border: 'none' }}
      />
      <button
        type="submit"
        style={{
          backgroundColor: 'red',
          color: 'white',
          padding: '1rem',
          borderRadius: '5px',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        Submit Request
      </button>
    </form>
  );
}
