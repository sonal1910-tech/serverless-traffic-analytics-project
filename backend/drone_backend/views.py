from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from .models import Drone
from .serializers import DroneSerializer

class DroneGetView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        drones = Drone.objects.all()
        serializer = DroneSerializer(drones, many=True)
        return Response(serializer.data)

class DroneAddView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = DroneSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class DroneDeleteView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):
        try:
            drone = Drone.objects.get(pk=pk)
            drone.delete()
            return Response(status=status.HTTP_204_NO_CONTENT)
        except Drone.DoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)

class DroneUpdateView(APIView):
    permission_classes = [IsAuthenticated]

    def put(self, request, pk):
        try:
            drone = Drone.objects.get(pk=pk)
            serializer = DroneSerializer(drone, data=request.data)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        except Drone.DoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)