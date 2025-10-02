// API Endpoint
const API_URL = "https://jsonplaceholder.typicode.com/users";

// DOM Elements
const container = document.getElementById("user-data-container");
const reloadBtn = document.getElementById("reload-btn");

/**
 * Generate HTML card for a user
 */
function createUserCard(user) {
    return `
        <div class="user-card">
            <h2>${user.name}</h2>
            <p><strong>Email:</strong> <a href="mailto:${user.email}">${user.email}</a></p>
            <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}, ${user.address.zipcode}</p>
        </div>
    `;
}

/**
 * Display error message
 */
function showError(message) {
    container.innerHTML = `<p class="error-message">⚠️ ${message}</p>`;
}

/**
 * Set loading state
 */
function showLoading() {
    container.innerHTML = `<p class="loading-message">Fetching user data...</p>`;
}

/**
 * Fetch and render users
 */
async function fetchUsers() {
    showLoading();

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }

        const users = await response.json();

        container.innerHTML = users.map(createUserCard).join("");

    } catch (error) {
        console.error("Error fetching users:", error);
        showError("Failed to fetch data. Please check your connection.");
    }
}

// Event Listeners
document.addEventListener("DOMContentLoaded", fetchUsers);
reloadBtn.addEventListener("click", fetchUsers);
