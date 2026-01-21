'use client';

export default function ProfilePage() {
  const user = {
    username: 'District88',
    handle: '@district88',
    isSeller: true,
    bio: 'Building the ultimate sneaker & streetwear community.',
    message: 'Stay true to your style!',
    location: 'Raleigh, NC',
    favoriteShoe: 'Air Jordan 1 High Retro',
    favoriteClothing: 'Supreme Hoodie',
    wishes: 'Own my own sneaker store and collaborate with top brands.',
    email: 'district88@example.com',
    gender: 'Prefer not to say',
    stats: { posts: 12, listings: 5, followers: 1200 },
    posts: [1, 2, 3, 4, 5, 6],
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'black',
        color: 'white',
        padding: '2rem',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
        <div
          style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            backgroundColor: '#222',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
          }}
        >
          D88
        </div>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
            {user.username}{' '}
            {user.isSeller && (
              <span
                style={{
                  backgroundColor: 'red',
                  color: 'white',
                  fontSize: '1rem',
                  padding: '0.2rem 0.5rem',
                  borderRadius: '4px',
                  marginLeft: '0.5rem',
                }}
              >
                Seller
              </span>
            )}
          </h1>
          <p style={{ color: '#aaa', marginBottom: '0.5rem' }}>{user.handle}</p>
          <p style={{ maxWidth: '500px', lineHeight: '1.6' }}>{user.bio}</p>
        </div>
      </div>

      {/* Personal Info */}
      <div style={{ marginBottom: '2rem' }}>
        <p><strong>Message to the world:</strong> {user.message}</p>
        <p><strong>Location:</strong> {user.location}</p>
        <p><strong>Favorite Shoe:</strong> {user.favoriteShoe}</p>
        <p><strong>Favorite Clothing:</strong> {user.favoriteClothing}</p>
        <p><strong>Wishes & Dreams:</strong> {user.wishes}</p>
        {user.email && <p><strong>Email:</strong> {user.email}</p>}
        {user.gender && <p><strong>Gender:</strong> {user.gender}</p>}
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: '3rem', marginBottom: '2rem' }}>
        <div>
          <strong>{user.stats.posts}</strong>
          <p style={{ color: '#aaa' }}>Posts</p>
        </div>
        <div>
          <strong>{user.stats.listings}</strong>
          <p style={{ color: '#aaa' }}>Listings</p>
        </div>
        <div>
          <strong>{user.stats.followers}</strong>
          <p style={{ color: '#aaa' }}>Followers</p>
        </div>
      </div>

      <hr style={{ borderColor: '#222', marginBottom: '2rem' }} />

      {/* Posts Grid */}
      <h2 style={{ marginBottom: '1rem' }}>Posts</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem',
        }}
      >
        {user.posts.map((post) => (
          <div
            key={post}
            style={{
              backgroundColor: '#111',
              height: '200px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#555',
            }}
          >
            Post #{post}
          </div>
        ))}
      </div>

      {/* Listings Placeholder */}
      {user.isSeller && (
        <>
          <h2 style={{ marginBottom: '1rem' }}>Listings</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '1rem',
            }}
          >
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                style={{
                  backgroundColor: '#111',
                  height: '200px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#555',
                }}
              >
                Listing #{item}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
