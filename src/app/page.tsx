import { Hero } from "./_components/sections/Hero";
import { Stack } from "./_components/sections/Stack";
import { Principles } from "./_components/sections/Principles";
import { Work } from "./_components/sections/Work";
import { Contact } from "./_components/sections/Contact";

export default function Home() {
  return (
    <main className="font-body">
      <Hero />
      <Stack />
      <Principles />
      <Work />
      <Contact />
    </main>
  );
}
