// JavaScript for JSONPlaceholder Posts App

// DOM Elements
const postsContainer = document.getElementById('posts-container');
const postDetailsModal = document.getElementById('post-details-modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const closeButton = document.querySelector('.close-button');

// Fetch all posts from JSONPlaceholder API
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
        postsContainer.innerHTML = '<p>Error loading posts. Please try again later.</p>';
        return [];
    }
}

// Create a post card element
function createPostCard(post) {
    const card = document.createElement('div');
    card.className = 'post-card';
    card.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.body.substring(0, 100)}${post.body.length > 100 ? '...' : ''}</p>
        <button class="view-button" data-post-id="${post.id}">View Details</button>
    `;
    return card;
}

// Display posts in the container
function displayPosts(posts) {
    postsContainer.innerHTML = ''; // Clear existing content

    posts.forEach(post => {
        const card = createPostCard(post);
        postsContainer.appendChild(card);
    });

    // Add event listeners to view buttons
    const viewButtons = document.querySelectorAll('.view-button');
    viewButtons.forEach(button => {
        button.addEventListener('click', async (e) => {
            const postId = e.target.getAttribute('data-post-id');
            await showPostDetails(postId);
        });
    });
}

// Fetch and display a single post's details in the modal
async function showPostDetails(postId) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const post = await response.json();

        modalTitle.textContent = post.title;
        modalBody.textContent = post.body;
        postDetailsModal.style.display = 'block';
    } catch (error) {
        console.error('Error fetching post details:', error);
        modalTitle.textContent = 'Error';
        modalBody.textContent = 'Failed to load post details.';
        postDetailsModal.style.display = 'block';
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

// Initialize the app
async function init() {
    const posts = await fetchPosts();
    displayPosts(posts);
}

// Start the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);