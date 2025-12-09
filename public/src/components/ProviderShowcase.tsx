import { providers } from '@/data/mockCourses';

export const ProviderShowcase = () => {
  return (
    <section className="w-full border-y bg-muted/30 py-12">
      <div className="container px-4">
        <p className="mb-8 text-center text-sm font-medium text-muted-foreground">
          SEARCH ACROSS TOP LEARNING PLATFORMS
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {providers.map((provider) => (
            <div
              key={provider.id}
              className="flex items-center gap-2 text-2xl md:text-3xl opacity-70 transition-opacity hover:opacity-100"
            >
              <span>{provider.logo}</span>
              <span className="text-sm font-semibold text-foreground md:text-base">
                {provider.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
