const myLibrary = [];

// book prototype
function Book(title = 'Untitled', author='Unknown', pages,status) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.id = crypto.randomUUID();
    this.status = status;
}

function addBookToLibrary(title, author, pages, status) {
    myLibrary.push(new Book(title, author, pages, status));
}

// TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST

addBookToLibrary('DUNE', 'Frank Herbert', 658, true);
addBookToLibrary('DUNE Messiah', 'Frank', 336, true);
addBookToLibrary('Crime and Punishment', 'Fyodor Dostoevsky', 671, true);

// TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST

/* 
pseudocode
iterate through array
read info from each object
create html element and write the data
*/
const libraryDisplay = document.querySelector('#library-display');


function updateBookDisplay() {
    for (book in myLibrary) {

        // Book display cover
        const parentDiv = document.createElement('div');
        parentDiv.setAttribute('class', 'book-display')
        libraryDisplay.appendChild(parentDiv);

        // Add book details
        const bookTitle = document.createElement('h1');
        bookTitle.setAttribute('class', 'title');
        bookTitle.textContent = myLibrary[book].title;

        const bookAutho =  document.createElement('h2');
        bookAutho.setAttribute('class', 'author');
        bookAutho.textContent = myLibrary[book].author;

        const bookPages = document.createElement('p');
        bookPages.setAttribute('class', 'pages');
        bookPages.textContent = myLibrary[book].pages;

        parentDiv.appendChild(bookTitle);
        parentDiv.appendChild(bookAutho);
        parentDiv.appendChild(bookPages);
        
    }
}

/*
pseudocode time!
- press a button
- pop up window for user input
- user input -> addBookToLibrary function
- Update Library display
*/
function addBook() {
    const addBookBtn = document.querySelector('#add-book');

    const bookForm = document.querySelector('#book-form');
    const dialog = document.querySelector('dialog');
    const addDialog = document.querySelector('#add-dialog');
    const cancelDialog = document.querySelector('#cancel-dialog');

    addBookBtn.addEventListener('click', () => {
        dialog.showModal();
    });

    // validate form on add button
    bookForm.addEventListener('submit', (e) => {
        if (!bookForm.checkValidity()) {
            e.preventDefault();
            bookForm.reportValidity();
            return;
        }

        // reset form each time the button is being clicked
        bookForm.reset();
        dialog.close();
    });

    cancelDialog.addEventListener('click', () => {
        bookForm.reset();
        dialog.close();
    });
}




updateBookDisplay();
addBook();



