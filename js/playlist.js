/* =========================================================
   OUR STORY WRITTEN IN STARS
   Playlist Engine
   Offline / Local Audio
========================================================= */

"use strict";

/* =========================================================
   SONG DATA
========================================================= */

const playlistSongs = [

    /*
        ADD YOUR SONGS HERE.

        Example:

        {
            title: "Song Name",
            artist: "Artist Name",
            audio: "assets/music/song1.mp3",
            cover: "assets/images/music/song1.jpg"
        },

    */

    {
         title: "Casablanca",
         artist: "Bertie Higgins",
         audio: "assets/music/Casablanca.mp3",
         cover: "assets/images/music/1.jpg"
    },

    {
        title: "500 Miles",
        artist: "Peter Paul and Mary ",
        audio: "assets/music/500 Miles.mp3",
        cover: "assets/images/music/2.jpg"
    },

    {
        title: "Aankhein Khul",
        artist: "Lata Mangeshkar, Udit Narayan",
        audio: "assets/music/Aankhein Khul.mp3",
        cover: "assets/images/music/3.jpg"
    },

    {
        title: "Ae Ajnabi",
        artist: "Manisha Koirala, Udit Narayan",
        audio: "assets/music/Ae Ajnabi.mp3",
        cover: "assets/images/music/4.jpg"
    },

    {
            title: "Ae Kash Ke Hum",
            artist: "Kumar Sanu",
            audio: "assets/music/Ae Kash Ke Hum.mp3",
            cover: "assets/images/music/5.jpg"
    },

    {
            title: "Show Me The Meaning Of Being Lonely",
            artist: "Backstreet Boys",
            audio: "assets/music/Show Me The Meaning Of Being Lonely.mp3",
            cover: "assets/images/music/6.jpg"
    },

    {
            title: "Humko Humise Chura Lo",
            artist: "Lata Mangeshkar, Udit Narayan",
            audio: "assets/music/Humko Humise Chura Lo.mp3",
            cover: "assets/images/music/7.jpg"
    },

    {
            title: "Hum Mile Na Mile Hum Rahe Na Rahe",
            artist: " Kisna, Vivek Oberoi, A.R. Rahman",
            audio: "assets/music/Hum Mile Na Mile Hum Rahe Na Rahe.mp3",
            cover: "assets/images/music/8.jpg"
    },

    {
            title: "Hotel California",
            artist: "Eagles",
            audio: "assets/music/Hotel California.mp3",
            cover: "assets/images/music/9.jpg"
    },

    {
            title: "Tera Mera Rishta",
            artist: "Pritam, Mustafa Zahid",
            audio: "assets/music/Tera Mera Rishta.mp3",
            cover: "assets/images/music/10.jpg"
    },

    {
            title: "Ho Gaya Hai Tujhko",
            artist: "Lata Mangeshkar",
            audio: "assets/music/Ho Gaya Hai Tujhko.mp3",
            cover: "assets/images/music/11.jpg"
    },

    {
            title: "Like A Prayer",
            artist: "Madonna",
            audio: "assets/music/Like A Prayer.mp3",
            cover: "assets/images/music/12.jpg"
    },

    {
            title: "Frozen",
            artist: "Madonna",
            audio: "assets/music/Frozen.mp3",
            cover: "assets/images/music/13.jpg"
    },

    {
            title: "Maahi",
            artist: "Shaarib Toshi",
            audio: "assets/music/Maahi.mp3",
            cover: "assets/images/music/14.jpg"
    },

    {
            title: "Zara Sa",
            artist: "KK, Pritam",
            audio: "assets/music/Zara Sa.mp3",
            cover: "assets/images/music/15.jpg"
    },

    {
            title: "Roja",
            artist: "K.S. Chithra",
            audio: "assets/music/Roja.mp3",
            cover: "assets/images/music/17.jpg"
    },

    {
            title: "Tu Hi Haqeeqat",
            artist: "Pritam, Javed Ali",
            audio: "assets/music/Tu Hi Haqeeqat.mp3",
            cover: "assets/images/music/18.jpg"
    },

    {
            title: "Careless Whisper",
            artist: "George Michael",
            audio: "assets/music/Careless Whisper.mp3",
            cover: "assets/images/music/19.jpg"
    },

    {
            title: "Boulevard",
            artist: "Dan Byrd",
            audio: "assets/music/Boulevard.mp3",
            cover: "assets/images/music/20.jpg"
    },

    {
            title: "Main Yahaan Hoon",
            artist: "Madan Mohan, Udit Narayan",
            audio: "assets/music/Main Yahaan Hoon.mp3",
            cover: "assets/images/music/21.jpg"
    },

    {
            title: "Ya Ali",
            artist: "Zubin Garg, Pritam",
            audio: "assets/music/Ya Ali.mp3",
            cover: "assets/images/music/22.jpg"
    },

    {
            title: "Love Story",
            artist: "Indila",
            audio: "assets/music/Love Story.mp3",
            cover: "assets/images/music/23.jpg"
    },

    {
            title: "Teri Yaadon Mein",
            artist: "KK, Shreya Ghosal",
            audio: "assets/music/Teri Yaadon Mein.mp3",
            cover: "assets/images/music/24.jpg"
    },

    {
            title: "Zara Sa Jhoom Loon Main",
            artist: "Asha Bhosle",
            audio: "assets/music/Zara Sa Jhoom Loon Main.mp3",
            cover: "assets/images/music/25.jpg"
    },

    {
            title: "Kya Mujhe Pyar",
            artist: "Pritam, K.K.",
            audio: "assets/music/Kya Mujhe Pyar.mp3",
            cover: "assets/images/music/26.jpg"
    },

    {
            title: "Right Here Waiting",
            artist: "Richard Marx",
            audio: "assets/music/Right Here Waiting.mp3",
            cover: "assets/images/music/27.jpg"
    },

    {
            title: "Hymn For The Weekend",
            artist: "Coldplay",
            audio: "assets/music/Hymn For The Weekend.mp3",
            cover: "assets/images/music/28.jpg"
    },

    {
            title: "Mere Sapno Ki Rani",
            artist: "Kishore Kumar",
            audio: "assets/music/Mere Sapno Ki Rani.mp3",
            cover: "assets/images/music/29.jpg"
    },

    {
            title: "Rivers of Babylon",
            artist: "Boney M.",
            audio: "assets/music/Rivers of Babylon.mp3",
            cover: "assets/images/music/30.jpg"
    },

    {
            title: "María",
            artist: "Ricky Martin",
            audio: "assets/music/María.mp3",
            cover: "assets/images/music/01.jpg"
    },

    {
            title: "Dark Paradise",
            artist: "Lana Del Rey",
            audio: "assets/music/Dark Paradise.mp3",
            cover: "assets/images/music/31.jpg"
    },

    {
            title: "Mere Khwabon Mein",
            artist: "Jatin",
            audio: "assets/music/Mere Khwabon Mein.mp3",
            cover: "assets/images/music/32.jpg"
    },

    {
            title: "Somewhere Only We Know",
            artist: "Keane",
            audio: "assets/music/Somewhere Only We Know.mp3",
            cover: "assets/images/music/33.jpg"
    },

    {
            title: "Rimjhim Gire Sawan",
            artist: "Lata Mangeshkar",
            audio: "assets/music/Rimjhim Gire Sawan.mp3",
            cover: "assets/images/music/34.jpg"
    },

    {
            title: "Udi Teri Aankhon Se",
            artist: "Sunidhi Chauhan, Shail Hada",
            audio: "assets/music/Udi Teri Aankhon Se.mp3",
            cover: "assets/images/music/35.jpg"
    },

    {
            title: "Cheri Cheri Lady",
            artist: "Modern Talking",
            audio: "assets/music/Cheri Cheri Lady.mp3",
            cover: "assets/images/music/36.jpg"
    },

    {
            title: "Take Me Home",
            artist: "John Denver",
            audio: "assets/music/Take Me Home.mp3",
            cover: "assets/images/music/37.jpg"
    },

    {
            title: "Early In The Morning",
            artist: "S.O.M",
            audio: "assets/music/Early In The Morning.mp3",
            cover: "assets/images/music/38.jpg"
    },

    {
            title: "Perfect",
            artist: "Ed Sherren",
            audio: "assets/music/Perfect.mp3",
            cover: "assets/images/music/39.jpg"
    },

    {
            title: "Salamat",
            artist: "Arjit Singh",
            audio: "assets/music/Salamat.mp3",
            cover: "assets/images/music/40.jpg"
    }
    
];

