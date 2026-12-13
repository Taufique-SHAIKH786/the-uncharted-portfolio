export type ShayariCategoryId =
  | 'all'
  | 'love'
  | 'comfort'
  | 'gratitude'
  | 'philosophy'
  | 'motivation'
  | 'spirituality'
  | 'perspective';

export interface CuratedVerse {
  id: string;
  category: Exclude<ShayariCategoryId, 'all'>;
  featured?: boolean;
  languageLabel: string;
  scriptText?: string;
  scriptType?: 'urdu' | 'hindi';
  transliteration: string;
  english: string;
}

export const SHAYARI_CATEGORIES: {
  id: ShayariCategoryId;
  label: string;
  tagline: string;
}[] = [
  { id: 'all', label: 'All', tagline: 'Ethical, deeply heart-touching words that stay with you.' },
  { id: 'love', label: 'Pure Affection', tagline: 'Sincere love rooted in respect, loyalty, and quiet warmth.' },
  { id: 'comfort', label: 'Hope & Healing', tagline: 'Gentle words that hold you steady when the night feels long.' },
  { id: 'gratitude', label: 'Gratitude & Kindness', tagline: 'The quiet grace of soft hearts and unspoken blessings.' },
  { id: 'philosophy', label: 'Wisdom & Character', tagline: 'Truths that soften the ego and illuminate the soul.' },
  { id: 'motivation', label: 'Courage & Purpose', tagline: 'Quiet fire, dignity, and faith in honest effort.' },
  { id: 'spirituality', label: 'Peace & Devotion', tagline: 'Surrender, gratitude, and the stillness of sincere prayer.' },
  { id: 'perspective', label: 'Soulful Reflections', tagline: 'Heart-touching thoughts that make you pause and breathe.' },
];

/**
 * Curated Original Ethical, Positive & Deeply Heart-Touching Verse Collection.
 * Written in natural, musical Hindi, Urdu, and English.
 */
