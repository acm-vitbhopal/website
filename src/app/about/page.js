import { getCloudinaryFolderImages } from "@/lib/cloudinary";
import { BTP_FALLBACK_IMAGES } from "@/constants/beyondThePrompt";
import { AboutClient } from "./AboutClient";

export const metadata = {
  title: "About | ACM Student Chapter VIT Bhopal",
  description:
    "Learn what ACM is globally and how the ACM Student Chapter at VIT Bhopal brings hands-on engineering, hackathons, and student research to campus.",
};

export default async function AboutPage() {
  const allImages = await getCloudinaryFolderImages(
    "beyond-the-prompt",
    BTP_FALLBACK_IMAGES
  );

  const photos = allImages.length > 15 ? allImages.slice(15, 18) : allImages;

  return <AboutClient photos={photos} />;
}
