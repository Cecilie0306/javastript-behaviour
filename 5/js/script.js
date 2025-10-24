"use strict"
const changeImageBtn = document.getElementById("changeImage");
const getImage = document.getElementById("imagePlaceholder");

changeImageBtn.addEventListener ("click", function (){
    if (this.textContent = "Before") {
        getImage.src="img/Before.png";
        this.textContent="After";
    }
    else {
        getImage.src="img/after.png";
        this.textContent="Before";
    }
});
