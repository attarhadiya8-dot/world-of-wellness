import Hero from "../components/Hero";
import Introduction from "../components/Introduction";
import ServicesOverview from "../components/ServicesOverview";
import WhoWeSupport from "../components/WhoWeSupport";
import TeamPreview from "../components/TeamPreview";
import ContactCTA from "../components/ContactCTA";
import PageMeta from "../components/PageMeta";
function Home() {
  return (
    <main>
      <PageMeta description="World of Wellness: paediatric therapy supporting children and families with care, connection and growth." />
      
      <Hero />
      <Introduction />
      <ServicesOverview />
      <WhoWeSupport />
      <TeamPreview />
      <ContactCTA />
    </main>
  );
}

export default Home;