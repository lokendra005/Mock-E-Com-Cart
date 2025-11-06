# 🛍️ VibeCommerce - Full-Stack E-Commerce Platform

A modern, full-stack e-commerce application built with React and Node.js, featuring user authentication, shopping cart management, order processing, and a beautiful, responsive UI with dark/light theme support.

![Tech Stack](https://img.shields.io/badge/React-18.3-blue) ![Node.js](https://img.shields.io/badge/Node.js-18+-green) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen) ![Express](https://img.shields.io/badge/Express-4.19-black)

## ✨ Features

### 🎨 User Interface
- **Modern, Polished Design** - Beautiful gradients, smooth animations, and professional styling
- **Dark/Light Theme Toggle** - Seamless theme switching with persistent preferences
- **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- **Product Images** - High-quality product images with error handling and fallbacks
- **Smooth Animations** - Engaging UI transitions and hover effects

### 🛒 Shopping Experience
- **Product Catalog** - 57+ products across 4 categories (Apparel, Accessories, Home, Office)
- **Advanced Filtering** - Filter by category with visual category pills
- **Smart Sorting** - Sort by price (low to high, high to low) and name
- **Pagination** - Efficient pagination with 12 products per page
- **Product Details** - Detailed product pages with images and descriptions
- **Cart Management** - Add, update quantities, and remove items with real-time updates

### 👤 User Management
- **User Authentication** - Secure signup and login with session management
- **Remember Me** - Extended session support for convenience
- **Protected Routes** - Secure access to cart and checkout pages
- **User Profiles** - Persistent user data with MongoDB

### 💳 Checkout & Orders
- **Checkout Modal** - Beautiful, polished checkout form with validation
- **Order Confirmation** - Stunning receipt modal with order details
- **Order History** - Complete order history stored in MongoDB per user
- **Receipt Generation** - Detailed receipts with order ID, items, and totals

### 💾 Data Persistence
- **MongoDB Integration** - Full database support for users, carts, and orders
- **Session Management** - Secure cookie-based sessions
- **Cart Persistence** - Shopping carts saved per user
- **Order Storage** - Complete order history with all details

## 🛠️ Tech Stack

### Frontend
- **React 18.3** - Modern UI library
- **React Router DOM 6.26** - Client-side routing
- **Vite 5.4** - Fast build tool and dev server
- **CSS3** - Custom styling with CSS variables and modern features

### Backend
- **Node.js 18+** - JavaScript runtime
- **Express 4.19** - Web framework
- **MongoDB with Mongoose 8.19** - Database and ODM
- **express-session** - Session management
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
Microservice/
├── backend/
│   ├── src/
│   │   ├── config/           # Configuration files
│   │   │   ├── app.js        # App configuration
│   │   │   └── database.js   # Database configuration
│   │   ├── controllers/      # Request handlers (MVC)
│   │   │   ├── authController.js
│   │   │   ├── cartController.js
│   │   │   ├── orderController.js
│   │   │   └── productController.js
│   │   ├── services/         # Business logic layer
│   │   │   ├── authService.js
│   │   │   ├── cartService.js
│   │   │   ├── orderService.js
│   │   │   └── productService.js
│   │   ├── repositories/     # Data access layer
│   │   │   ├── userRepository.js
│   │   │   ├── cartRepository.js
│   │   │   └── orderRepository.js
│   │   ├── models/           # Database models/schemas
│   │   │   ├── User.js
│   │   │   ├── Cart.js
│   │   │   ├── Product.js
│   │   │   └── Order.js
│   │   ├── routes/           # Route definitions
│   │   │   ├── authRoutes.js
│   │   │   ├── cartRoutes.js
│   │   │   ├── orderRoutes.js
│   │   │   └── productRoutes.js
│   │   ├── middleware/       # Custom middleware
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   └── notFound.js
│   │   ├── validators/       # Input validation
│   │   │   ├── authValidator.js
│   │   │   └── cartValidator.js
│   │   ├── utils/            # Utility functions
│   │   │   └── logger.js
│   │   ├── data/             # Static data
│   │   │   └── products.js
│   │   └── index.js          # Application entry point
│   ├── .env                   # Environment variables
│   ├── package.json
│   └── MONGODB_SETUP.md      # MongoDB setup guide
│
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── Cart.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── CheckoutModal.jsx
│   │   │   ├── ReceiptModal.jsx
│   │   │   └── ...
│   │   ├── pages/            # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Product.jsx
│   │   │   └── CartPage.jsx
│   │   ├── context/          # React contexts
│   │   │   ├── AuthContext.jsx
│   │   │   ├── CartContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   ├── services/         # API service layer
│   │   │   ├── apiClient.js
│   │   │   ├── authService.js
│   │   │   ├── cartService.js
│   │   │   ├── orderService.js
│   │   │   └── productService.js
│   │   ├── hooks/            # Custom React hooks
│   │   │   ├── useProducts.js
│   │   │   └── useCart.js
│   │   ├── utils/            # Utility functions
│   │   │   ├── constants.js
│   │   │   └── helpers.js
│   │   ├── config/           # Configuration
│   │   │   └── index.js
│   │   ├── App.jsx           # Main app component
│   │   ├── main.jsx          # Application entry point
│   │   └── styles.css        # Global styles
│   ├── public/               # Static assets
│   └── package.json
│
└── README.md
```

### Architecture Overview

**Backend Architecture (MVC + Service Layer):**
- **Controllers**: Handle HTTP requests/responses
- **Services**: Business logic and orchestration
- **Repositories**: Data access abstraction
- **Models**: Database schemas (Mongoose)
- **Routes**: Route definitions and middleware
- **Middleware**: Authentication, error handling, validation
- **Validators**: Input validation middleware
- **Config**: Centralized configuration management

**Frontend Architecture (Clean Architecture):**
- **Services**: API communication layer
- **Hooks**: Reusable React hooks
- **Components**: UI components
- **Pages**: Route-level components
- **Context**: Global state management
- **Utils**: Helper functions and constants
- **Config**: Application configuration

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** or **yarn**
- **MongoDB Atlas** account (free tier works) or local MongoDB instance

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Microservice
   ```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### MongoDB Setup

1. **Create a MongoDB Atlas account** (if you don't have one)
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free cluster

2. **Get your connection string**
   - In MongoDB Atlas, click "Connect"
   - Choose "Connect your application"
   - Copy the connection string

3. **Configure Environment Variables**
   
   Create a `.env` file in the `backend` directory:
   ```env
   # Server Configuration
   PORT=4000
   CORS_ORIGIN=http://localhost:5173
   SESSION_SECRET=your-secret-key-here

   # MongoDB Configuration
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vibecommerce?retryWrites=true&w=majority&appName=Cluster0

   # Persistence Mode
   PERSISTENCE=mongo

   # Fake Store API (optional)
   USE_FAKE_API=false
   ```

   **Important:** Replace `username` and `password` with your MongoDB credentials.

4. **Network Access**
   - In MongoDB Atlas, go to "Network Access"
   - Add your IP address or use `0.0.0.0/0` for development (not recommended for production)

For detailed MongoDB setup instructions, see [backend/MONGODB_SETUP.md](backend/MONGODB_SETUP.md)

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   The server will start on `http://localhost:4000`

2. **Start the Frontend Development Server**
```bash
cd frontend
   npm run dev
   ```
   The app will open at `http://localhost:5173`

3. **Access the Application**
   - Open your browser and navigate to `http://localhost:5173`
   - Sign up for a new account or log in
   - Start shopping!

## 📡 API Documentation

### Products
- `GET /api/products` - Get all products
  - Returns: Array of products with id, name, price, category, image

### Cart
- `GET /api/cart` - Get user's cart
  - Returns: `{ items: [...], total: number }`
- `POST /api/cart` - Add item to cart
  - Body: `{ productId: string, qty: number }`
- `DELETE /api/cart/:id` - Remove item from cart

### Checkout
- `POST /api/checkout` - Process order
  - Body: `{ cartItems: [...], name: string, email: string }`
  - Returns: `{ receipt: { id, name, email, total, items, timestamp } }`

### Orders
- `GET /api/orders` - Get user's order history
  - Requires: Authentication
  - Returns: `{ orders: [...] }`

### Authentication
- `POST /api/auth/signup` - Create account
  - Body: `{ name: string, email: string, password: string, remember?: boolean }`
- `POST /api/auth/login` - Login
  - Body: `{ email: string, password: string, remember?: boolean }`
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

## 🎯 Key Features in Detail

### Product Catalog
- **57 Products** across 4 categories
- **Pagination** - 12 products per page with navigation
- **Category Filtering** - Filter by Apparel, Accessories, Home, or Office
- **Sorting Options** - Sort by price (ascending/descending) or name
- **Product Images** - All products feature high-quality images
- **Search & Browse** - Easy navigation with category pills

### Shopping Cart
- **Real-time Updates** - Cart updates instantly across all pages
- **Quantity Management** - Increase/decrease quantities easily
- **Cart Badge** - Shows "In cart: N" on product cards
- **Persistent Cart** - Cart saved per user in MongoDB
- **Cart Summary** - Shows total items and total price

### Checkout Process
1. **Review Cart** - View all items and quantities
2. **Enter Details** - Fill in name and email
3. **Place Order** - Submit and receive confirmation
4. **Order Receipt** - Beautiful receipt modal with order details
5. **Order Saved** - Order stored in MongoDB for history

### User Experience
- **Smooth Navigation** - React Router for seamless page transitions
- **Loading States** - Visual feedback during API calls
- **Error Handling** - User-friendly error messages
- **Responsive Design** - Works perfectly on all devices
- **Theme Support** - Light and dark themes with toggle

## 🎨 UI/UX Highlights

- **Modern Design** - Clean, professional interface with gradients and shadows
- **Smooth Animations** - Engaging transitions and hover effects
- **Visual Feedback** - Loading spinners, success icons, and error states
- **Accessibility** - Proper ARIA labels and keyboard navigation
- **Mobile-First** - Responsive design that works on all screen sizes

## 🔒 Security Features

- **Password Hashing** - bcryptjs for secure password storage
- **Session Management** - Secure cookie-based sessions
- **CORS Protection** - Configured CORS for API security
- **Input Validation** - Server-side validation for all inputs
- **Protected Routes** - Authentication required for sensitive pages

## 🐛 Troubleshooting

### MongoDB Connection Issues
- **Error: "Password cannot be empty"**
  - Check your `.env` file has the correct `MONGODB_URI`
  - Ensure password is URL-encoded if it contains special characters
  - Verify MongoDB Atlas network access allows your IP

- **Error: "MongoDB connection failed"**
  - Check your internet connection
  - Verify MongoDB Atlas cluster is running
  - Ensure your IP is whitelisted in Network Access

### Frontend Issues
- **"Failed to load data"**
  - Ensure backend is running on port 4000
  - Check `CORS_ORIGIN` in backend `.env` matches frontend URL
  - Verify API endpoints are correct

- **Products not loading**
  - Check backend console for errors
  - Verify `USE_FAKE_API` setting
  - Ensure products data file exists

### General Issues
- **Port already in use**
  - Change `PORT` in backend `.env`
  - Or kill the process using the port: `lsof -ti:4000 | xargs kill`

- **Module not found errors**
  - Run `npm install` in both backend and frontend directories
  - Delete `node_modules` and `package-lock.json`, then reinstall

## 📝 Environment Variables

### Backend (.env)
```env
PORT=4000
CORS_ORIGIN=http://localhost:5173
SESSION_SECRET=your-secret-key-here
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vibecommerce
PERSISTENCE=mongo
USE_FAKE_API=false
```

### Frontend
No environment variables required. API base URL is configured in `src/api.js`.

## 🚀 Deployment

### Backend Deployment
1. Set environment variables on your hosting platform
2. Ensure MongoDB Atlas network access allows your server IP
3. Update `CORS_ORIGIN` to your frontend URL

### Frontend Deployment
1. Build the production bundle:
   ```bash
   cd frontend
   npm run build
   ```
2. Deploy the `dist` folder to your hosting service
3. Update API base URL in `src/api.js` if needed

## 📄 License

This project is for educational/demonstration purposes.

## 👨‍💻 Development

### Available Scripts

**Backend:**
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🎯 Future Enhancements

- [ ] Product search functionality
- [ ] User profile management
- [ ] Order tracking
- [ ] Payment integration
- [ ] Product reviews and ratings
- [ ] Wishlist feature
- [ ] Email notifications
- [ ] Admin dashboard

## 📞 Support

For issues or questions, please check the troubleshooting section or review the code comments for implementation details.

---

**Built with ❤️ using React, Node.js, and MongoDB**
