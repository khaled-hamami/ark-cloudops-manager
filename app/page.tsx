import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <main className="p-10 flex items-center gap-4">
      <h1 className="text-2xl font-bold">Ark</h1>
      <Button>Hello</Button>
      <ThemeToggle />
    </main>
  );
}
