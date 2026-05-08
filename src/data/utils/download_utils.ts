import { baseUrl } from "../../config/constant";

export const downloadFile = (filename: string, downloadName: string) => {
  const link = document.createElement("a");
  const url = `${baseUrl}/${filename}`;
  link.href = url;
  fetch(url)
    .then((response) => response.blob())
    .then((blob) => {
      const link = document.createElement("a");
      const blobUrl = window.URL.createObjectURL(blob);

      link.href = blobUrl;
      link.setAttribute("download", downloadName);

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    })
    .catch((error) => console.error("Download error:", error));
};

export const downloadFileReport = (filename: string, downloadName: string) => {
  const link = document.createElement("a");
  const url = `${baseUrl}/${filename}`;
  link.href = url;
  link.setAttribute("download", downloadName);

  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

export const openFile = (filename: string) => {
  const link = document.createElement("a");
  const fileUrl = `${baseUrl}/${filename}`;
  link.href = fileUrl;
  window.open(fileUrl, "_blank");
};

export const downloadFileWithoutEndpoint = (
  filename: string,
  downloadName: string
) => {
  const link = document.createElement("a");
  const url = `${filename}`;
  link.href = url;
  fetch(url)
    .then((response) => response.blob())
    .then((blob) => {
      const link = document.createElement("a");
      const blobUrl = window.URL.createObjectURL(blob);

      link.href = blobUrl;
      link.setAttribute("download", downloadName);

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    })
    .catch((error) => console.error("Download error:", error));
};
