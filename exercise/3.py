import requests
from rich.console import Console
from rich.table import Table

def fetch_swapi_data():
    url = "https://swapi.info/api/planets"
    try:
        response = requests.get(url)
        response.raise_for_status()
        data = response.json()
        return data
    except requests.exceptions.RequestException as e:
        print(f"Error fetching data: {e}")
        return None

planets = fetch_swapi_data()

