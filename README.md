# ShopEase Frontend

A modern, responsive e-commerce frontend built with React, Vite, and a beautiful design system. Features a complete shopping experience with product browsing, cart management, user authentication, and Indian Rupee (Rs) currency support.

## Features

- 🎨 **Modern Design System** - Purple-blue gradient theme with Inter font
- 📱 **Fully Responsive** - Mobile-first design (320px to 4K)
- 🛍️ **Product Catalog** - Browse 100+ products across 8 categories
- 🛒 **Shopping Cart** - Add/remove items with quantity management
- 💰 **Indian Currency** - All prices displayed in Rupees (Rs)
- 🔐 **User Authentication** - Login/Register with JWT
- 🔍 **Product Search** - Filter by category and search products
- ⚡ **Fast Performance** - Vite for lightning-fast HMR
- 🎯 **CSS Grid Layout** - 4-column responsive product grid
- ✨ **Smooth Animations** - Hover effects and transitions

## Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite 7.1.12
- **Routing:** React Router DOM v6
- **Styling:** CSS3 with CSS Variables
- **HTTP Client:** Axios
- **Icons:** React Icons
- **Font:** Inter (Google Fonts)

## Quick Start

### 1. Installation
```bash
cd frontend
npm install
```

### 2. Environment Setup
Create a `.env` file in the frontend directory:
```bash
VITE_API_URL=http://localhost:5000
```

### 3. Start Development Server
```bash
npm run dev
```

The app will run on `http://localhost:5173`

### 4. Build for Production
```bash
npm run build
```

### 5. Preview Production Build
```bash
npm run preview
```

## Project Structure

```
frontend/
├── public/               # Static assets
│   └── vite.svg
├── src/
│   ├── components/      # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   └── Cart.jsx
│   ├── pages/          # Page components
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── Login.jsx
│   │   └── Signup.jsx
│   ├── assets/         # Images, icons
│   ├── App.jsx         # Main app component
│   ├── App.css         # Global styles
│   ├── index.css       # CSS variables & design system
│   └── main.jsx        # Entry point
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
└── package.json        # Dependencies

```

## Design System

### Color Palette
- **Primary Gradient:** `#667eea` → `#764ba2`
- **Accent:** `#667eea`
- **Text:** `#2d3748` (dark), `#718096` (light)
- **Background:** `#ffffff`, `#f7fafc`
- **Border:** `#e2e8f0`, `#e6e9ff`

### Typography
- **Font Family:** Inter (400, 500, 600, 700)
- **Responsive Sizing:** Using `clamp()` for fluid typography
- **Headings:** 2.5rem to 4.5rem (responsive)
- **Body:** 1rem to 1.125rem

### Components
- **Buttons:** Gradient background with hover effects
- **Cards:** 2px border, 16px radius, subtle shadows
- **Inputs:** 2px border with focus states
- **Grid:** 4-column responsive layout (4/3/2/1)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Pages

### Home Page
- Hero section with CTA
- Featured products grid
- Statistics showcase
- Responsive design

### Products Page
- Category filters
- Product grid (4 columns)
- Add to cart functionality
- Search and filter

### Cart Page
- Item list with quantities
- Price calculations
- Remove items
- Checkout button

### Login/Signup Pages
- User authentication
- Form validation
- Responsive layout
- Error handling

## Responsive Breakpoints

- **Mobile:** 320px - 767px (1 column)
- **Tablet:** 768px - 1023px (2 columns)
- **Desktop:** 1024px - 1439px (3 columns)
- **Large Desktop:** 1440px+ (4 columns)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## API Integration

The frontend connects to the backend API at `http://localhost:5000`:
- `GET /api/products` - Fetch products
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/cart` - Manage cart

Backend repository: https://github.com/ritika980/ecommerce-backend-

## Performance Optimizations

- Lazy loading for images
- Code splitting with React Router
- Vite's fast HMR
- CSS Grid for optimal rendering
- Optimized bundle size

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Demo Credentials

For testing purposes:
- **Admin:** admin@shopease.com / admin123
- **User:** Register your own account

---

Built with ❤️ using React + Vite
