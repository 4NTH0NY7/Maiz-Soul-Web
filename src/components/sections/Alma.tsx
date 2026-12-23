import type { Dictionary } from "@/i18n/dictionary";
import { AlmaStage } from "./AlmaStage";

export function Alma({ dict }: { dict: Dictionary }) {
  const t = dict.alma;
  return <AlmaStage title={t.title} p1={t.p1} p2={t.p2} caption={t.panels} />;
}
