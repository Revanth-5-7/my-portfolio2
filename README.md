# Nimmaluri Revanth — Developer Portfolio

Original, responsive portfolio built with React, Vite, Tailwind CSS, Framer Motion and Lucide React. The visual design uses charcoal, lime, a custom initials panel, and illustrated project concepts.

## 1. Setup on Windows (VS Code)

1. Extract this ZIP into `D:\PROGRAMS\revanth-portfolio` (or any folder).
2. Install Node.js 22 LTS or newer supported LTS if needed.
3. In VS Code choose File > Open Folder and select the folder containing package.json.
4. Open Terminal > New Terminal. Run:
   ```powershell
   node -v
   npm install
   npm run dev
   ```
5. Open the localhost URL printed by Vite, usually http://localhost:5173.
6. If PowerShell blocks npm.ps1, use `npm.cmd install` and `npm.cmd run dev`.

## 2. Customize your personal information

Edit `src/data/portfolio.js`. The portfolio already includes your name, CSE education and resume-based credentials, skills, existing project descriptions, and the planned MultiDub Studio workflow. Check the accuracy of each before publishing.

- Add your actual GitHub and LinkedIn URLs to `profile.github` and `profile.linkedin`.
- Copy your photo to `public/revanth.jpg` and set `profile.photo` to `'/revanth.jpg'`.
- Copy your preferred current resume to `public/resume.pdf` and set `profile.resume` to `'/resume.pdf'` to enable download.
- Enter each project's repository and demo URL in the project entry; the links appear only when configured.
- Check the contact email. The contact controls use your email address (mail client and copy-to-clipboard); no backend or fake contact form is used.
- MultiDub Studio is explicitly in development. The project artwork is an original concept illustration, not a screenshot or a functional demo.

## 3. Project structure

```
revanth-portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   ├── Details.jsx
│   │   └── Contact.jsx
│   ├── data/portfolio.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 4. Build and preview

```powershell
npm run build
npm run preview
```

The production build will be written to `dist/`. Deploy the project with Vite settings: build command `npm run build`, output directory `dist`.

## Design references

Design principles inspired by Brittany Chiang (clear technical content), Bruno Simon (creative interaction), Paco Coursey (typographic polish), and Braydon Coyer (visual project presentation). The layout, code and artwork here are original, not copies.