/* =========================================================
   DOM
========================================================= */

const playlistList =
    document.getElementById("playlistList");

const playlistCount =
    document.getElementById("playlistCount");

const playerCover =
    document.getElementById("playerCover");

const playerSongTitle =
    document.getElementById("playerSongTitle");

const playerArtist =
    document.getElementById("playerArtist");

const playPauseBtn =
    document.getElementById("playPauseBtn");

const prevTrack =
    document.getElementById("prevTrack");

const nextTrack =
    document.getElementById("nextTrack");

const shuffleBtn =
    document.getElementById("shuffleBtn");

const repeatBtn =
    document.getElementById("repeatBtn");

const progressBar =
    document.getElementById("progressBar");

const currentTime =
    document.getElementById("currentTime");

const duration =
    document.getElementById("duration");

const volumeControl =
    document.getElementById("volumeControl");

/* =========================================================
   SAFETY CHECK
========================================================= */

const playlistElementsExist =
    playlistList &&
    playlistCount &&
    playerCover &&
    playerSongTitle &&
    playerArtist &&
    playPauseBtn &&
    prevTrack &&
    nextTrack &&
    shuffleBtn &&
    repeatBtn &&
    progressBar &&
    currentTime &&
    duration &&
    volumeControl;

/* =========================================================
   AUDIO
========================================================= */

