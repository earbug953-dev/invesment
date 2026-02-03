function cal() { 
    let unicons = document.getElementById("unicons").value;
    

    if (unicons === "michael") {
        document.getElementById("error-msg").innerHTML = " ! input a valid email";
    } else {
        document.getElementById("error-msg").innerHTML = " ! some thing went worng";
    }
}



const slides = document.querySelector('.slides');
const slide = document.querySelectorAll('.slide');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');

let index = 0;

// Function to update slide position
function showSlide() {
    slides.style.transform = `translateX(-${index * 100}%)`;
}

// Next slide
nextBtn.addEventListener('click', () => {
    index = (index + 1) % slide.length; // wrap around
    showSlide();
});

// Previous slide
prevBtn.addEventListener('click', () => {
    index = (index - 1 + slide.length) % slide.length; // wrap around
    showSlide();
});

// AUTO SLIDE FUNCTION — runs every 4 seconds
function autoSlide() {
    index = (index + 1) % slide.length;
    showSlide();
}
setInterval(autoSlide, 4000); // Change slide every 4s

document.querySelectorAll('.slide').forEach(slide => {
    slide.style.backgroundImage = 'url("images/boy.jpeg")';
    slide.style.backgroundSize = 'cover';
    slide.style.backgroundPosition = 'center';
    slide.style.width = '100%';
    slide.style.height = '500px';
});


const slidess = document.querySelectorAll('.slide');

// Example: 1st slide
slidess[0].style.backgroundImage = 'url("images/michael.jpeg")';

// Example: 2nd slide
slidess[1].style.backgroundImage = 'url("images/boy.jpeg")';

// Example: 3rd slide
slidess[2].style.backgroundImage = 'url("images/michael.jpeg")';

slidess[3].style.backgroundImage = 'url("images/boy.jpeg")';



async function loadPrices() {
    const url = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,binancecoin&vs_currencies=usd";

    const res = await fetch(url);
    const data = await res.json();

    document.getElementById("btc").innerHTML = `BTC: $${data.bitcoin.usd}`;
    document.getElementById("eth").innerHTML = `ETH: $${data.ethereum.usd}`;
    document.getElementById("bnb").innerHTML = `BNB: $${data.binancecoin.usd}`;
}

// load instantly
loadPrices();

// refresh every 10 seconds (10000ms)
setInterval(loadPrices, 10000);


$(".name-com").fadeOut(7000);









$(".dropdown-parent").hover(
  function () {
    $(this).find(".dropdown").stop(true, true).fadeIn(120);
  },
  function () {
    $(this).find(".dropdown").stop(true, true).fadeOut(120);
  }
);





$(".dropdown-parentt").hover(
  function () {
    $(this).find(".dropdownn").stop(true, true).fadeIn(120);
  },
  function () {
    $(this).find(".dropdownn").stop(true, true).fadeOut(120);
  }
);


$(".dropdown-parenttt").hover(
  function () {
    $(this).find(".dropdownnn").stop(true, true).fadeIn(120);
  },
  function () {
    $(this).find(".dropdownnn").stop(true, true).fadeOut(120);
  }
);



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








