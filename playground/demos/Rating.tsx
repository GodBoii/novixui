import { useState } from "react";
import { Rating } from "@novix-ui/react";

export default function Demo() {
  const [stars, setStars] = useState(4);
  return <Rating value={stars} onChange={setStars} />;
}
