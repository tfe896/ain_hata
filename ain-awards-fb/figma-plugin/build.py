#!/usr/bin/env python3
"""Збирає code.js: вшиває bg.jpg (фон без заголовка) у code.src.js."""
import base64, pathlib
d = pathlib.Path(__file__).parent
b64 = base64.b64encode((d / "bg.jpg").read_bytes()).decode()
(d / "code.js").write_text((d / "code.src.js").read_text().replace("__BG__", b64))
print("code.js:", (d / "code.js").stat().st_size, "bytes")
