// Global Music Player
(function() {
    // Check if music should be playing
    const shouldPlay = localStorage.getItem('musicPlaying') === 'true';
    const currentTime = parseFloat(localStorage.getItem('musicTime') || '0');
    
    // Create audio element if it doesn't exist
    let bgMusic = document.getElementById('bgMusic');
    if (!bgMusic) {
        bgMusic = document.createElement('audio');
        bgMusic.id = 'bgMusic';
        bgMusic.loop = true;
        const source = document.createElement('source');
        source.src = 'music.mp3';
        source.type = 'audio/mpeg';
        bgMusic.appendChild(source);
        document.body.appendChild(bgMusic);
    }
    
    // Create toggle button if it doesn't exist
    let musicToggle = document.getElementById('musicToggle');
    if (!musicToggle) {
        musicToggle = document.createElement('button');
        musicToggle.id = 'musicToggle';
        musicToggle.className = 'music-toggle';
        musicToggle.innerHTML = '<span class="mic-icon">🎤</span>';
        document.body.appendChild(musicToggle);
    }
    
    // Set initial state
    if (shouldPlay) {
        bgMusic.currentTime = currentTime;
        bgMusic.play().catch(e => console.log('Autoplay prevented:', e));
        musicToggle.style.opacity = '1';
    } else {
        musicToggle.style.opacity = '0.6';
    }
    
    // Save music state periodically
    setInterval(() => {
        if (!bgMusic.paused) {
            localStorage.setItem('musicTime', bgMusic.currentTime);
        }
    }, 1000);
    
    // Toggle music on button click
    musicToggle.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
            musicToggle.style.opacity = '1';
            localStorage.setItem('musicPlaying', 'true');
        } else {
            bgMusic.pause();
            musicToggle.style.opacity = '0.6';
            localStorage.setItem('musicPlaying', 'false');
        }
    });
    
    // Save state before page unload
    window.addEventListener('beforeunload', () => {
        if (!bgMusic.paused) {
            localStorage.setItem('musicTime', bgMusic.currentTime);
            localStorage.setItem('musicPlaying', 'true');
        }
    });
})();
