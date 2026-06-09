Readme or markdown.
# Student Portal Practice Project

This project is a clean, fixed version of the student portal page. The code is now split into three separate files to make it organized and easy to read.

### Problems in the original code
* Everything was mixed up in a single file instead of being separated.
* The names used for IDs were very confusing, like using n, a, and t instead of name, age, and table.
* The input fields had no restrictions, so anyone could type numbers or leave things empty without an error message showing up.
* Buttons did not have types, which can cause forms to refresh and erase all the added data.

### Improvements made
* Separated the code into index.html, style.css, and script.js files.
* Changed all confusing element IDs to clear, readable names.
* Added type="button" to the buttons so the page does not accidentally reload.
* Cleaned up the script by using proper event listeners instead of writing click actions directly inside the HTML tags.
* Made the page layout responsive so that it looks neat and does not break on smaller mobile screens.

### Features added
* Restricted the name input field so it only accepts letters and spaces.
* Added real-time validation messages that show up instantly to tell you if the field is empty or has wrong characters.
* Created a dark and light theme toggle button that switches the background and text colors when clicked.
