from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Todo
from .serializers import TodoSerializer

class TodoViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Todo.objects.all()
    serializer_class = TodoSerializer

    @action(detail=True, methods=['patch'])
    def update_status(self, request, pk=None):
        todo = self.get_object()
        status = request.data.get('status')
        if status in ['pending', 'completed', 'rejected']:
            todo.status = status
            todo.save()
            serializer = self.get_serializer(todo)
            return Response(serializer.data)
        return Response({'error': 'Invalid status'}, status=400)
