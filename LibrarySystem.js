import { BorrowTransaction } from './BorrowTransaction.js';

export class LibrarySystem {
  constructor(notificationService) {
    if (LibrarySystem.instance) return LibrarySystem.instance;

    this.books = [];
    this.users = [];
    this.transactions = [];
    this.notificationService = notificationService;

    LibrarySystem.instance = this;
  }

  static getInstance(notificationService) {
    if (!LibrarySystem.instance) {
      LibrarySystem.instance = new LibrarySystem(notificationService);
    }
    return LibrarySystem.instance;
  }

  addBook(book) {
    this.books.push(book);
  }

  addUser(user) {
    this.users.push(user);
    this.notificationService.subscribe(user);
  }

  borrowBook(user, book, borrowStrategy) {
    if (user.borrowBook(book, borrowStrategy)) {
      this.transactions.push(new BorrowTransaction(user, book));
      return true;
    }
    return false;
  }

  returnBook(user, book) {
    user.returnBook(book);
  }

  simulateOverdue(book) {
    book.markOverdue();
    this.notificationService.notify(`The book "${book.title}" is overdue!`);
  }
}
