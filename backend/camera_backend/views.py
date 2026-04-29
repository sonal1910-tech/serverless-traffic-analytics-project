from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from .models import Camera
from .serializers import CameraSerializer

class CameraGetView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        cameras = Camera.objects.all()
        serializer = CameraSerializer(cameras, many=True)
        return Response(serializer.data)

class CameraAddView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = CameraSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class CameraDeleteView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):
        try:
            camera = Camera.objects.get(pk=pk)
            camera.delete()
            return Response(status=status.HTTP_204_NO_CONTENT)
        except Camera.DoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)

class CameraUpdateView(APIView):
    permission_classes = [IsAuthenticated]

    def put(self, request, pk):
        try:
            camera = Camera.objects.get(pk=pk)
            serializer = CameraSerializer(camera, data=request.data)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        except Camera.DoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)