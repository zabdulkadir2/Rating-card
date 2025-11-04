document.addEventListener('DOMContentLoaded', () => {
    const firstCard = document.querySelector('.rating-card').parentElement;
    const secondCard = document.querySelector('.thank-you-card').parentElement;
    const ratingButtons = document.querySelectorAll('.btn button');
    const submitButton = document.querySelector('.submit-btn button');
    const ratingSpan = document.querySelector('.selected-rating');

    let selectedRating = null;

    // Handle rating button clicks
    ratingButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            ratingButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            selectedRating = button.textContent;
        });
    });

    // Handle submit button click
    submitButton.addEventListener('click', () => {
        if (!selectedRating) {
            alert('Please select a rating first');
            return;
        }

        // Update rating text and switch cards
        ratingSpan.textContent = selectedRating + ' out of 5';
        firstCard.classList.add('hidden');
        secondCard.classList.remove('hidden');
    });
});