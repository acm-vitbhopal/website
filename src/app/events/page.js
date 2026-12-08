import { getCloudinaryFolderImages } from "@/lib/cloudinary";
import { BTP_FALLBACK_IMAGES } from "@/constants/beyondThePrompt";
import { EventsClient } from "./EventsClient";

export default async function EventsPage() {
  const allImages = await getCloudinaryFolderImages(
    "beyond-the-prompt",
    BTP_FALLBACK_IMAGES
  );

  const heroImages =
    allImages.length > 15 ? allImages.slice(15, 25) : allImages;

  return <EventsClient heroImages={heroImages} />;
}
