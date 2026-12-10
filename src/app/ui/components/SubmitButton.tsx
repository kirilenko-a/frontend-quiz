interface SubmitButtonProps {
  label: string;
  disabled: boolean;
  onSubmit: () => void;
}

export default function SubmitButton({
  label,
  disabled,
  onSubmit,
}: SubmitButtonProps) {
  return (
    <button
      type="button"
      className="w-full cursor-pointer rounded-xl bg-purple-600 py-4.75 preset-4-mobile text-white disabled:cursor-not-allowed disabled:bg-[color-mix(in_srgb,var(--color-purple-600)_50%,white)]"
      disabled={disabled}
      onClick={onSubmit}
    >
      {label}
    </button>
  );
}
