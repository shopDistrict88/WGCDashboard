'use client';

export default function FeedPage() {
  const posts = [
    {
      id: 1,
      username: 'districtseller',
      caption: 'Deadstock Jordan 1 Chicago 🔥',
      isListing: true,
      price: '$420',
    },
    {
      id: 2,
      username: 'streetwearkid',
      caption: 'Fit check. Vintage tee + cargos.',
      isListing: false,
    },
    {
      id: 3,
      username: 'verifiedplug',
      caption: 'New Supreme drop just landed.',
      isListing: true,
      price: '$180',
    },
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'black',
        padding: '2rem',
        display: 'flex',
        justifyContent: 'center',
        color: 'white',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div style={{ width: '100%', maxWidth: '600px' }}>
        {posts.map((post) => (
          <div
            key={post.id}
            style={{
              backgroundColor: '#111',
              borderRadius: '8px',
              marginBottom: '2rem',
              padding: '1.5rem',
            }}
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '1rem',
              }}
            >
              <strong>@{post.username}</strong>
              {post.isListing && (
                <span style={{ color: 'red', fontWeight: 'bold' }}>
                  LISTING
                </span>
              )}
            </div>

            {/* Image placeholder */}
            <div
              style={{
                height: '260px',
                backgroundColor: '#000',
                borderRadius: '6px',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#555',
              }}
            >
              Image Placeholder
            </div>

            {/* Caption */}
            <p>{post.caption}</p>

            {/* Listing */}
            {post.isListing && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: '1rem',
                }}
              >
                <strong>{post.price}</strong>
                <button
                  style={{
                    backgroundColor: 'red',
                    color: 'white',
                    border: 'none',
                    padding: '0.6rem 1.4rem',
                    borderRadius: '5px',
                    cursor: 'pointer',
                  }}
                >
                  Buy
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
