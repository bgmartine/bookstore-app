var API_URL = 'https://bookstore-api-six.vercel.app/books';
var booksContainer = document.getElementById('books-container');
var bookForm = document.getElementById('book-form');

function fetchBooks() {
  fetch(API_URL)
    .then(function(response) {
      return response.json();
    })
    .then(function(books) {
      booksContainer.innerHTML = '';
      books.forEach(function(book) {
        renderBook(book);
      });
    })
    .catch(function(error) {
      console.log('Error fetching books:', error);
    });
}

function renderBook(book) {
  var card = document.createElement('div');
  card.innerHTML = `
    <div>
      <h3>${book.title}</h3>
      <p>by ${book.author}</p>
    </div>
    <button data-id="${book.id}">Delete</button>
  `;
  booksContainer.appendChild(card);
}

bookForm.addEventListener('submit', function(e) {
  e.preventDefault();

  var title = document.getElementById('title').value.trim();
  var author = document.getElementById('author').value.trim();

  if (title === '' || author === '') {
    alert('Please enter both title and author');
    return;
  }

  fetch(API_URL, {
    method: 'POST',
    body: JSON.stringify({ title: title, author: author }),
    headers: { 'Content-Type': 'application/json' }
  })
    .then(function() {
      bookForm.reset();
      fetchBooks();
    })
    .catch(function(error) {
      console.log('Error adding book:', error);
    });
});

booksContainer.addEventListener('click', function(e) {
  if (e.target.tagName === 'BUTTON' && e.target.getAttribute('data-id')) {
    var id = e.target.getAttribute('data-id');

    fetch(API_URL + '/' + id, { method: 'DELETE' })
      .then(function() {
        fetchBooks();
      })
      .catch(function(error) {
        console.log('Error deleting book:', error);
      });
  }
});

fetchBooks();
