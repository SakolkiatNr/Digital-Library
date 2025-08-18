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

addBookToLibrary('LOTR', 'Tolkien', 999, true);
addBookToLibrary('DUNE', 'Frank', 888, true);

// TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST

/* 
pseudocode:
iterate through array
read info from each object
create html element and write the data
*/

function updateBookDisplay() {
    for (book in myLibrary) {
        const bookTitle = myLibrary[book].title;
        console.log(bookTitle);
    }
}

updateBookDisplay();

const libraryDisplay = document.querySelector('#library-display');

function createBookDisplay() {
    const parentDiv = document.createElement('div');
    parentDiv.setAttribute('class', 'book-display')
    libraryDisplay.appendChild(parentDiv);
}

createBookDisplay();

