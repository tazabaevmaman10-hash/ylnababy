const startOverlay = document.getElementById("startOverlay");
const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const modal = document.getElementById("giftModal");
const modalLayout = document.getElementById("modalLayout");
const music = document.getElementById("valentineMusic");
const giftMsg = document.getElementById("giftMsg");
const slideshowImg = document.getElementById("slideshow");
const gifts = document.querySelectorAll(".gift");
const finalSection = document.getElementById("finalSection");
const surpriseBtn = document.getElementById("surpriseBtn");

const photoArray = ["image_5c2bc0.png", "image_5c2b25.png", "image_5c2761.png"];
const confessionData = [
  "heeeey yo u finally opened the 1st gift! 🎀 Now goo down to the 1st floor, find shelf A57 and claim ur prize. Hope u like it",
  "honestly i've been thinking about this for a long, so i wanted to make ur day brighter",
  "so yeah... I'd love to get to know you much better"
];

let photoIndex = 0;
let openedGiftsCount = 0;

startOverlay.addEventListener("click", () => {
  document.documentElement.requestFullscreen().catch(() => {});
  music.play().then(() => { 
    music.pause(); 
    music.currentTime = 0; 
  });
  startOverlay.style.display = "none";
});

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 150);
  const y = Math.random() * (window.innerHeight - 50);
  noBtn.style.position = "fixed";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
  document.getElementById("chaseText").style.opacity = "1";
});

yesBtn.addEventListener("click", () => {
  modal.classList.add("show");
  setTimeout(() => modalLayout.classList.add("transformed"), 100);
  music.loop = true;
  music.play();
  confetti({ particleCount: 150, spread: 70 });
  setInterval(rotatePhotos, 2000);
});

function rotatePhotos() {
  slideshowImg.style.opacity = "0";
  setTimeout(() => {
    photoIndex = (photoIndex + 1) % photoArray.length;
    slideshowImg.src = photoArray[photoIndex];
    slideshowImg.style.opacity = "1";
  }, 500);
}

function typeWriter(text, i, fnCallback) {
  if (i < text.length) {
    giftMsg.innerHTML = text.substring(0, i+1);
    setTimeout(() => typeWriter(text, i + 1, fnCallback), 40);
  } else if (fnCallback) {
    setTimeout(fnCallback, 700);
  }
}

gifts.forEach((gift, index) => {
  gift.addEventListener("click", () => {
    if (gift.classList.contains("opened")) return;
    gift.classList.add("opened");
    gift.innerHTML = "✨";
    openedGiftsCount++;
    giftMsg.innerHTML = "";
    typeWriter(confessionData[index], 0, () => {
      if (openedGiftsCount === 3) {
        finalSection.style.display = "block";
      }
    });
  });
});

surpriseBtn.onclick = () => {
  music.pause();
  music.currentTime = 0;
  window.open("https://youtu.be/CQ5yZde5ZAE?si=MiciNfn_l0tObsmL");
};

function restartApp() {
  // 1. Reset music
  music.pause();
  music.currentTime = 0;

  // 2. Hide Modal and Reset Layout
  modal.classList.remove("show");
  modalLayout.classList.remove("transformed");

  // 3. Reset Gift Progress
  openedGiftsCount = 0;
  giftMsg.innerHTML = "";
  finalSection.style.display = "none";
  
  gifts.forEach(gift => {
    gift.classList.remove("opened");
    gift.innerHTML = gift.id.replace('g', ''); // Puts 1, 2, 3 back
  });

  // 4. Reset Send Button
  const sendBtn = document.getElementById("sendBtn");
  sendBtn.innerHTML = "Send to Me 💌";
  sendBtn.style.background = "white";
  sendBtn.style.color = "#ff4d94";
  document.getElementById("userMessage").value = "";

  // 5. Exit Fullscreen (Optional)
  if (document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }

  // 6. Show Start Overlay again
  startOverlay.style.display = "flex";
}