import Map, {
  Marker,
  Popup,
  NavigationControl,
  FullscreenControl,
  ScaleControl,
  Source,
  Layer,
} from "@vis.gl/react-maplibre";
import "./Complete.css";
import useMediaQuery from "../../hooks/useMediaQuery/useMediaQuery";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMap, faTable } from "@fortawesome/free-solid-svg-icons";
import { useContext, useMemo, useState } from "react";
import type { StationResult } from "../../types/StationResult";
import ToggleSwitch from "../../components/ToggleSwitch/ToggleSwitch";
import Button from "../../components/Button/Button";
import useResults from "../../hooks/useResults/useResults";
import {
  areaToKml,
  downloadFile,
  formatFileSize,
  hidingZonesToKml,
  stationsToCsv,
} from "../../utils/export/export.utils";
import AreaContext from "../../contexts/AreaContext/AreaContext";
import { useNavigate } from "react-router";
import Overview from "../../components/Overview/Overview";

const Complete = () => {
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
  const [mapOpen, setMapOpen] = useState(false);
  const [showStations, setShowStations] = useState(true);
  const [showHidingZones, setShowHidingZones] = useState(true);
  const { calculatedStations: stations, hidingZones } = useResults();
  const navigate = useNavigate();
  const { areas } = useContext(AreaContext);
  const [popupInfo, setPopupInfo] = useState<StationResult | undefined>();

  const mapZoneColour =
    getComputedStyle(document.documentElement)
      .getPropertyValue("--map-zone")
      .trim() || "#4E3FC8";

  const files = useMemo(() => {
    const csv = stationsToCsv(stations);
    const kml = hidingZonesToKml(hidingZones);
    const areasKml = areas
      .map((area) => ({
        name: `${area.name}.kml`,
        content: areaToKml(area),
        mimeType: "application/vnd.google-earth.kml+xml",
      }))
      .filter((a) => a.content);
    return [
      { name: "stations.csv", content: csv, mimeType: "text/csv" },
      {
        name: "hiding-zones.kml",
        content: kml,
        mimeType: "application/vnd.google-earth.kml+xml",
      },
      ...areasKml,
    ];
  }, [stations, hidingZones, areas]);

  return (
    <div className="complete-page">
      <div className="mobile-menu" onClick={() => setMapOpen((p) => !p)}>
        <FontAwesomeIcon
          icon={mapOpen ? faTable : faMap}
          size="2xl"
          className=""
        />
      </div>
      <div className={`left-side${!mapOpen ? " open" : ""}`}>
        <Button
          label="Go Back"
          onClick={() => navigate(-1)}
          className="back-button"
        />
        <Overview />
        <h2>Files ({files.length})</h2>
        <table>
          <thead>
            <th>Name</th>
            <th>Size</th>
            <th>Actions</th>
          </thead>
          <tbody>
            {files.map((file) =>
              file?.content ? (
                <tr key={file.name}>
                  <td>{file.name}</td>
                  <td>{formatFileSize(new Blob([file.content]).size)}</td>
                  <td>
                    <Button
                      label="Download"
                      onClick={() =>
                        downloadFile(file.name, file.content, file.mimeType)
                      }
                    />
                  </td>
                </tr>
              ) : null,
            )}
          </tbody>
        </table>
        <div className="map-controls">
          <h4>Map Controls</h4>
          <div className="map-control-inner">
            <div className="map-action">
              Show stations
              <ToggleSwitch
                checked={showStations}
                handleChange={setShowStations}
              />
            </div>
            <div className="map-action">
              Show hiding zones
              <ToggleSwitch
                checked={showHidingZones}
                handleChange={setShowHidingZones}
              />
            </div>
          </div>
        </div>
      </div>
      <div className={`right-side${mapOpen ? " open" : ""}`}>
        <Map
          initialViewState={{
            latitude: 55,
            longitude: -4,
            zoom: 5.2,
          }}
          maxPitch={0}
          style={{ width: "100%", height: "100%" }}
          mapStyle={
            prefersDark
              ? import.meta.env.VITE_MAP_URL_DARK
              : import.meta.env.VITE_MAP_URL_LIGHT
          }
        >
          <FullscreenControl position="top-right" />
          <NavigationControl position="top-right" />
          <ScaleControl />
          {showStations
            ? stations.map((station) => (
                <Marker
                  latitude={station.found.lat}
                  longitude={station.found.lon}
                  key={station.found.name}
                  onClick={(e) => {
                    e.originalEvent.stopPropagation();
                    setPopupInfo(station);
                  }}
                >
                  <div
                    style={{
                      backgroundColor: "var(--map-station)",
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      boxShadow: "2px 2px #88888820",
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: "white",
                        width: 4,
                        height: 4,
                        borderRadius: "50%",
                      }}
                    />
                  </div>
                </Marker>
              ))
            : null}

          {showHidingZones
            ? hidingZones.map((hidingZone) => (
                <Source key={hidingZone.id} type="geojson" data={hidingZone}>
                  <Layer
                    id={`zone-${hidingZone.id}`}
                    type="fill"
                    paint={{
                      "fill-color": mapZoneColour,
                      "fill-opacity": 0.3,
                    }}
                  />
                </Source>
              ))
            : null}

          {popupInfo && (
            <Popup
              anchor="top"
              longitude={Number(popupInfo.found.lon)}
              latitude={Number(popupInfo.found.lat)}
              onClose={() => setPopupInfo(undefined)}
            >
              <div className="popup-content">
                <p>
                  <b>
                    [{popupInfo.found.code}] {popupInfo.found.name}
                  </b>
                </p>
                <p>
                  {popupInfo.found.lat}, {popupInfo.found.lon}
                </p>
              </div>
            </Popup>
          )}
        </Map>
      </div>
    </div>
  );
};

export default Complete;
