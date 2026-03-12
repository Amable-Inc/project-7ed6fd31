import Header from '@/components/Header';
import Categories from '@/components/Categories';
import ListingGrid from '@/components/ListingGrid';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Categories />
      <ListingGrid />
      <Footer />
    </div>
  );
}
