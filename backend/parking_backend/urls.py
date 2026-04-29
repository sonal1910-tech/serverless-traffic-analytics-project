from django.urls import path
from .views import ParkingGetView, ParkingAddView, ParkingDeleteView, ParkingUpdateView

urlpatterns = [
    path('parking/get/', ParkingGetView.as_view(), name='parking-get'),
    path('parking/add/', ParkingAddView.as_view(), name='parking-add'),
    path('parking/delete/<int:pk>/', ParkingDeleteView.as_view(), name='parking-delete'),
    path('parking/update/<int:pk>/', ParkingUpdateView.as_view(), name='parking-update'),
]