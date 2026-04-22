"use client"

import Image from "next/image"
import { useState } from "react"
import { ChevronRight } from "lucide-react"
import type { MenuEntry } from "@/components/full-menu"
import { Skeleton } from "@/components/ui/skeleton"

interface MenuItemProps {
  item: MenuEntry
  onClick: () => void
}

export function MenuItem({ item, onClick }: MenuItemProps) {
  const { name, desc, price, badge, image } = item
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-border py-6 text-left first:border-t first:border-border transition-all duration-300 hover:bg-muted/45 hover:px-2 md:gap-6 md:hover:px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2"
    >
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-primary/[0.04] via-transparent to-secondary/[0.05] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[1.1rem] border border-border/50 bg-muted shadow-[0_12px_30px_-24px_rgba(30,18,12,0.65)] transition-all duration-500 group-hover:-translate-y-0.5 group-hover:border-border/80 group-hover:shadow-[0_18px_38px_-26px_rgba(30,18,12,0.7)] md:h-24 md:w-24">
        {!imageLoaded && !imageError && <Skeleton className="absolute inset-0" />}
        {!imageError ? (
          <Image
            src={image}
            alt={name}
            fill
            className={`object-cover transition-all duration-500 ${imageLoaded ? "opacity-100" : "opacity-0"} group-hover:scale-105`}
            onLoadingComplete={() => setImageLoaded(true)}
            onError={() => {
              setImageError(true)
              setImageLoaded(true)
            }}
            sizes="(max-width: 768px) 80px, 96px"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground/40">
            <span className="text-xs">—</span>
          </div>
        )}
      </div>

      <div className="relative min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-display text-lg leading-tight text-foreground transition-colors group-hover:text-primary md:text-[1.6rem] md:leading-none">
            {name}
          </h3>
          {badge && (
            <span className="bg-primary px-2.5 py-1 text-[9px] font-black tracking-[0.18em] uppercase text-primary-foreground whitespace-nowrap">
              {badge}
            </span>
          )}
        </div>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-[0.95rem]">
          {desc}
        </p>
      </div>

      <div className="relative flex items-center gap-3 self-start pl-3 md:pl-8">
        <span className="mt-0.5 whitespace-nowrap font-semibold text-primary md:text-2xl">{price}</span>
        <span className="hidden h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-background/80 text-foreground/60 transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary md:inline-flex">
          <ChevronRight className="size-4" />
        </span>
      </div>
    </button>
  )
}
