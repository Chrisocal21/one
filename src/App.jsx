import React, { useState, useEffect, useRef } from 'react';

const SOUNDS = [
  { id: 'white', name: 'White Noise', color: '#ffffff' },
  { id: 'brown', name: 'Brown Noise', color: '#8b6f47' },
  { id: 'rain', name: 'Rain', color: '#6b8ba3' },
  { id: 'ocean', name: 'Ocean', color: '#4a7c99' },
  { id: 'wind', name: 'Wind', color: '#a8c4d9' },
  { id: 'silence', name: 'Silence', color: '#2a2a2a' },
];

const App = () => {
  const [currentSound, setCurrentSound] = useState(SOUNDS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const changeSound = (sound) => {
    setCurrentSound(sound);
    if (isPlaying && audioRef.current) {
      audioRef.current.play();
    }
  };

  return (
    <div style={{
      ...styles.container,
      backgroundColor: `color-mix(in srgb, ${currentSound.color} 5%, #1a1a1a)`
    }}>
      <div style={{
        ...styles.content,
        opacity: fadeIn ? 1 : 0,
        transition: 'opacity 1.5s ease-in'
      }}>
        
        {/* Current sound display */}
        <div style={styles.soundDisplay}>
          <h1 style={styles.soundName}>{currentSound.name}</h1>
          
          {/* Play/Pause control */}
          <button 
            onClick={togglePlay}
            style={styles.playButton}
            className="play-button"
          >
            {isPlaying ? '◼' : '▶'}
          </button>
        </div>

        {/* Sound selector */}
        <div style={styles.soundSelector}>
          {SOUNDS.map((sound) => (
            <button
              key={sound.id}
              onClick={() => changeSound(sound)}
              style={{
                ...styles.soundOption,
                opacity: currentSound.id === sound.id ? 1 : 0.3,
              }}
              className="sound-option"
            >
              {sound.name}
            </button>
          ))}
        </div>

        {/* Audio element (placeholder - will need actual sound files) */}
        <audio
          ref={audioRef}
          loop
          src={`/sounds/${currentSound.id}.mp3`}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        {/* Footer */}
        <p style={styles.footer}>
          This is an object, not an app.
        </p>
      </div>

      <style>{`
        .play-button:hover {
          opacity: 0.7 !important;
          transform: scale(1.05);
        }
        .sound-option:hover {
          opacity: 0.6 !important;
        }
      `}</style>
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
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    padding: '40px 20px',
    transition: 'background-color 0.8s ease',
  },
  content: {
    maxWidth: '800px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '80px',
  },
  soundDisplay: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '30px',
  },
  soundName: {
    fontSize: '64px',
    fontWeight: '200',
    margin: '0',
    color: '#ffffff',
    letterSpacing: '4px',
  },
  playButton: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    backgroundColor: 'transparent',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    color: '#ffffff',
    fontSize: '24px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
    paddingLeft: '4px',
  },
  soundSelector: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '15px',
    justifyContent: 'center',
    maxWidth: '600px',
  },
  soundOption: {
    padding: '10px 20px',
    fontSize: '14px',
    backgroundColor: 'transparent',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '20px',
    color: '#e0e0e0',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    letterSpacing: '0.5px',
    fontWeight: '300',
  },
  footer: {
    fontSize: '12px',
    fontWeight: '300',
    margin: '40px 0 0 0',
    color: '#505050',
    fontStyle: 'italic',
  },
};

export default App;
  