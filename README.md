# S. Chandana - Resume Website

This is a basic multi-page resume and bio-data website made using HTML, CSS, JavaScript and jQuery.
The pages are intentionally kept simple and use basic HTML elements, tables, lists and CSS properties.

## Pages in the website

1. `index.html` - Home page and introduction
2. `resume.html` - Resume page 1: career objective, education and technical skills
3. `resume-projects.html` - Resume page 2: projects, activities and achievements
4. `biodata.html` - Bio-data, languages and hobbies
5. `contact.html` - Email, GitHub and LinkedIn details

## Files

- `assets/style.css` - CSS used for all pages
- `assets/script.js` - Small jQuery effects

## How to run

1. Download and extract the ZIP file.
2. Open the extracted folder in VS Code.
3. Open `index.html` in a web browser. You can also use the Live Server extension.
4. Click the navigation links to move between the pages.

An internet connection is needed to load jQuery from its CDN.

## jQuery used

- `fadeIn()` is used to display the main content when a page opens.
- `slideToggle()` is used on the Home page to show or hide the extra paragraph.

## Hosting using GitHub Pages

1. Create a new repository on GitHub.
2. Upload all files and folders from this project. Keep `index.html` in the main folder of the repository.
3. Open the repository's Settings and select Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select the `main` branch and `/ (root)` folder, then save.
6. After GitHub Pages publishes the site, copy the website link shown in the Pages section.

## Note

The details are based on the resume document provided. The CGPA is shown as 9.46, as stated in that document. Residential address, mobile number, date of birth and gender have been left out of the public website.


## Adding your profile photo
Place your photo inside the `assets` folder and name it `profile.jpg`. The home page already refers to `assets/profile.jpg`. If your image is PNG, change that line in `index.html` to `assets/profile.png`.
