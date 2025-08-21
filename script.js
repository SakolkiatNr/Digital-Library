class Library {
    constructor() {
        this.books = [];
    }

    addBook(book) {
        this.books.push(book);
    }
}

class Book {
    constructor (title='Untitled', 
                author='Unknown', 
                year='Unknown', 
                pages='Unknown', 
                status=false) {
        this.title = title;
        this.author = author;
        this.year = year
        this.pages = pages;
        this.id = crypto.randomUUID();
        this.status = Boolean(status);
    }
}

const libraryDisplay = document.querySelector('#library-display');

class ScreenDisplay {
    
    static createBookCard(book) {
       // Book display cover
    const card = document.createElement('div');
    card.setAttribute('class', 'book-display')
    card.dataset.id = book.id
    libraryDisplay.appendChild(card);

    // Add book details
    const bookTitle = document.createElement('h1');
    bookTitle.setAttribute('class', 'title');
    bookTitle.textContent = book.title;

    const bookAutho =  document.createElement('h2');
    bookAutho.setAttribute('class', 'author');
    bookAutho.textContent = book.author;

    const bookYear = document.createElement('h3');
    bookYear.setAttribute('class', 'yop');
    bookYear.textContent = book.year;

    const bookPages = document.createElement('p');
    bookPages.setAttribute('class', 'pages');
    bookPages.textContent = `${book.pages}` + ` pages`;

    const bookStatus = document.createElement('button');
    bookStatus.setAttribute('class', 'read-status-btn book-btn');
    bookStatus.textContent = readingStatus(book.status);
    
    // remove button
    const removeBtn = document.createElement('button');
    removeBtn.setAttribute('class', 'remove-btn book-btn');
    removeBtn.textContent = 'Remove';

    // card details container
    const cardDetails = document.createElement('div');
    const cardEdit = document.createElement('div');
    cardEdit.setAttribute('class', 'book-edit');

    card.append(cardDetails, cardEdit);
    cardDetails.append(bookTitle, bookAutho, bookYear, bookPages);
    cardEdit.append(bookStatus,removeBtn); 
    }

    static updateBookDisplay(library) {
        libraryDisplay.innerHTML = '';
        for (const book of library) {
            this.createBookCard(book);
        }
    }

}
// function createBookDisplay(book) {
//     // Book display cover
//     const card = document.createElement('div');
//     card.setAttribute('class', 'book-display')
//     card.dataset.id = book.id
//     libraryDisplay.appendChild(card);

//     // Add book details
//     const bookTitle = document.createElement('h1');
//     bookTitle.setAttribute('class', 'title');
//     bookTitle.textContent = book.title;

//     const bookAutho =  document.createElement('h2');
//     bookAutho.setAttribute('class', 'author');
//     bookAutho.textContent = book.author;

//     const bookYear = document.createElement('h3');
//     bookYear.setAttribute('class', 'yop');
//     bookYear.textContent = book.year;

//     const bookPages = document.createElement('p');
//     bookPages.setAttribute('class', 'pages');
//     bookPages.textContent = `${book.pages}` + ` pages`;

//     const bookStatus = document.createElement('button');
//     bookStatus.setAttribute('class', 'read-status-btn book-btn');
//     bookStatus.textContent = readingStatus(book.status);
    
//     // remove button
//     const removeBtn = document.createElement('button');
//     removeBtn.setAttribute('class', 'remove-btn book-btn');
//     removeBtn.textContent = 'Remove';

//     // card details container
//     const cardDetails = document.createElement('div');
//     const cardEdit = document.createElement('div');
//     cardEdit.setAttribute('class', 'book-edit');

//     card.append(cardDetails, cardEdit);
//     cardDetails.append(bookTitle, bookAutho, bookYear, bookPages);
//     cardEdit.append(bookStatus,removeBtn);
// }

// function updateBookDisplay() {
//     for (const book of myLibrary.books) {
//         createBookDisplay(book);
//     }
// }

function removeBookFromLibrary(id) {
    const bookIndex = myLibrary.books.findIndex(obj => obj.id === id);
    if (bookIndex > -1) {
        myLibrary.books.splice(bookIndex, 1);
    }
}

function toggleReadingStatus(id) {
    const bookIndex = myLibrary.books.findIndex(obj => obj.id === id);
    if (bookIndex > -1) {
        myLibrary.books[bookIndex].status = !myLibrary.books[bookIndex].status;
        return myLibrary.books[bookIndex];
    }
}

libraryDisplay.addEventListener('click', (e) => {

    const btn = e.target.closest('.remove-btn');
    const readStaBtn = e.target.closest('.read-status-btn');
    
    if (btn) {
        const card = btn.closest('.book-display');
        const id = card.dataset.id;

        removeBookFromLibrary(id);
        card.remove();
    }

    // Change reading status
    else if (readStaBtn) {
        const card = readStaBtn.closest('.book-display');
        const id = card.dataset.id

        toggleReadingStatus(id);
        
        // find matching book id
        const book = myLibrary.books.find(book => book.id === id);
        readStaBtn.textContent = readingStatus(book.status);
    }

});

function readingStatus(input) {
    if (input) return 'Read';
    else return 'Not read';
}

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
        const bookYearInput = document.querySelector('#year-input').value;
        const bookStatusInput = document.querySelector('#status-input').value === 'true';
        
        console.log(bookStatusInput);

        // add new book to library array
        const newBook = new Book(
            bookTitleInput, 
            bookAuthoInput, 
            bookYearInput,
            bookPagesInput,
            bookStatusInput
        );

        myLibrary.books.push(newBook);

        // add to display
        ScreenDisplay.createBookCard(newBook);
        
        // reset form each time the button is being clicked
        bookForm.reset();
        dialog.close();
    });

    cancelDialog.addEventListener('click', () => {
        bookForm.reset();
        dialog.close();
    });
}

// TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST
const myLibrary = new Library();
const book1 = new Book('DUNE', 'Frank Herbert', 1975, 658, true);
const book2 = new Book('Crime and Punishment', 'Fyodor Dostoevsky',1900, 300, true);
const book3 = new Book('The Lord of the Rings', 'J.R.R. Tolkien', 1954, 1216, false);

myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
// TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST
ScreenDisplay.updateBookDisplay(myLibrary.books);

addBook();