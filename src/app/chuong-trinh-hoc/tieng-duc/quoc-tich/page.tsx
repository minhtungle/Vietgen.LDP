import ProgramPage from "@/components/ProgramPage";
import { ducQuocTich } from "@/data/programs/duc-quoc-tich";

export default function DucQuocTichPage() {
  return <ProgramPage active="tiengduc_quoc_tich" slug="duc_quoc_tich" courses={ducQuocTich} />;
}
