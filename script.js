const song = document.getElementById("mySong");
const player = document.getElementById("player-container");

// 1. Dynamic Greeting
const hours = new Date().getHours();
const greet = hours < 12 ? "Good Morning" : hours < 18 ? "Good Afternoon" : "Good Evening";
document.getElementById('greeting').innerText = `${greet}, Reshmin! 🐧`;

// 2. Start Celebration (Confetti & Music)
function startCelebration() {
    song.play();
    player.classList.remove("hide-player");
    
    // Confetti Burst
    var duration = 3 * 1000;
    var end = Date.now() + duration;

    (function frame() {
        confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#ff4081', '#ff80ab'] });
        confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#ff4081', '#ff80ab'] });
        if (Date.now() < end) { requestAnimationFrame(frame); }
    }());

    nextPage('page2');
    typeWriter("msg-text", "Mujhe pata tha tum 'Yes' hi kahogi! ❤️ Tujhse baat karna, tujhe sochna... sab kuch kitna sukoon deta hai na? Tu meri life ki sabse pyaari 'Pyaara Panguin' hai. 🎀", 50, () => {
        document.getElementById('next-to-photo').style.display = 'inline-block';
    });
}

// 3. Typewriter Effect Function
function typeWriter(id, text, speed, callback) {
    let i = 0;
    const element = document.getElementById(id);
    element.innerHTML = "";
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else if (callback) {
            callback();
        }
    }
    type();
}

// 4. Move "No" Button (Fun Interaction)
function moveNoButton() {
    const btn = document.getElementById('noBtn');
    const x = Math.random() * (window.innerWidth - btn.offsetWidth);
    const y = Math.random() * (window.innerHeight - btn.offsetHeight);
    btn.style.position = 'absolute';
    btn.style.left = x + 'px';
    btn.style.top = y + 'px';
}

// 5. Heart Trail on Mouse/Touch
document.addEventListener('mousemove', (e) => {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.className = 'heart-trail';
    heart.style.left = e.pageX + 'px';
    heart.style.top = e.pageY + 'px';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
});

// Custom Timer and Page switching
function nextPage(id) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    if(id === 'page4') startLetter();
}

function startLetter() {
    const letterText = "Humara ye khoobsurat rishta 13th December 2026 ko shuru hua tha... Teri aankhein... uff! Your eyes are like a galaxy, and I’m happily lost in them. ✨ I promise to be your partner forever. Let's make this journey unforgettable!";
    typeWriter("typewriter-letter", letterText, 40);
}

// Timer Logic
const startDate = new Date("2026-12-13T00:00:00");
setInterval(() => {
    const diff = new Date() - startDate;
    const days = Math.floor(diff / 86400000);
    const hrs = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    document.getElementById("timer").innerText = `Together: ${days}d ${hrs}h ${mins}m ${secs}s`;
}, 1000);

function togglePlay() { 
    if(song.paused) { song.play(); document.getElementById('playBtn').innerText = "⏸️"; }
    else { song.pause(); document.getElementById('playBtn').innerText = "▶️"; }
}
song.ontimeupdate = () => { document.getElementById('progress').style.width = (song.currentTime / song.duration) * 100 + "%"; };
