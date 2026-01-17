export class Book {
  constructor(title, author, ISBN) {
    this.title = title;
    this.author = author;
    this.ISBN = ISBN;
    this.status = "available"; // available, issued, overdue
  }

  borrow() {
    if (this.status === "available") {
      this.status = "issued";
      return true;
    }
    return false;
  }

  returnBook() {
    this.status = "available";
  }

  markOverdue() {
    if (this.status === "issued") this.status = "overdue";
  }

  isAvailable() {
    return this.status === "available";
  }
}
