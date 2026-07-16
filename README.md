# 🛒 E-Commerce Website

A modern full-stack E-Commerce web application built with the MERN Stack. It provides a seamless online shopping experience with secure authentication, product management, shopping cart, wishlist, checkout, and order management.

---

# ✨ Features

## 👤 User Features

- User Registration & Login
- JWT Authentication
- Protected Routes
- User Profile
- Browse Products
- Product Search
- Product Categories
- Product Details
- Add to Cart
- Update Cart Quantity
- Remove from Cart
- Wishlist
- Checkout
- Cash on Delivery (COD)
- Order History
- Responsive Design

---

## 🛠️ Admin Features

- Admin Dashboard
- Add Products
- Edit Products
- Delete Products
- Manage Orders
- Manage Users

---

# 🛠 Tech Stack

## Frontend

- React.js
- React Router DOM
- Axios
- Context API
- React Toastify
- CSS3

---

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
  

---

## Database

- MongoDB Atlas

---

# 📂 Project Structure

```
Ecommerce-Website/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── config/
│   │   └── app.js
│   │
│   └── package.json
│
├── screenshots/
├── README.md
└── .gitignore
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/Ayesha-tabasum/Ecommerce-Website.git
```

```bash
cd Ecommerce-Website
```

---

## Install Frontend

```bash
cd client
npm install
```

---

## Install Backend

```bash
cd ../server
npm install
```

---

# 🔐 Environment Variables

Create a `.env` file inside the **server** folder.

```env
PORT=5000

MONGODB_URI=***************

JWT_SECRET=*************

CLIENT_URL=http://localhost:5173
```

---

# ▶️ Run Project

### Backend

```bash
cd server
npm run dev
```

---

### Frontend

```bash
cd client
npm run dev
```

---

# 📡 API Endpoints

## Authentication

```
POST   /register
POST   /login
GET    /profile
```

---

## Products

```
GET    /products
GET    /products/:id
GET    /search
POST   /products
PUT    /products/:id
DELETE /products/:id
```

---

## Cart

```
GET    /cart
POST   /cart
PUT    /cart/:id
DELETE /cart/:id
```

---

## Wishlist

```
GET    /wishlist
POST   /wishlist
DELETE /wishlist/:id
```

---

## Checkout

```
POST /checkout
```

---

## Orders

```
POST /orders
GET  /orders
GET  /orders/:id
```

---

# 🔒 Authentication

- JWT Token Authentication
- Password Hashing using bcrypt
- Protected API Routes
- User Authorization
- Admin Authorization

---

# 📱 Responsive Design

The application is fully responsive and optimized for:

- 💻 Desktop
- 💼 Laptop
- 📱 Tablet
- 📲 Mobile

---

# 🎯 Future Improvements

- Stripe Payment Integration
- Razorpay Integration
- PayPal Support
- Product Reviews
- Ratings
- Coupons & Discounts
- Email Notifications
- Inventory Management
- Admin Analytics Dashboard

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create your feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to GitHub

```bash
git push origin feature-name
```

5. Open a Pull Request

---

# 👨‍💻 Author

**AYESHA TABASUM**

GitHub: https://github.com/Ayesha-tabasum

---

# ⭐ Support

If you like this project, don't forget to ⭐ the repository.

It helps and motivates me to build more open-source projects.

---
