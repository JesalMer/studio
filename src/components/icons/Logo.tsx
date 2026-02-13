import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 150 25"
      className={cn("h-6 w-auto text-primary", className)}
      aria-label="Apex Commerce Logo"
    >
      <title>Apex Commerce</title>
      <path
        d="M0 25L7.5 0L15 25H11.25L9.375 19.375H5.625L3.75 25H0ZM6.5625 15.625H8.4375L7.5 12.5L6.5625 15.625Z"
        fill="currentColor"
      />
      <text
        x="20"
        y="18.75"
        fontFamily="inherit"
        fontSize="20"
        fontWeight="bold"
        fill="currentColor"
      >
        pex Commerce
      </text>
    </svg>
  )
}
