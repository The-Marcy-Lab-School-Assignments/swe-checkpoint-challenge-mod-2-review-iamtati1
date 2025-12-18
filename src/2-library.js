// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
    constructor(title, author, isbn, isAvailable) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.isAvailable = true;
    }
}
const book1 = new Book("The Great Gatsby", "F. Scott Fitzgerald", "978-0743273565");
const book2 = new Book("To Kill a Mockingbird", "Harper Lee", "978-0061120084");
const book3 = new Book("1984", "George Orwell", "978-0451524935");

console.log(book1);
// Book { title: "The Great Gatsby", author: "F. Scott Fitzgerald", isbn: "978-0743273565", isAvailable: true }
console.log(book2.isAvailable); // true

class Library {
    constructor(name) {
        #books
        #checkedOut

        this.name = name;
        this.#books = [];
        this.#checkedOut = [];
    }
    getBooks() {
        return this.#books;
    }
    getCheckedOut() {
        return this.#checkedOut;
    }
    addBook(book) {
        return this.#books.push(book)
    }
    checkoutBook(title) {
        const index = this.#books.findIndex()
            (index !== -1) { title => title.name === name
    };
    if(index !== -1) {
    this.#checkedOut.push(this.#books.splice(index, 1)[0]);
}
return index !== -1 ? true : false;
    }
    }

returnBook(title) {

}

const book1 = new Book("The Great Gatsby", "F. Scott Fitzgerald", "978-0743273565");
const book2 = new Book("To Kill a Mockingbird", "Harper Lee", "978-0061120084");
const book3 = new Book("1984", "George Orwell", "978-0451524935");

const library = new Library("City Library");
console.log(library); // Library { name: "City Library" }

// 1. Adding books to the library
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

console.log(library.getBooks());
// OR if you use the get syntax:
console.log(library.books);
/*
[
  Book { title: "The Great Gatsby", author: "F. Scott Fitzgerald", isbn: "978-0743273565", isAvailable: true },
  Book { title: "To Kill a Mockingbird", author: "Harper Lee", isbn: "978-0061120084", isAvailable: true },
  Book { title: "1984", author: "George Orwell", isbn: "978-0451524935", isAvailable: true }
]
*/

// 2. Checking out a book
console.log(library.checkoutBook("The Great Gatsby")); // true
console.log(library.checkoutBook("Unknown Book")); // false (not in library)

console.log(book1.isAvailable); // false
console.log(library.getBooks().length); // 2
console.log(library.getCheckedOut().length); // 1

// 3. Returning a book
console.log(library.returnBook("The Great Gatsby")); // true
console.log(book1.isAvailable); // true
console.log(library.getBooks().length); // 3
console.log(library.getCheckedOut().length); // 0

module.exports = { Book, Library };
