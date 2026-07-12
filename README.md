# 📦 StockFlow - Inventory Management System

A modern, full-stack web application for managing product inventory with real-time stock tracking, automated alerts, and complete movement history.

## ✨ Features

- **Product Management** - Create, read, update, and delete products with detailed information
- **Stock Tracking** - Real-time inventory level monitoring and updates
- **Movement History** - Complete audit trail of all stock movements (inbound/outbound)
- **Low Stock Alerts** - Automatic notifications when inventory falls below threshold
- **Responsive UI** - Modern, intuitive dashboard interface (StockFlow)
- **Data Persistence** - Multiple storage options (MongoDB, Local Storage, Fallback)
- **RESTful API** - Comprehensive API endpoints for integration

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js - Server framework
- **MongoDB** with Mongoose - Database
- **Nodemon** - Development server auto-reload
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment configuration

### Frontend
- **Vanilla JavaScript** - No frameworks, pure JS
- **HTML5** - Semantic markup
- **CSS3** - Modern styling
- **Font Awesome** - Icon library
- **Local Storage API** - Client-side data persistence

## 📁 Project Structure

```
├── client/                          # Frontend application
│   ├── index.html                   # Main HTML entry point
│   ├── css/
│   │   └── style.css               # Application styles
│   └── js/
│       ├── main.js                 # Frontend entry point
│       ├── application/
│       │   └── services/
│       │       └── inventoryService.js  # Business logic
│       ├── domain/
│       │   ├── entities/           # Data models
│       │   │   ├── product.js
│       │   │   └── movement.js
│       │   └── repositories/       # Data access interfaces
│       │       ├── productRepository.js
│       │       └── movementRepository.js
│       ├── infrastructure/         # External integrations
│       │   ├── api/               # REST API client
│       │   │   ├── apiClient.js
│       │   │   ├── apiProductRepo.js
│       │   │   └── apiMovementRepo.js
│       │   ├── storage/           # Local persistence
│       │   │   ├── storage.js
│       │   │   ├── localProductRepo.js
│       │   │   └── localMovementRepo.js
│       │   └── fallback/          # Fallback repositories
│       │       ├── fallbackProductRepo.js
│       │       └── fallbackMovementRepo.js
│       └── presentation/
│           └── iInventoryPresenter.js  # UI presenter
│
└── serverr/                         # Backend API server
    ├── app.js                       # Express app entry point
    ├── package.json                 # Dependencies
    └── src/
        ├── controllers/             # Request handlers
        │   ├── productController.js
        │   └── movementController.js
        ├── models/                  # Database schemas
        │   ├── products.js
        │   └── movements.js
        ├── routes/                  # API routes
        │   ├── productRoutes.js
        │   └── movementRoutes.js
        └── services/                # Business logic
            ├── productService.js
            └── movementService.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas connection string)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/IslamAlAbd/Inventory-Management-System-with-team-in-B4F-.git
   cd Inventory-Management-System-with-team-in-B4F-
   ```

2. **Setup Backend**
   ```bash
   cd serverr
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the `serverr` directory:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/inventory
   NODE_ENV=development
   ```

4. **Start the Server**
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:3000`

5. **Open Frontend**
   Navigate to `client/index.html` in your browser or serve it with a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   # or using Node.js
   npx http-server client
   ```

## 📋 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Movements
- `GET /api/movements` - Get all stock movements
- `GET /api/movements/:id` - Get movement by ID
- `POST /api/movements` - Create stock movement
- `PUT /api/movements/:id` - Update movement
- `DELETE /api/movements/:id` - Delete movement

## 🏗️ Architecture

This project follows **Clean Architecture** principles with clear separation of concerns:

- **Domain Layer** - Core business entities and repository interfaces
- **Application Layer** - Business logic and service implementations
- **Infrastructure Layer** - External integrations (API, Storage, Database)
- **Presentation Layer** - UI and user interaction handling

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request


## 📧 Contact

For questions or support, please reach out to the project maintainer.

---

**Last Updated**: May 23, 2026
