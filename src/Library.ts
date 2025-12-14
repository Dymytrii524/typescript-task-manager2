import {  LibraryBook } from './LibraryBook';
import { LibraryUser } from './LibraryUser';

export class Library {
  books: LibraryBook[];
  users: LibraryUser[];

  constructor() {
    this.books = [];
    this.users = [];
  }

  addBook(book: LibraryBook): void {
    this.books.push(book);
    console.log(` Книга "${book.title}" додана до бібліотеки`);
  }

  registerUser(user: LibraryUser): void {
    this.users.push(user);
    console.log(` Користувач ${user.name} (ID: ${user.id}) зареєстрований`);
  }

  findBooksByAuthor(author: string): LibraryBook[] {
    const results = this.books.filter(book =>
      book.author.toLowerCase().includes(author.toLowerCase())
    );
    return results;
  }

  findAvailableBooks(): LibraryBook[] {
    return this.books.filter(book => book.isAvailable);
  }

  displayAllBooks(): void {
    console.log('\n === ВСІ КНИГИ В БІБЛІОТЕЦІ ===');
    if (this.books.length === 0) {
      console.log('Бібліотека порожня');
      return;
    }
    this.books.forEach((book, index) => {
      const status = book.isAvailable ? '✅ Доступна' : '❌ Видана';
      console.log(`${index + 1}. ${book.getInfo()} - ${status}`);
    });
  }

  displayAvailableBooks(): void {
    const available = this.findAvailableBooks();
    console.log(`\n === ДОСТУПНІ КНИГИ (${available.length}) ===`);
    if (available.length === 0) {
      console.log('Немає доступних книг');
      return;
    }
    available.forEach((book, index) => {
      console.log(`${index + 1}. ${book.getInfo()}`);
    });
  }

  displayAllUsers(): void {
    console.log('\n === ЗАРЕЄСТРОВАНІ КОРИСТУВАЧІ ===');
    if (this.users.length === 0) {
      console.log('Немає зареєстрованих користувачів');
      return;
    }
    this.users.forEach((user, index) => {
      console.log(
        `${index + 1}. ${user.name} (ID: ${user.id}) - Книг на руках: ${user.borrowedBooks.length}`
      );
    });
  }
}