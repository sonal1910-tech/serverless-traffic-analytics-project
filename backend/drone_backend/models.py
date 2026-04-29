from django.db import models

class Drone(models.Model):
    name = models.CharField(max_length=100)
    battery = models.IntegerField()
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')])
    location = models.CharField(max_length=200)