# Ashborn System

Ashborn System is a futuristic academic record management portal built to organize student achievement records, publish ongoing opportunities, and provide a visually immersive dashboard experience for both administrators and users.

The project combines a stylized cyberpunk-inspired frontend with role-based access control, Firebase-backed real-time updates, and a Three.js-driven background experience.

## Overview

This project was designed as a secure academic portal for managing:

- Competition and achievement records
- Academic archive entries
- Announcements and ongoing project broadcasts
- Role-based access for administrators and users

The system focuses on presenting structured academic data in a more modern and engaging interface than a traditional dashboard.

## Key Features

- **Role-based access control** with separate admin and user access paths
- **Realtime Firestore sync** for announcements and certificate records
- **Admin upload console** for posting archived academic entries
- **Project and competition broadcast module**
- **Interactive academic timeline** generated from stored records
- **Three.js-powered visual background** for a cinematic interface
- **Session persistence** using browser storage

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Visual Effects | Three.js |
| Backend Services | Firebase Firestore |
| State Handling | LocalStorage |
| Styling Direction | Glassmorphism / Cyberpunk-inspired UI |

## Project Structure

```text
Ashborn-System/
├── index.html        # Login portal
├── dashboard.html    # Main academic dashboard
├── app.js            # Firestore integration and UI rendering
├── auth.js           # Client-side role and session handling
├── style.css         # Full visual design system
├── wwww.html         # 3D / visual background scene
└── README.md         # Project documentation
```

## How It Works

### Authentication Flow

Users log in through the portal on `index.html`. The current project uses a simple client-side credential flow through `auth.js`, which sets role and session data in local storage before redirecting users to the dashboard.

### Admin Console

When an authenticated admin accesses the dashboard, the system exposes an upload console for:

- adding academic archive entries
- publishing announcements
- linking PDFs or external resources

### Live Academic Feed

The dashboard listens to Firestore collections in real time and updates:

- archive tables
- timeline entries
- broadcast cards

without requiring a manual refresh.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/rudhrancodes-dev/Ashborn-System.git
cd Ashborn-System
```

### 2. Serve the project locally

Because Firebase module imports are used directly in the browser, it is best to run the site through a local server instead of opening files directly.

```bash
npx serve .
```

Or use any equivalent static development server.

### 3. Open the app

Visit the local development URL in your browser and begin from the login screen in `index.html`.

## Firebase Integration

The project uses Firebase Firestore for storing:

- certificate records
- announcements

If you want to adapt the system to a different Firebase project, update the Firebase configuration inside `app.js`.

## Design Direction

Ashborn System is built with a strong visual identity:

- glassmorphism-style panels
- high-contrast neon-accented typography
- immersive dashboard presentation
- animated 3D background layer

The interface is meant to feel more like a premium product dashboard than a conventional school portal.

## Improvements to Consider

To move this project closer to production quality, the next steps would be:

- replacing client-side credentials with real Firebase Authentication
- moving sensitive configuration and access logic to a secure backend flow
- improving form validation and error states
- adding responsive refinements for smaller devices
- splitting UI logic into clearer modules

## Repository Purpose

This repository demonstrates:

- frontend design experimentation
- dashboard-style UI development
- real-time data rendering with Firebase
- role-based interface behavior
- project presentation for academic and portfolio use

## Author

Built by [Rudhran B](https://github.com/rudhrancodes-dev)
