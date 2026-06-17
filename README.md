# Botleague - India's Ultimate Robotics Arena

Botleague is a modern, responsive full-stack web application designed for a premium robotics combat league ecosystem. Built with a futuristic dark-tech design, it integrates user authentication, team registrations, tournament charts, ecosystem signup portals, mock payments, and a complete administrator management terminal.

---

##  Project Structure

The project is split into separate folders for frontend (`client`) and backend (`server`):

```text
Task01/
│
├── client/                     # Frontend Client (Vite + React)
│   ├── public/                 # Static assets (Hero image, logos)
│   ├── src/
│   │   ├── assets/             # Component-specific styles/images
│   │   ├── components/         # Reusable layouts (Navbar, Hero, Categories, Disciplines, Sponsors, Footer)
│   │   ├── context/            # AuthContext.jsx (Global user session state)
│   │   ├── pages/              # Routing pages (Home, Login, Register, Contact, Dashboard, Admin)
│   │   ├── routes/             # AppRoutes.jsx (React Router configuration)
│   │   ├── services/           # Axios API services (auth, registrations, sponsors, contacts)
│   │   ├── App.jsx             # Root React component
│   │   └── main.jsx            # Mounting script
│   ├── package.json
│   ├── tailwind.config.js      # Tailwind theme extensions (colors, shadows, glow)
│   └── postcss.config.js
│
├── server/                     # Backend API (Node.js + Express)
│   ├── src/
│   │   ├── config/             # Database (db.js) and Cloudinary (cloudinary.js) configs
│   │   ├── controllers/        # Route controllers handling DB operations
│   │   ├── middleware/         # Auth, admin, upload, and error middlewares
│   │   ├── models/             # Mongoose Schemas (User, Competition, Sponsor, Contact)
│   │   ├── routes/             # Express routes
│   │   ├── services/           # Mock Email and Payment services
│   │   ├── utils/              # JWT, token generators, and database seeder
│   │   ├── app.js              # Express app setup
│   │   └── server.js           # Server port listener entry point
│   ├── uploads/                # Local uploads folder (fallback for image uploads)
│   ├── .env                    # Environment variables (Port, MongoDB URI, JWT secret)
│   └── package.json
│
└── README.md                   # Setup and usage guide
```

---

##  Prerequisites

To run this application locally, ensure you have:
1. **Node.js** (v16.x or higher recommended)
2. **MongoDB** installed and running locally on `mongodb://127.0.0.1:27017`

---

##  Quick Start Setup

### Step 1: Clone or Open the Workspace
Ensure your shell terminal is pointed to the root of the project directory (`Task01/`).

### Step 2: Configure Environment Variables
Inside the `server/` directory, a `.env` file is already created for you with these defaults:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/botleague
JWT_SECRET=botleague_secret_key_123456789_super_secure
JWT_EXPIRE=30d
```
*(If you want to use Cloudinary, you can populate the `CLOUDINARY_` keys. If left empty, uploads will write to the local `/uploads` directory).*

### Step 3: Run the Backend Server
Open a terminal in the root directory and run:
```bash
cd server
npm install
npm run dev
```
The server will connect to MongoDB, seed the database with initial tournament events (e.g. *Haryana Regionals, Gurugram Regionals*), and start listening on **`http://localhost:5000`**.

### Step 4: Run the Frontend Client
Open a second terminal in the root directory and run:
```bash
cd client
npm install --legacy-peer-deps
npm run dev
```
The client web app will start serving on **`http://localhost:5173`**.

---

## Testing Features

Open your browser and navigate to **`http://localhost:5173`**:

1. **Browsing Categories & Disciplines**: Scroll down to view the combat tiers (M4 Minis, Robo War) and hover to see glowing effects.
2. **Registering an Admin Account**:
   - Click **Register** in the header.
   - Enter your details. **Note**: If your email contains the word `"admin"` (e.g. `admin@botleague.in`), you will be automatically granted the **Admin** role for testing purposes!
3. **Registering a Team**:
   - Under **Competitions & Leagues**, click **Register** on any event.
   - Enter a team name and crew list, then submit. The system processes a mock payment of 999 INR and registers your team in the database.
4. **Updating Profiles**:
   - Go to your **Dashboard** -> **Profile Settings** to update your name or change your security passkey.
5. **Ecosystem & Contact Forms**:
   - Submit a form under the "Join the Ecosystem" forms (Sponsor/Judge, Volunteer, Community) or general "Contact" form.
6. **Admin Dashboard Control**:
   - Access `/admin` or click the **Admin** button in the header.
   - View lists of all registered users, ecosystem submissions, support messages, and competition signups.
   - Use the **Competitions** tab to publish new events or delete existing ones in real-time.
