import { useState } from "preact/hooks";
import { Terra } from "@/features/terra/components/Terra";
import { TerraTimeline } from "@/features/terra/components/TerraTimeline";

export function App() {
  const [count, setCount] = useState(0);

  return (
    <main class="p-2">
      <TerraTimeline />
      <Terra />
    </main>
  );
}
