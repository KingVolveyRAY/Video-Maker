# Hybrid Video Pipeline v3: HyperFrames (60 FPS UI) + Remotion (Periodic Table, 3D Voxel, 60 FPS Master) + CC0 SFX
# Verified Models: Gemini 3.8 -> 1 H (Hydrogen) -> 18 Ar (Argon) -> 6 C (Carbon) -> 10 Ne (Neon) -> 2 He (Helium, TERBARU!)
# Usage: pwsh -File build-hybrid.ps1
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$pub = Join-Path $root "remotion-master\public"

Write-Host "=== STAGE 1: CC0 STUDIO SFX + MUSIC MIX ==="
python "C:\Users\HP\.gemini\config\skills\cinema-sfx-vfx\scripts\sfx_mixer.py" `
  --cues (Join-Path $root "sfx_cues_v3.json") `
  --bgm (Join-Path $pub "ref-audio.mp3") `
  --bgm-db -1.5 --duration 28.283 `
  --out (Join-Path $pub "antigravity-v3-periodic-mix.mp3")

Write-Host "=== STAGE 2: HYPERFRAMES 60 FPS UI SCENES ==="
$hfJobs = @(
  @{ dir = "hf-01-workspace";     out = Join-Path $pub "hf_workspace_ui.mp4" },
  @{ dir = "hf-02-hybrid-studio"; out = Join-Path $pub "hf_hybrid_studio.mp4" }
)
foreach ($j in $hfJobs) {
  Set-Location (Join-Path $root "hyperframes-scenes\$($j.dir)")
  hyperframes check --no-cache
  hyperframes render --fps 60 --crf 14 -o $j.out
}

Write-Host "=== STAGE 3: REMOTION 60 FPS HYBRID COMPOSITE ==="
Set-Location (Join-Path $root "remotion-master")
npx tsc --noEmit
$rawOut = Join-Path $env:TEMP "antigravity_hybrid_v3_raw.mp4"
$finalOut = Join-Path $root "Antigravity-2.0-Evolution-Hybrid-60fps.mp4"
npx remotion render src/index.ts AntigravityEvolutionHybrid60fps $rawOut --concurrency=4 --crf=16 --pixel-format=yuv420p

Write-Host "=== STAGE 4: FFMPEG BT.709 IG/GITHUB MASTER ==="
ffmpeg -y -v error -i $rawOut `
  -c:v libx264 -preset slow -crf 18 -profile:v high -level:v 4.2 `
  -vf "scale=1920:1080:out_color_matrix=bt709:out_range=tv,format=yuv420p" `
  -r 60 -fps_mode cfr -pix_fmt yuv420p `
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv `
  -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart `
  $finalOut
Remove-Item -Force -ErrorAction SilentlyContinue $rawOut

Write-Host "=== STAGE 5: SAFE TEMP CACHE CLEANUP ==="
python "C:\Users\HP\.gemini\config\skills\safe-cache-hygiene\scripts\safe_clean.py" --workspace $root --min-age-min 0
Write-Host "HYBRID_V3_BUILD_COMPLETE: $finalOut"
