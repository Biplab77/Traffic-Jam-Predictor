from rest_framework.views import APIView
from rest_framework.response import Response
from .services import NepaliCalendarService
from events.models import Event
from predictions.services import TrafficPredictionService
import nepali_datetime
from datetime import date

class CalendarMonthView(APIView):
    """
    GET /api/calendar/{bs_year}/{bs_month}/
    Returns calendar days + events + traffic predictions
    """
    def get(self, request, bs_year, bs_month):
        days = NepaliCalendarService.get_month_calendar(bs_year, bs_month)
        
        # Attach events to each day
        for day_data in days:
            ad_date = date.fromisoformat(day_data['ad_date'])
            events = Event.objects.filter(ad_date=ad_date).values(
                'name', 'name_nepali', 'category__name', 
                'severity', 'affected_districts'
            )
            prediction = TrafficPredictionService.predict_congestion(
                ad_date, route_id=1
            )
            day_data['events'] = list(events)
            day_data['traffic_prediction'] = prediction
        
        return Response({
            'bs_year': bs_year,
            'bs_month': bs_month,
            'days': days
        })


class TodayTrafficView(APIView):
    """GET /api/traffic/today/"""
    def get(self, request):
        today = date.today()
        bs_today = NepaliCalendarService.ad_to_bs(today)
        prediction = TrafficPredictionService.predict_congestion(today, 1)
        events = Event.objects.filter(ad_date=today).values()
        
        return Response({
            'ad_date': today.isoformat(),
            'bs_date': bs_today,
            'prediction': prediction,
            'events': list(events),
        })