const song = document.getElementById("mySong");
const playPauseBtn = document.getElementById("playPauseBtn");
const player = document.getElementById("custom-player");

function startEverything() {
    // 1. Music Start
    song.play().catch(e => console.log("Music click ke bina nahi chalta"));
    
    // 2. Show Player
    player.classList.remove("player-hidden");

    // 3. Go to Page 2
    nextPage('page2');
}

function nextPage(pageId) {
    document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

function handleNo() {
    document.getElementById('error-msg').style.display = 'block';
}

function togglePlay() {
    if (song.paused) {
        song.play();
        playPauseBtn.innerText = "⏸️ Pause";
    } else {
        song.pause();
        playPauseBtn.innerText = "▶️ Play";
    }
}

function forwardAudio() { song.currentTime += 10; }
function rewindAudio() { song.currentTime -= 10; }

// Relationship Start Date: 13 Dec 2026
const startDate = new Date("2026-12-13T00:00:00");

function updateTimer() {
    const now = new Date();
    const diff = now - startDate;
    if (diff < 0) {
        document.getElementById("timer").innerHTML = "The journey starts on Dec 13! ✨";
        return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);
    document.getElementById("timer").innerHTML = `Together since: ${days}d ${hours}h ${mins}m ${secs}s`;
}

setInterval(updateTimer, 1000);
updateTimer();
