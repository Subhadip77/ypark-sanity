# 08. Image prompt library (v0.1)

You (the Owner) generate these images outside this repo with your image tool and send the files back. The agent uses the placeholder system until each file arrives. The agent never generates, downloads or substitutes images.

## 1. How this works
1. Pick an image ID below. Paste the **global style block** plus the **image prompt** into your tool. Paste the **negative prompt** if your tool has a field for it, otherwise append "Avoid: ..." to the prompt.
2. Generate 4 to 8 variations. Choose the one that matches the colour palette and has the cleanest details (no warped cars, no gibberish text).
3. Export the largest size available. Name the file exactly as in the table, for example `IMG-01_hero-ambient.png`. Put raw files in `raw-images/` locally (git-ignored).
4. Send the files and, for each, the exact prompt and tool name. The agent runs `scripts/optimise-images.mjs` (AVIF and WebP at 640, 1024, 1600, 2400 px wide) and logs each image in `docs/image-register.md`.
5. Check your tool's terms: commercial use must be allowed (D-16). Record it in the register.

## 2. What to generate and what not to
- **Generate**: atmosphere and scene photos where the screen of any phone is **dark and blank**. The agent places real or coded app UI on top. Image generators cannot render readable app screens or text reliably.
- **Do not generate**: app screenshots, logos, charts, text, UI, licence plates, people's faces, maps with labels. These are built in code or supplied by you (real YPartner screenshots are welcome and better than any generated mock).
- **One look across all images**: same palette, same time of day (blue hour), same lens feel. Consistency matters more than any single image.

## 3. Global style block (paste before every prompt)
```
Cinematic architectural photography, blue hour, deep navy and electric blue colour palette with soft cyan highlights and a little warm light from windows for contrast, shallow depth of field, clean uncluttered composition, wide dynamic range, subtle film grain, premium fintech brand imagery, calm and precise mood, photorealistic, sharp focus on subject, no text anywhere.
```

## 4. Global negative prompt
```
text, letters, numbers, words, watermark, logo, brand names, readable licence plates, signage text, distorted or melted cars, extra wheels, merged vehicles, human faces, crowds, cartoon, illustration, 3D render look, oversaturated orange or green, neon pink, stock photo smile, harsh HDR halos, lens flare, fisheye distortion, clutter
```

## 5. Image list
Sizes are the minimum to request. Ratios matter more than pixels: crop in the tool if needed. "Overlay" means the agent adds the brand gradient treatment from doc 04 section 11.

| ID | File name | Used on | Ratio and min size | Notes |
|---|---|---|---|---|
| IMG-01 | `IMG-01_hero-ambient` | Home hero background, behind the mesh at 25 to 35% | 16:9, 2880×1620 | Abstract-ish top-down view |
| IMG-02 | `IMG-02_owners-lot` | Owners page, "Who it is for" | 3:2, 2400×1600 | Small commercial lot, India |
| IMG-03 | `IMG-03_owners-hand-phone` | Owners page hero companion | 4:5, 1600×2000 | Hand and blank phone only |
| IMG-04 | `IMG-04_cities-street` | Cities page, problem section | 16:9, 2880×1620 | On-street bays, dusk |
| IMG-05 | `IMG-05_cities-zones-abstract` | Cities page background | 16:9, 2880×1620 | Abstract glowing zones |
| IMG-06 | `IMG-06_drivers-car-interior` | Drivers page hero companion | 4:5, 1600×2000 | No face, blank phone in mount |
| IMG-07 | `IMG-07_drivers-two-wheeler` | Drivers page, home audience tab | 1:1, 2000×2000 | Scooter in a marked bay |
| IMG-08 | `IMG-08_how-qr-scan` | How it works, journey step | 3:2, 2400×1600 | Abstract non-functional QR pattern |
| IMG-09 | `IMG-09_society-visitor-bays` | Owners page and blog (housing societies) | 3:2, 2400×1600 | Residential complex, visitor bays |
| IMG-10 | `IMG-10_mall-basement` | Home audience tab, blog | 16:9, 2880×1620 | Basement level, blue LED strips |
| IMG-11 | `IMG-11_about-city-dusk` | About page | 16:9, 2880×1620 | Indian city street at dusk |
| IMG-12a/b/c | `IMG-12a_blog-cover-abstract` etc. | Default blog cover (three variants) | 16:9, 2400×1350 | Abstract bay-grid objects |
| IMG-13 | `IMG-13_empty-bay-404` | 404 page, empty states | 16:9, 2400×1350 | One lit bay in a dark lot |

## 6. Prompts
Each prompt below is used **after** the global style block. Replace nothing; if the result is off, change one thing at a time and note it.

### IMG-01 Home hero ambient
```
Top-down aerial view of a modern parking lot in an Indian city at blue hour, rows of parked cars and scooters seen as small simple shapes, painted bay lines, thin glowing electric-blue light lines tracing paths from the entrance to a few individual bays, dark navy asphalt, soft pools of light, extremely clean and minimal, strong negative space on the left third of the frame.
```
Alt text (decorative): empty. Use as background only.

### IMG-02 Owners lot
```
Wide shot of a small private parking lot beside a mid-size commercial building in an Indian city at dusk, a few cars and scooters parked neatly in marked bays, an empty attendant booth with a warm light on, clean pavement, soft blue sky, calm and orderly, eye-level camera, no people.
```
Alt: A tidy private parking lot at dusk with cars and scooters in marked bays.

