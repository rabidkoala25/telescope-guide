# Videos

Place your video files here. Provide both MP4 and WebM formats for maximum browser compatibility.

## Convert to WebM (using ffmpeg)
```
ffmpeg -i input.mp4 -c:v libvpx-vp9 -crs 30 -b:v 0 output.webm
```

## Recommended settings
- Resolution: 1280×720 (720p) is usually plenty
- Format: H.264 MP4 + VP9 WebM
- Keep files under 50MB where possible

Reference in HTML:
```html
<source src="../assets/videos/your-video.mp4"  type="video/mp4">
<source src="../assets/videos/your-video.webm" type="video/webm">
```
