import { faInfoCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./Overview.css";
import useSettings from "../../hooks/useSettings/useSettings";
import useResults from "../../hooks/useResults/useResults";
import { useMemo } from "react";
import { humanize } from "../../utils/text/text.utils";

const Overview = () => {
  const settings = useSettings();
  const { calculatedStations, failedStations } = useResults();

  const displaySize = useMemo(() => {
    if (settings.gamesize === "l") return "Large";
    if (settings.gamesize === "sm") return "Small/Medium";
    if (settings.gamesize === "custom") return "Custom";
    return "";
  }, [settings.gamesize]);

  return (
    <>
      <button className="overview" popoverTarget="overview">
        <FontAwesomeIcon icon={faInfoCircle} className="" />
        <span>Game overview</span>
      </button>
      <div popover="" id="overview">
        <tr>
          <th>Units</th> <td>{humanize(settings.units)} </td>
        </tr>
        <tr>
          <th>Game Size</th> <td> {displaySize} </td>
        </tr>
        <tr>
          <th>Lookup Tool</th> <td>{humanize(settings.lookupTool)} </td>
        </tr>
        <tr>
          <th>Stations</th> <td>{calculatedStations.length} </td>
        </tr>
        <tr>
          <th>Failed lookups</th> <td>{failedStations.length}</td>
        </tr>
      </div>
    </>
  );
};

export default Overview;
