import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { CategoryGrid } from '@/components/CategoryGrid';
import { CourseGrid } from '@/components/CourseGrid';
import { ProviderShowcase } from '@/components/ProviderShowcase';
import { Footer } from '@/components/Footer';
import { mockCourses } from '@/data/mockCourses';

const Index = () => {
  const trendingCourses = mockCourses.slice(0, 4);
  const newCourses = [...mockCourses].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  ).slice(0, 4);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ProviderShowcase />
        <CategoryGrid />
        <CourseGrid
          courses={trendingCourses}
          title="Trending Now"
          description="Popular courses students are enrolling in this week"
        />
        <CourseGrid
          courses={newCourses}
          title="New This Month"
          description="Recently added courses from top providers"
        />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
