import React from "react"

interface StatBlockProps {
    value: string
    label: string
    variant?: "primary" | "secondary" | "accent"
}

function StatBlock({ value, label, variant = "primary" }: StatBlockProps) {
    const variantClasses = {
        primary: "border-primary text-primary",
        secondary: "border-secondary text-secondary",
        accent: "border-accent text-accent",
    }

    return (
        <div className="flex flex-col items-center gap-2">
            <div
                className={`
          w-24 h-24 md:w-32 md:h-32 rounded-full border-3
          flex items-center justify-center
          ${variantClasses[variant]}
        `}
            >
                <span className="text-3xl md:text-4xl font-black text-center">
                    {value}
                </span>
            </div>
            <p className="text-xs md:text-sm font-bold tracking-[0.08em] uppercase text-center max-w-24">
                {label}
            </p>
        </div>
    )
}

interface SocialProofBlockProps {
    stats: {
        value: string
        label: string
    }[]
    variant?: "primary" | "secondary" | "accent"
}

export function SocialProofBlock({
    stats,
    variant = "primary",
}: SocialProofBlockProps) {
    return (
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 py-8 md:py-12">
            {stats.map((stat, idx) => (
                <StatBlock key={idx} {...stat} variant={variant} />
            ))}
        </div>
    )
}

export function StatBlockGrid({
    stats,
    title,
}: {
    stats: { value: string; label: string }[]
    title?: string
}) {
    return (
        <section className="py-16 md:py-24 bg-card">
            <div className="max-w-7xl mx-auto px-5 md:px-8">
                {title && (
                    <h2 className="text-4xl md:text-5xl font-black text-center mb-12 tracking-tight">
                        {title}
                    </h2>
                )}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-3">
                            <div className="w-20 h-20 md:w-28 md:h-28 rounded-full border-2 border-primary flex items-center justify-center">
                                <span className="text-2xl md:text-3xl font-black text-primary text-center">
                                    {stat.value}
                                </span>
                            </div>
                            <p className="text-[10px] md:text-xs font-bold tracking-[0.1em] uppercase text-center leading-tight">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
