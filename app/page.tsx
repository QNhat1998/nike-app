import {
  Navbar,
  Hero,
  ShopBySport,
  SpotlightSection,
  FreshTonesSection,
  Footer,
  EditorialGrid,
} from "@/components/organisms";
import homeData from "@/data/home-data.json";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <EditorialGrid
        title={homeData.featuredData.title}
        items={homeData.featuredData.items}
        columns={2}
        className="px-0"
      />
      <EditorialGrid
        title={homeData.trendingData.title}
        items={homeData.trendingData.items}
        columns={3}
      />
      <FreshTonesSection />
      <ShopBySport />
      <SpotlightSection />
      <Footer />
    </main>
  );
}
