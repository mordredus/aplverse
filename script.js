
/* =====================================================
   APLVERSE
   MAIN JAVASCRIPT
   Version 1.0 — Front-end preview
===================================================== */


/* =====================================================
   01. APPLICATION STATE
===================================================== */

const APLVERSE = {
    currentUser: "",
    displayName: "",
    currentPage: "home",
    currentCommunity: "HN-DN",
    toastTimer: null,
    isLoggedIn: false
};


/* =====================================================
   02. DOM ELEMENTS
===================================================== */

const loadingScreen = document.getElementById("loading-screen");
const loginScreen = document.getElementById("login-screen");
const appScreen = document.getElementById("app-screen");

const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");

const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

const welcomeName = document.getElementById("welcome-name");
const profileDisplayName = document.getElementById("profile-display-name");
const profileHandle = document.getElementById("profile-handle");

const toastElement = document.getElementById("toast");

const sidebar = document.getElementById("sidebar");

const notificationPanel = document.getElementById("notification-panel");
const messagePanel = document.getElementById("message-panel");


/* =====================================================
   03. COMMUNITY DATA
===================================================== */

const communityData = {

    "HN-DN": {
        agency: "APL LABELS",
        fandom: "PERILS",
        description: "The official HN-DN artist community. Follow the members, discover updates, and connect with fellow Perils.",
        cover: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1600&auto=format&fit=crop",
        author: "HN-DN OFFICIAL"
    },

    "NMIXX": {
        agency: "JYP ENTERTAINMENT",
        fandom: "NSWER",
        description: "The official NMIXX community. Follow artist updates and connect with NSWER worldwide.",
        cover: "https://img.youtube.com/vi/7UecFm_bSTU/maxresdefault.jpg",
        author: "NMIXX OFFICIAL"
    },

    "MEOVV": {
        agency: "THEBLACKLABEL",
        fandom: "PAWMPAWM",
        description: "The official MEOVV community. Discover updates and connect with fans around the world.",
        cover: "https://img.youtube.com/vi/jpLHg-AsQV0/maxresdefault.jpg",
        author: "MEOVV OFFICIAL"
    }

};


/* =====================================================
   04. APPLICATION INITIALIZATION
===================================================== */

document.addEventListener("DOMContentLoaded", initializeAPLVERSE);


function initializeAPLVERSE() {

    showScreen("loading");

    initializeLogin();
    initializeNavigation();
    initializeSearch();
    initializeFilters();
    initializePanels();
    initializeMobileMenu();
    initializeKeyboardShortcuts();

    setTimeout(() => {
        showScreen("login");
    }, 2300);

}


/* =====================================================
   05. SCREEN MANAGEMENT
===================================================== */

function showScreen(screenName) {

    const screens = [
        loadingScreen,
        loginScreen,
        appScreen
    ];

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    switch (screenName) {

        case "loading":
            loadingScreen.classList.add("active");
            break;

        case "login":
            loginScreen.classList.add("active");
            break;

        case "app":
            appScreen.classList.add("active");
            break;

        default:
            console.warn("Unknown screen:", screenName);

    }

}


/* =====================================================
   06. LOGIN INITIALIZATION
===================================================== */

function initializeLogin() {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        if (!username || !password) {
            setLoginError("Please complete all fields.");
            return;
        }

        if (username.length < 3) {
            setLoginError("Username must contain at least 3 characters.");
            return;
        }

        /*
            DEMO AUTHENTICATION ONLY.

            This prototype does not connect to an account
            database or verify real passwords.

            Any non-empty password is accepted.
        */

        signIn(username);

    });


    // Guest access

    const guestButton = document.getElementById("guest-login");

    guestButton.addEventListener("click", function() {

        signIn("guest");

    });


    // Password visibility

    const togglePassword = document.getElementById("toggle-password");

    togglePassword.addEventListener("click", function() {

        const isHidden = passwordInput.type === "password";

        passwordInput.type = isHidden ? "text" : "password";

        togglePassword.textContent = isHidden ? "HIDE" : "SHOW";

    });


    // Forgot password

    document.getElementById("forgot-password").addEventListener("click", function(event) {

        event.preventDefault();

        showToast("Password recovery is not connected in this preview.");

    });


    // Account registration

    document.getElementById("signup-link").addEventListener("click", function(event) {

        event.preventDefault();

        showToast("Account registration is not available in this preview.");

    });

}


function setLoginError(message) {

    loginError.textContent = message;

}


function clearLoginError() {

    loginError.textContent = "";

}


