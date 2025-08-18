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

// test
addBookToLibrary('LOTR', 'Tolkien', 999, true);
addBookToLibrary('DUNE', 'Frank', 888, true);