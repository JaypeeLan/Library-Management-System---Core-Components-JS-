import { LibrarySystem } from './LibrarySystem.js';
import { UserFactory } from './UserFactory.js';
import { BorrowStrategy } from './strategies/BorrowStrategy.js';
import { NotificationService } from './NotificationService.js';
import { Book } from './Book.js';

// Dependency Injection
const notificationService = new NotificationService();
const library = LibrarySystem.getInstance(notificationService);

// Users
const john = UserFactory.createUser('student', 'S1', 'John');
const alice = UserFactory.createUser('teacher', 'T1', 'Alice');
library.addUser(john);
library.addUser(alice);

// Books
const book1 = new Book("Clean Code", "Robert C. Martin", "ISBN001");
const book2 = new Book("Design Patterns", "Gang of Four", "ISBN002");
library.addBook(book1);
library.addBook(book2);

// Borrow
const borrowStrategy = new BorrowStrategy();
library.borrowBook(john, book1, borrowStrategy);
library.borrowBook(alice, book2, borrowStrategy);

// Simulate Overdue
library.simulateOverdue(book1);

console.log(john.borrowedBooks);
console.log(alice.borrowedBooks);
