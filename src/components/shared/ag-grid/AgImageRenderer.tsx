import Image from 'next/image';

// Image renderer component
export const AgImageRenderer = ({ data }: any) => {
  return (
    <div className="flex justify-center items-center h-full">
      <Image
        src={data.image}
        alt="Panjabi"
        width={60}
        height={60}
        className="rounded object-cover"
        onError={(e) => {
          // Fallback if image fails to load
          (e.target as HTMLImageElement).src =
            'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yMCAyOEMxNi42ODYzIDI4IDE0IDI1LjMxMzcgMTQgMjJDMTQgMTguNjg2MyAxNi42ODYzIDE2IDIwIDE2QzIzLjMxMzcgMTYgMjYgMTguNjg2MyAyNiAyMkMyNiAyNS4zMTM3IDIzLjMxMzcgMjggMjAgMjhaTTIwIDEwQzE3Ljc5MDkgMTAgMTYgMTEuNzkwOSAxNiAxNEMxNiAxNi4yMDkxIDE3Ljc5MDkgMTggMjAgMThDMjIuMjA5MSAxOCAyNCAxNi4yMDkxIDI0IDE0QzI0IDExLjc5MDkgMjIuMjA5MSAxMCAyMCAxMFoiIGZpbGw9IiM5Q0EwQTYiLz4KPC9zdmc+';
        }}
        unoptimized
      />
    </div>
  );
};
