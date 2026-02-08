function celebrateLove() {
  const heartContainer = document.createElement("div");
  heartContainer.className = "heart-burst";
  document.body.appendChild(heartContainer);

  for (let i = 0; i < 25; i++) {
    const heart = document.createElement("span");
    heart.innerHTML = "❤";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDelay = Math.random() * 0.3 + "s";
    heartContainer.appendChild(heart);
  }

  setTimeout(() => {
    document.getElementById("loveModal").classList.add("show");
    heartContainer.remove();
  }, 800);
}

function closeModal() {
  document.getElementById("loveModal").classList.remove("show");
}
