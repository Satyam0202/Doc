<div align="center">

# 🔐 Personal Document Vault

**A secure, private document management web app — built with pure HTML, CSS & JavaScript.**
**No backend. No server. No third-party storage. Just GitHub + Google Drive.**

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-View_App-6366f1?style=for-the-badge)](https://satyam0202.github.io/Doc/)
[![GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-24292e?style=for-the-badge&logo=github)](https://github.com/Satyam0202/Doc)
[![Made with Love](https://img.shields.io/badge/Made_with-❤️_by_Satyam-f97316?style=for-the-badge)](https://github.com/Satyam0202)

</div>

---

## ✨ Features

| Feature | Details |
|---------|---------|
| 🔒 **Secure Login** | Username + password protected (JS-based auth) |
| 🌓 **Dark / Light theme** | Saves preference in localStorage |
| 🖼️ **Image Preview** | Opens in an in-page lightbox modal — no new tab |
| 📄 **PDF Preview** | Embedded PDF viewer inside modal |
| ⬇️ **Download** | One-click file download |
| 📂 **5 Categories** | Education · Identity · Career · Finance · Personal |
| 🔍 **Search & Filter** | Filter by name, category, type |
| 📊 **Stats Dashboard** | Live count by category |
| 🕒 **Recent Documents** | Last 5 uploads shown on dashboard |
| 🎨 **Glass Morphism UI** | Fully transparent glass cards over a beautiful background |

---

## 🖥️ Preview

> Login page with glass card over full-screen background image

```
Username : satyam02
Password : ••••••••••
```

---

## 🗂️ Document Categories

```
📚 Education   — 10th, 12th, BCA marksheets, certificates, resume
🪪 Identity    — Aadhar, PAN, Caste, Residence certificate
💰 Finance     — Bank passbooks, debit cards
🗂️ Personal    — Laptop receipt, personal docs
💼 Career      — (ready for future additions)
```

---

## 🚀 How to Deploy (GitHub Pages)

### 1. Fork or clone this repo

```bash
git clone https://github.com/Satyam0202/Doc.git
cd Doc
```

### 2. Enable GitHub Pages

Go to **Settings → Pages**

| Setting | Value |
|---------|-------|
| Source  | `Deploy from a branch` |
| Branch  | `main` |
| Folder  | `/ (root)` |

Save → your site will be live at:
```
https://satyam0202.github.io/Doc/
```

---

## 📁 Project Structure

```
Doc/
├── index.html              ← Redirects to login
├── login.html              ← Login page
├── dashboard.html          ← Main dashboard
├── css/
│   └── style.css           ← Glass morphism styles
├── images/
│   ├── favicon.svg         ← Custom SVG favicon
│   ├── profile.png         ← Hero section profile image
│   ├── back.jpg            ← Background image
│   └── login.jpg           ← Login page image
├── documents/
│   └── documents.js        ← 📝 Add your documents here
└── coca/
    ├── Education/           ← Education documents
    ├── Identity/            ← Identity documents
    ├── Finance/             ← Finance documents
    └── Personal/            ← Personal documents
```

---

## ➕ How to Add a New Document

### Step 1 — Upload file to GitHub
Upload your file to the correct `coca/<Category>/` folder on GitHub.

### Step 2 — Add entry in `documents/documents.js`

```js
{
  id: 37,                              // unique number
  name: "My New Document",            // display name
  file: "coca/Education/myfile.pdf",  // path from root
  category: "Education",              // Education | Identity | Finance | Personal | Career
  type: "PDF",                        // PDF | Image | Word | Other
  date: "2025-07-12",
  size: "~500 KB"
}
```

### Using Google Drive instead?

```js
{
  id: 37,
  name: "My Drive Document",
  driveLink: "https://drive.google.com/file/d/FILE_ID/view?usp=sharing",
  category: "Career",
  type: "PDF",
  date: "2025-07-12",
  size: "~1 MB"
}
```

---

## 🛠️ Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — Glass morphism, CSS variables, responsive grid
- **Vanilla JavaScript** — Zero dependencies
- **GitHub Pages** — Free static hosting
- **Google Drive** — Optional cloud storage for documents

---

## 🔐 Security Note

> This app uses client-side authentication — suitable for **personal private use**.
> Do not store highly sensitive credentials in public repositories.
> For public repos, use a private repo or set credentials via environment variables on a backend.

---

<div align="center">

**Built with 💜 by [Satyam Singh](https://github.com/Satyam0202)**

*Personal Document Vault — Keep your documents safe, organized, and always accessible.*

</div>
