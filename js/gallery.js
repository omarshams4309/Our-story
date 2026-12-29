/* =========================================================
   STORY GALLERY
========================================================= */

// ---------- Images ----------

const memoryBtn = document.getElementById("memoryBtn");

const storyGallery = document.getElementById("storyGallery");
const galleryImage = document.getElementById("galleryImage");
const prevImage = document.getElementById("prevImage");
const nextImage = document.getElementById("nextImage");
const closeGallery = document.getElementById("closeGallery");
const galleryDots = document.getElementById("galleryDots");
const memoryViewer = document.getElementById("memoryViewer");
const viewerImage = document.getElementById("viewerImage");
const viewerOverlay = document.getElementById("viewerOverlay");
const closeViewer = document.getElementById("closeViewer");
const viewerPrev = document.getElementById("viewerPrev");
const viewerNext = document.getElementById("viewerNext");

let currentMemory = 0;

const galleries = {

    chapter1: {

        title: "The Beginning of Our Story",

        button: "✨ Beginning of Our Story ✨",

        images: [

            "assets/images/story/story1.jpg",
            "assets/images/story/story2.jpg",
            "assets/images/story/story3.jpg",
            "assets/images/story/story4.jpg",
            "assets/images/story/story5.jpg",
            "assets/images/story/story6.jpg",
            "assets/images/story/story7.jpg",
            "assets/images/story/story8.jpg",
            "assets/images/story/story9.jpg",
            "assets/images/story/story10.jpg",
            "assets/images/story/story11.jpg"

        ]

    },

    chapter2: {

        title: "First Birthday Memories",

        button: "🎂 First Birthday Story 🎂",

        images: [

            "assets/images/birthday/birthday1.jpg",
            "assets/images/birthday/birthday2.jpg",
            "assets/images/birthday/birthday3.jpg",
            "assets/images/birthday/birthday4.jpg",
            "assets/images/birthday/birthday5.jpg",
            "assets/images/birthday/birthday6.jpg"

        ]

    },

    chapter3: {

    title: "Our Anniversary Memories",

    button: "💖 Our Anniversary Memories 💖",

    images: [

        "assets/images/anniversary/anniversary1.jpg",
        "assets/images/anniversary/anniversary2.jpg",
        "assets/images/anniversary/anniversary3.jpg",
        "assets/images/anniversary/anniversary4.jpg",
        "assets/images/anniversary/anniversary5.jpg",
        "assets/images/anniversary/anniversary6.jpg",
        "assets/images/anniversary/anniversary7.jpg",
        "assets/images/anniversary/anniversary8.jpg",
        "assets/images/anniversary/anniversary9.jpg",
        "assets/images/anniversary/anniversary10.jpg",
        "assets/images/anniversary/anniversary11.jpg",
        "assets/images/anniversary/anniversary12.jpg",
        "assets/images/anniversary/anniversary13.jpg"

    ]

},

chapter4: {

    title: "Through Every Storm",

    button: "🤍 Through Every Storm 🤍",

    images: [

        "assets/images/storm/storm1.jpg",
        "assets/images/storm/storm2.jpg",
        "assets/images/storm/storm3.jpg",
        "assets/images/storm/storm4.jpg",
        "assets/images/storm/storm5.jpg",
        "assets/images/storm/storm6.jpg",
        "assets/images/storm/storm7.jpg",
        "assets/images/storm/storm8.jpg",
        "assets/images/storm/storm9.jpg",
        "assets/images/storm/storm10.jpg",
        "assets/images/storm/storm11.jpg",
        "assets/images/storm/storm12.jpg",
        "assets/images/storm/storm13.jpg",
        "assets/images/storm/storm14.jpg",
        "assets/images/storm/storm15.jpg",
        "assets/images/storm/storm16.jpg",
        "assets/images/storm/storm17.jpg",
        "assets/images/storm/storm18.jpg",
        "assets/images/storm/storm19.jpg",
        "assets/images/storm/storm20.jpg"

    ]

},

chapter5: {

    title: "Our Beautiful Experiences",

    button: "🌸 Our Experiences 🌸",

    images: [

        "assets/images/experiences/exp1.jpg",
        "assets/images/experiences/exp2.png",
        "assets/images/experiences/exp3.jpg",
        "assets/images/experiences/exp4.jpg",
        "assets/images/experiences/exp5.jpg",
        "assets/images/experiences/exp6.jpg",
        "assets/images/experiences/exp8.jpg",
        "assets/images/experiences/exp9.jpg",
        "assets/images/experiences/exp10.jpg",
        "assets/images/experiences/exp11.webp",
        "assets/images/experiences/exp12.jpg",
        "assets/images/experiences/exp13.jpg",
        "assets/images/experiences/exp14.jpg",
        "assets/images/experiences/exp15.jpg",
        "assets/images/experiences/exp16.jpg",
        "assets/images/experiences/exp17.jpg",
        "assets/images/experiences/exp18.jpg"


    ]

}

};

