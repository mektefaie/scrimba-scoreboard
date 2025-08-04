let homeScore = document.getElementById("home-score");
let guestScore = document.getElementById("guest-score");

function addOneL() {
    homeScore.textContent = Number(homeScore.textContent) + 1;
}

function addTwoL() {
    homeScore.textContent = Number(homeScore.textContent) + 2;
}

function addThreeL() {
    homeScore.textContent = Number(homeScore.textContent) + 3;
}

function addOneR() {
    guestScore.textContent = Number(guestScore.textContent) + 1;
}

function addTwoR() {
    guestScore.textContent = Number(guestScore.textContent) + 2;
}

function addThreeR() {
    guestScore.textContent = Number(guestScore.textContent) + 3;
}