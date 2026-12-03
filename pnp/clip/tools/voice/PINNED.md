# Medi, pinned

`tools/voice/` is a copy of `style/voice/20261202a/` from joelisjoel.github.io (`main`, commit d614d18): the house
narrator **Medi 2026-12-02a** (Kokoro blend 0.75 af_alloy + 0.25 af_heart, then this engine and preset). Daily clips
use it from Dec 3. `make_version.sh` styles each raw Kokoro line with it
(`node tools/voice/apply.mjs tools/voice/medi.json ...`), and `encode_vo.sh` adds no other voice effects.

`tools/voice/20261128b/` keeps the first Medi (pure af_heart), used by the clips from Nov 29 to Dec 2; a re-cut of one
of those can point `apply.mjs` at that folder's `medi.json` and set narration.json's `"voice": "af_heart"`.
Don't edit these files; to change the voice, copy a newer style version here and say so in `clip/README.md`.
