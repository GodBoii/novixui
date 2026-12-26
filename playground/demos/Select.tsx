import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@novix-ui/react";

export default function Demo() {
  return (
    <Select defaultValue="system">
      <SelectTrigger className="w-52"><SelectValue /></SelectTrigger>
      <SelectContent>
        <SelectItem value="system">System default</SelectItem>
        <SelectItem value="light">Light</SelectItem>
        <SelectItem value="dark">Dark</SelectItem>
      </SelectContent>
    </Select>
  );
}
