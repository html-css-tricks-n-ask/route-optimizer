import { useState } from "react";
import LocationForm from "./components/LocationForm";
import RouteResult from "./components/RouteResult";
import { optimizeRoute } from "./utils/optimizeRoute";

function App() {
  const [locations, setLocations] = useState([]);
  const [route, setRoute] = useState([]);

  const addLocation = (loc) => {
    setLocations([...locations, loc]);
  };

  const handleOptimize = () => {
    const result = optimizeRoute(locations);
    setRoute(result);
  };

  return (
    <div>
      <h2>Route Optimizer</h2>

      <LocationForm addLocation={addLocation} />

      <button onClick={handleOptimize}>Optimize Route</button>

      <RouteResult route={route} />
    </div>
  );
}

export default App;