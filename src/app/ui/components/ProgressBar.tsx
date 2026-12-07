interface ProgressBarProps {
  value: number;
  max: number;
}

export default function ProgressBar({ value, max }: ProgressBarProps) {
  return (
    <progress
      max={max}
      value={value}
      className="progress-bar"
      aria-label="Quiz progress"
    ></progress>
  );
}
