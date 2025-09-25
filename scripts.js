const newNote = document.getElementById('newNote');

let noteCount = 0;
const maxNotes = 5;

newNote.addEventListener('click', () => {
    if (noteCount < maxNotes) {
        const noteConteiner = document.createElement('div');
        noteConteiner.classList.add('note-container');
        document.body.append(noteConteiner);
        noteCount++;

        const textTarea = document.createElement('textarea');
        textTarea.classList.add('textarea')
        noteConteiner.append(textTarea);

        const buttonRow = document.createElement('div');
        buttonRow.classList.add('button-row');
        noteConteiner.append(buttonRow);

        const deleteButton = document.createElement('button');
        deleteButton.classList.add('delete');
        deleteButton.innerText = 'X';
        buttonRow.append(deleteButton);

        deleteButton.addEventListener('click', () => {
            noteConteiner.remove();
            noteCount--;
        });

        const saveButton = document.createElement('button');
        saveButton.innerText = 'Save';
        saveButton.classList.add('save');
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