import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { SelectedWork } from "@/components/selected-work";
import { Services } from "@/components/services";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Services />
      <Experience />
      <Contact />
    </>
  );
}
