// 1. Dynamic Greeting
const hr = new Date().getHours();
const greet = hr < 12 ? "Good Morning" : hr < 18 ? "Good Afternoon" : "Good Evening";
document.getElementById('greeting').innerText = `🐧 ${greet}, Reshmin! 🐧`;

// 2. Start (Confetti burst)
function startEverything() {
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#ff4081', '#ffffff'] });
    nextPage('page2');
    
    typeWriter("msg-text", "Mujhe pata tha tum 'Yes' hi kahogi! ❤️ Kyunki mera dil jaanta hai ki jo connection humara hai, wo ekdam special hai. Taiyar ho meri feelings padhne ke liye? ✨", 50, () => {
        document.getElementById('nextBtn').style.display = 'block';
    });
}

// 3. NO Button Bhagega logic
function handleNo() {
    document.getElementById('error-msg').style.display = 'block';
    const btn = document.getElementById('noBtn');
    btn.style.position = 'absolute';
    btn.style.left = Math.random() * (window.innerWidth - 100) + 'px';
    btn.style.top = Math.random() * (window.innerHeight - 100) + 'px';
}
function moveNoButton() { handleNo(); }

// 4. Typewriter Function
function typeWriter(id, text, speed, cb) {
    let i = 0; const el = document.getElementById(id); el.innerHTML = "";
    function run() {
        if (i < text.length) { el.innerHTML += text.charAt(i); i++; setTimeout(run, speed); }
        else if (cb) cb();
    }
    run();
}

// 5. Page Navigation & Long Letter
function nextPage(id) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    
    if(id === 'page4') {
        const longLetter = `
            Reshmin, mera pyaara panguin... ❤️ <br><br>
            Aaj main wo sab bolna chahta hoon jo shayad baaton mein nahi kah paata. Humara ye khoobsurat rishta <b>13th December 2026</b> ko shuru hua tha, aur sach bolun toh, tab se meri duniya badal gayi hai.<br><br>
            Bhale hi humein saath mein zyada waqt nahi hua, par jitna bhi time maine tumhare saath bitaya hai, wo meri life ka sabse precious part ban chuka hai. Tumse baat karna, tumhare baare mein sochna... ye sab mujhe ek alag hi sukoon deta hai.<br><br>
            <b>Teri aankhein... uff!</b> 👀 Wo bilkul ek galaxy ki tarah hain, itni gehri ki main unmein hamesha ke liye kho sakta hoon. Jab bhi tu mujhe dekhti hai, aisa lagta hai ki waqt thamm gaya hai aur bas hum dono hain.<br><br>
            Reshmin, tum sirf meri partner nahi ho, tum meri sabse acchi dost aur meri <b>favorite person</b> bhi ho. Main waada karta hoon ki main hamesha tumhare saath khada rahunga, chahe haalaat jo bhi hon.<br><br>
            Main janta hoon abhi humare paas sirf ye ek hi photo hai, par main us din ka intezaar kar raha hoon jab humari gallery hazaron pyaari yaadon se bhari hogi. ✨<br><br>
            You are my ultimate <b>Pookie Gurl</b> aur main tumhe kabhi khona nahi chahta. <br><br>
            "Are you a magician? Because whenever I look at you, everyone else disappears." 🪄✨<br><br>
            I love you, Reshmin. Hamesha aise hi rehna! ❤️
        `;
        typeWriter("typewriter-letter", longLetter, 30);
    }
}

// 6. Relationship Timer (13 Dec 2026)
const start = new Date("2026-12-13T00:00:00");
setInterval(() => {
    const diff = new Date() - start;
    const d = Math.floor(diff/86400000);
    const h = Math.floor((diff%86400000)/3600000);
    const m = Math.floor((diff%3600000)/60000);
    const s = Math.floor((diff%60000)/1000);
    document.getElementById("timer").innerText = `Together: ${d}d ${h}h ${m}m ${s}s`;
}, 1000);
