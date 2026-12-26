import { Button, TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@novix-ui/react";

export default function Demo() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild><Button>Hover or focus</Button></TooltipTrigger>
        <TooltipContent>Open in a new tab</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
