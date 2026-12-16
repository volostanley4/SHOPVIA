
// GET HTML ELEMENTS
const searchToggle = document.getElementById("searchToggle");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
const closeSearch = document.getElementById("closeSearch");

const products = document.querySelectorAll(".product-card");
const noResults = document.getElementById("noResults");


// OPEN SEARCH BAR
searchToggle.addEventListener("click", () => {
    searchPanel.classList.toggle("show");

    if (searchPanel.classList.contains("show")) {
        searchInput.focus();
    }
});


// CLOSE SEARCH BAR
closeSearch.addEventListener("click", () => {
    searchPanel.classList.remove("show");
    searchInput.value = "";
    searchProducts("");
});


// SEARCH PRODUCTS
function searchProducts(searchTerm) {

    let foundProducts = 0;

    products.forEach(product => {

        const productName = product.dataset.name.toLowerCase();

        if (productName.includes(searchTerm.toLowerCase())) {

            product.style.display = "block";
            foundProducts++;

        } else {

            product.style.display = "none";

        }

    });

    // DISPLAY MESSAGE IF NO PRODUCTS MATCH
    noResults.hidden = foundProducts !== 0;
}


// LISTEN FOR USER INPUT
searchInput.addEventListener("input", () => {

    const searchTerm = searchInput.value.trim();

    searchProducts(searchTerm);

});
