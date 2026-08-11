# 🎓 ABESEC Campus Events Portal

A fully responsive, modern web application designed for students of ABES Engineering College (ABESEC) to explore, register, and manage event passes for technical and cultural college fests.

---

## ✨ Features

- **🔐 Student Sign-In & Profile Management**
  - Sign in with Student Name & Admission Number.
  - Ability to edit profile details dynamically.
  - Session state saved locally in `localStorage`.

- **🎯 Dual Category Exploration**
  - **Technical Events (7 Clubs):** Hackathons, Coding Battles, AI Prompt Engineering, CTF Cyber Security, Robotics, Web3, and Gaming.
  - **Cultural Events (12 Clubs):** Music, Dance, Theatre (Nukkad Natak), Fine Arts, Photography, Debates, Fashion Show, Culinary, and Sports.

- **🔍 Smart Filtering & Navigation**
  - Instant filtering by **All Events**, **Solo**, and **Team** participation types.
  - Responsive layout optimized for desktop, tablet, and mobile browsers.

- **📝 Dynamic Registration System**
  - **Solo Registration:** Automatic 1-click pass generation based on signed-in profile.
  - **Team Registration:** Dynamic team size forms (2 to 4 members) capturing details for leader and all team members.
  - **UPI Payment Integration:** Embedded QR Code & UTR tracking for paid events.

- **🎟️ Instant Digital Pass Generation**
  - Generates a custom digital event pass complete with:
    - Unique Pass Code & Scannable QR Code.
    - Team/Participant Roster details.
    - Fee Status & Transaction UTR verification.
  - Built-in **Print / Save PDF Pass** option.

- **🎨 Modern UI & UX**
  - Custom ABESEC campus background overlay.
  - Dark mode aesthetic with Glassmorphism UI components.
  - Touch-friendly buttons and mobile-responsive modal dialogs.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Styling:** [Tailwind CSS v3](https://tailwindcss.com/) (via CDN)
- **Icons & QR Generation:** QR Server API (`api.qrserver.com`)
- **Storage:** Web Browser `localStorage`.

---

## 📁 Project Structure

```text
.
├── index.html          # Main HTML structure, navigation, and modal dialogs
├── app.js              # Complete application logic, events database, dynamic form renderer, and pass generator
├── styles.css          # (Optional) Custom background overrides and CSS styling
└── README.md           # Project documentation
