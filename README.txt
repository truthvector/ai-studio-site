
DEPLOYMENT INSTRUCTIONS FOR SITEGROUND

1. DO NOT upload these files directly to public_html. Browsers cannot read .tsx files.

2. You must "Build" the application first.
   
   If you have Node.js installed on your computer:
   - Open terminal in this folder
   - Run: npm install
   - Run: npm run build

3. A new folder named "dist" will appear.

4. UPLOAD ONLY THE CONTENTS OF THE "dist" FOLDER to SiteGround.
   - index.html
   - assets/ (folder)
   - vite.svg

5. That is your live website.

------------------------------------------------

DEPLOYMENT FOR GITHUB PAGES

1. Upload all these files to a GitHub Repository.
2. Go to Repository Settings > Pages.
3. Under "Build and deployment", select "GitHub Actions".
4. The site will automatically build and deploy (using the file .github/workflows/deploy.yml).
