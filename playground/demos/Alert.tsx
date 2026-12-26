import { Alert, AlertTitle, AlertDescription } from "@novix-ui/react";

export default function Demo() {
  return (
    <Alert variant="success">
      <AlertTitle>Changes saved</AlertTitle>
      <AlertDescription>Your settings are up to date.</AlertDescription>
    </Alert>
  );
}
