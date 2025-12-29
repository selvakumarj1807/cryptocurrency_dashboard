import requests
from django.core.cache import cache

BASE_URL = "https://api.coingecko.com/api/v3"

def cached_request(cache_key, url, params, timeout=60):
    cached_data = cache.get(cache_key)
    if cached_data:
        return cached_data

    response = requests.get(url, params=params)
    data = response.json()

    # Cache ONLY valid responses
    if response.status_code == 200 and "status" not in data:
        cache.set(cache_key, data, timeout)

    return data


def get_market_chart(coin_id, days):
    url = f"{BASE_URL}/coins/{coin_id}/market_chart"
    params = {"vs_currency": "usd", "days": days}
    cache_key = f"market_chart_{coin_id}_{days}"

    return cached_request(cache_key, url, params)


def get_top_gainer():
    url = f"{BASE_URL}/coins/markets"
    params = {
        "vs_currency": "usd",
        "order": "price_change_percentage_24h_desc",
        "per_page": 1,
        "page": 1,
    }
    return cached_request("top_gainer", url, params)


def get_top_loser():
    url = f"{BASE_URL}/coins/markets"
    params = {
        "vs_currency": "usd",
        "order": "price_change_percentage_24h_asc",
        "per_page": 1,
        "page": 1,
    }
    return cached_request("top_loser", url, params)
