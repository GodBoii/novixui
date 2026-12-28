"use client";

import { useState } from "react";
import { Card, Input, Switch } from "@novix-ui/react";
import { Button } from "../nova/ui/button";

export default function Page() {
  const [dark, setDark] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <main
      className={dark ? "dark" : "light"}
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
        padding: 24,
        fontFamily: '"Geist Variable", sans-serif',
      }}
    >
      <Card className="mx-auto grid max-w-md gap-5">
        <h1 className="text-xl font-semibold">Preferences</h1>
        <Input label="Display name" defaultValue="Alex" />
        <div className="flex items-center justify-between">
          <label htmlFor="theme">Dark mode</label>
          <Switch id="theme" checked={dark} onCheckedChange={setDark} />
        </div>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => setSaved(true)}>
            {saved ? "Saved" : "Save"}
          </Button>
          <Button
            variant="secondary"
            disabled={!saved}
            onClick={() => setSaved(false)}
          >
            Undo
          </Button>
        </div>
      </Card>
    </main>
  );
}
