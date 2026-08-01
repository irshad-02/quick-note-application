document.getElementById("saveBtn").addEventListener("click", saveNote);

window.onload = loadNotes;

function saveNote() {

    let note = document.getElementById("noteInput").value;

    if (note.trim() === "") {
        alert("Please enter a note!");
        return;
    }

    fetch("/add_note", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            note: note
        })
    })
    .then(response => response.json())
    .then(data => {

        alert(data.message);

        document.getElementById("noteInput").value = "";

        loadNotes();

    });

}

function loadNotes() {

    fetch("/get_notes")
    .then(response => response.json())
    .then(data => {

        let notesList = document.getElementById("notesList");

        notesList.innerHTML = "";

        data.forEach(note => {

            notesList.innerHTML += `
                <li>
                    ${note.content}
                    <button onclick="deleteNote(${note.id})">Delete</button>
                </li>
            `;

        });

    });

}

function deleteNote(id){

    fetch(`/delete_note/${id}`,{
        method:"DELETE"
    })
    .then(response => response.json())
    .then(data => {

        alert(data.message);

        loadNotes();

    });

}