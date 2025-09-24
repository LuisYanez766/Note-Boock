const newNote = document.createElement('button');
newNote.innerText = 'New Note';
document.body.append(newNote);

let noteCount = 0;
const maxNotes = 5;

newNote.addEventListener('click', () => {
    if (noteCount < maxNotes) {
        const noteConteiner = document.createElement('div');
        noteConteiner.style.border = '1px solid black';
        noteConteiner.style.margin = '30px';
        noteConteiner.style.padding = '10px';
        noteConteiner.style.width = '305px';
        noteConteiner.style.height = '205px';
        document.body.append(noteConteiner);
        noteCount++;

        const textTarea = document.createElement('textarea');
        textTarea.style.width = '300px';
        textTarea.style.height = '200px';
        textTarea.placeholder = 'Write your note here...';
        noteConteiner.append(textTarea);

        const buttonRow = document.createElement('div');
        buttonRow.style.display = 'flex';
        buttonRow.style.gap = '10px';
        buttonRow.style.marginTop = '10px';
        noteConteiner.append(buttonRow);

        const deleteButton = document.createElement('button');
        deleteButton.innerText = 'X';
        deleteButton.style.backgroundColor = 'red';
        deleteButton.style.color = 'white';
        deleteButton.style.border = 'none';
        deleteButton.style.cursor = 'pointer';
        buttonRow.append(deleteButton);

        deleteButton.addEventListener('click', () => {
            noteConteiner.remove();
            noteCount--;
        });

        const saveButton = document.createElement('button');
        saveButton.innerText = 'Save';
        saveButton.style.backgroundColor = 'green';
        saveButton.style.color = 'white';
        saveButton.style.border = 'none';
        saveButton.style.cursor = 'pointer';
        buttonRow.append(saveButton);

        let isReadOnly = false;
        saveButton.addEventListener('click', () => {
            isReadOnly = !isReadOnly;
            textTarea.readOnly = isReadOnly;

            if (isReadOnly) {
                saveButton.innerText = 'Edit';
                textTarea.style.backgroundColor = 'grayshite';
            } else {
                saveButton.innerText = 'Save';
                textTarea.style.backgroundColor = 'white';
            }
        });

    } else {
        alert('Maximum number of notes reached');
    }
});