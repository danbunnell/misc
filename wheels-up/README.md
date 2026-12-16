# Wheels Up!

[Play the interactive lesson](https://danbunnell.github.io/misc/wheels-up/) · [Watch the MP4](https://danbunnell.github.io/misc/wheels-up/wheels-up.mp4) · [Read the prompt](PROMPT.md)

A 42-second lesson about a free-spinning monster truck wheel. Ask your child to follow the white star on the tire and watch the white stripe on the blue axle.

## Project files

- `index.html` contains the complete offline lesson. GitHub Pages serves it directly.
- `wheels-up.mp4` is the original narrated video.
- `PROMPT.md` preserves the request and adds a reusable brief.
- `src/` contains the editable Three.js scene, controls, narration and build scripts. Edit `main.js` for animation and timing, `template` for layout and `controls` for buttons.

## Rebuild

From this folder, with Node.js, npm, Bash and Python 3 installed, run

```sh
cd src
npm ci
bash build.sh
```

To export video, install FFmpeg and Chromium. Set `CHROMIUM` if the executable is outside `/usr/bin/chromium`. From `src/`, run `SMOKE=1 bash render.sh` for three test frames or `bash render.sh` to rebuild both outputs. The renderer writes temporary JPEGs to `frames/`. Re-exports use the included MP3 mix. The original MP4 used the uncompressed mix.

## Optional narration changes

Edit the lines in `voice.py` and match their starting times in `audio.py` and `main.js`. From `src/`, using Python 3.12 in a virtual environment, run

```sh
python3 -m pip install piper-tts==1.9.1 numpy==2.5.5
python3 -m piper.download_voices en_US-lessac-medium
python3 voice.py
python3 audio.py
ffmpeg -y -i song.wav -b:a 80k song.mp3
bash render.sh
```

Commit the updated source and outputs together. GitHub Pages publishes the checked-in files directly from the main branch.
