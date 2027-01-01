// NOOR Electronic Library — book catalogue
const books = [
    {
        id: 1,
        title: "Iymon nima, E'tiqod nima, Aqida nima, Urvatul vusqo nima?",
        cover: "Assets/aqida-cover.jpg",
        page: "books/etiqod-va-iymon.html"
    },
    {
        id: 2,
        title: "Tavhid — Islomga kirish asosi",
        cover: "Assets/tavhid-cover.png",
        page: "books/la-ilaha-illa-allah-tavhid.html"
    }
];

const booksGrid = document.getElementById("booksGrid");

function renderBooks() {
    if (!booksGrid) return;

    booksGrid.replaceChildren();

    books.forEach((book) => {
        const card = document.createElement("article");
        card.className = "book-card";

        const cover = document.createElement("img");
        cover.src = book.cover;
        cover.alt = `Muqova: ${book.title}`;
        cover.loading = "lazy";

        const title = document.createElement("h3");
        title.textContent = book.title;

        const link = document.createElement("a");
        link.className = "main-button";
        link.href = book.page;
        link.textContent = "O‘QISH";
        link.setAttribute("aria-label", `${book.title} kitobini o‘qish`);

        card.append(cover, title, link);
        booksGrid.appendChild(card);
    });
}

renderBooks();

// Mobile navigation
const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("is-open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
            navigation.classList.remove("is-open");
            menuButton.setAttribute("aria-expanded", "false");
        }
    });
}
