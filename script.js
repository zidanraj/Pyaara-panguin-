const song = document.getElementById("mySong");

// 1. Greeting
const hr = new Date().getHours();
const greetText = hr < 12 ? "Good Morning" : hr < 18 ? "Good Afternoon" : "Good Evening";
document.getElementById('greeting').innerText = `🐧 ${greetText}, Reshmin! 🐧`;

// 2. YES Button Click - Music Starts HERE
function startEverything() {
    // Hard Play music
    song.play().then(() => {
        console.log("Atif Aslam is playing...");
    }).catch(e => {
        console.log("Music blocked, waiting for interaction");
    });

    document.getElementById("player-container").classList.remove("hide-player");
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    nextPage('page2');
    
    typeWriter("msg-text", "Mujhe pata tha tum 'Yes' hi kahogi! ❤️ Tujhse baat karna, tujhe sochna... sab kuch kitna sukoon deta hai na? Tu meri life ki sabse pyaari 'Pyaara Panguin' hai. 🎀", 50, () => {
        document.getElementById('nextBtn').style.display = 'block';
    });
}

function handleNo() {
    document.getElementById('error-msg').style.display = 'block';
    const btn = document.getElementById('noBtn');
    btn.style.position = 'absolute';
    btn.style.left = Math.random() * (window.innerWidth - 100) + 'px';
    btn.style.top = Math.random() * (window.innerHeight - 100) + 'px';
}
function moveNoButton() { handleNo(); }

function typeWriter(id, text, speed, cb) {
    let i = 0; const el = document.getElementById(id); el.innerHTML = "";
    function run() {
        if (i < text.length) { el.innerHTML += text.charAt(i); i++; setTimeout(run, speed); }
        else if (cb) cb();
    }
    run();
}

function nextPage(id) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    if(id === 'page4') {
        typeWriter("typewriter-letter", "Humara ye khoobsurat rishta 13th December 2026 ko shuru hua tha... Teri aankhein... uff! Your eyes are like a galaxy, and I’m happily lost in them. I promise to be your Pyaara Panguin partner forever! ❤️", 40);
    }
}

// Timer (13 Dec 2026)
const start = new Date("2026-12-13T00:00:00");
setInterval(() => {
    const diff = new Date() - start;
    const d = Math.floor(diff/86400000);
    const h = Math.floor((diff%86400000)/3600000);
    const m = Math.floor((diff%3600000)/60000);
    const s = Math.floor((diff%60000)/1000);
    document.getElementById("timer").innerText = `Together: ${d}d ${h}h ${m}m ${s}s`;
}, 1000);

function togglePlay() { 
    if(song.paused) { song.play(); document.getElementById('playBtn').innerText = "⏸️"; }
    else { song.pause(); document.getElementById('playBtn').innerText = "▶️"; }
}
function changeTime(v) { song.currentTime += v; }
