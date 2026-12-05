let index = 0;

const SLIDES = {
  F1: [
    "https://i.redd.it/7535qefswu3i1.jpeg",
    "https://i.redd.it/vzs58kck0g3i1.jpeg",
  ],
  WEC: [
    "https://preview.redd.it/spot-the-american-camaro-in-the-24hr-le-mans-v0-570wcj1n4e5b1.jpg?width=640&crop=smart&auto=webp&s=1b805d111c5edc76ae7dcfa8e66207dd717fab18",
    "https://www.fiawec.com/media/cache/hero_desktop/umbrella_media/dppiproduction-00005064-0066-6abbc9326d107188062004.jpg.webp",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/2026_6_Hours_of_Spa-Francorchamps_TF_Sport_Chevrolet_Corvette_Z06_LMGT3.R_No.33_%28DSC5992%29.jpg/1920px-2026_6_Hours_of_Spa-Francorchamps_TF_Sport_Chevrolet_Corvette_Z06_LMGT3.R_No.33_%28DSC5992%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  ],
  NAS: [
    "https://cf.nascar.com/nascar-galleries/gallery-images/2016/02/21/big_thumbnail/GettyImages-511617084.jpg",
    "https://cf.nascar.com/nascar-galleries/gallery-images/2016/02/21/big_thumbnail/GettyImages-511615166.jpg",
    "https://images.squarespace-cdn.com/content/v1/57cf18ae6b8f5ba693497e1a/f4760313-e028-401c-a666-71e7a3d0c087/Watchf_Associated_Press_Sports_Racing_animals_F_540224032.jpg?format=1000w",
    "https://images.squarespace-cdn.com/content/v1/57cf18ae6b8f5ba693497e1a/e2764ec8-7f31-4d8d-bd06-f3d247f980a8/APTOPIX_NASCAR_Talladega_Auto_Racing_080427023702.jpg?format=1000w",
  ],
  DTM: [
    "https://www.topgear.com/sites/default/files/news-listicle/image/1989.jpg?w=827&h=465",
    "https://upload.wikimedia.org/wikipedia/commons/1/15/DTM_2007_Oschersleben.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/DTM_car_mercedes2006_Haekkinen_racing.jpg/1920px-DTM_car_mercedes2006_Haekkinen_racing.jpg?utm_source=en.wikipedia.org&utm_campaign=image",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/DTM_car_mercedes2006.jpg/1920px-DTM_car_mercedes2006.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  ],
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
