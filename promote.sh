#!/usr/bin/env bash
# Backs up the live site, then builds and uploads the new version.
# Usage: ./promote.sh

set -euo pipefail
cd "$(dirname "$0")"
source ./deploy-common.sh
load_settings

echo "==> 1/4 Building and testing"
DEPLOY_BASE='' npm run build
npm test

echo "==> 2/4 Backing up $production_dir"
create_backup

# Assets first, so no page ever points to a file that is not there yet. Nothing is
# deleted: files from earlier versions stay on the server.
echo "==> 3/4 Uploading to $production_dir"
remote <<LFTP
mirror --reverse --parallel=4 --no-perms --exclude-glob *.html --exclude-glob *.xml --exclude-glob .htaccess dist/ "$production_dir"
mirror --reverse --parallel=4 --no-perms --exclude-glob .htaccess dist/ "$production_dir"
put -O "$production_dir" dist/.htaccess
LFTP

echo "==> 4/4 Removing the test site, if there is one"
remote <<LFTP
set cmd:fail-exit no
rm -r -f "$development_dir"
LFTP

echo "==> Live: https://cofun.nl/"
echo "    Undo with: ./rollback.sh -b $backup_id"
