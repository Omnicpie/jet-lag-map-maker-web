import type { BoundaryType } from "./BoundaryType";
import type {
  Polygon,
  GeoJsonProperties,
  FeatureCollection,
  LineString,
} from "geojson";

export type Area = {
  name: string;
  value: BoundaryType | "custom";
  data: FeatureCollection<Polygon | LineString, GeoJsonProperties>;
};
