"""Regenerate overlay label points with Shapely 2.1+ and pyproj installed."""

import json
from pathlib import Path

from pyproj import Transformer
from shapely import transform
from shapely.geometry import mapping, shape
from shapely.ops import polylabel

LAYERS = Path(__file__).resolve().parents[1] / "data" / "layers"
EAST_JERUSALEM = "Israeli Declared East Jerusalem"

# Use metres for area and distance calculations across the map extent.
project = Transformer.from_crs("EPSG:4326", "EPSG:32636", always_xy=True).transform
unproject = Transformer.from_crs("EPSG:32636", "EPSG:4326", always_xy=True).transform


def read_features(layer):
    return json.loads((LAYERS / f"{layer}.geojson").read_text())["features"]


def polygon_labels(layer, category):
    largest = {}
    for feature in read_features(layer):
        name = feature["properties"][category]
        geometry = transform(shape(feature["geometry"]), project, interleaved=False)
        polygons = geometry.geoms if geometry.geom_type == "MultiPolygon" else [geometry]
        for polygon in polygons:
            if name not in largest or polygon.area > largest[name].area:
                largest[name] = polygon
    return {name: polylabel(polygon, tolerance=50) for name, polygon in largest.items()}


def line_label(features):
    lines = []
    for feature in features:
        geometry = transform(shape(feature["geometry"]), project, interleaved=False)
        lines.extend(geometry.geoms if geometry.geom_type == "MultiLineString" else [geometry])
    return max(lines, key=lambda line: line.length).interpolate(0.5, normalized=True)


def label(layer, name, point):
    return {
        "type": "Feature",
        "properties": {"layer": layer, "name": name},
        "geometry": mapping(transform(point, unproject, interleaved=False)),
    }


labels = []
for zone, point in polygon_labels("oslo-areas", "zone").items():
    name = f"Area {zone}" if zone in ("A", "B", "C") else zone
    if zone == EAST_JERUSALEM:
        name = "East Jerusalem (1967)"
        labels.append(label("east-jerusalem-boundary", name, point))
    labels.append(label("oslo-areas", name, point))

for name, point in polygon_labels("un-partition-1947", "name").items():
    labels.append(label("un-partition-1947", name, point))

for feature in read_features("green-line"):
    labels.append(label("green-line", feature["properties"]["name"], line_label([feature])))

labels.append(label("separation-wall", "Separation Wall", line_label(read_features("separation-wall"))))

(LAYERS / "overlay-labels.geojson").write_text(
    '{"type":"FeatureCollection","features":[\n'
    + ",\n".join(json.dumps(feature, ensure_ascii=False, separators=(",", ":")) for feature in labels)
    + "\n]}\n"
)
