/** Keep profile photos small enough for the existing JSON profile endpoint. */
export async function prepareProfilePhoto(file: File): Promise<string> {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw new Error("Choose a JPG, PNG or WebP image.");
  }
  if (file.size > 5 * 1024 * 1024) throw new Error("Choose an image smaller than 5 MB.");
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error("This image could not be opened. Try another photo.");
  });
  try {
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, 384 / Math.max(bitmap.width, bitmap.height));
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Your browser could not prepare this photo.");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.85, 0.65, 0.45]) {
      const result = canvas.toDataURL("image/jpeg", quality);
      if (result.length <= 90_000) return result;
    }
    throw new Error("Choose a simpler or smaller photo.");
  } finally {
    bitmap.close();
  }
}
