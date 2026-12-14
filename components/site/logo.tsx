import Image from 'next/image'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    // The source artwork is a square with wide white margins; the scaled
    // object-cover crops it to the mark, and multiply drops the white backdrop.
    <span
      className={cn(
        'relative block h-12 w-[58px] overflow-hidden',
        className,
      )}
    >
      <Image
        src="/UpsowLogo.jpeg"
        alt="Upsow"
        fill
        priority
        sizes="120px"
        className="scale-[1.4] object-cover mix-blend-multiply brightness-105"
      />
    </span>
  )
}
