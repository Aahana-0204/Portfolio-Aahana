"""Optional asset preparation: python -m pip install Pillow; python scripts/enhance-portrait.py.

The original stays unchanged. This only crops the screenshot border and applies
small global colour/contrast/brightness/sharpening adjustments. No retouching.
"""
from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter

public = Path(__file__).resolve().parents[1] / "client" / "public"
photo = Image.open(public / "portrait-source.jpeg").convert("RGB")
photo = photo.crop((53, 26, 395, 442))
photo = ImageEnhance.Color(photo).enhance(0.98)
photo = ImageEnhance.Contrast(photo).enhance(1.015)
photo = ImageEnhance.Brightness(photo).enhance(1.025)
photo = photo.filter(ImageFilter.UnsharpMask(radius=0.45, percent=22, threshold=5))
photo.save(public / "portrait-natural.webp", quality=92)
photo.save(public / "portrait-natural.jpg", quality=95, optimize=True)