const audio = new Audio();

audio.preload = "metadata";

audio.volume = 1;

/* =========================================================
   STATE
========================================================= */

let currentTrackIndex = 0;

let isShuffle = false;

/*
    Repeat modes:

    0 = off
    1 = repeat all
    2 = repeat one
*/

let repeatMode = 0;

let isPlaying = false;

/* =========================================================
   STORAGE
========================================================= */

const STORAGE_KEY =
    "ourStoryPlaylistState";

/* =========================================================
   HELPERS
========================================================= */

function formatTime(seconds){

    if(!Number.isFinite(seconds) || seconds < 0){

        return "0:00";

    }

    const minutes =
        Math.floor(seconds / 60);

    const remainingSeconds =
        Math.floor(seconds % 60);

    return (
        minutes +
        ":" +
        String(remainingSeconds).padStart(2,"0")
    );

}

function savePlaylistState(){

    try{

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({

                trackIndex: currentTrackIndex,

                currentTime: audio.currentTime || 0,

                isPlaying: isPlaying,

                shuffle: isShuffle,

                repeatMode: repeatMode,

                volume: audio.volume

            })
        );

    }catch(error){

        console.warn(
            "Playlist state could not be saved.",
            error
        );

    }

}

function loadPlaylistState(){

    try{

        const saved =
            localStorage.getItem(STORAGE_KEY);

        if(!saved){

            return null;

        }

        return JSON.parse(saved);

    }catch(error){

        console.warn(
            "Playlist state could not be loaded.",
            error
        );

        return null;

    }

}

/* =========================================================
   COVER
========================================================= */

function setPlayerCover(song){

    playerCover.innerHTML = "";

    const image =
        document.createElement("img");

    image.src = song.cover;

    image.alt = song.title;

    image.loading = "eager";

    image.className = "playerCoverImage";

    image.onerror = () => {

        playerCover.innerHTML = `
            <div id="playerCoverPlaceholder">
                ♪
            </div>
        `;

    };

    playerCover.appendChild(image);

}

