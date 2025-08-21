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

class ScreenDisplay {

    constructor(container) {
        this.container = container;
    }
    
    createBookCard(book) {
       // Book display cover
        const card = document.createElement('div');
        card.setAttribute('class', 'book-display')
        card.dataset.id = book.id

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
        bookStatus.textContent = this.readingStatus(book.status);
        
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

        this.container.appendChild(card);
    }

    updateBookDisplay(library) {
        this.container.innerHTML = '';
        for (const book of library) {
            this.createBookCard(book);
        }
    }

    readingStatus(input) {
        if (input) return 'Read';
        else return 'Not read';
    }
}

class BookCardHandler {

    constructor(library, screen) {
        this.library = library;
        this.screen = screen;
    }

    removeBookFromLibrary(id) {
        const bookIndex = this.library.books.findIndex(obj => obj.id === id);
        if (bookIndex > -1) {
            this.library.books.splice(bookIndex, 1);
        }
    }

    toggleReadingStatus(id) {
        const bookIndex = this.library.books.findIndex(obj => obj.id === id);
        if (bookIndex > -1) {
            this.library.books[bookIndex].status = !this.library.books[bookIndex].status;
            return this.library.books[bookIndex];
        } 
    }

    bookCardBtn(e) {
        const bookCard = e.target.closest('.book-display');
        if (!bookCard) return;
        const bookId = bookCard.dataset.id;

        if (e.target.closest('.remove-btn')) {
            this.removeBookFromLibrary(bookId);
            bookCard.remove();
            return;
        }
    
        else if (e.target.closest('.read-status-btn')) {
            const readStaBtn = e.target.closest('.read-status-btn');
            this.toggleReadingStatus(bookId);
            const book = this.library.books.find(book => book.id === bookId);
            readStaBtn.textContent = this.screen.readingStatus(book.status);
        } 
    }
}

class BookFormHandler {

    constructor(library, screen) {
        this.library = library;
        this.screen = screen;
    }

    addBook() {
        const addBookBtn = document.querySelector('#add-book');
        const bookForm = document.querySelector('#book-form');
        const dialog = document.querySelector('dialog');
        const cancelDialog = document.querySelector('#cancel-dialog');

        addBookBtn.addEventListener('click', () => dialog.showModal());
        bookForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // receive input data
            const bookTitleInput = document.querySelector('#title-input').value;
            const bookAuthoInput = document.querySelector('#author-input').value;
            const bookPagesInput = document.querySelector('#pages-input').value;
            const bookYearInput = document.querySelector('#year-input').value;
            const bookStatusInput = document.querySelector('#status-input').value === 'true';
            
            // add new book to library array
            const newBook = new Book(
                bookTitleInput, 
                bookAuthoInput, 
                bookYearInput,
                bookPagesInput,
                bookStatusInput
            );

            this.library.books.push(newBook);

            // add to display
            this.screen.createBookCard(newBook);
            
            // reset form each time the button is being clicked
            bookForm.reset();
            dialog.close();
        });

        cancelDialog.addEventListener('click', () => {
            bookForm.reset();
            dialog.close();
        });
        
    }
}


const myLibrary = new Library();
const screen = new ScreenDisplay(document.querySelector('#library-display'));
const bookCardHandler = new BookCardHandler(myLibrary, screen);
screen.container.addEventListener('click', e => bookCardHandler.bookCardBtn(e));

myLibrary.addBook(new Book('DUNE', 'Frank Herbert', 1975, 658, true));
myLibrary.addBook(new Book('Crime and Punishment', 'Fyodor Dostoevsky',1900, 300, true));
myLibrary.addBook(new Book('The Lord of the Rings', 'J.R.R. Tolkien', 1954, 1216, false));
screen.updateBookDisplay(myLibrary.books);
const formHandler = new BookFormHandler(myLibrary, screen);
formHandler.addBook();