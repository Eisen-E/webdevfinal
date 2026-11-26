let index = 0;
let height = 400;
let width = 400;

const SLIDES = {
    "F1": ["https://i.redd.it/7535qefswu3i1.jpeg", "https://i.redd.it/vzs58kck0g3i1.jpeg"]
};

function slideInit(urlArray) {
    let imageDiv = document.getElementById("slide");
    imageDiv.innerHTML = `<img src="${urlArray[index]}" alt="Slideshow" id="slideimg">`;
}

function backSlide(urlArray) {
    let imageDiv = document.getElementById("slide");
    index = (((index - 1) % urlArray.length) + urlArray.length) % urlArray.length;
    imageDiv.innerHTML = `<img src="${urlArray[index]}" alt="Slideshow" id="slideimg">`;
    console.log(urlArray[index]);
    console.log(index);
}

function forwardSlide(urlArray) {
    let imageDiv = document.getElementById("slide");
    index = (index + 1) % urlArray.length;
    imageDiv.innerHTML = `<img src="${urlArray[index]}" alt="Slideshow" id="slideimg">`;
}