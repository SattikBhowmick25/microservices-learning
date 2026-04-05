from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
try:
    from todos.views import TodoViewSet
except ImportError:
    from todos.views import TodoViewSet as TodoViewSet

router = DefaultRouter()
router.register(r'todos', TodoViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]

handler404 = 'django.views.defaults.page_not_found'
handler500 = 'django.views.defaults.server_error'
handler403 = 'django.views.defaults.permission_denied'
handler400 = 'django.views.defaults.bad_request'
