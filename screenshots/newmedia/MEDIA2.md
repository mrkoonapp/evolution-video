# MEDIA2 — new "mrkoon data" media (2026-12-06)

Source folder: `/Users/husseinsalah/Desktop/work/MRKOON/evolution-video/mrkoon data/` (quote the space).
Contact sheets: `screenshots/newmedia/sheets/<slug>.jpg` — one frame every 2 s, row-major, NO timestamp burned in
(ffmpeg here has no drawtext): frame index n (0-based, left-to-right, top-to-bottom) = n×2 s.
Transcripts: `screenshots/transcripts/<slug>.txt` / `.json` (mlx-whisper large-v3-turbo, language=ar, word_timestamps=true → each JSON segment has a `words[]` array with per-word start/end).
Status: COMPLETE (see DONE at the end).

| slug | file | dur | native size | true orientation | speech? |
|---|---|---|---|---|---|
| shark-tank-handshake | shaking-seen-shark-tank.mp4 | 17.4 s | 1280x720 25fps | landscape | one word ("مبروك") + applause/music |
| cofounder-speech-18m | co-founder-speach-18-month-after-launch.mp4 | 163.3 s | 1920x1080 60fps | landscape | yes, continuous (Ahmed, co-founder) |
| what-is-mrkoon | important-what-is-mkroon.mp4 | 39.6 s | 1080x1920 30fps | portrait, NO rotate tag / no displaymatrix → stored upright, true portrait | yes (presenter on stage, KSA) |
| mega-project | mega-project.mp4 | 53.5 s | 1080x1920 30fps | portrait, NO rotate tag → true portrait (edited social reel with burned-in captions) | yes (voice-over / presenter, Ahmed) |
| operations | operations.mp4 | 55.8 s | 1080x1920 50fps | portrait, NO rotate tag → true portrait (edited brand film) | NO speech — music only (whisper output "موسيقى"/"اشتركوا في القناة" is a hallucination on music) |
| launch-website-2025 | launch-website-2025.MOV (= important-image.MOV, same md5) | 25.8 s | 1920x1080 29.97fps | landscape | countdown "10…1" chanted by the team, then cheering |


How to read the clip tables: `start–end` in seconds of the SOURCE file; "words" quotes are cleaned from the whisper output (ASR is approximate, verify by ear); ★DEF = definition-of-MRKOON candidate, ♥ = emotion moment, # = states a number.

---------------------------------------------------------------------------------------------------

## 1. shark-tank-handshake  (shaking-seen-shark-tank.mp4, 17.4 s, 1280x720 landscape, 25 fps)

Shark Tank Egypt season 2, Feb 2024 — the deal / handshake scene. TV broadcast look (studio lighting, blue "shark" wall, caption bar).

**What is on screen (sheet `sheets/shark-tank-handshake.jpg`, 3x3, 2 s per frame):**
- 0–2 s: the two founders (left: Ahmed, curly hair + glasses; right: the heavier co-founder) in black "MASAFA" sweatshirts (the OLD company name) walk towards camera, smiling, dark studio background.
- 2–5 s: wide shot of the studio floor — the two founders walk across the dark marble floor towards the sharks' seats; shark panel (5 sharks) and a sponsor standee on the right. Lower-third caption appears (Arabic): "عرض الشاركس النهائي: 5 مليون جنيه مقابل 50% حصة من الشركة بالإضافة إلى 10% من الأرباح كرسوم إدارية" (Final sharks' offer: 5 M EGP for 50% equity + 10% of profits as management fee). This caption stays on screen 2–13 s.
- 6–12 s: medium shots, camera right side: sharks in a row (camo jacket, grey jacket, dark-red jacket = Ayman Abbas side) reach out and shake hands with the two founders; 8 s = clearest **handshake** between a shark (red jacket) and Ahmed; 10 s = handshake with the co-founder; 12 s = whole group, five sharks + founders in a line, all shaking hands / laughing.
- 12.7–14.1 s: someone says "مبروك" (Congratulations) — the only word whisper catches; rest is studio applause bed + music.
- 14–17 s: founders turn and walk away; last frame (16 s) wide shot of the floor, founders exiting left, sharks standing clapping.
- The MASAFA logo on the sweatshirts is the pre-rename brand (see cofounder speech: name changed from Masafa to MRKOON after this episode).

**Transcript:** `[12.74 – 14.14] مبروك`  → "Congratulations!"  (no other speech; audio is applause + TV music bed).

**Recommended clips:**
| # | window | why |
|---|---|---|
| 1 | 6.0–13.0 s | ♥ THE handshake sequence: shark-after-shark shaking the founders' hands, ends in the group line-up. Caption bar with the 5 M EGP offer burned in (#: 5 M EGP / 50%). |
| 2 | 7.5–10.5 s | ♥ tightest single handshake (red-jacket shark ↔ Ahmed) if only 3 s are needed. |
| 3 | 11.5–15.5 s | ♥ group handshake + "مبروك" + applause; good as an audio bed for a "deal" beat. |
| 4 | 0.0–4.5 s | founders in MASAFA sweatshirts walking in — use if the "old name" story is told (pairs with speech clip "we changed the name from Masafa to MRKOON"). |
| 5 | 14.0–17.4 s | wide exit shot, sharks clapping — a natural out-point / transition. |

**Audio:** TV mix (applause + music), integrated −18.6 LUFS, no hiss but no clean speech either. Verdict: **clean (broadcast mix); use as an ambience bed, keep it ducked under VO.**

