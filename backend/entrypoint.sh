#!/bin/bash
set -e

# Remove old server PID if it exists
rm -f /app/tmp/pids/server.pid

exec "$@"

