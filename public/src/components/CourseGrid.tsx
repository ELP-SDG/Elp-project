import { Course } from '@/types/course';
import { CourseCard } from './CourseCard';

interface CourseGridProps {
  courses: Course[];
  title?: string;
  description?: string;
}

export const CourseGrid = ({ courses, title, description }: CourseGridProps) => {
  if (courses.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-lg text-muted-foreground">No courses found</p>
      </div>
    );
  }

  return (
    <section className="w-full py-12">
      <div className="container px-4">
        {(title || description) && (
          <div className="mb-8">
            {title && (
              <h2 className="mb-2 text-2xl font-bold tracking-tight md:text-3xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-muted-foreground">{description}</p>
            )}
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
};
