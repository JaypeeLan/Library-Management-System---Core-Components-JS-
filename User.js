export class User {
  constructor(id, name) {
    if (this.constructor === User) {
      throw new Error("Abstract class cannot be instantiated");
    }
    this.id = id;
    this.name = name;
    this.borrowedBooks = [];
  }

  borrowBook(book, borrowStrategy) {
    if (borrowStrategy.canBorrow(this, book)) {
      book.borrow();
      this.borrowedBooks.push(book);
      return true;
    }
    return false;
  }

  returnBook(book) {
    book.returnBook();
    this.borrowedBooks = this.borrowedBooks.filter(b => b !== book);
  }

    notify(message) {
    console.log(`📢 Notification for ${this.name}: ${message}`);
  }
}

export class Student extends User {
  constructor(id, name) {
    super(id, name);
    this.maxBooks = 3;
  }
}

export class Teacher extends User {
  constructor(id, name) {
    super(id, name);
    this.maxBooks = 10;
  }
}
