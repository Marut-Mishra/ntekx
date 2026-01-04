import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Systems from "@/components/Systems";
import Approach from "@/components/Approach";
import Insights from "@/components/Insights";
import Connect from "@/components/Connect";
import Footer from "@/components/Footer";
import Section from "@/components/Section";

import dynamic from "next/dynamic";
import EnquiryProviderWrapper from "@/components/enquiry/EnquiryProvider";
import EnquireModal from "@/components/enquiry/EnquireModal";

const Chatbot = dynamic(() => import("@/components/Chatbot"), {
  ssr: false,
});

export default function Page() {
  return (
    <EnquiryProviderWrapper>
      <Header />

<main className="w-full">
  <Hero />

  <Section id="services">
    <Services />
  </Section>

  <Section id="systems">
    <Systems />
  </Section>

  <Section id="approach">
    <Approach />
  </Section>

  <Section id="insights">
    <Insights />
  </Section>

  <section id="connect">
    <div className="content-column pt-24 pb-12">
      <Connect />
    </div>
  </section>
</main>

<Footer />

      {/* Client-only */}
      <EnquireModal />
      <Chatbot />
    </EnquiryProviderWrapper>
  );
}
