from django.db import models

class NepaliMonth(models.Model):
    MONTHS = [
        (1, 'Baishakh'), (2, 'Jestha'), (3, 'Ashadh'),
        (4, 'Shrawan'), (5, 'Bhadra'), (6, 'Ashwin'),
        (7, 'Kartik'), (8, 'Mangsir'), (9, 'Poush'),
        (10, 'Magh'), (11, 'Falgun'), (12, 'Chaitra'),
    ]
    year = models.IntegerField()
    month = models.IntegerField(choices=MONTHS)
    days_in_month = models.IntegerField()

    class Meta:
        unique_together = ['year', 'month']