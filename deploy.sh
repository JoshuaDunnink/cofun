#!/usr/bin/env bash
# Builds the site and uploads it to the test folder. The live site is not touched.
# Usage: ./deploy.sh

set -euo pipefail
cd "$(dirname "$0")"
source ./deploy-common.sh
load_settings

echo "==> Building test site for /$development_name"
DEPLOY_BASE="/$development_name" npm run build

echo "==> Uploading to $development_dir"
remote <<LFTP
mkdir -p -f "$development_dir"
mirror --reverse --delete --parallel=4 --no-perms dist/ "$development_dir"
LFTP

echo "==> Done: https://cofun.nl/$development_name"
