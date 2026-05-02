#!/bin/bash
set -e

echo "🚀 Builder started"

echo "Repo: $GIT_REPOSITORY_URL"
echo "Project: $PROJECT_ID"
echo "Deployment: $DEPLOYMENT_ID"

if [ -z "$GIT_REPOSITORY_URL" ]; then
  echo "❌ Missing repo URL"
  exit 1
fi

export CI=true

echo "📥 Cloning..."
git clone --depth=1 "$GIT_REPOSITORY_URL" /home/app/output

cd /home/app/output

if [ ! -f package.json ]; then
  echo "❌ No package.json"
  exit 1
fi

echo "📦 Installing deps..."
if [ -f pnpm-lock.yaml ]; then
  pnpm install --frozen-lockfile
else
  pnpm install
fi

echo "🏗️ Building..."
pnpm run build

if [ ! -d dist ]; then
  echo "❌ dist not found"
  exit 1
fi

echo "☁️ Uploading..."
node /home/app/dist/uploader.js /home/app/output/dist

echo "✅ Build finished"