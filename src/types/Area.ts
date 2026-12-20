import type { BoundaryType } from "./BoundaryType";
import type {
  GeoJsonProperties,
  FeatureCollection,
  Geometry,
  Feature,
} from "geojson";

export type Area = {
  name: string;
  value: BoundaryType | "custom";
  data: FeatureCollection<Geometry, GeoJsonProperties>;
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

export type CustomFeature = { [x: string]: Feature };

export type CustomArea = {
  [val: string]: CustomFeature;
};

export type DataCache = {
  [val: string]: FeatureCollection<Geometry, GeoJsonProperties>;
};

export type BoundaryData = {
  [val: string]: {
    // data: FeatureCollection<Geometry, GeoJsonProperties>;
    prop: string;
  };
};
