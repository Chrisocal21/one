# Free Natural Sound Sources for ONE

## ✓ ALREADY DONE
- white.mp3
- brown.mp3  
- silence.mp3

## NEXT: Natural Sounds (FREE)

### Option 1: Freesound.org (Recommended)
High-quality field recordings, completely free

**Rain:**
- Search: https://freesound.org/search/?q=rain+loop&f=license%3A%22Creative+Commons+0%22
- Look for: "Gentle Rain Loop" or "Rain Ambience"
- Good example IDs: 523390, 416343, 31003
- Download, rename to `rain.mp3`, place in `public/sounds/`

**Ocean:**
- Search: https://freesound.org/search/?q=ocean+waves&f=license%3A%22Creative+Commons+0%22
- Look for: "Ocean Waves Gentle" or "Calm Sea"
- Good example IDs: 210761, 113700, 22447
- Download, rename to `ocean.mp3`, place in `public/sounds/`

**Wind:**
- Search: https://freesound.org/search/?q=wind+gentle&f=license%3A%22Creative+Commons+0%22
- Look for: "Gentle Wind" or "Wind Ambience"
- Good example IDs: 431982, 495058, 202091
- Download, rename to `wind.mp3`, place in `public/sounds/`

### Option 2: BBC Sound Effects
Professional quality, completely free
https://sound-effects.bbcrewind.co.uk/

Search terms:
- "rain steady"
- "sea calm" or "ocean gentle"
- "wind light"

### Option 3: Generate Wind (Easy Alternative)
Wind can be simulated with pink noise:
- Run the script below to generate synthetic wind

---

## STEPS:

1. Go to Freesound.org
2. Create free account (30 seconds)
3. Search for each sound with "CC0" license filter
4. Listen to preview (find one that loops well)
5. Download
6. Rename to: rain.mp3, ocean.mp3, wind.mp3
7. Move to: d:\dev\one\public\sounds\

**Time estimate:** 10-15 minutes to find and download all 3

---

## OR: Generate Wind Now (Synthetic)
Uncomment and run this PowerShell command:
```powershell
& "C:\Users\ChriS\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-8.0.1-full_build\bin\ffmpeg.exe" -f lavfi -i "anoisesrc=color=pink:sample_rate=48000:duration=30" -af "lowpass=f=1000,highpass=f=50,volume=0.7" -b:a 192k "d:\dev\one\public\sounds\wind.mp3" -y
```
