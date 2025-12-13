# 👨‍💻 Animated Portfolio

A highly interactive and animated personal portfolio website built with **React**, **Vite**, **Framer Motion**, and **Tailwind CSS**. It features a unique code-style skills display, smooth page transitions, and a polished dark/light mode.

[![Live Demo](https://img.shields.io/badge/Live_Demo-%23000000?style=for-the-badge&logo=vercel&logoColor=white)](https://josedvargas.vercel.app)

![Status](https://img.shields.io/badge/status-active-brightgreen)
![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5+-646CFF?logo=vite)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?logo=typescript)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## ✨ Features

- 🎨 **Modern Design** - Sleek UI with **Tailwind CSS** and **NextUI**.
- 🌓 **Dark/Light Mode** - Fully adaptable theme with instant toggle.
- ⚡ **Smooth Animations** - Powered by **Framer Motion** and **React Spring** for fluid transitions.
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop devices.
- 🧩 **Code-Style Skills** - Creative presentation of programming languages mimicking an IDE.
- 🔍 **SEO Optimized** - Integrated with **React Helmet Async** for better search visibility.
- 🧭 **Seamless Navigation** - Client-side routing with **React Router v7**.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/animated_portfolio.git
cd animated_portfolio

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The app will be available at `http://localhost:5173`

---

## 📁 Project Structure

```
animated_portfolio/
├── src/
│   ├── components/
│   │   ├── LanguagesSection.tsx  # Animated code-style skills display
│   │   ├── Navbar.tsx            # Responsive navigation bar
│   │   └── ThemeToggle.tsx       # Dark/Light mode switcher
│   ├── pages/
│   │   ├── Home.tsx              # Main landing page
│   │   ├── Projects.tsx          # Project showcase
│   │   └── Contact.tsx           # Contact and details
│   ├── mocks/
│   │   └── mock-languages.ts     # Data for skills section
│   ├── App.tsx                   # Main router configuration
│   └── main.tsx                  # Entry point with Theme & UI providers
├── public/                       # Static assets
├── package.json
├── vite.config.ts
└── tailwind.config.js
```

---

## 🛠️ Technologies

| Technology | Purpose |
|-----------|---------|
| **React 18** | Core UI library |
| **Vite** | Blazing fast build tool |
| **TypeScript** | Static type safety |
| **Tailwind CSS** | Utility-first styling |
| **NextUI** | Beautiful UI components |
| **Framer Motion** | Complex animations & gestures |
| **React Spring** | Physics-based animations |
| **React Helmet Async** | Head management (SEO) |

---

## 🎨 Customization

### Update Skills

To modify the "Languages" section that looks like code, edit `src/mocks/mock-languages.ts`:

```typescript
export const LanguageMock = {
  variable: "const",
  namevariable: "stack",
  // Update your skills here...
  onefrontendjs: "'React'",
  twofrontendjs: "'Next.js'",
};
```

### Customize Theme

The theme logic is handled in `src/components/ThemeToggle.tsx` and initialized in `src/main.tsx`. Tailor your color palette in `tailwind.config.js`.

---

## 📦 Build & Deploy

```bash
# Build for production
npm run build

# Preview locally
npm run preview

# Lint code
npm run lint
```

Deploy easily to **Vercel**, **Netlify**, or plain static hosting.

---

## 📞 Support

For questions or opportunities, feel free to reach out:
- 📧 Email: dajozavargas@gmail.com
- 🐙 GitHub: [jkdevcode](https://github.com/jkdevcode)

---

## 👨‍💻 Author

Created by **Jos**

---

**Made with ❤️ using React**
