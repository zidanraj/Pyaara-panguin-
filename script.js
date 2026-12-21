// 1. Start Everything
function startEverything() {
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#ff4081', '#ffffff'] });
    nextPage('page2');
    
    // Yahan \n use kiya hai taaki next line mein jaye bina <br> dikhaye
    typeWriter("msg-text", "Mujhe pata tha tum 'Yes' hi kahogi! ❤️ \n\nKyunki mera dil jaanta hai ki jo connection humara hai, wo ekdam special hai. Taiyar ho meri feelings padhne ke liye? ✨", 50, () => {
        document.getElementById('nextBtn').style.display = 'block';
    });
}

// 2. NO Button Bhagega logic
function handleNo() {
    document.getElementById('error-msg').style.display = 'block';
    const btn = document.getElementById('noBtn');
    btn.style.position = 'absolute';
    btn.style.left = Math.random() * (window.innerWidth - 100) + 'px';
    btn.style.top = Math.random() * (window.innerHeight - 100) + 'px';
}
function moveNoButton() { handleNo(); }

// 3. FIXED Typewriter (Ab tags nahi dikhayega)
function typeWriter(id, text, speed, cb) {
    let i = 0;
    const el = document.getElementById(id);
    el.innerHTML = "";
    function run() {
        if (i < text.length) {
            el.innerText = text.slice(0, i + 1); // innerText use kiya hai tags se bachne ke liye
            i++;
            setTimeout(run, speed);
        } else if (cb) {
            cb();
        }
    }
    run();
}

// 4. Page Navigation & Long Letter
function nextPage(id) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    
    if(id === 'page4') {
        // Yahan \n dala hai taaki spacing bani rahe
        const longLetter = `Reshmin, mera pyaara panguin... ❤️

Aaj main wo sab bolna chahta hoon jo shayad baaton mein nahi kah paata. Humara ye khoobsurat rishta 13th December 2026 ko shuru hua tha, aur sach bolun toh, tab se meri duniya badal gayi hai.

Bhale hi humein saath mein zyada waqt nahi hua, par jitna bhi waqt maine tumhare saath bitaya hai, wo meri life ka sabse precious part ban chuka hai. Tumse baat karna, tumhare baare mein sochna... ye sab mujhe ek alag hi sukoon deta hai.

Teri aankhein... uff! 👀 Your eyes are like a galaxy, and I’m happily lost in them. Jab bhi tu mujhe dekhti hai, aisa lagta hai ki waqt thamm gaya hai aur bas hum dono hain.

Reshmin, tum sirf meri partner nahi ho, tum meri sabse acchi dost aur meri favorite person bhi ho. Main waada karta hoon ki main hamesha tumhare saath khada rahunga, chahe haalaat jo bhi hon.

Main janta hoon abhi humare paas sirf ye ek hi photo hai, par main us din ka intezaar kar raha hoon jab humari gallery hazaron pyaari yaadon se bhari hogi. ✨

You are my ultimate Pookie Gurl aur main tumhe kabhi khona nahi chahta. 🎀

"Are you a magician? Because whenever I look at you, everyone else disappears." 🪄✨

I love you, Reshmin. Hamesha aise hi rehna! ❤️`;

        typeWriter("typewriter-letter", longLetter, 30);
    }
}

// 5. Relationship Timer (13 Dec 2026)
const start = new Date("2026-12-13T00:00:00");
setInterval(() => {
    const diff = new Date() - start;
    const d = Math.floor(diff/86400000);
    const h = Math.floor((diff%86400000)/3600000);
    const m = Math.floor((diff%3600000)/60000);
    const s = Math.floor((diff%60000)/1000);
    document.getElementById("timer").innerText = `Together: ${d}d ${h}h ${m}s`; // Sirf seconds tak rakha hai clean dikhne ke liye
}, 1000);
