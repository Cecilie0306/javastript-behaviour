"use strict";

const body = document.body;

function updateBackground() {
  const width = window.innerWidth;

  if (width < 480) {
    body.style.background = "pink";
  } else if (width < 760) {
    body.style.background = "black";
  } else if (width < 960) {
    body.style.background = "green";
  } else if (width < 1024) {
    body.style.background = "grey";
  } else if (width > 1200) {
    body.style.background = "gold";
  } else {
    // Hvis bredden ligger mellem 1024 og 1200
    body.style.background = "white";
  }
}

// 🔹 Kald funktionen én gang når siden indlæses
updateBackground();

// 🔹 Kør funktionen igen hver gang vinduet ændrer størrelse
window.addEventListener("resize", updateBackground);