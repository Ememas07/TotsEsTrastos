import json
import math
from pathlib import Path

OUT_DIR = Path(r"C:\Users\Marc Mas\.gemini\antigravity\scratch\mallorca-demographics")
INE_STEPS_PATH = Path(r"C:\Users\Marc Mas\.gemini\antigravity\brain\852f8f11-f3a5-4efc-93d7-72b6b255a74f\.system_generated\steps\110\output.txt")
GEO_PATH = OUT_DIR / "mallorca.geojson"

# Official Mallorca Comarcas (6 zones, 53 municipalities)
COMARCA_MAP = {
    "Palma": "Palma",
    # Serra de Tramuntana (13)
    "Andratx": "Serra de Tramuntana",
    "Banyalbufar": "Serra de Tramuntana",
    "Bunyola": "Serra de Tramuntana",
    "Calvià": "Serra de Tramuntana",
    "Deià": "Serra de Tramuntana",
    "Escorca": "Serra de Tramuntana",
    "Esporles": "Serra de Tramuntana",
    "Estellencs": "Serra de Tramuntana",
    "Fornalutx": "Serra de Tramuntana",
    "Pollença": "Serra de Tramuntana",
    "Puigpunyent": "Serra de Tramuntana",
    "Sóller": "Serra de Tramuntana",
    "Valldemossa": "Serra de Tramuntana",
    # Raiguer (13)
    "Alaró": "Raiguer",
    "Alcúdia": "Raiguer",
    "Binissalem": "Raiguer",
    "Búger": "Raiguer",
    "Campanet": "Raiguer",
    "Consell": "Raiguer",
    "Inca": "Raiguer",
    "Lloseta": "Raiguer",
    "Mancor de la Vall": "Raiguer",
    "Marratxí": "Raiguer",
    "Pobla, Sa": "Raiguer",
    "Santa María del Camí": "Raiguer",
    "Selva": "Raiguer",
    # Pla de Mallorca (16)
    "Algaida": "Pla de Mallorca",
    "Ariany": "Pla de Mallorca",
    "Costitx": "Pla de Mallorca",
    "Lloret de Vistalegre": "Pla de Mallorca",
    "Llubí": "Pla de Mallorca",
    "Maria de la Salut": "Pla de Mallorca",
    "Montuïri": "Pla de Mallorca",
    "Muro": "Pla de Mallorca",
    "Petra": "Pla de Mallorca",
    "Porreres": "Pla de Mallorca",
    "Sant Joan": "Pla de Mallorca",
    "Santa Eugènia": "Pla de Mallorca",
    "Santa Margalida": "Pla de Mallorca",
    "Sencelles": "Pla de Mallorca",
    "Sineu": "Pla de Mallorca",
    "Vilafranca de Bonany": "Pla de Mallorca",
    # Migjorn (5)
    "Campos": "Migjorn",
    "Felanitx": "Migjorn",
    "Llucmajor": "Migjorn",
    "Santanyí": "Migjorn",
    "Salines, Ses": "Migjorn",
    # Llevant (5)
    "Artà": "Llevant",
    "Capdepera": "Llevant",
    "Manacor": "Llevant",
    "Sant Llorenç des Cardassar": "Llevant",
    "Son Servera": "Llevant",
}

GEO_TO_INE = {
    "Deyá": "Deià",
    "Sa Pobla": "Pobla, Sa",
    "Ses Salines": "Salines, Ses",
    "Vilafranc de Bonany": "Vilafranca de Bonany",
}

DISPLAY_NAME = {
    "Pobla, Sa": "Sa Pobla",
    "Salines, Ses": "Ses Salines",
}

AGE_BANDS = [
    ("De 0 a 4 años", "0–4", 2.0),
    ("De 5 a 9 años", "5–9", 7.0),
    ("De 10 a 14 años", "10–14", 12.0),
    ("De 15 a 19 años", "15–19", 17.0),
    ("De 20 a 24 años", "20–24", 22.0),
    ("De 25 a 29 años", "25–29", 27.0),
    ("De 30 a 34 años", "30–34", 32.0),
    ("De 35 a 39 años", "35–39", 37.0),
    ("De 40 a 44 años", "40–44", 42.0),
    ("De 45 a 49 años", "45–49", 47.0),
    ("De 50 a 54 años", "50–54", 52.0),
    ("De 55 a 59 años", "55–59", 57.0),
    ("De 60 a 64 años", "60–64", 62.0),
    ("De 65 a 69 años", "65–69", 67.0),
    ("De 70 a 74 años", "70–74", 72.0),
    ("De 75 a 79 años", "75–79", 77.0),
    ("De 80 a 84 años", "80–84", 82.0),
    ("De 85 a 89 años", "85–89", 87.0),
    ("De 90 a 94 años", "90–94", 92.0),
    ("De 95 a 99 años", "95–99", 97.0),
    ("100 y más años", "100+", 101.5),
]

