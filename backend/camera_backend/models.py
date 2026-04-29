from django.db import models

class Camera(models.Model):
    name = models.CharField(max_length=100)
    location = models.CharField(max_length=200)
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('offline', 'Offline')])
    streamUrl = models.URLField(blank=True, null=True)