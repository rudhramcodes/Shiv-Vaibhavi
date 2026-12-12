# Pichwai illustration set: image-generator prompts

Paste these into an image generator that can match a style reference: Midjourney v7 (`--sref`), ChatGPT / gpt-image (supports a transparent background), Adobe Firefly (Style reference) or Ideogram.

## How to keep the 12 images consistent
1. Generate **#3 (arch)** first. It has no figures, so it is the easiest one to get right. Choose the best result and use it as the style reference for every other image (Midjourney: `--sref <url> --sw 200`; Firefly: Style reference upload).
2. Start every prompt with the STYLE block below, unchanged.
3. Transparent PNGs: in gpt-image, set `background: transparent`. Other tools can't output transparency, so generate on a flat plain cream background and remove it afterwards (remove.bg, Photoshop "Remove background", or Canva).
4. Tileable strips (#8, #9): in Midjourney, add `--tile`. Otherwise, fix the seams with Photoshop's Offset filter and the healing brush.
5. Upscale to the sizes in each heading (Midjourney Upscale 2x, Topaz, or Photoshop Super Zoom).
6. **Shrinathji (#1, #2):** AI tools often get his iconography wrong: the black swaroop, the raised left arm, the right fist resting at the waist, the eyes. For something devotional, check the result carefully, or buy a licensed digital Pichwai from a Nathdwara artist and use the AI images only for the scenery.

## STYLE block (prefix to every prompt)
```
Traditional Nathdwara Pichwai miniature painting, fine detailed brushwork, flat perspective,
rich but soft colours: deep maroon #7a1f2b, cream #f3e6d3, teal-green #1f5c5a, antique gold
#b08a4a, leaf green, white, touches of marigold orange and lotus pink. Gold foil accents on
ornaments and architecture. Clean crisp edges, high resolution. No text, no watermark, no signature.
```

## Prompts
Add `isolated on a transparent background` (or `on a plain flat cream background`) to every prompt except #10 and #11.

**01-shrinathji-full.png** (portrait, ≥1600px tall)
`Shrinathji full standing figure, front-facing, left hand raised above head, dark swaroop, heavy gold jewellery, pearl and flower garlands, ornate shringar, peacock-feather crown, holding lotus flowers, symmetrical, centred`

**02-shrinathji-face.png** (1200px)
`Shrinathji face (mukharvind) close-up, large lotus eyes, ornate pagh turban with peacock feather and jewels, gold and pearl ornaments, symmetrical, front-facing`

**03-arch-gateway.png** (2000px wide)
`Golden carved Rajasthani haveli arch gateway, scalloped cusped arch, small domes and chhatris on top, carved pillars on both sides, gold foil detailing, completely empty centre, front elevation, symmetrical`

**04-cows-right.png** (1400px wide)
`Group of four white Pichwai cows walking to the right, orange handprints on their bodies, decorated collars with bells and tassels, gentle eyes, side view, overlapping in a row`

**05-cows-left.png**
`Group of three white Pichwai cows walking to the left, one turning its head back, one calf, orange handprints, decorated collars with bells, different arrangement from a simple mirror`

**06-peacock.png** (1000px)
`Single Indian peacock standing in side view, long tail hanging down, detailed feather eyes in teal and gold, crest on head`

**07-banana-plant.png** (800px)
`Cluster of banana and tropical plants, broad stylised leaves with fine vein lines, small flowers at the base, decorative Pichwai foliage`

**08-garland-top.png** (2400px wide, tileable)
`Horizontal row of hanging floral garlands for the top edge of a page: white jasmine strings, marigold strands, green vines, hanging down to different lengths, seamless horizontally repeating pattern`

**09-border-bottom.png** (2400px wide, tileable)
`Horizontal border strip of dense green shrubs dotted with small white flowers, wavy top edge, flat bottom edge, seamless horizontally repeating pattern`

**10-haveli-mint.png / 10-haveli-pink.png / 10-haveli-peach.png** (2400×1400)
`Background: Rajasthani palace haveli facade with jharokhas, arched windows and balconies, front elevation, very soft and faded, low contrast, washed-out watercolour feel, no people, pastel mint palette`
Generate once in mint, then re-run with `pastel pink palette` and `pastel peach palette`, keeping the same seed. Midjourney "Vary (Subtle)" also keeps the same composition.

**11-night-temple.png** (1600×2000, portrait)
`Background: deep dark teal night sky behind a white Nathdwara temple silhouette with domes and flags, soft mist and faint stars, gentle glow at the centre, calm and devotional, no figures`

**12a-krishna-flute.png**
`Shri Krishna seated on a rock playing the flute, peacock-feather crown, yellow pitambar, surrounded by three white Pichwai cows, side and front view`

**12b-devotee-offering.png**
`Female devotee (gopi) in a white sari with a gold border, standing in side view facing left, holding a platter of flowers and a diya as an offering`
