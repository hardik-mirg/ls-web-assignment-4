from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    DepartmentViewSet,
    DoctorViewSet,
    AppointmentViewSet,
    RegisterView,
    CustomObtainAuthToken,
    UserDetailView
)

router = DefaultRouter()
router.register(r'departments', DepartmentViewSet, basename='department')
router.register(r'doctors', DoctorViewSet, basename='doctor')
router.register(r'appointments', AppointmentViewSet, basename='appointment')

urlpatterns = [
    path('auth/register/', RegisterView.as_view(), name='auth_register'),
    path('auth/login/', CustomObtainAuthToken.as_view(), name='auth_login'),
    path('auth/user/', UserDetailView.as_view(), name='auth_user'),
    
    path('', include(router.urls)),
]
