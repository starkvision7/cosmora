// ============================================================
// COSMORA — Raw Deterministic Daily Rashifal (EN / HI / MR / GU)
// ============================================================

import { Rashi, RashifalResult } from '@/types/astro';
import { RASHI_DATA } from './constants';
import type { Language } from '@/lib/config';

type LangTemplates = {
  overall: string[];
  career: string[];
  love: string[];
  health: string[];
  finance: string[];
  colors: string[];
};

const TEMPLATES: Record<Language, LangTemplates> = {
  en: {
    overall: [
      'Sharp planetary friction today — expect delays, ego clashes, and wasted effort if you force outcomes.',
      'Strong Chandra-Guru momentum: decisive action pays off fast, especially before noon.',
      'Restless and scattered energy. Half-baked plans will backfire; keep your mouth shut and observe.',
      'Heavy Saturnian drag — progress feels slow and thankless, but cutting corners today will cost you later.',
      'High clarity and ruthless focus. Ideal for confronting overdue problems and making hard cuts.',
      'Deceptive appearances today: someone smiling at you may be stalling your work. Verify everything.',
      'Sudden shift in circumstances forces you to pivot. Adapt quickly or get left behind.',
    ],
    career: [
      'Office politics or authority friction is high. Do not argue with superiors — document your work.',
      'Strong execution window: push tough negotiations and close pending deliverables.',
      'Missed deadlines or careless errors could damage your reputation today. Double-check numbers.',
      'Your blunt competence stands out while others stall. Take charge without waiting for permission.',
      'Stagnation in current role feels glaring today — use the frustration to plan your next move.',
    ],
    love: [
      'Unspoken resentment can erupt into a sharp argument. Do not bring up old wounds.',
      'Direct, honest conversation clears weeks of tension — avoid passive-aggressive silence.',
      'Emotional detachment or coldness from your partner is likely; don’t beg for validation.',
      'Strong attraction and loyalty today, provided ego stays out of the bedroom.',
      'Family interference could poison a personal matter. Draw a hard boundary immediately.',
    ],
    health: [
      'Mental exhaustion and sleep debt are catching up. Cut screen time and stimulants tonight.',
      'Digestive or acidity flare-ups likely if you eat heavy or late. Keep meals light.',
      'High physical stamina — burn off excess Mars energy through intense exercise or brisk movement.',
      'Neck, back, or joint stiffness warns against sitting too long. Stretch and hydrate.',
      'Stress-induced headaches or restlessness; step away from noisy environments.',
    ],
    finance: [
      'High risk of impulsive spending or bad speculative bets. Lock your wallet today.',
      'Delayed payments or unexpected expenses will squeeze cash flow — avoid lending money.',
      'Strong day for recovering dues, auditing leaks, and cutting useless subscriptions.',
      'Greed or FOMO in markets will burn you today. Stick strictly to disciplined positions.',
      'A practical, unglamorous financial move today protects you from next month’s crunch.',
    ],
    colors: [
      'Saffron Gold', 'Royal Blue', 'Emerald Green', 'Crimson Red',
      'Pearl White', 'Amber', 'Charcoal', 'Deep Violet', 'Silver',
    ],
  },
  hi: {
    overall: [
      'आज ग्रहों का तीव्र घर्षण है — जबरदस्ती काम निकालने पर देरी, अहं का टकराव और समय की बर्बादी होगी।',
      'चंद्र-गुरु का प्रबल प्रभाव: दोपहर से पहले लिए गए ठोस निर्णय तेज़ी से परिणाम देंगे।',
      'मन अस्थिर और भटका हुआ रहेगा। अधूरी योजनाएं उल्टी पड़ सकती हैं — कम बोलें और स्थिति परखें।',
      'शनि का भारी दबाव — काम धीमा और थकाने वाला लगेगा, लेकिन आज शॉर्टकट लेना भारी पड़ेगा।',
      'तेज़ बुद्धि और स्पष्ट निर्णय क्षमता। अटके हुए कठिन मामलों को निपटाने का सही दिन।',
      'दिखावे से सावधान रहें: मीठा बोलने वाले लोग आपके काम में अड़ंगा डाल सकते हैं। हर बात की जांच करें।',
      'परिस्थितियों में अचानक बदलाव आपको दिशा बदलने पर मजबूर करेगा। तुरंत निर्णय लें।',
    ],
    career: [
      'कार्यस्थल पर राजनीति और वरिष्ठों से टकराव के संकेत हैं। बहस से बचें और सबूत लिखकर रखें।',
      'कठिन बातचीत और अटके हुए काम पूरे करने के लिए मजबूत समय है।',
      'लापरवाही या जल्दबाज़ी से छवि खराब हो सकती है। आंकड़े और दस्तावेज़ दो बार जांचें।',
      'आपकी सीधी कार्यक्षमता दूसरों से अलग दिखेगी — अनुमति का इंतज़ार किए बिना नेतृत्व लें।',
      'वर्तमान काम में ठहराव चुभेगा; इस असंतोष का उपयोग अगली रणनीति बनाने में करें।',
    ],
    love: [
      'दबी हुई नाराज़गी तीखी बहस में बदल सकती है। पुराने मुद्दे आज न उखाड़ें।',
      'सीधी और साफ बात हफ्तों का तनाव खत्म कर देगी — चुप्पी साधकर न बैठें।',
      'साथी की ओर से ठंडापन या दूरी महसूस हो सकती है; भावनात्मक भीख न मांगें।',
      'रिश्ते में आकर्षण और निष्ठा मजबूत रहेगी, बस अहंकार को बीच में न आने दें।',
      'परिवार या बाहरी दखल निजी रिश्ते को बिगाड़ सकता है। तुरंत स्पष्ट सीमा तय करें।',
    ],
    health: [
      'मानसिक थकान और नींद की कमी हावी हो सकती है। रात में कैफीन और स्क्रीन से दूर रहें।',
      'भारी या देर से भोजन करने पर एसिडिटी और पेट की तकलीफ बढ़ सकती है।',
      'शारीरिक ऊर्जा अधिक है — कसरत या तेज़ चलने से मंगल की अतिरिक्त ऊर्जा बाहर निकालें।',
      'गर्दन, कमर या जोड़ों में जकड़न का संकेत है — लगातार बैठने से बचें।',
      'तनाव से सिरदर्द या बेचैनी हो सकती है; शोरगुल से दूर रहें।',
    ],
    finance: [
      'आज आवेग में खर्च या सट्टेबाज़ी में नुकसान का पूरा योग है। जेब पर काबू रखें।',
      'अटका हुआ पैसा देर से मिलेगा और अचानक खर्च बजट बिगाड़ सकता है — उधार बिल्कुल न दें।',
      'रुका हुआ पैसा वसूलने, फिजूलखर्ची रोकने और हिसाब साफ करने के लिए बढ़िया दिन।',
      'बाज़ार में लालच या जल्दबाज़ी आज नुकसान देगी। केवल ठोस नियम से चलें।',
      'आज का एक कठोर लेकिन समझदारी भरा आर्थिक फैसला अगले महीने की तंगी से बचाएगा।',
    ],
    colors: [
      'केसरिया सुनहरा', 'गहरा नीला', 'पन्ना हरा', 'गहरा लाल',
      'मोती सफेद', 'अंबर', 'स्लेटी काला', 'गहरा बैंगनी', 'चांदी जैसा',
    ],
  },
  mr: {
    overall: [
      'आज ग्रहांचा तीव्र संघर्ष आहे — हट्टाने कामे रेटल्यास विलंब, अहंकाराचा भडका आणि नुकसान संभवते.',
      'चंद्र-गुरूचा भक्कम पाठिंबा: दुपारपूर्वी घेतलेले ठाम निर्णय वेगाने यश देतील.',
      'मन अस्थिर आणि विचलित राहील. अर्धवट योजना अंगाशी येऊ शकतात; कमी बोला आणि परिस्थिती पहा.',
      'शनीचा जड प्रभाव — कामे संथ आणि कंटाळवाणी वाटतील, पण आज शॉर्टकट मारल्यास मोठा फटका बसेल.',
      'तीक्ष्ण बुद्धी आणि स्पष्ट निर्णयक्षमता. अडकलेले कठीण प्रश्न थेट निकाली काढण्याचा दिवस.',
      'तोंडदेखल्या लोकांपासून सावध रहा: गोड बोलणारे लोक कामात अडथळा आणू शकतात. प्रत्येक गोष्ट तपासून पहा.',
      'अचानक बदलणाऱ्या परिस्थितीमुळे तुम्हाला भूमिका बदलावी लागेल. वेगाने जुळवून घ्या.',
    ],
    career: [
      'कामाच्या ठिकाणी राजकारण आणि वरिष्ठांशी मतभेदाची शक्यता आहे. वाद टाळा आणि काम लेखी ठेवा.',
      'अवघड वाटाघाटी आणि प्रलंबित कामे पूर्ण करण्यासाठी जोरदार काळ आहे.',
      'निष्काळजीपणा किंवा घाईमुळे प्रतिमेला धक्का बसू शकतो. आकडेवारी दोनदा तपासा.',
      'इतर लोक अडखळत असताना तुमची थेट कार्यक्षमता उठून दिसेल — कोणाची वाट न पाहता पुढाकार घ्या.',
      'सध्याच्या कामातील साचलेपणा अस्वस्थ करेल; या रागाचा वापर पुढच्या टप्प्याची तयारी करण्यासाठी करा.',
    ],
    love: [
      'मनात साचलेला राग तीक्ष्ण वादात बदलू शकतो. जुने विषय आज उकरू नका.',
      'मोकळेपणाने आणि थेट बोलल्याने अनेक आठवड्यांचा तणाव दूर होईल.',
      'जोडीदाराकडून थंडपणा किंवा दुरावा जाणवू शकतो; कोणापुढेही भावनांची याचना करू नका.',
      'नात्यात आकर्षण आणि विश्वास टिकून राहील, फक्त अहंकार बाजूला ठेवा.',
      'घरातील किंवा बाहेरील हस्तक्षेप वैयक्तिक नाते बिघडवू शकतो. लगेच स्पष्ट मर्यादा आखा.',
    ],
    health: [
      'मानसिक थकवा आणि अपुऱ्या झोपेचा त्रास जाणवेल. रात्री स्क्रीन आणि चहा-कॉफी टाळा.',
      'जड किंवा उशिरा जेवल्यास पचन व अ‍ॅसिडिटीचा त्रास होऊ शकतो.',
      'शारीरिक ताकद चांगली आहे — व्यायाम किंवा वेगाने चालण्याने अतिरिक्त ऊर्जा खर्च करा.',
      'मान, पाठ किंवा सांधेदुखीचा इशारा आहे; सतत बसून राहू नका.',
      'ताणामुळे डोकेदुखी किंवा अस्वस्थता येऊ शकते; गोंगाटापासून दूर रहा.',
    ],
    finance: [
      'आज भावनेच्या भरात खर्च किंवा सट्टेबाजीत नुकसानीचा स्पष्ट धोका आहे. पैशांवर नियंत्रण ठेवा.',
      'येणे असलेले पैसे अडकू शकतात आणि अचानक खर्च वाढू शकतो — कोणालाही उधार देऊ नका.',
      'अडकलेले पैसे वसूल करण्यासाठी आणि फालतू खर्च कापण्यासाठी उत्तम दिवस.',
      'बाजारात लोभ किंवा घाई आज महागात पडेल. शिस्तीनेच निर्णय घ्या.',
      'आज घेतलेला एक कडक पण व्यावहारिक आर्थिक निर्णय पुढच्या महिन्यातील अडचण टाळेल.',
    ],
    colors: [
      'भगवा सोनेरी', 'गडद निळा', 'पाचू हिरवा', 'गडद लाल',
      'मोती पांढरा', 'अंबर', 'राखाडी काळा', 'गडद जांभळा', 'चंदेरी',
    ],
  },
  gu: {
    overall: [
      'આજે ગ્રહોનું તીવ્ર ઘર્ષણ છે — બળજબરીથી કામ કઢાવવા જશો તો વિલંબ, અહંકારનો ટકરાવ અને નુકસાન થશે.',
      'ચંદ્ર-ગુરુનો મજબૂત પ્રભાવ: બપોર પહેલાં લીધેલા નિર્ણયો ઝડપથી પરિણામ આપશે.',
      'મન અસ્થિર અને ભટકેલું રહેશે. અધૂરી યોજનાઓ ઊંધી પડી શકે છે; ઓછું બોલો અને સ્થિતિ સમજો.',
      'શનિનો ભારે પ્રભાવ — કામ ધીમું અને કંટાળાજનક લાગશે, પણ આજે શોર્ટકટ લેવો ભારે પડશે.',
      'તીક્ષ્ણ બુદ્ધિ અને સ્પષ્ટ નિર્ણયશક્તિ. અટકેલા કઠિન પ્રશ્નો ઉકેલવાનો શ્રેષ્ઠ દિવસ.',
      'દેખાડાથી સાવધ રહો: મીઠું બોલનારા લોકો તમારા કામમાં અડચણ ઊભી કરી શકે છે. બધું તપાસીને ચાલો.',
      'અચાનક બદલાતા સંજોગો તમને રસ્તો બદલવા મજબૂર કરશે. ઝડપથી નિર્ણય લો.',
    ],
    career: [
      'કાર્યસ્થળે રાજકારણ અને ઉપરી અધિકારીઓ સાથે ઘર્ષણની શક્યતા છે. દલીલ ટાળો અને કામ લેખિત રાખો.',
      'મુશ્કેલ વાટાઘાટો અને અટકેલા કામ પૂરા કરવા માટે મજબૂત સમય છે.',
      'બેદરકારી કે ઉતાવળથી પ્રતિષ્ઠાને નુકસાન થઈ શકે છે. હિસાબ બે વાર તપાસો.',
      'બીજા લોકો અટકશે ત્યારે તમારી સીધી આવડત દેખાઈ આવશે — કોઈની રાહ જોયા વગર આગેવાની લો.',
      'હાલના કામમાં સ્થિરતા ખૂંચશે; આ અસંતોષનો ઉપયોગ આગળની રણનીતિ ઘડવામાં કરો.',
    ],
    love: [
      'મનમાં દબાયેલો ગુસ્સો તીખા ઝઘડામાં ફેરવાઈ શકે છે. જૂની વાતો આજે ન ઉખેડશો.',
      'સીધી અને સ્પષ્ટ વાતચીત અઠવાડિયાઓનો તણાવ દૂર કરશે.',
      'જીવનસાથી તરફથી ઠંડાપણું કે અંતર અનુભવાય; લાગણીની ભીખ ન માંગશો.',
      'સંબંધમાં આકર્ષણ અને વિશ્વાસ ટકી રહેશે, બસ અહંકારને વચ્ચે ન આવવા દો.',
      'પરિવાર કે બહારની દખલગીરી અંગત સંબંધ બગાડી શકે છે. તરત સ્પષ્ટ હદ નક્કી કરો.',
    ],
    health: [
      'માનસિક થાક અને ઊંઘની કમી વર્તાશે. રાત્રે સ્ક્રીન અને ચા-કોફીથી દૂર રહો.',
      'ભારે કે મોડું ભોજન કરવાથી એસિડિટી અને પેટની તકલીફ વધી શકે છે.',
      'શારીરિક શક્તિ સારી છે — કસરત કે ઝડપી ચાલવાથી વધારાની ઊર્જા બહાર કાઢો.',
      'ગરદન, કમર કે સાંધામાં જકડાઈ જવાનો સંકેત છે; સતત બેસી ન રહો.',
      'તણાવને કારણે માથાનો દુખાવો કે બેચેनी થઈ શકે છે; ઘોંઘાટથી દૂર રહો.',
    ],
    finance: [
      'આજે આવેશમાં ખર્ચ કે સટ્ટાબાજીમાં નુકસાનનો પૂરો ભય છે. ખિસ્સા પર કાબૂ રાખો.',
      'અટકેલા પૈસા મોડા મળશે અને અચાનક ખર્ચ બજેટ બગાડશે — કોઈને ઉધાર ન આપશો.',
      'અટકેલા નાણાં વસૂલવા, નકામા ખર્ચ કાપવા અને હિસાબ ચોખ્ખો કરવા માટે સારો દિવસ.',
      'બજારમાં લાલચ કે ઉતાવળ આજે નુકસાન કરાવશે. નિયમ મુજબ જ ચાલો.',
      'આજે લીધેલો એક કડક પણ સમજદારીભર્યો આર્થિક નિર્ણય આવતા મહિનાની તંગીથી બચાવશે.',
    ],
    colors: [
      'કેસરી સોનેરી', 'ઘેરો વાદળી', 'પન્ના લીલો', 'ઘેરો લાલ',
      'મોતી સફેદ', 'અંબર', 'રાખોડી કાળો', 'ઘેરો જાંબલી', 'ચાંદી જેવો',
    ],
  },
};

