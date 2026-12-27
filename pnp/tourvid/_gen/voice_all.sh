#!/bin/bash
# Narration for every video: Kokoro, then the Medi voice, then the voice track. Run from pnp/tourvid.
set -e
for v in ${VIDEOS:-v0 v1 v2 v3 v4 v5 v6}; do
  V=$v python3 tools/tts.py
  rm -rf $v/audio/vo_medi && node tools/voice/apply.mjs tools/voice/medi.json $v/audio/vo_medi $v/audio/vo/[a-z]*.wav >/dev/null
  V=$v python3 tools/vo_track.py
  V=$v node tools/caption_chunks.mjs && V=$v python3 tools/caption_times.py   # when each caption starts being said
  echo "== $v done"
done
