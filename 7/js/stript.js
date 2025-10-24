"use strict";

const getwordElem = document.getElementById("word");

getwordElem.addEventListener("click", function () {
    if (this.textContent === "") {
        this.innerHTML = "<strong>Mere end forventet – hver gang.</strong>";
    } else {
        this.innerHTML = "Hej Verden";
    }
});