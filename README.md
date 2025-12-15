<div align="center">

# Money Servant

### Personal Financial Management System

*A sophisticated budget planning solution tailored for modern financial oversight.*

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%26%20Firestore-FFCA28?style=flat-square&logo=firebase)](https://firebase.google.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

</div>

---

## Overview

Money Servant is a high-performance personal finance application designed to provide users with absolute clarity and control over their monetary assets. Built with the latest web technologies, it offers a seamless, secure, and aesthetically refined experience for tracking expenses, managing budgets, and visualizing financial trends.

## Key Features

**Intelligent Budget Tracking**
Define precise budget limits for various categories. The system provides real-time visual feedback on spending against these limits, ensuring financial discipline.

**Advanced Analytics**
Gain insights through interactive data visualization. The dashboard features dynamic charts for expense breakdowns and historical financial trends, powered by responsive vector graphics.

**Enhanced Security**
Data integrity and privacy are paramount. The application supports an optional PIN lock mechanism with a configurable auto-lock timer to prevent unauthorized access.

**Privacy Mode**
Designed for discretion, the Privacy Mode allows users to obscure sensitive numerical data instantly with a single interaction.

**Adaptive Interface**
A fully responsive design ensures a consistent and intuitive user experience across all devices, from desktop workstations to mobile handsets. The interface adapts seamlessly to light and dark system preferences.

**Cloud Synchronization**
Leveraging Firebase's robust infrastructure, all data is synchronized in real-time across devices, ensuring that your financial context is always up to date.

## Technology Stack

| Component | Specification |
|-----------|---------------|
| **Core Framework** | React 19, Vite 7 |
| **Styling Architecture** | Native CSS Variables, Responsive Design |
| **Iconography** | Lucide React |
| **Data Visualization** | Recharts |
| **Backend Infrastructure** | Firebase Authentication, Cloud Firestore |
| **Typography** | Be Vietnam Pro |

## Getting Started

### Prerequisites

- Node.js 18 or higher
- A Firebase project with Authentication and Firestore configured

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/the-greatest-veigar-ever/money-servant.git
    cd money-servant
    ```

2.  **Install dependencies**

    ```bash
    npm install
    ```

3.  **Configure environment**

    Copy the example configuration file:

    ```bash
    cp .env.example .env.development
    ```

    Edit `.env.development` and populate it with your Firebase project credentials.

4.  **Start the development server**

    ```bash
    npm run dev
    ```

### Configuration

The application requires the following environment variables to connect to Firebase:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

## Project Architecture

The codebase follows a modular component-based structure for maintainability and scalability:

```
src/
├── components/        # Reusable UI components
├── hooks/             # Custom logic encapsulation
├── context/           # Global state management
├── utils/             # Helper functions and formatters
├── styles/            # Design system and theme definitions
└── firebase.js        # Infrastructure configuration
```

## Design Philosophy

The user interface follows a **Soft Luxury** design language, prioritizing focus and elegance:
- **Refined Color Palette**: Utilizing muted gold and high-contrast neutrals.
- **Micro-interactions**: Subtle animations provide context without distraction.
- **Glassmorphism**: Translucent elements create depth and hierarchy.

## License

This software is distributed under the MIT License.

---

<div align="center">

**Developed by [Nguyen Minh Quan](https://github.com/the-greatest-veigar-ever)**

</div>
