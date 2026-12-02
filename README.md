Atlas
===

App for learning geography
  - Pinpoint a country's capital on a blank map
  - Pinpoint a country on a blank map
  - Provide the name of a country given its outline on a blank map
  - Provide the name of a country given its outline on a map with country and region outlines
  - Provide the name of a capital given its location on a blank map
  - Provide the name of a capital given its location on a map with country and region outlines
  - Provide the name of a capital given its location and country name and outline on a map

Mode:
  - Radio Button: Pinpoint / Name
  - Radio Button: Country / Capital / Region
  - Filter to Region
    - Country:
        Central America,
        South America,
        North America,
        Europe,
        Africa,
        Middle East,
        Asia,
        World,
        Island Nations
    - Capitals: same
    - Region:
        US
        Canada
        China
        Japan
        Mexico

Each mode is broken out into regions:
  - US
  - Canada
  - Japan
  - China
  - Africa
  - Middle East
  - South America
  - Europe
  - Central America
  - World

 Collect stamps in your passport for each region you complete

Media generation pipeline
---

Images taken from [NASA Blue Marble project](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography/).
Using the 2km resolution base land with topography.

```
nix shell nixpkgs#gdal nixpkgs#python3

gdal_translate -of VRT -a_srs EPSG:4326 -a_ullr -180 90 180 -90 \
  world.topo.200407.3x21600x10800.jpg bluemarble.tif

gdal2tiles.py --profile=geodetic -z 0-6 \
  --tiledriver=WEBP --webp-quality=100 \
  --resampling=lanczos --processes=$(nproc) --webviewer=none \
  bluemarble.tif tiles/
```

Datasets
---

The following datasets from Natural Earth ([website](https://www.naturalearthdata.com/), [github](https://github.com/nvkelso/natural-earth-vector)) are used:
  - `ne_50m_admin_0_map_units.geojson` for countries
  - `ne_50m_admin_1_states_provinces.geojson` for states and provinces
  - `ne_10m_populated_places_simple.geojson` for country capitals and state/province capitals

The dataset for countries was simplified using jq:
```sh
jq -c '
  .features |= map(
    .properties |= with_entries(
      select(.key | IN(
        "ADM0_A3","NAME_EN","SOVEREIGNT","CONTINENT","SUBREGION"
      ))
    )
  )
' ./raw/ne_50m_admin_0_map_units.geojson > countries.slim.geojson

jq -r '.features[].properties.NAME_EN' countries.slim.geojson | sort | uniq | wc -l
# Correct: 265
```

The dataset for states and provinces was similarly simplified:
```sh
jq -c '
  .features |= map(
    .properties |= with_entries(
      select(.key | IN(
        "woe_id","name_en","admin","woe_label","latitude","longitude"
      ))
    )
  )
' ./raw/ne_50m_admin_1_states_provinces.geojson > states.slim.geojson

jq -r '.features[].properties.name_en' states.slim.geojson | sort | uniq | wc -l
# Correct: 294
```

Country capitals were split into their own datasource:
```sh
jq -c '
  {type, features: [
    .features[]
    | select(.properties.featurecla | startswith("Admin-0 capital"))
    | {type, geometry, properties: (.properties | with_entries(select(.key | IN(
      "name","sov0name","adm0name","adm1name","latitude","longitude"
    ))))}
  ]}
' ./raw/ne_10m_populated_places_simple.geojson > countries.capitals.slim.geojson

❯ jq -r '.features[] | [.properties.name,.properties.adm0name] | @tsv' countries.capitals.slim.geojson | wc -l
# Correct: 215
```

State capitals were split into their own datasource:
```sh
jq -c '
  {type, features: [
    .features[]
    | select(.properties.featurecla | startswith("Admin-1 capital"))
    | select(.properties.adm0_a3 | IN("AUS","BRA","CAN","CHN","IDN","IND","RUS","USA","ZAF"))
    | {type, geometry, properties: (.properties | with_entries(select(.key | IN(
      "name","sov0name","adm0name","adm1name","latitude","longitude"
    ))))}
  ]}
' ./raw/ne_10m_populated_places_simple.geojson > states.capitals.slim.geojson

jq -r '.features[] | [.properties.name,.properties.adm1name,.properties.adm0name] | @tsv' states.capitals.slim.geojson | wc -l
# Correct: 289
```

Additionally, the following countries have a continent named "Seven seas (open ocean)", which has been edited:
  - "South Georgia and the South Sandwich Islands" to "South America"
  - "British Indian Ocean Territory" to "Asia"
  - "Saint Helena" to "Africa"
  - "Seychelles" to "Africa"
  - "Azores" to "Europe"
  - "Mauritius" to "Africa"
  - "Maldives" to "Asia"
  - "Réunion" to "Africa"
  - "French Southern and Antarctic Lands" to "Africa"
  - "Heard Island and McDonald Islands" to "Oceania"


Current Tasks
---
 - Consider subclassing QuizControllers for each configuration?
 - Show pinpoint country solution
 - Show pinpoint capital solution
 - Consider moving guess into game state
 - Consider moving quiz status into game state
 - Consider keeping state changes between prompt & solution, how to persist dealer
 - Quiz should know about the dealer, the config should not even though config determines the dealer
 - User input on prompt, prompt controller
 - Text input
 - Fuzzy match
 - Dynamic highlighting
 - Show name country solution
 - Show name capital solution
 - Summary page
 - Share link?
 - Domain
 - Upload assets to S3
 - Upload assets to CDN
 - Replace asset URLs with CDN URLs
 - Add to personal site
 - Add photo of site to S3 for personal site in every resolution
 - Clean up code
 - Remove semicolons except that 1
 - Translate globe.js into MVC
