import { redirect } from "next/navigation";

export default function MainHome(): never {
  redirect("/about-us");
}
