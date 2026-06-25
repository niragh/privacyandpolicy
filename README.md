# Kerala Wins Privacy Policy Website

This repository contains a premium, interactive, and responsive Privacy Policy website for the **Kerala Wins** Android application. It is designed to be hosted directly on GitHub Pages.

## Features

- **Responsive Design**: Mobile, tablet, and desktop layouts.
- **Vibrant Theme Options**: Light & Dark mode toggle with client settings persistence (`localStorage`).
- **Interactive Search Engine**: Quick keyword filtering through policy clauses.
- **Scroll Spy**: Auto-updating table of contents links as you scroll down.
- **PDF Export**: Print-ready styles formatted specifically to look beautiful when printing or saving as a PDF.
- **Fully Encrypted Data Clarifications**: Details the app's local SQLite database caching and hardware-backed AES-GCM KeyStore encryption scheme.

---

## How to Host on GitHub Pages

Follow these simple steps to deploy this website on GitHub:

### Step 1: Initialize Git Repository
If you haven't initialized a repository in this folder (`c:\Users\nirag\Desktop\privacyandpolicy`), open terminal/PowerShell and run:
```bash
git init
git add .
git commit -m "Initial commit of Kerala Wins Privacy Policy site"
```

### Step 2: Create a New GitHub Repository
1. Go to your [GitHub Account](https://github.com/) and click **New Repository**.
2. Name the repository: `privacyandpolicy` (or matching your preferred name).
3. Leave it **Public** (required for free GitHub Pages).
4. Do **not** initialize it with a README, `.gitignore`, or License (since you already have files).
5. Click **Create repository**.

### Step 3: Link and Push Code
Copy the commands from your GitHub page to link the repository and push your branch (usually `main`):
```bash
git branch -M main
git remote add origin https://github.com/<your-username>/privacyandpolicy.git
git push -u origin main
```
*(Replace `<your-username>` with your actual GitHub username)*

### Step 4: Enable GitHub Pages
1. Go to the **Settings** tab of your repository on GitHub.
2. In the left-hand sidebar, under the **Code and automation** section, click **Pages**.
3. Under **Build and deployment**, locate the **Source** dropdown. Select **Deploy from a branch**.
4. Under the **Branch** dropdown, select `main` and keep the directory as `/ (root)`.
5. Click **Save**.

Within 1–2 minutes, your site will be live at:
`https://<your-username>.github.io/privacyandpolicy/`

---

## File Architecture

- [index.html](file:///c:/Users/nirag/Desktop/privacyandpolicy/index.html) - Structural markup and SVG illustrations.
- [styles.css](file:///c:/Users/nirag/Desktop/privacyandpolicy/styles.css) - Responsive styling, custom theme tokens, printing styles.
- [script.js](file:///c:/Users/nirag/Desktop/privacyandpolicy/script.js) - Search engine filters, theme controls, scroll spy mechanics.
