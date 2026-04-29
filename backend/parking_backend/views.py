from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from .models import ParkingLot
from .serializers import ParkingLotSerializer

class ParkingGetView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        parkings = ParkingLot.objects.all()
        serializer = ParkingLotSerializer(parkings, many=True)
        return Response(serializer.data)

class ParkingAddView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = ParkingLotSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class ParkingDeleteView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):
        try:
            parking = ParkingLot.objects.get(pk=pk)
            parking.delete()
            return Response(status=status.HTTP_204_NO_CONTENT)
        except ParkingLot.DoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)

class ParkingUpdateView(APIView):
    permission_classes = [IsAuthenticated]

    def put(self, request, pk):
        try:
            parking = ParkingLot.objects.get(pk=pk)
            serializer = ParkingLotSerializer(parking, data=request.data)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        except ParkingLot.DoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)