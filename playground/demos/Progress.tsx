import { Progress, ProgressCircle } from "@novix-ui/react";

export default function Demo() {
  return (
    <div className="flex w-72 max-w-full items-center gap-6">
      <Progress value={64} aria-label="Transfer" />
      <ProgressCircle value={64} label="Transfer" />
    </div>
  );
}
