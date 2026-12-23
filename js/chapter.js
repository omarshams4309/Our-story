/* =========================================================
   STORY CHAPTER SYSTEM
========================================================= */
const startButton = document.getElementById("startButton");
const intro = document.getElementById("intro");
const chapter1 = document.getElementById("chapter1");
const galleryTitle = document.getElementById("galleryTitle");

startButton.addEventListener("click", () => {

    startButton.disabled = true;

    const chapterContent = document.getElementById("chapterContent");

chapterContent.classList.remove("show");

    intro.classList.add("hide");

    setTimeout(() => {

        mainHub.classList.add("active");

menuBtn.style.display = "flex";

    },1200);

});
const chapterNumber = document.getElementById("chapterNumber");
const chapterTitle = document.getElementById("chapterTitle");
const chapterDate = document.getElementById("chapterDate");
const chapterText = document.getElementById("chapterText");
const pageIndicator = document.getElementById("pageIndicator");
const continueBtn = document.getElementById("continueBtn");
const previousPageBtn = document.getElementById("previousPageBtn");
const previousChapterBtn = document.getElementById("previousChapterBtn");
const storyBackButton = document.getElementById("storyBackButton");

let currentChapter = 1;
let currentPage = 0;
let storyStarted = false;
let isNavigating = false;
let typingToken = 0;
let chapterTypeTimer = null;

const chapters = {

    1: {

        number: "Chapter One",

        title: "How It All Began",

        date: "23 May 2024",

        pages: [

`The day two ordinary lives began writing one extraordinary story.

The truth is, we didn't just randomly end up meeting — 
it feels like it was always meant to happen.
We got admitted into the same coaching of Shawkat Sir, 
you came to the same time when I read, 
you noticed me, a robotic boy.
I noticed you too, a charming cute girl..
you started talking to me — 
and somewhere in the middle of all that, 
you, politely with beautiful smile and cute gesture, 
wanted help with a physics math problem. 

This made me fall for you.`,

`But once I noticed you, 
I couldn't stop noticing you. 
Your baby-like innocence, 
the cuteness in the smallest things you did, 
the way you talked, your accent, your heavenly smile — 
I started paying attention to all of it. 
You probably had no idea, jaanpakhi, 
but I was watching, quietly falling, 
one ordinary moment at a time. 
Small things, one after another, 
all quietly pulling us toward each other. 
By Allah's will, I think that's exactly 
how we were meant to become one.`,

`I was never someone who spoke easily with girls, jaan. 
Talking to you wasn't natural for me — 
I was timid, honestly. 
I remember how long I stared at my phone before 
I sent that first message. 

Just a simple "hi," 

but my heart was pounding like 
I was about to do something impossible.

That was the beginning — not of a plan, 
but of a destiny neither of us saw coming.`

],
        gallery: galleries.chapter1

    },

    2: {

        number: "Chapter Two",

        title: "Our First Birthday Together",

        date: "25 September 2024",

        pages:[

`The first birthday I celebrated with you 
became one of the happiest days of my life.
That day, we spent time together in a way 
that felt different from anything before. 
You wore a red saree and 
you looked exactly like a little red fairy — 
I don't think I'll ever forget how you looked that day. 
Every time I close my eyes and think back to it, 
that image is the first thing that comes to mind.`,

`Our first kiss happened that day too, and honestly, 
I was so nervous, so scared in the moment. 
But when you pulled me close in the lift and 
kissed me, 
I remember just how soft your lips were — 
I got lost in it completely.
We also had our first photoshoot together that day. 
And somewhere in the middle of all of it, 
I felt something quiet and pure between us — 
a kind of closeness I hadn't felt before.
That birthday didn't just belong to you. 

A part of it became ours.`

],

        gallery: galleries.chapter2

    },

    3: {

        number: "Chapter Three",

        title: "Every Year, Still Choosing You",

        date: "Every 23rd of May",

        pages:[

`Every year passes, yet one thing never changes — 
choosing you.
Our first anniversary became a reminder 
of how far we'd come. 
In such a short time, 
we had already built so many memories, 
grown so deeply connected — 
it still amazes me when I think about it. 
The first year was just the beginning, 
and I knew then that, 
I wanted to keep building this story with you,
year after year, chapter after chapter.`,

`Our second anniversary reminded me that 
every year with you becomes even more precious. 
There's no awkwardness left between us anymore, no shyness — 
we've come completely into each other's world, 
nothing left unknown, nothing left unshared. 
Being together this long, 
we've become each other's habit, 
in the most beautiful way.
Every year feels like a milestone for us. 
And with every one we cross, 
I find myself loving you more, 
feeling closer to you than before. 
I hope this journey of ours never has an ending. 
And I hope this chapter never reaches its final page.`

],
        gallery: galleries.chapter3

    },

    4: {

    number: "Chapter Four",

    title: "When Love Was Tested",

    date: "Every Storm We Survived",

    pages: [

`Love was never meant to be perfect.
There were days when silence replaced conversations.
Negativity affected us.
Days when misunderstandings felt bigger than us.

We were hurt.

We cried.

We questioned everything.`,

`There were nights I lay awake with the fear that 
you might leave me — 
that one day you'd just walk away from all of this. 
I was scared you'd hide things from me, 
scared that whatever we had would slowly fade 
the way ordinary relationships do, worn down by time.
Negativity crept in more than once, and we felt it. 
We overthought the smallest things until they felt unbearable, 
we hurt ourselves more than anyone else ever could.`,

`But every single time,
when we reached the end of the road,
we still chose each other.
And looking back now,

I'm thankful we never gave up.

Because every storm we survived
became another reason
to hold your hand tighter.`

],

    gallery: galleries.chapter4

},

5: {

    number: "Chapter Five",

    title: "The Little Moments That Became Our World",

    date: "Our Beautiful Experiences",

    pages: [

`After you came, I started living the life,
I learnt how beautiful and meaningful,
our life could be.

We studied together,
chasing dreams while secretly stealing moments to smile.

We played like children,
forgetting how fast time was passing.

We wandered beneath open skies,
finding peace in the beauty of nature.

Sometimes the rain found us,
and instead of running away,
we laughed as every drop became another memory.`,

`We talked for hours,
night after night,
about everything...
and sometimes about nothing at all.

We made cute reels,
trying to capture moments
that were already unforgettable.

We went on countless little dates,
proving that it was never the place—
it was always the company.

We watched movies together,
and listened to songs
that slowly became a part of us.`,

`We travelled together,
discovering places we'd never seen before.

We sang together,
without caring whether the notes were perfect.

Little by little,
our hearts learned to understand each other,
even before words were spoken.

The shyness disappeared.
The awkwardness faded.

We came so much close to each other,
discovered each other,
spent the most enjoyable time together,
and got addicted to this another kind of love.

Being with you simply became...
home.`,

`We filled our days with little mischief,
laughed until our faces hurt,
and shared countless meals together.

Looking back now,
I realize it was never one grand moment
that built our story.

It was hundreds of little memories,
countless beautiful experiences,
and endless reasons
to fall in love with you again.

I want to be a part of
every memory you create,
every experience you live,
every dream you chase,
and every chapter your life has yet to write.

No matter where life takes us,
let us keep collecting
new memories,
new dreams,
new experiences,
new discoveries,
and new stories—

together.`

    ],

    gallery: galleries.chapter5

}

};
function updateStoryNavigation() {

    const atFirstPageOfStory = (currentChapter === 1 && currentPage === 0);
    const atFirstChapter     = (currentChapter <= 1);

    previousPageBtn.disabled = isNavigating || atFirstPageOfStory;
    previousChapterBtn.disabled = isNavigating || atFirstChapter;

}

