import Skeleton from '@/components/ui/Skeleton';

export default function VideoPlayerLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 animate-pulse">
          <Skeleton className="w-full aspect-video mb-6" variant="rectangular" />
          <Skeleton className="h-8 w-3/4 mb-2" variant="text" />
          <Skeleton className="h-4 w-full mb-2" variant="text" />
          <Skeleton className="h-4 w-5/6" variant="text" />
        </div>
        <div className="lg:col-span-1 animate-pulse">
          <Skeleton className="h-6 w-1/2 mb-4" variant="text" />
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-12 w-full" variant="rectangular" />
                <Skeleton className="h-3 w-1/3" variant="text" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

