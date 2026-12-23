import type { ComponentProps } from "react"
import { cn } from "./cn"

type TextFieldProps = ComponentProps<"input"> & {
  /** Visible label. Use `hideLabel` only when the context makes the purpose obvious. */
  label: string
  hideLabel?: boolean
  /** light: on canvas/surface; dark: on ink sections; onBrand: on the newsletter
   *  gradient (white with ink text in light mode, dark ink with light text in dark
   *  mode, as on the live site; light-orange border on hover and focus). */
  tone?: "light" | "dark" | "onBrand"
  /** pulse: Pulse pages, purple border and focus ring (always visible, both themes). */
  accent?: "brand" | "pulse"
}

export function TextField({
  label,
  hideLabel,
  tone = "light",
  accent = "brand",
  className,
  id,
  ...props
}: TextFieldProps) {
  const fieldId = id ?? `field-${label.toLowerCase().replace(/\W+/g, "-")}`
  return (
    <div className={cn("flex w-full flex-col gap-1.5", className)}>
      <label
        htmlFor={fieldId}
        className={cn(
          "text-body-sm font-medium",
          hideLabel && "sr-only",
          tone === "dark" ? "text-on-ink" : tone === "onBrand" ? "text-on-brand" : "text-fg",
        )}
      >
        {label}
      </label>
      <input
        id={fieldId}
        className={cn(
          "h-12 w-full rounded-control border px-4 text-body transition-colors duration-200 focus:outline-none focus:ring-[0.5px] disabled:cursor-not-allowed disabled:opacity-50",
          // Focus: the border and a thin 0.5px ring take the focus colour (1.5px in all)
          accent === "pulse"
            ? "focus:border-accent-pulse focus:ring-accent-pulse"
            : tone === "onBrand"
              ? "focus:border-brand-light focus:ring-brand-light"
              : "focus:border-brand focus:ring-brand",
          tone === "dark"
            ? "border-brand bg-ink-deep text-on-ink placeholder:text-on-ink-muted hover:border-brand-hover"
            : tone === "onBrand"
              ? // white in light mode; dark field in dark mode, like the live site
                "border-white bg-white text-ink placeholder:text-[#4b5263] hover:border-brand-light dark:border-ink dark:hover:border-brand-light dark:focus:border-brand-light dark:bg-ink dark:text-on-ink dark:placeholder:text-on-ink-muted"
              : "border-border bg-surface text-fg placeholder:text-fg-subtle",
          // Hover: the border takes the accent colour (orange, or purple on Pulse), never black.
          tone === "light" && (accent === "pulse" ? "hover:border-pulse-from" : "hover:border-brand"),
          accent === "pulse" && "border-accent-pulse",
        )}
        {...props}
      />
    </div>
  )
}
