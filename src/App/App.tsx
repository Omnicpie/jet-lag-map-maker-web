import { Suspense, useEffect, useState } from "react";
import Layout from "../components/Layout/Layout";
import "./App.css";
import New from "../pages/New/New";
import Complete from "../pages/Complete/Complete";
import Generating from "../pages/Generating/Generating";
import Confirm from "../pages/Confirm/Confirm";
import useSettings from "../hooks/useSettings/useSettings";
import { BrowserRouter, Route, Routes } from "react-router";
import Unknown from "../pages/Unknown/Unknown";
import { lazy } from "react";
import Loading from "../components/Loading/Loading";
import AreaContext from "../contexts/AreaContext/AreaContext";
import type { Area as AreaType, DataCache } from "../types/Area";
const Areas = lazy(() => import("../pages/Areas/Areas"));

const App = () => {
  const [roverLink, setRoverLink] = useState("");
  const [areas, setAreas] = useState<AreaType[]>([]);
  const [dataCache, setDataCache] = useState<DataCache>({});
  const { setSettings } = useSettings();

  useEffect(() => {
    if (!localStorage.getItem("settings")) {
      setSettings(
        JSON.stringify({
          gamesize: "l",
          units: "metric",
          lookupTool: "npm",
        }),
      );
    }
  }, [setSettings]);

  return (
    <AreaContext value={{ areas, setAreas, dataCache, setDataCache }}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<New setRoverLink={setRoverLink} />} />
            <Route path="new" element={<New setRoverLink={setRoverLink} />} />
            {roverLink ? (
              <>
                <Route
                  path="generating"
                  element={
                    <Generating
                      roverLink={roverLink}
                      setRoverLink={setRoverLink}
                    />
                  }
                />
                <Route path="confirm" element={<Confirm />} />
                <Route
                  path="areas"
                  element={
                    <Suspense fallback={<Loading />}>
                      <Areas />
                    </Suspense>
                  }
                />
                <Route path="complete" element={<Complete />} />
              </>
            ) : null}
            <Route path="*" element={<Unknown />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AreaContext>
  );
};

export default App;
