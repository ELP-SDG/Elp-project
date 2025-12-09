import { categories } from '@/data/mockCourses';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const CategoryGrid = () => {
  return (
    <section className="w-full py-16 md:py-24">
      <div className="container px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            Explore by Category
          </h2>
          <p className="text-lg text-muted-foreground">
            Browse thousands of courses across popular topics
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/search?category=${category.slug}`}
              className="group relative overflow-hidden rounded-xl border bg-card p-6 transition-all hover:shadow-lg hover:border-primary"
            >
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="text-5xl">{category.icon}</div>
                <div>
                  <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {category.count.toLocaleString()} courses
                  </p>
                </div>
              </div>
              <ArrowRight className="absolute bottom-4 right-4 h-5 w-5 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
