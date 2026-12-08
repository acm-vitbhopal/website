import { getCloudinaryFolderImages } from "@/lib/cloudinary";
import { BTP_FALLBACK_IMAGES } from "@/constants/beyondThePrompt";
import { GalleryClient } from "./GalleryClient";

export const metadata = {
  title: "Gallery | ACM Student Chapter VIT Bhopal",
  description:
    "Photo archive of ACM Student Chapter VIT Bhopal events, starting with Beyond the Prompt 2026.",
};

export default async function GalleryPage() {
  const beyondThePromptImages = await getCloudinaryFolderImages(
    "beyond-the-prompt",
    BTP_FALLBACK_IMAGES
  );

  const collections = [
    {
      id: "beyond-the-prompt",
      title: "Beyond the Prompt · Sep 2026",
      images: beyondThePromptImages,
    },
  ];

  return <GalleryClient collections={collections} />;
}
