/**
 * Fetches an image from a URL and converts it to a base64 string.
 * NOTE: This may be blocked by CORS policy in a browser environment if the image is on a different domain.
 * A server-side proxy would be needed for a production application.
 * @param imageUrl The URL of the image to convert.
 * @returns A promise that resolves with the base64 encoded image data.
 */
export async function imageUrlToBase64(imageUrl: string): Promise<{ base64Data: string, mimeType: string }> {
  const response = await fetch(imageUrl);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64data = reader.result as string;
      // remove the "data:mimeType;base64," prefix
      const base64Data = base64data.split(',')[1];
      resolve({ base64Data, mimeType: blob.type });
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
