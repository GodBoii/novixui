import { useState } from "react";
import { Slider } from "@novix-ui/react";

export default function Demo() {
  const [value, setValue] = useState([65]);
  return (
    <div className="w-64 max-w-full space-y-4">
      <output>Volume · {value[0]}%</output>
      <Slider aria-label="Volume" value={value} onValueChange={setValue} />
    </div>
  );
}
