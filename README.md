# Next.js Full-Stack Application with ML Integration

A comprehensive full-stack web application built with Next.js, MongoDB, and Python Flask for machine learning predictions. This project features user authentication, product management, and AI-powered predictions.

## 🚀 Features

- **User Authentication**: Secure login/registration system with JWT tokens
- **Product Management**: Full CRUD operations for products
- **Machine Learning Integration**: Python Flask backend for ML predictions
- **Responsive Design**: Modern UI with Tailwind CSS
- **Database Integration**: MongoDB for data persistence
- **Type Safety**: Full TypeScript implementation
- **Real-time Status**: Live server status monitoring

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React Hooks**

### Backend
- **Next.js API Routes**
- **MongoDB** with Mongoose
- **JWT Authentication**
- **bcryptjs** for password hashing

### ML Backend
- **Python Flask**
- **scikit-learn**
- **joblib**
- **numpy**
- **flask-cors**

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v18 or higher)
- **Python** (v3.8 or higher)
- **MongoDB Atlas account** (or local MongoDB installation)
- **Git**

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/HamzaMami/Next_Tp.git
cd Next_Tp
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

Create a `.env.local` file in the root directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/your-database

# Development
NODE_ENV=development

# JWT Secret for authentication
JWT_SECRET=your-super-secret-jwt-key-here

# Next.js Configuration
NEXTAUTH_URL=http://localhost:3000
```

**Important**: Replace the MongoDB URI with your actual connection string from MongoDB Atlas.

### 4. Setup Python Backend

Navigate to the Python backend directory:

```bash
cd backend_python
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment:

**Windows:**
```bash
venv\Scripts\activate
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

Install Python dependencies:

```bash
pip install flask flask-cors numpy scikit-learn joblib
```

## 🚀 Running the Application

### 1. Start the Next.js Development Server

From the root directory:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### 2. Start the Python Flask Backend

Open a new terminal, navigate to the backend directory, and activate the virtual environment:

```bash
cd backend_python
venv\Scripts\activate  # Windows
# or
source venv/bin/activate  # macOS/Linux
```

Start the Flask server:

```bash
python app.py
```

The Python backend will be available at `http://127.0.0.1:5000`

## 📱 Application Features

### 🔐 Authentication System
- **Registration**: Create new user accounts
- **Login**: Secure user authentication
- **JWT Tokens**: Persistent login sessions
- **Protected Routes**: Access control for authenticated users

### 📦 Product Management
- **View Products**: Browse all available products
- **Add Products**: Create new products (authenticated users)
- **Update Products**: Edit existing products
- **Delete Products**: Remove products from inventory

### 🤖 ML Predictions
- **Server Status**: Check Python backend connectivity
- **Make Predictions**: Submit features for ML model predictions
- **Real-time Results**: Instant prediction results
- **Error Handling**: Comprehensive error management

## 📊 API Endpoints

### Next.js API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/login` | User authentication |
| GET | `/api/products` | Get all products |
| POST | `/api/products` | Create new product |
| PUT | `/api/products` | Update product |
| DELETE | `/api/products` | Delete product |
| GET | `/api/profile` | Get user profile |

### Python Flask API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/status` | Check server status |
| POST | `/api/predict` | Make ML predictions |

## 🗂️ Project Structure

```
├── src/
│   ├── app/
│   │   ├── api/                 # API routes
│   │   │   ├── auth/           # Authentication endpoints
│   │   │   ├── products/       # Product management endpoints
│   │   │   └── profile/        # User profile endpoints
│   │   ├── dashboard/          # Dashboard page
│   │   ├── login/             # Login page
│   │   ├── products/          # Products page
│   │   ├── predictions/       # ML predictions page
│   │   ├── register/          # Registration page
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/
│   │   └── Navbar.tsx         # Navigation component
│   ├── lib/
│   │   └── mongodb.ts         # Database connection
│   └── models/
│       ├── Products.ts        # Product model
│       └── User.ts            # User model
├── backend_python/
│   ├── app.py                 # Flask application
│   ├── model.pkl              # Trained ML model
│   └── train_model.py         # Model training script
├── public/                    # Static assets
├── .env.local                 # Environment variables
├── package.json               # Dependencies and scripts
└── README.md                  # Project documentation
```

## 🧪 Testing the Application

### 1. Test Authentication
1. Navigate to `/register` to create a new account
2. Go to `/login` to authenticate
3. Access protected routes like `/dashboard`

### 2. Test Product Management
1. Visit `/products` to view all products
2. Add, edit, or delete products (requires authentication)

### 3. Test ML Predictions
1. Go to `/predictions`
2. Click "Check Status" to verify Python backend
3. Enter comma-separated numbers (e.g., `1.5, 2.3, 4.1`)
4. Click "Make Prediction" to see results

## 🔧 Troubleshooting

### Common Issues

**MongoDB Connection Error:**
- Verify your MongoDB URI in `.env.local`
- Check if your IP is whitelisted in MongoDB Atlas
- Ensure database user has proper permissions

**Python Backend Not Starting:**
- Activate the virtual environment
- Install missing dependencies: `pip install flask flask-cors numpy scikit-learn joblib`
- Check if port 5000 is available

**404 Errors:**
- Ensure all files are in the correct `src/app/` directory structure
- Restart the development server: `npm run dev`

**CORS Errors:**
- Verify Flask-CORS is installed: `pip install flask-cors`
- Check if both servers are running on correct ports

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add new feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Hamza Mami** - [GitHub](https://github.com/HamzaMami)

## 📞 Support

If you have any questions or need help with the setup, please open an issue on GitHub or contact the maintainer.

---

**Happy Coding! 🚀**
