export const importWithFallback = async function (cdnUrl, path) {
  try {
    return await import(cdnUrl);
  } catch {
    return await import(path);
  }
}
