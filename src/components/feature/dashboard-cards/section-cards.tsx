import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Check, Notebook, TrendingDown, TrendingUp, TrendingUpDown, Users } from 'lucide-react';

export function SectionCards() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription className="flex items-center gap-1 ">
            <Notebook size={22} /> Total Cases
          </CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            2190
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingUp />
              +12.5%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Icreasing Case Creation <TrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">Users are actively creating cases</div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription className="flex items-center gap-1 ">
            <Users size={22} /> Agencies
          </CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            38
          </CardTitle>
          <CardAction>
            <Badge variant="outline" className="border-yellow-500 text-yellow-600">
              <TrendingUpDown className="size-4" />
              0%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Idle State
            <TrendingUpDown className="size-4" />
          </div>
          <div className="text-muted-foreground">No New agency </div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription className="flex items-center gap-1 ">
            <Users size={22} /> Active Users
          </CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            4096
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingUp />
              +2.5%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            User adding in RMS <TrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">New users created in this month</div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription className="flex items-center gap-1 ">
            <Check size={22} /> Request resolved
          </CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            1450
          </CardTitle>
          <CardAction>
            <Badge variant="outline" className="border-red-500 text-red-600">
              <TrendingDown className="text-red-500" />
              -24.5%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Resolve is slowing down <TrendingDown className="size-4" />
          </div>
          <div className="text-muted-foreground">Significantly reduced the case resolvation</div>
        </CardFooter>
      </Card>
    </div>
  );
}
