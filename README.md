# Linux File Integrity Monitoring System

## Overview
A beginner-friendly cybersecurity project developed using Linux Mint and Bash scripting.
The system detects changes in monitored files using SHA-256 hashing.

## Features
- Detects modified files
- Detects deleted files
- Detects newly added files
- Creates a baseline of file hashes
- Compares current hashes with the baseline

## Technologies
- Linux Mint
- Bash
- SHA-256
- Git

## How to Run

1. Clone the repository.
2. Navigate to the project directory.
3. Add sample files to the monitored_files folder.
4. Make the script executable:

```bash
chmod +x monitor.sh
```


5. Run:

```bash
./monitor.sh
```

6. Select option 1 to create a baseline.
7. Select option 2 to check file integrity.

## Limitations
- Manual integrity checks
- No automatic notifications
- Baseline requires protection

## Future Improvements
- Automatic monitoring
- Security alert logs
- Email notifications
- Interactive dashboard

