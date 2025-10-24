"use strict"
const getNumber1Field = document.getElementById("number1")
const getNumber2Field = document.getElementById("number2")
const resultAdditionField = document.getElementById("resultAddition");
const additionBtn = document.getElementById("addNumbersBtn");

additionBtn.addEventListener ("click", () => {
    const number1 = Number(getNumber1Field.value);
    const number2 = Number(getNumber2Field.value);
    const result = number1 + number2
    resultAdditionField.value = result;
});

const getNumber3Field = document.getElementById("number3")
const getNumber4Field = document.getElementById("number4")
const resultSubstractionField = document.getElementById("resultSubstraction");
const substractionBtn = document.getElementById("substractNumbersBtn");

substractionBtn.addEventListener ("click", () => {
    const number3 = Number(getNumber3Field.value);
    const number4 = Number(getNumber4Field.value);
    const result = number3 - number4
    resultSubstractionField.value = result;
});

const getNumber5Field = document.getElementById("number5")
const getNumber6Field = document.getElementById("number6")
const resultDivisionField = document.getElementById("resultDivision");
const divisionBtn = document.getElementById("divisionNumbersBtn");

divisionBtn.addEventListener ("click", () => {
    const number5 = Number(getNumber5Field.value);
    const number6 = Number(getNumber6Field.value);
    const result = number5 / number6
    resultDivisionField.value = result;
});   

const getNumber7Field = document.getElementById("number7")
const getNumber8Field = document.getElementById("number8")
const resultMultiplicationField = document.getElementById("resultMultiplication");
const multiplicationBtn = document.getElementById("multiplicationNumbersBtn");

multiplicationBtn.addEventListener ("click", () => {
    const number7 = Number(getNumber7Field.value);
    const number8 = Number(getNumber8Field.value);
    const result = number7 * number8
    resultMultiplicationField.value = result;
});    