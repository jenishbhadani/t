Add-Type -AssemblyName System.Drawing

$srcPath = "d:\teamorbit-v2\public\logo-green.png"
if (-not (Test-Path $srcPath)) {
    Write-Error "Source file not found: $srcPath"
    exit 1
}

$src = [System.Drawing.Bitmap]::FromFile($srcPath)

function Generate-SquarePng {
    param(
        [int]$Size,
        [string]$OutPath,
        [double]$Scale = 0.92
    )

    $dest = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($dest)

    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $g.Clear([System.Drawing.Color]::Transparent)

    $w = [Math]::Round($Size * $Scale)
    $h = [Math]::Round($w * ($src.Height / $src.Width))
    if ($h -gt [Math]::Round($Size * $Scale)) {
        $h = [Math]::Round($Size * $Scale)
        $w = [Math]::Round($h * ($src.Width / $src.Height))
    }
    $x = [Math]::Round(($Size - $w) / 2)
    $y = [Math]::Round(($Size - $h) / 2)

    $rect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)
    $g.DrawImage($src, $rect)

    $g.Dispose()
    $dest.Save($OutPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $dest.Dispose()
    Write-Host "Created $OutPath ($Size x $Size)"
}

$tempDir = "d:\teamorbit-v2\scripts\temp_icons"
if (-not (Test-Path $tempDir)) {
    New-Item -ItemType Directory -Path $tempDir | Out-Null
}

# Generate resolutions
Generate-SquarePng -Size 16  -OutPath "$tempDir\icon-16.png"  -Scale 0.94
Generate-SquarePng -Size 32  -OutPath "$tempDir\icon-32.png"  -Scale 0.92
Generate-SquarePng -Size 48  -OutPath "$tempDir\icon-48.png"  -Scale 0.92
Generate-SquarePng -Size 64  -OutPath "$tempDir\icon-64.png"  -Scale 0.92
Generate-SquarePng -Size 128 -OutPath "$tempDir\icon-128.png" -Scale 0.92
Generate-SquarePng -Size 180 -OutPath "$tempDir\icon-180.png" -Scale 0.92
Generate-SquarePng -Size 192 -OutPath "$tempDir\icon-192.png" -Scale 0.92
Generate-SquarePng -Size 256 -OutPath "$tempDir\icon-256.png" -Scale 0.92
Generate-SquarePng -Size 512 -OutPath "$tempDir\icon-512.png" -Scale 0.92

$src.Dispose()
Write-Host "All PNG sizes generated successfully."
