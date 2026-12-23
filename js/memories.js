/* =========================================================
   OUR MEMORIES
   Google Photos Style Gallery
========================================================= */

(() => {

    const memoriesGrid = document.getElementById("memoriesGrid");

    const memoryLightbox = document.getElementById("memoryLightbox");
    const memoryStage = document.getElementById("memoryStage");
    const memoryImage = document.getElementById("memoryImage");
    const memoryClose = document.getElementById("memoryClose");
    const memoryPrev = document.getElementById("memoryPrev");
    const memoryNext = document.getElementById("memoryNext");
    const memoriesBackButton = document.getElementById("memoriesBackButton");

    /* =====================================================
       MEMORY IMAGES
    ===================================================== */

    const memoryPhotos = [
        "assets/images/memories/1.jpg",
        "assets/images/memories/2.jpg",
        "assets/images/memories/3.jpg",
        "assets/images/memories/4.jpg",
        "assets/images/memories/5.jpg",
        "assets/images/memories/6.jpg",
        "assets/images/memories/7.jpg",
        "assets/images/memories/8.jpg",
        "assets/images/memories/9.jpg",
        "assets/images/memories/10.jpg",
        "assets/images/memories/11.jpg",
        "assets/images/memories/12.jpg",
        "assets/images/memories/13.jpg",
        "assets/images/memories/14.jpg",
        "assets/images/memories/15.jpg",
        "assets/images/memories/16.jpg",
        "assets/images/memories/17.jpg",
        "assets/images/memories/18.jpg",
        "assets/images/memories/19.jpg",
        "assets/images/memories/20.jpg",
        "assets/images/memories/21.jpg",
        "assets/images/memories/22.jpg",
        "assets/images/memories/23.jpg",
        "assets/images/memories/24.jpg",
        "assets/images/memories/25.jpg",
        "assets/images/memories/26.jpg",
        "assets/images/memories/27.jpg",
        "assets/images/memories/28.jpg",
        "assets/images/memories/29.jpg",
        "assets/images/memories/30.jpg",
        "assets/images/memories/31.jpg",
        "assets/images/memories/32.jpg",
        "assets/images/memories/33.jpg",
        "assets/images/memories/34.jpg",
        "assets/images/memories/35.jpg",
        "assets/images/memories/36.webp",
        "assets/images/memories/37.jpg",
        "assets/images/memories/38.jpg",
        "assets/images/memories/39.jpg",
        "assets/images/memories/40.jpg",
        "assets/images/memories/41.jpg",
        "assets/images/memories/42.jpg",
        "assets/images/memories/43.jpg",
        "assets/images/memories/44.jpg",
        "assets/images/memories/45.jpg",
        "assets/images/memories/46.jpg",
        "assets/images/memories/47.jpg",
        "assets/images/memories/48.jpg",
        "assets/images/memories/49.jpg",
        "assets/images/memories/50.jpg",
        "assets/images/memories/51.jpg",
        "assets/images/memories/52.jpg",
        "assets/images/memories/53.jpg",
        "assets/images/memories/54.jpg",
        "assets/images/memories/55.jpg",
        "assets/images/memories/56.jpg",
        "assets/images/memories/57.jpg",
        "assets/images/memories/58.jpg",
        "assets/images/memories/59.jpg",
        "assets/images/memories/60.jpg",
        "assets/images/memories/61.jpg",
        "assets/images/memories/62.jpg"
    ];

    /* =====================================================
       STATE
    ===================================================== */

    let currentIndex = 0;

    let scale = 1;

    let translateX = 0;
    let translateY = 0;

    let startX = 0;
    let startY = 0;

    let startTranslateX = 0;
    let startTranslateY = 0;

    let isDragging = false;

    let pinchStartDistance = 0;
    let pinchStartScale = 1;

    /* =====================================================
       BUILD GALLERY
    ===================================================== */

    function buildMemoriesGallery(){

        memoriesGrid.innerHTML = "";

        memoryPhotos.forEach((src, index) => {

            const tile = document.createElement("button");

            tile.type = "button";

            tile.className = "memoryTile";

            tile.setAttribute(
                "aria-label",
                `Open memory ${index + 1}`
            );

            const image = document.createElement("img");

            image.src = src;

            image.alt = `Memory ${index + 1}`;

            image.loading = index < 4 ? "eager" : "lazy";

            image.draggable = false;

            tile.appendChild(image);

            memoriesGrid.appendChild(tile);

            tile.addEventListener("click", () => {

                openMemory(index);

            });

        });

    }

    /* =====================================================
       OPEN
    ===================================================== */

    function openMemory(index){

        if(index < 0 || index >= memoryPhotos.length){

            return;

        }

        currentIndex = index;

        resetTransform();

        memoryImage.src = memoryPhotos[currentIndex];

        memoryLightbox.classList.add("active");

        memoryLightbox.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.classList.add("memoryViewerOpen");

        updateNavigation();

    }

    /* =====================================================
       CLOSE
    ===================================================== */

    function closeMemory(){

        memoryLightbox.classList.remove("active");

        memoryLightbox.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.classList.remove("memoryViewerOpen");

        resetTransform();

    }

    /* =====================================================
       NEXT
    ===================================================== */

    function nextMemory(){

        if(currentIndex >= memoryPhotos.length - 1){

            return;

        }

        currentIndex++;

        showMemory();

    }

    /* =====================================================
       PREVIOUS
    ===================================================== */

    function previousMemory(){

        if(currentIndex <= 0){

            return;

        }

        currentIndex--;

        showMemory();

    }

    /* =====================================================
       SHOW MEMORY
    ===================================================== */

    function showMemory(){

        resetTransform();

        memoryImage.classList.add("changing");

        setTimeout(() => {

            memoryImage.src = memoryPhotos[currentIndex];

            memoryImage.onload = () => {

                memoryImage.classList.remove("changing");

            };

        }, 120);

        updateNavigation();

    }

    /* =====================================================
       NAVIGATION BUTTONS
    ===================================================== */

    function updateNavigation(){

        if(currentIndex === 0){

            memoryPrev.classList.add("disabled");

        }else{

            memoryPrev.classList.remove("disabled");

        }

        if(currentIndex === memoryPhotos.length - 1){

            memoryNext.classList.add("disabled");

        }else{

            memoryNext.classList.remove("disabled");

        }

    }

    /* =====================================================
       RESET ZOOM
    ===================================================== */

    function resetTransform(){

        scale = 1;

        translateX = 0;

        translateY = 0;

        applyTransform();

    }

    /* =====================================================
       APPLY TRANSFORM
    ===================================================== */

    function applyTransform(){

        memoryImage.style.transform =
            `translate3d(${translateX}px, ${translateY}px, 0)
             scale(${scale})`;

    }

    /* =====================================================
       ZOOM
    ===================================================== */

    function zoomIn(){

        scale = Math.min(scale + 0.5, 4);

        applyTransform();

    }

    /* =====================================================
       DOUBLE CLICK / DOUBLE TAP
    ===================================================== */

    let lastTap = 0;

    memoryStage.addEventListener("click", (event) => {

        if(event.target !== memoryImage){

            return;

        }

        const now = Date.now();

        if(now - lastTap < 300){

            if(scale > 1){

                resetTransform();

            }else{

                scale = 2;

                applyTransform();

            }

        }

        lastTap = now;

    });

    /* =====================================================
       MOUSE WHEEL ZOOM
    ===================================================== */

    memoryStage.addEventListener(
        "wheel",
        (event) => {

            if(!memoryLightbox.classList.contains("active")){

                return;

            }

            event.preventDefault();

            if(event.deltaY < 0){

                scale = Math.min(scale + 0.2, 4);

            }else{

                scale = Math.max(scale - 0.2, 1);

            }

            applyTransform();

        },
        { passive:false }
    );

    /* =====================================================
       MOUSE DRAG
    ===================================================== */

    memoryImage.addEventListener("pointerdown", (event) => {

        if(scale <= 1){

            return;

        }

        isDragging = true;

        memoryImage.setPointerCapture(event.pointerId);

        startX = event.clientX;

        startY = event.clientY;

        startTranslateX = translateX;

        startTranslateY = translateY;

    });

    memoryImage.addEventListener("pointermove", (event) => {

        if(!isDragging){

            return;

        }

        translateX =
            startTranslateX +
            (event.clientX - startX);

        translateY =
            startTranslateY +
            (event.clientY - startY);

        applyTransform();

    });

    memoryImage.addEventListener("pointerup", () => {

        isDragging = false;

    });

    memoryImage.addEventListener("pointercancel", () => {

        isDragging = false;

    });

  /* =====================================================
       TOUCH PINCH
    ===================================================== */

    memoryImage.addEventListener("touchstart", (event) => {

        if(event.touches.length !== 2){

            return;

        }

        event.preventDefault();

        pinchStartDistance =
            getTouchDistance(event.touches[0], event.touches[1]);

        pinchStartScale = scale;

    }, { passive:false });

    memoryImage.addEventListener("touchmove", (event) => {

        if(event.touches.length !== 2){

            return;

        }

        event.preventDefault();

        const distance =
            getTouchDistance(
                event.touches[0],
                event.touches[1]
            );

        const ratio =
            distance / pinchStartDistance;

        scale =
            Math.max(
                1,
                Math.min(
                    4,
                    pinchStartScale * ratio
                )
            );

        applyTransform();

    }, { passive:false });

    memoryImage.addEventListener("touchend", (event) => {

        if(event.touches.length === 0){

            if(scale < 1.05){

                resetTransform();

            }

        }

    });

    function getTouchDistance(a, b){

        const x = a.clientX - b.clientX;

        const y = a.clientY - b.clientY;

        return Math.sqrt(
            x * x + y * y
        );

    }

    /* =====================================================
       BUTTONS
    ==================================================== */
    
    memoryClose.addEventListener(
        "click",
        closeMemory
    );

    memoryPrev.addEventListener(
        "click",
        previousMemory
    );

    memoryNext.addEventListener(
        "click",
        nextMemory
    );

    memoriesBackButton.addEventListener("click", () => {

    showSection(mainHub);

});

    /* =====================================================
       CLICK LEFT / RIGHT SIDE
    ===================================================== */

    memoryStage.addEventListener("click", (event) => {

        if(event.target !== memoryStage){

            return;

        }

        const width = memoryStage.clientWidth;

        if(event.clientX < width * 0.25){

            previousMemory();

        }

        else if(event.clientX > width * 0.75){

            nextMemory();

        }

    });

    /* =====================================================
       KEYBOARD
    ===================================================== */

    document.addEventListener("keydown", (event) => {

        if(!memoryLightbox.classList.contains("active")){

            return;

        }

        if(event.key === "Escape"){

            closeMemory();

        }

        else if(event.key === "ArrowLeft"){

            previousMemory();

        }

        else if(event.key === "ArrowRight"){

            nextMemory();

        }

    });

    /* =====================================================
       PRELOAD
    ===================================================== */

    function preloadImages(){

        memoryPhotos.forEach(src => {

            const image = new Image();

            image.src = src;

        });

    }

    /* =====================================================
       INITIALIZE
    ===================================================== */

    buildMemoriesGallery();

    preloadImages();

})();