import type { BoundaryType } from "./BoundaryType";
import type {
  Polygon,
  GeoJsonProperties,
  FeatureCollection,
  LineString,
  Geometry,
} from "geojson";

export type Area = {
  name: string;
  value: BoundaryType | "custom";
  data: FeatureCollection<Polygon | LineString, GeoJsonProperties>;
};

export type AreaValue = {
  [val: string]: string;
};

export type LodValue = {
  [val: string]: number;
};

export type MapVisable = {
  area: string;
  value: string;
};

export type CustomArea = {
  [val: string]: FeatureCollection<Polygon | LineString, GeoJsonProperties>;
};

export type BoundaryData = {
  [val: string]: {
    data: FeatureCollection<Geometry, GeoJsonProperties>;
    prop: string;
  };
};
