// Dummy data for Smart City Traffic Analytics

export const dashboardStats = {
  cameras: 12,
  drones: 5,
  parking: 87,
  traffic: 68
};

export const analyticsData = [
  { day: "Mon", traffic: 45, parking: 60 },
  { day: "Tue", traffic: 55, parking: 70 },
  { day: "Wed", traffic: 75, parking: 85 },
  { day: "Thu", traffic: 60, parking: 72 },
  { day: "Fri", traffic: 90, parking: 95 },
  { day: "Sat", traffic: 50, parking: 65 },
  { day: "Sun", traffic: 35, parking: 40 }
];

export const camerasData = [
  {
    id: 1,
    name: "Downtown Camera 1",
    location: "Main Street & 5th Ave",
    status: "active",
    streamUrl: "https://example.com/stream1"
  },
  {
    id: 2,
    name: "Airport Camera A",
    location: "Terminal 2 Entrance",
    status: "active",
    streamUrl: "https://example.com/stream2"
  },
  {
    id: 3,
    name: "Highway Cam 7",
    location: "Interstate 95 North",
    status: "offline",
    streamUrl: ""
  },
  {
    id: 4,
    name: "Mall Security Cam",
    location: "Central Plaza",
    status: "active",
    streamUrl: "https://example.com/stream4"
  },
  {
    id: 5,
    name: "Park Entrance Cam",
    location: "Riverside Park Gate",
    status: "active",
    streamUrl: "https://example.com/stream5"
  }
];

export const dronesData = [
  {
    id: 1,
    name: "Drone Alpha",
    battery: 85,
    status: "Flying",
    location: "Downtown Sector 3"
  },
  {
    id: 2,
    name: "Drone Beta",
    battery: 45,
    status: "Charging",
    location: "Airport Hangar"
  },
  {
    id: 3,
    name: "Drone Gamma",
    battery: 92,
    status: "Flying",
    location: "Highway Patrol Zone"
  },
  {
    id: 4,
    name: "Drone Delta",
    battery: 20,
    status: "Maintenance",
    location: "Central Depot"
  }
];

export const parkingData = [
  {
    id: 1,
    name: "Downtown Parking",
    total_slots: 200,
    occupied_slots: 165,
    location: "Financial District"
  },
  {
    id: 2,
    name: "Airport Long-term",
    total_slots: 500,
    occupied_slots: 387,
    location: "Terminal 3"
  },
  {
    id: 3,
    name: "Mall Underground",
    total_slots: 300,
    occupied_slots: 210,
    location: "Shopping Center"
  }
];