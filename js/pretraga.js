
const searchBtn = document.getElementById("search-btn");
const searchBox = document.getElementById("search-box");
const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");
const search = document.getElementById("search");

const pages = [
    { name: "Početna", url: "/" },
    { name: "O programu", url: "/o-programu/" },
    { name: "Desktop verzija", url: "/desktop-verzija/" },
    { name: "Mobilna verzija", url: "/mobilna-verzija/" }
];

searchBtn.addEventListener("click", () => {
    searchBox.classList.toggle("active");

    if (searchBox.classList.contains("active")) {
        searchInput.focus();
    }
});

searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim();

    searchResults.innerHTML = "";

    if (query === "") return;

    const filteredPages = pages.filter(page =>
        page.name.toLowerCase().includes(query)
    );

    if (filteredPages.length === 0) {
        searchResults.innerHTML = "<p>Nema rezultata.</p>";
        return;
    }

    filteredPages.forEach(page => {
        const link = document.createElement("a");
        link.href = page.url;
        link.textContent = page.name;

        searchResults.appendChild(link);
    });
});

document.addEventListener("click", (event) => {
    if (!search.contains(event.target)) {
        searchBox.classList.remove("active");
    }
});
