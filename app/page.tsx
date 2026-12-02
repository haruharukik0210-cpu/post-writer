import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">PostWriter</h1>
      <Button>shadcn/ui のボタン</Button>
    </main>
  );
}
