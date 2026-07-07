import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import CategoryClientView from "../../../components/CategoryClientView";
import { getCategoriesData } from "../../../lib/mockData";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> | { slug: string } }) {
  // Support both Next.js 14 and 15 parameter handling
  const resolvedParams = await Promise.resolve(params);
  const categorySlug = resolvedParams.slug;
  const categoriesData = getCategoriesData((key) => key);
  
  const data = categoriesData[categorySlug];

  if (!data) {
    return (
      <main className="min-h-screen bg-background flex flex-col pt-20 overflow-hidden">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-8">
          <h1 className="text-4xl font-bold mb-4">Route Debug</h1>
          <p className="text-xl mb-2">Requested Slug: <span className="font-mono text-primary">{categorySlug}</span></p>
          <p className="text-xl">Available Slugs: <span className="font-mono text-primary">{Object.keys(categoriesData).join(", ")}</span></p>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background flex flex-col pt-20 overflow-hidden">
      <Navbar />
      <CategoryClientView slug={categorySlug} />
      <Footer />
    </main>
  );
}
