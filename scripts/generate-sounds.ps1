# Generate sound files for ONE app
# Requires ffmpeg (free): winget install ffmpeg or choco install ffmpeg

$outputDir = "d:\dev\one\public\sounds"

Write-Host "Generating sound files..." -ForegroundColor Cyan

# White Noise (30 seconds)
Write-Host "Creating white.mp3..." -ForegroundColor Yellow
ffmpeg -f lavfi -i "anoisesrc=color=white:sample_rate=48000:duration=30" -b:a 192k "$outputDir\white.mp3" -y 2>$null

# Brown Noise (30 seconds)
Write-Host "Creating brown.mp3..." -ForegroundColor Yellow
ffmpeg -f lavfi -i "anoisesrc=color=brown:sample_rate=48000:duration=30" -b:a 192k "$outputDir\brown.mp3" -y 2>$null

# Silence (30 seconds)
Write-Host "Creating silence.mp3..." -ForegroundColor Yellow
ffmpeg -f lavfi -i "anullsrc=sample_rate=48000:duration=30" -b:a 192k "$outputDir\silence.mp3" -y 2>$null

Write-Host "`n✓ Generated: white.mp3, brown.mp3, silence.mp3" -ForegroundColor Green
Write-Host "Location: $outputDir" -ForegroundColor Gray
