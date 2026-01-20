const title = document.getElementById('title');
const author = document.getElementById('author');
const genre = document.getElementById('genre');
const cover = document.getElementById('cover');
const status = document.getElementById('status');
const rating = document.getElementById('rating');
const description = document.getElementById('description');
const btnAdd = document.getElementById('btn-add');

// ВИДЖЕТ ЦИТАТ
const quotes = document.querySelectorAll('.quote');
const navs = document.querySelectorAll('.nav');

if (navs.length > 0) {
    navs.forEach((nav, index) => {
        nav.addEventListener('click', () => {
            // Убираем активный класс у всех цитат и точек
            quotes.forEach(q => q.classList.remove('active'));
            navs.forEach(n => n.classList.remove('active'));

            // Добавляем активный класс той цитате и точке, на которую нажали
            quotes[index].classList.add('active');
            navs[index].classList.add('active');
        });
    });
}

// ПРОЦЕСС ДОБАВЛЕНИЯ КНИГИ
if (btnAdd) {
    btnAdd.addEventListener('click', function() {
        if (!title.value || !cover.value || !author.value) {
            alert("Пожалуйста, заполните все поля!");
            return;
        }
        
        const newBook = {
            id: Date.now(),
            title: title.value,
            author: author.value,
            genre: genre.value,
            cover: cover.value,
            status: status.value,
            rating: rating.value,
            description: description.value
        };

        let library = JSON.parse(localStorage.getItem('myLibrary')) || [];
        library.push(newBook);
        localStorage.setItem('myLibrary', JSON.stringify(library));

        alert('Книга успешно добавлена в библиотеку!');
        
        window.location.href = 'home.html';
    });
}

const grid = document.getElementById('grid');
const countBooks = document.getElementById('number');
const windowBlock = document.getElementById('window');
const windowBody = document.getElementById('window-body');

// ЗАПОЛНЯЕМ СЕТКУ
if (grid) {
    const savedBooks = JSON.parse(localStorage.getItem('myLibrary')) || [];

    // счетчик книг
    if (countBooks) countBooks.textContent = savedBooks.length;

    // выводим каждую книгу
    savedBooks.forEach(book => {
        const bookDiv = document.createElement('div');
        bookDiv.id = 'book';

        // сохраняем эти данные для будущей сортировки
        bookDiv.dataset.genre = book.genre;
        bookDiv.dataset.status = book.status;
        bookDiv.dataset.rating = book.rating;
        bookDiv.dataset.title = book.title.toLowerCase();
        bookDiv.dataset.author = book.author.toLowerCase();

        bookDiv.innerHTML = `
            <button class="delete-btn">×</button>
            <img src="${book.cover}" alt="${book.title}">
            <h3>${book.title}</h3>
            <p>${book.author}</p>
        `;

        bookDiv.addEventListener('click', () => {
            windowBody.innerHTML = `
                <div class="first">
                    <img src="${book.cover}">
                    <p><strong>Статус: </strong>${book.status}</p>
                    <p><strong>Оценка: </strong>${book.rating}</p>
                </div>
                <div class="second">
                    <p><strong>Название: </strong>${book.title}</p>
                    <p><strong>Автор: </strong>${book.author}</p>
                    <p><strong>Жанр: </strong>${book.genre}</p>
                    <p><strong>Описание: </strong>${book.description}</p>
                </div>
            `;
            windowBlock.showModal();
        });

        // удаление книги
        const delBtn = bookDiv.querySelector('.delete-btn');
        delBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteBook(book.id);
        });

        // + книга в библио
        grid.appendChild(bookDiv);
    });
}

// функция для удаления книги
window.deleteBook = (id) => {
    if (confirm('Вы действительно хотите удалить книгу?')) {
        let library = JSON.parse(localStorage.getItem('myLibrary')) || [];
        // создаем новый массив, в который пропускаем книги с отличным id
        library = library.filter(book => book.id !== id);
        localStorage.setItem('myLibrary', JSON.stringify(library));
        location.reload();
    }
};

// закрытие окна инфы
if (windowBlock) {
    windowBlock.addEventListener('click', (e) => {
        if (e.target === windowBlock) windowBlock.close();
    });
}

const sortGenre = document.getElementById('sort-genre');
const sortStatus = document.getElementById('sort-status');
const sortRating = document.getElementById('sort-rating');
const search = document.getElementById('search');

sortGenre.addEventListener('change', filterBooks);
sortStatus.addEventListener('change', filterBooks);
sortRating.addEventListener('change', filterBooks);
search.addEventListener('input', filterBooks);

// функция для сортировки
function filterBooks() {
    const searchText = search.value.toLowerCase();

    // Находим все карточки книг, которые мы создали
    const allBooks = document.querySelectorAll('#book');

    allBooks.forEach(card => {
        // достаем данные из атрибутов каждой книги
        const bookGenre = card.dataset.genre;
        const bookStatus = card.dataset.status;
        const bookRating = card.dataset.rating;
        const bookTitle = card.dataset.title;
        const bookAuthor = card.dataset.author;

        // проверяем условия
        const genreBlock = (sortGenre.value === "По жанру" || bookGenre === sortGenre.value);
        const statusBlock = (sortStatus.value === "По статусу" || bookStatus === sortStatus.value);
        const searchBlock = (bookTitle.includes(searchText) || bookAuthor.includes(searchText));
        const ratingBlock = (sortRating.value === "По оценке" || bookRating === sortRating.value);

        if (genreBlock && statusBlock && searchBlock && ratingBlock) card.style.display = "block";
        else card.style.display = "none";
    });
}