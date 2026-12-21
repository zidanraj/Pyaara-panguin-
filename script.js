function nextPage(pageId) {
    document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

function handleNo() {
    const errorMsg = document.getElementById('error-msg');
    errorMsg.style.display = 'block';
    
    // Thoda fun element: No button ko move bhi kar sakte hain but abhi ke liye sirf message
    const noBtn = document.querySelector('.no-btn');
    noBtn.style.position = 'relative';
    noBtn.style.left = Math.random() * 50 + 'px';
    noBtn.style.top = Math.random() * 50 + 'px';
}

// Anniversary: 13 Dec 2026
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

    document.getElementById("timer").innerHTML = 
        `Together for: ${days}d ${hours}h ${mins}m ${secs}s`;
}

setInterval(updateTimer, 1000);
updateTimer();
