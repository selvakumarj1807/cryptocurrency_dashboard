from django.http import JsonResponse
from .services.coingecko import (
    get_market_chart,
    get_top_gainer,
    get_top_loser
)

def market_chart(request, coin_id):
    days = request.GET.get("days", 7)
    data = get_market_chart(coin_id, days)

    if "status" in data and data["status"].get("error_code") == 429:
        return JsonResponse(
            {"error": "Rate limit exceeded. Please try again later."},
            status=429
        )

    return JsonResponse(data, safe=False)

def top_gainer(request):
    data = get_top_gainer()
    return JsonResponse(data, safe=False)

def top_loser(request):
    data = get_top_loser()
    return JsonResponse(data, safe=False)
