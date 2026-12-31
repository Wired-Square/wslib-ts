/** Saves `content` as a download called `name`, of the MIME type `type`. */
export function saveFile(name: string, content: BlobPart, type: string): void {
  const url = URL.createObjectURL(new Blob([content], { type }));
  // Late, in case a browser has not read the URL by the time the click returns.
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
}
