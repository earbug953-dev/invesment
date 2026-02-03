const menuBtn = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
});

document.querySelectorAll(".dropdown-parent, .dropdown-parentt, .dropdown-parenttt")
.forEach(parent => {
    parent.addEventListener("click", () => {
        parent.classList.toggle("open");
    });
});



const menuBtnn = document.getElementById("menu-togglee");
const navv = document.getElementById("nav");

menuBtnn.addEventListener("click", () => {
    navv.classList.toggle("open");
});


