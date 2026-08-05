// DOM Elements
const postsContainer = document.getElementById('posts-container');
const loadingElement = document.getElementById('loading');
const postDetailsModal = document.getElementById('post-details-modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const closeButton = document.querySelector('.close-button');

// Fetch all posts from JSONPlaceholder
async function fetchPosts() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const posts = await response.json();
        return posts;
    } catch (error) {
        console.error('Error fetching posts:', error);
        loadingElement.textContent = 'Failed to load posts. Please try again later.';
        loadingElement.style.color = 'e74c3c';
        return [];
    }
}

// Display posts in cards
function displayPosts(posts) {
    // Hide loading indicator
    loadingElement.style.display = 'none';

    // Clear container
    postsContainer.innerHTML = '';

    // Create post cards
    posts.forEach(post => {
        const postCard = document.createElement('div');
        postCard.className = 'post-card';

        postCard.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            <button class="view-btn" data-post-id="${post.id}">View Details</button>
        `;

        postsContainer.appendChild(postCard);
    });

    // Add event listeners to view buttons
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const postId = e.target.getAttribute('data-post-id');
            showPostDetails(postId);
        });
    });
}

// Fetch and display a single post's details in the modal
async function showPostDetails(postId) {
    try {
        // Show loading state in modal
        modalTitle.textContent = 'Loading...';
        modalBody.textContent = 'Fetching post details...';
        postDetailsModal.style.display = 'block';

        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const post = await response.json();

        modalTitle.textContent = post.title;
        modalBody.textContent = post.body;
    } catch (error) {
        console.error('Error fetching post details:', error);
        modalTitle.textContent = 'Error';
        modalBody.textContent = 'Failed to load post details.';
    }
}

// Close modal when clicking the close button
closeButton.addEventListener('click', () => {
    postDetailsModal.style.display = 'none';
});

// Close modal when clicking outside the modal content
window.addEventListener('click', (e) => {
    if (e.target === postDetailsModal) {
        postDetailsModal.style.display = 'none';
    }
});

// Close modal when pressing Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        postDetailsModal.style.display = 'none';
    }
});

// Initialize the app
async function init() {
    const posts = await fetchPosts();
    displayPosts(posts);
}

// Start the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);