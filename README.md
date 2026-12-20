# Web Development Exercises — Vanilla JS & React

Course exercises from the Web Development course (Information Systems Engineering, Braude College).
The same small **user-management app** (register, login, admin user management) is built three times, each time with a different approach:

| Folder | Topic | What it shows |
|---|---|---|
| [`tirgul2`](tirgul2) | **localStorage** | Registration and login with users stored in the browser; the first registered user becomes the admin and can manage all users |
| [`tirgul3`](tirgul3) | **JSON data + fetch + CAPTCHA** | Users loaded from `db.json` with `fetch`, Google reCAPTCHA on login, admin table editing |
| [`tirgul5`](tirgul5) | **React** | The app rebuilt with React components: reusable UI components (`Footer`, `LabeledInput`, `ActionButton`) and user screens (`Login`, `Register`, `Profile`, `Users`) |

## Tech
`HTML` · `CSS` · `JavaScript (ES6 modules)` · `React (JSX)` · `Vite` · `localStorage` · `fetch API` · `Google reCAPTCHA`

## Run locally
Each folder is a separate Vite project:

```bash
cd tirgul2        # or tirgul3 / tirgul5
npm install
npm run dev
```
Then open the local link shown in the terminal.

### Notes
- **tirgul2:** open `/src/register.html` first. The first user to register becomes the admin.
- **tirgul3:** demo users are defined in `src/db.json`. The reCAPTCHA uses Google's public **test** key, for local development only.
- **tirgul5:** routing and hooks are not used yet (as in the course material), so all components are shown on one page.

---

## בעברית
פתרונות תרגולים 2, 3 ו-5 מהקורס בפיתוח אתרים: אותה אפליקציית ניהול משתמשים (הרשמה, התחברות וניהול משתמשים) נבנתה שלוש פעמים — עם localStorage, עם קובץ JSON ו-fetch כולל CAPTCHA, ועם React.
