let i = 0; // current slide
let j = document.querySelectorAll(".image-container img").length; // total slides
const images = document.querySelectorAll(".image-container img");
const dots = document.querySelectorAll(".dot-container button");
// console.log(dots);

// set initial active dot
indicator(1);

function next() {
    document.getElementById("content" + (i+1)).classList.remove("active");
    i = (i + 1) % j;
    document.getElementById("content" + (i+1)).classList.add("active");
    indicator(i+1);
}

function prev() {
    document.getElementById("content" + (i+1)).classList.remove("active");
    i = (i - 1 + j) % j;
    document.getElementById("content" + (i+1)).classList.add("active");
    indicator(i+1);
}

function indicator(num) {
    dots.forEach(dot => {
        dot.classList.remove("active-dot");
    });
    dots[num - 1].classList.add("active-dot");
}

function dot(index){
    images.forEach(function(image){
        image.classList.remove("active")
    });
    document.getElementById("content" + index).classList.add("active");
    i = index - 1;
    indicator(index);
}

// Auto Slide after a fixed interval
setInterval(() => {
    next();
}, 4000);  // change every 4 seconds
