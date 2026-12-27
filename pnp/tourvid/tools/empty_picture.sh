#!/bin/bash
# Stretches of half a second or more where the picture above the captions is empty (a scene that starts from nothing).
# Run from pnp/tourvid on finished files: ./tools/empty_picture.sh v0 v1 ...
FF=$(command -v ffmpeg || python3 -c 'import imageio_ffmpeg as f; print(f.get_ffmpeg_exe())')
for v in "$@"; do
  "$FF" -hide_banner -loglevel error -i "$v/out/pnp-tour-${v#v}.mp4" -an -vf "fps=10,crop=iw:ih*0.83:0:0,scale=480:-2,signalstats,metadata=print:key=lavfi.signalstats.YMAX:file=-" -f null - |
    awk -v v="$v" -F'[:= ]+' '/pts_time/{for(i=1;i<=NF;i++)if($i=="pts_time")t=$(i+1)} /YMAX/{y=$NF; if(y<60){if(s=="")s=t}else{if(s!=""&&t-s>=0.5)printf "%s empty %.1f-%.1f s (%.1f s)\n",v,s,t,t-s; s=""}} END{if(s!=""&&t-s>=0.5)printf "%s empty %.1f-end\n",v,s; print v," checked"}'
done
