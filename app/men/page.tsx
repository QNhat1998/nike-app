import {
  Navbar,
  Hero,
  ShelfCarousel,
  EditorialGrid,
  Footer,
} from "@/components/organisms";
import categoryData from "@/data/category-data.json";

export default function MenPage() {
  const data = categoryData.men;

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <Hero data={data.hero as any} />
      
      <EditorialGrid 
        title={data.featured.title} 
        items={data.featured.items as any} 
        columns={2} 
      />

      <Footer />
    </main>
  );
}
