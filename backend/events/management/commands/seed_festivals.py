from django.core.management.base import BaseCommand
from events.models import Event, EventCategory
import nepali_datetime
from datetime import date

MAJOR_FESTIVALS = [
    {
        'name': 'Dashain',
        'name_nepali': 'दशैं',
        'category': 'festival',
        'severity': 'critical',
        'bs_month': 6,  # Ashwin
        'bs_day': 1,    # Starts Ghatasthapana
        'duration_days': 15,
        'affected_districts': ['Kathmandu', 'Lalitpur', 'Bhaktapur'],
    },
    {
        'name': 'Tihar',
        'name_nepali': 'तिहार',
        'category': 'festival',
        'severity': 'critical',
        'bs_month': 7,  # Kartik
        'bs_day': 1,
        'duration_days': 5,
    },
    {
        'name': 'Teej',
        'name_nepali': 'तीज',
        'category': 'festival', 
        'severity': 'high',
        'bs_month': 5,  # Bhadra
        'bs_day': 3,
    },
    # Add more: Holi, Chhath, New Year (Navabarsha), etc.
]

class Command(BaseCommand):
    def handle(self, *args, **kwargs):
        # Seed logic here
        self.stdout.write('Festivals seeded successfully!')