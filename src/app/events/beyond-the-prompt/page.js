import { getCloudinaryFolderImages } from "@/lib/cloudinary";
import { BTP_FALLBACK_IMAGES } from "@/constants/beyondThePrompt";
import { BeyondThePromptClient } from "./BeyondThePromptClient";

export const metadata = {
  title: "Beyond the Prompt | ACM Student Chapter VIT Bhopal",
  description:
    "Post-event showcase for Beyond the Prompt — a two-day MCP workshop and offline Agentic AI hackathon by ACM VIT Bhopal × EVAM Labs.",
};

export default async function BeyondThePromptPage() {
  const allImages = await getCloudinaryFolderImages(
    "beyond-the-prompt",
    BTP_FALLBACK_IMAGES
  );

  // Skip the first 15 setup/early shots as requested
  const images = allImages.length > 15 ? allImages.slice(15) : allImages;

  return <BeyondThePromptClient images={images} />;
}
