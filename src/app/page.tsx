import type { Metadata } from "next";
import { AboutTeaser } from "@/components/home/about-teaser";
import { Anatomy } from "@/components/home/anatomy";
import { BlogHighlights } from "@/components/home/blog-highlights";
import { ContactCta } from "@/components/home/contact-cta";
import { Gate } from "@/components/home/gate";
import { Hero } from "@/components/home/hero";
import { Principles } from "@/components/home/principles";
import { Proof } from "@/components/home/proof";
import { SelectedWork } from "@/components/home/selected-work";
import { Skills } from "@/components/home/skills";
import { Statement } from "@/components/home/statement";
import { VideoWork } from "@/components/home/video-work";
import { JsonLd } from "@/components/json-ld";
import { Page } from "@/components/page";
import { person } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <Page>
      <JsonLd data={person} />
      <Hero />
      <Statement />
      <SelectedWork />
      <Skills />
      <Anatomy />
      <VideoWork />
      <Principles />
      <Gate />
      <AboutTeaser />
      <Proof />
      <BlogHighlights />
      <ContactCta />
    </Page>
  );
}
