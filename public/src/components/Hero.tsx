import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export const Hero = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <section className="relative w-full bg-gradient-hero py-20 md:py-32">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-10" />
      
      <div className="container relative z-10 px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Discover Your Next
            <span className="block text-secondary">Learning Adventure</span>
          </h1>
          
          <p className="mb-10 text-lg text-white/90 md:text-xl">
            Search 10,000+ courses across Coursera, edX, Udemy, and more.
            Find the perfect course for your goals.
          </p>

          <form onSubmit={handleSearch} className="mx-auto max-w-2xl">
            <div className="flex gap-2 rounded-lg bg-white p-2 shadow-xl">
              <Input
                type="text"
                placeholder="Search for courses, topics, or skills..."
                className="flex-1 border-0 bg-transparent text-base focus-visible:ring-0 focus-visible:ring-offset-0"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button type="submit" size="lg" className="bg-accent hover:bg-accent-hover">
                <Search className="mr-2 h-5 w-5" />
                Search
              </Button>
            </div>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-white/80">
            <span>Popular:</span>
            {['Python', 'Web Development', 'Data Science', 'UX Design', 'Machine Learning'].map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  setSearchQuery(tag);
                  navigate(`/search?q=${encodeURIComponent(tag)}`);
                }}
                className="rounded-full bg-white/10 px-4 py-1.5 backdrop-blur transition-colors hover:bg-white/20"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
