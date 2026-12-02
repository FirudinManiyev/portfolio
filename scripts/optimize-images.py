"""Resize local display assets without adding a frontend dependency. Requires Pillow."""
from pathlib import Path
from io import BytesIO
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]


def optimize(source: Path, target: Path, size: int, lossless: bool = False):
    before = source.stat().st_size
    with Image.open(source) as original:
        if source == target and max(original.size) <= size:
            return
        image = ImageOps.exif_transpose(original)
        image.thumbnail((size, size), Image.Resampling.LANCZOS)
        output = BytesIO()
        if target.suffix == '.webp':
            image.save(output, 'WEBP', quality=85, method=6, lossless=lossless)
        elif target.suffix.lower() in ('.jpg', '.jpeg'):
            image.convert('RGB').save(output, 'JPEG', quality=85, optimize=True)
        else:
            image.save(output, 'PNG', optimize=True)
        if source == target and output.tell() >= before:
            return
        target.write_bytes(output.getvalue())
    print(f'{source.relative_to(ROOT)}: {before:,} -> {target.stat().st_size:,} bytes')


if __name__ == '__main__':
    optimize(ROOT / 'src/assets/fm_logo.png', ROOT / 'src/assets/fm_logo.webp', 192, True)
    for source in (ROOT / 'src/assets/images/skills').iterdir():
        if source.suffix.lower() in ('.png', '.jpg', '.jpeg', '.webp'):
            optimize(source, source, 192)
