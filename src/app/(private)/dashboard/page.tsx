'use client';

import { ChartAreaInteractive } from '@/components/feature/dashboard-cards/chart-area-interactive';
import { ChartPieInteractive } from '@/components/feature/dashboard-cards/chart-pie-iteractive';
import { DataTable } from '@/components/feature/dashboard-cards/data-table';
import { SectionCards } from '@/components/feature/dashboard-cards/section-cards';
import data from './data.json';

function Dashboard() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
          <SectionCards />
          {/* <div className="px-4 lg:px-6">
            <ChartAreaInteractive />
            <ChartPieInteractive />
          </div> */}
          <div className="px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-6 gap-4">
            <div className="lg:col-span-4 flex flex-col justify-end">
              {' '}
              {/* Push content to bottom */}
              <ChartAreaInteractive />
            </div>
            <div className="lg:col-span-2 flex flex-col justify-end">
              {' '}
              {/* Push content to bottom */}
              <ChartPieInteractive />
            </div>
          </div>
          <DataTable data={data} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
