import nepali_datetime
from datetime import date, timedelta

class NepaliCalendarService:
    
    @staticmethod
    def ad_to_bs(ad_date: date) -> dict:
        """Convert AD date to BS"""
        nd = nepali_datetime.date.from_datetime_date(ad_date)
        return {
            'year': nd.year,
            'month': nd.month,
            'day': nd.day,
            'month_name': nd.strftime('%B'),
            'weekday': ad_date.strftime('%A'),
        }
    
    @staticmethod
    def bs_to_ad(year: int, month: int, day: int) -> date:
        """Convert BS to AD"""
        nd = nepali_datetime.date(year, month, day)
        return nd.to_datetime_date()
    
    @staticmethod
    def get_month_calendar(bs_year: int, bs_month: int) -> list:
        """Return all days in a BS month with AD equivalents"""
        days = []
        # nepali_datetime handles days-in-month automatically
        day = 1
        while True:
            try:
                nd = nepali_datetime.date(bs_year, bs_month, day)
                ad = nd.to_datetime_date()
                days.append({
                    'bs_day': day,
                    'bs_month': bs_month,
                    'bs_year': bs_year,
                    'ad_date': ad.isoformat(),
                    'weekday': ad.strftime('%A'),
                    'is_holiday': ad.weekday() == 5,  # Saturday
                })
                day += 1
            except Exception:
                break
        return days