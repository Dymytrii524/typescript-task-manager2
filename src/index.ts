import { Library } from './Library';
import { LibraryBook } from './LibraryBook';
import { LibraryUser } from './LibraryUser';

function printSeparator(title: string = ''): void {
  console.log('\n' + '='.repeat(60));
  if (title) {
    console.log(`  ${title}`);
    console.log('='.repeat(60));
  }
}

function main(): void {
  console.log('  СИСТЕМА УПРАВЛІННЯ БІБЛІОТЕКОЮ');
  console.log('='.repeat(60));

  const library = new Library();

  printSeparator('1. ДОДАВАННЯ КНИГ ДО БІБЛІОТЕКИ');
  
  const book1 = new LibraryBook(
    'Майстер і Маргарита',
    'Михайло Булгаков',
    1967,
    'Роман'
  );
  const book2 = new LibraryBook(
    'Злочин і кара',
    'Федір Достоєвський',
    1866,
    'Класика'
  );
  const book3 = new LibraryBook(
    'Війна і мир',
    'Лев Толстой',
    1869,
    'Історичний роман'
  );
  const book4 = new LibraryBook(
    'Ідіот',
    'Федір Достоєвський',
    1869,
    'Роман'
  );
  const book5 = new LibraryBook(
    'Анна Кареніна',
    'Лев Толстой',
    1877,
    'Роман'
  );
  const book6 = new LibraryBook(
    'Євгеній Онєгін',
    'Олександр Пушкін',
    1833,
    'Роман у віршах'
  );

  library.addBook(book1);
  library.addBook(book2);
  library.addBook(book3);
  library.addBook(book4);
  library.addBook(book5);
  library.addBook(book6);
  printSeparator('2. РЕЄСТРАЦІЯ КОРИСТУВАЧІВ');
  
  const user1 = new LibraryUser(1, 'Іван Петров');
  const user2 = new LibraryUser(2, 'Марія Сидорова');
  const user3 = new LibraryUser(3, 'Олексій Смирнов');

  library.registerUser(user1);
  library.registerUser(user2);
  library.registerUser(user3);
  printSeparator('3. ПЕРЕГЛЯД УСІХ КНИГ');
  library.displayAllBooks();

  library.displayAllUsers();
  printSeparator('4. ВИДАЧА КНИГ КОРИСТУВАЧАМ');
  
  user1.borrow(book1);
  user1.borrow(book2);
  user2.borrow(book3);
  user2.borrow(book4);
  user3.borrow(book5);
  console.log('\n--- Спроба взяти вже видану книгу ---');
  user3.borrow(book1);
  printSeparator('5. КНИГИ НА РУКАХ У КОРИСТУВАЧІВ');
  
  user1.listBorrowedBooks();
  user2.listBorrowedBooks();
  user3.listBorrowedBooks();
  printSeparator('6. ПОШУК КНИГ ПО АВТОРУ');
  
  console.log('\n🔍 Пошук книг автора "Достоєвський":');
  const dostoevskyBooks = library.findBooksByAuthor('Достоєвський');
  if (dostoevskyBooks.length > 0) {
    dostoevskyBooks.forEach((book, index) => {
      const status = book.isAvailable ? ' Доступна' : ' Видана';
      console.log(`  ${index + 1}. ${book.getInfo()} - ${status}`);
    });
  } else {
    console.log('  Книги не знайдено');
  }

  console.log('\n🔍 Пошук книг автора "Толстой":');
  const tolstoyBooks = library.findBooksByAuthor('Толстой');
  if (tolstoyBooks.length > 0) {
    tolstoyBooks.forEach((book, index) => {
      const status = book.isAvailable ? ' Доступна' : ' Видана';
      console.log(`  ${index + 1}. ${book.getInfo()} - ${status}`);
    });
  }
  printSeparator('7. СПИСОК ДОСТУПНИХ КНИГ');
  library.displayAvailableBooks();
  printSeparator('8. ПОВЕРНЕННЯ КНИГ');
  
  user1.return(book1);
  user2.return(book3);
  user3.return(book5);
  console.log('\n--- Спроба повернути книгу, якої немає ---');
  user1.return(book6);
  printSeparator('9. ОНОВЛЕНИЙ СТАН БІБЛІОТЕКИ');
  
  library.displayAvailableBooks();
  
  console.log('\n--- Оновлений стан користувачів ---');
  user1.listBorrowedBooks();
  user2.listBorrowedBooks();
  user3.listBorrowedBooks();

  printSeparator('10. ПІДСУМКОВА СТАТИСТИКА');
  
  const totalBooks = library.books.length;
  const availableBooks = library.findAvailableBooks().length;
  const borrowedBooks = totalBooks - availableBooks;
  
  console.log(` Всього книг у бібліотеці: ${totalBooks}`);
  console.log(` Доступних книг: ${availableBooks}`);
  console.log(` Книг на руках: ${borrowedBooks}`);
  console.log(` Зареєстрованих користувачів: ${library.users.length}`);

  printSeparator();
  console.log('Тестування завершено успішно!');
}

main();