/* =========================================================
   UPDATE PLAYER INFORMATION
========================================================= */

function updatePlayerInfo(){

    if(!playlistSongs.length){

        playerSongTitle.textContent =
            "No songs added";

        playerArtist.textContent =
            "Add music to your playlist";

        return;

    }

    const song =
        playlistSongs[currentTrackIndex];

    playerSongTitle.textContent =
        song.title;

    playerArtist.textContent =
        song.artist;

    setPlayerCover(song);

}

/* =========================================================
   LOAD SONG
========================================================= */

function loadTrack(
    index,
    shouldAutoplay = false,
    savedPosition = 0
){

    if(!playlistSongs.length){

        return;

    }

    if(index < 0){

        index =
            playlistSongs.length - 1;

    }

    if(index >= playlistSongs.length){

        index = 0;

    }

    currentTrackIndex = index;

    const song =
        playlistSongs[currentTrackIndex];

    audio.src = song.audio;

    audio.load();

    updatePlayerInfo();

    renderPlaylist();

    updateProgress();

    if(savedPosition > 0){

        const restorePosition = () => {

            try{

                audio.currentTime =
                    Math.min(
                        savedPosition,
                        audio.duration || savedPosition
                    );

            }catch(error){

                console.warn(
                    "Could not restore playback position.",
                    error
                );

            }

            audio.removeEventListener(
                "loadedmetadata",
                restorePosition
            );

        };

        audio.addEventListener(
            "loadedmetadata",
            restorePosition
        );

    }

    if(shouldAutoplay){

        playTrack();

    }else{

        isPlaying = false;

        updatePlayButton();

    }

}

/* =========================================================
   PLAY
========================================================= */

function playTrack(){

    if(!playlistSongs.length){

        return;

    }

    audio.play()
        .then(() => {

            isPlaying = true;

            updatePlayButton();

            savePlaylistState();

        })
        .catch(error => {

            console.warn(
                "Audio could not start.",
                error
            );

            isPlaying = false;

            updatePlayButton();

        });

}

/* =========================================================
   PAUSE
========================================================= */

function pauseTrack(){

    audio.pause();

    isPlaying = false;

    updatePlayButton();

    savePlaylistState();

}

/* =========================================================
   PLAY / PAUSE
========================================================= */

function togglePlayPause(){

    if(!playlistSongs.length){

        return;

    }

    if(isPlaying){

        pauseTrack();

    }else{

        playTrack();

    }

}

/* =========================================================
   NEXT TRACK
========================================================= */

function getNextTrackIndex(){

    if(!playlistSongs.length){

        return 0;

    }

    if(isShuffle){

        if(playlistSongs.length === 1){

            return currentTrackIndex;

        }

        let nextIndex;

        do{

            nextIndex =
                Math.floor(
                    Math.random() *
                    playlistSongs.length
                );

        }while(
            nextIndex === currentTrackIndex
        );

        return nextIndex;

    }

    return (
        currentTrackIndex + 1
    ) % playlistSongs.length;

}

function playNextTrack(){

    if(!playlistSongs.length){

        return;

    }

    if(
        !isShuffle &&
        repeatMode === 0 &&
        currentTrackIndex ===
        playlistSongs.length - 1
    ){

        pauseTrack();

        audio.currentTime = 0;

        updateProgress();

        return;

    }

    const nextIndex =
        getNextTrackIndex();

    loadTrack(
        nextIndex,
        true
    );

}

/* =========================================================
   PREVIOUS TRACK
========================================================= */

