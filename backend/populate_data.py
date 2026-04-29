import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'smartcity.settings')
django.setup()

from camera_backend.models import Camera
from drone_backend.models import Drone
from parking_backend.models import ParkingLot

# Preload demo data
cameras = [
    {'name': 'Camera 1', 'location': 'Downtown', 'status': 'active', 'streamUrl': 'https://example.com/stream1'},
    {'name': 'Camera 2', 'location': 'Highway', 'status': 'active', 'streamUrl': 'https://example.com/stream2'},
    {'name': 'Camera 3', 'location': 'Airport', 'status': 'offline', 'streamUrl': ''},
    {'name': 'Camera 4', 'location': 'Mall', 'status': 'active', 'streamUrl': 'https://example.com/stream4'},
    {'name': 'Camera 5', 'location': 'Park', 'status': 'active', 'streamUrl': 'https://example.com/stream5'},
]

drones = [
    {'name': 'Drone A', 'battery': 85, 'status': 'active', 'location': 'Sector 1'},
    {'name': 'Drone B', 'battery': 70, 'status': 'active', 'location': 'Sector 2'},
    {'name': 'Drone C', 'battery': 90, 'status': 'inactive', 'location': 'Sector 3'},
    {'name': 'Drone D', 'battery': 60, 'status': 'active', 'location': 'Sector 4'},
]

parkings = [
    {'name': 'Lot A', 'total_slots': 100, 'occupied_slots': 45, 'location': 'City Center'},
    {'name': 'Lot B', 'total_slots': 80, 'occupied_slots': 30, 'location': 'Suburb'},
    {'name': 'Lot C', 'total_slots': 120, 'occupied_slots': 60, 'location': 'Airport'},
]

for cam in cameras:
    Camera.objects.get_or_create(**cam)

for dr in drones:
    Drone.objects.get_or_create(**dr)

for park in parkings:
    ParkingLot.objects.get_or_create(**park)

print("Demo data populated!")