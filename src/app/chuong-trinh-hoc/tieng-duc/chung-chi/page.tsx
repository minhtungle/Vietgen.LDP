import ProgramPage from "@/components/ProgramPage";
import { ducChungChi } from "@/data/programs/duc-chung-chi";

export default function DucChungChiPage() {
  return <ProgramPage active="tiengduc_chung_chi" slug="duc_chung_chi" courses={ducChungChi} />;
}
