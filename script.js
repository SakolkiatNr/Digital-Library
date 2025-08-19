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

function createBookDisplay(book) {
    // Book display cover
    const parentDiv = document.createElement('div');
    parentDiv.setAttribute('class', 'book-display')
    libraryDisplay.appendChild(parentDiv);
    parentDiv.dataset.id = book.id

    // Add book details
    const bookTitle = document.createElement('h1');
    bookTitle.setAttribute('class', 'title');
    bookTitle.textContent = book.title;

    const bookAutho =  document.createElement('h2');
    bookAutho.setAttribute('class', 'author');
    bookAutho.textContent = book.author;

    const bookPages = document.createElement('p');
    bookPages.setAttribute('class', 'pages');
    bookPages.textContent = book.pages;

    parentDiv.appendChild(bookTitle);
    parentDiv.appendChild(bookAutho);
    parentDiv.appendChild(bookPages);

    // remove button
    const removeBtn = document.createElement('button');
    removeBtn.setAttribute('class', 'remove-btn');
    removeBtn.textContent = 'remove';
    parentDiv.appendChild(removeBtn);

    // remove book by id
    removeBtn.addEventListener('click', () => {
        const bookID = parentDiv.dataset.id;

        // find matching book index
        const bookIndex = myLibrary.findIndex(obj => obj.id === bookID)
        if (bookIndex > -1) {
            myLibrary.splice(bookIndex, 1);
        }
        // remove book display
        parentDiv.remove();

    })
}

function updateBookDisplay() {
    for (const book of myLibrary) {
        createBookDisplay(book);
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
    const cancelDialog = document.querySelector('#cancel-dialog');

    addBookBtn.addEventListener('click', () => {
        dialog.showModal();
    });

    // validate form on add button
    bookForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!bookForm.checkValidity()) {
            bookForm.reportValidity();
            return;
        }
        
        // receive input data
        const bookTitleInput = document.querySelector('#title-input').value;
        const bookAuthoInput = document.querySelector('#author-input').value;
        const bookPagesInput = document.querySelector('#pages-input').value;

        // add new book to library array
        const newBook = new Book(bookTitleInput, bookAuthoInput, bookPagesInput, true);
        myLibrary.push(newBook);

        // add to display
        createBookDisplay(newBook);

        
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



