import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

const S3_API = process.env.S3_API;
const S3_ACCESS_KEY = process.env.S3_ACCESS_KEY;
const S3_SECRET_KEY = process.env.S3_SECRET_KEY;
const BUCKET_NAME = process.env.S3_BUCKET;
const API_KEY = process.env.S3_API_KEY;

const s3 = new S3Client({
  endpoint: S3_API,
  credentials: {
    accessKeyId: S3_ACCESS_KEY!,
    secretAccessKey: S3_SECRET_KEY!,
  },
});

export const uploadToS3 = async (
  fileName: string,
  fileContent: Buffer | Blob | Uint8Array,
  contentType: string
) => {
  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME!,
    Key: fileName,
    Body: fileContent,
    ContentType: contentType,
  });

  try {
    const response = await s3.send(command);
    console.log(`File uploaded successfully. ${response.$metadata.requestId}`);
    return `${API_KEY}/${fileName}`;
  } catch (error) {
    console.error(`Error uploading file: ${error}`);
    throw error;
  }
};
