/**
 * Server-side Cloudinary folder loader.
 * Fetches images from a Cloudinary asset folder using the Admin API (with 1-hour ISR caching)
 * and injects automatic WebP/AVIF + quality + width optimization parameters into every URL.
 */

function optimizeCloudinaryUrl(secureUrl, width) {
  if (!secureUrl || !secureUrl.includes("/upload/")) return secureUrl;
  return secureUrl.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`);
}

export async function getCloudinaryFolderImages(folder, fallbackImages = []) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    return fallbackImages;
  }

  try {
    const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString("base64");
    const url = `https://api.cloudinary.com/v1_1/${cloudName}/resources/by_asset_folder?asset_folder=${encodeURIComponent(
      folder
    )}&max_results=100`;

    const res = await fetch(url, {
      headers: { Authorization: `Basic ${auth}` },
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return fallbackImages;
    }

    const data = await res.json();
    const resources = Array.isArray(data.resources) ? data.resources : [];

    if (resources.length === 0) {
      return fallbackImages;
    }

    return resources
      .filter((item) => item.resource_type === "image" && item.secure_url)
      .sort((a, b) =>
        (a.public_id || "").localeCompare(b.public_id || "", undefined, {
          numeric: true,
        })
      )
      .map((item, idx) => ({
        id: item.asset_id || item.public_id || `${folder}-${idx}`,
        publicId: item.public_id,
        thumbUrl: optimizeCloudinaryUrl(item.secure_url, 900),
        fullUrl: optimizeCloudinaryUrl(item.secure_url, 1800),
        width: item.width || 1600,
        height: item.height || 1067,
        alt: `Beyond the Prompt — Photo ${String(idx + 1).padStart(2, "0")}`,
      }));
  } catch {
    return fallbackImages;
  }
}
