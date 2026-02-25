from rest_framework.generics import ListAPIView
from rest_framework.response import Response
from rest_framework import status
from events.models import Event


class EventListView(ListAPIView):
  """
  Simple events endpoint used by the frontend calendar and events list.
  Supports optional filtering by date, category, severity and search.
  """

  def get(self, request, *args, **kwargs):
      qs = Event.objects.all()

      date_param = request.query_params.get("date")
      if date_param:
          qs = qs.filter(ad_date=date_param)

      category = request.query_params.get("category")
      if category:
          qs = qs.filter(category__category_type=category)

      severity = request.query_params.get("severity")
      if severity:
          qs = qs.filter(severity=severity)

      search = request.query_params.get("search")
      if search:
          qs = qs.filter(name__icontains=search)

      events = [
          {
              "id": e.id,
              "name": e.name,
              "name_nepali": e.name_nepali,
              "category": {
                  "id": e.category.id if e.category_id else None,
                  "name": e.category.name if e.category_id else "",
                  "category_type": e.category.category_type if e.category_id else "",
                  "base_impact_score": e.category.base_impact_score if e.category_id else 0,
                  "color_code": e.category.color_code if e.category_id else "#000000",
              }
              if e.category_id
              else None,
              "ad_date": e.ad_date.isoformat(),
              "bs_year": e.bs_year,
              "bs_month": e.bs_month,
              "bs_day": e.bs_day,
              "description": e.description,
              "severity": e.severity,
              "affected_districts": e.affected_districts,
              "affected_routes": e.affected_routes,
              "peak_start_time": e.peak_start_time.isoformat() if e.peak_start_time else None,
              "peak_end_time": e.peak_end_time.isoformat() if e.peak_end_time else None,
              "is_recurring": e.is_recurring,
          }
          for e in qs
      ]

      return Response(
          {
              "count": len(events),
              "results": events,
          },
          status=status.HTTP_200_OK,
      )

