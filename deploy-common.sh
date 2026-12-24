# shellcheck shell=bash
# Shared by deploy.sh, promote.sh and rollback.sh. Not meant to be run on its own.

fail() {
  echo "Error: $*" >&2
  exit 1
}

# Folder with one slash at each end. Refuses the server root.
normalize_dir() {
  local dir="${1#/}"
  dir="${dir%/}"
  [ -n "$dir" ] || fail "refusing to use the server root as a deploy folder"
  printf '/%s/' "$dir"
}

load_settings() {
  local env_file="${ENV_FILE:-.env}" tool
  [ -f "$env_file" ] || fail "$env_file not found. Copy .env.example to .env, or set ENV_FILE."
  for tool in lftp jq npm; do
    command -v "$tool" >/dev/null 2>&1 || fail "$tool is not installed (sudo apt install lftp jq)"
  done

  # shellcheck disable=SC1090
  source "$env_file"
  [ -n "${FTP_HOST:-}" ] || fail "FTP_HOST is missing in $env_file"
  [ -n "${FTP_USER:-}" ] || read -r -p "FTP username: " FTP_USER
  if [ -z "${FTP_PASS:-}" ]; then
    read -r -s -p "FTP password: " FTP_PASS
    printf '\n'
  fi
  export LFTP_PASSWORD="$FTP_PASS"

  # The web root of cofun.nl is /cofun/. The test site is a folder inside it.
  production_dir=$(normalize_dir "${FTP_PRODUCTION_DIR:-/cofun/}")
  development_dir=$(normalize_dir "${FTP_DEVELOPMENT_DIR:-/cofun/__development/}")
  [ "$production_dir" != "$development_dir" ] || fail "test and production folder are the same"
  case "$development_dir" in
    "$production_dir"*) development_name="${development_dir#"$production_dir"}" ;;
    *) fail "the test folder must be inside $production_dir" ;;
  esac

  backup_root="${BACKUP_DIR:-$HOME/.cofun-backups}"
  metadata_file="$backup_root/backups.json"
}

# Runs lftp commands from stdin and stops at the first command that fails.
remote() {
  {
    echo "set sftp:auto-confirm yes"
    echo "set net:max-retries 3"
    echo "set net:timeout 20"
    echo "set cmd:fail-exit yes"
    cat
  } | lftp --env-password -u "$FTP_USER" "sftp://$FTP_HOST"
}

count_files() {
  find "$1" -type f | wc -l
}

# Downloads production (without the test site), checks it and registers it.
# Sets backup_id.
create_backup() {
  local backup_path remote_count local_count entry
  backup_id=$(date +%Y%m%d-%H%M%S)
  backup_path="$backup_root/production-$backup_id"
  mkdir -p "$backup_path"
  chmod 700 "$backup_root"

  remote <<LFTP || fail "backup failed, nothing was changed on the server"
mirror --parallel=4 --exclude ^$development_name "$production_dir" "$backup_path"
LFTP

  remote_count=$(remote <<LFTP | grep -v '/$' | grep -vcF "$development_dir"
find "$production_dir"
LFTP
  ) || fail "could not count the files on the server, nothing was changed"
  local_count=$(count_files "$backup_path")
  [ -f "$backup_path/index.html" ] || fail "backup has no index.html, nothing was changed"
  [ "$remote_count" -eq "$local_count" ] ||
    fail "backup is incomplete ($local_count of $remote_count files), nothing was changed"

  entry=$(jq -n --arg id "$backup_id" --arg path "$backup_path" --arg dir "$production_dir" \
    --arg date "$(date '+%Y-%m-%d %H:%M:%S')" \
    '{timestamp: $id, backup_path: $path, promotion_date: $date, production_dir: $dir}')
  [ -f "$metadata_file" ] || echo '[]' >"$metadata_file"
  jq --argjson entry "$entry" '. + [$entry]' "$metadata_file" >"$metadata_file.tmp"
  mv "$metadata_file.tmp" "$metadata_file"
  echo "    Backup $backup_id: $local_count files in $backup_path"
}
