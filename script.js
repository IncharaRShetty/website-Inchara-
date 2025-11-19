// Fade-in effect
document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("loaded");
});

// Profile picture click animation
const pic = document.querySelector(".profile-pic");
if (pic) {
    pic.addEventListener("click", () => {
        pic.style.transform = "scale(1.1)";
        setTimeout(() => {
            pic.style.transform = "scale(1)";
        }, 150);
    });
}

console.log("Website Loaded Successfully");