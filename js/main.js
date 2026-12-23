console.log("MAIN.JS VERSION 4");

/* =========================================================
   OUR STORY WRITTEN IN STARS
   Main File
========================================================= */

window.addEventListener("load", () => {

    console.log("✨ Our Story Written in Stars Loaded");

});
/* =========================================================
                        SIDE MENU
========================================================= */

const menuBtn = document.getElementById("menuBtn");

menuBtn.style.display = "none";

const sideMenu = document.getElementById("sideMenu");

const closeMenu = document.getElementById("closeMenu");

const menuOverlay = document.getElementById("menuOverlay");

const mainHub = document.getElementById("mainHub");

const storyCard = document.getElementById("storyCard");

const homeItem = document.getElementById("homeItem");

const storyItem = document.getElementById("storyItem");

const memoryCard = document.getElementById("memoryCard");

const memoryItem = document.getElementById("memoryItem");

const memoriesSection = document.getElementById("memoriesSection");

const playlistCard = document.getElementById("playlistCard");

const playlistItem = document.getElementById("playlistItem");

const playlistSection = document.getElementById("playlistSection");

const toolsCard = document.getElementById("toolsCard");

const toolsItem = document.getElementById("toolsItem");

const toolsSection = document.getElementById("toolsSection");

const toolsBackButton = document.getElementById("toolsBackButton");

const ageCalculatorSection = document.getElementById("ageCalculatorSection");

const countdownSection = document.getElementById("countdownSection");

const notesSection = document.getElementById("notesSection");

const developerToolCard = document.getElementById("developerToolCard");

const developersSection = document.getElementById("developersSection");

const developersBackButton = document.getElementById("developersBackButton");

const eventsCard = document.getElementById("eventsCard");

const eventsItem = document.getElementById("eventsItem");

const eventsSection = document.getElementById("eventsSection");

const eventsBackButton = document.getElementById("eventsBackButton");

function showSection(sectionToShow){

    // Hide every section
   mainHub.classList.remove("active");

 chapter1.classList.remove("active");

 memoriesSection.classList.remove("active");

 playlistSection.classList.remove("active");

 toolsSection.classList.remove("active");

 ageCalculatorSection.classList.remove("active");

countdownSection.classList.remove("active");

notesSection.classList.remove("active");

developersSection.classList.remove("active");

eventsSection.classList.remove("active");

    // Future pages
    // memoriesSection.classList.remove("active");
    // playlistSection.classList.remove("active");
    
    // Hide chapter content while changing pages
    chapterContent.classList.remove("show");

    setTimeout(()=>{

        if(sectionToShow === mainHub){

    menuBtn.style.display = "none";

}else{

    menuBtn.style.display = "flex";

}

        sectionToShow.classList.add("active");

        console.log("Showing:", sectionToShow.id);
console.log(menuBtn);

        if (sectionToShow === mainHub) {

    menuBtn.style.display = "none";

} else {

    menuBtn.style.display = "flex";

}

        // Only show chapter content for the Story page
        if(sectionToShow === chapter1){

            setTimeout(()=>{

                chapterContent.classList.add("show");

            },250);

        }

    },350);

}

function openMenu(){

    sideMenu.classList.add("show");

    menuOverlay.classList.add("show");

    menuBtn.style.opacity = "0";

menuBtn.style.pointerEvents = "none";

}

function closeSideMenu(){

    sideMenu.classList.remove("show");

    menuOverlay.classList.remove("show");

menuBtn.style.opacity = "1";

menuBtn.style.pointerEvents = "auto";

}

menuBtn.addEventListener("click", openMenu);

closeMenu.addEventListener("click", closeSideMenu);

menuOverlay.addEventListener("click", closeSideMenu);

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        closeSideMenu();

    }

});
function openStory(){

    showSection(chapter1);

    if(!storyStarted){

        changeChapter(1);

        storyStarted = true;

    }

    closeSideMenu();

}

storyCard.addEventListener("click",openStory);

storyItem.addEventListener("click",openStory);

function openMemories(){

    showSection(memoriesSection);

    closeSideMenu();

}

memoryCard.addEventListener("click", openMemories);

memoryItem.addEventListener("click", openMemories);

homeItem.addEventListener("click",()=>{

    closeSideMenu();

    showSection(mainHub);

})

function openPlaylist(){

    showSection(playlistSection);

    closeSideMenu();

}

playlistCard.addEventListener("click",openPlaylist);

playlistItem.addEventListener("click",openPlaylist);

function openTools(){

    showSection(toolsSection);

    closeSideMenu();

}

toolsCard.addEventListener("click",openTools);

toolsItem.addEventListener("click",openTools);

toolsBackButton.addEventListener("click",()=>{

    showSection(mainHub);

});

/* =========================================================
   ABOUT THE DEVELOPERS
========================================================= */

function openDevelopers() {
    showSection(developersSection);
    closeSideMenu();
}

developerToolCard.addEventListener(
    "click",
    openDevelopers
);

developersBackButton.addEventListener(
    "click",
    () => {
        showSection(toolsSection);
    }
);

/* =========================================================
   EVENTS
========================================================= */

function openEvents() {
    showSection(eventsSection);
    closeSideMenu();
}

eventsCard.addEventListener("click", openEvents);
eventsItem.addEventListener("click", openEvents);

eventsBackButton.addEventListener(
    "click",
    () => {
        showSection(mainHub);
    }
);