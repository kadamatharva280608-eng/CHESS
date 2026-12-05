
// KNIGHT'S ARENA - JAVASCRIPT

// 1. CREATE CHESSBOARD

const board = document.getElementById("chessboard");

const startingPosition = [
    "♜","♞","♝","♛","♚","♝","♞","♜",
    "♟","♟","♟","♟","♟","♟","♟","♟",
    "","","","","","","","",
    "","","","","","","","",
    "","","","","","","","",
    "","","","","","","","",
    "♙","♙","♙","♙","♙","♙","♙","♙",
    "♖","♘","♗","♕","♔","♗","♘","♖"
];

// Generate 64 chessboard squares

startingPosition.forEach((piece, index) => {

    const square = document.createElement("div");

    const row = Math.floor(index / 8);
    const col = index % 8;

    if ((row + col) % 2 === 0) {
        square.className = "square light";
    } else {
        square.className = "square dark";
    }

    square.textContent = piece;

    board.appendChild(square);

});


// 2. TOAST NOTIFICATION FUNCTION

const toast = document.getElementById("toast");

let toastTimer;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2800);

}


// 3. MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.innerHTML = isOpen
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';

    if (window.lucide) {
        lucide.createIcons();
    }

});


// Close menu after clicking a navigation link

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuToggle.innerHTML = '<i data-lucide="menu"></i>';

        if (window.lucide) {
            lucide.createIcons();
        }

    });

});


// 4. PLAY NOW BUTTON

document.getElementById("playNowBtn").addEventListener("click", () => {

    showToast("Welcome to Knight's Arena! Matchmaking demo is ready.");

});


// 5. SIGN UP BUTTON

document.querySelectorAll(".signup-btn").forEach(button => {

    button.addEventListener("click", () => {

        showToast("Sign-up demo: account creation will be available soon!");

    });

});


// 6. LOGIN BUTTON

document.querySelectorAll(".login-btn").forEach(button => {

    button.addEventListener("click", () => {

        showToast("Login demo: welcome back, chess player!");

    });

});


// 7. FEATURE CARD BUTTONS

document.querySelectorAll(".feature-action").forEach(button => {

    button.addEventListener("click", () => {

        const feature = button.dataset.feature;

        showToast(
            `${feature} selected — this demo section is coming soon!`
        );

    });

});


// 8. ACTIVATE ICONS

if (window.lucide) {

    lucide.createIcons();

}
