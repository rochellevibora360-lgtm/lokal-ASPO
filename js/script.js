
// Welcome message
console.log("Welcome to Dahican Beach Website!");

// Display the current year
const currentYear = new Date().getFullYear();

console.log("Current Year: " + currentYear);

// Mobile navigation
console.log("Dahican Beach navigation is ready!");

// Automatically display the current year
const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
// Dahican Beach offerings data
const offerings = [
    {
        name: "Surfing",
        category: "Water Activities",
        description: "Enjoy riding the waves of Dahican Beach.",
        price: 500
    },
    {
        name: "Skimboarding",
        category: "Water Activities",
        description: "Try skimboarding along the shoreline.",
        price: 300
    },
    {
        name: "Swimming",
        category: "Water Activities",
        description: "Enjoy swimming in the sea.",
        price: 0
    },
    {
        name: "Beach Relaxation",
        category: "Beach Activities",
        description: "Relax and enjoy the beach scenery.",
        price: 0
    },
    {
        name: "Beach Photography",
        category: "Beach Activities",
        description: "Capture beautiful beach memories.",
        price: 200
    },
    {
        name: "Sunset Viewing",
        category: "Beach Activities",
        description: "Watch the beautiful sunset.",
        price: 0
    },
    {
        name: "Beach Camping",
        category: "Accommodation",
        description: "Enjoy an outdoor beach camping experience.",
        price: 500
    },
    {
        name: "Accommodation",
        category: "Accommodation",
        description: "Find a place to stay near the beach.",
        price: 1000
    }
];
// Format prices in Philippine pesos
const formatPrice = (price) => {
    return "₱" + price.toLocaleString("en-PH");
};
// Get offerings by category
const getByCategory = (category) => {
    return offerings.filter(item => item.category === category);
};
// Check if a place is currently open
const isOpenNow = (hours) => {
    const now = new Date();
    const currentHour = now.getHours();

    return currentHour >= hours.open && currentHour < hours.close;
};
// Search offerings by name
const searchOfferings = (keyword) => {
    return offerings.filter(item =>
        item.name.toLowerCase().includes(keyword.toLowerCase())
    );
};
// Sort offerings by price (lowest to highest)
const sortByPrice = () => {
    return [...offerings].sort((a, b) => a.price - b.price);
};
// Calculate the total price of all offerings
const getTotalPrice = () => {
    return offerings.reduce((total, item) => total + item.price, 0);
};
// Find an offering by name
const findOffering = (name) => {
    return offerings.find(item =>
        item.name.toLowerCase() === name.toLowerCase()
    );
};
// Display offerings on the website
const offeringsContainer = document.getElementById("offerings-container");

if (offeringsContainer) {
    offeringsContainer.innerHTML = offerings.map(item => `
        <article class="offering-card">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <p><strong>Category:</strong> ${item.category}</p>
            <p><strong>Price:</strong> ${formatPrice(item.price)}</p>
        </article>
    `).join("");
}
// Mobile menu button
const menuButton = document.getElementById("menuButton");
const navigation = document.querySelector("nav");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const isExpanded = menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute("aria-expanded", !isExpanded);
        navigation.classList.toggle("menu-open");
    });
}
// Contact form validation with error handling
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        try {
            if (!contactForm.checkValidity()) {
                formMessage.textContent =
                    "Please complete all required fields correctly.";
                formMessage.style.color = "red";
                contactForm.reportValidity();
                return;
            }

            formMessage.textContent =
                "Thank you! Your message has been submitted.";
            formMessage.style.color = "green";

            contactForm.reset();

        } catch (error) {
            formMessage.textContent =
                "Something went wrong. Please try again.";
            formMessage.style.color = "red";

            console.error(error);
        }
    });
}
// Load offerings from JSON file
const loadOfferings = async () => {
    const container = document.getElementById("offerings-container");

    if (!container) return;

    try {
        container.textContent = "Loading offerings...";

        const response = await fetch("../data/offerings.json");

        if (!response.ok) {
            throw new Error("Failed to load offerings.");
        }

        const data = await response.json();
if (data.length === 0) {
    container.textContent = "No offerings available yet.";
    return;
}
        container.innerHTML = data.map(item => `
            <article class="offering-card">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <p><strong>Category:</strong> ${item.category}</p>
                <p><strong>Price:</strong> ${formatPrice(item.price)}</p>
            </article>
        `).join("");

    } catch (error) {
        container.textContent = "Unable to load offerings. Please try again.";
        console.error(error);
    }
};

loadOfferings();