#!/bin/bash

# Linux File Integrity Monitoring System

MONITOR_DIR="$HOME/FileIntegrityMonitor/monitored_files"
BASELINE="$HOME/FileIntegrityMonitor/baseline.txt"

# Create baseline
create_baseline() {
echo "Creating baseline..."

(
cd "$MONITOR_DIR" || exit 1
find . -type f -print0 | sort -z | xargs -0 -r sha256sum
) > "$BASELINE"

echo "Baseline created successfully!"
}

# Check file integrity
check_integrity() {
if [ ! -f "$BASELINE" ]; then
echo "Baseline not found. Create it first."
return
fi

echo "Checking file integrity..."

CURRENT=$(mktemp)

(
cd "$MONITOR_DIR" || exit 1
find . -type f -print0 | sort -z | xargs -0 -r sha256sum
) > "$CURRENT"

echo ""
echo "Changes detected:"
echo ""

diff -u "$BASELINE" "$CURRENT" || true

rm -f "$CURRENT"
}

echo "======================================"
echo " FILE INTEGRITY MONITORING SYSTEM"
echo "======================================"

echo "1. Create Baseline"
echo "2. Check File Integrity"
echo "3. Exit"

read -rp "Enter your choice:" choice

case "$choice" in
1)
create_baseline
;;
2)
check_integrity
;;
3)
echo "Exiting..."
;;
*)
echo "Invalid choice"
;;
esac

