🌾 AgriTech - Full Stack Web Application
AgriTech is an innovative platform built to connect farmers and buyers directly — enabling seamless crop trading, order tracking, and access to agricultural resources without intermediaries.
The platform is developed using React.js (frontend), Node.js + Express (backend), and MySQL (database).

🚀 Features
👨‍🌾 User Management - Secure Farmer & Buyer Registration / Login, Role-based access and JWT authentication.
🌾 Crop Management - Farmers can add, view, and manage their crop listings, Buyers can browse and purchase crops directly.
💰 Order Management - Buyers can place orders and track purchase history, Farmers can view received orders from buyers
📦 Resource Module (Default Resources) - Displays predefined agricultural resources (fertilizers, seeds, compost, etc.), No manual addition required — resources are automatically seeded and stored in the database
🔄 Marketplace Integration - Unified dashboard showing available crops and resources
🧩 Other Key Features  -RESTful API Integration (Frontend ↔ Backend)
                        Secure JWT Authentication
                        MySQL Database for persistent storage
                        Default Resource Seeding at Server Startup
                        Ready for future scalability and enhancement

🧱 Project Structure
AGRITECH/
│
├── backend/                     # Node.js + Express + MySQL Backend
│   ├── server.js                # Main server file (includes all routes)
│   ├── .env                     # Environment variables
│   ├── package.json             # Backend dependencies
│
├── frontend/                    # React Frontend
│   ├── src/
│   │   ├── components/          # Shared UI components
│   │   ├── pages/               # Home, Login, Register, Crops, Orders, Resources, etc.
│   │   └── App.js               # Main app router
│   ├── public/
│   └── package.json             # Frontend dependencies
│
└── README.md                    # Project Documentation

⚙️ Backend Setup (Node.js + Express + MySQL)
1️⃣ Move into the backend folder
cd backend
2️⃣ Install dependencies
npm install
3️⃣ Create a .env file
Inside /backend, create a .env file and add your credentials:
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=agritech
JWT_SECRET=your_jwt_secret
4️⃣ Start the backend
npm run dev
✅ If successful, you’ll see:
🚀 Server running on port 5000
✅ Database connected successfully!

💻 Frontend Setup (React.js)
1️⃣ Move into the frontend folder
cd frontend
2️⃣ Install dependencies
npm install
3️⃣ Start the frontend
npm start
✅ Frontend will run at:
http://localhost:3000

🔗 Connecting Frontend & Backend
Make sure the backend runs on port 5000 and the frontend connects to it properly.
If using Axios for API calls, ensure the correct base URL is set:
http://localhost:5000/api/...
Enable CORS in backend (server.js):
app.use(cors());

🧩 Database Schema Overview
Table Name	Description
users	Stores farmer & buyer credentials
crops	Farmer crop listings with quantity, price, and description
orders	Buyer orders linked to crops and users
resources	Default predefined agricultural resources (auto-seeded)
🧠 Future Enhancements
📱 Responsive mobile-first UI
🧾 Online Payment Gateway Integration
📊 Analytics Dashboard for Farmers
🗺️ Location-Based Crop & Buyer Suggestions
📸 Image Upload for Crops and Resources
🔔 Notification system for order updates

👨‍💻 Technologies Used
Layer	Technology
Frontend	React.js, Axios, CSS
Backend	Node.js, Express.js
Database	MySQL
Authentication	JWT (JSON Web Tokens)
Version Control	Git & GitHub

📦 Run the Entire Project
Open two terminals:
Terminal 1 (Backend)
cd backend
npm run dev

Terminal 2 (Frontend)
cd frontend
npm start

Then open:
👉 http://localhost:3000

📚 Author
👤 Harsha M
🎓 BCA Student | 💻 Full Stack Developer | 🎖️ NCC & MCC Cadet

🏁 Project Completion Status
Component	Status
Backend	✅ Completed
Database	✅ Completed
Frontend	🔄 80% (UI/UX Enhancements Remaining)
Integration	✅ Fully Functional
Testing	🔄 In Progress

🌱 AgriTech aims to empower the agricultural community by simplifying trade, ensuring fair prices, and promoting sustainable digital growth in farming.
