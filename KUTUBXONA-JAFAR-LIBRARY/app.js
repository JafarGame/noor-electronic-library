

const books = [
    {
        id: 1,
        title: "Iymon nima, E'tiqod nima, Aqida nima, Urvatul vusqo nima?",
        cover: "Assets/aqida-cover.jpg",
        pdf: "books/etiqod-va-iymon.pdf"
    },
    {
        id: 2,
        title: "Tavhid — Islomga kirish asosi",
        cover: "Assets/tavhid-cover.png",
        pdf: "books/la-ilaha-illa-allah-tavhid.pdf"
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
                BOSHLA →
            </a>
        `;

        booksGrid.appendChild(card);
    });
}

renderBooks();
