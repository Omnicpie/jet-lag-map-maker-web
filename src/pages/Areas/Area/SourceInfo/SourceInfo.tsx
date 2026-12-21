import { faInfoCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMemo } from "react";
import simplify from "simplify-geojson-visvalingam";
import {
  areaToKml,
  formatFileSize,
} from "../../../../utils/export/export.utils";
import type { BoundaryType } from "../../../../types/BoundaryType";
import type {
  FeatureCollection,
  GeoJsonObject,
  GeoJsonProperties,
  Geometry,
} from "geojson";
import "./SourceInfo.css";
import type { CustomFeature } from "../../../../types/Area";

type SourceInfoProps = {
  value: BoundaryType | "custom";
  data?: CustomFeature | FeatureCollection<Geometry, GeoJsonProperties>;
  lod: number;
};

const SourceInfo = ({ value, data, lod }: SourceInfoProps) => {
  const fileSize = useMemo(() => {
    if (!data || value === "custom") return 0;

    try {
      const d = data as FeatureCollection<Geometry, GeoJsonProperties>;

      const area = {
        name: "temp",
        value,
        data: lod
          ? (simplify(d as GeoJsonObject, {
              fraction: lod,
              mutate: false,
            }) as FeatureCollection<Geometry, GeoJsonProperties>)
          : d,
      };

      const file = {
        name: `temp.kml`,
        content: areaToKml(area),
        mimeType: "application/vnd.google-earth.kml+xml",
      };

      if (!file.content) return 0;

      return formatFileSize(new Blob([file.content]).size);
    } catch {
      return 0;
    }
  }, [data, lod, value]);

  if (value === "custom") return null;

  return (
    <span className="source-info">
      <FontAwesomeIcon icon={faInfoCircle} className="" />
      Est. file size {fileSize}
    </span>
  );
};

export default SourceInfo;
