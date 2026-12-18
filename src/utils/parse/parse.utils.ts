import type { FeatureCollection, GeoJsonProperties, Geometry } from "geojson";

export const safeParse = (str?: string | null) => {
  try {
    return JSON.parse(str || "null") as object;
  } catch (e) {
    console.log("Could not parse JSON:", e);
    return { error: str };
  }
};

export const stringToGeojson = (str: string) => {
  return safeParse(str) as FeatureCollection<Geometry, GeoJsonProperties>;
};

export const commaSeparatedStringToArray = (str: string) =>
  str
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
