
const books = [
    {
        id: 1,
        title: "Iymon nima, E'tiqod nima, Aqida nima, Urvatul vusqo nima?",
        cover: "Assets/aqida-cover.jpg",
        pdf: "books/etigod-va-iymon.pdf"
    }
];

const booksGrid = document.getElementById("booksGrid");

function renderBooks() {
    booksGrid.innerHTML = "";

    books.forEach(book => {
        const card = document.createElement("article");
        card.className = "book-card";

        card.innerHTML = `
            <img src="${book.cover}" alt="${book.title}">

            <a class="main-button"
               href="${book.pdf}"
               target="_blank"
               rel="noopener">
                Kitobni o‘qish →
            </a>
        `;

        booksGrid.appendChild(card);
    });
}

renderBooks();
