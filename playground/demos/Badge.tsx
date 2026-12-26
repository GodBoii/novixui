import { Badge } from "@novix-ui/react";

export default function Demo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Badge variant="success" dot>Published</Badge>
      <Badge variant="warning" dot>Review</Badge>
      <Badge variant="neutral" dot>Draft</Badge>
    </div>
  );
}
