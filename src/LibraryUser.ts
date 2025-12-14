import { type User, type Book } from './interfaces';
import { LibraryBook } from './LibraryBook';

export class LibraryUser implements User {
  id: number;
  name: string;
  borrowedBooks: Book[];

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
    this.borrowedBooks = [];
  }

  borrow(book: LibraryBook): void {
    if (book.isAvailable) {
      book.borrowBook();
      this.borrowedBooks.push(book);
      console.log(`📚 ${this.name} взяв книгу "${book.title}"`);
    } else {
      console.log(`❌ Книга "${book.title}" недоступна для ${this.name}`);
    }
  }

  return(book: LibraryBook): void {
    const index = this.borrowedBooks.indexOf(book);
    if (index > -1) {
      this.borrowedBooks.splice(index, 1);
      book.returnBook();
      console.log(`📖 ${this.name} повернув книгу "${book.title}"`);
    } else {
      console.log(`❌ ${this.name} не має цієї книги`);
    }
  }

  listBorrowedBooks(): void {
    if (this.borrowedBooks.length === 0) {
      console.log(`${this.name} не має взятих книг`);
    } else {
      console.log(`\n${this.name} має ${this.borrowedBooks.length} книг(и):`);
      this.borrowedBooks.forEach((book, index) => {
        console.log(`  ${index + 1}. ${book.title} - ${book.author}`);
      });
    }
  }
}