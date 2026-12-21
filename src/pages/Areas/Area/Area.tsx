import { useMemo } from "react";
import Dropdown from "../../../components/Dropdown/Dropdown";
import Input from "../../../components/Input/Input";
import ToggleSwitch from "../../../components/ToggleSwitch/ToggleSwitch";
import { humanize } from "../../../utils/text/text.utils";
import "./Area.css";
import { isObject } from "@turf/helpers";
import SourceInfo from "./SourceInfo/SourceInfo";
import type { BoundaryType } from "../../../types/BoundaryType";
import type { FeatureCollection, GeoJsonProperties, Geometry } from "geojson";
import type { CustomFeature } from "../../../types/Area";

type AreaProps = {
  name: string;
  value?: string;
  setValue: (v: string) => void;
  visible?: boolean;
  setVisible: (v: boolean) => void;
  isDrawing?: boolean;
  setDrawing: () => void;
  data?: CustomFeature | FeatureCollection<Geometry, GeoJsonProperties>;
  lod: number;
  setLod: (v: number) => void;
};

const options = [
  { label: "Custom", value: "custom" },
  { label: "Countries", value: "countries" },
  {
    label: "Counties and Unitary Districts",
    value: "counties",
  },
  {
    label: "Ceremonial Counties",
    value: "ceremonial_counties",
  },
  {
    label: "Historic Counties",
    value: "historic_counties",
  },
  { label: "Boroughs", value: "districts" },
  { label: "Postcodes", value: "postcodes" },
  { label: "Wards", value: "wards" },
];
const coastlineOptions = [{ label: "Custom", value: "custom" }];

const Area = ({
  name,
  value,
  setValue,
  visible,
  setVisible,
  isDrawing,
  setDrawing,
  data,
  lod,
  setLod,
}: AreaProps) => {
  const features = useMemo(() => {
    if (!data || !isObject(data)) return 0;

    return Object.keys(data).length;
  }, [data]);

  const displayValue = (v: string) => {
    const match = options.find((option) => option.value === v);
    return match?.label || "unknown";
  };

  return (
    <div className="area">
      <div className="top">
        <h2>{humanize(name)}</h2>{" "}
        <SourceInfo
          value={value as BoundaryType | "custom"}
          data={data}
          lod={lod}
        />
      </div>
      <div className="bottom">
        <Dropdown
          label="Source"
          inputId={name}
          value={value}
          options={name === "coastline" ? coastlineOptions : options}
          onChange={(e) => setValue(e.value)}
          getDispayValue={displayValue}
        />
        <div className="toggle-container">
          <p>Show on map</p>
          <ToggleSwitch checked={visible} handleChange={setVisible} />
        </div>
      </div>
      {value === "custom" ? (
        <div className="bottom">
          <Input
            value={`${features} Feature${features === 1 ? "" : "s"}`}
            label="Data"
            disabled
            wrapped
            onChange={() => {}}
          />
          <div className="toggle-container">
            <p>Draw</p>
            <ToggleSwitch checked={isDrawing} handleChange={setDrawing} />
          </div>
        </div>
      ) : (
        <div className="bottom">
          <Input
            value={String(lod)}
            label="Simplification (Slider)"
            type="range"
            min={0}
            max={1}
            step={0.001}
            wrapped
            onChange={(e) => setLod(Number(e.target.value))}
          />
          <Input
            value={Number(lod * 100).toFixed(2)}
            label="Simplification (%)"
            type="number"
            min={0}
            max={100}
            step={0.01}
            wrapped
            onChange={(e) => setLod(Number(e.target.value) / 100)}
          />
        </div>
      )}
    </div>
  );
};

export default Area;
