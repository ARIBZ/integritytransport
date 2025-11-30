import Link from 'next/link';
import { Icons } from '@/components/icons';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-2 text-xl font-bold text-primary',
        className
      )}
    >
      <Icons.logo className="h-6 w-6" />
      <span className="hidden sm:inline-block">Integrity logistics</span>
    </Link>
  );
}
