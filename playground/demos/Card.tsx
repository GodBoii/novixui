import { Badge, Card, CardDescription, CardTitle, Progress } from "@novix-ui/react";

export default function Demo() {
  return (
    <Card className="w-80 max-w-full space-y-4">
      <Badge variant="accent" dot>In progress</Badge>
      <CardTitle>Design system</CardTitle>
      <CardDescription>18 of 24 components reviewed</CardDescription>
      <Progress value={75} aria-label="Review progress" />
    </Card>
  );
}
