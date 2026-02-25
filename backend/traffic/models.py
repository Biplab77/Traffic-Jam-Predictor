from django.db import models


class TrafficRoute(models.Model):
    name = models.CharField(max_length=200)
    # e.g. "Koteshwor-Tinkune", "Kalanki-Balaju"
    district = models.CharField(max_length=100)
    
    start_lat = models.FloatField()
    start_lng = models.FloatField()
    end_lat = models.FloatField()
    end_lng = models.FloatField()
    
    normal_travel_time_mins = models.IntegerField()


class TrafficRecord(models.Model):
    """Historical traffic data"""
    route = models.ForeignKey(TrafficRoute, on_delete=models.CASCADE)
    recorded_at = models.DateTimeField()
    congestion_level = models.FloatField()  # 0.0 - 1.0
    travel_time_mins = models.IntegerField()
    notes = models.TextField(blank=True)