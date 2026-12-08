import { getLatestRelease } from "@/lib/github";
import { HomeClient } from "@/components/HomeClient";

export default async function HomePage() {
  const latest = await getLatestRelease();
  return <HomeClient latest={latest} />;
}
