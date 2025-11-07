import { Skeleton } from '../ui';

interface AgGridTableSkeletonProps {
  rows?: number;
  columns?: number;
}

export const AgGridTableSkeleton = ({ rows = 10, columns = 5 }: AgGridTableSkeletonProps) => {
  return (
    <div className="w-full border border-grid-border rounded-lg overflow-hidden bg-card border-[#E1E1E2]">
      <div className="flex border-b border-grid-border bg-grid-header border-[#E1E1E2]">
        {Array.from({ length: columns }).map((_, i) => (
          <div
            key={i}
            className="flex-1 p-6 border-r border-grid-border border-[#E1E1E2] last:border-r-0"
          >
            <Skeleton className="h-5 w-3/4" />
          </div>
        ))}
      </div>

      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div
          key={rowIndex}
          className="flex border-b border-grid-border last:border-b-0 hover:bg-grid-row-hover transition-colors border-[#E1E1E2]"
        >
          {Array.from({ length: columns }).map((_, colIndex) => (
            <div
              key={colIndex}
              className="flex-1 p-6 border-r border-grid-border border-[#E1E1E2] last:border-r-0"
            >
              <Skeleton className="h-4 w-full" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
