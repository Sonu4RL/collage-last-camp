
// Explore game information

function showInfo(gameName) {
    alert(
        "Welcome to " + gameName +
        "! Discover and enjoy this exciting type of car game."
    );
}

// Search games

const searchInput = document.getElementById("search");
const gameCards = document.querySelectorAll(".card");

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase();

    gameCards.forEach(function(card) {

        const gameName = card.querySelector("h3")
            .textContent.toLowerCase();

        const description = card.querySelector("p")
            .textContent.toLowerCase();

        if (
            gameName.includes(searchValue) ||
            description.includes(searchValue)
        ) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});