function playPreviousTrack(){

    if(!playlistSongs.length){

        return;

    }

    /*
        If more than three seconds into the current song,
        Previous goes back to the beginning first.
    */

    if(audio.currentTime > 3){

        audio.currentTime = 0;

        updateProgress();

        return;

    }

    let previousIndex;

    if(isShuffle){

        previousIndex =
            Math.floor(
                Math.random() *
                playlistSongs.length
            );

    }else{

        previousIndex =
            currentTrackIndex - 1;

        if(previousIndex < 0){

            previousIndex =
                playlistSongs.length - 1;

        }

    }

    loadTrack(
        previousIndex,
        true
    );

}

/* =========================================================
   PLAYLIST RENDERING
========================================================= */

function renderPlaylist(){

    if(!playlistList){

        return;

    }

    playlistList.innerHTML = "";

    playlistCount.textContent =
        playlistSongs.length +
        (
            playlistSongs.length === 1
                ? " song"
                : " songs"
        );

    playlistSongs.forEach(
        (song,index) => {

            const button =
                document.createElement("button");

            button.type = "button";

            button.className =
                "playlistSong";

            if(
                index === currentTrackIndex
            ){

                button.classList.add("active");

            }

            const cover =
                document.createElement("img");

            cover.className =
                "playlistSongCover";

            cover.src =
                song.cover;

            cover.alt =
                song.title;

            cover.loading =
                "lazy";

            cover.onerror = () => {

                cover.style.visibility =
                    "hidden";

            };

            const info =
                document.createElement("div");

            info.className =
                "playlistSongInfo";

            const title =
                document.createElement("p");

            title.className =
                "playlistSongTitle";

            title.textContent =
                song.title;

            const artist =
                document.createElement("p");

            artist.className =
                "playlistSongArtist";

            artist.textContent =
                song.artist;

            info.appendChild(title);

            info.appendChild(artist);

            const playIcon =
                document.createElement("span");

            playIcon.className =
                "playlistSongPlay";

            playIcon.textContent =
                index === currentTrackIndex &&
                isPlaying
                    ? "❚❚"
                    : "▶";

            button.appendChild(cover);

            button.appendChild(info);

            button.appendChild(playIcon);

            button.addEventListener(
                "click",
                () => {

                    if(
                        currentTrackIndex === index
                    ){

                        togglePlayPause();

                    }else{

                        loadTrack(
                            index,
                            true
                        );

                    }

                }
            );

            playlistList.appendChild(button);

        }
    );

}

/* =========================================================
   PLAY BUTTON
========================================================= */

function updatePlayButton(){

    if(!playPauseBtn){

        return;

    }

    playPauseBtn.textContent =
        isPlaying
            ? "❚❚"
            : "▶";

    playPauseBtn.setAttribute(
        "aria-label",
        isPlaying
            ? "Pause"
            : "Play"
    );

    renderPlaylist();

}

/* =========================================================
   PROGRESS
========================================================= */

function updateProgress(){

    if(
        !progressBar ||
        !currentTime ||
        !duration
    ){

        return;

    }

    const current =
        audio.currentTime || 0;

    const total =
        audio.duration || 0;

    currentTime.textContent =
        formatTime(current);

    duration.textContent =
        formatTime(total);

    if(total > 0){

        progressBar.value =
            (current / total) * 100;

    }else{

        progressBar.value = 0;

    }

}

/* =========================================================
   SHUFFLE
========================================================= */

function updateShuffleButton(){

    shuffleBtn.classList.toggle(
        "active",
        isShuffle
    );

    shuffleBtn.setAttribute(
        "aria-label",
        isShuffle
            ? "Shuffle on"
            : "Shuffle off"
    );

}

/* =========================================================
   REPEAT
========================================================= */

function updateRepeatButton(){

    repeatBtn.classList.toggle(
        "active",
        repeatMode !== 0
    );

    if(repeatMode === 0){

        repeatBtn.textContent =
            "🔁";

        repeatBtn.setAttribute(
            "aria-label",
            "Repeat off"
        );

    }

    else if(repeatMode === 1){

        repeatBtn.textContent =
            "🔁";

        repeatBtn.setAttribute(
            "aria-label",
            "Repeat all"
        );

    }

    else{

        repeatBtn.textContent =
            "🔂";

        repeatBtn.setAttribute(
            "aria-label",
            "Repeat one"
        );

    }

}

