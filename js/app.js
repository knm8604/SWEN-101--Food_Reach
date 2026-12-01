
const openNav = document.querySelector(".menu");
const closeNav = document.querySelector(".close-menu");
const navMenu = document.querySelector(".nav-links-container");

const profileNav = document.querySelector("#profileNav");
const profileLink = document.querySelector("#profileLink");
const profileDropdown = document.querySelector("#profileDropdown");
const signOutBtn = document.querySelector("#signOutBtn");

const mediaSize = 992;

// Mobile Menu
openNav.addEventListener("click", toggleMenu);
closeNav.addEventListener("click", toggleMenu);

function toggleMenu() {
    navMenu.classList.toggle("open");
}

// Login status
let loggedInUser = localStorage.getItem("loggedInUser");

if (loggedInUser !== null) {
    profileNav.classList.add("logged-in");
    profileLink.href = "#";
    profileLink.setAttribute("data-toggle", "dropdown-menu");
    profileDropdown.style.display = "";
}
else {
    profileNav.classList.remove("logged-in");
    profileLink.href = "login_page.html";
    profileLink.removeAttribute("data-toggle");
    profileDropdown.style.display = "none";
}



navMenu.addEventListener("click" , (event) => {
    if (
        event.target.hasAttribute("data-toggle") && 
        window.innerWidth <= mediaSize
    ) {
        event.preventDefault();
        const dropdownMenuBranch = event.target.parentElement;

    if (dropdownMenuBranch.classList.contains("active")) {
        collapseDropdownMenu();
    } else {
        if (navMenu.querySelector(".dropdown-menu-branch.active")) {
            collapseDropdownMenu();
        }

        dropdownMenuBranch.classList.add("active");
        const dropdownMenu = dropdownMenuBranch.querySelector(".dropdown-menu");
        dropdownMenu.style.maxHeight = dropdownMenu.scrollHeight + "px";
        }
    }
});

function collapseDropdownMenu() {
    const activeBranch =
        navMenu.querySelector(".dropdown-menu-branch.active");

    if (activeBranch) {
        activeBranch.classList.remove("active");

        const dropdownMenu =
            activeBranch.querySelector(".dropdown-menu");

        dropdownMenu.removeAttribute("style");
    }
}

// SIGN OUT
signOutBtn.addEventListener("click", function(event) {
    event.preventDefault();
    localStorage.removeItem("loggedInUser");
    window.location.href = "login_page.html";
});

