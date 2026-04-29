from django.db import models

class ParkingLot(models.Model):
    name = models.CharField(max_length=100)
    total_slots = models.IntegerField()
    occupied_slots = models.IntegerField()
    location = models.CharField(max_length=200)