/* // packages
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
 */

import fs from "fs";
import path from "path";
import mime from "mime-types";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

// ---------- CONFIG ----------

const BUCKET = process.env.BUCKET_NAME!;
const PROJECT_ID = process.env.PROJECT_ID!;
const DEPLOYMENT_ID = process.env.DEPLOYMENT_ID!;

// Priority: CLI arg → ENV → fallback
const DIST_DIR =
  process.argv[2] || process.env.DIST_DIR || "/home/app/output/dist";

// ---------- VALIDATION ----------

if (!BUCKET) throw new Error("Missing BUCKET_NAME");
if (!PROJECT_ID) throw new Error("Missing PROJECT_ID");
if (!DEPLOYMENT_ID) throw new Error("Missing DEPLOYMENT_ID");

// ---------- S3 CLIENT ----------

const s3 = new S3Client({
  endpoint: process.env.RUSTFS_ENDPOINT!,
  region: "auto",
  forcePathStyle: true,
  credentials: {
    accessKeyId: process.env.RUSTFS_ACCESS_KEY!,
    secretAccessKey: process.env.RUSTFS_SECRET_KEY!,
  },
});

// ---------- UPLOAD LOGIC ----------

async function uploadFolder(dir: string, baseDir: string) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    // Create relative path from base dir
    const relativePath = path.relative(baseDir, fullPath);

    if (entry.isDirectory()) {
      await uploadFolder(fullPath, baseDir);
      continue;
    }

    const contentType = mime.lookup(fullPath) || "application/octet-stream";

    const key = `deployments/${PROJECT_ID}/${DEPLOYMENT_ID}/${relativePath}`;

    try {
      await s3.send(
        new PutObjectCommand({
          Bucket: BUCKET,
          Key: key,
          Body: fs.createReadStream(fullPath),
          ContentType: contentType,
        })
      );

      console.log(`✅ Uploaded: ${relativePath}`);
    } catch (err) {
      console.error(`❌ Failed: ${relativePath}`);
      throw err;
    }
  }
}

// ---------- MAIN ----------

async function main() {
  console.log("📂 Using dist dir:", DIST_DIR);

  if (!fs.existsSync(DIST_DIR)) {
    throw new Error(`Dist folder not found at: ${DIST_DIR}`);
  }

  const stat = fs.statSync(DIST_DIR);
  if (!stat.isDirectory()) {
    throw new Error(`Provided path is not a directory: ${DIST_DIR}`);
  }

  console.log("☁️ Starting upload...\n");

  await uploadFolder(DIST_DIR, DIST_DIR);

  console.log("\n🎉 Upload complete");
}

// ---------- RUN ----------

main().catch((err) => {
  console.error("💥 Upload failed:");
  console.error(err);
  process.exit(1);
});
