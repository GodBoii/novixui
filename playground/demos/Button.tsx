import { useState } from "react";
import { Button } from "@novix-ui/react";
import { Minus, Plus, RotateCcw } from "lucide-react";

export default function Demo() {
  const [count, setCount] = useState(1);

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="accent" leadingIcon={<Plus />} onClick={() => setCount(count + 1)}>
        Add item <span aria-live="polite">({count})</span>
      </Button>
      <Button variant="secondary" leadingIcon={<Minus />} disabled={!count}
        onClick={() => setCount(count - 1)}>
        Remove
      </Button>
      <Button variant="ghost" leadingIcon={<RotateCcw />} onClick={() => setCount(1)}>
        Reset
      </Button>
    </div>
  );
}
