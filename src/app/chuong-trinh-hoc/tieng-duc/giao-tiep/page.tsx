import ProgramPage from "@/components/ProgramPage";
import { ducGiaoTiep } from "@/data/programs/duc-giao-tiep";

export default function DucGiaoTiepPage() {
  return <ProgramPage active="tiengduc_giao_tiep" slug="duc_giao_tiep" courses={ducGiaoTiep} />;
}
