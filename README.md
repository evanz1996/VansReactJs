# Nihongo Futures

A polished, modern static website for a Japanese language and career placement academy. Designed for a professional UI/UX experience with high-conversion sections: learning tracks, job security, internships, and student success galleries.

## Included files

- `index.html` - main site layout
- `styles.css` - responsive styling
- `app.js` - enrollment form behavior

## Features

- hero + call-to-action
- course levels (N5..N1)
- partnership employer path to work in Japan
- enrollment form with validation and success messaging

## Local development

1. Open the project folder in VS Code.
2. Run a local static server (recommended):

   - with Python 3:
     ```bash
     python3 -m http.server 8000
     ```
   - with Node (http-server):
     ```bash
     npx http-server . -p 8000
     ```

3. Open `http://localhost:8000` in your browser.

## Next step3

- hook the form into your backend API endpoint
- add authentication (student accounts, course progress)
- add course calendar & scheduling system
- add actual partner company listings and job matching flow
