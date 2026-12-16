# Runway starter (Python)

A small command-line app that generates images and videos with the Runway API.

## Setup

1. In the Runway Developer Portal, add credits to your project and create an API key.
2. Install and configure:

   ```bash
   python3 -m venv .venv && source .venv/bin/activate
   pip install -r requirements.txt
   cp .env.example .env   # then paste your key into .env
   ```

## Use

```bash
python generate.py image "a neon-lit AR gallery at night"            # Gen-4 Image, ~8 credits
python generate.py video "slow dolly shot through an AR gallery"     # Gen-4.5, 5 s = 60 credits
python generate.py video "camera orbits the sculpture" --image photo.jpg --ratio 960:960
```

Results are saved in `outputs/`. Output links from Runway expire, so the script downloads them right away.

## Next steps

Swap the `model=` value to try other models your project has (Veo 3.1 Fast, Kling 4.0 Flash, Seedance, …),
or add other endpoints from the same SDK: `client.video_to_video`, `client.text_to_speech`, `client.text_to_music`, etc.
