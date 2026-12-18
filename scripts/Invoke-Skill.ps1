<#
.SYNOPSIS
PowerShell runner for standalone skill repository ctr-acceptance-liquidation-minutes.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/ctr-acceptance-liquidation-minutes'
)

$ErrorActionPreference = 'Stop'
$SkillId = '118'
$SkillSlug = 'ctr-acceptance-liquidation-minutes'
$RepoUrl = 'https://github.com/vbc-official/ctr-acceptance-liquidation-minutes.git'

$RequiredInputs = @(
    @{ Field = 'Thông tin Hợp đồng gốc'; Detail = 'Số hợp đồng, ngày ký, tên hai bên, người đại diện ký biên bản.' },
    @{ Field = 'Loại biên bản'; Detail = 'Biên bản nghiệm thu từng đợt / nghiệm thu hoàn thành / Biên bản thanh lý hợp đồng (hoặc gộp Nghiệm thu & Thanh lý).' },
    @{ Field = 'Khối lượng & Giá trị thực hiện'; Detail = 'Bảng kê chi tiết hạng mục đã hoàn thành, đơn giá, thành tiền trước thuế, thuế GTGT, tổng tiền.' },
    @{ Field = 'Tình trạng thanh toán & Công nợ'; Detail = 'Số tiền đã tạm ứng/thanh toán, số tiền còn lại phải trả, thời hạn thanh toán và thông tin hóa đơn.' },
    @{ Field = 'Nghĩa vụ sau thanh lý (nếu có)'; Detail = 'Thời hạn bảo hành còn lại, nghĩa vụ bảo mật thông tin vẫn tiếp tục có hiệu lực.' }
)
$Checklist = @(
    'Biên bản nghiệm thu (từng đợt/hoàn thành) hoặc Biên bản nghiệm thu kiêm thanh lý hợp đồng.',
    'Bảng quyết toán khối lượng, giá trị thực tế, số đã tạm ứng và số dư còn phải trả.',
    'Điều khoản bảo lưu nghĩa vụ bảo hành, bảo mật và thanh toán có điều kiện.',
    'Hướng dẫn khớp ngày ký biên bản với ngày lập hóa đơn điện tử theo NĐ 70/2025/NĐ-CP.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Soạn Biên bản nghiệm thu và thanh lý khớp thời điểm xuất hóa đơn NĐ 70/2025'
            Category = 'Hợp đồng B2B & Hành chính Nghị định 30/2020'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
