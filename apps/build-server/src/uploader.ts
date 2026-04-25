// packages
import fs from "fs";
import path from "path";
import mime from "mime-types";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { S3Client } from "@aws-sdk/client-s3";

// local modules

const BUCKET = process.env.BUCKET_NAME!;
const DIST_DIR = "/workspace/dist";

const PROJECT_ID = process.env.PROJECT_ID!;
const DEPLOYMENT_ID = process.env.DEPLOYMENT_ID!;

const rustfsClient = new S3Client({
  endpoint: process.env.RUSTFS_ENDPOINT!,
  region: "auto",
  forcePathStyle: true,
  credentials: {
    accessKeyId: process.env.RUSTFS_ACCESS_KEY!,
    secretAccessKey: process.env.RUSTFS_SECRET_KEY!,
  },
});

async function uploadFolder(dir: string, prefix: string = "") {
  const entries = fs.readdirSync(dir);

  for (const entry of entries) {
    const full = path.join(dir, entry);
    const rel = path.join(prefix, entry);

    const stat = fs.statSync(full);

    if (stat.isDirectory()) {
      await uploadFolder(full, rel);
      continue;
    }

    await rustfsClient.send(
      new PutObjectCommand({
        Bucket: BUCKET,
        Key: `deployments/${PROJECT_ID}/${DEPLOYMENT_ID}/${rel}`,
        Body: fs.createReadStream(full),
        ContentType: mime.lookup(full) || "application/octet-stream",
      })
    );

    console.log(`Uploaded ${rel}`);
  }
}

async function main() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error("dist folder missing");
  }

  await uploadFolder(DIST_DIR);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
