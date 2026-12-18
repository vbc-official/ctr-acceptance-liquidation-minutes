import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "118",
  "slug": "ctr-acceptance-liquidation-minutes",
  "title": "Soạn Biên bản nghiệm thu và thanh lý khớp thời điểm xuất hóa đơn NĐ 70/2025",
  "description": "Soạn thảo Biên bản nghiệm thu bàn giao (từng đợt hoặc hoàn thành) và Biên bản thanh lý hợp đồng chuẩn mực pháp lý - kế toán, đồng bộ chính xác thời điểm hoàn thành dịch vụ và lập hóa đơn điện tử theo Nghị định 70/2025/NĐ-CP.",
  "category": "Hợp đồng B2B & Hành chính Nghị định 30/2020",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Thông tin Hợp đồng gốc",
      "detail": "Số hợp đồng, ngày ký, tên hai bên, người đại diện ký biên bản."
    },
    {
      "field": "Loại biên bản",
      "detail": "Biên bản nghiệm thu từng đợt / nghiệm thu hoàn thành / Biên bản thanh lý hợp đồng (hoặc gộp Nghiệm thu & Thanh lý)."
    },
    {
      "field": "Khối lượng & Giá trị thực hiện",
      "detail": "Bảng kê chi tiết hạng mục đã hoàn thành, đơn giá, thành tiền trước thuế, thuế GTGT, tổng tiền."
    },
    {
      "field": "Tình trạng thanh toán & Công nợ",
      "detail": "Số tiền đã tạm ứng/thanh toán, số tiền còn lại phải trả, thời hạn thanh toán và thông tin hóa đơn."
    },
    {
      "field": "Nghĩa vụ sau thanh lý (nếu có)",
      "detail": "Thời hạn bảo hành còn lại, nghĩa vụ bảo mật thông tin vẫn tiếp tục có hiệu lực."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra đồng bộ ngày nghiệm thu và thời điểm xuất hóa đơn NĐ 70/2025",
      "actions": [
        "Xác định ngày hoàn thành cung cấp dịch vụ hoặc chuyển giao quyền sở hữu hàng hóa thực tế.",
        "Lưu ý quy định NĐ 70/2025/NĐ-CP: Thời điểm lập hóa đơn dịch vụ là thời điểm hoàn thành việc cung cấp dịch vụ (trùng với ngày ký Biên bản nghiệm thu hoàn thành/từng đợt), không phân biệt đã thu được tiền hay chưa."
      ]
    },
    {
      "stepTitle": "Lập bảng đối chiếu Khối lượng hợp đồng vs Thực tế nghiệm thu",
      "actions": [
        "Ghi rõ từng hạng mục công việc/hàng hóa đã bàn giao, số lượng theo hợp đồng, số lượng thực tế đạt chuẩn, phát sinh tăng/giảm (nếu có).",
        "Xác nhận chất lượng đạt yêu cầu kỹ thuật của hợp đồng và không còn khiếu nại về khối lượng."
      ]
    },
    {
      "stepTitle": "Chốt Giá trị quyết toán và Số dư công nợ phải thanh toán",
      "actions": [
        "Tính toán rõ: Tổng giá trị nghiệm thu (gồm VAT) - Số tiền đã tạm ứng/thanh toán các đợt trước = Số tiền còn lại phải thanh toán.",
        "Ghi rõ thời hạn thanh toán số dư còn lại và số tài khoản ngân hàng thụ hưởng."
      ]
    },
    {
      "stepTitle": "Xác định điều khoản Thanh lý và Nghĩa vụ tồn tại sau thanh lý (Survival)",
      "actions": [
        "Đối với Biên bản thanh lý: Xác nhận hợp đồng chấm dứt hiệu lực kể từ ngày ký biên bản (hoặc kể từ ngày thanh toán đủ số dư cuối cùng).",
        "Bảo lưu rõ các điều khoản vẫn tiếp tục có hiệu lực sau thanh lý: Bảo hành sản phẩm/lỗi phần mềm, Bảo mật thông tin (NDA), Quyền sở hữu trí tuệ."
      ]
    },
    {
      "stepTitle": "Hoàn thiện chữ ký, con dấu và bộ hồ sơ lưu kế toán",
      "actions": [
        "Kiểm tra thẩm quyền người ký biên bản (Đại diện theo pháp luật hoặc người được ủy quyền hợp lệ trên hợp đồng).",
        "Đảm bảo ngày ký của cả hai bên trên Biên bản nghiệm thu trùng khớp với ngày lập Hóa đơn GTGT điện tử để tránh rủi ro xuất hóa đơn sai thời điểm."
      ]
    }
  ],
  "rules": [
    "Công thức quyết toán: Giá trị còn phải thanh toán = Tổng giá trị nghiệm thu thực tế (đã gồm VAT) - Tổng tiền đã tạm ứng/thanh toán - Khoản giữ lại bảo hành (nếu có) - Tiền phạt vi phạm/khấu trừ (nếu có).",
    "Quy tắc vàng NĐ 70/2025/NĐ-CP: Tuyệt đối không để ngày ký Biên bản nghiệm thu là ngày 25 tháng trước nhưng đến ngày 05 tháng sau mới xuất hóa đơn (sẽ bị phạt hành vi lập hóa đơn không đúng thời điểm).",
    "Thanh lý có điều kiện: Nếu tại thời điểm ký thanh lý Bên Mua chưa chuyển khoản hết tiền, phải ghi câu 'Biên bản này chỉ có giá trị giải phóng nghĩa vụ thanh toán của Bên Mua sau khi Bên Bán nhận đủ số tiền nêu tại Mục X'."
  ],
  "pitfalls": [
    "Ký Biên bản thanh lý ghi 'hai bên đã hoàn thành mọi nghĩa vụ, không còn công nợ' trong khi Bên Mua thực tế chưa chuyển khoản đợt cuối, làm mất quyền đòi nợ nếu Bên Mua lật lọng.",
    "Ngày ký trên Biên bản nghiệm thu lệch với ngày xuất Hóa đơn điện tử, dẫn đến bị cơ quan thuế xử phạt xuất hóa đơn sai thời điểm.",
    "Quên bảo lưu nghĩa vụ bảo hành và bảo mật trong Biên bản thanh lý, khiến nhà cung cấp từ chối bảo hành với lý do hợp đồng đã thanh lý."
  ],
  "checklist": [
    "Biên bản nghiệm thu (từng đợt/hoàn thành) hoặc Biên bản nghiệm thu kiêm thanh lý hợp đồng.",
    "Bảng quyết toán khối lượng, giá trị thực tế, số đã tạm ứng và số dư còn phải trả.",
    "Điều khoản bảo lưu nghĩa vụ bảo hành, bảo mật và thanh toán có điều kiện.",
    "Hướng dẫn khớp ngày ký biên bản với ngày lập hóa đơn điện tử theo NĐ 70/2025/NĐ-CP."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
