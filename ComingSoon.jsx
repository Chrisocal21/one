import React, { useState, useEffect } from 'react';

const ComingSoon = () => {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  return (
    <div style={styles.container}>
      <div style={{
        ...styles.content,
        opacity: fadeIn ? 1 : 0,
        transition: 'opacity 2s ease-in'
      }}>
        {/* Main Title */}
        <h1 style={styles.title}>ONE</h1>
        
        {/* Subtitle */}
        <p style={styles.subtitle}>A calm sound object</p>
        
        {/* Description */}
        <div style={styles.description}>
          <p style={styles.descriptionText}>
            Open it. Hear something. Put it down.
          </p>
          <p style={styles.descriptionText}>
            No timers. No tasks. No pressure.
          </p>
        </div>

        {/* Coming Soon */}
        <div style={styles.comingSoon}>
          <p style={styles.comingSoonText}>Coming Soon</p>
        </div>

        {/* Optional: Email signup (can be removed) */}
        <div style={styles.notifySection}>
          <input
            type="email"
            placeholder="your email (optional)"
            style={styles.emailInput}
          />
          <button style={styles.notifyButton}>Notify me</button>
        </div>

        {/* Footer tagline */}
        <p style={styles.footer}>
          This is an object, not an app.
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1a1a1a',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    padding: '20px',
  },
  content: {
    maxWidth: '600px',
    width: '100%',
    textAlign: 'center',
    color: '#e0e0e0',
  },
  title: {
    fontSize: '96px',
    fontWeight: '200',
    margin: '0 0 20px 0',
    color: '#ffffff',
    letterSpacing: '8px',
  },
  subtitle: {
    fontSize: '20px',
    fontWeight: '300',
    margin: '0 0 60px 0',
    color: '#a0a0a0',
    letterSpacing: '2px',
  },
  description: {
    margin: '0 0 80px 0',
  },
  descriptionText: {
    fontSize: '18px',
    fontWeight: '300',
    margin: '12px 0',
    color: '#c0c0c0',
    lineHeight: '1.6',
  },
  comingSoon: {
    margin: '0 0 60px 0',
  },
  comingSoonText: {
    fontSize: '14px',
    fontWeight: '400',
    margin: '0',
    color: '#808080',
    letterSpacing: '3px',
    textTransform: 'uppercase',
  },
  notifySection: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    alignItems: 'center',
    margin: '0 0 100px 0',
    flexWrap: 'wrap',
  },
  emailInput: {
    padding: '12px 20px',
    fontSize: '14px',
    backgroundColor: 'transparent',
    border: '1px solid #404040',
    borderRadius: '4px',
    color: '#e0e0e0',
    outline: 'none',
    minWidth: '250px',
    transition: 'border-color 0.3s ease',
  },
  notifyButton: {
    padding: '12px 30px',
    fontSize: '14px',
    backgroundColor: 'transparent',
    border: '1px solid #606060',
    borderRadius: '4px',
    color: '#e0e0e0',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    letterSpacing: '1px',
  },
  footer: {
    fontSize: '13px',
    fontWeight: '300',
    margin: '0',
    color: '#606060',
    fontStyle: 'italic',
  },
};

// Add hover effects via CSS-in-JS alternative or inline
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  input:focus {
    border-color: #808080 !important;
  }
  button:hover {
    border-color: #909090 !important;
    background-color: rgba(255, 255, 255, 0.05) !important;
  }
`;
document.head.appendChild(styleSheet);

export default ComingSoon;
