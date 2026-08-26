export const Spinner = ({ size = 24 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 50 50"
    className="animate-spin text-buy"
  >
    <circle
      cx="25" cy="25" r="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeDasharray="80 40"
      strokeLinecap="round"
    />
  </svg>
);