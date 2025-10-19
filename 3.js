// Function to generate a random hexadecimal color code
function getRandomColor() {
    // Math.random() generates a number between 0 (inclusive) and 1 (exclusive)
    // 16777215 is the decimal equivalent of FFFFFF (the maximum hex color value)
    const randomColor = Math.floor(Math.random() * 16777215).toString(16);
    
    // Ensure the hex code is exactly 6 characters by padding with leading zeros if needed
    return '#' + randomColor.padStart(6, '0');
}

// Get the necessary DOM elements
const colorButton = document.getElementById('color-btn');
const body = document.body;
const colorDisplay = document.getElementById('color-display');

// Set up the event listener for the button click
colorButton.addEventListener('click', function() {
    // 1. Generate a new random color
    const newColor = getRandomColor();
    
    // 2. Change the body's background color style
    body.style.backgroundColor = newColor;

    // 3. Update the display text
    colorDisplay.textContent = `Current Color: ${newColor}`;
    
    // Optional: Determine if the text needs to be dark or light for readability
    // This is a common advanced step: check the color's brightness and adjust the font color
    const r = parseInt(newColor.substring(1, 3), 16);
    const g = parseInt(newColor.substring(3, 5), 16);
    const b = parseInt(newColor.substring(5, 7), 16);
    // Calculate Luminance (standard formula)
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255; 

    // If luminance is low (dark color), use white text; otherwise, use dark text
    if (luminance < 0.5) {
        body.style.color = '#ffffff'; // White text
    } else {
        body.style.color = '#333333'; // Dark text
    }

    console.log(`Background color changed to: ${newColor}`);
});