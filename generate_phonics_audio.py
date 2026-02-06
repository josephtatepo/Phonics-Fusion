import json
import os
from elevenlabs import generate, save, set_api_key

set_api_key(os.getenv("ELEVENLABS_API_KEY"))

with open('master_phonics.json', 'r') as f:
    master_data = json.load(f)

for item in master_data['data']:
    raw_text = f"{item['sound']}, {item['sound']}." 
    
    print(f"Generating raw sound for: {item['grapheme']}")
    
    audio = generate(
        text=raw_text,
        voice="Rachel", 
        model="eleven_multilingual_v2"
    )
    
    filename = f"raw_{item['id']}.mp3"
    save(audio, filename)
