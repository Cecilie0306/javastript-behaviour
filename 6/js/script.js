"use strict";

const getZoomBtn = document.getElementById("zoomBtn");
const getWordElem = document.getElementById("word");

getZoomBtn.addEventListener("click", function () {
  if (this.textContent === "Zoom ind") {
    getWordElem.style.fontSize = "5rem";
    getWordElem.style.color = "crimson";
    getWordElem.style.fontFamily = "'Courier New', monospace";
    
    this.textContent = "Zoom ud";
  } else {
    getWordElem.style.fontSize = "2.5rem";
    getWordElem.style.color = "black";
    getWordElem.style.fontFamily = "Arial, sans-serif";
    
    this.textContent = "Zoom ind";
  }
});