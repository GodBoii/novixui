import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@novix-ui/react";

export default function Demo() {
  return (
    <Accordion type="single" collapsible className="w-80 max-w-full">
      <AccordionItem value="usage">
        <AccordionTrigger>How do I try a component?</AccordionTrigger>
        <AccordionContent>Edit the example and save to refresh the preview.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="theme">
        <AccordionTrigger>Can I change the theme?</AccordionTrigger>
        <AccordionContent>Use the sun or moon in the header.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