---------------------------------------------------------------------------------------------------

## 2. cofounder-speech-18m  (co-founder-speach-18-month-after-launch.mp4, 163.3 s, 1920x1080 landscape, 60 fps)

Talking-head testimonial: **Ahmed (co-founder, "Ahmed … co-founder MRKOON")**, curly hair, glasses, black polo, lapel mic, sitting in front of a colourful photo-mosaic wall (hundreds of small photos with red/green/yellow stripes). Static framing for the whole 163 s, light hand gestures around 86–100 s. Recorded ~18 months after launch (i.e. roughly mid/late 2025), for Shark Tank / A-Ventures.
Sheets: `sheets/cofounder-speech-18m-a.jpg` (0–82 s) and `-b.jpg` (82–163 s). Nothing changes visually — pick by WORDS. Audio starts at ≈1.4 s; the file has hard-cut edits (digital-silence gaps at ≈0–1.4, 6.3, 20.5, 44–46, 49.5, 55.5, 79.5, 106 s) — these are the editor's cut points between takes; cut ON them.

**Transcript (Arabic, cleaned) with English, by whisper segment:**
| t (s) | Arabic | English |
|---|---|---|
| 1.4–5.2 | أنا أحمد … كو-فاوندر مركون. إحنا شاركنا في شارك تانك | I'm Ahmed, co-founder of MRKOON. We took part in Shark Tank |
| 5.2–9.6 | الموسم التاني، وأخدنا ديل من مستر أيمن عباس. كان اسمنا في | season two, and we got a deal from Mr. Ayman Abbas. At the time our name in |
| 9.6–14.1 | الحلقة ساعتها "مسافة". واللي اتفرج على الحلقة كان هيشوف إن مستر أيمن | the episode was "Masafa". Whoever watched the episode will have seen that Mr. Ayman |
| 14.1–18.2 | كان عنده تعليق إن إحنا نغيّر الاسم، إنه شايف إن الاسم ملوش | had a note that we should change the name — he felt the name had nothing |
| 18.2–21.7 | علاقة بالبيزنس موديل اللي إحنا بنعمله. والحقيقة ده كان ريسك | to do with the business model we were building. Honestly that was a |
| 21.7–25.2 | كبير جدًا: إحنا اتشفنا أكتر من أربعة مليون مرة على السوشيال | very big risk: we had been seen more than four million times on social media |
| 25.2–30.8 | واليوتيوب وغيره. فإحنا كفاوندرز الموضوع كان بالنسبة لنا فيه | and YouTube and so on. So for us as founders there was |
| 30.8–35.3 | ريسك كبير إن إحنا بعد ما اتعرفنا وحصل باسم "مسافة" إن إحنا نغيّر | a big risk in changing the name after we had become known as "Masafa" |
| 35.3–39.3 | الاسم. والحقيقة إحنا لما قعدنا مع بعض بعد الحلقة قال لنا إن ده | Honestly, when we sat together after the episode he told us it was |
| 39.3–43.8 | قراركم، بس أنا اقتراحي إن يكون الاسم بالبيزنس موديل | your decision, but my suggestion is that the name reflects the business model |
| 45.6–50.7 | قال: أنا اقتراحي إن يكون الاسم بالبيزنس موديل. إحنا بصراحة | He said: my suggestion is that the name reflects the business model. Honestly |
| 50.7–56.3 | في الآخر فكرنا وأخدنا القرار إن إحنا نغيّر الاسم، وغيّرنا الاسم من | in the end we thought it over and decided to change the name, and we changed it from |
| 56.3–62.1 | "مسافة" لـ"مركون". والحقيقة ده إحنا بنشوفه إنه من أفضل القرارات | "Masafa" to "MRKOON". And honestly we see it as one of the best decisions |
| 62.1–65.7 | اللي إحنا أخدناها في مسار البيزنس بتاعنا. إن الاسم لما | we took in our business journey. When the name |
| 65.7–71.1 | يكون بالبيزنس موديل بيسهّل على الناس إنها تبقى قادرة تربط إنت | reflects the business model it makes it easy for people to connect what you |
| 71.1–76.5 | بتعمل إيه باسمك — سواء اللي هما تجار الخردة أو اللي هما المصانع | do with your name — whether scrap traders or the factories |
| 76.5–80.8 | وشركات المقاولات اللي عندهم الإسكراب أو الخردة. الحلقة كانت | and contracting companies that have scrap. The episode was |
| 80.8–84.8 | مدتها تقريبًا حوالي واحد وتلاتين دقيقة. واحد وتلاتين دقيقة لما | about thirty-one minutes long. Thirty-one minutes, when |
| 84.8–89.6 | اتذاعت في التلفزيون كانت فرصة — مش لتلات شباب بس — تلات شباب والتيم | aired on TV, were an opportunity — not just for three young guys — three guys and the team |
| 89.6–93.2 | اللي موجود دلوقتي اللي هو تقريبًا أكتر من خمسة وتلاتين زميل، إن | that exists now, which is roughly more than thirty-five colleagues, to |
| 93.2–99.2 | هما يعملوا تأثير كبير في السوق المصري. نص ساعة كانت نقطة فاصلة | make a big impact on the Egyptian market. Half an hour was a turning point |
| 99.2–104.2 | في بيزنس كامل قام من الصفر في تمنتاشر شهر. اللي اتفرج على | for a whole business that rose from zero in eighteen months. Whoever watched |
| 104.2–108.8 | الحلقة كان هيشوف إن إحنا وقت ما دخلنا كان عدد التجار على | the episode will have seen that when we went in, the number of traders on |
| 108.8–114.0 | المنصة حوالي مية تاجر، والـGMV اللي اتعمل كان مليون | the platform was about a hundred traders, and the GMV done was one million |
| 114.0–117.4 | جنيه. إحنا النهاردة بعد التمنتاشر شهر عندنا أكتر من | pounds. Today, eighteen months later, we have more than |
| 117.4–122.9 | ست آلاف تاجر خردة، وبالتخصيص مش تاجر بس — ده تاجر ومصانع بتشتري ومصانع | six thousand scrap traders — and not just traders: traders, factories that buy and factories |
| 122.9–128.8 | بتبيع، هما تقريبًا أكتر من خمسة وتمانين مصنع. وحاليًا بعد التمنتاشر | that sell, roughly more than eighty-five factories. And now, after the eighteen |
| 128.8–132.7 | شهر الحمد لله بنشتغل بكامل قوتنا في مصر، وإن شاء الله في | months, thank God we're operating at full strength in Egypt, and God willing at the |
| 132.7–136.1 | بداية ستة وعشرين هنكون بنشتغل في السعودية بإذن الله | start of 2026 we'll be operating in Saudi Arabia |
| 136.7–140.0 | الطريق الحقيقة ما كانش سهل، وما كانش هيكمل غير بوجود شخص | Honestly the road wasn't easy, and it wouldn't have continued without a person |
| 140.0–144.4 | عنده رؤية زي مستر أيمن عباس وشركة A-Ventures، والإكسبوجر | with vision like Mr. Ayman Abbas and A-Ventures, and the exposure |
| 144.4–149.4 | الكبير اللي إحنا أخدناه من شارك تانك. إحنا تقريبًا اختصرنا | — the big exposure we got from Shark Tank. We basically saved |
| 149.4–154.9 | مجهود كبير ووقت كتير في التمنتاشر شهر دول بسبب الإكسبوجر | a lot of effort and a lot of time in these eighteen months thanks to the exposure |
| 154.9–160.1 | اللي إحنا أخدناه من شارك تانك. بنشكر إدارة شارك تانك ومستر أيمن | we got from Shark Tank. We thank the Shark Tank team and Mr. Ayman |
| 160.1–161.3 | عباس وشركة A-Ventures. | Abbas and A-Ventures. |

