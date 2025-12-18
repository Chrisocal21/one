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
  const [showSettings, setShowSettings] = useState(false);
  const [showVolumeControl, setShowVolumeControl] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [deviceMode, setDeviceMode] = useState('default'); // default, headphones, speakers, silent
  const audioRef = useRef(null);

  useEffect(() => {
    setFadeIn(true);
    
    // Register service worker for PWA
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then(() => console.log('Service Worker registered'))
        .catch((err) => console.log('Service Worker registration failed:', err));
    }
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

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
          {/* Controls group */}
          <div style={styles.controlsGroup}>
            {/* Settings button */}
            <button 
              onClick={() => setShowSettings(!showSettings)}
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

            {/* Volume button */}
            <button 
              onClick={() => setShowVolumeControl(!showVolumeControl)}
              style={styles.smallButton}
              className="small-button"
              title="Volume"
            >
              <img src="/icons/sound.svg" alt="Volume" style={styles.icon} />
            </button>
          </div>

          {/* Sound name below controls */}
          <h2 style={styles.soundName}>{currentSound.name}</h2>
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

        {/* Volume Control Panel */}
        {showVolumeControl && (
          <div style={styles.settingsOverlay} onClick={() => setShowVolumeControl(false)}>
            <div style={styles.volumePanel} onClick={(e) => e.stopPropagation()}>
              <h3 style={styles.settingsTitle}>Volume</h3>
              
              <div style={styles.settingGroup}>
                <label style={styles.volumeLabelLarge}>
                  {Math.round(volume * 100)}%
                </label>
                <p style={styles.settingDescription}>
                  Adjust to what feels comfortable
                </p>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  style={styles.volumeSlider}
                />
                <div style={styles.volumePresets}>
                  <button onClick={() => setVolume(0.3)} style={styles.presetButton}>Quiet</button>
                  <button onClick={() => setVolume(0.5)} style={styles.presetButton}>Medium</button>
                  <button onClick={() => setVolume(0.7)} style={styles.presetButton}>Comfortable</button>
                  <button onClick={() => setVolume(1.0)} style={styles.presetButton}>Full</button>
                </div>
              </div>

              <button 
                onClick={() => setShowVolumeControl(false)}
                style={styles.closeButton}
                className="close-button"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Settings Panel */}
        {showSettings && (
          <div style={styles.settingsOverlay} onClick={() => setShowSettings(false)}>
            <div style={styles.settingsPanel} onClick={(e) => e.stopPropagation()}>
              <h3 style={styles.settingsTitle}>Sound Settings</h3>
              
              {/* Device Mode */}
              <div style={styles.settingGroup}>
                <label style={styles.settingLabel}>Listening Mode</label>
                <p style={styles.settingDescription}>
                  Optimize sound for your environment
                </p>
                <div style={styles.deviceModeButtons}>
                  {[
                    { id: 'default', label: 'Balanced', desc: 'Works everywhere' },
                    { id: 'headphones', label: 'Headphones', desc: 'Intimate & detailed' },
                    { id: 'speakers', label: 'Speakers', desc: 'Room filling' },
                    { id: 'silent', label: 'No Audio', desc: 'Visual only' }
                  ].map(mode => (
                    <button
                      key={mode.id}
                      onClick={() => setDeviceMode(mode.id)}
                      style={{
                        ...styles.deviceModeButton,
                        opacity: deviceMode === mode.id ? 1 : 0.4,
                        borderColor: deviceMode === mode.id ? 'rgba(255, 255, 255, 0.5)' : 'rgba(255, 255, 255, 0.2)',
                      }}
                      className="device-mode-button"
                    >
                      <span style={styles.deviceModeLabel}>{mode.label}</span>
                      <span style={styles.deviceModeDesc}>{mode.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Volume Control */}
              {deviceMode !== 'silent' && (
                <div style={styles.settingGroup}>
                  <label style={styles.settingLabel}>
                    Volume {Math.round(volume * 100)}%
                  </label>
                  <p style={styles.settingDescription}>
                    Find what feels comfortable for you
                  </p>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    style={styles.volumeSlider}
                  />
                  <div style={styles.volumePresets}>
                    <button onClick={() => setVolume(0.3)} style={styles.presetButton}>Quiet</button>
                    <button onClick={() => setVolume(0.5)} style={styles.presetButton}>Medium</button>
                    <button onClick={() => setVolume(0.7)} style={styles.presetButton}>Comfortable</button>
                    <button onClick={() => setVolume(1.0)} style={styles.presetButton}>Full</button>
                  </div>
                </div>
              )}

              {/* Close button */}
              <button 
                onClick={() => setShowSettings(false)}
                style={styles.closeButton}
                className="close-button"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Audio element */}
        <audio
          ref={audioRef}
          loop
          src={`/sounds/${currentSound.id}.mp3`}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        {/* Footer */}
        <footer style={styles.footer}>
          <a href="https://www.chrisocdigital.com" target="_blank" rel="noopener noreferrer" style={styles.footerLink}>
            chrisocdigital.com
          </a>
          <span style={styles.footerText}> · © 2025</span>
        </footer>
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
        .device-mode-button:hover {
          opacity: 0.7 !important;
        }
        .close-button:hover {
          background-color: rgba(255, 255, 255, 0.1) !important;
        }
        footer a:hover {
          color: #b0b0b0 !important;
        }
        input[type="range"] {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
          cursor: pointer;
        }
        input[type="range"]::-webkit-slider-track {
          background: rgba(255, 255, 255, 0.2);
          height: 6px;
          border-radius: 3px;
        }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          margin-top: -6px;
          background-color: #ffffff;
          height: 18px;
          width: 18px;
          border-radius: 50%;
          cursor: pointer;
        }
        input[type="range"]::-moz-range-track {
          background: rgba(255, 255, 255, 0.2);
          height: 6px;
          border-radius: 3px;
        }
        input[type="range"]::-moz-range-thumb {
          background-color: #ffffff;
          height: 18px;
          width: 18px;
          border-radius: 50%;
          border: none;
          cursor: pointer;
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
    gap: '50px',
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
    fontSize: '180px',
    fontWeight: '600',
    margin: '0',
    color: '#ffffff',
    letterSpacing: '2px',
    WebkitTextStroke: '1px rgba(255, 255, 255, 0.3)',
    textStroke: '1px rgba(255, 255, 255, 0.3)',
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
    gap: '50px',
  },
  soundName: {
    fontSize: '32px',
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
  settingsOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    backdropFilter: 'blur(4px)',
  },
  settingsPanel: {
    backgroundColor: '#2a2a2a',
    borderRadius: '20px',
    padding: '40px',
    maxWidth: '500px',
    width: '90%',
    maxHeight: '80vh',
    overflowY: 'auto',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  settingsTitle: {
    margin: '0 0 30px 0',
    fontSize: '24px',
    fontWeight: '400',
    color: '#ffffff',
    letterSpacing: '1px',
  },
  settingGroup: {
    marginBottom: '35px',
  },
  settingLabel: {
    display: 'block',
    fontSize: '14px',
    fontWeight: '500',
    color: '#ffffff',
    marginBottom: '8px',
    letterSpacing: '0.5px',
  },
  settingDescription: {
    fontSize: '12px',
    color: '#909090',
    margin: '0 0 15px 0',
    lineHeight: '1.5',
  },
  deviceModeButtons: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
  },
  deviceModeButton: {
    padding: '15px',
    backgroundColor: 'transparent',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '12px',
    color: '#ffffff',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '4px',
  },
  deviceModeLabel: {
    fontSize: '14px',
    fontWeight: '500',
    letterSpacing: '0.5px',
  },
  deviceModeDesc: {
    fontSize: '11px',
    color: '#909090',
  },
  volumeSlider: {
    width: '100%',
    height: '6px',
    marginBottom: '15px',
  },
  volumePresets: {
    display: 'flex',
    gap: '8px',
    justifyContent: 'space-between',
  },
  presetButton: {
    flex: 1,
    padding: '8px 12px',
    fontSize: '12px',
    backgroundColor: 'transparent',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '8px',
    color: '#e0e0e0',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontWeight: '400',
  },
  closeButton: {
    width: '100%',
    padding: '12px',
    marginTop: '20px',
    fontSize: '14px',
    backgroundColor: 'transparent',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '12px',
    color: '#ffffff',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontWeight: '500',
    letterSpacing: '0.5px',
  },
  volumePanel: {
    backgroundColor: '#2a2a2a',
    borderRadius: '20px',
    padding: '40px',
    maxWidth: '400px',
    width: '90%',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  volumeLabelLarge: {
    display: 'block',
    fontSize: '48px',
    fontWeight: '300',
    color: '#ffffff',
    marginBottom: '8px',
    letterSpacing: '1px',
    textAlign: 'center',
  },
  footer: {
    marginTop: '60px',
    fontSize: '12px',
    color: '#606060',
    textAlign: 'center',
    letterSpacing: '0.5px',
  },
  footerLink: {
    color: '#808080',
    textDecoration: 'none',
    transition: 'color 0.3s ease',
  },
  footerText: {
    color: '#606060',
  },
};

export default App;
