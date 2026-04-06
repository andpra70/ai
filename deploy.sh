#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

IMAGE_NAME="${IMAGE_NAME:-chatgpt-app}"
IMAGE_TAG="${IMAGE_TAG:-latest}"
REGISTRY="${REGISTRY:-docker.io}"
REGISTRY_USER="${REGISTRY_USER:-andpra70}"

IMAGE_REF="${REGISTRY%/}/${REGISTRY_USER}/${IMAGE_NAME}:${IMAGE_TAG}"

echo "Building Docker image ${IMAGE_REF}"
docker build -t "$IMAGE_REF" .

echo "Pushing Docker image ${IMAGE_REF}"
docker push "$IMAGE_REF"

echo "Published ${IMAGE_REF}"
