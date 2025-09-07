# Restaurant Management System

A modern, responsive restaurant website built with React, featuring both customer-facing pages and an administrative dashboard. This project uses JSON Server as a mock backend for development and demonstration purposes.

![React](https://img.shields.io/badge/React-18.2.0-61dafb?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-4.4.5-646CFF?style=for-the-badge&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3.3-06B6D4?style=for-the-badge&logo=tailwindcss)
![JSON Server](https://img.shields.io/badge/JSON_Server-1.0.0-green?style=for-the-badge)

## ✨ Features

### 🍽️ Customer Experience
- **Interactive Menu** - Browse food categories with filtering options
- **Shopping Cart** - Add/remove items with real-time price calculation
- **Online Reservations** - Book tables with date/time selection
- **Order Tracking** - Monitor order status in real-time
- **User Accounts** - Registration, authentication, and order history
- **Responsive Design** - Optimized for desktop, tablet, and mobile

### ⚙️ Admin Dashboard
- **Analytics Overview** - Sales statistics and revenue reports with charts
- **Menu Management** - Full CRUD operations for menu items
- **User Management** - View and manage customer accounts
- **Message Center** - Handle customer inquiries and support tickets
- **Comprehensive CMS** - Complete content management system

## 🚀 Quick Start

### Prerequisites
- Node.js 16.x or higher
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/restaurant-project.git
   cd restaurant-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the backend server**
   ```bash
   cd src/DB
   npm start
   ```
   The JSON Server will run on `http://localhost:3001` with the following endpoints:
   - `GET/POST/PUT/DELETE /users`
   - `GET/POST/PUT/DELETE /products` 
   - `GET/POST/PUT/DELETE /admins`
   - `GET/POST/PUT/DELETE /tickets`

4. **Start the development server** (in a new terminal)
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

## 📖 Application Routes

### Public Routes
- **/** - Home page
- **/login** - User login
- **/signUp** - User registration
- **/contactUS** - Contact form page
- **/product-info/** - Product detail page
- **/pAdmin-Login** - Admin login portal

### Authenticated User Routes
- **/userPanel** - User dashboard
  - **/userPanel/account** - User account management
  - **/userPanel/cart** - Shopping cart

### Admin Routes
- **/cms** - Admin control panel
  - **/cms/messages** - Message management (tickets)
  - **/cms/chart** - Analytics and charts
  - **/cms/users** - User management
  - **/cms/products** - Product management

### Fallback
- **** - 404 error page

## 🗄️ Database Schema

The JSON Server uses the following data structure:

```json
{
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "password": "hashed_password",
      "role": "customer",
      "createdAt": "2023-01-01"
    }
  ],
  "products": [
    {
      "id": 1,
      "name": "Pizza Margherita",
      "description": "Classic pizza with tomato and mozzarella",
      "price": 12.99,
      "category": "pizza",
      "image": "pizza-margherita.jpg"
    }
  ],
  "admins": [
    {
      "id": 1,
      "username": "admin",
      "password": "hashed_password",
      "permissions": "full"
    }
  ],
  "tickets": [
    {
      "id": 1,
      "userId": 1,
      "subject": "Order issue",
      "message": "My order hasn't arrived",
      "status": "open",
      "createdAt": "2023-01-01T10:30:00Z"
    }
  ]
}
```

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint for code quality |

## 📁 Project Structure

```
src/
├── Pages/
│   ├── Home/                 # Landing page
│   ├── Login/                # User authentication
│   ├── SignUp/               # User registration
│   ├── ContactUS/            # Contact form page
│   ├── UserPanel/            # User dashboard
│   │   ├── UserAccount/      # Account management
│   │   └── UserCart/         # Shopping cart
│   ├── Cms/                  # Admin control panel
│   │   ├── MessagesCMS/      # Ticket management
│   │   ├── ChartCms/         # Analytics dashboard
│   │   ├── UsersCms/         # User management
│   │   └── ProductsCms/      # Product management
│   ├── panelAdminLogin/      # Admin login
│   ├── ProductInfo/          # Product details
│   └── Page404/              # 404 error page
├── DB/                       # JSON Server files
│   ├── db.json               # Mock database
│   └── routes.json           # Custom API routes
└── routes.jsx                # Application routing
```

## 📸 Application Preview

### Home Page
![Home Page](./screenshots/Hero.png)
*Modern landing page with featured menu items and promotions*

![Product](./screenshots/Products.png)

### Admin CMS
![Admin CMS](./screenshots/CMS.png)
*Comprehensive admin interface with analytics and management tools*

## 🔒 Authentication Flow

The application implements a dual authentication system:
1. **Customer authentication** for regular users accessing their dashboard
2. **Admin authentication** for staff accessing the CMS panel

## 📞 Support

For support or questions regarding this project, please use the ContactUS page or create an issue in the GitHub repository.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.