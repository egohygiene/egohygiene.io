import { useState } from "react";
import { OrbitVisualization } from "@egohygiene/visualizations";

export default function Orbit() {
  const [diameter, setDiameter] = useState(200);
  return (
    <div className="experiment-body">
      <label>
        Orbit diameter{" "}
        <input
          type="range"
          min="180"
          max="360"
          step="10"
          value={diameter}
          onChange={(e) => setDiameter(e.target.valueAsNumber)}
        />{" "}
        {diameter} px
      </label>
      <div className="orbit-proof">
        <OrbitVisualization size={diameter} />
      </div>
      <p>Static preview. Rings shrink to fit the available space.</p>
    </div>
  );
}
