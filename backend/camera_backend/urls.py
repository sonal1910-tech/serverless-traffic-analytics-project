from django.urls import path
from .views import CameraGetView, CameraAddView, CameraDeleteView, CameraUpdateView

urlpatterns = [
    path('camera/get/', CameraGetView.as_view(), name='camera-get'),
    path('camera/add/', CameraAddView.as_view(), name='camera-add'),
    path('camera/delete/<int:pk>/', CameraDeleteView.as_view(), name='camera-delete'),
    path('camera/update/<int:pk>/', CameraUpdateView.as_view(), name='camera-update'),
]