export const CURATED_SHAYARI: CuratedVerse[] = [
  // 1. PURE AFFECTION
  {
    id: 'love-1',
    category: 'love',
    featured: true,
    languageLabel: 'Hindi • Urdu',
    scriptType: 'hindi',
    scriptText: 'तुम्हारा हाथ थामना सिर्फ़ साथ चलना नहीं था,\nलगा जैसे थके हुए सफ़र को पहली बार घर मिल गया हो।',
    transliteration:
      'Tumhaara haath thaamna sirf saath chalna nahi tha,\nLaga jaise thake hue safar ko pehli baar ghar mil gaya ho.',
    english:
      'Holding your hand was never just walking side by side—it felt like a tired journey finally coming home.',
  },
  {
    id: 'love-2',
    category: 'love',
    languageLabel: 'Urdu • English',
    scriptType: 'urdu',
    scriptText: 'وہ محبت سب سے پاک ہوتی ہے جو شور نہیں کرتی،\nبس خاموشی سے دعاؤں میں تمہارا نام سب سے پہلے رکھتی ہے۔',
    transliteration:
      'Woh mohabbat sabse paak hoti hai jo shor nahi karti,\nBas khaamoshi se duaon mein tumhaara naam sabse pehle rakhti hai.',
    english:
      'The purest love makes no noise—it simply places your name first inside every quiet prayer.',
  },
  {
    id: 'love-3',
    category: 'love',
    languageLabel: 'Hindi • English',
    scriptType: 'hindi',
    scriptText: 'तुम पास हो तो वक़्त भी थोड़ा धीरे चलने लगता है,\nजैसे ख़ुदा ने सुकून को तुम्हारी मुस्कान में उतार दिया हो।',
    transliteration:
      'Tum paas ho toh waqt bhi thoda dheere chalne lagta hai,\nJaise khuda ne sukoon ko tumhaari muskaan mein utaar diya ho.',
    english:
      'When you are near, even time slows its pace—as if peace itself learned how to smile through you.',
  },

  // 2. HOPE & HEALING
  {
    id: 'comfort-1',
    category: 'comfort',
    featured: true,
    languageLabel: 'Hindi • Urdu',
    scriptType: 'hindi',
    scriptText: 'अगर आज दिल भर आया है तो ख़ुद से नाराज़ मत होना,\nसमुंदर भी तब शांत होता है जब लहरें किनारे से लिपट कर रो लेती हैं।',
    transliteration:
      'Agar aaj dil bhar aaya hai toh khud se naaraaz mat hona,\nSamundar bhi tab shaant hota hai jab lehrein kinaare se lipat kar ro leti hain.',
    english:
      'If your heart feels full today, do not be harsh with yourself—even the ocean finds calm only after its waves rest against the shore.',
  },
  {
    id: 'comfort-2',
    category: 'comfort',
    languageLabel: 'Urdu • English',
    scriptType: 'urdu',
    scriptText: 'تم جتنا ٹوٹے ہو، اس سے کہیں زیادہ سنبھلنے کا ہنر رکھتے ہو،\nبس آج کی رات گزر جانے دو—صبح تمہارے حق میں نکلے گی۔',
    transliteration:
      'Tum jitna toote ho, usse kahin zyaada sambhalne ka hunar rakhte ho,\nBas aaj ki raat guzar jaane do—subah tumhaare haq mein niklegi.',
    english:
      'You carry far more strength to rise than the weight that bent you—let tonight pass; morning is already rising on your side.',
  },
  {
    id: 'comfort-3',
    category: 'comfort',
    languageLabel: 'English',
    transliteration:
      'You survived days you once thought would break you.\nNever forget how softly, yet fiercely, your heart kept choosing light.',
    english:
      'A gentle reminder for anyone carrying a quiet storm: your resilience is already proven.',
  },

  // 3. GRATITUDE & KINDNESS
  {
    id: 'gratitude-1',
    category: 'gratitude',
    featured: true,
    languageLabel: 'Urdu • Hindi',
    scriptType: 'urdu',
    scriptText: 'کسی کے آنسو پونچھ کر جو سکون ملتا ہے،\nوہ دنیا کے کسی بھی تخت و تاج میں نہیں ملتا۔',
    transliteration:
      'Kisi ke aansoo ponchh kar jo sukoon milta hai,\nWoh duniya ke kisi bhi takht-o-taaj mein nahi milta.',
    english:
      'The peace you feel after wiping someone else’s tears cannot be bought by any crown in the world.',
  },
  {
    id: 'gratitude-2',
    category: 'gratitude',
    languageLabel: 'Hindi • Urdu',
    scriptType: 'hindi',
    scriptText: 'माँ की दुआ और बाप का साया जब तक सिर पर है,\nसमझो इस पूरी दुनिया में तुम सबसे अमीर इंसान हो।',
    transliteration:
      'Maa ki dua aur baap ka saaya jab tak sir par hai,\nSamjho is poori duniya mein tum sabse ameer insaan ho.',
    english:
      'As long as a mother’s prayer and a father’s shelter rest above you, you are already the richest soul alive.',
  },
  {
    id: 'gratitude-3',
    category: 'gratitude',
    languageLabel: 'Hindi • English',
    scriptType: 'hindi',
    scriptText: 'थोड़ी सी नर्मी रखो अपने लफ़्ज़ों में यारो,\nना जाने कौन किस दर्द को मुस्कान के पीछे छुपा कर बैठा हो।',
    transliteration:
      'Thodi si narmi rakho apne lafzon mein yaaro,\nNa jaane kaun kis dard ko muskaan ke peeche chhupa kar baitha ho.',
    english:
      'Keep a little tenderness in your words—you never know what quiet weight someone is holding behind a polite smile.',
  },

  // 4. WISDOM & CHARACTER
  {
    id: 'philosophy-1',
    category: 'philosophy',
    featured: true,
    languageLabel: 'Hindi • Urdu',
    scriptType: 'hindi',
    scriptText: 'ऊँचाई पर पहुँच कर भी जो ज़मीन को याद रखे,\nअसली क़द उसी इंसान का आसमान को छूता है।',
    transliteration:
      'Oonchaai par pahunch kar bhi jo zameen ko yaad rakhe,\nAsli qad usi insaan ka aasmaan ko chhoota hai.',
    english:
      'Only the one who remembers the ground after reaching the heights truly grows tall enough to touch the sky.',
  },
  {
    id: 'philosophy-2',
    category: 'philosophy',
    languageLabel: 'Urdu • English',
    scriptType: 'urdu',
    scriptText: 'چراغ خود جلتا ہے مگر روشنی دوسروں کے نام کر دیتا ہے،\nبڑے لوگ ہمیشہ خاموشی سے دنیا کو خوبصورت بناتے ہیں۔',
    transliteration:
      'Chiraag khud jalta hai magar roshni doosron ke naam kar deta hai,\nBade log hamesha khaamoshi se duniya ko khoobsurat banaate hain.',
    english:
      'A lamp burns quietly yet gifts its entire light to others—truly noble souls make the world brighter without asking for applause.',
  },
  {
    id: 'philosophy-3',
    category: 'philosophy',
    languageLabel: 'Hindi • English',
    scriptType: 'hindi',
    scriptText: 'इज़्ज़त कमाई जाती है किरदार की ख़ुशबू से,\nवरना नाम तो हवा भी हर रोज़ उड़ा कर ले जाती है।',
    transliteration:
      'Izzat kamaayi jaati hai kirdaar ki khushboo se,\nWarna naam toh hawa bhi har roz udaa kar le jaati hai.',
    english:
      'True respect is earned through the fragrance of character; empty fame is carried away by the very next wind.',
  },

  // 5. COURAGE & PURPOSE
  {
    id: 'motivation-1',
    category: 'motivation',
    featured: true,
    languageLabel: 'Hindi • Urdu',
    scriptType: 'hindi',
    scriptText: 'सपने उन्हीं के सच होते हैं जो शोर नहीं करते,\nबस हर रोज़ ईमानदारी से अपने हिस्से की मेहनत लिखते हैं।',
    transliteration:
      'Sapne unhi ke sach hote hain jo shor nahi karte,\nBas har roz imaandaari se apne hisse ki mehnat likhte hain.',
    english:
      'Dreams come true for those who skip the noise and quietly write their share of honest effort every single day.',
  },
  {
    id: 'motivation-2',
    category: 'motivation',
    languageLabel: 'Urdu • English',
    scriptType: 'urdu',
    scriptText: 'راستے کتنے ہی کٹھن ہوں، قدم رکنے نہیں دینا،\nجو سچی نیت سے چلتے ہیں، منزلیں خود ان کا استقبال کرتی ہیں۔',
    transliteration:
      'Raaste kitne hi kathin hon, qadam rukne nahi dena,\nJo sacchi niyat se chalte hain, manzilein khud unka istaqbaal karti hain.',
    english:
      'No matter how steep the road, never let your footsteps stop—when your intention is pure, destinations come forward to welcome you.',
  },
  {
    id: 'motivation-3',
    category: 'motivation',
    languageLabel: 'English',
    transliteration:
      'Do not rush to impress the crowd; build something honest enough to outlive the moment.\nQuiet discipline turns ordinary days into extraordinary futures.',
    english:
      'On purposeful ambition rooted in patience and integrity.',
  },

  // 6. PEACE & DEVOTION
  {
    id: 'spirituality-1',
    category: 'spirituality',
    featured: true,
    languageLabel: 'Urdu • Hindi',
    scriptType: 'urdu',
    scriptText: 'جب دل تھک کر خاموشی سے آسمان کی طرف دیکھتا ہے،\nتب رحمت بن کہے سارے بوجھ ہلکے کر دیتی ہے۔',
    transliteration:
      'Jab dil thak kar khaamoshi se aasmaan ki taraf dekhta hai,\nTab rehmat bin kahe saare bojh halke kar deti hai.',
    english:
      'When a weary heart looks up in quiet surrender, grace lifts every unspoken burden without a single word.',
  },
  {
    id: 'spirituality-2',
    category: 'spirituality',
    languageLabel: 'Hindi • Urdu',
    scriptType: 'hindi',
    scriptText: 'जिस दिन मन शिकायत छोड़कर शुक्र करना सीख ले,\nउसी दिन से ज़िंदगी इबादत बन जाती है।',
    transliteration:
      'Jis din man shikaayat chhodkar shukr karna seekh le,\nUsi din se zindagi ibaadat ban jaati hai.',
    english:
      'The day the heart lets go of complaints and learns gratitude, life itself turns into a living prayer.',
  },
  {
    id: 'spirituality-3',
    category: 'spirituality',
    languageLabel: 'Hindi • English',
    scriptType: 'hindi',
    scriptText: 'सुकून बाहर की दुनिया में नहीं मिलता,\nवह तो उस साफ़ नीयत में बसता है जो रात को चैन से सोने दे।',
    transliteration:
      'Sukoon baahar ki duniya mein nahi milta,\nWoh toh us saaf niyat mein basta hai jo raat ko chain se sone de.',
    english:
      'Peace is never found in outer applause; it lives inside a clear conscience that lets you sleep gently at night.',
  },

  // 7. SOULFUL REFLECTIONS
  {
    id: 'perspective-1',
    category: 'perspective',
    featured: true,
    languageLabel: 'Hindi • Urdu',
    scriptType: 'hindi',
    scriptText: 'बारिश की एक बूँद भी मिट्टी को महका देती है,\nतुम्हारी एक छोटी सी अच्छाई किसी की पूरी दुनिया बदल सकती है।',
    transliteration:
      'Baarish ki ek boond bhi mitti ko mehkaa deti hai,\nTumhaari ek chhoti si acchaai kisi ki poori duniya badal sakti hai.',
    english:
      'A single drop of rain can awaken the fragrance of dry earth—one small act of kindness from you can change someone’s entire world.',
  },
  {
    id: 'perspective-2',
    category: 'perspective',
    languageLabel: 'Urdu • English',
    scriptType: 'urdu',
    scriptText: 'ہم سب ایک دوسرے کے سفر میں روشنی بننے آئے ہیں،\nبس اتنا خیال رکھنا کہ کسی کا دل ہماری وجہ سے اداس نہ ہو۔',
    transliteration:
      'Hum sab ek doosre ke safar mein roshni banne aaye hain,\nBas itna khayaal rakhna ke kisi ka dil hamaari wajah se udaas na ho.',
    english:
      'We are here to be light on one another’s road—remember only this: never be the reason another heart grows heavy.',
  },
  {
    id: 'perspective-3',
    category: 'perspective',
    languageLabel: 'English',
    transliteration:
      'Stay soft even when the world grows loud.\nA kind heart is not a weakness—it is the rarest kind of courage.',
    english:
      'A timeless compass for moving through life with grace.',
  },
];
