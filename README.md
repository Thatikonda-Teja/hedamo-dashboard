# Hedamo Dashboard - Product Transparency Platform

A modern, responsive web application for managing product transparency scores, certifications, and supply chain information. Built as part of an internship assignment, this dashboard helps producers track and improve their product transparency ratings.

## 📸 Screenshots
### Dashboard View
![Dashboard](screenshots\dashboard.png)
*Overview of product statistics and recent items*

### Products Management
![Products](screenshots\products.png)
*Comprehensive product catalog with filtering and sorting*

### Product Details
![Product Detail](screenshots\productdetails.png)
*Detailed view with AI-powered transparency analysis*

### Analytics Dashboard
![Analytics](screenshots\analytics.png)
*Visual insights and performance metrics*

### Add New Product 
![Basic Info ](screenshots\addproduct-basicinfo.png)
![Ingredients](screenshots\addproduct-ingredients.png)
![Certifications](screenshots\addproducts-certification.png)
![Review](screenshots\addproducts-review.png)


## 🚀 Features

### Core Functionality
- ✅ **Product Management**: Add, view, edit, and delete products with detailed information
- 📊 **Transparency Scoring**: AI-powered transparency analysis with visual score gauges
- 🔍 **Advanced Filtering**: Search, filter by category, and sort by multiple criteria
- 📈 **Analytics Dashboard**: Visual charts for score trends, category breakdown, and activity tracking
- 🏷️ **Certifications Tracking**: Manage and display product certifications
- 🚩 **Risk Flagging**: Automatic detection and display of transparency issues
- 💾 **Data Persistence**: LocalStorage integration for saving user data
- 📱 **Responsive Design**: Fully responsive UI that works on all devices

### User Experience
- 🎨 Modern, clean UI with Tailwind CSS
- 🌙 Light mode optimized interface
- ⚡ Fast performance with Vite bundler
- 🔄 Real-time updates and smooth animations
- 📋 Multi-step product creation form
- 🎯 Intuitive navigation with React Router

---

## 🛠️ Tech Stack

### Frontend Framework & Build Tools
- **React 19.1.1** - Modern UI library with hooks
- **Vite 7.1.7** - Lightning-fast build tool and dev server
- **React Router DOM 7.9.4** - Client-side routing

### Styling & UI
- **Tailwind CSS 4.1.15** - Utility-first CSS framework
- **Lucide React 0.546.0** - Beautiful icon library
- **Custom Components** - Reusable UI components

### State Management
- **React Context API** - Global state management for products
- **React Hooks** - useState, useEffect, useMemo for local state
- **LocalStorage** - Persistent data storage

### Development Tools
- **ESLint 9.36.0** - Code linting
- **PostCSS 8.5.6** - CSS processing
- **Autoprefixer 10.4.21** - CSS vendor prefixing

---

## 📁 Project Structure

```
hedamo-dashboard/
├── src/
│   ├── components/
│   │   ├── charts/
│   │   │   ├── AnimatedMetricCard.jsx
│   │   │   ├── AnimatedProgressBar.jsx
│   │   │   ├── ActivityItem.jsx
│   │   │   ├── ChartCard.jsx
│   │   │   └── ScoreGauge.jsx
│   │   ├── layout/
│   │   │   ├── Input.jsx
│   │   │   ├── ProductGrid.jsx
│   │   │   ├── SettingCard.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── StatsCards.jsx
│   │   │   ├── Toggle.jsx
│   │   │   ├── ToggleButton.jsx
│   │   │   └── Topbar.jsx
│   │   └── products/
│   │       ├── AddProductForm.jsx
│   │       ├── EmptyState.jsx
│   │       ├── ProductCard.jsx
│   │       ├── ProductDetail.jsx
│   │       ├── ProductFilters.jsx
│   │       ├── ProductHeader.jsx
│   │       └── ProductStats.jsx
│   ├── context/
│   │   └── ProductContext.jsx
│   ├── data/
│   │   ├── analyticsData.js
│   │   └── mockProducts.js
│   ├── pages/
│   │   ├── Analytics.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Products.jsx
│   │   └── Settings.jsx
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── README.md
```

---

## 🔧 Installation & Setup

### Prerequisites
- **Node.js** (v18 or higher)
- **npm**  package manager

### Clone the Repository
```bash
git clone https://github.com/Thatikonda-Teja/hedamo-dashboard.git
cd hedamo-dashboard
```

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

The application will start at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```
---

## 🔄 CI/CD Pipeline

This project is configured with a modern CI/CD pipeline for automated testing and deployment:

### Automated Workflows
- ✅ **Continuous Integration**: Automatic linting and build verification on every push
- 🚀 **Continuous Deployment**: Automated deployment to production on merge to main branch
- 🧪 **Pre-commit Hooks**: Code quality checks before commits
- 📦 **Build Optimization**: Minification and tree-shaking for optimal performance

### Deployment Platforms
The application can be deployed to:
- **Vercel**
---
## 📊 Data Flow
```
User Input → React Components → Context API → LocalStorage
                                    ↓
                              Product State
                                    ↓
                         UI Updates (Re-render)
```

### Key Data Management Patterns
1. **Global State**: ProductContext manages all product data
2. **Local State**: Component-level state for UI interactions
3. **Derived State**: useMemo for computed values (filtering, sorting)
4. **Side Effects**: useEffect for localStorage sync and lifecycle events
---
## 🎯 Main Features Explained

### 1. Product Management
- Add new products with multi-step form
- Edit existing product details
- Delete products with confirmation
- View comprehensive product information

### 2. Transparency Scoring
- AI-powered analysis (mock implementation)
- Visual score gauge with color coding
- Detailed explanations and suggestions
- Risk flag identification

### 3. Analytics
- Monthly score trends
- Category breakdown charts
- Score distribution analysis
- Recent activity timeline

### 4. Settings
- User profile management
- Notification preferences
- Language and timezone settings
- Data persistence with localStorage

---

## 🎨 Design Principles

- **Mobile-First**: Responsive design that adapts to all screen sizes
- **Accessibility**: Semantic HTML and ARIA labels
- **Performance**: Optimized rendering with React.memo and useMemo
- **User Experience**: Smooth animations and intuitive interactions
- **Consistency**: Reusable components and unified design system

---

## 📝 Usage Guide

### Adding a Product
1. Click "Add Product" button in the header or products page
2. Fill in basic information (name, category, price, stock)
3. Add ingredients (one per line)
4. Add certifications (one per line)
5. Review and submit
6. View AI-generated transparency score

### Searching & Filtering
- Use the search bar in the header for quick product search
- On Products page: filter by category and sort by various criteria
- Results update in real-time

### Viewing Analytics
- Navigate to Analytics page from sidebar
- View charts for score trends, category performance
- Track recent activity and product additions

---

## 🤝 Contributing

This is an internship assignment project. For educational purposes only.

---

## 📄 License

This project is licensed under the MIT License.

---
### Learning Objectives
- Modern React development with hooks
- State management with Context API
- Responsive design with Tailwind CSS
- Build tools and optimization with Vite
- Data persistence strategies
- Component composition patterns
---
## 📞 Support

For questions or issues, please contact:
- Email: [thatikondateja2002@gmail.com]
- GitHub: (https://github.com/Thatikonda-Teja)

---

## 🙏 Acknowledgments

- Lucide React for beautiful icons
- Tailwind CSS team for the amazing framework
- React team for the powerful library

---

**Built with ❤️ using React, Vite, and Tailwind CSS**