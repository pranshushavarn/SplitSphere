import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
      <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">
        Split expenses.
        <br />
        Not friendships.
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
        The smartest way to split bills, manage groups, track spending,
        and settle debts effortlessly.
      </p>

      <div className="mt-8 flex gap-4">
        <Button size="lg">Get Started</Button>
        <Button variant="outline" size="lg">
          Watch Demo
        </Button>
      </div>
    </section>
  );
}