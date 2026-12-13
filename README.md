# Ethan-Schlitz

## ITDEV161 Final Project - Blog Application

A full-stack blog application built with React, Node.js,
Express, and MongoDB.

## Final Project Enhancement

### Enhancements Implemented

- Markdown Support
- Post Search

### Video Demonstration

[Watch my final project demonstration](https://drive.google.com/file/d/1dAz30WJylPR5-vyDNL5b52QqnRmh3bfk/view?usp=sharing)

### Features Added

- Markdown formatting in blog posts.
- Live Markdown preview when creating and editing posts.
- Support for headings, bold text, italic text, lists,
  links, and code blocks.
- Raw HTML is displayed as text.
- Clean plain-text previews on the home page.
- Search posts by title and body content.
- Display matching search results on the home page.
- Clear button to reset the search.

### Technical Implementation

- Updated PostDetail.jsx to render Markdown.
- Updated PostForm.jsx to display a live Markdown preview.
- Updated PostCard.jsx to remove Markdown from previews.
- Updated server.js to support keyword searches.
- Updated api.js to send search requests to the backend.
- Updated Home.jsx and Home.css to display the search box
  and Clear button.
- Used react-markdown and remove-markdown for Markdown
  rendering and plain-text previews.
- One challenge was removing Markdown symbols from post
  previews. I solved this using remove-markdown.
- Another challenge was connecting the search box to the
  backend search route.

### New Dependencies

- `react-markdown` - Renders Markdown content.
- `remark-gfm` - Adds GitHub Flavored Markdown support.
- `remove-markdown` - Removes Markdown formatting from post previews.

### Setup Instructions

1. Install the back-end dependencies in the project root:
   `npm install`
2. Install the front-end dependencies:
   `cd client`, then `npm install`
3. Create a `.env` file in the project root with
   `MONGO_URI` and `JWT_SECRET`.
4. Start the back end in the project root:
   `npm run server`
5. Start the front end in a second terminal:
   `cd client`, then `npm run dev`
6. Open http://localhost:5173 in a browser.

### Testing

- Verified Markdown formatting and live preview.
- Verified post creation and editing.
- Verified search functionality.
- Verified that raw script tags are displayed as text.
- Verified logged-out users cannot see edit or delete buttons.
- Successfully completed the production build.

### Known Issues

The production build displays a bundle size warning,
but the build completes successfully.