import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn('rounded px-2 py-1 text-xs font-medium bg-slate-100', className)} {...props} />;
}
