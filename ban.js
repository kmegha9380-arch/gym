// Scroll to Join Section
function scrollToJoin() {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}

// Form Validation
function submitForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill all fields!");
        return false;
    }

    alert("Welcome " + name + "! Your fitness journey starts now 💪");
    return true;
}

// Scroll Animation
const elements = document.querySelectorAll(".card, .hero-content");

window.addEventListener("scroll", () => {
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        if (position < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
});