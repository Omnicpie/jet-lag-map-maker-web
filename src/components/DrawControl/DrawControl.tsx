import MapboxDraw from "@mapbox/mapbox-gl-draw";
import { useControl } from "@vis.gl/react-maplibre";
import type { ControlPosition } from "@vis.gl/react-maplibre";
import type { Feature } from "geojson";
import { useEffect } from "react";

type DrawControlProps = ConstructorParameters<typeof MapboxDraw>[0] & {
  position?: ControlPosition;

  features?: Feature[];
  onCreate?: (evt: { features: Feature[] }) => void;
  onUpdate?: (evt: { features: Feature[]; action: string }) => void;
  onDelete?: (evt: { features: Feature[] }) => void;
};

// see: https://github.com/visgl/react-map-gl/blob/master/examples/maplibre/draw-polygon/src/draw-control.ts
export default function DrawControl(props: DrawControlProps) {
  // @ts-expect-error Broken due to library
  const draw = useControl<MapboxDraw>(
    () => new MapboxDraw(props),
    ({ map }) => {
      // @ts-expect-error Library typings dont support this
      map.on("draw.create", props.onCreate);
      // @ts-expect-error Library typings dont support this
      map.on("draw.update", props.onUpdate);
      // @ts-expect-error Library typings dont support this
      map.on("draw.delete", props.onDelete);
    },
    ({ map }) => {
      // @ts-expect-error Library typings dont support this
      map.off("draw.create", props.onCreate);
      // @ts-expect-error Library typings dont support this
      map.off("draw.update", props.onUpdate);
      // @ts-expect-error Library typings dont support this
      map.off("draw.delete", props.onDelete);
    },
    {
      position: props.position,
    },
  );

  useEffect(() => {
    draw.set({
      type: "FeatureCollection",
      features: props.features ?? [],
    });
  }, [draw, props.features]);

  return null;
}
