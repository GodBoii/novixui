import { Button, Dialog, DialogContent, DialogDescription,
  DialogHeader, DialogTitle, DialogTrigger, Input } from "@novix-ui/react";

export default function Demo() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button>New project</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a project</DialogTitle>
          <DialogDescription>Give your workspace a name.</DialogDescription>
        </DialogHeader>
        <Input label="Project name" placeholder="Studio" />
      </DialogContent>
    </Dialog>
  );
}
