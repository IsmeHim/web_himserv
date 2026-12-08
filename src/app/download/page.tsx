import { getAllReleases } from "@/lib/github";
import { DownloadClient } from "@/components/DownloadClient";

export default async function DownloadPage() {
  const releases = await getAllReleases();
  return <DownloadClient releases={releases} />;
}
