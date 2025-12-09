import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CourseCard } from '@/components/CourseCard';
import { mockCourses, providers, categories } from '@/data/mockCourses';
import { Course, SearchFilters } from '@/types/course';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search as SearchIcon, SlidersHorizontal, X } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [filteredCourses, setFilteredCourses] = useState<Course[]>(mockCourses);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [sortBy, setSortBy] = useState('relevance');

  useEffect(() => {
    const query = searchParams.get('q') || '';
    const category = searchParams.get('category');
    setSearchQuery(query);
    
    let filtered = mockCourses;

    if (query) {
      filtered = filtered.filter(
        (course) =>
          course.title.toLowerCase().includes(query.toLowerCase()) ||
          course.descriptionShort.toLowerCase().includes(query.toLowerCase()) ||
          course.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase()))
      );
    }

    if (category) {
      filtered = filtered.filter((course) =>
        course.categories.some((cat) => cat.toLowerCase().includes(category.toLowerCase()))
      );
    }

    // Apply filters
    if (filters.priceType?.includes('free')) {
      filtered = filtered.filter((course) => course.priceType === 'free');
    }

    if (filters.difficulty?.length) {
      filtered = filtered.filter((course) =>
        filters.difficulty?.includes(course.difficulty)
      );
    }

    if (filters.hasCertificate) {
      filtered = filtered.filter((course) => course.hasCertificate);
    }

    if (filters.providers?.length) {
      filtered = filtered.filter((course) =>
        filters.providers?.includes(course.provider.slug)
      );
    }

    // Sort
    if (sortBy === 'rating') {
      filtered = [...filtered].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'popular') {
      filtered = [...filtered].sort((a, b) => b.enrollmentCount - a.enrollmentCount);
    } else if (sortBy === 'newest') {
      filtered = [...filtered].sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
    }

    setFilteredCourses(filtered);
  }, [searchParams, filters, sortBy]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ q: searchQuery });
  };

  const toggleFilter = (key: keyof SearchFilters, value: any) => {
    setFilters((prev) => {
      const currentValue = prev[key] as any[];
      if (currentValue && Array.isArray(currentValue)) {
        const newValue = currentValue.includes(value)
          ? currentValue.filter((v) => v !== value)
          : [...currentValue, value];
        return { ...prev, [key]: newValue };
      } else if (key === 'priceType' || key === 'difficulty' || key === 'providers' || key === 'contentType' || key === 'categories' || key === 'language') {
        return { ...prev, [key]: [value] };
      }
      return { ...prev, [key]: value };
    });
  };

  const clearFilters = () => {
    setFilters({});
  };

  const FilterSection = () => (
    <div className="space-y-6">
      <div>
        <h3 className="mb-3 font-semibold">Price Type</h3>
        <div className="space-y-2">
          {['free', 'one_time', 'subscription'].map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox
                id={`price-${type}`}
                checked={filters.priceType?.includes(type as any)}
                onCheckedChange={() => toggleFilter('priceType', type)}
              />
              <Label htmlFor={`price-${type}`} className="text-sm capitalize cursor-pointer">
                {type.replace('_', ' ')}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="mb-3 font-semibold">Difficulty</h3>
        <div className="space-y-2">
          {['beginner', 'intermediate', 'advanced'].map((level) => (
            <div key={level} className="flex items-center space-x-2">
              <Checkbox
                id={`difficulty-${level}`}
                checked={filters.difficulty?.includes(level as any)}
                onCheckedChange={() => toggleFilter('difficulty', level)}
              />
              <Label htmlFor={`difficulty-${level}`} className="text-sm capitalize cursor-pointer">
                {level}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="mb-3 font-semibold">Platform</h3>
        <div className="space-y-2">
          {providers.slice(0, 6).map((provider) => (
            <div key={provider.id} className="flex items-center space-x-2">
              <Checkbox
                id={`provider-${provider.slug}`}
                checked={filters.providers?.includes(provider.slug)}
                onCheckedChange={() => toggleFilter('providers', provider.slug)}
              />
              <Label htmlFor={`provider-${provider.slug}`} className="text-sm cursor-pointer">
                {provider.logo} {provider.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="certificate"
            checked={filters.hasCertificate || false}
            onCheckedChange={(checked) =>
              setFilters((prev) => ({ ...prev, hasCertificate: checked as boolean }))
            }
          />
          <Label htmlFor="certificate" className="text-sm cursor-pointer">
            Certificate Available
          </Label>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="border-b bg-muted/30 py-6">
          <div className="container px-4">
            <form onSubmit={handleSearch} className="mx-auto max-w-2xl">
              <div className="flex gap-2 rounded-lg border bg-card p-2 shadow-sm">
                <Input
                  type="text"
                  placeholder="Search for courses..."
                  className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Button type="submit" className="bg-accent hover:bg-accent-hover">
                  <SearchIcon className="mr-2 h-4 w-4" />
                  Search
                </Button>
              </div>
            </form>
          </div>
        </div>

        <div className="container px-4 py-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">
                {searchQuery ? `Results for "${searchQuery}"` : 'All Courses'}
              </h1>
              <p className="text-sm text-muted-foreground">
                {filteredCourses.length} courses found
              </p>
            </div>

            <div className="flex items-center gap-4">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden">
                    <SlidersHorizontal className="mr-2 h-4 w-4" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <FilterSection />
                  </div>
                </SheetContent>
              </Sheet>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {Object.keys(filters).length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground">Active filters:</span>
              {filters.priceType?.map((type) => (
                <Badge key={type} variant="secondary">
                  {type}
                  <button
                    onClick={() => toggleFilter('priceType', type)}
                    className="ml-1 hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
              {filters.difficulty?.map((level) => (
                <Badge key={level} variant="secondary">
                  {level}
                  <button
                    onClick={() => toggleFilter('difficulty', level)}
                    className="ml-1 hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear all
              </Button>
            </div>
          )}

          <div className="flex gap-8">
            <aside className="hidden w-64 shrink-0 lg:block">
              <div className="sticky top-24 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold">Filters</h2>
                  {Object.keys(filters).length > 0 && (
                    <Button variant="ghost" size="sm" onClick={clearFilters}>
                      Clear
                    </Button>
                  )}
                </div>
                <FilterSection />
              </div>
            </aside>

            <div className="flex-1">
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>

              {filteredCourses.length === 0 && (
                <div className="py-16 text-center">
                  <p className="mb-4 text-lg font-medium">No courses found</p>
                  <p className="text-muted-foreground">
                    Try adjusting your filters or search query
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
