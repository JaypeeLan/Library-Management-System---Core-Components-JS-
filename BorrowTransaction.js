export class BorrowTransaction {
  constructor(user, book) {
    this.user = user;
    this.book = book;
    this.dateBorrowed = new Date();
  }
}
