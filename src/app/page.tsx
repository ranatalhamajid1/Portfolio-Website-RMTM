import type { Metadata } from "next";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { SelectedWork } from "@/components/selected-work";
import { Services } from "@/components/services";
import { person } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={person} />
      <Hero />
      <SelectedWork />
      <Services />
      <Experience />
      <Contact />
    </>
  );
}
