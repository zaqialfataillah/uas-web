let currentSection = 'home';
let isPlaying = false;
let currentSongIndex = -1;
const songs = ['Adelle - All i ask', 'd4vd - One More Dance', 'Lana del rey - Cinamon girl'];
// Corresponding audio file names (place the files in the project folder)
const songFiles = ['song1.mp3', 'song2.mp3', 'song3.mp3'];
const audio = document.getElementById('audioPlayer');
const currentSongEl = document.getElementById('currentSong');

// Helper to update Now Playing UI
function updateNowPlayingText(index, state = 'playing') {
    if (!currentSongEl) return;
    if (index < 0 || index >= songs.length) {
        currentSongEl.textContent = 'Pilih lagu dari playlist';
        return;
    }
    const status = state === 'playing' ? 'Now Playing' : state === 'paused' ? 'Paused' : state;
    currentSongEl.textContent = `🎵 ${status}: ${songs[index]}`;
}

// Attach audio event listeners (if element exists)
if (audio) {
    audio.addEventListener('play', () => {
        // ensure button shows pause
        const btn = document.getElementById('playBtn');
        if (btn) btn.textContent = '⏸ Pause';
        if (currentSongIndex !== -1) updateNowPlayingText(currentSongIndex, 'playing');
    });

    audio.addEventListener('pause', () => {
        const btn = document.getElementById('playBtn');
        if (btn) btn.textContent = '▶ Play';
        if (currentSongIndex !== -1) updateNowPlayingText(currentSongIndex, 'paused');
    });

    audio.addEventListener('ended', () => {
        // auto next when a song finishes
        const btn = document.getElementById('playBtn');
        if (btn) btn.textContent = '▶ Play';
        nextSong();
    });
}

function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    
    document.getElementById(section).classList.add('active');
    // `event` may be available when called from inline onclick; if not, avoid throwing
    try {
        event.target.classList.add('active');
    } catch (e) {
        // fallback: try to find corresponding button
        const btns = Array.from(document.querySelectorAll('nav button'));
        const label = section.charAt(0).toUpperCase() + section.slice(1);
        const match = btns.find(b => b.textContent.trim().toLowerCase().includes(label.toLowerCase()));
        if (match) match.classList.add('active');
    }
    currentSection = section;
}

function showImage(imageName) {
    document.getElementById('modalTitle').textContent = imageName;
    document.getElementById('imageModal').classList.add('active');
}

function closeModal() {
    document.getElementById('imageModal').classList.remove('active');
}

// Show a project image (src) in the modal with optional title
function showProject(src, title = '') {
    const modal = document.getElementById('imageModal');
    const img = document.getElementById('modalImage');
    const titleEl = document.getElementById('modalTitle');
    const descEl = document.getElementById('modalDesc');

    if (titleEl) titleEl.textContent = title || 'Project Preview';
    if (img) {
        img.src = src;
        img.alt = title || 'Project Image';
        img.style.display = 'block';
    }
    if (descEl) descEl.textContent = '';
    if (modal) modal.classList.add('active');
}

function togglePlay() {
    isPlaying = !isPlaying;
    const btn = document.getElementById('playBtn');
    btn.textContent = isPlaying ? '⏸ Pause' : '▶ Play';

    if (!audio) return;

    if (isPlaying) {
        // if no song selected yet, pick first
        if (currentSongIndex === -1) selectSong(0);
        audio.play().catch(err => console.warn('Playback failed:', err));
    } else {
        audio.pause();
    }
}

function selectSong(index) {
    if (index < 0 || index >= songs.length) return;
    currentSongIndex = index;
    updateNowPlayingText(index, 'playing');

    document.querySelectorAll('.song-item').forEach((item, i) => {
        item.classList.toggle('active', i === index);
    });

    // set audio source if available
    if (audio) {
        const file = songFiles[index] || '';
        if (file) {
            if (audio.src && audio.src.includes(file)) {
                // already set
            } else {
                audio.src = file;
                audio.load();
            }
        }
    }

    // ensure playback state matches UI
    if (!isPlaying) {
        togglePlay();
    } else {
        audio.play().catch(err => console.warn('Playback failed:', err));
        updateNowPlayingText(index, 'playing');
    }
}

function prevSong() {
    if (songs.length === 0) return;
    const nextIndex = (currentSongIndex > 0) ? currentSongIndex - 1 : songs.length - 1;
    selectSong(nextIndex);
}

function nextSong() {
    if (songs.length === 0) return;
    const nextIndex = (currentSongIndex < songs.length - 1) ? currentSongIndex + 1 : 0;
    selectSong(nextIndex);
}

function handleSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Buat mailto link (arahkan ke email pemilik)
    const mailtoLink = `mailto:zaqialfataillah@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`)}`;
    
    // Buka email client
    window.location.href = mailtoLink;
    
    // Tampilkan success message
    document.getElementById('successMessage').classList.add('show');
    
    // Reset form
    document.getElementById('contactForm').reset();
    
    // Sembunyikan success message setelah 5 detik
    setTimeout(() => {
        document.getElementById('successMessage').classList.remove('show');
    }, 5000);
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio website loaded successfully!');

    // Toggle nav.scrolled to increase contrast after scrolling
    const nav = document.querySelector('nav');
    function onScroll() {
        if (!nav) return;
        if (window.scrollY > 20) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
});
