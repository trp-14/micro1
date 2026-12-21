import type { ReactNode } from "react";

const rows = {
  default: "border-t border-line py-[13px]",
  onInk: "border-t border-line-dark py-4 tabular-nums",
  totalOnInk:
    "border-t-[1.5px] border-white py-[22px] text-item leading-[1.55] font-semibold tabular-nums",
};

const labels = { default: "text-muted", onInk: "", totalOnInk: "" };

const values = {
  default: "font-semibold whitespace-nowrap",
  onInk: "",
  totalOnInk: "",
};

const valueTones = {
  default: "",
  payment: "text-route-dark",
  success: "text-success",
};

const valueSizes = { default: "", large: "text-[1.375rem]" };

/** Wraps DataRow items, so screen readers hear a list of labels and values. */
export function DataList({ children }: { children: ReactNode }) {
  return <dl>{children}</dl>;
}

/** One label and its value. Always place it inside a DataList. */
export function DataRow({
  label,
  value,
  variant = "default",
  valueTone = "default",
  valueSize = "default",
}: {
  label: ReactNode;
  value: ReactNode;
  variant?: keyof typeof rows;
  valueTone?: keyof typeof valueTones;
  valueSize?: keyof typeof valueSizes;
}) {
  return (
    <div className={`flex justify-between gap-5 ${rows[variant]}`}>
      <dt className={labels[variant]}>{label}</dt>
      <dd
        className={`text-right ${values[variant]} ${valueTones[valueTone]} ${valueSizes[valueSize]}`}
      >
        {value}
      </dd>
    </div>
  );
}
