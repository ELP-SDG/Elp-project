import { Course } from '@/types/course';
import { Star, Clock, Award, Heart, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface CourseCardProps {
  course: Course;
  className?: string;
}

export const CourseCard = ({ course, className }: CourseCardProps) => {
  const formatDuration = (minutes?: number) => {
    if (!minutes) return null;
    const hours = Math.floor(minutes / 60);
    return `${hours}h`;
  };

  const formatPrice = () => {
    if (course.priceType === 'free') return 'Free';
    if (course.priceType === 'subscription') return `$${course.priceUsd}/mo`;
    return `$${course.priceUsd}`;
  };

  const getDifficultyColor = () => {
    switch (course.difficulty) {
      case 'beginner':
        return 'bg-success/10 text-success border-success/20';
      case 'intermediate':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'advanced':
        return 'bg-destructive/10 text-destructive border-destructive/20';
    }
  };

  return (
    <Link
      to={`/course/${course.slug}`}
      className={cn(
        'group block overflow-hidden rounded-xl border bg-card transition-all hover:shadow-lg',
        className
      )}
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 right-3">
          <Button
            size="icon"
            variant="secondary"
            className="h-8 w-8 rounded-full bg-white/90 backdrop-blur hover:bg-white"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            <Heart className="h-4 w-4" />
          </Button>
        </div>
        {course.hasCertificate && (
          <div className="absolute bottom-3 left-3">
            <Badge variant="secondary" className="bg-white/90 backdrop-blur">
              <Award className="mr-1 h-3 w-3" />
              Certificate
            </Badge>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="mb-2 flex items-center gap-2">
          <span className="text-lg">{course.provider.logo}</span>
          <span className="text-xs font-medium text-muted-foreground">
            {course.provider.name}
          </span>
          <Badge variant="outline" className={cn('ml-auto text-xs', getDifficultyColor())}>
            {course.difficulty}
          </Badge>
        </div>

        <h3 className="mb-2 line-clamp-2 font-semibold text-card-foreground group-hover:text-primary transition-colors">
          {course.title}
        </h3>

        <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">
          {course.descriptionShort}
        </p>

        <div className="mb-3 flex flex-wrap gap-2">
          {course.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-warning text-warning" />
            <span className="font-medium text-foreground">{course.rating}</span>
            <span>({course.ratingCount.toLocaleString()})</span>
          </div>
          {course.durationMinutes && (
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{formatDuration(course.durationMinutes)}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{(course.enrollmentCount / 1000).toFixed(0)}K</span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between border-t pt-3">
          <span
            className={cn(
              'text-lg font-bold',
              course.priceType === 'free' ? 'text-success' : 'text-foreground'
            )}
          >
            {formatPrice()}
          </span>
          <Button variant="ghost" size="sm" className="text-primary">
            View Course
          </Button>
        </div>
      </div>
    </Link>
  );
};
