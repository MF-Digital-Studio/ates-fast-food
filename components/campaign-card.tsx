import Link from "next/link"
import React, { ReactNode } from "react"

interface CampaignCardProps {
    label: string
    headline: string
    description?: string
    cta?: {
        text: string
        href: string
    }
    variant?: "primary" | "secondary" | "accent"
    orientation?: "vertical" | "horizontal"
    icon?: ReactNode
}

export function CampaignCard({
    label,
    headline,
    description,
    cta,
    variant = "primary",
    orientation = "vertical",
    icon,
}: CampaignCardProps) {
    const variantClasses = {
        primary:
            "bg-primary text-primary-foreground border-2 border-primary",
        secondary:
            "bg-secondary text-secondary-foreground border-2 border-secondary",
        accent: "bg-accent text-accent-foreground border-2 border-accent",
    }

    const baseClasses = `
    relative overflow-hidden p-6 md:p-8 transition-all hover:shadow-xl
    ${variantClasses[variant]}
  `

    const contentClasses =
        orientation === "horizontal"
            ? "grid md:grid-cols-2 gap-6 items-center"
            : "flex flex-col gap-4"

    return (
        <div className={baseClasses}>
            {/* Decorative dots */}
            <div className="absolute top-4 right-6 w-2 h-2 rounded-full opacity-40" />
            <div className="absolute bottom-6 left-4 w-1.5 h-1.5 rounded-full opacity-30" />

            <div className={contentClasses}>
                <div className="flex flex-col gap-3">
                    {/* Label */}
                    <div className="flex items-center gap-2">
                        {icon && <span className="text-xl">{icon}</span>}
                        <span className="text-[10px] font-black tracking-[0.2em] uppercase opacity-75">
                            {label}
                        </span>
                    </div>

                    {/* Headline */}
                    <h3 className="text-2xl md:text-3xl font-black leading-tight tracking-tight">
                        {headline}
                    </h3>

                    {/* Description */}
                    {description && (
                        <p className="text-sm md:text-base leading-relaxed opacity-90 max-w-sm">
                            {description}
                        </p>
                    )}

                    {/* CTA */}
                    {cta && (
                        <div className="pt-2">
                            <Link
                                href={cta.href}
                                className="inline-flex items-center gap-2 text-[11px] font-black tracking-[0.12em] uppercase border-b-2 border-current pb-1 hover:opacity-75 transition-opacity"
                            >
                                {cta.text}
                                <span>→</span>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Optional icon display area for horizontal variant */}
                {orientation === "horizontal" && (
                    <div className="hidden md:flex items-center justify-center text-6xl opacity-20">
                        {icon}
                    </div>
                )}
            </div>
        </div>
    )
}
