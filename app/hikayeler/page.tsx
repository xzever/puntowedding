import * as React from "react";
import { SiteShell } from "@/components/SiteShell";
import { Hikayeler } from "@/components/sections/Hikayeler";

export default function HikayelerPage() {
  return (
    <SiteShell>
      <Hikayeler />
    </SiteShell>
  );
}
