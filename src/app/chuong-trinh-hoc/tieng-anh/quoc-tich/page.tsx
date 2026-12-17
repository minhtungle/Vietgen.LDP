import ProgramPage from "@/components/ProgramPage";
import { anhQuocTich } from "@/data/programs/anh-quoc-tich";

export default function AnhQuocTichPage() {
  return <ProgramPage active="tienganh_quoc_tich" slug="anh_quoc_tich" courses={anhQuocTich} />;
}
