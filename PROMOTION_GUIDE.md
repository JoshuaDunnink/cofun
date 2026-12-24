# Promotion and rollback

The web root of cofun.nl is `/cofun/` on the Strato server. The test site is a folder inside it.

| Step             | Mac/Linux                 | Windows                        | Changes the live site |
| ---------------- | ------------------------- | ------------------------------ | --------------------- |
| Upload test site | `./deploy.sh`             | `.\deploy.cmd`                 | No                    |
| Go live          | `./promote.sh`            | `.\promote.cmd`                | Yes                   |
| List backups     | `./rollback.sh`           | `.\rollback.cmd`               | No                    |
| Restore a backup | `./rollback.sh -b <ID>`   | `.\rollback.cmd -BackupId <ID>` | Yes                   |

## Going live

`promote` runs these steps and stops at the first one that fails:

1. Build the site and run the tests.
2. Download a backup of the live site. If the backup fails, nothing is uploaded.
3. Upload the new version. Files from earlier versions stay on the server.
4. Remove the test site.

## Restoring a backup

`rollback` asks for confirmation and then makes the live site match the backup, so files that are not in the backup are deleted. The test site is left alone. On Mac and Linux it first backs up the current site, so a rollback can be undone.

## Settings

Copy `.env.example` to `.env`. On Mac and Linux you can point to another file with `ENV_FILE=/path/to/.env`. `FTP_REMOTE_DIR` is no longer used.

Backups are kept in `~/.cofun-backups/` (Mac/Linux) or `%LOCALAPPDATA%\CoFun\promote-backups` (Windows).

## Requirements

- Mac/Linux: `lftp` and `jq`
- Windows: WinSCP, and saved credentials (`npm run deploy:setup`)
