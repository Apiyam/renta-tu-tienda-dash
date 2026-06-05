/**
 * Presign para subida directa desde el navegador.
 * Requiere CORS en el bucket R2. Preferir /api/r2/upload (proxy en servidor).
 */
import type { NextApiRequest, NextApiResponse } from "next";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

type OkBody = {
  uploadUrl: string;
  publicUrl: string;
  key: string;
};

type ErrBody = { error: string };

const requiredEnv = (name: string) => {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env: ${name}`);
  return v;
};

const getClient = () => {
  const accountId = requiredEnv("R2_ACCOUNT_ID");
  const accessKeyId = requiredEnv("R2_ACCESS_KEY_ID");
  const secretAccessKey = requiredEnv("R2_SECRET_ACCESS_KEY");

  return new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId, secretAccessKey },
  });
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<OkBody | ErrBody>
) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  try {
    const bucket = requiredEnv("R2_BUCKET");
    const publicBaseUrl = requiredEnv("R2_PUBLIC_BASE_URL").replace(/\/+$/, "");

    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const contentType = String(body?.contentType || "");
    const prefix = String(body?.prefix || "uploads");
    const ext = String(body?.ext || "");

    if (!contentType || contentType.length > 200) {
      res.status(400).json({ error: "contentType inválido" });
      return;
    }
    if (!/^[a-z0-9/_-]{1,80}$/i.test(prefix)) {
      res.status(400).json({ error: "prefix inválido" });
      return;
    }
    if (ext && !/^\.[a-z0-9]{1,8}$/i.test(ext)) {
      res.status(400).json({ error: "ext inválida" });
      return;
    }

    const key = `${prefix}/${crypto.randomUUID()}${ext}`;

    const client = getClient();
    const cmd = new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      ContentType: contentType,
    });

    const uploadUrl = await getSignedUrl(client, cmd, { expiresIn: 60 });
    const publicUrl = `${publicBaseUrl}/${key}`;

    res.status(200).json({ uploadUrl, publicUrl, key });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Error";
    res.status(500).json({ error: msg });
  }
}

