const noBtn = document.getElementById("noBtn");
  const yesBtn = document.getElementById("yesBtn");
  const heart = document.getElementById("heart");
  const buttonsBox = document.querySelector(".buttons");

  noBtn.addEventListener("mouseenter", () => {
    const boxRect = buttonsBox.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const maxX = boxRect.width - btnRect.width;
    const maxY = boxRect.height - btnRect.height;

    noBtn.style.left = Math.random() * maxX + "px";
    noBtn.style.top = Math.random() * maxY + "px";
  });

  yesBtn.addEventListener("click", () => {
    heart.style.display = "block";
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
  });