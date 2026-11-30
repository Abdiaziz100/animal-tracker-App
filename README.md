# 🐄 Livestock Tracker - Government Edition

> A production-ready smart livestock tracking system built for farmers, veterinarians, and government agencies.

---

## 📌 What is This?

**Livestock Tracker** is a mobile + backend system that allows farmers to:
- Register and manage their animals digitally
- Track animal GPS locations in real-time
- Get instant alerts when animals leave the farm boundary
- Maintain health records for each animal
- Generate official government compliance reports

No more losing animals. No more paper records. No more guessing.

---

## 🌍 Who is it For?

| User | How it Helps |
|------|-------------|
| 👨‍🌾 **Farmers** | Track all animals, get alerts, manage health records |
| 🏛️ **Government** | Generate compliance reports, monitor livestock population |
| 👨‍⚕️ **Veterinarians** | View and update animal health records remotely |
| 🏘️ **Communities** | Prevent livestock theft, reduce animal loss |

---

## 🚀 How it Works

```
📱 Mobile App (Farmer's Phone)
        ↕️
🌐 Backend API (Render.com)
        ↕️
🗄️ Database (Supabase PostgreSQL)
        ↕️
📡 GPS Device (Ear Tag / Phone Simulator)
```

1. Farmer **registers animals** on the mobile app
2. GPS device on the animal **sends location** every few seconds
3. Backend **checks if animal is inside or outside** the farm boundary (geofence)
4. If animal leaves → farmer gets an **instant push notification** ⚠️
5. Farmer can view **location history**, update **health records**, and generate **reports**

---

## 📱 Mobile App Features

### 🏡 Dashboard
- Total animals count
- Inside/Outside farm status
- Health overview (Healthy, Sick, Quarantine)
- Species breakdown chart

### 📍 GPS Tracking & Map
- Real-time location of every animal
- Distance from farm center
- Location history (last 50 points)

### 🔔 Alerts
- Live geofence breach notifications
- Auto-refreshes every 10 seconds
- One-tap to simulate animal return

### 💉 Health Records
- Add vaccinations, treatments, checkups
- Set next due dates
- Track vet name and description

### 📊 Government Report
- Official compliance document
- Farmer details + farm info
- Full animal register with health & GPS status
- Export/Share ready

### 📍 Geofence Settings
- Set farm center coordinates
- Adjust radius (1km - 50km)
- Visual boundary preview
- Quick location presets (Nairobi, Nakuru, Mombasa...)

### 📡 GPS Scanner / Device Simulator
- Simulate GPS ear tag using your phone
- Auto-send location updates
- Test geofence alerts with 2 phones

### ⚙️ Settings
- Edit farmer profile
- Update farm details
- Manage geofence
- View recent alerts

---

## 🛠️ What it's Built With

### Mobile App
| Technology | Purpose |
|-----------|---------|
| **React Native** | Cross-platform mobile framework |
| **Expo** | Build & development tools |
| **React Navigation** | Screen navigation (tabs + stack) |
| **Axios** | API communication |
| **Expo Notifications** | Push notifications |

### Backend API
| Technology | Purpose |
|-----------|---------|
| **Python Flask** | REST API framework |
| **Flask-JWT-Extended** | Secure authentication tokens |
| **Flask-SQLAlchemy** | Database ORM |
| **PostgreSQL (Supabase)** | Permanent cloud database |
| **Gunicorn** | Production web server |
| **Render.com** | Cloud hosting |

### Hardware (IoT)
| Technology | Purpose |
|-----------|---------|
| **Arduino/ESP32** | GPS ear tag microcontroller |
| **GPS Module** | Animal location tracking |
| **WiFi/GSM** | Data transmission to server |

---

## 🗄️ Database Structure

```
Users
  └── Animals
        ├── Health Records
        ├── Location History
        └── Geofence (per user)
```

