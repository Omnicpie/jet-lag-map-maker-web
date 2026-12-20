import { useCallback, useContext, useMemo, useState } from "react";
import "./Areas.css";
import useMediaQuery from "../../hooks/useMediaQuery/useMediaQuery";
import { useNavigate } from "react-router";
import Button from "../../components/Button/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTable, faMap } from "@fortawesome/free-solid-svg-icons";
import { AREAS } from "../../utils/constants/constants";
import Area from "./Area/Area";
import AreaDisplay from "../../components/AreaDisplay/AreaDisplay";
import DrawControl from "../../components/DrawControl/DrawControl";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";
import Map, {
  FullscreenControl,
  ScaleControl,
  NavigationControl,
} from "@vis.gl/react-maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import "mapbox-gl/dist/mapbox-gl.css";
import type {
  Area as AreaType,
  AreaValue,
  BoundaryData,
  CustomArea,
  LodValue,
  MapVisable,
} from "../../types/Area";
import type {
  Feature,
  FeatureCollection,
  GeoJsonProperties,
  Geometry,
  LineString,
  Polygon,
} from "geojson";
import AreaContext from "../../contexts/AreaContext/AreaContext";
import simplify from "simplify-geojson-visvalingam";
import Overview from "../../components/Overview/Overview";
import Local from "../../api/local/Local";

const boundaryData: BoundaryData = {
  countries: {
    prop: "CTRY25CD",
  },
  counties: {
    prop: "CTYUA25CD",
  },
  ceremonial_counties: {
    prop: "county",
  },
  historic_counties: {
    prop: "",
  },
  districts: {
    prop: "LAD26CD",
  },
  postcodes: {
    prop: "code",
  },
  wards: {
    prop: "WD26CD",
  },
};

const Areas = () => {
  const [mapOpen, setMapOpen] = useState<boolean>(false);
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
  const navigate = useNavigate();
  const [areas] = useState(AREAS);
  const [areaValues, setAreaValues] = useState(
    AREAS.reduce((o, key) => ({ ...o, [key]: "custom" }), {}) as AreaValue,
  );
  const [lods, setLods] = useState(
    AREAS.reduce((o, key) => ({ ...o, [key]: 0 }), {}) as LodValue,
  );
  const [mapVisible, setMapVisible] = useState<MapVisable>({
    area: "",
    value: "",
  });
  const [customAreas, setCustomAreas] = useState<CustomArea>({});
  const [drawing, setDrawing] = useState<string | null>(null);
  const { setAreas, dataCache, setDataCache } = useContext(AreaContext);

  // TODO: Clean this up
  const data = useMemo(() => {
    const boundaryType = mapVisible.value;

    if (boundaryType === "custom") {
      const v = Object.values(customAreas[mapVisible?.area] || {});
      if (v.length === 1 && v[0]?.type === "Feature")
        return {
          data: v[0] as Feature<Geometry, GeoJsonProperties>,
        };
      return {
        data: {
          type: "FeatureCollection",
          features: Object.values(customAreas[mapVisible?.area] || {}),
        } as FeatureCollection<LineString | Polygon, GeoJsonProperties>,
      };
    }

    if (boundaryType) {
      const d = boundaryData[boundaryType];
      const data = dataCache[boundaryType];

      const lod = lods[mapVisible?.area];

      if (lod)
        return {
          ...d,
          data: simplify(data, {
            fraction: lod,
            mutate: false,
          }) as GeoJSON.GeoJSON,
        };
      return { ...d, data };
    }
  }, [customAreas, mapVisible, lods, dataCache]);

  const progressPhase = () => {
    const toArea: AreaType[] = Object.entries(areaValues).map((area) => {
      const [key, v] = area;
      const value = v as string;
      const lod = lods[key];

      return {
        name: key,
        value,
        data:
          value === "custom"
            ? {
                type: "FeatureCollection",
                features: Object.values(customAreas?.[key] || {}),
              }
            : lod
              ? simplify(dataCache[value], {
                  fraction: lod,
                  mutate: false,
                })
              : dataCache[value],
      } as AreaType;
    });

    setAreas(toArea);
    navigate("/complete");
  };

  const loadData = async (value: string) => {
    const data = await Local.geojson(value);
    setDataCache((curr) => ({ ...curr, [value]: data }));
  };

  const updateValue = (a: string, x: string) => {
    if (!dataCache[x]) {
      void loadData(x);
    }

    if (mapVisible?.area === a) {
      setMapVisible({ area: a, value: x });
    }
    setAreaValues({ ...areaValues, [a]: x });
  };

  const setVisible = (area: string, v: boolean) => {
    if (v) setMapVisible({ area, value: areaValues?.[area] });
    else setMapVisible({ area: "", value: "" });
  };

  const onUpdate = useCallback(
    (e: { features: Feature[] }) => {
      if (!drawing) return;
      setCustomAreas((currAreas) => {
        const currFeatures = currAreas?.[drawing];
        const newFeatures = { ...currFeatures };
        for (const f of e.features) {
          newFeatures[f.id!] = f;
        }
        return { ...currAreas, [drawing]: newFeatures };
      });
    },
    [drawing],
  );

  const onDelete = useCallback(
    (e: { features: Feature[] }) => {
      if (!drawing) return;
      setCustomAreas((currAreas) => {
        const currFeatures = currAreas?.[drawing];
        const newFeatures = { ...currFeatures };
        for (const f of e.features) {
          delete newFeatures[f.id!];
        }
        return { ...currAreas, [drawing]: newFeatures };
      });
    },
    [drawing],
  );

  const drawingFeatures = useMemo(() => {
    if (!drawing) return [];

    return Object.values(customAreas?.[drawing] ?? {}) as Feature[];
  }, [customAreas, drawing]);

  const setLod = (a: string, x: number) => {
    setLods({ ...lods, [a]: x });
  };

  const goBack = () => {
    navigate(-1);
  };

  return (
    <div className="areas-page">
      <div className="header">
        <div className="left-side">
          <Button label="Go Back" onClick={goBack} />
          <h2>Define Areas (optional)</h2>
          <Overview />
        </div>
        <div className="mobile-menu" onClick={() => setMapOpen((p) => !p)}>
          <FontAwesomeIcon
            icon={mapOpen ? faTable : faMap}
            size="2xl"
            className=""
          />
        </div>

        <Button
          onClick={progressPhase}
          label="Confirm"
          className="confirm-button"
        />
      </div>
      <div className="content">
        <div className={`left${mapOpen ? "" : " open"}`}>
          {areas.map((area) => (
            <Area
              key={area}
              name={area}
              value={areaValues[area]}
              setValue={(x: string) => updateValue(area, x)}
              visible={mapVisible.area === area}
              setVisible={(v) => setVisible(area, v)}
              isDrawing={drawing === area}
              lod={lods[area]}
              setLod={(v) => setLod(area, v)}
              data={customAreas[area] || dataCache[areaValues[area]]}
              setDrawing={() => setDrawing(drawing === area ? null : area)}
            />
          ))}
        </div>
        <div className={`right${mapOpen ? " open" : ""}`}>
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
            {drawing ? (
              <DrawControl
                key={drawing}
                position="top-left"
                displayControlsDefault={false}
                controls={{
                  polygon: true,
                  trash: true,
                  line_string: true,
                }}
                features={drawingFeatures}
                onCreate={onUpdate}
                onUpdate={onUpdate}
                onDelete={onDelete}
              />
            ) : null}
            {data ? <AreaDisplay data={data.data} fillColor="#3388ff" /> : null}
          </Map>
        </div>
      </div>
    </div>
  );
};

export default Areas;