let currentGallery = galleries.chapter1;

// ---------- Current Image ----------

let currentImage = 0;

// ---------- Swipe ----------

let touchStartX = 0;
let touchEndX = 0;

// ---------- Create Dots ----------

function createDots(){

    galleryDots.innerHTML = "";

    currentGallery.images.forEach((image,index)=>{
        const dot = document.createElement("span");

        dot.className = "dot";

        if(index === currentImage){

            dot.classList.add("active");

        }

        dot.addEventListener("click",()=>{

    currentImage = index;

    updateGallery();

});

galleryDots.appendChild(dot);
    });

}

// ---------- Update Gallery ----------

function updateGallery(){

    galleryImage.classList.add("fade");

    setTimeout(() => {

        galleryImage.src = currentGallery.images[currentImage];

        galleryImage.onload = () => {

            galleryImage.classList.remove("fade");

            galleryImage.style.touchAction = "pan-y";

        };

        // Previous button

        if(currentImage === 0){

            prevImage.style.opacity = "0";
            prevImage.style.pointerEvents = "none";

        }else{

            prevImage.style.opacity = "1";
            prevImage.style.pointerEvents = "auto";

        }

        // Next button

        if(currentImage === currentGallery.images.length - 1){

            nextImage.style.opacity = "0";
            nextImage.style.pointerEvents = "none";

        }else{

            nextImage.style.opacity = "1";
            nextImage.style.pointerEvents = "auto";

        }

        createDots();

        preloadImages();

    },200);

}
function closeStoryGallery(){

    storyGallery.classList.remove("active");

}
// ---------- Open ----------

memoryBtn.addEventListener("click",()=>{

    currentImage = 0;

    updateGallery();

    preloadImages();

    storyGallery.classList.add("active");

});

// ---------- Close ----------

closeGallery.addEventListener("click", closeStoryGallery);

storyGallery.addEventListener("click",(e)=>{

    if(e.target===storyGallery){

        closeStoryGallery();

    }

});

// ---------- Next ----------

nextImage.addEventListener("click",()=>{

    if(currentImage < currentGallery.images.length-1){

        currentImage++;

        updateGallery();

    }

});

// ---------- Previous ----------

prevImage.addEventListener("click",()=>{

    if(currentImage > 0){

        currentImage--;

        updateGallery();

    }

});

/* =========================================================
   SWIPE GALLERY
========================================================= */

galleryImage.addEventListener("touchstart", (e) => {

    touchStartX = e.touches[0].clientX;

});

galleryImage.addEventListener("touchend", (e) => {

    touchEndX = e.changedTouches[0].clientX;

    handleSwipe();

});

function handleSwipe(){

    const distance = touchStartX - touchEndX;

    if(distance > 60){

        // Swipe Left → Next

        if(currentImage < currentGallery.images.length - 1){

            currentImage++;

            updateGallery();

        }

    }

    else if(distance < -60){

        // Swipe Right → Previous

        if(currentImage > 0){

            currentImage--;

            updateGallery();

        }

    }

}
/* =========================================================
   PRELOAD IMAGES
========================================================= */

function preloadImages(){

    const next = currentGallery.images[currentImage + 1];

    const prev = currentGallery.images[currentImage - 1];

    if(next){

        const img = new Image();

        img.src = next;

    }

    if(prev){

        const img = new Image();

        img.src = prev;

    }

}
