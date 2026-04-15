const urlToFile = async (
  url: string,
  filename?: string,
  mimeType?: string
): Promise<File> => {
  const response = await fetch(url);
  const blob = await response.blob();
  return new File([blob], filename || "image.png", { type: mimeType || "image/png" });
};

export default urlToFile;
