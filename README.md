🌾 AgriConnect - Comprehensive Full Stack Web Application

AgriConnect is a fully functional and dynamic web-based platform meticulously designed to bridge the gap between farmers and buyers by facilitating direct crop trading and eliminating the necessity of third-party intermediaries.
This platform has been architected using React.js for the frontend, Node.js + Express for the backend, and MySQL for efficient and secure data management.

🚀 Core Features

👨‍🌾 Dual User Roles – Farmer and Buyer
Secure registration and authentication for both farmers and buyers, ensuring a seamless and role-based experience.

🌾 Crop Listing Management System
Farmers can view existing crop listings, manage inventory, and track crop availability.

💰 Order Placement and Transaction Monitoring
Buyers can directly place orders and track their purchase history and transaction details.

🔒 Robust Authentication Mechanism
Encrypted passwords and secure login system powered by JWT (JSON Web Token) for safe access control.

🔄 RESTful API Communication
Smooth integration between frontend and backend using structured API endpoints.

⚙️ Modular Architecture for Future Expansion
The codebase is organized and scalable, making it simple to implement additional modules and features.

🧩 Project Architecture
AgriTech/
│
├── backend/                  # Node.js + Express.js + MySQL Backend
│   ├── src/
│   │   ├── config/           # Database configuration and environment setup
│   │   ├── controllers/      # Application logic for handling API routes
│   │   ├── routes/           # API endpoint definitions
│   │   └── models/           # Database schema (if applicable)
│   ├── .env                  # Environment variable configuration
│   ├── package.json
│   └── server.js
│
├── frontend/                 # React.js Frontend Application
│   ├── src/
│   │   ├── components/       # Reusable UI Components
│   │   ├── pages/            # Page-level components like Home, Login, Register, etc.
│   │   └── App.js
│   ├── package.json
│   └── public/
│
└── README.md                 # Documentation file

⚙️ Backend Configuration (Node.js + Express + MySQL)
1️⃣ Navigate to the Backend Directory
cd backend

2️⃣ Install Required Dependencies
npm install

3️⃣ Configure Environment Variables

Create a .env file inside the backend directory and add the following:

PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=agriconnect

4️⃣ Launch the Backend Server
npm run dev


✅ If the setup is successful, you will see:

Server running on port 5000
MySQL connected successfully

💻 Frontend Configuration (React.js)
1️⃣ Navigate to the Frontend Directory
cd frontend

2️⃣ Install All Dependencies
npm install

3️⃣ Start the React Development Server
npm start


Your frontend will now run at:
👉 http://localhost:3000

🔗 Integrating Frontend with Backend

Ensure that:

The backend server is running on port 5000

The frontend communicates with the backend using the correct API URL in Axios (e.g. http://localhost:5000/api/...)

CORS is enabled in your backend using:

app.use(cors());

🧠 Planned Future Enhancements

📱 Fully Responsive and Mobile-Friendly Design
Optimizing user interfaces for seamless access on smartphones and tablets.

🧾 Integrated Payment Gateway
Enabling secure and direct online payments between farmers and buyers.

📊 Advanced Analytics Dashboard
Providing insights on crop sales, purchase trends, and user behavior.

🗺️ Location-Based Crop Recommendations
Suggesting optimal crops based on soil type, region, and climate.

📸 Image Upload Functionality
Allowing farmers to upload real images of their crops for buyer transparency.

👨‍💻 Technology Stack
Layer	Technology
Frontend	React.js, Axios, CSS
Backend	Node.js, Express.js
Database	MySQL
Version Control	Git & GitHub
📦 Running the Complete Application

Open two terminals and run the following:

Terminal 1 – Backend
cd backend
npm run dev

Terminal 2 – Frontend
cd frontend
npm start


Then open your browser and navigate to 👉
🌐 http://localhost:3000

🎉 The AgriConnect application will be up and running!

📚 Project Author

👤 Harsha M
BCA Student | Full Stack Developer | NCC Cadet

📩 Passionate about developing innovative and sustainable tech solutions for agriculture and community empowerment.
