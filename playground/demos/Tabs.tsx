import { Tabs, TabsList, TabsTrigger, TabsContent } from "@novix-ui/react";

export default function Demo() {
  return (
    <Tabs defaultValue="overview">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Three projects in progress.</TabsContent>
      <TabsContent value="activity">Last updated today.</TabsContent>
    </Tabs>
  );
}
