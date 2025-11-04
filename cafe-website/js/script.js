/**
 * script.js
 * Contains interactive JavaScript functions for The Daily Grind Café website.
 */

// 1. DOM Content Loaded Handler
// Ensures all the HTML elements are fully loaded before the script tries to access them.
document.addEventListener('DOMContentLoaded', function() {
    console.log('The Daily Grind Website scripts loaded successfully!');
    
    // Initialize all functions that need to run when the page loads
    setupFormValidation();
    addInteractiveHeaderGreeting();
    // Assuming the Gallery page is using the inline script for simplicity, 
    // but the lightbox logic can be moved here if needed.
});

// 2. Simple Form Validation Function (For contact.html)
function setupFormValidation() {
    const form = document.querySelector('.contact-form');
    
    if (form) {
        form.addEventListener('submit', function(event) {
            // Prevent the default form submission (which reloads the page)
            event.preventDefault(); 
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (name === "" || email === "" || message === "") {
                alert('Please fill out all required fields (Name, Email, Message).');
                // You would typically show an error message next to the field instead of an alert.
                return;
            }

            if (!isValidEmail(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // If validation passes, simulate success (since we don't have a backend)
            alert('Message Sent Successfully! (This is a simulation. No message was actually sent.)');
            form.reset(); // Clear the form fields
        });
    }
}

// Helper function to check email format (basic check)
function isValidEmail(email) {
    // Regular Expression for a simple email check
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}


// 3. Add an Interactive Element (Header Greeting)
function addInteractiveHeaderGreeting() {
    const greetingElement = document.getElementById('interactive-greeting');
    if (greetingElement) {
        // Get the current hour (0-23)
        const hour = new Date().getHours();
        let greetingText = "Welcome to The Daily Grind!";

        if (hour < 12) {
            greetingText = "Good Morning! Start your day with us.";
        } else if (hour < 18) {
            greetingText = "Good Afternoon! Take a mid-day break.";
        } else {
            greetingText = "Good Evening! Enjoy a late-day treat.";
        }

        greetingElement.textContent = greetingText;
        
        // Add a subtle click interaction
        greetingElement.style.cursor = 'pointer';
        greetingElement.addEventListener('click', function() {
            // Temporarily change background color on click
            const originalColor = greetingElement.style.backgroundColor;
            greetingElement.style.backgroundColor = '#bcaaa4';
            setTimeout(() => {
                greetingElement.style.backgroundColor = originalColor;
            }, 300);
        });
    }
}


// 4. (Optional) Function to manage a future 'specials' modal
function showDailySpecial(specialName) {
    console.log(`Today's Special is: ${specialName}`);
    // In a real scenario, this function would open a pop-up modal
    // and dynamically insert the specialName and description.
}

// Example of calling the special function when the script loads
// showDailySpecial("Maple Pecan Scone");