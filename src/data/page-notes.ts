// Hand-written notes that only one prompt page has: what that page's sample result actually shows, which photo
// to upload for that scene, which dropdown picks work, and a follow-up message for the problem that scene is most
// likely to hit. They make each top page's text its own instead of the shared prompt blocks.
// Only write `tested` from a real run with a real photo, with its date. Describe samples from the image itself.

export interface PageNote {
  look: string;        // what the sample result shows
  photo: string;       // best photo to upload for this scene
  picks?: string;      // dropdown advice
  note?: string;       // something specific worth knowing about this prompt
  tested?: string;     // a real test with a real photo (never invented)
  fix: { problem: string; message: string };
}

export const PAGE_NOTES: Record<string, PageNote> = {
  // ---------------- 1980s ----------------
  '1980s-studio-portrait-painted-backdrop': {
    look: 'A seated studio portrait in front of a hand-painted garden backdrop with a balustrade, a pillar and flowers. Our sample wears a floral salwar kameez under direct flash, and the print has worn, curled edges like a photo kept in an album for forty years.',
    photo: 'A clear, front-facing photo in even light. Your hair is restyled into an 80s look, so a well-lit face matters more than your hairstyle in the photo.',
    picks: 'The garden backdrop with the salwar kameez or the polyester saree looks most like a real 80s studio print. The palace backdrop suits the safari suit.',
    fix: { problem: 'Looks too clean or too modern?', message: 'Make it look older: more fading, yellowed whites, visible film grain and worn, curled edges, like a 1985 print. Keep my face exactly the same.' },
  },
  '1980s-indian-cinema-hero-poster-look': {
    look: 'A full-length hero shot in a white wide-collar suit against a warm sunset hill, with painted-poster colour, a soft glow and heavy grain.',
    photo: 'A half-body or full-body photo, because the pose is standing and full-length.',
    note: 'Our sample added a red vintage car behind the hero, which the prompt does not ask for. If you want the car, paste the prompt, then type "with a red vintage car parked behind me" at the end before you send it.',
    fix: { problem: 'Face looks too smooth or plastic?', message: 'Keep the 1980s film look, but bring back my real skin texture and my exact face shape. Less glow on the face, same grain.' },
  },
  '1980s-college-campus-candid': {
    look: 'A family-album snapshot outside a colonial college building: books held against the chest, a bicycle in front, students walking behind and a slightly overexposed sky.',
    photo: 'A smiling photo works better than a serious one, because the scene asks for a smile.',
    picks: 'The bicycle with the cotton salwar kameez gives the most real college look. The Ambassador car suits the checked shirt and high-waisted trousers.',
    fix: { problem: 'Too many students in the background?', message: 'Keep the same image, but blur the people in the background and keep only two or three of them.' },
  },
  '1980s-hill-station-holiday-snapshot': {
    look: 'A holiday print at a viewpoint railing with misty blue hills, a hand-knitted sweater and muffler, a light leak on one side and an orange date stamp in the bottom-right corner (26 12 \'85 in our sample).',
    photo: 'An outdoor daylight photo matches the squinting-in-the-sun look best.',
    note: 'The date stamp is part of the look. For your own date, paste the prompt, then type "the date stamp reads 14 05 \'86" (any date) at the end before you send it.',
    fix: { problem: 'Date stamp missing or misspelled?', message: 'Add a small orange digital date stamp in the bottom-right corner, like an 80s film camera, reading 26 12 \'85. Change nothing else.' },
  },
  '1980s-wedding-reception-flash-photo': {
    look: 'The two of you standing in front of a marigold-and-tinsel stage under harsh flash, in a safari suit and a silk saree, with a white album border.',
    photo: 'One photo with both of you side by side, facing the camera at eye level.',
    picks: 'The heavy silk saree with the safari suit is the most 80s. The red bridal saree with the cream sherwani turns it into your own wedding photo.',
    fix: { problem: 'One face does not match?', message: 'Keep this image exactly the same. Change only the man\'s face (or the woman\'s face) to match the reference photo exactly. Do not change anything else.' },
  },
  '1980s-scooter-street-portrait': {
    look: 'Sitting sideways on a sky-blue scooter outside a tea stall with hand-painted chai and samosa pictures, in a printed shirt and flared trousers.',
    photo: 'A half-body or full-body photo, since the sitting pose shows your whole build.',
    picks: 'Sky blue with the printed shirt is the classic combination. Cream suits the white safari suit.',
    note: 'The prompt asks for tinted sunglasses. Our sample put them up on the head, which keeps your eyes visible and your face more accurate.',
    fix: { problem: 'Sunglasses hiding your eyes?', message: 'Move the sunglasses up onto my head so my eyes are visible. Keep everything else the same.' },
  },
  '1980s-saree-garden-polaroid': {
    look: 'An instant photo with a wide bottom border: a pink chiffon saree, a flower in the hair, flowering plants and a whitewashed house behind, soft washed-out colours.',
    photo: 'A photo where your hair is clearly visible, so its texture stays right.',
    note: 'The prompt asks for a long plait, but our sample kept loose curly hair. If you want the plait, ask for it in a follow-up.',
    fix: { problem: 'Want the 80s plait?', message: 'Change my hair into one long plait with a flower tucked in, 1980s style. Keep my face and everything else the same.' },
  },
  '1980s-disco-party-flash': {
    look: 'Mid-dance under a mirror ball with one arm raised, a shiny gold satin shirt, coloured lights and dancers blurred behind.',
    photo: 'A smiling or laughing photo. The scene is mid-laugh, and turning a serious face into a laugh can change it.',
    picks: 'The satin shirt and the sequin top catch the flash best.',
    fix: { problem: 'Motion blur on your face?', message: 'Keep the dancing pose but make my face completely sharp. Only the background may have motion blur.' },
  },
  '1980s-passport-studio-photo': {
    look: 'Head and shoulders on a pale-blue backdrop in a wide-collar shirt, with flat light, slightly yellowed paper and a thin white border.',
    photo: 'Your most straight-on, neutral photo, like a real passport photo. A big smile will not match the neutral expression.',
    note: 'Our sample added a small bindi. The prompt now tells the AI not to add one unless the scene asks, so if you want one, type "with a small bindi" at the end after you paste the prompt.',
    fix: { problem: 'Smiling instead of neutral?', message: 'Make the expression neutral with a closed mouth, like a real passport photo. Keep my face shape exactly the same.' },
  },
  '1980s-diwali-home-snapshot': {
    look: 'Lighting a clay diya on a verandah under direct flash, in a silk saree with a gold border, against a dark background with sparkler streaks and a white album border.',
    photo: 'A front-facing, smiling photo. The flash lights your face, so the light in your photo matters less.',
    picks: 'The silk saree gives the most nostalgic look. Pick the kurta-pyjama for men.',
    fix: { problem: 'Too dark?', message: 'Make the flash a little brighter on my face and add two or three more lit diyas on the floor. Keep the 1980s look.' },
  },

  // ---------------- Boys ----------------
  'boy-motorcycle-mountain-road': {
    look: 'A low-angle, full-body shot on a classic cruiser on a winding mountain road, in a black leather jacket and boots, with snow peaks and golden light behind.',
    photo: 'A full-body photo, because the shot shows your whole build and your legs on the bike.',
    picks: 'Golden hour matches our sample. Blue hour is moodier.',
    fix: { problem: 'Bike looks bent or broken?', message: 'Redraw the motorcycle as one complete, realistic cruiser with both wheels on the road. Keep me and the background the same.' },
  },
  'boy-formal-suit-studio-headshot': {
    look: 'A chest-up studio portrait in a navy suit with an open white shirt on a dark grey backdrop, with soft light from the left and a gentle rim light.',
    photo: 'Your sharpest, best-lit face photo. This is a close-up, so face detail matters most.',
    picks: 'For LinkedIn or a resume, pick the black suit or the black bandhgala with the dark grey backdrop.',
    fix: { problem: 'Skin looks airbrushed?', message: 'Keep this exact image, but make my skin texture natural, not smoothed, and keep my real face shape.' },
  },
  'boy-street-style-neon-night': {
    look: 'Standing in a narrow lane lit by pink and blue neon, in a black hoodie with hands in pockets, with wet ground reflecting the light.',
    photo: 'A photo with your face in clear, neutral light. Neon colour can hide your real skin tone, so start from a well-lit face.',
    note: 'The scene says "looking slightly away". The prompt keeps your face toward the camera so it stays accurate; only your eyes may look away.',
    fix: { problem: 'Skin turned pink or blue?', message: 'Keep the neon colours on the walls and the ground, but keep my skin tone natural, as in my photo.' },
  },
  'boy-traditional-kurta-haveli': {
    look: 'Standing in a haveli courtyard with carved wooden doors and arches, in a white kurta, adjusting the sleeve cuff, in warm side light.',
    photo: 'A half-body or full-body photo, because the pose shows your arms and build.',
    picks: 'A white or cream kurta suits Eid and Diwali posts. Pick the ivory sherwani for weddings.',
    fix: { problem: 'Hands look odd?', message: 'Fix my hands: five fingers on each, one hand adjusting the other sleeve cuff naturally. Keep everything else the same.' },
  },
  'boy-rain-street-umbrella-cinematic': {
    look: 'Standing on a rainy street at dusk in a long dark coat, holding a black umbrella, with headlights blurred behind and raindrops caught in the light.',
    photo: 'Any clear, front-facing photo. The coat covers your body, so your build matters less here.',
    note: 'The scene says walking and looking ahead. Our sample faces the camera, which keeps your face accurate.',
    fix: { problem: 'Face too dark under the umbrella?', message: 'Add soft light on my face from a street lamp so my face is clearly visible under the umbrella. Keep the rain and the colours.' },
  },
  'boy-sherwani-wedding-guest': {
    look: 'A waist-up portrait at a wedding venue with marigold strings and fairy lights, in an ivory sherwani, adjusting a watch, with guests blurred behind.',
    photo: 'A smiling, front-facing photo. This is a waist-up shot, so your face is large in the frame.',
    picks: 'The navy bandhgala suits a reception. Pick the white veshti and silk shirt for a South Indian wedding.',
    fix: { problem: 'Hands or watch look wrong?', message: 'Fix the hands and the watch: one hand adjusting a watch on the other wrist, five fingers on each hand. Keep everything else the same.' },
  },
  'boy-beach-white-shirt-sunset': {
    look: 'Full-length on the shoreline at sunset in a white linen shirt with rolled sleeves and beige trousers, with waves around the ankles and the sun low behind.',
    photo: 'A full-body photo, because this is a full-length shot.',
    note: 'The scene says "looking out to sea". The prompt keeps your face toward the camera so it stays accurate.',
    fix: { problem: 'Face too dark against the sunset?', message: 'Keep the sunset behind me, but light my face softly from the front so it is clearly visible.' },
  },
  'boy-vintage-car-roadside': {
    look: 'Leaning on a red vintage car on an empty tree-lined road, arms folded, in a leather jacket over a white tee, with long golden-hour shadows.',
    photo: 'A full-body photo, because this is a full-length shot.',
    picks: 'The red car with the leather jacket is the classic look. The cream car with a linen shirt and sunglasses is softer.',
    fix: { problem: 'Car looks bent or split?', message: 'Redraw the car as one complete vintage car parked beside me, front and rear lined up, with no badges and no readable number plate. Keep me the same.' },
  },

  // ---------------- Couple ----------------
  'couple-pre-wedding-palace-steps': {
    look: 'Seated on sandstone steps under carved arches, one of you a step higher, hands joined on a lap, in a red lehenga and an ivory sherwani, in warm light, framed from the knees up.',
    photo: 'One photo of both of you facing the camera, ideally taken by someone else at eye level.',
    tested: 'We ran this prompt on 27 Nov 2026 with a real couple selfie taken from below, not a model photo. ChatGPT kept both faces, her nose pin and his full beard, framed from the knees up. Gemini kept both faces recognisable, but framed the couple full-length, so the faces came out smaller.',
    fix: { problem: 'Faces too small in Gemini?', message: 'Same image, but closer: crop from the waist up so both faces are bigger. Keep everything else the same.' },
  },
  'couple-golden-hour-field-walk': {
    look: 'Walking toward the camera through tall golden grass, holding hands, in a white dress and a beige linen shirt, with the low sun behind giving a warm rim of light on the hair.',
    photo: 'One photo of both of you facing the camera at eye level.',
    picks: 'The pastel saree with a white kurta gives a traditional version. Matching white outfits feel more like a pre-wedding shoot.',
    fix: { problem: 'Hands not holding?', message: 'Make our hands clearly held together at waist height, with five fingers on each hand. Keep everything else the same.' },
  },
  'couple-rain-umbrella-street': {
    look: 'Under one red umbrella on a rainy night street, in long coats, one of you holding the umbrella over both, with the wet road reflecting city lights.',
    photo: 'One photo of both of you standing close and facing the camera.',
    picks: 'The red umbrella stands out most at night. The transparent one shows more of the rain.',
    fix: { problem: 'Faces too dark?', message: 'Light both our faces softly from a street lamp in front of us. Keep the rain, the umbrella and the colours.' },
  },
  'couple-beach-sunset-silhouette': {
    look: 'Barefoot side by side on the sand at sunset, holding hands, in white outfits, with the orange sun low over the sea. The faces are lit from the front, not turned into silhouettes.',
    photo: 'A half-body or full-body photo of both of you.',
    picks: 'White beachwear matches our sample. The light saree with a white shirt gives a desi version.',
    fix: { problem: 'Faces dark like silhouettes?', message: 'Keep the sunset, but light both faces softly from the front so we are clearly recognisable.' },
  },
  'couple-cafe-window-coffee-date': {
    look: 'Side by side at a round wooden table by a window, holding coffee cups, in sweaters, with a croissant and a muffin on the table and plants and bookshelves behind.',
    photo: 'One photo of both of you facing the camera, ideally sitting.',
    picks: 'Casual sweaters suit a winter post. The kurti and casual shirt give an everyday look.',
    fix: { problem: 'Cups or hands look odd?', message: 'Fix our hands: each of us holds one cup naturally, with five fingers on each hand. Keep everything else the same.' },
  },

  // ---------------- Christmas ----------------
  'christmas-tree-fairy-lights-portrait': {
    look: 'Beside a decorated tree with red baubles and fairy-light bokeh, in a red cable-knit sweater, holding a wrapped gift.',
    photo: 'A smiling, front-facing photo. The prompt adds the warm indoor light itself.',
    picks: 'The red sweater is the classic look. The red saree with a gold border gives a desi Christmas photo.',
    fix: { problem: 'Skin looks too orange?', message: 'Keep the warm Christmas mood, but make my skin tone natural, as in my photo.' },
  },
  'christmas-couple-star-lantern-balcony': {
    look: 'On a balcony with a large glowing paper star, one of you reaching up to hold it, in matching red Christmas-pattern sweaters, with string lights along the railing.',
    photo: 'One photo of both of you facing the camera.',
    picks: 'Matching red and white sweaters copy our sample. The red saree with a white shirt gives a desi version.',
    fix: { problem: 'Star missing or too small?', message: 'Make the paper star lantern bigger and glowing warmly between us, with one of us holding it. Keep our faces the same.' },
  },
  'santa-hat-cafe-window-portrait': {
    look: 'At a cafe window in a red Santa hat and a cream turtleneck, both hands around a hot chocolate, with a wreath and a poinsettia nearby and reflections in the glass.',
    photo: 'A front-facing photo with your hair visible. The hat sits on top of your own hairstyle.',
    note: 'The scene says "looking out of the window". The prompt keeps your face toward the camera, with your eyes glancing outside.',
    fix: { problem: 'Reflection shows a different face?', message: 'Remove my reflection from the window glass, or make it a soft, blurred shape. Keep everything else the same.' },
  },
  'snowy-street-christmas-market-walk': {
    look: 'Full-length on a snowy cobbled lane lined with lit wooden stalls, in a long black overcoat and a checked scarf, with snowflakes caught in the light.',
    photo: 'A full-body photo, because this is a full-length shot.',
    note: 'The scene says "looking back over my shoulder". The prompt keeps your face toward the camera so it stays accurate.',
    fix: { problem: 'Snow covering your face?', message: 'Keep the falling snow, but keep my face clear of snowflakes and sharp.' },
  },

  // ---------------- New Year ----------------
  'new-year-rooftop-fireworks-portrait': {
    look: 'On a rooftop at midnight with fireworks bursting behind, in a black blazer, holding a lit sparkler, with city lights below.',
    photo: 'A laughing or smiling photo, because the scene asks for a laugh.',
    picks: 'The black blazer or the shimmering black saree works best against the night sky.',
    fix: { problem: 'Sparkler glare on your face?', message: 'Keep the sparkler, but tone down its glare so my face is evenly lit and sharp.' },
  },
  'new-year-couple-midnight-countdown': {
    look: 'Side by side at a rooftop party with your arms around each other, in black party wear, with fireworks and fairy lights overhead and guests blurred behind.',
    photo: 'One photo of both of you facing the camera.',
    picks: 'The red dress with the black suit stands out most against the night.',
    fix: { problem: 'Guests too sharp?', message: 'Blur the guests in the background more so we stand out. Keep our faces the same.' },
  },
  'happy-new-year-2027-balloon-frame': {
    look: 'In front of a party wall with large gold foil balloons spelling 2027, one fist raised, in a black shirt, with confetti falling.',
    photo: 'Any clear, front-facing photo.',
    note: 'AI tools sometimes get numbers wrong. Check that the balloons read 2027 before you post.',
    fix: { problem: 'Wrong number on the balloons?', message: 'Fix the balloons so they spell 2027 exactly once, in this order: 2, 0, 2, 7. Change nothing else.' },
  },
  // ---------------- Added 29 Nov 2026: sample results described from the images themselves ----------------
  'birthday-diya-flowers-saree-girl': {
    look: 'A woman in a red silk saree with a gold border sits on the floor of a traditional house, chin on her hand, with a small cake, lit brass lamps and marigolds in front of her and a jasmine garland in her hair.',
    photo: 'A clear front-facing photo with your hair visible, because the scene adds flowers in the hair. A smiling or soft-smile photo suits the calm pose.',
    fix: { problem: 'Candles or lamps look fake or too bright?', message: 'Keep the same picture, but make the candle and lamp light softer and warmer, with a gentle glow on my face. Do not change my face.' },
  },
  'birthday-kid-boy-safari-party': {
    look: 'A smiling boy in a khaki safari shirt and hat sits at a wooden table with a small cake and candles, with jungle leaves, soft toys of a giraffe, lion and elephant, and green and orange balloons around him.',
    photo: 'A bright, clear photo of the child looking at the camera. Avoid hats or hands that cover the face, so the AI can copy it properly.',
    note: 'Use this for your own child only, with a photo you have the right to use.',
    fix: { problem: 'The face looks older or different?', message: 'Keep the party scene, but make the face match my uploaded photo exactly, including the age, cheeks and hairline. Same smile.' },
  },
  'viral-heavenly-light-rays-clouds-portrait': {
    look: 'A man in a white shirt and sunglasses kneels on a bed of clouds with his arms spread wide, with golden sun rays breaking through orange clouds behind his head.',
    photo: 'A photo where your arms and upper body are visible, because the pose is full-body with open arms. Even light on the face works best.',
    fix: { problem: 'Clouds look flat or the light is too strong?', message: 'Keep the same pose, but make the clouds softer and layered, and lower the sun glow so my face stays clearly visible and natural.' },
  },
  'collage-torn-paper-scrapbook': {
    look: 'A scrapbook page with torn-edge paper, tape, dried flowers and small doodles, holding four photos of the same man: two portraits, one standing full-length and one close-up of the eyes.',
    photo: 'One clear front-facing photo is enough, because the prompt builds the four shots from it. A second photo of you standing full-length helps the standing frame.',
    fix: { problem: 'The four photos look too similar?', message: 'Keep the scrapbook layout, but give each of the four photos a different pose, outfit colour and background. Same face in all four.' },
  },
  'movies-romantic-hero-hill-station': {
    look: 'A man with curly hair in a cream knit sweater and a brown checked scarf blowing in the wind, standing in a flower meadow with misty green hills behind him, with sunglasses pushed up on his head.',
    photo: 'A half-body photo in daylight. Photos with the head slightly tilted look natural for the hero-shot pose.',
    fix: { problem: 'Too much like a filter, not a movie still?', message: 'Keep the scene, but make it look like a real film still: natural skin texture, soft cloudy light, and slight film grain. Same face.' },
  },
  'birthday-cake-cutting-rooftop-boy': {
    look: 'A man in a printed shirt and sunglasses cuts a chocolate cake on a rooftop at dusk, with string lights overhead, a city skyline in the background and a vase of white flowers beside the cake.',
    photo: 'A half-body photo facing the camera, ideally with your hands visible, because the scene shows you cutting the cake.',
    fix: { problem: 'Hands or the knife look wrong?', message: 'Keep everything the same, but fix my hands: five natural fingers, holding the knife correctly and cutting the cake. Do not change my face.' },
  },
  'cinematic-neon-alley-night-portrait': {
    look: 'A woman in a black bomber jacket and white top stands in a narrow wet alley at night, lit from the left by pink and blue neon and from the right by a warm lamp, with steam in the background.',
    photo: 'A clear front-facing photo with even light on the face. The neon colours come from the prompt, so you do not need a coloured photo.',
    fix: { problem: 'Neon colours wash out the face?', message: 'Keep the neon alley, but keep my skin tone natural and my face clearly lit, with the pink and blue only as rim light on my hair and jacket.' },
  },
  'cinematic-rooftop-teal-orange-skyline-boy': {
    look: 'A man in a black shirt and sunglasses leans on a rooftop railing at sunset, with an orange sun and teal sky, a hazy city skyline and a few birds in the distance.',
    photo: 'A half-body photo, standing, so the lean on the railing looks natural. Photos taken in daylight match the sunset colours.',
    fix: { problem: 'Teal and orange look too strong?', message: 'Keep the sunset skyline, but reduce the teal and orange grading by about a third so my skin tone looks natural. Same face.' },
  },
  'cinematic-candlelit-period-drama-girl': {
    look: 'A woman in a deep red and gold silk saree with a gold necklace sits in an old carved chair beside a curtained window, with a candelabra lit behind her and warm shadows across the room.',
    photo: 'A clear front-facing photo with your shoulders visible, because the necklace and saree frame the face.',
    fix: { problem: 'The saree or jewellery looks messy?', message: 'Keep the scene and light, but make the saree drape and gold necklace neat and realistic. Do not change my face or hair.' },
  },
  'cinematic-black-white-film-noir-portrait': {
    look: 'A black and white portrait of a man in a dark jacket and open white shirt, resting his chin on his hand, with window-blind shadows across his face and wall, a thread of smoke and a table in the foreground.',
    photo: 'A front-facing photo with some contrast in the light. Because the face is half in shadow, your face should be clearly visible in the original.',
    fix: { problem: 'Face is too dark in the shadow?', message: 'Keep the black and white film noir look, but let a bit more light fall on the eye in shadow, so my face stays recognisable. Same grain.' },
  },
  'cinematic-foggy-forest-film-still': {
    look: 'A woman in an olive jacket and dark trousers walks towards the camera along a forest path, with morning fog, sun rays through the trees and wet green plants at the edges.',
    photo: 'A full-body or three-quarter photo, because she walks on a path. A photo of you standing straight gives the best walking pose.',
    fix: { problem: 'Face is too small to recognise?', message: 'Keep the forest path, but frame me closer, from the knees up, so my face is larger and clearly visible. Same fog and light.' },
  },
  'birthday-sparkler-night-boy': {
    look: 'A man in a black shirt and sunglasses holds a lit sparkler in each hand on a rooftop at night, with string lights and the city glowing behind him.',
    photo: 'A half-body photo facing the camera, ideally with both hands visible, because he holds a sparkler in each hand.',
    fix: { problem: 'The sparklers look fake?', message: 'Keep the pose, but make the sparklers look real: bright white-gold sparks with a soft glow on my hands and face. Same face.' },
  },
  'birthday-pastel-balloon-arch-girl': {
    look: 'A woman in a pink floral midi dress and sandals holds a bunch of balloons in front of a pink, cream and gold balloon arch, in a bright room with a white window and confetti on the wooden floor.',
    photo: 'A full-body photo, standing, because the whole dress and the arch show. A bright photo with a smile works best.',
    fix: { problem: 'Balloons look uneven or unreal?', message: 'Keep the scene, but make the balloon arch neat and realistic, with balloons of different sizes in pink, cream and gold. Do not change my face or dress.' },
  },
  'cinematic-double-exposure-forest-portrait': {
    look: 'A double-exposure portrait: a man in sunglasses seen in profile, with a misty pine forest filling his hair, neck and shirt, on a soft peach background.',
    photo: 'A side-profile or three-quarter photo gives the cleanest double exposure. A plain, light background in your photo helps.',
    fix: { problem: 'Forest covers too much of the face?', message: 'Keep the double exposure, but keep my face clear and unblended, with the forest only in my hair, neck and shirt. Same soft peach background.' },
  },
  'holi-couple-gulal-moment': {
    look: 'A man smears pink gulal on a smiling woman\'s cheek while she holds a plate of pink and yellow colour powder, with clouds of pink powder in the air and colour splashed over their white clothes.',
    photo: 'One clear photo with both faces visible and close together, and both people smiling.',
    fix: { problem: 'Colour covers the faces too much?', message: 'Keep the Holi scene, but keep both faces clean enough to recognise, with colour only on the cheeks and clothes. Same smiles.' },
  },
  'birthday-family-cake-table-celebration': {
    look: 'Five family members of different ages sit and stand behind a table with a white cake with candles and fruit, in a warm living room with fairy lights and balloons, the birthday girl in the centre.',
    photo: 'A group photo where every face is clearly visible. If you only have separate photos, run the scene once and ask for each person to be added in the same chat.',
    note: 'More people means more chances for a face to drift, so check each face against your original.',
    fix: { problem: 'One person\'s face changed?', message: 'Keep the scene, but fix the person on the left: their face must match my uploaded photo exactly. Do not change anyone else.' },
  },
  'cinematic-rain-noir-street-boy': {
    look: 'A man in a long black coat, black shirt and sunglasses stands on a rainy city street at night, with rain streaks, wet road reflections and blurred orange and teal shop lights behind him.',
    photo: 'A half-body or full-body photo, standing straight. The rain and reflections come from the prompt.',
    fix: { problem: 'Rain hides the face?', message: 'Keep the rainy night street, but keep my face dry and clearly lit, with the rain only around and behind me. Same face.' },
  },
  'girl-monsoon-balcony-chai': {
    look: 'A woman in a floral cream saree with a maroon blouse leans on a balcony railing holding a cup of chai, looking away with a smile, with heavy rain and green trees behind her.',
    photo: 'A half-body photo in soft daylight. A photo where you look slightly to the side matches the pose.',
    fix: { problem: 'Rain looks fake?', message: 'Keep the balcony, but make the rain look natural: fine streaks in the background and a few drops on the railing. Do not change my face or saree.' },
  },
  'birthday-candle-glow-portrait-girl': {
    look: 'A close portrait of a woman with her eyes closed and hands together, making a wish in front of a cake with lit candles and strawberries, with warm candle light on her face and soft lights in a dark background.',
    photo: 'A close-up photo of your face, eyes open. The closed eyes come from the prompt, so the AI needs your open-eye photo to copy your face properly.',
    fix: { problem: 'Candle light looks too orange on the skin?', message: 'Keep the candle glow, but keep my real skin tone natural, with only a soft warm light on my face. Same wish pose.' },
  },
  'birthday-kid-girl-princess-balloons': {
    look: 'A smiling girl in a pink tulle party dress and a small silver tiara sits on a cream rug behind a pink and white cake with candles, with pink and white balloons and petals around her.',
    photo: 'A bright, clear photo of the child looking at the camera, without a hat or hair across the face.',
    note: 'Use this for your own child only, with a photo you have the right to use.',
    fix: { problem: 'The face looks older or different?', message: 'Keep the party scene, but make the face match my uploaded photo exactly, including the age and hairline. Same smile.' },
  },
  'valentine-rain-dance-street': {
    look: 'A couple dances in the rain on a night street: he holds her hand up as she spins in a flowing red dress, under a warm street lamp with heavy rain and wet road reflections.',
    photo: 'One clear photo with both faces visible. A full-body photo helps the dress and the spin look right.',
    fix: { problem: 'The two faces look alike?', message: 'Keep the rain dance, but make each face match its own person in my photo. The man and the woman must look different from each other.' },
  },
  'supercar-power-couple-showroom-pose': {
    look: 'A couple in all-black outfits poses at night on an empty road beside a black car, he leans on the bonnet with his arm around her, with street lights in the background.',
    photo: 'A full-body photo of both of you standing, because the pose uses the full height of both people.',
    fix: { problem: 'Heights or car look wrong?', message: 'Keep the pose, but keep our real height difference, and make the car a realistic black luxury car with correct headlights. Do not change our faces.' },
  },
  'groom-sherwani-safa-entrance': {
    look: 'A man in a cream embroidered sherwani with a maroon turban and feather stands with his hands clasped in front of a doorway covered in jasmine garlands and marigolds.',
    photo: 'A front-facing, half- or full-body photo with your head uncovered, so the turban fits properly.',
    fix: { problem: 'Turban sits oddly or hides the forehead?', message: 'Keep the sherwani and doorway, but tie the maroon turban neatly and straight, with my forehead and ears visible. Do not change my face.' },
  },
  'car-poses-driver-seat-window-portrait': {
    look: 'A man in sunglasses and a black t-shirt rests his arm on the open window of a black SUV, looking at the camera, with trees reflected in the glass and wing mirror.',
    photo: 'A half-body photo facing the camera with one arm visible, because his arm rests on the window.',
    fix: { problem: 'Arm or window looks unnatural?', message: 'Keep the car and pose, but fix my arm so it rests naturally on the window edge, with a correct hand and sleeve. Do not change my face.' },
  },
  'remove-glare-from-glasses': {
    look: 'A smiling bearded man in dark-framed glasses and a black polo, against a plain light wall, with clear eyes behind the lenses and no white light spots on the glass.',
    photo: 'The photo that has the glare, with your face clearly visible. The prompt only works on the glasses, so use the original photo, not a filtered one.',
    fix: { problem: 'Glare is still visible, or the eyes changed?', message: 'Remove the remaining glare and reflections from my glasses, and keep my eyes exactly as in my photo. Do not change anything else.' },
  },
  'independence-day-tricolour-face-paint': {
    look: 'A smiling man in a white linen kurta holds a small Indian flag up to his shoulder, with a small tricolour painted on his cheek, against a clear blue sky.',
    photo: 'A bright outdoor or well-lit photo, facing the camera with one hand free to hold the flag.',
    note: 'The prompt only asks for a small tricolour on one cheek. Check the flag colours and the Ashoka Chakra before you share it.',
    fix: { problem: 'Flag colours or the chakra look wrong?', message: 'Fix the flag so the stripes are saffron, white and green in that order, with a navy blue Ashoka Chakra in the middle. Do not change my face.' },
  },
  'valentine-candlelight-dinner-terrace': {
    look: 'A couple sits close at a dark marble table on a rooftop terrace at night, holding hands, with candles, red roses in a small vase and rose petals on the table, and city lights behind them.',
    photo: 'One clear photo with both faces visible, sitting close together, both facing the camera.',
    fix: { problem: 'Hands look wrong?', message: 'Keep the scene, but fix our hands on the table: five natural fingers each, gently holding each other. Do not change our faces.' },
  },
  'south-indian-wedding-mandapam-couple': {
    look: 'A couple sits on a wedding stage wearing jasmine and red rose garlands, he in a white shirt and dhoti, she in a red and gold silk saree, with a brass lamp and banana leaves behind them.',
    photo: 'One clear photo with both faces visible. Both faces should be clearly lit, because the jewellery and garlands add detail around them.',
    fix: { problem: 'Garlands look flat or the saree is messy?', message: 'Keep the wedding stage, but make the garlands full and realistic, with jasmine and red roses, and drape the saree neatly. Do not change our faces.' },
  },
  'maha-shivratri-temple-lamp-portrait': {
    look: 'A man in a white kurta holds a lit brass lamp in both hands in front of a stone temple at night, with hundreds of small oil lamps glowing on the steps and a temple tower in the background.',
    photo: 'A front-facing, half-body photo with your hands in view, because he holds the lamp in front of his chest.',
    fix: { problem: 'Lamp or hands look off?', message: 'Keep the temple scene, but fix my hands so they hold the brass lamp naturally, with a clear flame and a soft light on my face. Same face.' },
  },
  'wedding-family-group-stage-photo': {
    look: 'Five family members stand in a row on a wedding stage in front of a flower backdrop: two men in cream kurtas and three women in silk sarees in pink, green and purple.',
    photo: 'A group photo where every face is clearly visible. If you only have separate photos, run the scene once and ask for each person to be added in the same chat.',
    note: 'More people means more chances for a face to drift, so check each face against your original.',
    fix: { problem: 'One person\'s face changed?', message: 'Keep the scene, but fix the person in the middle: their face must match my uploaded photo exactly. Do not change anyone else.' },
  },
  'karwa-chauth-moon-sieve-couple': {
    look: 'A couple stands on a rooftop under a full moon: she holds a decorated sieve and a lit puja thali in a red saree with a sindoor mark, he stands beside her in a cream kurta.',
    photo: 'One clear photo with both faces visible. A photo where the woman has her hands free helps the sieve and thali.',
    fix: { problem: 'Sieve or thali looks odd?', message: 'Keep the scene, but make the sieve a round decorated metal sieve held up in her hand, and the thali with a lit lamp in the other. Do not change our faces.' },
  },
  'girl-street-style-city-walk': {
    look: 'A woman in a white shirt, wide-leg blue jeans and white sneakers, with a canvas tote bag, crosses a zebra crossing on a sunny city street, looking at the camera, with a car and shops behind her.',
    photo: 'A full-body photo, standing, so the jeans and sneakers can be drawn correctly.',
    fix: { problem: 'Walking pose looks stiff?', message: 'Keep the street, but make my walking pose more natural, mid-step with a relaxed arm swing, and the tote bag on my shoulder. Same face.' },
  },
  'bakrid-morning-prayer-portrait': {
    look: 'A woman in a light pink embroidered kurta with a dupatta places her hand on her chest and smiles, with a white mosque and a crowd in white clothes behind her in morning light.',
    photo: 'A clear front-facing photo with your shoulders visible. Keep your hair as it is in the photo; the prompt does not cover your head.',
    note: 'The prompt keeps the scene respectful and does not add text or symbols. If you want your head covered, add that to the end of the prompt.',
    fix: { problem: 'The crowd looks blurry or odd?', message: 'Keep the same scene, but make the people in the background softly out of focus and natural, and keep my face sharp. Same morning light.' },
  },
  'boy-gym-mirror-fitness-portrait': {
    look: 'A man in a black sleeveless vest and shorts sits on a bench in a gym holding a dumbbell, with a white towel round his neck, racks and weights behind him and warm overhead lights.',
    photo: 'A half- or full-body photo, so your arms and build are shown correctly.',
    note: 'The prompt keeps your real build. If the AI makes the arms bigger than yours, use the fix message below.',
    fix: { problem: 'Body looks bigger than mine?', message: 'Keep the gym scene, but make my build and arm size match my uploaded photo exactly, without extra muscle. Do not change my face.' },
  },
  'wedding-couple-varmala-moment': {
    look: 'A couple holds jasmine and red rose garlands facing the camera at the varmala moment, with rose petals falling around them, guests smiling behind and a flower-covered stage above.',
    photo: 'One clear photo with both faces visible. Both people should look towards the camera.',
    fix: { problem: 'Garlands or hands look wrong?', message: 'Keep the scene, but make each of us hold a full garland in both hands, with natural fingers. Do not change our faces.' },
  },
  'independence-day-kite-terrace': {
    look: 'A smiling woman in a white chikankari kurta flies a tricolour kite from a terrace, with a small flag painted on her cheek, a blue sky and old city rooftops and domes in the background.',
    photo: 'A bright outdoor photo of you smiling, with your hair loose. The pose looks up and to the side.',
    note: 'Check the kite colours and the cheek flag before you share it.',
    fix: { problem: 'Kite string or kite looks odd?', message: 'Keep the scene, but make the kite a clear saffron, white and green kite, with a thin string running to my hand. Do not change my face.' },
  },
  'valentine-heart-balloons-park': {
    look: 'A couple stands close in a green park, he in a red shirt holding a bunch of red heart balloons and she in a white dress, both smiling at the camera in soft daylight.',
    photo: 'One clear photo with both faces visible, standing close together and smiling.',
    fix: { problem: 'Balloons look flat or the hands are odd?', message: 'Keep the park, but make the heart balloons shiny and round with strings in his hand, and fix our hands. Do not change our faces.' },
  },
  'bakrid-family-feast-table': {
    look: 'Five family members of different ages sit around a wooden dining table laden with biryani, kebabs, fruit and sweets, in a warm home with a cabinet behind them, everyone smiling at the camera.',
    photo: 'A group photo where every face is clearly visible. If you only have separate photos, run the scene once and ask for each person to be added in the same chat.',
    note: 'More people means more chances for a face to drift, so check each face against your original.',
    fix: { problem: 'One person\'s face changed?', message: 'Keep the scene, but fix the person on the far left: their face must match my uploaded photo exactly. Do not change anyone else.' },
  },
  'chhath-puja-river-sunrise-arghya': {
    look: 'A woman in a yellow saree with a sindoor mark holds a bamboo basket of fruit, coconut and a lit lamp, standing in a river at sunrise, with an orange sky and other people bathing in the distance.',
    photo: 'A clear front-facing photo with your shoulders visible, in soft light.',
    fix: { problem: 'Basket or lamp looks wrong?', message: 'Keep the river sunrise, but make the basket a bamboo soop with fruit, a coconut and one lit lamp, held in both hands. Do not change my face.' },
  },
  // ---------------- Family & group, Christmas, top pages (29 Nov, written from the sample images) ----------------
  'family-portrait-living-room-studio-look': {
    look: 'A couple standing shoulder to shoulder against a plain warm-beige studio backdrop, in matching cream: a cream-and-gold printed saree and a cream linen shirt. The light is soft and even with no harsh shadows, like a framed portrait from a photo studio.',
    photo: 'Our original was a close crop of a couple at home, with a third person cut off at the edge. The result kept only the two whole faces, so make sure everyone you want is fully inside your photo.',
    picks: 'Warm beige with coordinated white and cream gives the classic studio look of our sample. Deep green suits traditional festive wear.',
    fix: { problem: 'Someone at the edge of the photo went missing?', message: 'Include every person from my photo, including the person at the far right edge. Keep all faces exactly the same.' },
  },
  'family-grandparents-generations-portrait': {
    look: 'Five people on and around a grey sofa: the grandmother in a lilac floral saree sits in the middle, the parents sit beside her in a purple silk saree and a cream shirt with a mundu, and a son and daughter stand behind. Soft window light, a table lamp and a brass wall ornament give it a warm home feel.',
    photo: 'One photo with all three generations in it, where the older faces are as sharp as the younger ones. A blurry face is the one most likely to lose its wrinkles or change.',
    picks: 'Their original clothes keeps everyone recognisable. Traditional Indian festive wear gives the silk-saree look of our sample.',
    note: 'The prompt seats the eldest in the centre. For a different order, add it at the end before you send, for example "father seated on the left".',
    fix: { problem: 'Grandparents look younger than they are?', message: 'Keep everyone at their real age. Do not smooth wrinkles or darken grey hair on the grandparents. Keep all faces exactly as in my photo.' },
  },
  'family-beach-sunset-walk-group': {
    look: 'A couple walking hand in hand along the waterline at sunset, with the sun low over the sea, palm trees and rocks on the right and small splashes at their ankles. She wears a cream printed saree and he wears a white shirt with a cream mundu.',
    photo: 'Our sample came from a head-and-shoulders photo, and the AI still drew full bodies walking. A photo that shows your build gives more accurate heights and body shapes.',
    picks: 'Golden hour or sunset gives the glowing sea of our sample. Soft morning light is kinder to faces if your photo has strong shadows.',
    fix: { problem: 'Faces too dark against the sunset?', message: 'Keep the sunset behind us, but light our faces softly from the front so every face is clear and bright. Do not change our faces.' },
  },
  'family-diwali-diya-courtyard-group': {
    look: 'A couple sitting on a courtyard floor behind a flower-petal rangoli ringed with lit diyas. More diyas line the steps behind them, with marigold strings and fairy lights. She wears a purple and gold silk saree; he wears an orange silk kurta with a cream dhoti and has an arm around her shoulder.',
    photo: 'One photo with everyone close together and faces evenly lit. Our sample started from a simple indoor photo of a couple, and the AI built the sitting pose.',
    picks: 'Silk sarees and kurtas, or matching orange and gold, give the richest Diwali colours.',
    fix: { problem: 'Too many diyas, or they look fake?', message: 'Keep the scene, but use fewer diyas: one ring around the rangoli and a few on the steps, with small real flames. Do not change our faces.' },
  },
  'family-hill-station-road-trip-group': {
    look: 'Five people at a misty roadside viewpoint with green, cloud-covered hills behind and a black SUV parked on the left. They wear jackets, cardigans and a shawl. The grandmother in the middle holds a steel flask and the daughter on the right holds a cup of tea.',
    photo: 'One photo where everyone is standing, so heights stay right. Faces should be clear; the misty light is soft, so it will not hide a blurry face.',
    picks: 'Light jackets and sweaters look most natural for a cool hill-station morning.',
    note: 'Our sample added a tea flask and a cup that the prompt does not ask for. If you do not want them, add "no cups or flasks" at the end before you send.',
    fix: { problem: 'The car covers someone?', message: 'Move the parked car further back on the left so it does not cover anyone. Keep all of us and our faces exactly the same.' },
  },
  'family-wedding-guest-group-photo': {
    look: 'Five guests in front of a decorated entrance with marigold columns, fairy lights and steps. The women wear silk sarees in purple, maroon and green with gold borders; the men wear a cream sherwani-style kurta and a maroon kurta with a white dhoti.',
    photo: 'One group photo with every face clear and about the same size. Formal or festive photos work best, because the standing pose stays natural.',
    picks: 'Silk sarees and sherwanis gives the South Indian wedding look of our sample. Pastel lehengas and kurtas suit a North Indian wedding or a reception.',
    fix: { problem: 'Jewellery or outfits look too heavy?', message: 'Keep the wedding scene, but make the jewellery lighter and simpler and keep each outfit colour. Do not change our faces.' },
  },
  'group-friends-rooftop-golden-hour': {
    look: 'Two friends sitting close on a rooftop ledge at sunset, her head leaning on his shoulder, with a string of bulb lights overhead and city apartment blocks behind. They keep their black T-shirt and white top, with trousers and jeans added.',
    photo: 'Our sample came from a simple indoor photo of two friends. Any clear photo of your group works; the AI builds the rooftop and the sitting pose.',
    picks: 'Their original clothes keeps it looking real, as in our sample. All black outfits gives a matching squad look for a bigger group.',
    fix: { problem: 'Looks like a couple photo, not friends?', message: 'Make it a friends photo: sitting side by side with a small gap, both laughing at the camera, no head on the shoulder. Keep our faces exactly the same.' },
  },
  'group-college-farewell-photo': {
    look: 'Two friends on a green campus lawn under big trees, his arm around her shoulder, with an old stone college building with arches and students sitting on the grass behind. He wears a black shirt; she wears a white kurti with rust embroidery.',
    photo: 'A photo of your batch or friends where every face is clear. Our sample started from a casual indoor photo of two people.',
    picks: 'Sarees and kurtas fits a traditional farewell day. Matching class T-shirts suits a fun batch photo.',
    fix: { problem: 'Your college looks different?', message: 'Change the background to a modern college building with glass windows. Keep the lawn and keep all of us exactly the same.' },
  },
  'group-office-team-outing-photo': {
    look: 'Four people on a resort lawn with palm trees, red-tiled roofs and a white umbrella behind, in smart casual clothes: a black shirt, a printed kurta with a blue dupatta, a grey shirt, and a navy blouse with beige trousers.',
    photo: 'One photo where everyone stands side by side and every face is visible. Our sample used a family photo, but the scene is written for a team.',
    picks: 'Resort lawn gives the bright outing look of our sample. Office lobby works for a formal team photo for LinkedIn or a company website.',
    fix: { problem: 'Everyone looks too stiff?', message: 'Keep the same place and people, but make the pose relaxed: some hands in pockets, small natural smiles and a little space between people. Do not change any face.' },
  },
  'family-vintage-studio-1970s-portrait': {
    look: 'Five people standing in a row against a mottled painted backdrop, with a potted palm on a stand. The women wear printed sarees and a polka-dot collared dress; the men wear a patterned shirt and a cream shirt with wide trousers and belts. The print is faded and warm, with a cracked corner and worn edges.',
    photo: 'A clear photo where everyone faces the camera. The result is stiff and formal on purpose, because 1970s studio portraits were.',
    note: 'This prompt has no dropdowns. The clothes are always changed to clothes from that time.',
    fix: { problem: 'Looks like a modern photo with a filter?', message: 'Make it look like a real 1975 studio print: softer focus, stronger yellow fading, visible grain, small scratches and a cracked corner. Keep every face exactly the same.' },
  },
  'family-festival-selfie-group-frame': {
    look: 'An arm\'s-length selfie of five people squeezed together and smiling, in festive silk sarees and kurtas, with marigold strings, fairy lights and a tall brass lamp behind. The young man on the left holds the phone, so his arm reaches out of the frame.',
    photo: 'One photo where every face is clear. Faces end up very close together in a selfie, so a small or blurry face in your photo is the one most likely to change.',
    picks: 'Traditional festive clothes gives the silk-saree look of our sample. Matching colour outfits suits a family function with a dress code.',
    fix: { problem: 'Someone is cut off at the edge?', message: 'Zoom out a little so every face is fully inside the frame, and keep the selfie angle. Keep all of us and our faces exactly the same.' },
  },
  'midnight-mass-church-candle-portrait': {
    look: 'Holding a lit candle in both hands outside a white church outlined with string lights, with a cross on top, a stained-glass window and a paper star lantern hanging in a tree on the left. Our sample wears a cream textured kurta, and the candle lights the face warmly from below.',
    photo: 'A front-facing photo with your hands relaxed. Our sample started from a plain photo against a white wall, and the AI added the candle and the night scene.',
    picks: 'A white kurta or a cream saree matches the calm candlelight best. A white shirt and dark trousers suits a simple church look.',
    fix: { problem: 'Face too dark at night?', message: 'Keep the night scene, but let the candle light my face a little more so it is clear. Do not change my face.' },
  },
  'family-christmas-cake-cutting': {
    look: 'Five people leaning in around a dining table, all with a hand on the knife as a plum cake topped with dried fruit is cut. They wear red and white: a red sweater, white lace kurtas, a red blouse with a white saree and a maroon shirt. A decorated Christmas tree, a glass cabinet with candles, and pillar candles with pine cones on the table complete the scene.',
    photo: 'One group photo where every face is clear and about the same size. The prompt puts everyone close together, so faces at the edges of your photo matter as much as the middle.',
    picks: 'Red and white festive clothes gives the Christmas colours of our sample. Traditional Indian festive wear works if your family wears sarees and kurtas for Christmas.',
    fix: { problem: 'Too many hands on the knife?', message: 'Keep the scene, but only one person cuts the cake while the others lean in and smile. Keep all of us and our faces exactly the same.' },
  },
  'christmas-gift-wrapping-floor-candid': {
    look: 'Sitting cross-legged on a rug next to a lit Christmas tree with a small snowman ornament, tying a red ribbon on a wrapped box. Rolls of wrapping paper and small gifts lie around, with a floor lamp, fairy lights and a sofa behind. Our sample wears a chunky cream sweater with black trousers.',
    photo: 'A clear front-facing photo. You will be looking down at the gift, so a photo with your eyes and brows clearly visible keeps the face most like you.',
    picks: 'A white oversized sweater gives the cosy look of our sample. Red pyjamas makes it more playful.',
    fix: { problem: 'Face hidden because I am looking down?', message: 'Keep the scene, but lift my face slightly towards the camera with a soft smile so my whole face is visible. Do not change my face.' },
  },
  'christmas-bike-string-lights-portrait': {
    look: 'Leaning on a black classic-style motorcycle with arms crossed, in a black leather jacket, on a wet street at night. A tree wrapped in fairy lights and red and white paper star lanterns are behind, and the coloured lights reflect on the fuel tank and the road.',
    photo: 'A standing photo that shows your build works best, because this is a full-body shot. Our sample started from a plain photo against a white wall.',
    picks: 'The black leather jacket gives the cinematic look of our sample. A red hoodie looks more festive.',
    fix: { problem: 'Bike looks like a different model than you want?', message: 'Change the motorcycle to a black Royal Enfield Classic 350. Keep the street, the lights and my face exactly the same.' },
  },
  'passport-size-photo-white-background': {
    look: 'A straight-on head-and-shoulders photo on a pure white background, with even light and the glasses kept. Our original was a tilted selfie in a room with a yellow wall, posters and a helmet on a shelf.',
    photo: 'Your sharpest front-facing photo with both ears and your hairline visible. A tilted selfie works, as our sample shows, but a straight photo keeps the face shape more exact.',
    picks: 'White is the most common background. Choose light blue or light grey only if your form asks for it.',
    note: 'Our sample changed a black T-shirt into a black collared shirt, even though the prompt says to keep clothing unchanged. Many official photo rules also ask you to remove glasses, so check the rules for your form before you use the photo.',
    fix: { problem: 'Your clothes or glasses changed?', message: 'Keep my clothes exactly as in my photo, the same T-shirt and colour. Keep my glasses the same. Only change the background to plain white and straighten the head.' },
  },
  'couple-black-and-white-studio-portrait': {
    look: 'A black-and-white portrait of a couple against a dark backdrop, the man standing behind with his arms wrapped around her waist. Both wear dark tops, with soft light from one side and fine grain. Our original was a colour photo of the two standing side by side in a park.',
    photo: 'One photo of both of you with your faces sharp and about the same size. Our sample started from a casual outdoor photo, and the AI changed the pose to the hug.',
    picks: 'Simple black outfits gives the clean look of our sample. White shirts make a brighter, softer portrait.',
    fix: { problem: 'Who stands behind is wrong?', message: 'Swap our places: the woman stands behind with her arms around the man. Keep the black-and-white studio look and our faces exactly the same.' },
  },
  'viral-hug-pose-mirror-selfie-couple': {
    look: 'A mirror hug selfie of a couple in matching white tees in a bedroom with lamps on both sides, curtains and a bed behind. He holds a phone at chest height with one arm around her, and she hugs him from the side, both smiling into the mirror in warm lamp light.',
    photo: 'One photo of both of you together. The phone in the mirror hides part of one face, so a photo where both faces are clear gives the AI the most to work with.',
    picks: 'A cosy bedroom with warm lamps and matching white tees gives the look of our sample. A lift with a mirrored wall is a popular variation.',
    fix: { problem: 'The phone covers a face?', message: 'Hold the phone lower, at chest height, so both of our faces are fully visible in the mirror. Keep the hug and our faces exactly the same.' },
  },
  // ---------------- New Year, 1980s and couple (29 Nov, written from the sample images) ----------------
  'new-year-friends-sparkler-group': {
    look: 'Four people on a terrace at night, each holding a lit sparkler and smiling at the camera, with gold and pink fireworks in the sky, string lights along the railing and city lights behind. They wear black and gold: a black kurta with gold motifs, black sarees with gold borders and a black shirt.',
    photo: 'One group photo where every face is clear. The sparklers light the faces from below, so a photo with even light keeps skin tones closest to real.',
    picks: 'Party outfits in black and gold gives the look of our sample. Casual winter jackets suits a colder New Year night.',
    fix: { problem: 'Sparkler sparks hide a face?', message: 'Keep the sparklers, but hold them lower, at chest height, so every face is fully visible. Keep all of us and our faces exactly the same.' },
  },
  'new-year-beach-sunrise-first-light': {
    look: 'Standing barefoot on wet sand with hands in pockets, the sun low over the sea and an orange glow reflecting on the water. Our sample wears a white linen shirt, and the AI added matching white trousers.',
    photo: 'A standing photo that shows your build, because this is a full-length shot. A calm, soft smile in your photo suits the quiet mood.',
    picks: 'A white linen shirt or a flowing white dress gives the clean fresh-start look of our sample. A pastel cotton saree looks lovely in the warm light.',
    fix: { problem: 'Looks like sunset, not sunrise?', message: 'Make it early sunrise: a paler pink and orange sky, soft mist over the sea and cooler morning light on my face. Do not change my face.' },
  },
  'new-year-party-confetti-closeup': {
    look: 'A close-up of a laughing face under a gold tinsel party hat, with gold confetti falling all around and blue and pink party lights blurred behind. Our sample wears a black shirt.',
    photo: 'A smiling, front-facing photo works best, because the scene is a big laugh at close range.',
    picks: 'Gold confetti with a black shirt gives the look of our sample. Silver confetti with a velvet blazer is more elegant.',
    fix: { problem: 'Confetti covers the face?', message: 'Keep the falling confetti, but keep it away from my face so my eyes, nose and mouth are clear. Do not change my face.' },
  },
  'new-year-resolution-desk-flatlay-portrait': {
    look: 'Sitting at a wooden desk by a bright window, writing in an open notebook, chin resting on one hand and smiling at the camera. A cup of coffee, a small January desk calendar, plants and a bookshelf complete the calm room. Our sample wears a white shirt.',
    photo: 'A front-facing photo with a relaxed smile. You sit at a desk with a hand near your face, so a photo with your face clear of hands works best.',
    picks: 'A white shirt keeps the clean, bright look of our sample. A beige sweater makes it feel more like a winter morning.',
    fix: { problem: 'Calendar shows the wrong month or garbled text?', message: 'Make the small desk calendar read January clearly, with simple numbers. Keep everything else and my face exactly the same.' },
  },
  'new-year-temple-visit-traditional': {
    look: 'Hands folded in a namaste in a stone temple courtyard, with a tall colourful gopuram and morning sun behind. Marigold and jasmine garlands hang on a pillar, and brass oil lamps and flowers sit in front. Our sample wears a white shirt with a gold-bordered veshti.',
    photo: 'A standing photo that shows your build, because this is a full-length shot.',
    picks: 'A white veshti and shirt or a red and gold silk saree suits a Tamil New Year or 1 January temple visit. A yellow half-saree is a good choice for younger girls.',
    fix: { problem: 'Gopuram looks too small or plain?', message: 'Make the temple gopuram behind me taller and full of colourful carved figures, lit by soft morning sun. Do not change my face.' },
  },
  '1980s-black-and-white-family-portrait': {
    look: 'A sepia-toned family studio portrait: three elders seated on wooden chairs in front, a young man and woman standing behind, all in simple traditional clothes against a plain curtain. The print has soft fading and a scalloped white border.',
    photo: 'One group photo where every face is clear. The elders are moved to chairs at the front, so the order of people may change from your photo.',
    note: 'The prompt asks for serious faces, but our sample shows gentle smiles. If you want the strict old-studio look, use the fix message below.',
    fix: { problem: 'Want serious faces, like old studio photos?', message: 'Give everyone a serious, dignified expression with no smiles, like a real 1982 studio photo. Keep every face exactly the same.' },
  },
  '1980s-tv-newsreader-look': {
    look: 'Seated at a news desk with a small microphone, against a flat blue studio backdrop with a plant. Our sample wears a red silk saree with a gold border, with big wavy 1980s hair. The colours are slightly washed out, like an old TV recording.',
    photo: 'A front-facing photo with a neutral or polite expression. Newsreaders look straight into the camera, so a photo looking straight ahead works best.',
    picks: 'The silk saree option says "with a neat bun", but our sample kept the hair loose and wavy. The suit with a wide tie gives the male newsreader look.',
    fix: { problem: 'Hair not in a bun?', message: 'Put my hair in a neat 1980s bun at the back, with a centre parting. Keep the saree, the desk and my face exactly the same.' },
  },
  '1980s-cricket-gully-snapshot': {
    look: 'Sitting on a wooden crate in a narrow old lane, holding a cricket bat upright in front, in a striped polo shirt and flared jeans. An old scooter and a hand-pulled cart are behind, in faded, warm colours.',
    photo: 'A photo that shows your build. The scene is full-length, so a half-body or full-body photo gives the AI more to work with.',
    note: 'The prompt asks for a bat mid-swing, but our sample came out seated, holding the bat. Send the fix message below if you want the action shot.',
    fix: { problem: 'Want the batting action?', message: 'Show me standing and swinging the bat mid-shot, as if hitting the ball. Keep the 1980s lane, the faded print look and my face exactly the same.' },
  },
  '1980s-beach-family-outing': {
    look: 'Five people standing on the sand by the sea in 1980s clothes: a striped shirt with brown trousers, a floral dress with a shoulder bag, sarees and a cream shirt. A snack cart with an umbrella stands on the left, and an orange date stamp reads 84 12 05 in the corner of a yellowed print with worn edges.',
    photo: 'One group photo where every face is clear. Everyone squints a little in the sun, so a smiling photo keeps the faces most natural.',
    note: 'This prompt has no dropdowns. The clothes always change to everyday 1980s clothes.',
    fix: { problem: 'Date stamp missing?', message: 'Add a small orange digital date stamp in the bottom-right corner reading 84 12 05, like an old film camera. Change nothing else.' },
  },
  '1980s-vintage-motorbike-roadside': {
    look: 'Leaning on a vintage motorbike on a dusty road lined with trees, with a white milestone behind. Our sample wears a denim jacket over a white shirt with jeans, in warm faded tones with grain.',
    photo: 'A photo that shows your build, because this is a standing, three-quarter-length shot.',
    note: 'The prompt asks for aviator sunglasses, but our sample pushed them up into the hair. If you want them on, use the fix message below.',
    fix: { problem: 'Sunglasses not on your face?', message: 'Put the aviator sunglasses on my eyes, not on my head. Keep the bike, the road and my face exactly the same.' },
  },
  'couple-traditional-temple-wedding-look': {
    look: 'A couple standing side by side in a stone temple corridor with carved pillars and a tall brass oil lamp. She wears a red Kanchipuram silk saree with a gold border, jasmine in her hair and gold jewellery; he wears a cream silk shirt and a white veshti with a gold border.',
    photo: 'One photo of both of you, standing, with both faces sharp. A photo where you stand side by side keeps your real height difference.',
    picks: 'The red Kanchipuram saree with the white veshti gives the classic wedding look of our sample. Green and gold suits a South Indian reception.',
    fix: { problem: 'Too much jewellery?', message: 'Keep the temple and the outfits, but make the jewellery simple: small earrings and one thin chain. Do not change our faces.' },
  },
  'couple-bike-ride-highway-candid': {
    look: 'A couple on a black motorcycle on a winding hill road, he at the handlebars and she behind with an arm around his shoulder. Both wear black riding jackets with jeans, and the helmets hang on the mirrors, with misty mountains behind.',
    photo: 'One photo of both of you with clear faces. The poses are seated, so a waist-up photo is enough.',
    picks: 'Riding jackets and jeans gives the travel look of our sample. Denim jackets look more casual.',
    fix: { problem: 'Wrong person is riding?', message: 'Swap our places: the woman rides at the handlebars and the man sits behind. Keep the road and our faces exactly the same.' },
  },
  'couple-mirror-selfie-festive-outfits': {
    look: 'A mirror selfie at home before a function: he holds the phone at chest height in a maroon kurta, and she stands beside him in a maroon and gold silk saree. A doorway and a lamp are behind them.',
    photo: 'One photo of both of you with clear faces. The phone sits at chest height, so it does not cover either face.',
    picks: 'A silk saree and a kurta in matching colours gives the look of our sample. A lehenga and a sherwani suits a wedding function.',
    fix: { problem: 'Phone covers a face?', message: 'Hold the phone lower, at chest height, so both of our faces are fully visible in the mirror. Keep our outfits and faces exactly the same.' },
  },
  'couple-bookstore-aisle-candid': {
    look: 'A couple standing close in a narrow bookstore aisle with tall wooden shelves and a hanging lamp, holding an open book together. He wears a brown sweater and she wears a cream cable-knit sweater, in warm light.',
    photo: 'One photo of both of you standing close. The frame is from the thighs up, so a half-body photo works well.',
    picks: 'Cosy sweaters gives the warm, quiet look of our sample. A kurti and a casual shirt suits an Indian bookstore look.',
    fix: { problem: 'Book covers or spines have strange text?', message: 'Keep the bookstore, but make the book spines plain and unreadable, with no strange letters. Do not change our faces.' },
  },
  'couple-anniversary-dinner-candlelight': {
    look: 'A couple at a candlelit table on a terrace at night, raising glasses of red wine in a toast. Red roses, candles and plates are on the table, with fairy lights overhead and city lights behind. He wears a black suit and she wears a black dress.',
    photo: 'One photo of both of you with clear faces, sitting or standing close. The scene is seated, so a waist-up photo is enough.',
    picks: 'A black dress and a black suit gives the look of our sample. A red saree and a navy blazer suits an Indian anniversary dinner.',
    note: 'For no alcohol, add "with glasses of juice" at the end of the prompt before you send.',
    fix: { problem: 'Faces too dark in the candlelight?', message: 'Keep the night and the candles, but light our faces a little more so both are clear and warm. Do not change our faces.' },
  },
  'couple-hill-station-tea-garden': {
    look: 'A couple holding hands on a path through green tea bushes, with misty hills and a tall tree behind. Both wear light sweaters, cream and pink, with blue jeans, in cool morning light.',
    photo: 'One photo of both of you standing. The frame is from the knees up, so a photo that shows your build helps.',
    picks: 'Light sweaters and jeans gives the look of our sample. A yellow kurti and a white shirt adds colour against the green.',
    fix: { problem: 'Mist hides the hills too much?', message: 'Keep a little mist, but make the green tea hills behind us clearer and brighter. Do not change our faces.' },
  },
  'couple-scooter-ride-old-city': {
    look: 'A couple on a mint-green scooter in a narrow old-city lane, he riding in an olive shirt and she on the pillion in a floral top, both smiling at the camera. A teal painted door, hanging lights and flowers are behind, softly blurred.',
    photo: 'One photo of both of you with clear faces. The poses are seated, so a waist-up photo is enough.',
    picks: 'Mint green with casual shirts and jeans gives the look of our sample. Red suits bright summer outfits.',
    fix: { problem: 'Wrong person is riding?', message: 'Swap our places: the woman rides and the man sits on the pillion. Keep the lane, the scooter and our faces exactly the same.' },
  },
  'couple-home-kitchen-cooking-together': {
    look: 'A couple in aprons in a bright kitchen: he stirs a pan of curry with a wooden spoon while she tastes from a spoon, both laughing. Steam rises from the pan, with jars on a shelf and plants by the window.',
    photo: 'One photo of both of you with clear faces. The scene is waist-up, so a half-body photo works well.',
    picks: 'Casual home clothes with aprons gives the look of our sample. A cotton saree and a casual shirt makes it feel like a family kitchen.',
    fix: { problem: 'Food looks strange?', message: 'Make the food in the pan look like a simple Indian vegetable curry, with real texture and steam. Keep everything else and our faces the same.' },
  },
  'couple-movie-night-fairy-lights': {
    look: 'A couple sitting close on floor cushions on a terrace at night, sharing a plaid blanket and a bowl of popcorn, with fairy lights and plants behind. A projector in front throws a soft image on the white wall. He wears a black hoodie and she wears a cream one.',
    photo: 'One photo of both of you sitting or standing close. A waist-up photo is enough for this seated scene.',
    picks: 'Hoodies gives the cosy look of our sample. Cosy sweaters works for a winter night.',
    note: 'The prompt asks the projector wall to show no readable images, but our sample still shows a faint picture. It has no text, so it does not distract.',
    fix: { problem: 'Projector wall shows a strange picture?', message: 'Make the projector wall a plain soft glow with no picture on it. Keep everything else and our faces exactly the same.' },
  },
  'couple-forehead-touch-closeup': {
    look: 'A tight side-view close-up of a couple with foreheads touching and eyes closed, both smiling gently in golden-hour light. Both wear white, and the background is a soft warm blur.',
    photo: 'Clear photos of both faces. Faces turn to the side here, so a photo with your face clearly visible, not covered by hair or hands, keeps you recognisable.',
    picks: 'White outfits with golden hour gives the warm look of our sample. Soft morning light is gentler and cooler.',
    fix: { problem: 'Faces do not look like us from the side?', message: 'Turn our faces slightly towards the camera so more of each face is visible, still with foreheads touching. Keep our faces exactly as in my photo.' },
  },
  'couple-train-window-journey': {
    look: 'A couple sitting by an open window in an Indian train coach, leaning close and smiling at the camera, with green fields and palm trees outside. He wears a brown zip sweater and she wears a striped cream sweater; other passengers are softly blurred behind.',
    photo: 'One photo of both of you with clear faces. A waist-up photo is enough.',
    picks: 'Light jackets or sweaters gives the look of our sample. A cotton kurti and a checked shirt feels more like a summer train trip.',
    fix: { problem: 'Train looks foreign?', message: 'Make it an Indian Railways sleeper coach: blue seats, window bars and a ceiling fan. Keep the fields outside and our faces exactly the same.' },
  },
  'couple-lake-boat-ride-sunset': {
    look: 'A couple sitting side by side in a wooden boat on a calm lake, with the sun setting over hills and reflecting in the water. He wears a linen shirt and trousers; she wears a floral dress.',
    photo: 'One photo of both of you with clear faces. The frame is from the knees up, so a photo that shows your build helps.',
    picks: 'A flowing dress and a linen shirt gives the look of our sample. A pastel saree and a white kurta suits a lake trip in India.',
    fix: { problem: 'Faces too dark against the sunset?', message: 'Keep the sunset behind us, but light our faces with warm, soft light from the front. Do not change our faces.' },
  },
  'couple-festive-lights-market-walk': {
    look: 'A couple holding hands in a crowded market at night, with strings of lights and red paper lanterns overhead and stalls blurred behind. He wears a black kurta with an embroidered placket; she wears a cream embroidered anarkali with a dupatta.',
    photo: 'One photo of both of you standing. The frame is from the knees up, so a photo that shows your build helps.',
    picks: 'Traditional festive wear gives the look of our sample. A silk saree and a kurta suits Diwali or a wedding season market.',
    fix: { problem: 'Crowd too close or too sharp?', message: 'Blur the crowd more and give us a little space around us, so we stand out. Keep the lights and our faces exactly the same.' },
  },
  'couple-library-steps-college-look': {
    look: 'A couple sitting on wide stone steps of an old college building, sharing wired earphones, with backpacks beside them and students sitting further up. He wears a black shirt and she wears a striped shirt, both with jeans, in afternoon light.',
    photo: 'One photo of both of you with clear faces. The pose is seated, so a waist-up photo is enough.',
    picks: 'Casual college clothes gives the look of our sample. A kurti and a T-shirt suits an Indian campus.',
    fix: { problem: 'Want wireless earbuds instead?', message: 'Replace the wired earphones with small wireless earbuds, one in each of our ears. Keep the steps and our faces exactly the same.' },
  },
  // ---------------- Viral, part 1 (29 Nov, written from the sample images) ----------------
  'viral-teal-aura-smoke-portrait': {
    look: 'A moody portrait against a black background filled with swirling teal smoke and a soft glow behind the head and shoulders. Our sample wears a black shirt with the top button open and dark sunglasses, hands in pockets, with a thin rim light on the jaw and hair.',
    photo: 'A front-facing photo with your jawline clear. Rim light traces the face edge, so a photo without hair covering the sides of your face works best.',
    picks: 'The black shirt with dark sunglasses gives the look of our sample. Round clear-lens glasses or no glasses show more of your eyes.',
    fix: { problem: 'Face too dark in the smoke?', message: 'Keep the teal smoke and the black background, but light my face a little more from the front so it is clear. Do not change my face.' },
  },
  'viral-bw-street-walk-fashion': {
    look: 'A black-and-white fashion shot walking towards the camera on a tree-lined road with old buildings, with strong sun and leaf shadows on the ground. Our sample wears a fitted black tee, loose black trousers, white sneakers and sunglasses.',
    photo: 'A full-length or half-body photo, because this is a full-length walking shot. A photo that shows your build keeps your height and shape right.',
    picks: 'The tree-lined road gives the dappled shadows of our sample. A wide empty road at noon gives harder, cleaner shadows.',
    fix: { problem: 'Looking straight at the camera instead of away?', message: 'Keep everything the same, but turn my head slightly to the side with a cool, unbothered look. Do not change my face.' },
  },
  'viral-torn-strip-triple-pose-courtyard': {
    look: 'One tall image made of three frames joined by torn-paper edges, in a sunlit stone courtyard with plants: standing, standing by the wall with hands in pockets, and sitting on a step. Our sample wears a cream linen shirt, white trousers and sunglasses in all three.',
    photo: 'A full-body photo works best, because all three frames show you from head to toe.',
    picks: 'The cream linen shirt with the courtyard gives the warm look of our sample. A pastel kurta with the haveli verandah gives an Indian festive version.',
    fix: { problem: 'Face changes between frames?', message: 'Make my face, hair and clothes exactly the same in all three frames, matching my photo. Keep the torn-paper edges and poses.' },
  },
  'viral-neon-frame-eyes-seated-portrait': {
    look: 'Sitting back on a chair in a dark room, legs crossed, with a huge glowing blue neon rectangle behind showing a giant close-up of the same eyes. A blue glow reflects on the glossy floor. Our sample wears a white shirt, dark jeans and sunglasses.',
    photo: 'A photo where your eyes are sharp and open, because the giant eyes in the frame are made from your photo. Avoid photos with sunglasses or squinting.',
    picks: 'Electric blue gives the cool look of our sample. Warm amber looks softer and less dramatic.',
    fix: { problem: 'Eyes in the frame do not look like mine?', message: 'Make the giant eyes inside the neon frame an exact close-up of my own eyes from my photo, same shape and colour. Keep everything else.' },
  },
  'viral-neon-outline-couple-evening-walk': {
    look: 'A couple walking hand in hand towards the camera on a leafy street at dusk, with a thin glowing outline drawn around both and small glowing hearts floating nearby. He wears a black hoodie with jeans; she wears a pastel pink jacket with cream trousers.',
    photo: 'One full-length or half-body photo of both of you. The outline follows your whole body, so a photo with both of you fully visible works best.',
    picks: 'The leafy street at dusk gives the warm bokeh of our sample. A lantern-lit market lane adds more colour.',
    fix: { problem: 'Outline too thick or messy?', message: 'Make the glowing outline thinner and smoother, closely following our bodies, with only three small hearts. Keep our faces exactly the same.' },
  },
  'viral-couple-jeep-flash-snapshot': {
    look: 'A couple leaning on a black off-road jeep on a hill road at sunset, both flashing a peace sign and laughing, lit by direct camera flash. He wears a printed shirt with jeans; she wears a pink kurta set with a dupatta.',
    photo: 'One photo of both of you with clear faces. Flash brightens skin, so a photo in even light keeps your real skin tone.',
    picks: 'The black jeep on a hill road at golden hour gives the look of our sample. The old vintage car on a street at night suits a retro mood.',
    fix: { problem: 'Flash makes skin too bright?', message: 'Keep the flash snapshot look, but make it softer so our real skin tones and texture show. Do not change our faces.' },
  },
  'viral-snowy-evening-fur-coat-portrait': {
    look: 'A chest-up winter portrait with snow falling, glowing street lamps and a blue dusk sky blurred behind. Our sample wears a cream faux-fur coat with a fluffy white scarf, hands tucked at the collar, with snowflakes in the hair.',
    photo: 'A close, front-facing photo with a soft smile. The frame is chest-up, so a selfie works well.',
    picks: 'The cream faux-fur coat with the white scarf gives the look of our sample. A camel long coat with pearl earrings looks more elegant.',
    fix: { problem: 'Too much snow on the face?', message: 'Keep the falling snow, but keep my face clear of snowflakes. Do not change my face.' },
  },
  'viral-oversized-hoodie-studio-portrait': {
    look: 'A waist-up studio portrait in an oversized maroon hoodie with black trousers, hands in the front pocket, against a warm beige wall with a soft shadow.',
    photo: 'A front-facing photo with a relaxed half-smile. A waist-up selfie is enough.',
    picks: 'The maroon hoodie on warm beige gives the look of our sample. The forest green hoodie on soft cream is a fresh alternative.',
    fix: { problem: 'Hoodie looks too tight?', message: 'Make the hoodie more oversized and relaxed, with dropped shoulders. Keep the wall and my face exactly the same.' },
  },
  'viral-pink-lehenga-wall-pose': {
    look: 'A three-quarter-length festive portrait in a pastel pink sequin lehenga with a matching dupatta, a necklace and earrings, one hand touching the hair, against a rose-pink wall.',
    photo: 'A photo that shows your build, because the frame reaches below the waist.',
    picks: 'The pastel pink lehenga on the rose-pink wall gives the soft, single-colour look of our sample. Ivory and gold on plain cream looks more bridal.',
    fix: { problem: 'Jewellery too heavy?', message: 'Keep the lehenga and the wall, but make the jewellery lighter: small earrings and a thin necklace. Do not change my face.' },
  },
  'viral-dark-studio-pink-glow-portrait': {
    look: 'Sitting on the floor of a dark studio with one knee up, hand near the cheek, in a pastel pink embroidered suit, with a pink glowing halo and sparkles on a black background.',
    photo: 'A full-body photo works best, because this is a full-length seated pose.',
    picks: 'The pink suit with a pink glow gives the look of our sample. A white and silver co-ord with a golden glow is a striking alternative.',
    fix: { problem: 'Glow too strong on the face?', message: 'Keep the glowing halo behind me, but keep my face evenly lit with natural skin tones. Do not change my face.' },
  },
  'viral-cosy-cushion-corner-portrait': {
    look: 'Leaning on embroidered cushions in a cosy corner, one hand by the cheek, in a dark embroidered kurta set with a dupatta. A brass lantern and fairy lights glow behind in warm lamp light.',
    photo: 'A front-facing photo with a calm look. The pose is seated and close, so a half-body photo is enough.',
    picks: 'The dark embroidered kurta set with fairy lights gives the look of our sample. A mustard salwar suit with a brass lamp is brighter.',
    fix: { problem: 'Hand covers part of the face?', message: 'Move my hand lower, to my chin, so my whole face is visible. Keep the cushions, the light and my face the same.' },
  },
  'viral-black-embroidered-suit-closeup': {
    look: 'A chest-up portrait in a black suit with gold embroidery and gold jhumka earrings, hair falling over one shoulder and a hand at the neck, with soft window light from the side.',
    photo: 'A close, front-facing photo in good light. The frame is chest-up, so a selfie works well.',
    picks: 'The black embroidered suit with gold jhumkas gives the look of our sample. A dark green silk kurta with pearl drops is softer.',
    note: 'The prompt asks you to look slightly past the camera, but our sample looks straight at it, which many people prefer.',
    fix: { problem: 'Want the look past the camera?', message: 'Keep everything the same, but turn my eyes slightly away from the camera, towards the window. Do not change my face.' },
  },
  'viral-rose-garden-pastel-portrait': {
    look: 'A half-length portrait among pink roses in morning sun, touching a flower with one hand and the hair with the other. Our sample wears a pastel pink lehenga with a sheer dupatta and drop earrings.',
    photo: 'A front-facing photo with a soft smile, showing you from the waist up or more.',
    picks: 'The rose garden with the pastel pink lehenga gives the look of our sample. A peony field with a baby pink satin dress is a western version.',
    fix: { problem: 'Too many flowers in front of me?', message: 'Keep the roses around me, but move them away from my face and body so I am clearly visible. Do not change my face.' },
  },
  'viral-2005-digital-camera-couple': {
    look: 'A flash snapshot of a couple at a college fest stage with purple lights behind, both showing a peace sign in matching white shirts and jeans. The image is soft, slightly blown out, and has an orange date stamp reading 12 11 2005.',
    photo: 'One photo of both of you with clear faces. The low-quality camera look softens detail, so a sharp photo keeps faces recognisable.',
    picks: 'The college fest stage gives the look of our sample. The wedding hall corridor suits a family function memory.',
    fix: { problem: 'Looks too sharp and modern?', message: 'Make it look more like a 2005 compact camera: lower detail, harsher flash, slightly washed colours and a purple fringe on bright edges. Keep our faces.' },
  },
  'viral-double-exposure-proposal-couple': {
    look: 'Two faces side by side at the top, sharp and clear, with their shoulders fading into a sunset beach scene where two silhouettes face each other and a small ring sits in the sand. A warm orange rim light glows around the pair.',
    photo: 'One photo of both of you with faces close and clear. The faces sit at the top of the frame, so head-and-shoulders photos work best.',
    picks: 'The sunset beach with the ring gives the proposal look of our sample. The city skyline with fairy lights suits an anniversary.',
    fix: { problem: 'Faces blend into the scene?', message: 'Keep our faces fully sharp and clear at the top, with the scene fading in only below the shoulders. Do not change our faces.' },
  },
  'viral-anime-flashlight-night-portrait': {
    look: 'An anime-film style drawing seen from above: standing in a narrow lane at night, holding a flashlight that lights the ground, looking up at the viewer. Tiled rooftops, glowing lamps, fireflies and a deep blue sky fill the painted background. Our sample wears a black hoodie and jeans.',
    photo: 'A clear front-facing photo. In anime style the face is simplified, so keep features like glasses, beard or hairstyle visible in your photo; they help it still look like you.',
    picks: 'The hoodie with tiled rooftops gives the look of our sample. The raincoat with a rice field path feels calm and nostalgic.',
    fix: { problem: 'Does not look like me in anime style?', message: 'Keep the anime style, but make the face closer to my photo: same face shape, hairstyle, beard and eyebrows. Keep the scene the same.' },
  },
  'viral-rajputi-poshak-lakeside-palace': {
    look: 'A half-turn portrait on the steps of a white palace with carved arches, a calm lake and a hilltop fort behind in golden light. Our sample wears a deep red and gold Rajputi poshak with a maang tikka, heavy gold jewellery and a sheer odhni over the head.',
    photo: 'A front-facing photo with your hair visible, because the maang tikka and odhni sit on your head.',
    picks: 'Deep red and gold at golden hour gives the look of our sample. Royal blue at blue hour looks striking against the white palace.',
    fix: { problem: 'Odhni covers too much of the face?', message: 'Keep the odhni on my head, but pull it back so my whole face is clearly visible. Do not change my face.' },
  },
  'viral-retro-jukebox-cafe-portrait': {
    look: 'Sitting in a red leather booth in a retro cafe with a glowing jukebox, pink and teal neon and a chequered floor, with a milkshake and fries on the table. Our sample wears a red polka-dot dress with a matching hair ribbon.',
    photo: 'A front-facing photo with a playful smile. The pose is seated, so a half-body photo is enough.',
    picks: 'The polka-dot dress with a hair ribbon gives the look of our sample. A leather jacket with a white shirt suits boys.',
    fix: { problem: 'Signs show strange text?', message: 'Keep the cafe, but make every sign and the jukebox show no letters or logos. Keep my face exactly the same.' },
  },
};
