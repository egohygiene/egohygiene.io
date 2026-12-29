import { useState } from "react";
import { flatContrastRatio } from "@egohygiene/themes";

export default function Contrast() {
  const [ink, setInk] = useState("#513d8b");
  const [paper, setPaper] = useState("#f2ebff");
  const ratio = flatContrastRatio(ink, paper);
  return (
    <div className="experiment-body">
      <div className="experiment-tools">
        <label>
          Ink <input type="color" value={ink} onChange={(e) => setInk(e.target.value)} />
        </label>
        <label>
          Paper <input type="color" value={paper} onChange={(e) => setPaper(e.target.value)} />
        </label>
        <button
          type="button"
          onClick={() => {
            setInk(paper);
            setPaper(ink);
          }}
        >
          Swap colors
        </button>
      </div>
      <div className="ink-proof" style={{ backgroundColor: paper, color: ink }} aria-hidden="true">
        A little more human.
      </div>
      <output>
        {ratio.toFixed(2)}∶1 · {ratio >= 4.5 ? "Meets" : "Below"} the 4.5∶1 threshold for normal
        text
      </output>
    </div>
  );
}
