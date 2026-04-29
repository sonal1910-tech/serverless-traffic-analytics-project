from django.urls import path
from .views import DroneGetView, DroneAddView, DroneDeleteView, DroneUpdateView

urlpatterns = [
    path('drone/get/', DroneGetView.as_view(), name='drone-get'),
    path('drone/add/', DroneAddView.as_view(), name='drone-add'),
    path('drone/delete/<int:pk>/', DroneDeleteView.as_view(), name='drone-delete'),
    path('drone/update/<int:pk>/', DroneUpdateView.as_view(), name='drone-update'),
]