import Input from "../../Input/Input";
import "./Settings.css";
import useSettings from "../../../hooks/useSettings/useSettings";
import { getDistanceUnit, getZoneSize } from "../../../utils/units/units.utils";
import Dropdown from "../../Dropdown/Dropdown";

const Settings = () => {
  const { gamesize, setField, units, lookupTool, apiKey, customRadius } =
    useSettings();
  const distanceUnit = getDistanceUnit(units);
  return (
    <div className="settings">
      <h2>Settings</h2>
      <Dropdown
        inputId="units"
        label="Units"
        onChange={(v) => setField("units", v.value)}
        value={units}
        getDispayValue={(v) =>
          v ? `${v[0]?.toUpperCase?.()}${v.slice(1)}` : ""
        }
        options={[
          { label: "Metric", value: "metric" },
          { label: "Imperial", value: "imperial" },
        ]}
      />
      <Dropdown
        inputId="gamesize"
        label="Game Size"
        onChange={(v) => setField("gamesize", v.value)}
        value={gamesize}
        getDispayValue={(v) =>
          ({ l: "Large", sm: "Small/Medium", custom: "Custom" })[v] || ""
        }
        options={[
          { label: "Large", value: "l" },
          { label: "Small/Medium", value: "sm" },
          { label: "Custom", value: "custom" },
        ]}
      />

      <Input
        label={`Zone Size (${distanceUnit})`}
        onChange={(v) => setField("customRadius", v.target.value)}
        value={String(getZoneSize(gamesize, units, customRadius))}
        disabled={gamesize !== "custom"}
        wrapped
        type="number"
        min={0}
      />
      <Dropdown
        inputId="lookupTool"
        label="Lookup Tool"
        onChange={(v) => setField("lookupTool", v.value)}
        value={lookupTool}
        getDispayValue={(v) =>
          ({ npm: "NPM Package", google: "Google", nominatim: "Nominatim" })[
            v
          ] || ""
        }
        options={[
          { label: "NPM Package (train stations only)", value: "npm" },
          { label: "Google (requires API key)", value: "google" },
          { label: "Nominatim", value: "nominatim" },
        ]}
      />
      {lookupTool === "google" ? (
        <Input
          onChange={(e) => setField("apiKey", e.target.value)}
          value={apiKey || ""}
          wrapped
          placeholder="Google Api Key"
        />
      ) : null}

      <div className="input-wrapper">
        <label> Lookup Information</label>
        <ul className="lookup-list">
          <li>
            <b>NPM</b> - Only looks up train stations
          </li>
          <li>
            <b>Google</b> - Requires an API key to use
          </li>
          <li>
            <b>Nominatim</b> - Rate limited to 1 request per second, so will be
            slow with a large number of items to look up
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Settings;
