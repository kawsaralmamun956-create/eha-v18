// Universal video embed parser: YouTube, Shorts, Vimeo, Google Drive, Loom, MP4, or raw Vidlify <iframe>
export function parseVideoEmbed(rawInput) {
  const input = String(rawInput || "").trim();
  if (!input) return null;

  // Raw iframe embed (e.g. Vidlify copy-embed button)
  const iframeMatch = input.match(/src=["']([^"']+)["']/i);
  if (iframeMatch && input.toLowerCase().includes("<iframe")) {
    return { type: "iframe", src: iframeMatch[1] };
  }

  // Direct MP4/WebM
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(input)) {
    return { type: "video", src: input };
  }

  // YouTube / Shorts
  const ytMatch = input.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (ytMatch) {
    return { type: "iframe", src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0` };
  }

  // Vimeo
  const vmMatch = input.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vmMatch) {
    return { type: "iframe", src: `https://player.vimeo.com/video/${vmMatch[1]}?autoplay=1` };
  }

  // Google Drive
  const gdMatch = input.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (gdMatch) {
    return { type: "iframe", src: `https://drive.google.com/file/d/${gdMatch[1]}/preview` };
  }

  // Loom
  const loomMatch = input.match(/loom\.com\/(?:share|embed)\/([A-Za-z0-9]+)/);
  if (loomMatch) {
    return { type: "iframe", src: `https://www.loom.com/embed/${loomMatch[1]}?autoplay=1` };
  }

  if (/^https?:\/\//i.test(input)) {
    return { type: "iframe", src: input };
  }
  return null;
}