ECP_AGE_BANDS = [
    ("De 0 a 4 años", "0–4"),
    ("De 5 a 9 años", "5–9"),
    ("De 10 a 14 años", "10–14"),
    ("De 15 a 19 años", "15–19"),
    ("De 20 a 24 años", "20–24"),
    ("De 25 a 29 años", "25–29"),
    ("De 30 a 34 años", "30–34"),
    ("De 35 a 39 años", "35–39"),
    ("De 40 a 44 años", "40–44"),
    ("De 45 a 49 años", "45–49"),
    ("De 50 a 54 años", "50–54"),
    ("De 55 a 59 años", "55–59"),
    ("De 60 a 64 años", "60–64"),
    ("De 65 a 69 años", "65–69"),
    ("De 70 a 74 años", "70–74"),
    ("De 75 a 79 años", "75–79"),
    ("De 80 a 84 años", "80–84"),
    ("85 y más años", "85+"),
]


def ring_area_km2(ring):
    """Approximate geodesic polygon area on WGS84 sphere (Chamberlain & Duquette)."""
    R = 6371.0088
    if len(ring) < 3:
        return 0.0
    total = 0.0
    n = len(ring)
    for i in range(n):
        lon1, lat1 = ring[i][0], ring[i][1]
        lon2, lat2 = ring[(i + 1) % n][0], ring[(i + 1) % n][1]
        total += math.radians(lon2 - lon1) * (2 + math.sin(math.radians(lat1)) + math.sin(math.radians(lat2)))
    return abs(total * R * R / 2.0)


def geom_area_km2(geom):
    gtype = geom["type"]
    coords = geom["coordinates"]
    area = 0.0
    if gtype == "Polygon":
        if coords:
            area += ring_area_km2(coords[0])
            for hole in coords[1:]:
                area -= ring_area_km2(hole)
    elif gtype == "MultiPolygon":
        for poly in coords:
            if poly:
                area += ring_area_km2(poly[0])
                for hole in poly[1:]:
                    area -= ring_area_km2(hole)
    return round(area, 2)


