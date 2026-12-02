"""Optional asset preparation with Pillow: keep full-size previews for case studies."""
from pathlib import Path
from PIL import Image

public = Path(__file__).resolve().parents[1] / "client" / "public"
for source in public.glob("project-*.webp"):
    if source.stem.endswith("-card"):
        continue
    photo = Image.open(source).convert("RGB")
    photo.thumbnail((720, 500), Image.Resampling.LANCZOS)
    photo.save(source.with_stem(source.stem + "-card"), quality=84)
