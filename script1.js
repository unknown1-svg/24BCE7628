// Find the elements that will receive the real card content
const header = document.getElementById('header');
const title = document.getElementById('title');
const excerpt = document.getElementById('excerpt');
const profileImage = document.getElementById('profile-img');
const authorName = document.getElementById('author-name');
const authorDate = document.getElementById('author-date');

// Wait 2.5 seconds, then show the real content
setTimeout(showCardContent, 2500);

function showCardContent() {
    // Create and insert the main card image
    const cardImage = document.createElement('img');
    cardImage.src =
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85';
    cardImage.alt = 'Laptop on a desk';

    header.replaceChildren(cardImage);

    // Insert the card text
    title.textContent = 'Lorem ipsum dolor sit amet';

    excerpt.textContent =
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore perferendis.';

    // Create and insert the profile image
    const avatarImage = document.createElement('img');
    avatarImage.src =
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=85';
    avatarImage.alt = 'Author profile';

    profileImage.replaceChildren(avatarImage);

    // Insert author information
    authorName.textContent = 'John Doe';
    authorDate.textContent = 'Oct 08, 2020';

    // Remove the placeholder animation classes
    document
        .querySelectorAll('.animated-bg, .animated-bg-text')
        .forEach((element) => {
            element.classList.remove('animated-bg');
            element.classList.remove('animated-bg-text');
        });
}