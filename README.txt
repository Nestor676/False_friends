# False Friends Quiz

## Files
- `index.html`: page structure and content areas.
- `style.css`: layout, colours and responsive design.
- `script.js`: questions, answer checking, feedback, score and restart logic.

## How to run
1. Download and extract the ZIP file.
2. Keep the three files in the same folder.
3. Double-click `index.html` to open it in a browser.
4. No server, account or internet connection is required.

## How to edit the questions
Open `script.js` and edit the `questions` array. Each question has:
- `word`: the false friend to highlight.
- `sentence`: an English context sentence.
- `options`: three possible meanings.
- `answer`: the index of the correct option (0, 1 or 2).
- `misleading`: the Spanish word that may cause confusion.
- `explanation`: the explanation shown after the answer.

The app currently includes 12 questions.
