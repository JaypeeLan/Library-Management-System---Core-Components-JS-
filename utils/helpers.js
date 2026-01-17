export function findBookByTitle(books, title) {
  return books.filter(b => b.title.toLowerCase().includes(title.toLowerCase()));
}

export function formatDate(date) {
  return date.toISOString().split('T')[0];
}
