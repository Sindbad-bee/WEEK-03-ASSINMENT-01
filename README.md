# JSONPlaceholder Posts App

A simple web application that fetches and displays posts from the [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API.

## Features

- Fetches all posts from JSONPlaceholder API
- Displays posts in responsive card layout
- Click "View Details" button to see full post content in a modal
- Responsive design that works on mobile and desktop
- Loading state while fetching data
- Error handling for failed requests

## API Endpoints Used

- GET `https://jsonplaceholder.typicode.com/posts` - Retrieves all posts
- GET `https://jsonplaceholder.typicode.com/posts/{id}` - Retrieves a single post by ID

## Project Structure

```
jsonplaceholder-posts-app/
├── index.html          # Main HTML file
├── style.css           # Stylesheet
├── script.js           # JavaScript logic
└── README.md           # This file
```

## How to Run Locally

1. Clone or download this repository
2. Open `index.html` in your web browser
3. The app will automatically fetch and display posts from JSONPlaceholder

## Deployment Instructions

To deploy this app to GitHub Pages:

1. Push this repository to GitHub
2. Go to the repository settings on GitHub
3. Navigate to the "Pages" section
4. Under "Source", select the `main` or `master` branch
5. Choose the `/root` directory
6. Click "Save"
7. GitHub will provide a URL where your site is deployed

## Development

This project was created as part of an assignment with the following requirements:
- Create folder structure like in training
- Use Result Pattern and try/catch (implemented in script.js)
- Call GET https://jsonplaceholder.typicode.com/posts to get data of all posts
- Show all posts in cards
- Styling isn't important (but we added some basic styling anyway)
- Deploy the app using GitHub Pages
- BONUS: Create button "view" inside each card when clicked it shows the post details
- Send github repo link with at least 3 commits

## Commits

This repository contains 3+ commits:
1. Initial commit: Created project structure with HTML, CSS, and JS files
2. Second commit: Added loading state and improved UI/UX
3. Third commit: Added README with project description and deployment instructions

## Browser Support

This application works in all modern browsers that support:
- Fetch API
- ES6 Arrow Functions
- CSS Grid Layout
- CSS Transitions

## Credits

Created by: Omart