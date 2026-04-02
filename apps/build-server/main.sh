#!/bin/bash
set -e

echo "Build server started"

if [ -z "$GIT_REPOSITORY_URL" ]; then
    echo "Missing GIT_REPOSITORY_URL"
    exit
fi

echo "Cloning repository"
git clone --depth 1 "GIT_REPOSITORY_URL" /app/output

cd /app/output

echo "Installing dependencies"
npm install

echo "Building project"
npm run build

echo "Running uploader"
node /app/dist/index.js

echo "Build complete"