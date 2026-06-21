const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.getElementById("message");
const buttons = document.querySelector(".buttons");
const bgMusic = document.getElementById("bgMusic");

let heartsStarted = false;

/* 💌 TYPEWRITER */
function typeWriter(text, element, speed = 30) {
    element.innerHTML = "";
    let i = 0;

    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }

    typing();
}


/* ❤️ YES CLICK */
yesBtn.addEventListener("click", () => {

    buttons.style.display = "none";
    document.querySelector("h1").style.display = "none";
    document.querySelector(".subtitle").style.display = "none";

    /* 🎶 MUSIC START */
    bgMusic.volume = 0.5;
    bgMusic.play();

    document.body.style.background = `
        linear-gradient(135deg, #1a001f, #3b0a45, #ff5e7e)
    `;

    message.style.fontSize = "1.6rem";
    message.style.lineHeight = "2";
    message.style.color = "white";

    typeWriter(`
Wait... 😳

You actually said YES.

For a moment I didn’t even know how to react…
It felt like time slowed down just to understand what just happened.

I don’t know if this is real or a dream…
but I know I want to stay in this moment a little longer.

Because somehow… you just made everything feel different. ❤️
`, message);

    if (!heartsStarted) {
        heartsStarted = true;
        setInterval(createHeart, 400);
        setInterval(createEmojiBurst, 300);
    }
});


/* 😏 NO BUTTON ESCAPE */
noBtn.addEventListener("mouseover", () => {

    const container = document.querySelector(".container");
    const rect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const padding = 20;

    const maxX = rect.width - btnRect.width - padding;
    const maxY = 120;

    let x = Math.random() * maxX;
    let y = Math.random() * maxY;

    x = Math.max(padding, Math.min(x, maxX));
    y = Math.max(padding, Math.min(y, maxY));

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});


/* 💖 HEARTS */
function createHeart() {
    const heart = document.createElement("div");
    heart.innerHTML = "💖";

    heart.style.position = "absolute";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.bottom = "-20px";
    heart.style.fontSize = (Math.random() * 20 + 20) + "px";
    heart.style.opacity = 0.8;
    heart.style.zIndex = "9999";

    document.body.appendChild(heart);

    heart.animate([
        { transform: "translateY(0px)", opacity: 1 },
        { transform: `translateY(-${window.innerHeight + 100}px)`, opacity: 0 }
    ], {
        duration: 4000,
        easing: "linear"
    });

    setTimeout(() => heart.remove(), 4100);
}


/* 🎉 EMOJIS */
function createEmojiBurst() {
    const emojis = ["🎉", "🥳", "💖", "✨", "😍", "💫", "💘", "🎊", "😆"];

    const emoji = document.createElement("div");
    emoji.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

    emoji.style.position = "absolute";
    emoji.style.left = Math.random() * window.innerWidth + "px";
    emoji.style.top = "-20px";
    emoji.style.fontSize = "28px";
    emoji.style.pointerEvents = "none";
    emoji.style.zIndex = "9999";

    document.body.appendChild(emoji);

    emoji.animate([
        { transform: "translateY(0px)", opacity: 1 },
        { transform: `translateY(${window.innerHeight + 100}px)`, opacity: 0 }
    ], {
        duration: 3000,
        easing: "linear"
    });

    setTimeout(() => emoji.remove(), 3000);
}