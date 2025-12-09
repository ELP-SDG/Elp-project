import { useParams, Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { mockCourses } from '@/data/mockCourses';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Star,
  Clock,
  Award,
  Heart,
  Share2,
  Users,
  Globe,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  ArrowLeft,
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { CourseCard } from '@/components/CourseCard';

export default function CourseDetail() {
  const { slug } = useParams();
  const course = mockCourses.find((c) => c.slug === slug);

  if (!course) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold">Course Not Found</h1>
            <Link to="/">
              <Button>Go Home</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedCourses = mockCourses
    .filter(
      (c) =>
        c.id !== course.id &&
        (c.categories.some((cat) => course.categories.includes(cat)) ||
          c.provider.id === course.provider.id)
    )
    .slice(0, 4);

  const formatDuration = (minutes?: number) => {
    if (!minutes) return null;
    const hours = Math.floor(minutes / 60);
    return `${hours} hours`;
  };

  const formatPrice = () => {
    if (course.priceType === 'free') return 'Free';
    if (course.priceType === 'subscription') return `$${course.priceUsd}/month`;
    return `$${course.priceUsd}`;
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="relative h-[300px] overflow-hidden bg-gradient-hero">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${course.thumbnail})` }}
          />
          <div className="container relative z-10 flex h-full flex-col justify-center px-4 text-white">
            <Link to="/search" className="mb-4 inline-flex items-center gap-2 text-sm hover:underline">
              <ArrowLeft className="h-4 w-4" />
              Back to search
            </Link>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">{course.provider.logo}</span>
              <span className="text-sm font-medium">{course.provider.name}</span>
            </div>
            <h1 className="mb-4 max-w-4xl text-3xl font-bold md:text-4xl lg:text-5xl">
              {course.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Star className="h-5 w-5 fill-warning text-warning" />
                <span className="font-bold">{course.rating}</span>
                <span className="text-white/80">
                  ({course.ratingCount.toLocaleString()} reviews)
                </span>
              </div>
              <Separator orientation="vertical" className="h-4 bg-white/30" />
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{course.enrollmentCount.toLocaleString()} students</span>
              </div>
              {course.durationMinutes && (
                <>
                  <Separator orientation="vertical" className="h-4 bg-white/30" />
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{formatDuration(course.durationMinutes)}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="container px-4 py-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="w-full justify-start">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="syllabus">Syllabus</TabsTrigger>
                  <TabsTrigger value="instructor">Instructor</TabsTrigger>
                  <TabsTrigger value="reviews">Reviews</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-6 space-y-6">
                  <div>
                    <h2 className="mb-4 text-2xl font-bold">About This Course</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {course.descriptionFull}
                    </p>
                  </div>

                  {course.whatYouLearn && (
                    <div>
                      <h2 className="mb-4 text-2xl font-bold">What You'll Learn</h2>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {course.whatYouLearn.map((item, index) => (
                          <div key={index} className="flex gap-3">
                            <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-success" />
                            <span className="text-sm">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {course.prerequisites && course.prerequisites.length > 0 && (
                    <div>
                      <h2 className="mb-4 text-2xl font-bold">Prerequisites</h2>
                      <ul className="space-y-2">
                        {course.prerequisites.map((prereq, index) => (
                          <li key={index} className="flex gap-2 text-sm text-muted-foreground">
                            <span>•</span>
                            <span>{prereq}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {course.targetAudience && course.targetAudience.length > 0 && (
                    <div>
                      <h2 className="mb-4 text-2xl font-bold">Who This Course Is For</h2>
                      <ul className="space-y-2">
                        {course.targetAudience.map((audience, index) => (
                          <li key={index} className="flex gap-2 text-sm text-muted-foreground">
                            <span>•</span>
                            <span>{audience}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <h2 className="mb-4 text-2xl font-bold">Skills You'll Gain</h2>
                    <div className="flex flex-wrap gap-2">
                      {course.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-sm">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="syllabus" className="mt-6">
                  <h2 className="mb-4 text-2xl font-bold">Course Syllabus</h2>
                  <p className="text-muted-foreground mb-6">
                    Detailed syllabus coming soon. Visit the course on {course.provider.name} for complete curriculum information.
                  </p>
                </TabsContent>

                <TabsContent value="instructor" className="mt-6">
                  <h2 className="mb-4 text-2xl font-bold">Instructor</h2>
                  {course.instructors.map((instructor) => (
                    <div key={instructor.id} className="flex gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-3xl">
                        {instructor.avatar || instructor.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">{instructor.name}</h3>
                        {instructor.rating && (
                          <div className="mt-1 flex items-center gap-1 text-sm">
                            <Star className="h-4 w-4 fill-warning text-warning" />
                            <span className="font-medium">{instructor.rating}</span>
                            <span className="text-muted-foreground">Instructor Rating</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="reviews" className="mt-6">
                  <h2 className="mb-4 text-2xl font-bold">Student Reviews</h2>
                  <div className="mb-6 flex items-center gap-4">
                    <div className="text-center">
                      <div className="text-5xl font-bold">{course.rating}</div>
                      <div className="mt-2 flex justify-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-5 w-5 fill-warning text-warning"
                          />
                        ))}
                      </div>
                      <div className="mt-1 text-sm text-muted-foreground">
                        {course.ratingCount.toLocaleString()} ratings
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground">
                    Visit the course on {course.provider.name} to read detailed reviews from students.
                  </p>
                </TabsContent>
              </Tabs>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                <div className="overflow-hidden rounded-xl border bg-card">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="aspect-video w-full object-cover"
                  />
                  <div className="p-6">
                    <div className="mb-4 text-3xl font-bold">{formatPrice()}</div>
                    
                    <Button className="w-full mb-3 bg-accent hover:bg-accent-hover" size="lg" asChild>
                      <a href={course.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Go to Course
                      </a>
                    </Button>
                    
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1">
                        <Heart className="mr-2 h-4 w-4" />
                        Wishlist
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <Share2 className="mr-2 h-4 w-4" />
                        Share
                      </Button>
                    </div>

                    <Separator className="my-4" />

                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-3">
                        <Globe className="h-5 w-5 text-muted-foreground" />
                        <span>Language: {course.language}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <BookOpen className="h-5 w-5 text-muted-foreground" />
                        <span>Level: {course.difficulty}</span>
                      </div>
                      {course.hasCertificate && (
                        <div className="flex items-center gap-3">
                          <Award className="h-5 w-5 text-muted-foreground" />
                          <span>Certificate included</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border bg-card p-6">
                  <h3 className="mb-3 font-semibold">Available On</h3>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-2xl">{course.provider.logo}</span>
                    <div>
                      <div className="font-medium">{course.provider.name}</div>
                      <a
                        href={course.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        View on platform
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {relatedCourses.length > 0 && (
            <div className="mt-16">
              <h2 className="mb-6 text-2xl font-bold">Related Courses</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {relatedCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