### IMG-03 Owners hand and phone
```
Close-up of a hand in a plain dark sleeve holding a modern smartphone with a completely dark blank screen at the entrance of a parking lot, shallow depth of field, blurred blue and warm lights of the lot in the background, no face visible, no logos on the phone, matte black phone, cinematic.
```
Alt: A hand holding a smartphone at a parking lot entrance.

### IMG-04 Cities street
```
Elevated view along a tree-lined Indian city street at dusk with clearly marked on-street parking bays, cars and scooters parked in neat lines, wet road reflecting blue and warm lights, calm traffic, slight blue colour cast, depth and perspective leading down the street, no readable signs.
```
Alt: A city street at dusk with marked on-street parking bays.

### IMG-05 Cities zones abstract
```
Abstract isometric city blocks made of dark glass on a deep navy background, parking zones outlined by thin glowing electric-blue lines, soft cyan highlights on a few blocks, very minimal, plenty of negative space on the right side, looks like a quiet control-room visual, no text, no map labels.
```
Alt (decorative): empty.

### IMG-06 Drivers car interior
```
Interior of a car at dusk seen from the passenger seat, a driver's hand on the steering wheel (no face, cropped at the shoulder), a smartphone in a dashboard mount with a dark blank screen, city lights softly blurred through the windscreen, blue and warm bokeh, calm mood.
```
Alt: A driver's hand on the steering wheel with a phone mounted on the dashboard.

### IMG-07 Drivers two-wheeler
```
A scooter parked in a marked parking bay on an Indian city street in the evening, shallow depth of field, blurred shop lights in the background, painted bay line visible on the ground, plain scooter with no brand marks, blue hour light, square composition.
```
Alt: A scooter parked in a marked bay on a city street.

### IMG-08 How it works QR scan
```
Close-up of a smartphone camera pointed at an abstract black-and-white square pattern on a plain placard fixed to a concrete pillar in a basement parking level, the phone screen is dark and blank, shallow depth of field, blue LED light strips in the background, the pattern is generic decoration and not a real QR code.
```
Alt: A phone being held up to scan a placard on a parking pillar.

### IMG-09 Society visitor bays
```
Entrance area of a gated residential housing society in India in the evening, a few marked visitor parking bays near the gate, residential buildings with lit windows in the background, tidy and calm, no boom barrier, no signage text, no people, blue hour.
```
Alt: Visitor parking bays at the entrance of a residential complex.

### IMG-10 Mall basement
```
Basement parking level of a modern shopping mall, clean painted bay markings, polished concrete floor with soft reflections, thin blue LED strips along the ceiling, a few cars parked far from the camera, long perspective, moody and calm, no signage, no text.
```
Alt: A clean basement parking level with blue lighting.

### IMG-11 About city dusk
```
Street in an Indian city at dusk with older heritage-style buildings and parked cars along the kerb, warm window lights against a deep blue sky, slight haze, quiet moment, wide framing, no readable signs, no people in focus.
```
Alt: An Indian city street at dusk with parked cars.

### IMG-12a/b/c Blog covers (abstract set)
```
Abstract composition of rounded rectangular glass and matte blocks arranged like parking bays on a deep navy surface, soft electric-blue rim light, subtle cyan glints, very shallow depth of field, studio product-photography style, clean negative space, no text.
```
Make three variants: (a) blocks in a tidy grid, (b) one block lit and the rest dark, (c) a single line of bays receding into the distance. Keep lighting identical.
Alt (decorative): empty.

### IMG-13 Empty bay (404)
```
Top-down view of a single empty parking bay lit by a soft blue spotlight in an otherwise dark parking lot, painted bay lines clearly visible, subtle texture on the asphalt, centred composition with lots of dark space, calm and quiet.
```
Alt: One empty parking bay lit in a dark lot.

## 7. Quality checklist before you send an image
- [ ] No readable text, numbers, logos or plates anywhere (zoom in and check signs and phone screens).
- [ ] Cars and scooters look correct (four wheels, no merged shapes).
- [ ] Colour sits in navy, electric blue and cyan. Not green, not orange-dominant.
- [ ] No recognisable face.
- [ ] Space for UI: the main subject is not dead centre if text sits beside it.
- [ ] Looks like the rest of the set (same time of day and lens feel).

## 8. Placeholder system (agent uses until files arrive)
- `PlaceholderImage` component renders a bay-grid gradient panel at the planned aspect ratio with `data-image-id="IMG-xx"`. No visible text.
- Every page must be fully designed and reviewable with placeholders. When a file arrives the agent swaps the source and does nothing else.
- `check-images.mjs` fails if a placeholder is rendered when `NEXT_PUBLIC_ALLOW_PLACEHOLDERS` is not set to `1`. Production builds never set it, so the site cannot launch with a placeholder.

## 9. Optional extras (not required)
- Real YPartner screenshots from your phone (PNG, native resolution, light theme if available, status bar clean). These replace the coded mock and are the single best trust-builder. Send up to 6.
- A short screen recording (MP4, under 10 s) of YPartner showing an entry being recorded, for the owners page. The agent will compress it and add a poster frame.
