#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="118"
SKILL_SLUG="ctr-acceptance-liquidation-minutes"
REPO_URL="https://github.com/vbc-official/ctr-acceptance-liquidation-minutes.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thông tin Hợp đồng gốc" "Số hợp đồng, ngày ký, tên hai bên, người đại diện ký biên bản."
  printf '  - %s: %s\n' "Loại biên bản" "Biên bản nghiệm thu từng đợt / nghiệm thu hoàn thành / Biên bản thanh lý hợp đồng (hoặc gộp Nghiệm thu & Thanh lý)."
  printf '  - %s: %s\n' "Khối lượng & Giá trị thực hiện" "Bảng kê chi tiết hạng mục đã hoàn thành, đơn giá, thành tiền trước thuế, thuế GTGT, tổng tiền."
  printf '  - %s: %s\n' "Tình trạng thanh toán & Công nợ" "Số tiền đã tạm ứng/thanh toán, số tiền còn lại phải trả, thời hạn thanh toán và thông tin hóa đơn."
  printf '  - %s: %s\n' "Nghĩa vụ sau thanh lý (nếu có)" "Thời hạn bảo hành còn lại, nghĩa vụ bảo mật thông tin vẫn tiếp tục có hiệu lực."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Biên bản nghiệm thu (từng đợt/hoàn thành) hoặc Biên bản nghiệm thu kiêm thanh lý hợp đồng."
  printf '%s\n' "2. [ ] Bảng quyết toán khối lượng, giá trị thực tế, số đã tạm ứng và số dư còn phải trả."
  printf '%s\n' "3. [ ] Điều khoản bảo lưu nghĩa vụ bảo hành, bảo mật và thanh toán có điều kiện."
  printf '%s\n' "4. [ ] Hướng dẫn khớp ngày ký biên bản với ngày lập hóa đơn điện tử theo NĐ 70/2025/NĐ-CP."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