(ASR fixes applied: "بنمضوحكو" → "كو-فاوندر"; "ايفينتشرز/ايبينجرز" → A-Ventures; "مصاري" → مسار; "بنقابل" → بنشتغل; "برد" → noise.)

**Recommended clips (all are the same static talking head — choose by sentence):**
| # | window | why |
|---|---|---|
| 1 | 1.4–9.6 s | Intro: "I'm Ahmed, co-founder of MRKOON. We took part in Shark Tank season 2 and got a deal from Mr. Ayman Abbas." — complete, clean, names the deal. (cut at the 9.6 s breath, or extend to 14.1 s to include "our name then was Masafa"). |
| 2 | 50.7–62.1 s | "In the end we decided to change the name, from Masafa to MRKOON — one of the best decisions we took." ♥ pride. Pairs with shark-tank clip 4 (MASAFA sweatshirts). |
| 3 | 93.2–104.2 s | ♥ "Half an hour was a turning point for a whole business that rose from zero in eighteen months." (# 18 months). Best emotional line of the speech. Trim to 96.0–104.2 for just the "half an hour…" sentence. |
| 4 | 104.2–114.0 s | # "When we went in, ~100 traders on the platform and 1 M EGP GMV." (BEFORE numbers). |
| 5 | 114.0–128.8 s | # "Today, 18 months later: more than 6,000 scrap traders … and more than 85 factories buying and selling." (AFTER numbers — match with on-screen counters). Can be shortened to 114.0–122.9 s for "6,000 traders". |
| 6 | 128.8–136.1 s | # / expansion: "operating at full strength in Egypt, and from the start of 2026 in Saudi Arabia." |
| 7 | 136.7–149.4 s | gratitude: "the road wasn't easy… without a person with vision like Mr. Ayman Abbas and A-Ventures and the exposure of Shark Tank." ♥ |
| 8 | 84.8–93.2 s | # "an opportunity not just for three guys — three guys and a team of 35+ colleagues" (# 35 colleagues). |

Numbers stated (#): 4 M views (21.7–25.2), 31 minutes (80.8–84.8), 35+ colleagues (89.6–93.2), 18 months (99–104, 114, 123, 149), ~100 traders + 1 M EGP GMV (104–114), 6,000+ traders (114–122.9), 85+ factories (122.9–128.8), 2026 KSA (132.7–136.1).
★DEF candidate: 65.7–80.8 s — "a name that reflects the business model… scrap traders, factories and contracting companies that have scrap" (describes WHO MRKOON serves, not a one-liner definition; the better definition is in what-is-mrkoon).

**Audio:** lapel mic, quiet room. Integrated −21.6 LUFS (needs +5.6 dB), peak −1.8 dBFS, LRA 5.6. Noise floor in real pauses ≈ −50 dB RMS vs speech ≈ −22 dB (≈28 dB SNR). Verdict: **clean (slight room tone only)** — this is the "good sound" the user mentions. Needs only loudnorm; denoise optional.

---------------------------------------------------------------------------------------------------

## 3. what-is-mrkoon  (important-what-is-mkroon.mp4, 39.6 s, 1080x1920 PORTRAIT, 30 fps, no rotate tag → true portrait)

Presentation in Saudi Arabia: a wood-panelled boardroom / auditorium (Asharqia Chamber — "غرفة الشرقية / ASHARQIA CHAMBER" roll-up banner, Saudi flag at right), red leather armchairs in the foreground. Presenter: a man in a beige/sand blazer over a black t-shirt, beard, holding a clicker, standing left of a large wall TV showing MRKOON slides. Phone-shot from the audience, handheld, slight pan.

**What is on screen (sheet `sheets/what-is-mrkoon.jpg`, 7 per row, 2 s per frame):**
- 0–14 s: slide 1 (dark blue, MRKOON logo top-left): big Arabic headline "موضوع السكراب صداع كبير… وهو مش شغلنا الأساسي" ("Scrap is a big headache… and it's not our core business") with a quote mark and a small English sub-line; presenter walks and talks beside it; 8–12 s the camera pulls back showing more of the room and the Saudi flag.
- 14–16 s: wider frame with the chamber's roll-up banner and flags; presenter at the podium side.
- 16–34 s: slide 2: "نظام ERP للسكراب والفائض: من الجرد حتى التقرير" ("ERP system for scrap & surplus: from inventory to reporting") with three dashboard screenshots (admin/portal dashboards, charts) and bullet columns; presenter gestures at the screen (26–30 s pointing); 30–34 s camera on presenter + screen.
- 34–36 s: last shot of presenter mid-gesture; 36–39.6 s: video fades to a dark teal frame — audio is digitally silent from 36 s. Treat 36 s as the end.

**Transcript (Arabic cleaned / English):**
| t (s) | Arabic | English |
|---|---|---|
| 0.0–1.3 | …مش بيشتري… | (fragment, mid-sentence: "…doesn't buy…") |
| 2.0–3.2 | ويبقى عنده مُرحّل | and he ends up with carry-over (leftover stock) |
| 3.2–6.1 | أنا واحد بنتج بوتَل ووتر | I'm someone who produces bottled water |
| 6.1–7.3 | بعمل كاب، بعمل سيرفس | I make caps, I do service |
| 7.3–10.4 | ممكن يكون عامل فول ديجيتال للبروسس بتاعته | he may have fully digitised his process |
| 10.4–13.2 | لكن عندما يأتي إلى سكراب مانجمنت وتراكينج | but when it comes to scrap management and tracking |
| 13.2–14.4 | لا يعلم شيئًا | he knows nothing |
| 14.4–16.4 | ومن هنا عملنا مركون | **and that's why we built MRKOON** |
| 16.4–19.4 | إنه end-to-end سكراب مانجمنت بلاتفورم | **it's an end-to-end scrap-management platform** |
| 19.4–21.2 | عندنا فول داشبورد للسيلر | we have a full dashboard for the seller |
| 21.2–22.5 | اللي هو صاحب المصنع | that is, the factory owner |
| 22.5–25.3 | طبعًا مالتي-يوزرز: الـCFO ممكن يشوف حاجة | multi-user of course: the CFO can see one thing |
| 25.3–26.4 | الـCEO يشوف حاجة | the CEO sees another |
| 26.4–31.5 | الويرهاوس سبيشاليست اللي بيرفع الترانزاكشن أو الشيبمنت اللي خارجة من المخزن يشوف حاجة | the warehouse specialist who uploads the transaction or the shipment leaving the warehouse sees another |
| 31.5–35.4 | وفيه كمان ماركت بليس، وده المختلف: مش بس ERP سيستم | **and there's also a marketplace — that's the difference: not just an ERP system** |

**Recommended clips:**
| # | window | why |
|---|---|---|
| 1 | 14.4–19.4 s | ★DEF **THE definition sentence**: "ومن هنا عملنا مركون — end-to-end scrap-management platform." Short, complete, spoken by the team, on a stage, with the MRKOON slide behind. BEST "what is MRKOON" line in all 6 videos. |
| 2 | 14.4–22.5 s | ★DEF longer version adding "full dashboard for the seller, i.e. the factory owner". |
| 3 | 31.5–35.4 s | ★DEF differentiator: "and there's also a marketplace — that's what's different, not just an ERP." Pair with marketplace/app screenshots. |
| 4 | 3.2–14.4 s | the problem statement: "a bottled-water producer may be fully digital, but for scrap management and tracking he knows nothing" — the pain, with the headline slide "Scrap is a big headache… not our core business" behind. |
| 5 | 22.5–31.5 s | multi-user roles (CFO / CEO / warehouse specialist) — pairs with portal users-permissions screenshot. |
| 6 | 8–14 s (visual) | widest shot: presenter + slide + Saudi flag + chamber banner — the "we're in KSA" visual. |

**Audio:** Phone mic in a large room; integrated −14.1 LUFS (loud), peak −1.1, LRA 2.6 (compressed). Floor in pauses ≈ −35…−40 dB vs speech −17 → ~20 dB SNR; audible room reverb but no hiss. Verdict: **clean-ish (room echo, no hiss)**. Note the last 3.6 s are digital silence.

---------------------------------------------------------------------------------------------------

## 4. mega-project  (mega-project.mp4, 53.5 s, 1080x1920 PORTRAIT, 30 fps, no rotate tag → true portrait)

An edited social reel (burned-in Arabic captions, inset circles, cut-aways). Presenter: **Ahmed** (curly hair, black sunglasses, white shirt, yellow hi-vis vest) on site at a desalination / power plant (Yanbu, KSA) — flat sandy ground, red-white striped chimney behind, blue sky. Topic: a 9 M SAR auction for the Yanbu desalination plant phase 2.

**What is on screen (sheet `sheets/mega-project.jpg`, 7 per row, 2 s per frame):**
- 0–2 s: white card with green "9 مليون ريال" text and Ahmed in a circular inset (hook).
- 2–4 s: Ahmed full-frame on site, caption "لتحلية المياه".
- 4–6 s: cut-away: phone screenshot of the MRKOON app listing "منظومة إنتاج محطة ينبع" (Yanbu plant production system), auction details tab, reference no. 9900004126, type "جديد".
- 6–12 s: Ahmed talking, captions "وبداية المزاد", "الطرح يتضمن", "كامل المرحلة الثانية".
- 12–14 s: cut-away: plant pipework/turbine hall photo ("والتوربينات").
- 14–20 s: cut-aways: large warehouse with orange racking full of spare parts, numbered bays 16-19 ("بالإضافة إلى…", "في مخازن الهيئة").
- 20–24 s: Ahmed close-up, captions "بنفكركم", "كويس جدًا".
- 24–28 s: Ahmed in a circular inset on white with a green checklist: "الشروط التنفيذية / الشروط المالية / المواصفات الفنية".
- 28–50 s: Ahmed talking straight to camera on site, one caption word per frame ("بالإضافة إلى", "إن المحطة دي", "لازم تكون عندك", "والقدرة المادية", "تشارك في المزاد ده", "لأن أهم حاجة", "شروط السلامة ✔", "فمهم أوي", "وشروط التفكيك", "أو عايز تعاين", "وأنا هنسقلك كل حاجة").
- 50–53.5 s: Ahmed, caption-less, "بالتوفيق" sign-off.

**Transcript:**
| t (s) | Arabic | English |
|---|---|---|
| 0.0–1.3 | ٩ مليون ريال | # 9 million riyals |
| 1.3–4.2 | محطة ينبع لتحلية المياه، المرحلة الثانية | Yanbu water-desalination plant, phase two |
| 4.2–6.1 | معروضة دلوقتي على المنصة | is listed right now on the platform |
| 6.1–8.5 | وبداية المزاد ٩ مليون ريال | # and the auction starts at 9 million riyals |
| 8.5–11.5 | الطرح يتضمن كامل المرحلة الثانية | the offering includes the whole second phase |
| 11.5–14.0 | الغلايات والتوربينات ومحطات التحلية | the boilers, the turbines and the desalination units |
| 14.0–19.9 | بالإضافة إلى أكتر من ٨٥٠٠ بند من قطع الغيار الموجودة في مخازن الهيئة | # plus more than 8,500 spare-part line items in the authority's warehouses |
| 19.9–22.0 | بنفكّركم: قبل ما تفكر تشارك | a reminder: before you think of taking part |
| 22.0–25.7 | لازم تقرأ كويس جدًا الشروط التنفيذية والشروط المالية | you must read the execution terms and the financial terms very carefully |
| 25.7–27.3 | والمواصفات الفنية | and the technical specifications |
| 27.3–29.0 | علشان تقدر تشارك | so you can take part |
| 29.0–32.5 | مهم كمان تكون عارف إن المحطة دي مش لأي حد | it's also important to know this plant isn't for just anyone |
| 32.5–37.9 | لازم تكون عندك القدرة الفنية والقدرة المادية علشان تقدر تشارك في المزاد ده | you need the technical and financial capacity to take part in this auction |
| 37.9–42.2 | لأن أهم حاجة هي شروط السلامة وإنت بتفكّك | because the most important thing is the safety rules while you dismantle |
| 42.2–46.9 | فمهم أوي تقرأ الشروط الفنية وشروط التفكيك قبل ما تفكر تشارك | so it's really important to read the technical and dismantling terms before you take part |
| 46.9–51.3 | ولو محتاج أي معلومة أو عايز تعاين، على طول كلمني وأنا هنسّقلك كل حاجة | and if you need any info or want to inspect, just message me and I'll arrange everything |
| 51.3–52.5 | بالتوفيق | good luck |

**Recommended clips:**
| # | window | why |
|---|---|---|
| 1 | 0.0–8.5 s | # hook: "9 million riyals — Yanbu desalination plant phase 2, listed now on the platform, auction starts at 9 M SAR" + app-listing cut-away at 4–6 s. The "mega project / KSA" beat in one bite. |
| 2 | 8.5–19.9 s | # scope: boilers, turbines, desalination units + 8,500 spare-part items; visually the turbine hall + warehouse racks (best B-roll of the file). |
| 3 | 29.0–37.9 s | "this plant isn't for just anyone — you need technical and financial capacity" (serious tone, Ahmed to camera). |
| 4 | 46.9–52.5 s | friendly close: "message me and I'll arrange everything — good luck" (♥ warmth). |
| 5 | 12–20 s (visual only) | plant pipes + spare-parts warehouse cut-aways, usable under any VO. |

Note: hi-vis + sunglasses + striped chimney = strong "on site in Saudi" image; the burned-in captions are Arabic only and cannot be removed.

**Audio:** produced reel, integrated −15.0 LUFS, peak −0.1 dBFS (near clipping), LRA 3.0; outdoor wind/plant hum floor ≈ −25…−32 dB vs speech −16 (≈10 dB SNR before, 27 dB after cleanup). Verdict: **slight hiss / outdoor hum — usable, cleanup helps.**

---------------------------------------------------------------------------------------------------

## 5. operations  (operations.mp4, 55.8 s, 1080x1920 PORTRAIT, 50 fps, no rotate tag → true portrait)

Produced brand film of a scrap inspection + loading job — music only, **no speech** (whisper's "موسيقى" / "اشتركوا في القناة" are hallucinations). Cinematic colour, shallow DOF.

**What is on screen (sheet `sheets/operations.jpg`, 7 per row, 2 s per frame):**
- 0–4 s: two MRKOON feather flags backlit by the sun, text "مركون — أكبر منصة لبيع الخردة والرواكد في مصر… www.mrkoonapp.com".
- 4–6 s: an inspector in a MRKOON hi-vis vest (navy/yellow, logo on back) measuring with a tape at an outdoor industrial yard (old boilers/tanks, a derelict factory building).
- 8–10 s: two inspectors in MRKOON vests walk into a dark warehouse doorway (from behind) — good "walking in" shot.
- 10–16 s: inside a green-walled warehouse: inspector by blue drums and coils of steel cable; inspector writing on a clipboard; another inspector photographing.
- 16–18 s: wide of the warehouse, cable coils on pallets.
- 20–26 s: three workers (yellow/green shirts) pull a pallet jack loaded with steel cable coils; truck at the yard; worker lifting copper cable.
- 26–30 s: worker in grey hoodie bending over cable; close-up of hands with an angle grinder cutting cable (sparks).
- 32–34 s: wide of the warehouse with a worker at the back; a wall with a red X spray-paint mark.
- 36–40 s: an old green lathe/machine; worker loading a truck ("ACTROS" cab); inspector in vest from behind watching the loading; green door.
- 42–55 s: MRKOON logo end-card animation on black (green circles → "MRKOON" wordmark).

**Transcript:** none (music). Whisper: `[0.00–2.32] موسيقى`, `[54.40–55.80] اشتركوا في القناة` — both hallucinated, ignore.

**Recommended clips (B-roll):**
| # | window | why |
|---|---|---|
| 1 | 8.0–12.0 s | two MRKOON inspectors walk into the warehouse — iconic "operations" shot. |
| 2 | 12.0–18.0 s | inspection: clipboard + photographing cable coils (the "first inspection" story). |
| 3 | 20.0–26.0 s | workers haul cable coils on a pallet jack — physical scrap, movement. |
| 4 | 26.0–32.0 s | angle-grinder sparks close-up — energy / cut-away. |
| 5 | 36.0–42.0 s | truck loading, inspector supervising — "transport / logistics" beat. |
| 6 | 0.0–4.0 s | MRKOON flags in the sun — brand bumper. |
| 7 | 48.0–55.8 s | logo end-card animation — can serve as an outro. |

**Audio:** music bed only, integrated −11.7 LUFS (hot), peak −0.9. Verdict: **n/a (music) — mute or duck; do NOT run the denoise chain on it (it dulls the music, see numbers).**

---------------------------------------------------------------------------------------------------

## 6. launch-website-2025  (launch-website-2025.MOV = important-image.MOV, 25.8 s, 1920x1080 landscape, 29.97 fps)

Office launch moment of the new MRKOON website (2025 version): a phone films a desktop monitor during a countdown, then swings to the team cheering.

**What is on screen (sheet `sheets/launch-website-2025.jpg`, 4 per row, 2 s per frame):**
- 0–10 s: monitor showing a MRKOON "coming soon" page: logo, illustration, "Get ready to explore the Mrkoon platform with the new version after:" and a circular countdown 00:10 → 00:00 (00:10 at 0 s, 00:08 at 2 s, … 00:02 at 8 s, 00:00 at 10 s). The team chants the countdown aloud.
- 10–16 s: same page at 00:00 with confetti animation raining over the screen.
- 16–18 s: the new website home loads: hero "Turn Waste Into Wealth" over a photo of a worker in a مركون vest, two cards "Stagnant Marketplace" / "Scrap Marketplace", "TRUSTED BY" logos row. (≈ 17.5 s is the money frame.)
- 18–22 s: camera pans to the office: 4–5 young men (one in a yellow shirt) applauding, laughing, fist-pumping in a small grey office with a MRKOON logo on the wall; blurred swish.
- 22–26 s: two men in front (checked shirt, white shirt holding a phone) clapping, wall text "Together Everyone Achieves More" behind; hand-wave at the end.

**Transcript:** `[0.00–9.90] عشرة، تسعة، تمانية، سابعة، ستة، خمسة، أربعة، تلاتة، اتنين، واحد` → "Ten, nine, eight, seven, six, five, four, three, two, one!" (group chant), then cheering/whistles/applause 10–26 s.

**Recommended clips:**
| # | window | why |
|---|---|---|
| 1 | 4.0–12.0 s | ♥ the countdown "five… one!" with the on-screen timer hitting 00:00 + first confetti — the launch beat. |
| 2 | 15.5–22.0 s | ♥ website loads "Turn Waste Into Wealth" then whip-pan to the team cheering — best single "launch + emotion" clip. |
| 3 | 18.5–25.8 s | ♥ team applause/laughter only (crowd emotion for any milestone). |
| 4 | 16.5–18.5 s | still-ish frame of the new homepage on the monitor (product). |

**Audio:** phone mic in an office, chant + cheers; integrated −15.6 LUFS, peak −1.3; floor ≈ −26 dB vs chant −18 (8 dB SNR) → room noise/fan. Verdict: **noisy-ish but it's crowd sound — fine as ambience; cleanup helps the chant a little.**


---------------------------------------------------------------------------------------------------

## 7. Audio quality summary + cleanup chain

Measured on 16 kHz mono extracts (`ffmpeg -ac 1 -ar 16000`). "floor" = 10th-percentile RMS of 0.5 s windows (≈ quietest 10 % of the file), "speech" = 90th percentile. ebur128 integrated loudness on the original stereo.

| slug | I (LUFS) | peak dBFS | LRA | floor p10 → after chain | speech p90 → after chain | SNR before → after | verdict |
|---|---|---|---|---|---|---|---|
| shark-tank-handshake | −18.6 | −3.8 | 3.4 | −28.5 → −31.4 | −18.0 → −13.4 | 10.5 → 18.1 dB | clean broadcast mix (applause+music); no voice to protect |
| cofounder-speech-18m | −21.6 | −1.8 | 5.6 | −50.2 → −55.8 | −21.6 → −13.7 | 28.6 → 42.1 dB | **clean** (lapel mic, quiet room) — the reference "good sound" |
| what-is-mrkoon | −14.1 | −1.1 | 2.6 | −65.1 → −80.0 (p10 hits the digital-silent tail; real pauses ≈ −35…−40) | −14.2 → −13.3 | n/a | clean-ish: room echo, no hiss; already loud/compressed |
| mega-project | −15.0 | −0.1 | 3.0 | −24.8 → −25.9 | −15.7 → −14.1 | 9.2 → 11.8 dB | slight hiss / outdoor hum (wind, plant); produced reel with music under VO |
| operations | −11.7 | −0.9 | 4.4 | −19.2 → −17.2 | −10.2 → −11.9 | 9.0 → 5.4 dB | music only — chain HURTS (flattens dynamics); do not denoise |
| launch-website-2025 | −15.6 | −1.3 | 5.1 | −25.6 → −23.2 | −17.8 → −15.5 | 7.8 → 7.7 dB | noisy-ish office (fan + crowd); chain is neutral; use as ambience |

Explicit pause windows (RMS dB, original → after chain):
| file | window | orig | after chain |
|---|---|---|---|
| cofounder-speech-18m | 0.2 s +1.0 s (pre-roll) | -51.292959 | -18.100945 |
| cofounder-speech-18m | 44.2 s +1.2 s (edit-gap) | -77.457206 | -32.992787 |
| cofounder-speech-18m | 87.5 s +0.6 s (breath) | -24.607392 | -17.978314 |
| shark-tank-handshake | 2.6 s +1.0 s (between-applause) | -29.160496 | -17.589056 |
| launch-website-2025 | 15.0 s +1.0 s (lull) | -25.837034 | -20.517473 |
| mega-project | 52.6 s +0.8 s (tail) | -35.912000 | -16.089524 |

CAVEAT on the "after chain" column above: each window was processed in isolation, so single-pass loudnorm normalised that 1 s snippet by itself to -16 LUFS (silence gets boosted to speech level). Only the ORIG column is meaningful here (it confirms: cofounder room tone ~ -51 dB, hard-cut gaps -77 dB, shark/launch floors ~ -26...-29 dB = the noisy ones, mega-project tail -36 dB). For the before/after effect of the chain use the whole-file percentile table above, where loudnorm saw the full programme.

**Chain tested:** `highpass=f=80,afftdn=nf=-25,loudnorm=I=-16:TP=-1.5:LRA=11` (afftdn default nr=12; the `nr=12` form gives identical numbers).

**Verdict on the chain:**
- Helps clearly on the speech files: cofounder floor −50 → −56 dB while speech is lifted +8 dB (SNR +13 dB); shark-tank floor −28.5 → −31.4 with +4.6 dB on the loud parts; mega-project +2.6 dB SNR (its floor is wind/plant hum that afftdn only partly removes — a stronger `afftdn=nr=20:nf=-30` or `anlmdn` could be tried on that one file only).
- Neutral on launch-website (crowd noise is wideband and non-stationary — afftdn cannot separate it; loudnorm just raises everything). Keep it, but don't expect a cleaner chant.
- Hurts on operations (music): the floor goes UP and the peaks go DOWN (SNR 9 → 5.4 dB) = loudnorm squashes the music's dynamics and afftdn eats the reverb tails. For music-only clips use only `loudnorm=I=-18:TP=-1.5:LRA=11` (no highpass/afftdn) or just a volume gain.
- loudnorm single-pass resamples to 192 kHz internally — add `,aresample=48000` after it (I used 16000 only for measuring) so the output stream keeps a normal sample rate.

**Suggested media-build.sh usage:**
```bash
# speech clips (cofounder-speech-18m, what-is-mrkoon, mega-project, launch-website-2025):
AF_SPEECH="highpass=f=80,afftdn=nf=-25,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000"
# music / applause beds (operations, shark-tank-handshake):
AF_MUSIC="loudnorm=I=-18:TP=-1.5:LRA=11,aresample=48000"
ffmpeg -ss $START -t $DUR -i "$SRC" -af "$AF_SPEECH" -c:a aac -b:a 160k ... 
```
Because the old clips had noisy voice, prefer these new files for every spoken line; the cofounder speech alone can carry the narration (its "before/after" numbers are spoken cleanly).

---------------------------------------------------------------------------------------------------

## 8. New photos → `video/assets/img/` (JPEG q=3)

All seven `gal-*.jpg` are 1440x2400 portrait social posts with the SAME template: a white "مركون MRKOON" logo lock-up (green circles + Arabic + Latin wordmark) centred in the top ≈ 5–12 % of the height, photo underneath, light vignette; no caption text otherwise unless noted. For a 16:9 frame use `object-fit: cover` with the object-position given (faces are given as % of height from top).

| file | size | what / who | overlay | faces / focal point → object-position |
|---|---|---|---|---|
| gal-forbes-2024.jpg | 1440x2400 | Two founders (Ahmed, curly hair + glasses, plaid shirt, right; the other co-founder, grey blazer, left) holding wooden Forbes "30 Under 30" trophies, Forbes lanyards, in front of a huge "Forbes Middle East — UNDER 30 — SUMMIT … ABU DHABI" wall, standing on grass. | MRKOON logo top; the wall's own "UNDER 30" typography | faces at ≈ 36–38 % height, centred horizontally; trophies at 50–55 %. → `50% 40%` |
| gal-ayman-abbas.jpg | 1440x2400 | Four men in a row in front of a black "MRKOON / A-Ventures (Aspire. Ascend. Achieve)" step-and-repeat: beige blazer (left), light-blue blazer + glasses (Ahmed), Ayman Abbas (tall, grey beard, navy polo, holding an A-Ventures folder), co-founder in cream blazer holding a folder. Investment signing / deal ceremony. | MRKOON logo top; backdrop logos | faces at ≈ 38–42 %, spread across full width → `50% 42%` (16:9 crop will keep all 4 heads if centred at ~42 %) |
| gal-ksa.jpg | 1440x2400 | Six men in white hard-hats, yellow hi-vis vests and face masks, three in Saudi thobes, in front of Kleemann / Powerscreen crushing & screening conveyors on a desert site — "MRKOON × KSA" site visit. | MRKOON logo top; "www.powerscreen.com", "KLEEMANN" on machines | faces at ≈ 47–49 %, full width → `50% 48%` |
| gal-hany-aman.jpg | 1440x2400 | Ahmed (cream shirt, glasses) with Hany Aman (older, bald, navy pinstripe suit, tie) under the gold "Eastern Company S.A.E. — 1920" wall signage (Eastern Tobacco HQ); both smiling. | MRKOON logo top; the company's own gold Arabic/English signage | faces at ≈ 38–42 %, centre-left (Ahmed ~35 % x) and centre-right (Hany ~68 % x) → `50% 40%` |
| gal-scatec.jpg | 1440x2400 | Wooden-framed billboard in the desert: "Scatec — SCRAP AREA — MANAGED BY MRKOON" with a solar-farm photo, MRKOON logo and QR code, chain-link fence behind. No people. | MRKOON logo top + the sign's text (the sign IS the content) | sign centred at ≈ 30–45 % height → `50% 38%` |
| gal-sherif-ramadan.jpg | 1440x2400 | Handshake: Sherif Ramadan (left, dark blazer over puffer vest, trimmed beard) shakes hands with the MRKOON co-founder (right, black leather jacket, holding an A-Ventures folder) in front of the MRKOON / A-Ventures backdrop. ♥ handshake photo. | MRKOON logo top; backdrop logos | faces at ≈ 25–30 % (high!), handshake at ≈ 55 % centre → `50% 35%` to keep both heads and the handshake |
| gal-greenshift.jpg | 1440x2400 | Five people (four men, one woman in a cream abaya-style cardigan) in front of a "Nahdet El Mahrousa — نهضة المحروسة — مسؤوليتي كمصري" mural: GreenShift competition / accelerator event; co-founder in brown jacket centre. | MRKOON logo top; mural calligraphy + "NAHDET EL MAHROUSA" text | faces at ≈ 47–50 %, full width → `50% 48%` |
| team-faces-1.jpg | 1600x1200 landscape | Five men of the team posing in front of the MRKOON / A-Ventures step-and-repeat (black shirt+glasses; beige blazer; cream blazer co-founder centre, gesturing; light-blue blazer Ahmed; navy blazer, bald, glasses). Formal, smiling. | none added (backdrop logos only) | faces at ≈ 30–38 % height, evenly across → `50% 35%` |
| team-faces-2.jpg | 1280x960 landscape | Selfie by Ahmed (light-blue blazer, clear glasses, big smile, bottom-left) with Ayman Abbas (navy polo, pointing at the camera), the cream-blazer co-founder, the navy-blazer colleague (bald, fist pump) and the black-shirt colleague, in front of the same backdrop. ♥ most candid / joyful photo of the set. | none added | Ahmed's face at ≈ 35 % h / 25 % w; the others at ≈ 30–35 % h across the right 70 % → `50% 35%` |
| material-sold.jpg | 1200x1200 square | Social post: a port crane ("ITALGRU") on a scrap vessel at a quay under an overcast sky; overlay text "مركب خردة — المكان: ميناء السويس" (Scrap vessel — Location: Suez port), hashtag "#لو مركون عندنا الزبون", MRKOON logo top-left, "www.mrkoonapp.com" bottom. No people. | heavy text overlay (bottom third) + logo | crane at centre-right; for 16:9 crop `50% 45%` keeps the crane cab and the green caption |

DONE
