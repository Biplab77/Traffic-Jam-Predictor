from events.models import Event
from traffic.models import TrafficRecord
from datetime import date, timedelta

class TrafficPredictionService:
    
    @classmethod
    def build_features(cls, target_date: date, route_id: int) -> dict:
        """Build feature vector for prediction"""
        
        # Get events on this date ±3 days
        nearby_events = Event.objects.filter(
            ad_date__gte=target_date - timedelta(days=1),
            ad_date__lte=target_date + timedelta(days=1),
        )
        
        features = {
            'day_of_week': target_date.weekday(),  # 0=Mon, 5=Sat
            'month': target_date.month,
            'is_saturday': int(target_date.weekday() == 5),
            'is_day_before_festival': 0,
            'is_festival_day': 0,
            'is_day_after_festival': 0,
            'festival_severity': 0,  # 0-3
            'has_marriage_muhurat': 0,
            'num_events': 0,
        }
        
        SEVERITY_MAP = {'low': 1, 'medium': 2, 'high': 3, 'critical': 4}
        
        for event in nearby_events:
            features['num_events'] += 1
            severity_val = SEVERITY_MAP.get(event.severity, 0)
            
            if event.ad_date == target_date:
                features['is_festival_day'] = 1
                features['festival_severity'] = max(
                    features['festival_severity'], severity_val
                )
            elif event.ad_date == target_date + timedelta(days=1):
                features['is_day_before_festival'] = 1
            elif event.ad_date == target_date - timedelta(days=1):
                features['is_day_after_festival'] = 1
        
        return features
    
    @classmethod
    def predict_congestion(cls, target_date: date, route_id: int) -> dict:
        """
        Return predicted congestion level and label.

        For now we rely purely on the rule-based fallback so that the
        backend can run without heavy ML dependencies. This can later be
        extended to load a trained model when available.
        """
        return cls.rule_based_prediction(target_date, route_id)
    
    @classmethod
    def rule_based_prediction(cls, target_date: date, route_id: int) -> dict:
        """Fallback when no ML model exists yet"""
        features = cls.build_features(target_date, route_id)
        
        score = 0.3  # base
        if features['is_saturday']:
            score -= 0.1  # less traffic on Saturday
        if features['is_festival_day']:
            score += 0.2 * features['festival_severity']
        if features['is_day_before_festival']:
            score += 0.15
        if features['has_marriage_muhurat']:
            score += 0.1
            
        return cls.format_prediction(min(score, 1.0), target_date)
    
    @staticmethod
    def format_prediction(congestion: float, target_date: date) -> dict:
        if congestion < 0.3:
            label, color = 'Low', '#22c55e'
        elif congestion < 0.6:
            label, color = 'Moderate', '#f59e0b'
        elif congestion < 0.8:
            label, color = 'High', '#ef4444'
        else:
            label, color = 'Severe', '#7c3aed'
        
        return {
            'date': target_date.isoformat(),
            'congestion_score': round(congestion, 2),
            'label': label,
            'color': color,
        }
    
    @classmethod
    def get_month_prediction(cls, year: int, month: int) -> list:
        """Return predictions for entire month — for calendar view"""
        results = []
        current = date(year, month, 1)
        while current.month == month:
            pred = cls.rule_based_prediction(current, route_id=1)
            pred['day'] = current.day
            results.append(pred)
            current += timedelta(days=1)
        return results