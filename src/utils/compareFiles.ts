export const compareFiles = async (file1: File, file2: File) => {
  const readFile = (file: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const [content1, content2] = await Promise.all([
    readFile(file1),
    readFile(file2),
  ]);

  return content1 === content2;
};