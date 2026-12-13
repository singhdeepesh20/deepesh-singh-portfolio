import { STATUS } from "@/lib/evidence";

export default function Status({ value }) {
  const s = STATUS[value];
  return <span className={`status ${s.className}`} title={s.note}>{s.label}</span>;
}
