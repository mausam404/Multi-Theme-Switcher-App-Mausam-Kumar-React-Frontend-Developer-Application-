# 🎨 Multi-Theme Switcher App

A sophisticated React application demonstrating dynamic theme switching with three distinct visual experiences. Built as a professional assignment project showcasing modern web development practices and advanced UI/UX design principles.

![Multi-Theme Switcher](https://img.shields.io/badge/React-18+-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)
![Build Status](https://img.shields.io/badge/Build-Passing-brightgreen.svg)
![License](https://img.shields.io/badge/License-MIT-green.svg)

## 🌟 Features

### 🎯 **Core Functionality**
- **Dynamic Theme Switching**: Seamlessly transition between three meticulously crafted visual themes
- **Persistent Theme Selection**: User preferences saved using localStorage
- **Multi-Page Navigation**: Home, About, and Contact pages with React Router
- **API Integration**: Real-time product data from Fake Store API
- **Responsive Design**: Mobile-first approach with optimized layouts for all screen sizes

### 🎨 **Three Distinct Themes**

#### **Theme 1: Minimalist Light**
- Clean, modern design with subtle shadows
- Inter font family for optimal readability
- Red accent colors (#dc3545)
- Gentle hover animations with vertical lift effects

#### **Theme 2: Professional Dark**
- Sophisticated dark interface with golden accents
- Georgia serif typography for elegance
- Professional color scheme (#1a1a1a background, #ffd700 accents)
- Horizontal slide animations and italic styling

#### **Theme 3: Vibrant Creative**
- Playful design with animated gradient backgrounds
- Fredoka One and Pacifico font combinations
- Glassmorphism effects with backdrop blur
- Rotation animations and colorful gradients

### 🛠 **Technical Features**
- **Error Boundaries**: Crash protection and graceful error handling
- **Loading States**: User feedback during API requests
- **Accessibility**: ARIA attributes, keyboard navigation, screen reader support
- **Performance Optimized**: Code splitting, lazy loading, and bundle optimization
- **PWA Ready**: Custom favicon, manifest, and offline capabilities

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd multi-theme-switcher-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder, ready for deployment.

### Serve Production Build

```bash
npx serve -s build
```

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Header/          # Navigation header with theme switcher
│   ├── ProductList/     # Product display component
│   └── ErrorBoundary/   # Error handling wrapper
├── contexts/            # React Context providers
│   └── ThemeContext.tsx # Theme state management
├── pages/               # Application pages
│   ├── Home/           # Landing page with hero section
│   ├── About/          # Project information and features
│   └── Contact/        # Feedback and technical details
├── types/              # TypeScript type definitions
│   └── index.ts        # Shared interfaces and types
├── App.tsx             # Main application component
└── index.tsx           # Application entry point
```

## 🎯 Technical Stack

### **Frontend Technologies**
- **React 18+**: Latest React features with concurrent rendering
- **TypeScript**: Type-safe development with enhanced IDE support
- **React Router**: Client-side routing for multi-page navigation
- **Context API**: Global state management for theme switching

### **Styling & Design**
- **CSS Modules**: Scoped styling with theme-specific classes
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox
- **Custom Animations**: CSS transitions and transforms
- **Google Fonts**: Inter, Georgia, Fredoka One, and Pacifico typography

### **Development Tools**
- **Create React App**: Zero-configuration build setup
- **ESLint**: Code quality and consistency
- **TypeScript Compiler**: Static type checking
- **React DevTools**: Development debugging support

## 🌐 API Integration

The application integrates with the [Fake Store API](https://fakestoreapi.com/) to demonstrate:
- Asynchronous data fetching
- Loading state management
- Error handling for network requests
- Dynamic content rendering

## 📱 Responsive Design

### **Breakpoints**
- **Mobile**: < 768px (single column layouts)
- **Tablet**: 768px - 1024px (adaptive grid systems)
- **Desktop**: > 1024px (full multi-column layouts)

### **Design Principles**
- Mobile-first development approach
- Touch-friendly interactive elements
- Optimized typography scaling
- Consistent spacing and alignment

## ♿ Accessibility Features

- **ARIA Labels**: Screen reader support for interactive elements
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Management**: Visible focus indicators
- **Color Contrast**: WCAG compliant color combinations
- **Semantic HTML**: Proper heading hierarchy and landmarks

## 🎨 Theme Implementation

### **Theme Architecture**
```typescript
interface Theme {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
  };
  fonts: {
    primary: string;
    secondary?: string;
  };
  animations: {
    duration: string;
    easing: string;
  };
}
```

### **Theme Switching Mechanism**
1. User selects theme from header dropdown
2. Context API updates global theme state
3. CSS classes applied to body element
4. All components re-render with new theme styles
5. Theme preference saved to localStorage

## 🚀 Performance Optimizations

### **Bundle Size**
- **JavaScript**: 56.13 kB (gzipped)
- **CSS**: 4.94 kB (gzipped)
- **Total**: ~61 kB (excellent for a feature-rich React app)

### **Optimization Techniques**
- Code splitting with React.lazy()
- Tree shaking for unused code elimination
- CSS minification and autoprefixing
- Image optimization and lazy loading
- Efficient re-rendering with React.memo()

## 🧪 Testing

```bash
# Run test suite
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch
```

## 📦 Deployment

### **Supported Platforms**
- **Netlify**: Drag and drop deployment
- **GitHub Pages**: Static hosting with gh-pages

