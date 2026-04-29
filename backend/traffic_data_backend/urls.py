from django.urls import path
from .views import TrafficDataGetView, TrafficDataAddView

urlpatterns = [
    path('traffic/get/', TrafficDataGetView.as_view(), name='traffic-get'),
    path('traffic/add/', TrafficDataAddView.as_view(), name='traffic-add'),
]