function hashSeed(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Generate a deterministic, unfiltered daily Rashifal for a given Rashi, Date, and Language.
 */
export function getDailyRashifal(
  rashi: Rashi,
  date: Date = new Date(),
  language: Language = 'en'
): RashifalResult {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const dateStr = `${yyyy}-${mm}-${dd}`;

  const rashiInfo = RASHI_DATA[rashi];
  const baseSeed = `${dateStr}:${rashi}:${rashiInfo.name}`;
  const t = TEMPLATES[language] ?? TEMPLATES.en;

  const hOverall = hashSeed(`${baseSeed}:overall`);
  const hCareer = hashSeed(`${baseSeed}:career`);
  const hLove = hashSeed(`${baseSeed}:love`);
  const hHealth = hashSeed(`${baseSeed}:health`);
  const hFinance = hashSeed(`${baseSeed}:finance`);
  const hNum = hashSeed(`${baseSeed}:num`);
  const hColor = hashSeed(`${baseSeed}:color`);
  const hRating = hashSeed(`${baseSeed}:rating`);

  return {
    rashi,
    date: dateStr,
    overall: `${rashiInfo.name} (${rashiInfo.nameEn}): ${t.overall[hOverall % t.overall.length]}`,
    career: t.career[hCareer % t.career.length],
    love: t.love[hLove % t.love.length],
    health: t.health[hHealth % t.health.length],
    finance: t.finance[hFinance % t.finance.length],
    luckyNumber: (hNum % 9) + 1,
    luckyColor: t.colors[hColor % t.colors.length],
    rating: (hRating % 5) + 1, // Unfiltered 1 to 5 stars
  };
}
