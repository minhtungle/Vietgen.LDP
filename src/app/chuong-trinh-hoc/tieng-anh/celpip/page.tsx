import ProgramPage from "@/components/ProgramPage";
import { anhCelpip } from "@/data/programs/anh-celpip";

export default function AnhCelpipPage() {
  return <ProgramPage active="tienganh_celpip" slug="anh_celpip" courses={anhCelpip} />;
}
