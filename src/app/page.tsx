import { redirect } from "next/navigation";
import { INVESTORS_PATH } from "@/config/routes";

export default function HomePage() {
  redirect(INVESTORS_PATH);
}
