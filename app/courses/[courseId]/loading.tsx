import Skeleton from '@/components/ui/Skeleton';

export default function CourseDetailLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="animate-pulse">
        <Skeleton className="w-full h-64 md:h-96 mb-6" variant="rectangular" />
        <Skeleton className="h-10 w-3/4 mb-4" variant="text" />
        <Skeleton className="h-6 w-1/2 mb-6" variant="text" />
        <Skeleton className="h-12 w-48 mb-8" variant="rectangular" />
        <Skeleton className="h-8 w-1/4 mb-4" variant="text" />
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-4 w-full" variant="text" />
              <Skeleton className="h-4 w-5/6" variant="text" />
              <Skeleton className="h-4 w-4/6" variant="text" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

