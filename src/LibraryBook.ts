import { type Book } from './interfaces';

 export class LibraryBook implements Book {
  title: string;
  author: string;
  publishedYear: number;
  genre: string;
  isAvailable: boolean;

  constructor(
    title: string,
    author: string,
    publishedYear: number,
    genre: string
  ) {
    this.title = title;
    this.author = author;
    this.publishedYear = publishedYear;
    this.genre = genre;
    this.isAvailable = true;
  }

  borrowBook(): void {
    if (this.isAvailable) {
      this.isAvailable = false;
      console.log(` Книга "${this.title}" видана`);
    } else {
      console.log(` Книга "${this.title}" вже видана`);
    }
  }

  returnBook(): void {
    if (!this.isAvailable) {
      this.isAvailable = true;
      console.log(` Книга "${this.title}" повернена`);
    } else {
      console.log(`ℹ  Книга "${this.title}" вже в бібліотеці`);
    }
  }

  getInfo(): string {
    return `"${this.title}" - ${this.author} (${this.publishedYear}) [${this.genre}]`;
  }
}