import type { FeatureCollection, GeoJsonProperties, Geometry } from "geojson";
import apiCall from "./apiCaller";

class Local {
  static geojson(name: string) {
    return apiCall("GET", `${name}.geojson`) as Promise<
      FeatureCollection<Geometry, GeoJsonProperties>
    >;
  }
}

export default Local;
