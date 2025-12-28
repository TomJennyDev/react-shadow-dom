import { Link } from 'react-router-dom';

export const HomePage = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
        🏠 Home Page
      </h2>
      <p style={{ marginBottom: '1rem' }}>
        This is the home page using HashRouter. Navigation works perfectly in Shadow DOM!
      </p>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Link 
          to="/about" 
          style={{ 
            padding: '0.5rem 1rem', 
            backgroundColor: '#667eea', 
            color: 'white', 
            borderRadius: '0.25rem',
            textDecoration: 'none'
          }}
        >
          Go to About
        </Link>
        <Link 
          to="/contact" 
          style={{ 
            padding: '0.5rem 1rem', 
            backgroundColor: '#764ba2', 
            color: 'white', 
            borderRadius: '0.25rem',
            textDecoration: 'none'
          }}
        >
          Go to Contact
        </Link>
      </div>
    </div>
  );
};

export const AboutPage = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
        ℹ️ About Page
      </h2>
      <p style={{ marginBottom: '1rem' }}>
        Hash routing (#/about) works great with Shadow DOM and static hosting!
      </p>
      <Link 
        to="/" 
        style={{ 
          padding: '0.5rem 1rem', 
          backgroundColor: '#667eea', 
          color: 'white', 
          borderRadius: '0.25rem',
          textDecoration: 'none',
          display: 'inline-block'
        }}
      >
        Back to Home
      </Link>
    </div>
  );
};

export const ContactPage = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
        📧 Contact Page
      </h2>
      <p style={{ marginBottom: '1rem' }}>
        Hash routing URL: <code>/#/contact</code>
      </p>
      <Link 
        to="/" 
        style={{ 
          padding: '0.5rem 1rem', 
          backgroundColor: '#667eea', 
          color: 'white', 
          borderRadius: '0.25rem',
          textDecoration: 'none',
          display: 'inline-block'
        }}
      >
        Back to Home
      </Link>
    </div>
  );
};
