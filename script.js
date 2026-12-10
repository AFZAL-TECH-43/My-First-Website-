// Simple script to change button text when clicked
document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('textBtn');
    btn.addEventListener('click', function() {
        if (this.textContent === 'Click me') {
            this.textContent = 'Clicked!';
        } else {
            this.textContent = 'Click me';
        }
    });
});