function updateContinueLabel() {

    if (currentPage < chapters[currentChapter].pages.length - 1) {
        continueBtn.textContent = "✨ Continue Our Story";
    } else if (!chapters[currentChapter + 1]) {
        continueBtn.textContent = "✨ More Chapters Coming Soon";
    } else {
        continueBtn.textContent = "Continue →";
    }

}

// changeChapter(n)        -> opens Page 1 of chapter n
// changeChapter(n, page)  -> opens a specific page
function changeChapter(chapter, page = 0){

    if (!chapters[chapter]) return;

    const data = chapters[chapter];

    page = Math.min(Math.max(page, 0), data.pages.length - 1);

    typingToken++;
    clearTimeout(chapterTypeTimer);

    chapter1.scrollTop = 0;

    currentChapter = chapter;
    currentPage = page;

    chapterNumber.textContent = data.number;
    chapterTitle.textContent = data.title;
    chapterDate.textContent = data.date;

    currentGallery = data.gallery;
    currentImage = 0;

    createDots();

    memoryBtn.textContent = currentGallery.button;
    galleryTitle.textContent = currentGallery.title;

    chapterText.innerHTML = "";

    continueBtn.classList.remove("show");
    memoryBtn.classList.remove("show");

    updatePageIndicator();
    updateStoryNavigation();
    updateContinueLabel();

    chapterTypeTimer = setTimeout(() => {
        typeWriter(data.pages[currentPage]);
    }, 700);

}

// Fade out, open (chapter, page), fade in. Used by Previous Page,
// Previous Chapter and Continue.
function transitionToChapter(chapter, page = 0, outDelay = 750){

    if (isNavigating || !chapters[chapter]) return;

    isNavigating = true;

    typingToken++;
    clearTimeout(chapterTypeTimer);

    continueBtn.classList.remove("show");
    memoryBtn.classList.remove("show");

    updateStoryNavigation();   // locks both previous buttons

    chapter1.classList.add("transitionOut");

    setTimeout(() => {

        changeChapter(chapter, page);

        chapter1.classList.remove("transitionOut");

        void chapter1.offsetWidth;

        chapter1.classList.add("transitionIn");

        setTimeout(() => {

            chapter1.classList.remove("transitionIn");

            isNavigating = false;

            updateStoryNavigation();   // unlock with the correct state

        }, 900);

    }, outDelay);

}