/* =====================================================
   07. SIGN-IN
===================================================== */

function signIn(username) {

    APLVERSE.currentUser = username;
    APLVERSE.displayName = formatDisplayName(username);
    APLVERSE.isLoggedIn = true;

    clearLoginError();

    updateUserInterface();

    showScreen("app");

    navigate("home");

    closePanels();

    if (username === "guest") {
        showToast("Welcome to APLVERSE. Guest preview activated.");
    } else {
        showToast("Welcome back, " + APLVERSE.displayName + ".");
    }

}


function formatDisplayName(username) {

    if (username.toLowerCase() === "guest") {
        return "Guest";
    }

    let name = username;

    if (name.includes("@")) {
        name = name.split("@")[0];
    }

    name = name.replace(/[._-]/g, " ");

    return name
        .split(" ")
        .filter(Boolean)
        .map(word => {
            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(" ");

}


/* =====================================================
   08. UPDATE USER INTERFACE
===================================================== */

function updateUserInterface() {

    const username = APLVERSE.currentUser;
    const displayName = APLVERSE.displayName;

    const firstLetter = displayName.charAt(0).toUpperCase();

    welcomeName.textContent = displayName;

    profileDisplayName.textContent = displayName;

    profileHandle.textContent = "@" + username;

    document.getElementById("top-avatar-letter").textContent = firstLetter;

    document.getElementById("sidebar-avatar").textContent = firstLetter;

    document.getElementById("sidebar-username").textContent = username;

    document.getElementById("profile-avatar").textContent = firstLetter;

    const userAvatars = document.querySelectorAll(".user-avatar");

    userAvatars.forEach(avatar => {
        avatar.textContent = firstLetter;
    });

}


/* =====================================================
   09. PAGE NAVIGATION
===================================================== */

function navigate(pageName) {

    const requestedPage = document.getElementById("page-" + pageName);

    if (!requestedPage) {

        console.warn("Page not found:", pageName);

        return;

    }

    const allPages = document.querySelectorAll(".page");

    allPages.forEach(page => {
        page.classList.remove("active");
    });

    requestedPage.classList.add("active");

    APLVERSE.currentPage = pageName;

    updateActiveNavigation(pageName);

    closePanels();

    closeMobileSidebar();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =====================================================
   10. ACTIVE NAVIGATION STATES
===================================================== */

function updateActiveNavigation(pageName) {

    const sidebarLinks = document.querySelectorAll(".sidebar-link");

    const mobileLinks = document.querySelectorAll(".mobile-nav-item");

    sidebarLinks.forEach(link => {

        link.classList.remove("active");

        if (link.dataset.page === pageName) {
            link.classList.add("active");
        }

    });

    mobileLinks.forEach(link => {

        link.classList.remove("active");

        if (link.dataset.page === pageName) {
            link.classList.add("active");
        }

    });

    /*
        Community detail belongs to the Communities section.
    */

    if (pageName === "community-detail") {

        const communityLink = document.querySelector(
            '.sidebar-link[data-page="communities"]'
        );

        const mobileCommunityLink = document.querySelector(
            '.mobile-nav-item[data-page="communities"]'
        );

        if (communityLink) {
            communityLink.classList.add("active");
        }

        if (mobileCommunityLink) {
            mobileCommunityLink.classList.add("active");
        }

    }

}


/* =====================================================
   11. HOME NAVIGATION
===================================================== */

function goHome() {

    navigate("home");

}


/* =====================================================
   12. COMMUNITY MANAGEMENT
===================================================== */

function openCommunity(communityName) {

    const community = communityData[communityName];

    if (!community) {

        showToast("Community information is unavailable.");

        return;

    }

    APLVERSE.currentCommunity = communityName;

    const title = document.getElementById("community-detail-name");
    const agency = document.getElementById("community-detail-agency");
    const cover = document.getElementById("community-cover");

    const aboutName = document.getElementById("community-about-name");
    const aboutDescription = document.getElementById("community-about-description");

    const postAuthor = document.getElementById("community-post-author");

    title.textContent = communityName;

    agency.textContent = community.agency;

    cover.src = community.cover;

    aboutName.textContent = communityName;

    aboutDescription.textContent = community.description;

    postAuthor.textContent = community.author;

    navigate("community-detail");

}


/* =====================================================
   13. COMMUNITY TAB INTERACTION
===================================================== */

function initializeCommunityTabs() {

    const tabs = document.querySelectorAll(".community-detail-tabs button");

    tabs.forEach(tab => {

        tab.addEventListener("click", function() {

            tabs.forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");

            const selectedTab = this.textContent.trim();

            showToast(selectedTab + " section is a preview.");

        });

    });

}


/* =====================================================
   14. LIKE BUTTONS
===================================================== */

function toggleLike(button) {

    const isLiked = button.classList.contains("liked");

    if (isLiked) {

        button.classList.remove("liked");

        button.textContent = "♡ LIKE";

    } else {

        button.classList.add("liked");

        button.textContent = "♥ LIKED";

    }

}


/* =====================================================
   15. SEARCH INITIALIZATION
===================================================== */

function initializeSearch() {

    const globalSearch = document.getElementById("global-search");

    const exploreSearch = document.getElementById("explore-search");

    const artistSearch = document.getElementById("artist-search");


    // Global search

    globalSearch.addEventListener("keydown", function(event) {

        if (event.key !== "Enter") {
            return;
        }

        const query = globalSearch.value.trim();

        if (!query) {
            return;
        }

        navigate("explore");

        exploreSearch.value = query;

        filterExplore(query);

    });


    // Explore page search

    exploreSearch.addEventListener("input", function() {

        filterExplore(this.value.trim());

    });


    // Artist directory search

    artistSearch.addEventListener("input", function() {

        filterArtists();

    });


    // Agency filter

    document.getElementById("agency-filter").addEventListener("change", function() {

        filterArtists();

    });

}


/* =====================================================
   16. EXPLORE FILTERING
===================================================== */

function filterExplore(query) {

    const cards = document.querySelectorAll(".explore-card");

    const normalizedQuery = query.toLowerCase();

    cards.forEach(card => {

        const searchData = card.dataset.search || "";

        const title = card.textContent.toLowerCase();

        const matches =
            searchData.includes(normalizedQuery) ||
            title.includes(normalizedQuery);

        card.classList.toggle("hidden", !matches);

    });

}


/* =====================================================
   17. EXPLORE CATEGORY TABS
===================================================== */

function initializeFilters() {

    const filterButtons = document.querySelectorAll(".filter-tab");

    filterButtons.forEach(button => {

        button.addEventListener("click", function() {

            filterButtons.forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");

            const selectedFilter = this.dataset.filter;

            applyExploreCategory(selectedFilter);

        });

    });

}


function applyExploreCategory(category) {

    const cards = document.querySelectorAll(".explore-card");

    cards.forEach(card => {

        const cardCategory = card.dataset.category;

        const matches =
            category === "all" ||
            cardCategory === category;

        card.classList.toggle("hidden", !matches);

    });

    if (category === "videos") {

        showToast("Video discovery is being prepared.");

    }

    if (category === "artists") {

        showToast("Artist discovery filter selected.");

    }

}


/* =====================================================
   18. ARTIST DIRECTORY FILTER
===================================================== */

function filterArtists() {

    const searchInput = document.getElementById("artist-search");

    const agencySelect = document.getElementById("agency-filter");

    const query = searchInput.value.toLowerCase().trim();

    const selectedAgency = agencySelect.value;

    const artistCards = document.querySelectorAll(".directory-card");

    artistCards.forEach(card => {

        const agency = card.dataset.agency;

        const searchData = card.dataset.search || "";

        const cardText = card.textContent.toLowerCase();

        const matchesSearch =
            searchData.includes(query) ||
            cardText.includes(query);

        const matchesAgency =
            selectedAgency === "all" ||
            agency === selectedAgency;

        const shouldShow = matchesSearch && matchesAgency;

        card.classList.toggle("hidden", !shouldShow);

    });

}


/* =====================================================
   19. FLOATING PANELS
===================================================== */

function initializePanels() {

    const notificationsButton = document.getElementById("notifications-button");

    const messagesButton = document.getElementById("messages-button");

    notificationsButton.addEventListener("click", function(event) {

        event.stopPropagation();

        togglePanel("notification-panel");

    });

    messagesButton.addEventListener("click", function(event) {

        event.stopPropagation();

        togglePanel("message-panel");

    });

    document.addEventListener("click", function(event) {

        const clickedInsideNotification =
            notificationPanel.contains(event.target);

        const clickedInsideMessages =
            messagePanel.contains(event.target);

        const clickedNotificationButton =
            notificationsButton.contains(event.target);

        const clickedMessagesButton =
            messagesButton.contains(event.target);

        if (
            !clickedInsideNotification &&
            !clickedInsideMessages &&
            !clickedNotificationButton &&
            !clickedMessagesButton
        ) {

            closePanels();

        }

    });

}


function togglePanel(panelId) {

    const panel = document.getElementById(panelId);

    const wasOpen = panel.classList.contains("open");

    closePanels();

    if (!wasOpen) {
        panel.classList.add("open");
    }

}


function closePanels() {

    notificationPanel.classList.remove("open");

    messagePanel.classList.remove("open");

}


/* =====================================================
   20. MOBILE SIDEBAR
===================================================== */

function initializeMobileMenu() {

    const menuButton = document.getElementById("mobile-menu-button");

    menuButton.addEventListener("click", function() {

        sidebar.classList.toggle("mobile-open");

    });

    document.addEventListener("click", function(event) {

        const clickedMenuButton = menuButton.contains(event.target);

        const clickedSidebar = sidebar.contains(event.target);

        if (!clickedMenuButton && !clickedSidebar) {

            closeMobileSidebar();

        }

    });

}


function closeMobileSidebar() {

    sidebar.classList.remove("mobile-open");

}


/* =====================================================
   21. KEYBOARD SHORTCUTS
===================================================== */

function initializeKeyboardShortcuts() {

    document.addEventListener("keydown", function(event) {

        const isSearchShortcut =
            (event.ctrlKey || event.metaKey) &&
            event.key.toLowerCase() === "k";

        if (isSearchShortcut) {

            event.preventDefault();

            if (appScreen.classList.contains("active")) {

                const globalSearch = document.getElementById("global-search");

                globalSearch.focus();

            }

        }

        if (event.key === "Escape") {

            closePanels();

            closeMobileSidebar();

        }

    });

}


/* =====================================================
   22. TOAST NOTIFICATIONS
===================================================== */

function showToast(message) {

    toastElement.textContent = message;

    toastElement.classList.add("show");

    if (APLVERSE.toastTimer) {

        clearTimeout(APLVERSE.toastTimer);

    }

    APLVERSE.toastTimer = setTimeout(() => {

        toastElement.classList.remove("show");

    }, 2800);

}


/* =====================================================
   23. LOGOUT
===================================================== */

function logout() {

    const shouldLogout = confirm("Are you sure you want to sign out?");

    if (!shouldLogout) {
        return;
    }

    APLVERSE.currentUser = "";

    APLVERSE.displayName = "";

    APLVERSE.isLoggedIn = false;

    usernameInput.value = "";

    passwordInput.value = "";

    clearLoginError();

    closePanels();

    closeMobileSidebar();

    showScreen("login");

    showToast("You have signed out.");

}


/* =====================================================
   24. LOGIN FIELD VALIDATION
===================================================== */

usernameInput.addEventListener("input", function() {

    if (loginError.textContent) {
        clearLoginError();
    }

});

passwordInput.addEventListener("input", function() {

    if (loginError.textContent) {
        clearLoginError();
    }

});


/* =====================================================
   25. COMMUNITY TAB SETUP
===================================================== */

initializeCommunityTabs();


/* =====================================================
   26. IMAGE FALLBACK HANDLING
===================================================== */

document.addEventListener("error", function(event) {

    const element = event.target;

    if (element.tagName !== "IMG") {
        return;
    }

    if (element.dataset.fallbackApplied === "true") {
        return;
    }

    element.dataset.fallbackApplied = "true";

    element.src =
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900&auto=format&fit=crop";

}, true);


/* =====================================================
   27. EXTERNAL LINK SAFETY
===================================================== */

document.querySelectorAll('a[target="_blank"]').forEach(link => {

    link.setAttribute("rel", "noopener noreferrer");

});


/* =====================================================
   28. PAGE VISIBILITY
===================================================== */

document.addEventListener("visibilitychange", function() {

    if (document.hidden) {

        closePanels();

    }

});


/* =====================================================
   29. DEBUG INFORMATION
===================================================== */

function getAPLVERSEState() {

    return {
        currentUser: APLVERSE.currentUser,
        displayName: APLVERSE.displayName,
        currentPage: APLVERSE.currentPage,
        currentCommunity: APLVERSE.currentCommunity,
        isLoggedIn: APLVERSE.isLoggedIn
    };

}


/* =====================================================
   30. INITIAL PAGE STATE
===================================================== */

function resetApplicationState() {

    APLVERSE.currentPage = "home";

    APLVERSE.currentCommunity = "HN-DN";

    closePanels();

    closeMobileSidebar();

}


/* =====================================================
   END OF APLVERSE JAVASCRIPT
===================================================== */
