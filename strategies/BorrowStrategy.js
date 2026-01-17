export class BorrowStrategy {
  canBorrow(user, book) {
    if (!book.isAvailable()) return false;
    if (user.borrowedBooks.length >= user.maxBooks) return false;
    return true;
  }
}
