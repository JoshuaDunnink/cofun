#!/usr/bin/env bash
# Puts a backup back on the live site. Without -b it lists the backups.
# Usage: ./rollback.sh [-b BACKUP_ID]

set -euo pipefail
cd "$(dirname "$0")"
source ./deploy-common.sh

wanted=""
while getopts "b:" opt; do
  case $opt in
    b) wanted="$OPTARG" ;;
    *) fail "usage: $0 [-b BACKUP_ID]" ;;
  esac
done

load_settings
[ -f "$metadata_file" ] || fail "no backups found in $backup_root"

if [ -z "$wanted" ]; then
  jq -r '.[] | "\(.timestamp)  \(.backup_path)"' "$metadata_file"
  echo "Restore one with: ./rollback.sh -b <ID>"
  exit 0
fi

backup_path=$(jq -r --arg id "$wanted" 'map(select(.timestamp == $id))[0].backup_path // empty' "$metadata_file")
[ -n "$backup_path" ] || fail "backup $wanted not found"
[ -f "$backup_path/index.html" ] || fail "$backup_path is missing or has no index.html"

echo "Backup:  $backup_path ($(count_files "$backup_path") files)"
echo "Target:  $production_dir"
echo "Files on the live site that are not in this backup will be deleted."
read -r -p "Restore this backup? (yes/no): " answer
[ "$answer" = yes ] || {
  echo "Cancelled."
  exit 0
}

echo "==> 1/2 Backing up the current site first"
create_backup

echo "==> 2/2 Restoring $wanted"
remote <<LFTP
mirror --reverse --delete --overwrite --parallel=4 --no-perms --exclude ^$development_name "$backup_path/" "$production_dir"
LFTP

echo "==> Restored. Undo with: ./rollback.sh -b $backup_id"
