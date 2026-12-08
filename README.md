# Story Studio

A writing studio for elementary students (K–7): personal narratives, how-to instructions,
biographies and creative stories. Students pick a grade, a kind of writing and an animal
buddy. Hints along the sides match their grade, and the buddy carries off overused words.

It is a static site with no build step: `index.html`, `app.js`, and a small bundled
library in `vendor/`.

## Run it on your own computer

Open a terminal in this folder and run `python3 -m http.server`, then visit
http://localhost:8000. (Opening `index.html` by double-clicking won't work, because
browsers block JavaScript modules loaded from files.)

## Deploy on Vercel

1. Create a new GitHub repository and upload everything in this folder to it.
2. In Vercel, choose **Add New → Project**, import the repository and click **Deploy**.
   Leave the framework preset as **Other** and the build command empty.
3. Every push to the main branch redeploys the site automatically.

## Good to know

- Drafts and settings are saved in each student's own browser (localStorage).
  Nothing is sent to a server, and a draft stays on the device it was written on.
- "Send to Google Classroom" copies the writing with its formatting. Students paste it
  into their assignment doc.
- Hints, overused-word lists and the eating thresholds live near the top of `app.js`
  (`SS_HINTS`, `SS_WATCH`, `SS_LIMITS`).
