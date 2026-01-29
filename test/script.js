let upButton = document.getElementById("up");
let downButton = document.getElementById("down");
let leftButton = document.getElementById("left");
let rightButton = document.getElementById("right");
let character = document.getElementById("character");

let steps = 80;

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
    y = y - steps;
    character.style.top = `${y}px`;
}
upButton.addEventListener("click", moveUp);

function moveDown() {
    y = y + steps;
    character.style.top = `${y}px`;
}
downButton.addEventListener("click", moveDown);


character.addEventListener("click", () => {
    character.classList.toggle("show-text");

     setTimeout(() => {
        character.classList.remove("show-text");
    }, 2000);
});