function updatePageIndicator(){

    const chapter = chapters[currentChapter];

    if(chapter.pages){

        pageIndicator.textContent =
            `Page ${currentPage + 1} of ${chapter.pages.length}`;

        pageIndicator.classList.add("show");

    }
    else{

        pageIndicator.classList.remove("show");

    }

}

previousPageBtn.addEventListener("click", () => {

    if (isNavigating) return;

    // Chapter 1, Page 1 = absolute beginning
    if (currentChapter === 1 && currentPage === 0) return;

    // Previous page inside the same chapter
    if (currentPage > 0) {

        clearTimeout(chapterTypeTimer);

        currentPage--;

        continueBtn.classList.remove("show");
        memoryBtn.classList.remove("show");

        updatePageIndicator();
        updateStoryNavigation();

        typeWriter(chapters[currentChapter].pages[currentPage]);

        return;
    }

    // Page 1 of this chapter -> LAST page of the previous chapter
    const previousChapterNumber = currentChapter - 1;

    if (chapters[previousChapterNumber]) {

        transitionToChapter(
            previousChapterNumber,
            chapters[previousChapterNumber].pages.length - 1
        );

    }

});

previousChapterBtn.addEventListener("click", () => {

    if (isNavigating) return;

    // Chapter 1 has no previous chapter
    if (currentChapter <= 1) return;

    // Always opens Page 1 of the previous chapter
    transitionToChapter(currentChapter - 1, 0);

});

function refreshStoryLayout(){

    const storyScroll = document.getElementById("storyScroll");
    const chapterTop = document.getElementById("chapterTop");
    const chapterText = document.getElementById("chapterText");

    chapterTop.classList.remove("compact");

    storyScroll.style.overflowY = "hidden";
    storyScroll.scrollTop = 0;

    requestAnimationFrame(() => {

        const containerHeight = storyScroll.clientHeight;
        const textHeight = chapterText.offsetHeight;

        // Short story → center vertically
        if(textHeight < containerHeight){

            storyScroll.style.display = "flex";
            storyScroll.style.alignItems = "center";
            storyScroll.style.justifyContent = "center";

        }else{

            storyScroll.style.display = "block";

        }

        // Very long story → compact header + scrolling
        if(storyScroll.scrollHeight > storyScroll.clientHeight){

            chapterTop.classList.add("compact");

            storyScroll.style.overflowY = "auto";

        }

    });

}

function typeWriter(text, speed = 50){

    // Each run gets its own ticket; older runs stop themselves.
    const myToken = ++typingToken;

    chapterText.innerHTML = "";

    const storyScroll = document.getElementById("storyScroll");

    storyScroll.scrollTop = 0;

    continueBtn.classList.remove("show");
    memoryBtn.classList.remove("show");

    let i = 0;

    function type(){

        if (myToken !== typingToken) return;   // cancelled

        if(i < text.length){

            if(text[i] === "\n"){
                chapterText.innerHTML += "<br>";
            }else{
                chapterText.innerHTML += text[i];
            }

            if (storyScroll.scrollHeight > storyScroll.clientHeight) {
                storyScroll.scrollTop = storyScroll.scrollHeight;
            }

            i++;

            let delay = speed;

            const ch = text[i];

            if (".!?".includes(ch)) {
                delay += 180;
            }
            else if (",;:".includes(ch)) {
                delay += 90;
            }

            setTimeout(type, delay);

        }else{

            updateContinueLabel();

            setTimeout(() => {

                if (myToken !== typingToken) return;   // cancelled

                if (currentPage === chapters[currentChapter].pages.length - 1) {
                    memoryBtn.classList.add("show");
                }

                continueBtn.classList.add("show");

            }, 300);

        }

    }

    type();

}

continueBtn.addEventListener("click", () => {

    if (isNavigating) return;

    isNavigating = true;   // a double click can no longer skip a page

    continueBtn.classList.remove("show");
    memoryBtn.classList.remove("show");

    setTimeout(() => {

        const chapter = chapters[currentChapter];

        if (currentPage < chapter.pages.length - 1) {

            // next page in the same chapter
            currentPage++;

            isNavigating = false;

            updatePageIndicator();

            updateStoryNavigation();   // re-enables Previous Page

            chapter1.scrollTo({
                top:0,
                behavior:"smooth"
            });

            typeWriter(chapter.pages[currentPage]);

        }
        else if (chapters[currentChapter + 1]) {

            // first page of the next chapter
            isNavigating = false;   // transitionToChapter() takes the lock itself

            transitionToChapter(currentChapter + 1, 0, 900);

        }
        else {

            // very last page of the story
            isNavigating = false;

            memoryBtn.classList.add("show");
            continueBtn.classList.add("show");

            continueBtn.textContent = "✨ More Chapters Coming Soon ✨";

        }

    },100);

});
storyBackButton.addEventListener("click", () => {

    showSection(mainHub);

});