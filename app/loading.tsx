import Skeleton from '@/components/ui/Skeleton';

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="animate-pulse">
        <Skeleton className="h-8 w-1/4 mb-4" variant="text" />
        <Skeleton className="h-4 w-1/2 mb-8" variant="text" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="w-full aspect-video" variant="rectangular" />
              <Skeleton className="h-6 w-3/4" variant="text" />
              <Skeleton className="h-4 w-1/2" variant="text" />
              <Skeleton className="h-3 w-1/3" variant="text" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

