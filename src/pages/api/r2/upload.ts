import type { NextApiRequest, NextApiResponse } from 'next';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';

type OkBody = { url: string; key: string };
type ErrBody = { error: string };

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '12mb',
    },
  },
};

const requiredEnv = (name: string) => {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env: ${name}`);
  return v;
};

const getClient = () => {
  const accountId = requiredEnv('R2_ACCOUNT_ID');
  const accessKeyId = requiredEnv('R2_ACCESS_KEY_ID');
  const secretAccessKey = requiredEnv('R2_SECRET_ACCESS_KEY');

  return new S3Client({
    region: 'auto',
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId, secretAccessKey },
  });
};

function decodeBase64(data: string): Buffer {
  const raw = data.includes(',') ? data.split(',')[1] : data;
  return Buffer.from(raw, 'base64');
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<OkBody | ErrBody>,
) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const bucket = requiredEnv('R2_BUCKET');
    const publicBaseUrl = requiredEnv('R2_PUBLIC_BASE_URL').replace(/\/+$/, '');

    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const data = String(body?.data || '');
    const contentType = String(body?.contentType || 'application/octet-stream');
    const prefix = String(body?.prefix || 'uploads');
    const ext = String(body?.ext || '');

    if (!data) {
      res.status(400).json({ error: 'Archivo vacío' });
      return;
    }
    if (!/^[a-z0-9/_-]{1,80}$/i.test(prefix)) {
      res.status(400).json({ error: 'prefix inválido' });
      return;
    }
    if (ext && !/^\.[a-z0-9]{1,8}$/i.test(ext)) {
      res.status(400).json({ error: 'ext inválida' });
      return;
    }

    const buffer = decodeBase64(data);
    if (buffer.length === 0) {
      res.status(400).json({ error: 'No se pudo leer el archivo' });
      return;
    }
    if (buffer.length > 12 * 1024 * 1024) {
      res.status(400).json({ error: 'Archivo demasiado grande (máx. 12 MB)' });
      return;
    }

    const key = `${prefix}/${crypto.randomUUID()}${ext}`;
    const client = getClient();

    await client.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: buffer,
        ContentType: contentType,
      }),
    );

    const publicUrl = `${publicBaseUrl}/${key}`;
    res.status(200).json({ url: publicUrl, key });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Error al subir';
    res.status(500).json({ error: msg });
  }
}
