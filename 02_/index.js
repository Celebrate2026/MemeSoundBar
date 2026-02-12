// Select all meme buttons
var memeButtons = document.querySelectorAll(".meme-btn");

// Loop through buttons
for (var i = 0; i < memeButtons.length; i++) {

    memeButtons[i].addEventListener("click", function () {

        // Get sound path from data attribute
        var soundFile = this.getAttribute("data-sound");

        var audio = new Audio(soundFile);
        audio.play();

        // Optional animation
        this.classList.add("active");

        setTimeout(() => {
            this.classList.remove("active");
        }, 150);

    });

}
