import json
import os
import sys


def valeur(produits):
    return round(sum(p["prix"] * p["stock"] for p in produits), 2)


if __name__ == "__main__":
    with open(os.environ["CATALOGUE"], encoding="utf-8") as f:
        produits = json.load(f)
    print(f"{os.environ['APP_NAME']} : stock de {valeur(produits)} € (python {sys.version.split()[0]}, venv {os.environ.get('VIRTUAL_ENV', 'aucun')})")