def main():
    ine_raw = json.loads(INE_STEPS_PATH.read_text(encoding="utf-8"))
    geo = json.loads(GEO_PATH.read_text(encoding="utf-8"))

    # 1. Parse DPOP (table 2860)
    dpop = {}
    for item in ine_raw["results"][0]["results"]:
        parts = [p.strip() for p in item["Nombre"].split(".")]
        town = parts[0]
        sex = parts[1]
        val = int(round(item["Data"][0]["Valor"]))
        dpop.setdefault(town, {})[sex] = val

    # 2. Parse CENSOP (table 68535, results 1..5)
    censop = {}
    for idx in range(1, 6):
        for item in ine_raw["results"][idx]["results"]:
            parts = [p.strip() for p in item["Nombre"].split(".")]
            town = parts[0]
            age = parts[3] if parts[3] == "Todas las edades" else parts[2]
            val = int(round(item["Data"][0]["Valor"]))
            censop.setdefault(town, {})[age] = val

    # 3. Parse ECP Mallorca (table 69797, result 6)
    ecp_mallorca = {}
    for item in ine_raw["results"][6]["results"]:
        parts = [p.strip() for p in item["Nombre"].split(".")]
        age = parts[0]
        sex = parts[2]
        val = int(round(item["Data"][0]["Valor"]))
        ecp_mallorca.setdefault(age, {})[sex] = val

    # 4. Build GeoJSON normalized & calculate areas
    towns = {}
    for feat in geo["features"]:
        raw_name = feat["properties"]["neighbourhood"]
        ine_name = GEO_TO_INE.get(raw_name, raw_name)
        display = DISPLAY_NAME.get(ine_name, ine_name)
        zone = COMARCA_MAP[ine_name]
        area_km2 = geom_area_km2(feat["geometry"])

        feat["properties"]["ine_name"] = ine_name
        feat["properties"]["display_name"] = display
        feat["properties"]["zone"] = zone
        feat["properties"]["area_km2"] = area_km2

        c = censop[ine_name]
        dp = dpop[ine_name]
        pop2026 = c["Todas las edades"]
        age_counts = [c[label] for label, _, _ in AGE_BANDS]
        assert sum(age_counts) == pop2026, f"Mismatch in {ine_name}"

        mean_age = sum(cnt * mid for cnt, (_, _, mid) in zip(age_counts, AGE_BANDS)) / pop2026
        youth = sum(age_counts[0:3])      # 0-14
        youth_19 = sum(age_counts[0:4])   # 0-19
        young_adult = sum(age_counts[3:6]) # 15-29
        working = sum(age_counts[3:13])   # 15-64
        adult_20_plus = sum(age_counts[4:]) # 20+
        senior = sum(age_counts[13:])     # 65+

        towns[ine_name] = {
            "id": ine_name,
            "name": display,
            "zone": zone,
            "area_km2": area_km2,
            "pop_2026": pop2026,
            "pop_2025": dp["Total"],
            "men_2025": dp["Hombres"],
            "women_2025": dp["Mujeres"],
            "density_km2": round(pop2026 / area_km2, 2) if area_km2 > 0 else 0.0,
            "mean_age": round(mean_age, 2),
            "ages": age_counts,
            "groups": {
                "0_14": youth,
                "0_19": youth_19,
                "15_29": young_adult,
                "15_64": working,
                "20_plus": adult_20_plus,
                "65_plus": senior,
            },
        }

    assert len(towns) == 53, f"Expected 53 towns, got {len(towns)}"
    mallorca_total_2026 = sum(t["pop_2026"] for t in towns.values())
    mallorca_total_2025 = sum(t["pop_2025"] for t in towns.values())
    mallorca_men_2025 = sum(t["men_2025"] for t in towns.values())
    mallorca_women_2025 = sum(t["women_2025"] for t in towns.values())
    mallorca_area_km2 = round(sum(t["area_km2"] for t in towns.values()), 2)
    mallorca_ages_2026 = [sum(t["ages"][i] for t in towns.values()) for i in range(len(AGE_BANDS))]
    mallorca_mean_age = round(
        sum(cnt * mid for cnt, (_, _, mid) in zip(mallorca_ages_2026, AGE_BANDS)) / mallorca_total_2026,
        2,
    )

    # Compute zone aggregates
    zones = {}
    for zname in ["Palma", "Serra de Tramuntana", "Raiguer", "Pla de Mallorca", "Migjorn", "Llevant"]:
        ztowns = [t for t in towns.values() if t["zone"] == zname]
        zpop26 = sum(t["pop_2026"] for t in ztowns)
        zpop25 = sum(t["pop_2025"] for t in ztowns)
        zmen25 = sum(t["men_2025"] for t in ztowns)
        zwomen25 = sum(t["women_2025"] for t in ztowns)
        zarea = round(sum(t["area_km2"] for t in ztowns), 2)
        zages = [sum(t["ages"][i] for t in ztowns) for i in range(len(AGE_BANDS))]
        zmean = round(sum(cnt * mid for cnt, (_, _, mid) in zip(zages, AGE_BANDS)) / zpop26, 2)
        zones[zname] = {
            "name": zname,
            "town_count": len(ztowns),
            "towns": sorted([t["id"] for t in ztowns], key=lambda k: -towns[k]["pop_2026"]),
            "area_km2": zarea,
            "pop_2026": zpop26,
            "pop_2025": zpop25,
            "men_2025": zmen25,
            "women_2025": zwomen25,
            "global_pct": round(zpop26 / mallorca_total_2026 * 100.0, 2),
            "density_km2": round(zpop26 / zarea, 2),
            "mean_age": zmean,
            "ages": zages,
            "ages_global_pct": [round(zages[i] / mallorca_ages_2026[i] * 100.0, 2) for i in range(len(AGE_BANDS))],
            "ages_local_pct": [round(zages[i] / zpop26 * 100.0, 2) for i in range(len(AGE_BANDS))],
            "ages_density_km2": [round(zages[i] / zarea, 3) for i in range(len(AGE_BANDS))],
        }

    # Add percentages to each town
    for t in towns.values():
        zpop = zones[t["zone"]]["pop_2026"]
        t["global_pct"] = round(t["pop_2026"] / mallorca_total_2026 * 100.0, 3)
        t["zone_pct"] = round(t["pop_2026"] / zpop * 100.0, 2)
        t["ages_global_pct"] = [round(t["ages"][i] / mallorca_ages_2026[i] * 100.0, 3) for i in range(len(AGE_BANDS))]
        t["ages_local_pct"] = [round(t["ages"][i] / t["pop_2026"] * 100.0, 2) for i in range(len(AGE_BANDS))]
        t["ages_density_km2"] = [round(t["ages"][i] / t["area_km2"], 3) for i in range(len(AGE_BANDS))]

    ecp_series = [
        {
            "label": short,
            "total": ecp_mallorca[ine_lbl]["Total"],
            "men": ecp_mallorca[ine_lbl]["Hombres"],
            "women": ecp_mallorca[ine_lbl]["Mujeres"],
            "pct": round(ecp_mallorca[ine_lbl]["Total"] / ecp_mallorca["Todas las edades"]["Total"] * 100.0, 2),
        }
        for ine_lbl, short in ECP_AGE_BANDS
    ]

    payload = {
        "meta": {
            "island": "Mallorca",
            "town_count": 53,
            "zone_count": 6,
            "age_labels": [short for _, short, _ in AGE_BANDS],
            "age_full_labels": [full for full, _, _ in AGE_BANDS],
            "sources": [
                {
                    "id": "68535",
                    "op_id": "463",
                    "op_name": "Censo de Población",
                    "table_name": "Población por sexo, edad (grupos quinquenales) y nacionalidad (española/extranjera)",
                    "period": "2026-01-01 (Definitivo)",
                    "url": "https://www.ine.es/jaxiT3/Tabla.htm?t=68535",
                    "filters": "53 Mallorca municipalities (19:*), Sex Total (18:451), Nationality Total (141:16420), 22 age brackets",
                },
                {
                    "id": "2860",
                    "op_id": "22",
                    "op_name": "Cifras Oficiales de Población de los Municipios Españoles: Revisión del Padrón Municipal",
                    "table_name": "Balears, Illes: Población por municipios y sexo",
                    "period": "2025-01-01 (Definitivo)",
                    "url": "https://www.ine.es/jaxiT3/Tabla.htm?t=2860",
                    "filters": "53 Mallorca municipalities (19:*), Total/Men/Women (18:451, 18:452, 18:453)",
                },
                {
                    "id": "69797",
                    "op_id": "450",
                    "op_name": "Estadística Continua de Población",
                    "table_name": "Población residente en islas por fecha, sexo y grupo de edad",
                    "period": "2026-10-01 (Provisional)",
                    "url": "https://www.ine.es/jaxiT3/Tabla.htm?t=69797",
                    "filters": "Mallorca (20:8611), Total/Men/Women (18:451, 18:452, 18:453), 19 age brackets",
                },
            ],
            "unavailable_in_ine_api": [
                {
                    "topic": "First Names (Nombres)",
                    "op_id": "16",
                    "op_code": "TNOM",
                    "op_name": "Distribución de Nombres",
                    "status": "No tables published in INE JSON API (listed as 'Coming soon'; ine_select_multiple_tables returned no tables).",
                },
                {
                    "topic": "Surnames (Apellidos)",
                    "op_id": "49",
                    "op_code": "APEL",
                    "op_name": "Distribución de Apellidos",
                    "status": "No tables published in INE JSON API (listed as 'Coming soon'; ine_select_multiple_tables returned no tables).",
                },
                {
                    "topic": "Electoral Choice by Age",
                    "op_id": "489 / 490",
                    "op_code": "ELEC / OCE",
                    "op_name": "Procesos electorales / Cifras del censo electoral",
                    "status": "ELEC (489) has no tables in INE JSON API; OCE (490, table 80107) covers voter census totals/opt-outs only (no party vote or age breakdown) and returned empty Data for latest period (nult=1).",
                },
            ],
        },
        "global": {
            "pop_2026": mallorca_total_2026,
            "pop_2025": mallorca_total_2025,
            "men_2025": mallorca_men_2025,
            "women_2025": mallorca_women_2025,
            "ecp_2026_10": ecp_mallorca["Todas las edades"]["Total"],
            "ecp_men_2026_10": ecp_mallorca["Todas las edades"]["Hombres"],
            "ecp_women_2026_10": ecp_mallorca["Todas las edades"]["Mujeres"],
            "area_km2": mallorca_area_km2,
            "density_km2": round(mallorca_total_2026 / mallorca_area_km2, 2),
            "mean_age": mallorca_mean_age,
            "ages": mallorca_ages_2026,
            "ages_pct": [round(mallorca_ages_2026[i] / mallorca_total_2026 * 100.0, 2) for i in range(len(AGE_BANDS))],
            "ages_density_km2": [round(mallorca_ages_2026[i] / mallorca_area_km2, 3) for i in range(len(AGE_BANDS))],
            "ecp_ages": ecp_series,
        },
        "zones": zones,
        "towns": towns,
        "geojson": geo,
    }

    (OUT_DIR / "mallorca_data.json").write_text(json.dumps(payload, ensure_ascii=False), encoding="utf-8")
    print(f"Built mallorca_data.json: {mallorca_total_2026:,} pop (2026), {mallorca_area_km2} km2, {len(towns)} towns, {len(zones)} zones.")
    for zn, zd in zones.items():
        print(f"  Zone {zn:22s}: {zd['pop_2026']:7,d} ({zd['global_pct']:5.2f}%) | {zd['area_km2']:7.2f} km2 | {zd['density_km2']:7.2f} hab/km2 | mean age {zd['mean_age']}")


if __name__ == "__main__":
    main()