### Tables
- **User** — farmer account, farm details, role
- **Animal** — name, species, breed, tag ID, GPS, health status
- **HealthRecord** — vaccinations, treatments, vet info
- **LocationHistory** — GPS trail of every animal
- **Geofence** — farm boundary per farmer

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|---------|-------------|
| POST | `/api/register` | Create farmer account |
| POST | `/api/login` | Login & get token |
| GET/PUT | `/api/profile` | View/update profile |
| GET/POST | `/api/animals` | List/add animals |
| GET/PUT/DELETE | `/api/animals/:id` | Manage single animal |
| POST | `/api/animals/:id/health` | Add health record |
| POST | `/api/update-location` | GPS update from device |
| GET | `/api/animals/:id/history` | Location history |
| GET/PUT | `/api/geofence` | View/update farm boundary |
| GET | `/api/dashboard` | Farm statistics |
| GET | `/api/report` | Government compliance report |
| GET | `/ping` | Server health check |

---

## 📁 Project Structure

```
animal-tracker-App/
├── animal-tracker-rn/
│   ├── backend/              # Flask REST API
│   │   ├── app.py            # Main application
│   │   ├── requirements.txt  # Python dependencies
│   │   ├── Procfile          # Render deployment
│   │   └── render.yaml       # Render configuration
│   │
│   └── mobile/               # React Native App
│       ├── App.js            # Root component + navigation
│       ├── config.js         # API URL configuration
│       ├── screens/          # All app screens
│       │   ├── LoginScreen.js
│       │   ├── RegisterScreen.js
│       │   ├── Dashboard.js
│       │   ├── AddAnimal.js
│       │   ├── AnimalDetail.js
│       │   ├── MapScreen.js
│       │   ├── AlertsScreen.js
│       │   ├── GeofenceScreen.js
│       │   ├── ReportScreen.js
│       │   ├── ScanScreen.js
│       │   ├── DeviceSimulator.js
│       │   └── SettingsScreen.js
│       └── context/
│           ├── AuthContext.js
│           └── NotificationContext.js
│
└── firmware/                 # Arduino GPS device code
    ├── livestock_tracker.ino
    └── simple_wifi_tracker.ino
```

---

## 🚀 Quick Start

### Run Backend Locally
```bash
cd animal-tracker-rn/backend
pip install -r requirements.txt
python app.py
```

### Run Mobile App
```bash
cd animal-tracker-rn/mobile
npm install
npx expo start
```

### Scan QR code with **Expo Go** app on your phone

---

## 🌐 Live Deployment

| Service | URL |
|---------|-----|
| **Backend API** | https://animal-tracker-app-7.onrender.com |
| **Database** | Supabase PostgreSQL (permanent) |
| **Mobile** | APK available for Android |

---

## 📡 Hardware Setup (GPS Ear Tag)

The system supports real IoT GPS devices using Arduino/ESP32:

1. Attach GPS module to ESP32
2. Flash `firmware/livestock_tracker.ino`
3. Configure WiFi credentials and animal ID
4. Device auto-sends GPS coordinates to the backend every 10 seconds

See `firmware/HARDWARE_SETUP.md` for full wiring diagram.

---

## 🔒 Security Features

- JWT token authentication (30-day expiry)
- Password hashing (Werkzeug)
- Per-user data isolation (farmers only see their own animals)
- CORS protection
- Environment variables for secrets

---

## 🤝 Community Impact

- 🐄 **Reduces livestock theft** — instant alerts when animals leave farm
- 💊 **Improves animal health** — digital vaccination & treatment records
- 📋 **Government compliance** — easy report generation for authorities
- 👨‍🌾 **Empowers small farmers** — affordable digital farm management
- 🌍 **Scales across regions** — supports multiple farmers, species, locations

---

## 👨‍💻 Built By

**Abdiaziz Mahat**
- GitHub: [Abdiaziz100](https://github.com/Abdiaziz100)

---

*Built to modernize livestock management in East Africa and beyond* 🌍
