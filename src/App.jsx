import React, { useState, useEffect, useRef } from 'react';

const SOUNDS = [
  { id: 'white', name: 'White Noise', color: '#ffffff' },
  { id: 'brown', name: 'Brown Noise', color: '#8b6f47' },
  { id: 'rain', name: 'Rain*', color: '#6b8ba3' },
  { id: 'ocean', name: 'Ocean*', color: '#4a7c99' },
  { id: 'wind', name: 'Wind*', color: '#a8c4d9' },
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
        
        {/* ONE Logo Header */}
        <div style={styles.logoSection}>
          <h1 style={{...styles.logo, fontFamily: "'Alex Brush', cursive"}}>one</h1>
          <p style={styles.tagline}>calm sound object</p>
        </div>

        {/* Current sound display */}
        <div style={styles.soundDisplay}>
          <h2 style={styles.soundName}>{currentSound.name}</h2>
          
          {/* Controls group */}
          <div style={styles.controlsGroup}>
            {/* Settings button */}
            <button 
              style={styles.smallButton}
              className="small-button"
              title="Settings"
            >
              <img src="/icons/settings.svg" alt="Settings" style={styles.icon} />
            </button>

            {/* Play/Pause control */}
            <button 
              onClick={togglePlay}
              style={styles.playButton}
              className="play-button"
            >
              <img 
                src={isPlaying ? '/icons/pause.svg' : '/icons/play.svg'} 
                alt={isPlaying ? 'Pause' : 'Play'} 
                style={styles.playIcon} 
              />
            </button>

            {/* Sound options button */}
            <button 
              style={styles.smallButton}
              className="small-button"
              title="Sound options"
            >
              <img src="/icons/sound.svg" alt="Sound options" style={styles.icon} />
            </button>
          </div>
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

        {/* Audio element */}
        <audio
          ref={audioRef}
          loop
          src={`/sounds/${currentSound.id}.mp3`}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      </div>

      <style>{`
        .play-button:hover {
          opacity: 0.7 !important;
          transform: scale(1.05);
        }
        .sound-option:hover {
          opacity: 0.6 !important;
        }
        .small-button:hover {
          opacity: 0.7 !important;
          transform: scale(1.05);
          border-color: rgba(255, 255, 255, 0.5) !important;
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
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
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
  logoSection: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '-10px',
    marginBottom: '20px',
  },
  fontCompare: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    alignItems: 'center',
  },
  logo: {
    fontSize: '140px',
    fontWeight: '600',
    margin: '0',
    color: '#ffffff',
    letterSpacing: '2px',
  },
  tagline: {
    fontSize: '13px',
    fontWeight: '400',
    margin: '0',
    color: '#909090',
    letterSpacing: '5px',
    textTransform: 'uppercase',
  },
  soundDisplay: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '30px',
  },
  soundName: {
    fontSize: '24px',
    fontWeight: '400',
    margin: '0',
    color: '#ffffff',
    letterSpacing: '1px',
  },
  controlsGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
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
    padding: '0',
  },
  smallButton: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    backgroundColor: 'transparent',
    border: '2px solid rgba(255, 255, 255, 0.2)',
    color: '#ffffff',
    fontSize: '20px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
    padding: '0',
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
    fontWeight: '400',
  },
  icon: {
    width: '28px',
    height: '28px',
    opacity: 0.9,
  },
  playIcon: {
    width: '40px',
    height: '40px',
    opacity: 0.9,
  },
};

export default App;
