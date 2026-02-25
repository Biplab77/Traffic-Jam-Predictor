from django.db import models

class EventCategory(models.Model):
    CATEGORY_TYPES = [
        ('festival', 'Festival'),
        ('marriage', 'Marriage/Muhurat'),
        ('public_holiday', 'Public Holiday'),
        ('government', 'Government Event'),
        ('sports', 'Sports'),
        ('political', 'Political Rally'),
        ('religious', 'Religious Gathering'),
    ]
    name = models.CharField(max_length=100)
    category_type = models.CharField(max_length=30, choices=CATEGORY_TYPES)
    
    # Traffic impact weight (1-10)
    base_impact_score = models.FloatField(default=5.0)
    color_code = models.CharField(max_length=7, default='#FF5733')

class Event(models.Model):
    SEVERITY = [
        ('low', 'Low Impact'),
        ('medium', 'Medium Impact'),
        ('high', 'High Impact'),
        ('critical', 'Critical - City-wide'),
    ]
    
    name = models.CharField(max_length=200)
    name_nepali = models.CharField(max_length=200, blank=True)
    category = models.ForeignKey(EventCategory, on_delete=models.CASCADE)
    
    # Date in both calendars
    ad_date = models.DateField()
    bs_year = models.IntegerField()
    bs_month = models.IntegerField()
    bs_day = models.IntegerField()
    
    description = models.TextField(blank=True)
    severity = models.CharField(max_length=20, choices=SEVERITY)
    
    # Geographic impact
    affected_districts = models.JSONField(default=list)  
    # e.g. ["Kathmandu", "Lalitpur", "Bhaktapur"]
    affected_routes = models.JSONField(default=list)
    
    # Time details
    peak_start_time = models.TimeField(null=True)
    peak_end_time = models.TimeField(null=True)
    
    # Is this a recurring annual event?
    is_recurring = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['ad_date']

class MarriageMuhurat(models.Model):
    """Auspicious marriage dates in BS calendar"""
    bs_year = models.IntegerField()
    bs_month = models.IntegerField()
    bs_day = models.IntegerField()
    ad_date = models.DateField()
    
    # Marriage season intensity
    expected_ceremonies = models.IntegerField(default=0)
    traffic_impact = models.FloatField(default=5.0)
    
    notes = models.TextField(blank=True)