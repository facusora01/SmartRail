# usage: slidegif.sh <name> <outfile> [crop_filter]
A="C:/Users/FacuS/AppData/Local/Temp/claude/f29ac5e4819828b3/1746dd64-42c5-4baa-b349-ccbee25cb5f0/scratchpad/anim"
FF=$(python -I -c "import imageio_ffmpeg as f;print(f.get_ffmpeg_exe())")
CROP=${3:+$3,}
"$FF" -y -loglevel error -framerate 30 -i "$A/out/$1-frames/%05d.png" -vf "${CROP}fps=${FPS:-25},scale=${W:-960}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=160:stats_mode=diff[p];[b][p]paletteuse=dither=sierra2_4a:diff_mode=rectangle" "$2"
