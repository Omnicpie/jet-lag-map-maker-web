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
  LineString,
  Polygon,
} from "geojson";
import "./SourceInfo.css";

type SourceInfoProps = {
  value: BoundaryType | "custom";
  data?: FeatureCollection<Polygon | LineString, GeoJsonProperties>;
  lod: number;
};

const SourceInfo = ({ value, data, lod }: SourceInfoProps) => {
  const fileSize = useMemo(() => {
    console.log(value, data, lod);
    if (!data) return 0;

    const area = {
      name: "temp",
      value,
      data: lod
        ? (simplify(data as GeoJsonObject, {
            fraction: lod,
            mutate: false,
          }) as FeatureCollection<Polygon | LineString, GeoJsonProperties>)
        : data,
    };

    const file = {
      name: `temp.kml`,
      content: areaToKml(area),
      mimeType: "application/vnd.google-earth.kml+xml",
    };

    if (!file.content) return 0;

    return formatFileSize(new Blob([file.content]).size);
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
