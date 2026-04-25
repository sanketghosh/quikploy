#!/bin/bash
set -e

echo "🚀 Builder started"

echo "Repo: $GIT_REPOSITORY_URL"
echo "Project: $PROJECT_ID"
echo "Deployment: $DEPLOYMENT_ID"

git clone "$GIT_REPOSITORY_URL" /home/app/output

cd /home/app/output

if [ -f package-lock.json ]; then
  npm ci
else
  npm install
fi

npm run build

node /home/app/dist/uploader.js

echo "✅ Build finished"