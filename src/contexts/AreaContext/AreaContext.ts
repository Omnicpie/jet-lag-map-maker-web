import { createContext, type Dispatch, type SetStateAction } from "react";
import type { Area, DataCache } from "../../types/Area";

const AreaContext = createContext<{
  areas: Area[];
  setAreas: Dispatch<SetStateAction<Area[]>>;
  dataCache: DataCache;
  setDataCache: Dispatch<SetStateAction<DataCache>>;
}>({ areas: [], setAreas: () => {}, dataCache: {}, setDataCache: () => {} });

export default AreaContext;
