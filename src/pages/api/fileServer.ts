const fileToDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error ?? new Error('Error al leer archivo'));
    reader.readAsDataURL(file);
  });

/** Sube vía API de Next (evita CORS del PUT directo al dominio de R2). */
export const uploadFile = async (
  file: File,
  businessId: string | number,
  type: string,
) => {
  const extFromName = (name: string) => {
    const m = name.toLowerCase().match(/\.[a-z0-9]{1,8}$/);
    return m ? m[0] : '';
  };

  const dataUrl = await fileToDataUrl(file);
  const prefix = `business/${businessId}/${type}`;

  const uploadResp = await fetch('/api/r2/upload', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      data: dataUrl,
      prefix,
      contentType: file.type || 'application/octet-stream',
      ext: extFromName(file.name),
    }),
  });

  if (!uploadResp.ok) {
    const err = await uploadResp.json().catch(() => null);
    throw new Error(err?.error || 'No se pudo subir el archivo');
  }

  const { url } = await uploadResp.json();
  return { url };
};
