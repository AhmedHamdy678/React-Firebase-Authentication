# React Firebase Authentication System

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-12.7.0-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.8-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

A production-ready, full-featured authentication system built with React and Firebase. This application provides a complete user authentication solution with modern UI/UX patterns and secure Firebase integration.

## 🚀 Live Demo

[View Live Demo](#) _(Add your deployment link here)_

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Firebase Configuration](#firebase-configuration)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

## 🎯 Overview

This authentication system is a modern, scalable solution for user management. Built with React 19 and Firebase, it provides a seamless authentication experience with features like protected routes, password recovery, profile management, and account deletion. The application follows React best practices with context API for state management and React Router for navigation.

## ✨ Features

- **User Registration** - Create new accounts with email and password
- **User Login** - Secure authentication with Firebase
- **Password Recovery** - Reset forgotten passwords via email
- **Protected Routes** - Secure pages accessible only to authenticated users
- **User Dashboard** - Personalized dashboard for logged-in users
- **Profile Management** - Update user email and profile information
- **Account Deletion** - Allow users to permanently delete their accounts
- **Responsive Design** - Mobile-first design using Bootstrap 5
- **Context API** - Centralized authentication state management
- **Route Protection** - Automatic redirection for unauthorized access
- **Loading States** - Smooth user experience with loading indicators
- **Error Handling** - Comprehensive error messages and validation

## 🛠 Tech Stack

**Frontend:**

- **React 19.2.0** - Latest version of React with modern features
- **React Router DOM 7.11.0** - Client-side routing and navigation
- **React Bootstrap 2.10.10** - Bootstrap components for React
- **Bootstrap 5.3.8** - Responsive UI framework

**Backend & Authentication:**

- **Firebase 12.7.0** - Authentication, database, and hosting
- **Firebase Authentication** - Secure user authentication service

**Build Tools:**

- **Vite 7.2.4** - Next-generation frontend tooling
- **ESLint** - Code linting and quality assurance

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Firebase Account** - [Create one here](https://firebase.google.com/)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/react-firebase-auth.git
   cd react-firebase-auth
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up Firebase configuration**

   Create a Firebase project at [Firebase Console](https://console.firebase.google.com/):

   - Create a new project
   - Enable Email/Password authentication in Authentication settings
   - Copy your Firebase configuration

4. **Configure Firebase credentials**

   Update the `src/FireBase.jsx` file with your Firebase configuration:

   ```javascript
   import { initializeApp } from "firebase/app";
   import { getAuth } from "firebase/auth";

   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_AUTH_DOMAIN",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_STORAGE_BUCKET",
     messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
     appId: "YOUR_APP_ID",
   };

   const app = initializeApp(firebaseConfig);
   const auth = getAuth(app);

   export default auth;
   ```

5. **Start the development server**

   ```bash
   npm run dev
   ```

6. **Open your browser**

   Navigate to `http://localhost:5173`

### Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Navigate to **Authentication** → **Sign-in method**
4. Enable **Email/Password** authentication
5. Copy your project configuration from **Project Settings**
6. Update `src/FireBase.jsx` with your credentials

## 📖 Usage

### User Registration

1. Navigate to the signup page (`/signup`)
2. Enter email and password
3. Click "Sign Up" to create an account

### User Login

1. Navigate to the login page (`/login`)
2. Enter your credentials
3. Click "Log In" to access your dashboard

### Password Recovery

1. Click "Forgot Password?" on the login page
2. Enter your email address
3. Check your email for reset instructions

### Profile Management

1. Log in to your account
2. Navigate to the dashboard
3. Click "Update Profile" to modify your information
4. Click "Delete Account" to permanently remove your account

## 📁 Project Structure

```
auth/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images and media files
│   ├── components/        # React components
│   │   ├── context/       # Context providers
│   │   │   └── AuthContext.jsx      # Authentication context
│   │   ├── Dashboard.jsx            # User dashboard
│   │   ├── DeleteUser.jsx           # Account deletion
│   │   ├── ForgetPassword.jsx       # Password recovery
│   │   ├── Login.jsx                # Login component
│   │   ├── ProtectedRoute.jsx       # Route protection
│   │   ├── Signup.jsx               # Registration component
│   │   └── UpdateProfile.jsx        # Profile management
│   ├── App.jsx            # Main application component
│   ├── App.css            # Application styles
│   ├── FireBase.jsx       # Firebase configuration
│   ├── main.jsx           # Application entry point
│   └── index.css          # Global styles
├── eslint.config.js       # ESLint configuration
├── index.html             # HTML template
├── package.json           # Project dependencies
├── vite.config.js         # Vite configuration
└── README.md             # Project documentation
```

## 🚀 Deployment

### Deploy to Firebase Hosting

1. **Install Firebase CLI**

   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**

   ```bash
   firebase login
   ```

3. **Initialize Firebase**

   ```bash
   firebase init
   ```

   - Select "Hosting"
   - Choose your Firebase project
   - Set `dist` as your public directory
   - Configure as a single-page app: Yes

4. **Build the project**

   ```bash
   npm run build
   ```

5. **Deploy to Firebase**
   ```bash
   firebase deploy
   ```

### Deploy to Vercel

1. **Install Vercel CLI**

   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

### Deploy to Netlify

1. **Install Netlify CLI**

   ```bash
   npm install -g netlify-cli
   ```

2. **Build the project**

   ```bash
   npm run build
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod --dir=dist
   ```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter) - your.email@example.com

Project Link: [https://github.com/yourusername/react-firebase-auth](https://github.com/yourusername/react-firebase-auth)

---

⭐ If you find this project useful, please consider giving it a star!

**Made with ❤️ using React and Firebase**
