const anonymousToggle = document.getElementById("anonymousToggle")
const anonymousStatus = document.getElementById("anonymousStatus")

anonymousToggle.addEventListener("change", function() {
    if (anonymousToggle.checked) {
        anonymousStatus.textContent = "[ON]";
        anonymousStatus.style.color = "#4C7F29";
    }
    else {
        anonymousStatus.textContent = "[OFF]";
        anonymousStatus.style.color = "black"
    }
})