/* =========================================================
   EVENT LISTENERS
========================================================= */

if(playlistElementsExist){

    playPauseBtn.addEventListener(
        "click",
        togglePlayPause
    );

    nextTrack.addEventListener(
        "click",
        playNextTrack
    );

    prevTrack.addEventListener(
        "click",
        playPreviousTrack
    );

    shuffleBtn.addEventListener(
        "click",
        () => {

            isShuffle =
                !isShuffle;

            updateShuffleButton();

            savePlaylistState();

        }
    );

    repeatBtn.addEventListener(
        "click",
        () => {

            repeatMode++;

            if(repeatMode > 2){

                repeatMode = 0;

            }

            updateRepeatButton();

            savePlaylistState();

        }
    );

    progressBar.addEventListener(
        "input",
        () => {

            if(!audio.duration){

                return;

            }

            audio.currentTime =
                (
                    Number(progressBar.value) /
                    100
                ) *
                audio.duration;

            updateProgress();

        }
    );

    volumeControl.addEventListener(
        "input",
        () => {

            audio.volume =
                Number(volumeControl.value);

            savePlaylistState();

        }
    );

    audio.addEventListener(
        "timeupdate",
        () => {

            updateProgress();

        }
    );

    audio.addEventListener(
        "loadedmetadata",
        () => {

            updateProgress();

        }
    );

    audio.addEventListener(
        "play",
        () => {

            isPlaying = true;

            updatePlayButton();

        }
    );

    audio.addEventListener(
        "pause",
        () => {

            isPlaying = false;

            updatePlayButton();

            savePlaylistState();

        }
    );

    audio.addEventListener(
        "ended",
        () => {

            if(repeatMode === 2){

                audio.currentTime = 0;

                playTrack();

                return;

            }

            if(
                repeatMode === 0 &&
                !isShuffle &&
                currentTrackIndex ===
                playlistSongs.length - 1
            ){

                isPlaying = false;

                updatePlayButton();

                savePlaylistState();

                return;

            }

            playNextTrack();

        }
    );

    audio.addEventListener(
        "error",
        () => {

            console.error(
                "Could not load audio:",
                playlistSongs[currentTrackIndex]
            );

        }
    );

    /*
        Save playback position periodically.
    */

    audio.addEventListener(
        "timeupdate",
        () => {

            savePlaylistState();

        }
    );

}

/* =========================================================
   RESTORE PREVIOUS SESSION
========================================================= */

function restorePlaylistState(){

    if(!playlistSongs.length){

        return;

    }

    const saved =
        loadPlaylistState();

    if(!saved){

        loadTrack(
            0,
            false
        );

        return;

    }

    currentTrackIndex =
        Number.isInteger(saved.trackIndex)
            ? Math.min(
                Math.max(
                    saved.trackIndex,
                    0
                ),
                playlistSongs.length - 1
            )
            : 0;

    isShuffle =
        Boolean(saved.shuffle);

    repeatMode =
        Number.isInteger(saved.repeatMode)
            ? Math.min(
                Math.max(
                    saved.repeatMode,
                    0
                ),
                2
            )
            : 0;

    if(
        typeof saved.volume === "number"
    ){

        audio.volume =
            Math.min(
                Math.max(
                    saved.volume,
                    0
                ),
                1
            );

        volumeControl.value =
            audio.volume;

    }

    loadTrack(
        currentTrackIndex,
        false,
        Number(saved.currentTime) || 0
    );

    updateShuffleButton();

    updateRepeatButton();

    /*
        We intentionally DO NOT autoplay automatically.

        Browsers block automatic audio playback in many situations.
        The user can press Play.
    */

}

/* =========================================================
   INITIALIZE
========================================================= */

if(playlistElementsExist){

    renderPlaylist();

    updateShuffleButton();

    updateRepeatButton();

    restorePlaylistState();

}