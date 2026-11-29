// GALLERY FILTERING

const filterButtons = document.querySelectorAll(".filter-btn");
const artistFilter = document.getElementById("artist-filter");
const artCards = document.querySelectorAll(".art-card");
const noArtworksMessage = document.getElementById("no-artworks");

let selectedCategory = "all";
let selectedArtist = "all";


// FILTER FUNCTION
function filterGallery() {

    let visibleCount = 0;

    artCards.forEach(function(card) {

        const cardCategory = card.dataset.category;
        const cardArtist = card.dataset.artist;

        const categoryMatch =
            selectedCategory === "all" ||
            cardCategory === selectedCategory;

        const artistMatch =
            selectedArtist === "all" ||
            cardArtist === selectedArtist;

        if (categoryMatch && artistMatch) {

            card.classList.remove("hidden");
            visibleCount++;

        } else {

            card.classList.add("hidden");

        }

    });

    // Show message if no artworks match
    if (visibleCount === 0) {
        noArtworksMessage.style.display = "block";
    } else {
        noArtworksMessage.style.display = "none";
    }

}


// CATEGORY FILTER BUTTONS
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        // Update active button
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterGallery();

    });

});


// ARTIST DROPDOWN FILTER
artistFilter.addEventListener("change", function() {

    selectedArtist = artistFilter.value;

    filterGallery();

});


// VIEW COLLECTION BUTTONS
const collectionButtons = document.querySelectorAll(".view-collection");

collectionButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedArtist = button.dataset.artist;

        // Select artist in dropdown
        artistFilter.value = selectedArtist;

        // Reset category to All
        selectedCategory = "all";

        filterButtons.forEach(function(btn) {

            btn.classList.remove("active");

            if (btn.dataset.category === "all") {
                btn.classList.add("active");
            }

        });

        filterGallery();

        // Scroll to gallery
        document.getElementById("gallery").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// CONTACT FORM
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for reaching out to SketchScape!");

    contactForm.reset();

});


// INITIAL GALLERY DISPLAY
filterGallery();
