(() => {

/* =========================================================
                    NOTES
        Offline Notes System
========================================================= */

/* =========================================================
                    ELEMENTS
========================================================= */

const notesSection =
    document.getElementById("notesSection");

const notesToolCard =
    document.getElementById("notesToolCard");

const notesBackButton =
    document.getElementById("notesBackButton");

const newNoteButton =
    document.getElementById("newNoteButton");

const emptyNewNoteButton =
    document.getElementById("emptyNewNoteButton");

const noteEditor =
    document.getElementById("noteEditor");

const noteEditorTitle =
    document.getElementById("noteEditorTitle");

const noteTitleInput =
    document.getElementById("noteTitleInput");

const noteBodyInput =
    document.getElementById("noteBodyInput");

const saveNoteButton =
    document.getElementById("saveNoteButton");

const cancelNoteButton =
    document.getElementById("cancelNoteButton");

const notesEmptyState =
    document.getElementById("notesEmptyState");

const notesList =
    document.getElementById("notesList");

/* =========================================================
                    STORAGE
========================================================= */

const NOTES_STORAGE_KEY =
    "ourStoryWrittenInStars_notes";

/* =========================================================
                    STATE
========================================================= */

let notes = [];

let editingNoteId = null;

/* =========================================================
                    LOAD NOTES
========================================================= */

function loadNotes(){

    try {

        const savedNotes =
            localStorage.getItem(
                NOTES_STORAGE_KEY
            );

        if(savedNotes){

            const parsedNotes =
                JSON.parse(savedNotes);

            if(Array.isArray(parsedNotes)){

                notes = parsedNotes;

            }

        }

    }catch(error){

        console.error(
            "Could not load notes:",
            error
        );

        notes = [];

    }

}

/* =========================================================
                    SAVE NOTES
========================================================= */

function saveNotes(){

    try {

        localStorage.setItem(
            NOTES_STORAGE_KEY,
            JSON.stringify(notes)
        );

    }catch(error){

        console.error(
            "Could not save notes:",
            error
        );

    }

}

/* =========================================================
                    CREATE NOTE ID
========================================================= */

function createNoteId(){

    return Date.now().toString() +
        "-" +
        Math.random()
            .toString(36)
            .substring(2, 9);

}

/* =========================================================
                    FORMAT DATE
========================================================= */

function formatNoteDate(timestamp){

    const date =
        new Date(timestamp);

    return date.toLocaleString(
        "en-US",
        {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit"
        }
    );

}

/* =========================================================
                    RENDER NOTES
========================================================= */

function renderNotes(){

    notesList.innerHTML = "";

    /*
        Newest edited note first
    */

    const sortedNotes =
        [...notes].sort(
            (a, b) =>
                b.updatedAt -
                a.updatedAt
        );

    if(sortedNotes.length === 0){

        notesEmptyState.classList.remove(
            "hidden"
        );

        return;

    }

    notesEmptyState.classList.add(
        "hidden"
    );

    sortedNotes.forEach(
        note => {

            const card =
                document.createElement(
                    "article"
                );

            card.className =
                "noteCard";

            const cardContent =
                document.createElement(
                    "div"
                );

            cardContent.className =
                "noteCardContent";

            const title =
                document.createElement(
                    "h2"
                );

            title.className =
                "noteCardTitle";

            title.textContent =
                note.title ||
                "Untitled Note";

            const preview =
                document.createElement(
                    "p"
                );

            preview.className =
                "noteCardPreview";

            preview.textContent =
                note.body ||
                "No text in this note.";

            const date =
                document.createElement(
                    "small"
                );

            date.className =
                "noteCardDate";

            date.textContent =
                "Edited " +
                formatNoteDate(
                    note.updatedAt
                );

            cardContent.appendChild(
                title
            );

            cardContent.appendChild(
                preview
            );

            cardContent.appendChild(
                date
            );

            const actions =
                document.createElement(
                    "div"
                );

            actions.className =
                "noteCardActions";

            const editButton =
                document.createElement(
                    "button"
                );

            editButton.type =
                "button";

            editButton.className =
                "noteEditButton";

            editButton.textContent =
                "Edit";

            editButton.setAttribute(
                "aria-label",
                "Edit note"
            );

            editButton.addEventListener(
                "click",
                event => {

                    event.stopPropagation();

                    openEditor(note);

                }
            );

            const deleteButton =
                document.createElement(
                    "button"
                );

            deleteButton.type =
                "button";

            deleteButton.className =
                "noteDeleteButton";

            deleteButton.textContent =
                "Delete";

            deleteButton.setAttribute(
                "aria-label",
                "Delete note"
            );

            deleteButton.addEventListener(
                "click",
                event => {

                    event.stopPropagation();

                    deleteNote(
                        note.id
                    );

                }
            );

            actions.appendChild(
                editButton
            );

            actions.appendChild(
                deleteButton
            );

            card.appendChild(
                cardContent
            );

            card.appendChild(
                actions
            );

            /*
                Clicking the card itself
                also opens the note.
            */

            card.addEventListener(
                "click",
                () => {

                    openEditor(note);

                }
            );

            notesList.appendChild(
                card
            );

        }
    );

}

/* =========================================================
                    OPEN EDITOR
========================================================= */

function openEditor(note = null){

    noteEditor.classList.remove(
        "hidden"
    );

    notesEmptyState.classList.add(
        "hidden"
    );

    notesList.classList.add(
        "notesListHidden"
    );

    if(note){

        editingNoteId =
            note.id;

        noteEditorTitle.textContent =
            "Edit Note";

        noteTitleInput.value =
            note.title || "";

        noteBodyInput.value =
            note.body || "";

    }else{

        editingNoteId = null;

        noteEditorTitle.textContent =
            "New Note";

        noteTitleInput.value =
            "";

        noteBodyInput.value =
            "";

    }

    setTimeout(() => {

        noteTitleInput.focus();

    }, 180);

}

/* =========================================================
                    CLOSE EDITOR
========================================================= */

function closeEditor(){

    noteEditor.classList.add(
        "hidden"
    );

    notesList.classList.remove(
        "notesListHidden"
    );

    editingNoteId = null;

    noteTitleInput.value = "";

    noteBodyInput.value = "";

    renderNotes();

}

/* =========================================================
                    SAVE NOTE
========================================================= */

function saveCurrentNote(){

    const title =
        noteTitleInput.value.trim();

    const body =
        noteBodyInput.value.trim();

    /*
        Don't allow completely
        empty notes.
    */

    if(!title && !body){

        noteTitleInput.focus();

        return;

    }

    const now =
        Date.now();

    if(editingNoteId){

        const note =
            notes.find(
                item =>
                    item.id ===
                    editingNoteId
            );

        if(note){

            note.title =
                title ||
                "Untitled Note";

            note.body =
                body;

            note.updatedAt =
                now;

        }

    }else{

        notes.push({

            id:
                createNoteId(),

            title:
                title ||
                "Untitled Note",

            body:
                body,

            createdAt:
                now,

            updatedAt:
                now

        });

    }

    saveNotes();

    closeEditor();

    renderNotes();

}

/* =========================================================
                    DELETE NOTE
========================================================= */

function deleteNote(noteId){

    const note =
        notes.find(
            item =>
                item.id === noteId
        );

    if(!note){

        return;

    }

    const confirmed =
        window.confirm(
            "Delete this note?\n\nThis cannot be undone."
        );

    if(!confirmed){

        return;

    }

    notes =
        notes.filter(
            item =>
                item.id !== noteId
        );

    saveNotes();

    renderNotes();

}

/* =========================================================
                    OPEN NOTES
========================================================= */

if(notesToolCard){

    notesToolCard.addEventListener(
        "click",
        () => {

            if(
                typeof showSection ===
                "function"
            ){

                showSection(
                    notesSection
                );

            }else{

                notesSection.classList.add(
                    "active"
                );

            }

            renderNotes();

        }
    );

}

/* =========================================================
                    NEW NOTE
========================================================= */

newNoteButton.addEventListener(
    "click",
    () => {

        openEditor();

    }
);

emptyNewNoteButton.addEventListener(
    "click",
    () => {

        openEditor();

    }
);

/* =========================================================
                    SAVE / CANCEL
========================================================= */

saveNoteButton.addEventListener(
    "click",
    saveCurrentNote
);

cancelNoteButton.addEventListener(
    "click",
    closeEditor
);

/* =========================================================
                    KEYBOARD SHORTCUT
========================================================= */

noteBodyInput.addEventListener(
    "keydown",
    event => {

        /*
            Ctrl + Enter
            saves the note.
        */

        if(
            event.ctrlKey &&
            event.key === "Enter"
        ){

            event.preventDefault();

            saveCurrentNote();

        }

    }
);

/* =========================================================
                    BACK TO TOOLS
========================================================= */

if(notesBackButton){

    notesBackButton.addEventListener(
        "click",
        () => {

            notesSection.classList.remove(
                "active"
            );

            if(
                typeof toolsSection !==
                "undefined"
            ){

                toolsSection.classList.add(
                    "active"
                );

            }

        }
    );

}

/* =========================================================
                    INITIALIZE
========================================================= */

loadNotes();

renderNotes();

})();