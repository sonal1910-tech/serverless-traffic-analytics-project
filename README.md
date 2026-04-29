# Smart City Traffic Analytics

A full-stack web application for monitoring and managing smart city traffic systems.

## Features

- User authentication with JWT
- Dashboard with real-time statistics
- Camera management with live streams
- Drone management with battery and location tracking
- Parking lot management with occupancy tracking
- Analytics charts for traffic and parking data

## Tech Stack

### Frontend
- React.js with Vite
- Tailwind CSS
- Axios for API calls
- React Router for navigation
- Recharts for data visualization
- Lucide React for icons

### Backend
- Django with Django REST Framework
- SQLite database
- JWT Authentication
- CORS headers

## Installation

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

## Usage

1. Start the backend server on port 8000
2. Start the frontend on port 5173
3. Register a new user or login
4. Access the dashboard and manage cameras, drones, and parking lots

## API Endpoints

- POST /api/login/ - User login
- POST /api/register/ - User registration
- GET /api/camera/get/ - Get all cameras
- POST /api/camera/add/ - Add new camera
- DELETE /api/camera/delete/<id>/ - Delete camera
- PUT /api/camera/update/<id>/ - Update camera
- Similar endpoints for drones and parking lots
