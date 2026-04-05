#!/bin/bash

# Lily Cafe Database Backup Script
# This script creates a timestamped backup of the SQLite database.

set -e

BACKUP_DIR="./backups"
DB_FILE="./lilycafe.db"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="$BACKUP_DIR/lilycafe_backup_$TIMESTAMP.db"

# Create backup directory if it doesn't exist
mkdir -p "$BACKUP_DIR"

echo "Starting backup of $DB_FILE..."

if [ -f "$DB_FILE" ]; then
    # Use SQLite online backup API via CLI if available, otherwise just copy
    if command -v sqlite3 &> /dev/null; then
        sqlite3 "$DB_FILE" ".backup '$BACKUP_FILE'"
    else
        cp "$DB_FILE" "$BACKUP_FILE"
    fi
    echo "Backup completed successfully: $BACKUP_FILE"
    
    # Keep only the last 7 backups
    ls -t "$BACKUP_DIR"/lilycafe_backup_*.db | tail -n +8 | xargs -I {} rm -- {}
    echo "Old backups cleaned up."
else
    echo "Error: Database file $DB_FILE not found!"
    exit 1
fi
