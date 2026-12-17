#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-coloring-book-maker"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. When parents or teachers need custom printable coloring pages for kids (animals, alphabet, STEM, holidays)"
  printf '%s\n' "2. Khi phụ huynh hoặc giáo viên cần tạo bộ tranh tô màu theo chủ đề học tập cho trẻ em (con vật, chữ cái, lễ hội)"
  printf '%s\n' "3. When KDP self-publishers are building a 25-50 page themed coloring book for toddlers, kids, or adults"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac
