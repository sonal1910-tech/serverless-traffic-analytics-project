from django.db import models

class TrafficData(models.Model):
    location = models.CharField(max_length=200)
    density = models.IntegerField()
    timestamp = models.DateTimeField(auto_now_add=True)