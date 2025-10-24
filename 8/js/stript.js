"use strict";
const getwordElem = document.getElementById("word");
getwordElem.addEventListener("click", function () {
  if (!this.classList.contains("fade-in-out") && !this.classList.contains("color-change")) {
    this.classList.add("fade-in-out"); 
    setTimeout(() => {
      this.classList.remove("fade-in-out"); 
    }, 3000);
  } else if (this.classList.contains("fade-in-out")) {
    this.classList.remove("fade-in-out"); 
    this.classList.add("color-change"); 
    setTimeout(() => {
      this.classList.remove("color-change"); 
    }, 4000);
  } else if (this.classList.contains("color-change")) {
    this.classList.remove("color-change"); 
  }
});