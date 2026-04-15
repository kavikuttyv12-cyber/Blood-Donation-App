from django.urls import path
from . import views
from .views import get_users, create_user, get_donors

urlpatterns = [
    path('users/', get_users, name='get_users'),
    path('users/create/', create_user, name='create_user'),
    path('register/', create_user),
    path('donors/', views.get_donors),
    path('users/<int:id>/', views.update_user),
    path('available-donors/', views.get_available_donors),
]