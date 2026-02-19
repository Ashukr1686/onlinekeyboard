import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col items-center py-8">
      <Skeleton className="h-16 w-96 mb-8" />
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center gap-8 p-4">
        <Skeleton className="w-full h-48 rounded-lg" />
        <div className="flex flex-col gap-3 items-center">
          <div className="flex gap-3 justify-center flex-wrap">
            {[...Array(10)].map((_, i) => <Skeleton key={i} className="h-16 w-16 rounded-lg" />)}
          </div>
          <div className="flex gap-3 justify-center flex-wrap">
            {[...Array(10)].map((_, i) => <Skeleton key={i} className="h-16 w-16 rounded-lg" />)}
          </div>
          <div className="flex gap-3 justify-center flex-wrap">
            {[...Array(9)].map((_, i) => <Skeleton key={i} className="h-16 w-16 rounded-lg" />)}
          </div>
          <div className="flex gap-3 justify-center flex-wrap">
            {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-16 w-16 rounded-lg" />)}
          </div>
          <div className="flex gap-3 justify-center flex-wrap">
            {[...Array(7)].map((_, i) => <Skeleton key={i} className="h-16 w-16 rounded-lg" />)}
          </div>
          <div className="flex gap-3 justify-center flex-wrap">
            <Skeleton className="h-16 w-[500px] rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}
