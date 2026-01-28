let upButton = document.getElementById("up");
let downButton = document.getElementById("down");
let leftButton = document.getElementById("left");
let rightButton = document.getElementById("right");
let character = document.getElementById("character");

let steps = 30;

let x = 0;
let y = 0;

function moveRight() {
    x = x + steps;
    character.style.left = `${x}px`;
    character.style.transform = "scaleX(1)";
}

rightButton.addEventListener("click", moveRight);


function moveLeft() {
    x = x - steps;
    character.style.left = `${x}px`;
    character.style.transform = "scaleX(-1)";
}

leftButton.addEventListener("click", moveLeft);

function moveUp() {
    x = x - steps;
    character.style.top = `${x}px`;
}

upButton.addEventListener("click", moveUp);

function moveDown() {
    x = x + steps;
    character.style.top = `${x}px`;
}

downButton.addEventListener("click", moveDown);

