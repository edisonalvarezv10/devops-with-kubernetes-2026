#!/bin/bash
set -euo pipefail
# Called by CI on a production release tag. Only the dedicated course branch is updated.
git push origin "$(git rev-parse "$1")":refs/heads/course-production
