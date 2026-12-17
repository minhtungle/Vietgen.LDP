import ProgramPage from "@/components/ProgramPage";
import { anhGiaoTiep } from "@/data/programs/anh-giao-tiep";

export default function AnhGiaoTiepPage() {
  return <ProgramPage active="tienganh_giao_tiep" slug="anh_giao_tiep" courses={anhGiaoTiep} />;
}
