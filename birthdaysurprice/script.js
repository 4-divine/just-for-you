const PASSWORD = "ABA1407";

const story = [
  "Happy Birthday, my beautiful Favour 🎂💖",
  "This moment was created gently… with love and intention ✨",
  "Every word here exists because of how you make me feel 🌸",
  "Before the surprise… take a breath and feel how special you are 💕"
];

let line = 0;

function unlock() {
  const pass = document.getElementById("password").value;
  if (pass === PASSWORD) {
    document.getElementById("lock").style.display = "none";
    document.getElementById("main").classList.remove("hidden");

    const music = document.getElementById("music");
    music.volume = 0;
    music.play();
    fadeMusic(music);

    typeStory();
  } else {
    alert("Wrong password 😢");
  }
}

function fadeMusic(music) {
  let v = 0;
  const fade = setInterval(() => {
    if (v < 0.45) {
      v += 0.01;
      music.volume = v;
    } else {
      clearInterval(fade);
    }
  }, 200);
}

function typeStory() {
  if (line < story.length) {
    const p = document.createElement("p");
    document.getElementById("story").appendChild(p);

    let c = 0;
    const typing = setInterval(() => {
      p.textContent += story[line][c];
      c++;
      if (c === story[line].length) {
        clearInterval(typing);
        line++;
        setTimeout(typeStory, 1800);
      }
    }, 50);
  }
}

function unveil() {
  document.querySelector(".gift-box").style.display = "none";
  document.querySelector(".tap-text").style.display = "none";
  document.getElementById("gallery").classList.remove("hidden");
}

function openImage(n) {
  const texts = [
    "There’s something about you that makes the world feel softer… a beauty that gently holds attention 💕",
    "Every time I look at you, my heart feels calm and certain — like it knows where it belongs 🌸",
    "Favour… you are my favourite. My favourite smile, my favourite peace, my favourite thought 💖"
  ];

  document.getElementById("modalImg").src = `babe${n}.jpg`;
  document.getElementById("modalText").textContent = texts[n - 1];
  document.getElementById("modal").style.display = "block";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function fakeSend() {
  alert(
    "Oops 🥺\n\nI can’t see your message.\nBut if it’s lovely (and I know it is ❤️), please call me 📞"
  );
}
