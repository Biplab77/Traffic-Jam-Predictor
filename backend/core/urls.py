"""
URL configuration for core project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include

from calendar_engine.views import CalendarMonthView, TodayTrafficView
from events.views import EventListView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/calendar/<int:bs_year>/<int:bs_month>/', 
         CalendarMonthView.as_view()),
    path('api/traffic/today/', TodayTrafficView.as_view()),
    path('api/events/', EventListView.as_view()),
    path('api/auth/', include('users.urls')),
]
