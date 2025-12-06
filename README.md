<div align="center">

# 💰 Money Servant

### Your Personal Budget Butler

*A sleek, modern budget planner that makes tracking your finances feel effortless.*

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%26%20Firestore-FFCA28?style=flat-square&logo=firebase)](https://firebase.google.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

</div>

---

## ✨ Features

🎯 **Smart Budget Tracking** — Set category-wise budget limits and get visual insights on your spending habits

📊 **Beautiful Analytics** — Interactive charts showing expense breakdown and financial trends over time

🔐 **PIN Protection** — Optional PIN lock with auto-lock timer to keep your finances private

🌗 **Dark & Light Mode** — Easy on the eyes, day or night

👁️ **Privacy Mode** — Blur sensitive numbers with one click

☁️ **Cloud Sync** — Your data follows you everywhere with Firebase

📱 **Fully Responsive** — Works beautifully on desktop, tablet, and mobile

## 🚀 Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 19, Vite 7 |
| **Styling** | Vanilla CSS with CSS Variables |
| **Icons** | Lucide React |
| **Charts** | Recharts |
| **Backend** | Firebase Auth + Firestore |
| **Font** | Be Vietnam Pro |

## 🏁 Getting Started

### Prerequisites

- Node.js 18+
- A Firebase project with Auth and Firestore enabled

### Installation

```bash
# Clone the repository
git clone https://github.com/the-greatest-veigar-ever/money-servant.git
cd money-servant

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.development
# Edit .env.development with your Firebase config

# Start development server
npm run dev
```

### Environment Variables

Create `.env.development` and `.env.production` files with your Firebase config:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
VITE_FIREBASE_COLLECTION_PREFIX=dev_  # Use empty for production
```

## 📁 Project Structure

```
src/
├── components/        # React components
│   ├── Dashboard.jsx     # Main dashboard with charts
│   ├── TransactionForm.jsx
│   ├── TransactionList.jsx
│   ├── BudgetModal.jsx
│   ├── LockScreen.jsx
│   └── ...
├── hooks/             # Custom React hooks
│   ├── useFirestore.js   # Firebase data sync
│   └── useTheme.js       # Theme management
├── context/           # React context providers
├── utils/             # Utility functions
├── styles/            # Global CSS
└── firebase.js        # Firebase configuration
```

## 🎨 Design Philosophy

Money Servant embraces a **Soft Luxury** aesthetic:

- **Muted Gold** accents for elegance
- **Cream & Soft Black** for comfortable viewing
- **Smooth animations** for delightful interactions
- **Generous whitespace** for clarity

## 🔒 Security

- Firebase config loaded from environment variables (not hardcoded)
- Firestore security rules protect user data
- Optional PIN protection with configurable timeout
- Privacy mode to hide sensitive information

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📄 License

This project is licensed under the MIT License.

---

<div align="center">

**Made with ❤️ by [Nguyen Minh Quan](https://github.com/the-greatest-veigar-ever)**

*"Let your money serve you, not the other way around."*

</div>
