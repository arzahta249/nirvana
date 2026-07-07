import { notFound } from "next/navigation";
import Navbar from "../../../../components/Navbar";
import Footer from "../../../../components/Footer";
import DestinationDetailClient from "../../../../components/DestinationDetailClient";
import { getCategoriesData } from "../../../../lib/mockData";

export async function generateStaticParams() {
  const params: { slug: string; id: string }[] = [];
  
  const categoriesData = getCategoriesData((key) => key);
  Object.keys(categoriesData).forEach((slug) => {
    const category = categoriesData[slug];
    category.destinations.forEach((dest) => {
      params.push({
        slug: slug,
        id: dest.id,
      });
    });
  });

  return params;
}

export default async function DestinationDetailPage({ params }: { params: { slug: string; id: string } }) {
  const resolvedParams = await params;
  const { slug, id } = resolvedParams;
  
  const categoriesData = getCategoriesData((key) => key);
  const category = categoriesData[slug];
  if (!category) notFound();

  const baseDestination = category.destinations.find((d) => d.id === id);
  if (!baseDestination) notFound();

  return (
    <main className="min-h-screen bg-background flex flex-col overflow-hidden">
      <Navbar />
      <DestinationDetailClient slug={slug} id={id} />
      <Footer />
    </main>
  );
}
