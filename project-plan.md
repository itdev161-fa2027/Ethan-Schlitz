# Final Project Plan

## Milestone 1: Plan

Path: B

### Enhancement: Markdown Support

What the user will see: Users will be able to format their blog posts using Markdown, including headings, bold text, lists, and links. They will also be able to preview their formatting before publishing.

Back-end changes: None.

Front-end changes: Update PostDetail.jsx to display Markdown, PostCard.jsx to show readable previews, and PostForm.jsx to include a Markdown preview. Update the CSS for Markdown formatting.

New packages: react-markdown, remark-gfm, remove-markdown.

What I will test:

- Headings, bold text, and italic text display correctly.
- Ordered and unordered lists display correctly.
- The preview matches the published post.
- HTML entered into a post does not execute.
- Post cards display readable previews.
- Code blocks and links display correctly.

### Enhancement: Search

What the user will see: Users will be able to search for posts by title or body using a search box on the home page. Results will update after the user stops typing, and a clear button will reset the search.

Back-end changes: Update GET /api/posts in server.js to accept a search query parameter and search the title and body using case-insensitive regular expressions. Escape special characters in the search text.

Front-end changes: Update Home.jsx to include a search box, clear button, debounced input, and a message when no results are found. Update getPosts in api.js to send the search parameter.

New packages: None.

What I will test:

- Search finds posts by title.
- Search finds posts by body.
- Search works regardless of capitalization.
- Special characters do not cause errors.
- The clear button displays all posts again.
- A message appears when no posts match.
- Results update after the user stops typing.

### Task List

1. Write and submit the project plan - Week 1
2. Install Markdown packages - Week 2
3. Add Markdown formatting to the post detail page - Week 2
4. Add Markdown preview and update post cards - Week 2
5. Implement the back-end search functionality - Week 3
6. Add the search box and clear button to the home page - Week 3
7. Update and submit Milestone 2 - Week 3
8. Test both enhancements and existing features - Week 4
9. Update the README and final test results - Week 4
10. Record the demonstration video and submit the final project - Week 4

### Questions or Risks

I am unsure how Markdown previews and debounced searching will work with the existing application. I will review the recommended resources and test each change before moving on.


## Milestone 2: Progress

Task status:

1. Write and submit the project plan - Done
2. Install Markdown packages - Done
3. Add Markdown formatting to the post detail page - Done
4. Add Markdown preview and update post cards - Not started
5. Implement the back-end search functionality - Not started
6. Add the search box and clear button to the home page - Not started
7. Update and submit Milestone 2 - In progress
8. Test both enhancements and existing features - Not started
9. Update the README and final test results - Not started
10. Record the demonstration video and submit the final project - Not started

What works now:
- Markdown packages installed successfully.
  Commit: "Install Markdown packages"
- Markdown formatting displays correctly on the post detail page.
  Commit: "Add Markdown formatting to post detail page"

Changes to the plan:
The Markdown preview, post card updates, and search functionality
will be completed during the final project week.

Problems:
I was unsure how to integrate Markdown into the existing post
detail page. I solved this by using react-markdown and remark-gfm
and adding CSS for the formatted content.

Remaining work:
Complete the Markdown preview and post card updates, implement
the search functionality, test both enhancements and existing
features, update the README, and record the demonstration video.
## Milestone 3: Final Results

### Completed Enhancements

Markdown Support:
- Installed Markdown packages.
- Added Markdown formatting to the post detail page.
- Added live Markdown preview when creating and editing posts.
- Removed Markdown symbols from post card previews.

Search:
- Implemented back-end search by title and body.
- Added a search box and Clear button.
- Added a 300ms debounce delay.
- Added a message when no posts match.

### Commits

- Install Markdown packages
- Add Markdown formatting to post detail page
- Add Markdown preview and update post cards
- Implement back-end search functionality
- Add search box and clear button to home page

### Test Results

- Headings, bold text, and italic text: Passed
- Ordered and unordered lists: Passed
- Links and code blocks display correctly: Passed
- Markdown preview matches published post: Passed
- HTML script does not execute: Passed
- Post card previews display plain text: Passed
- Search by title and body: Passed
- Case-insensitive search: Passed
- Special characters: Passed
- Clear button: Passed
- No matching results message: Passed
- Create, edit, and delete posts: Passed
- Post ownership button visibility: Passed
- Logged-out Markdown viewing: Passed
- Production build: Passed with a bundle size warning

### Known Issues

The production build displays a bundle size warning,
but the application builds and runs successfully.

## AI Usage

Tools: ChatGPT

What I used them for:
- Organizing the project plan.
- Implementing Markdown formatting and live previews.
- Updating post card previews.
- Troubleshooting errors and styling the application.

How I checked the result:
I manually tested Markdown formatting, live previews,
search functionality, and existing blog features in
the browser. I also tested the API directly and ran
a successful production build. I reviewed the results
and corrected issues before committing the changes.