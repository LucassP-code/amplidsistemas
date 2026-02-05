import { Card } from '@/components/ui/card';

export function MetricCard({ title, value }: { title: string; value: string }) {
  return (
    <Card>
      <p className="text-sm text-slate-500">{title}</p>
      <p className="text-2xl font-semibold">{value}</p>
    </Card>
  );
}
