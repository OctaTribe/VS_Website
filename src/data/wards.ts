import type { Locale } from "@/lib/translations";

export interface WardLocalizedDetails {
  wardLabel: string;
  area: string;
  tags: string[];
  completedWork: string[];
  topIssues: [string, string, string];
  commitment: string;
  priorityTrack: string;
  first180Days: string;
}

export interface WardRecord {
  id: number;
  searchKeywords: string;
  en: WardLocalizedDetails;
  ne: WardLocalizedDetails;
  bho: WardLocalizedDetails;
}

interface WardSeed {
  id: number;
  enArea: string;
  neArea: string;
  bhoArea: string;
  enTags: string[];
  neTags: string[];
  bhoTags: string[];
  track: "drainage" | "roads" | "sanitation" | "agriculture" | "trade" | "health";
  enCompleted: string[];
  neCompleted: string[];
  bhoCompleted: string[];
  enTopIssues: [string, string, string];
  neTopIssues: [string, string, string];
  bhoTopIssues: [string, string, string];
  enCommit: string;
  neCommit: string;
  bhoCommit: string;
}

const trackLabels: Record<
  WardSeed["track"],
  Record<Locale, { label: string; action180: string }>
> = {
  drainage: {
    en: {
      label: "Stormwater & Flood Prevention",
      action180: "Pre-monsoon desilting, drain slab repairs & anti-larvae fogging",
    },
    ne: {
      label: "ढल निकास र डुबान नियन्त्रण",
      action180: "मनसुनअघिको नाला सफाइ, ढकनी मर्मत र लामखुट्टे फगिङ",
    },
    bho: {
      label: "बरसाती नाला आ जलजमाव रोकथाम",
      action180: "बरसात से पहिले नाला उड़ाही, स्लैब मरम्मत आ मच्छर फॉगिंग",
    },
  },
  roads: {
    en: {
      label: "Inner-Lane Paving & Lighting",
      action180: "Pothole patching, LED streetlight audit & ward lane survey",
    },
    ne: {
      label: "भित्री सडक र सडक बत्ती",
      action180: "खाल्डाखुल्डी पुर्ने, एलईडी बत्ती जडान र भित्री गल्ली नापी",
    },
    bho: {
      label: "भीतरी गली ढलाई आ स्ट्रीट लाइट",
      action180: "गड्ढा भराई, एलईडी बत्ती जांच आ गली पक्कीकरण सर्वे",
    },
  },
  sanitation: {
    en: {
      label: "Daily Waste & Mosquito Control",
      action180: "Fixed morning garbage pickup timing & Sirsiya bank cleanup",
    },
    ne: {
      label: "दैनिक सरसफाइ र लामखुट्टे नियन्त्रण",
      action180: "बिहानको निश्चित फोहोर संकलन समय र सिर्सिया किनार सफाइ",
    },
    bho: {
      label: "रोज के सफाई आ मच्छर नियंत्रण",
      action180: "सुबह तय समय पर कचरा गाड़ी आ सिर्सिया किनारा के सफाई",
    },
  },
  agriculture: {
    en: {
      label: "Peri-Urban Roads & Irrigation",
      action180: "Link road gravel stabilization, culvert checks & health post stock",
    },
    ne: {
      label: "ग्रामीण सडक, सिंचाइ र स्वास्थ्य चौकी",
      action180: "जोड्ने सडक मर्मत, कल्भर्ट सफाइ र स्वास्थ्य चौकीमा औषधि आपूर्ति",
    },
    bho: {
      label: "देहाती सड़क, सिंचाई आ स्वास्थ्य चौकी",
      action180: "जोड़ सड़क मरम्मत, पुलिया सफाई आ स्वास्थ्य चौकी में दवाई व्यवस्था",
    },
  },
  trade: {
    en: {
      label: "Market Mobility & Zero-Commission Desk",
      action180: "E-rickshaw bay marking, night sweeping & 72-hour permit tracking",
    },
    ne: {
      label: "बजार व्यवस्थापन र शून्य-कमिसन डेस्क",
      action180: "ई-रिक्सा पार्किङ व्यवस्थापन, रात्रि सफाइ र ७२-घण्टा फाइल ट्र्याकिङ",
    },
    bho: {
      label: "बाजार व्यवस्था आ बिना दलाली सेवा",
      action180: "ई-रिक्सा स्टैंड, राती के सफाई आ ७२-घंटा फाइल ट्रैकिंग",
    },
  },
  health: {
    en: {
      label: "Neighborhood Clinic & School Upgrade",
      action180: "Ward clinic doctor schedule check, drinking water & school toilets",
    },
    ne: {
      label: "वडा क्लिनिक र सामुदायिक विद्यालय सुधार",
      action180: "वडा क्लिनिकमा डाक्टर तालिका, शुद्ध खानेपानी र विद्यालय शौचालय मर्मत",
    },
    bho: {
      label: "वार्ड क्लिनिक आ सरकारी स्कूल सुधार",
      action180: "वार्ड क्लिनिक डॉक्टर समय, साफ पानी आ स्कूल शौचालय मरम्मत",
    },
  },
};

const wardSeeds: WardSeed[] = [
  {
    id: 1,
    enArea: "Chhapkaiya South / Customs Corridor",
    neArea: "छपकैया दक्षिण / भन्सार करिडोर",
    bhoArea: "छपकैया दक्खिन / भंसार कॉरिडोर",
    enTags: ["Chhapkaiya", "Bhansar", "Customs Gate"],
    neTags: ["छपकैया", "भन्सार", "सीमा नाका"],
    bhoTags: ["छपकैया", "भंसार", "बॉर्डर गेट"],
    track: "drainage",
    enCompleted: [
      "Blacktopped main Chhapkaiya border link road",
      "Lined primary RUDP stormwater drain along customs trunk",
    ],
    neCompleted: [
      "छपकैया मुख्य सीमा जोड्ने सडक कालोपत्रे सम्पन्न",
      "भन्सार करिडोर खण्डमा प्राथमिक RUDP नाला निर्माण",
    ],
    bhoCompleted: [
      "छपकैया मुख्य बॉर्डर सड़क के पिच काम पूरा",
      "भंसार कॉरिडोर में पहिला चरण के RUDP नाला निर्माण",
    ],
    enTopIssues: [
      "Monsoon backflow in low-lying eastern lanes",
      "Heavy truck dust & morning traffic bottleneck",
      "Seasonal mosquito breeding near stagnant ponds",
    ],
    neTopIssues: [
      "वर्षायाममा तल्लो पूर्वी गल्लीमा पानी जम्ने समस्या",
      "ठूला मालवाहक सवारीको धुलो र बिहानी जाम",
      "जमेको पानीका कारण मौसमी लामखुट्टे प्रकोप",
    ],
    bhoTopIssues: [
      "बरसात में पूरब के निचला गली में पानी भरल",
      "बड़ ट्रक के धूल आ सुबह के जाम",
      "जमल पानी से मच्छर के प्रकोप",
    ],
    enCommit: "Install one-way tidal backflow sluice gates, pave all 11 inner lanes, and run weekly larvicide sprays.",
    neCommit: "वर्षा पानी निकासका लागि वान-वे गेट जडान, ११ भित्री गल्ली ढलान र साप्ताहिक फगिङ सञ्चालन।",
    bhoCommit: "पानी उल्टा ना आवे खातिर गेट, ११ भीतर के गली ढलाई आ हफ्तावारी मच्छर दवा छिड़काव।",
  },
  {
    id: 2,
    enArea: "Chhapkaiya North / Ghadiarwa Border",
    neArea: "छपकैया उत्तर / घडिअर्वा छेउ",
    bhoArea: "छपकैया उत्तर / घड़िअर्वा किनारा",
    enTags: ["Chhapkaiya North", "Sirsiya Bank", "Eidgah"],
    neTags: ["छपकैया उत्तर", "सिर्सिया किनार", "इदगाह"],
    bhoTags: ["छपकैया उत्तर", "सिर्सिया किनारा", "ईदगाह"],
    track: "sanitation",
    enCompleted: [
      "Upgraded Ward 2 community hall & installed solar chowk lamps",
      "Built secondary covered side drains along residential blocks",
    ],
    neCompleted: [
      "वडा २ सामुदायिक भवन स्तरोन्नति र मुख्य चोकमा सौर्य बत्ती जडान",
      "आवासीय टोलहरूमा सहायक ढकिएको नाला निर्माण",
    ],
    bhoCompleted: [
      "वार्ड २ सामुदायिक भवन सुधार आ मुख्य चौक पर सोलर लाइट",
      "मोहल्ला में ढंकल सहायक नाला के निर्माण",
    ],
    enTopIssues: [
      "Irregular garbage tractor arrival in narrow lanes",
      "Open Sirsiya tributary bank odors & silt",
      "Insufficient public evening lighting in side alleys",
    ],
    neTopIssues: [
      "साँघुरा गल्लीमा फोहोर संकलन गाडी अनियमित पुग्नु",
      "सिर्सिया सहायक खोलामा फोहोर र दुर्गन्ध",
      "भित्री गल्लीमा बेलुकीको सडक बत्ती अपुग हुनु",
    ],
    bhoTopIssues: [
      "पातर गली में कचरा गाड़ी के समय अनियमित",
      "सिर्सिया नाला में गंदगी आ बदबू",
      "भीतर के गली में रात के लाइट कम",
    ],
    enCommit: "Deploy compact electric waste carts for narrow alleys and complete stone-pitched Sirsiya bank retention.",
    neCommit: "साँघुरा गल्लीका लागि सानो ई-कार्ट परिचालन र सिर्सिया किनारमा पक्की तटबन्ध निर्माण।",
    bhoCommit: "पातर गली खातिर छोट ई-कचरा गाड़ी आ सिर्सिया किनारा पर पक्का बांध।",
  },
  {
    id: 3,
    enArea: "Chhapkaiya Bazar / Malpot Area",
    neArea: "छपकैया बजार / मालपोत क्षेत्र",
    bhoArea: "छपकैया बाजार / मालपोत क्षेत्र",
    enTags: ["Chhapkaiya Bazar", "Malpot", "Land Revenue"],
    neTags: ["छपकैया बजार", "मालपोत", "भूमि कार्यालय"],
    bhoTags: ["छपकैया बाजार", "मालपोत", "रजिस्ट्री ऑफिस"],
    track: "drainage",
    enCompleted: [
      "Paved RUDP link streets connecting Malpot office road",
      "Launched digital ward recommendation & property tax desk",
    ],
    neCompleted: [
      "मालपोत कार्यालय जोड्ने RUDP भित्री सडक कालोपत्रे",
      "डिजिटल वडा सिफारिस र सम्पत्ति कर डेस्क सुरुवात",
    ],
    bhoCompleted: [
      "मालपोत दफ्तर जोड़े वाला RUDP गली पिच कइल गइल",
      "डिजिटल वार्ड सिफारिश आ टैक्स डेस्क चालू भइल",
    ],
    enTopIssues: [
      "Broken concrete drain covers posing pedestrian hazards",
      "Stagnant water behind Malpot office lane",
      "Unorganized street vendor parking congestion",
    ],
    neTopIssues: [
      "भाँचिएका नाला ढकनीका कारण पैदल यात्रीलाई जोखिम",
      "मालपोत कार्यालय पछाडिको गल्लीमा पानी जम्नु",
      "बजार क्षेत्रमा अव्यवस्थित पार्किङ र भिडभाड",
    ],
    bhoTopIssues: [
      "टूटल नाला के ढक्कन से पैदल चले में खतरा",
      "मालपोत दफ्तर के पीछे पानी जमाव",
      "बाजार में अनियंत्रित पार्किंग आ भीड़",
    ],
    enCommit: "Replace all damaged drain slabs within 90 days and designate shaded vendor & rickshaw bays.",
    neCommit: "९० दिनभित्र सबै भाँचिएका ढकनी फेरिने तथा व्यवस्थित ठेला र रिक्सा जोन निर्माण गरिनेछ।",
    bhoCommit: "९० दिन में सब टूटल स्लैब बदलाइल जाई आ रिक्सा-ठेला खातिर अलग जगह बनी।",
  },
  {
    id: 4,
    enArea: "Birta / Shreepur Link",
    neArea: "बिर्ता / श्रीपुर जोड्ने क्षेत्र",
    bhoArea: "बिर्ता / श्रीपुर जोड़ इलाका",
    enTags: ["Birta", "Birta Temple", "Shreepur Link"],
    neTags: ["बिर्ता", "बिर्ता मन्दिर", "श्रीपुर"],
    bhoTags: ["बिर्ता", "बिर्ता मंदिर", "श्रीपुर"],
    track: "trade",
    enCompleted: [
      "Resurfaced Birta main avenue with covered pedestrian walkways",
      "Installed heritage temple square lighting and cross-drains",
    ],
    neCompleted: [
      "बिर्ता मुख्य सडक स्तरोन्नति र ढकिएको पैदलमार्ग निर्माण",
      "मन्दिर परिसरमा उज्यालो बत्ती र क्रस-ड्रेन जडान",
    ],
    bhoCompleted: [
      "बिर्ता मुख्य सड़क नया बनल आ ढंकल फुटपाथ तयार भइल",
      "मंदिर चौक के लाइट आ क्रस नाला सुधरल",
    ],
    enTopIssues: [
      "Daytime two-wheeler & delivery van congestion",
      "Drain choke points near old market junctions",
      "Lack of clean public restrooms for shoppers",
    ],
    neTopIssues: [
      "दिउँसोको समयमा मोटरसाइकल र ढुवानी गाडीको जाम",
      "पुरानो बजार चोकमा नाला जाम हुने समस्या",
      "ग्राहक र पैदल यात्रीका लागि सफा सार्वजनिक शौचालय अभाव",
    ],
    bhoTopIssues: [
      "दिन में बाइक आ मालगाड़ी से जाम",
      "पुरान बाजार मोड़ पर नाला जाम",
      "बाजार आवे वाला लोग खातिर साफ शौचालय के कमी",
    ],
    enCommit: "Build 2 modern paid-clean public toilets and enforce timed commercial loading hours.",
    neCommit: "२ आधुनिक सार्वजनिक शौचालय निर्माण र बजारमा समयबद्ध सामान लोड–अनलोड नियम लागू गरिनेछ।",
    bhoCommit: "२ गो आधुनिक साफ सार्वजनिक शौचालय आ बाजार में सामान उतारे के समय तय होई।",
  },
  {
    id: 5,
    enArea: "Reshamkothi / Jail Road",
    neArea: "रेशमकोठी / जेल रोड",
    bhoArea: "रेशमकोठी / जेल रोड",
    enTags: ["Reshamkothi", "Jail Road", "Trijuddha School"],
    neTags: ["रेशमकोठी", "जेल रोड", "त्रिजुद्ध विद्यालय"],
    bhoTags: ["रेशमकोठी", "जेल रोड", "त्रिजुद्ध स्कूल"],
    track: "roads",
    enCompleted: [
      "Blacktopped Jail Road connector and stormwater cross-drains",
      "Upgraded community school classrooms & compound security",
    ],
    neCompleted: [
      "जेल रोड मुख्य खण्ड कालोपत्रे र क्रस-ड्रेन निर्माण",
      "सामुदायिक विद्यालय कक्षाकोठा स्तरोन्नति सम्पन्न",
    ],
    bhoCompleted: [
      "जेल रोड पिच भइल आ क्रस नाला बनल",
      "सरकारी स्कूल के कमरा आ सुरक्षा सुधरल",
    ],
    enTopIssues: [
      "Utility trench cuts left unpatched on side lanes",
      "Speeding traffic near school zones",
      "Faded LED streetlights along secondary blocks",
    ],
    neTopIssues: [
      "खानेपानी/तारका लागि खनिएका भित्री खाल्डा नपुर्नु",
      "विद्यालय नजिक सवारी गति नियन्त्रण नहुनु",
      "भित्री टोलमा बिग्रिएका एलईडी बत्ती समयमा नफेरिनु",
    ],
    bhoTopIssues: [
      "पाइप खातिर कोड़ल गली ठीक से ना भराइल",
      "स्कूल के सामने तेज गाड़ी के खतरा",
      "भीतरी टोल में खराब स्ट्रीट लाइट ना बदलाइल",
    ],
    enCommit: "Zero-unpatched-trench rule with 7-day restoration bonds and raised zebra crossings outside schools.",
    neCommit: "सडक खनेको ७ दिनभित्र मर्मत अनिवार्य नियम र विद्यालय अगाडि सुरक्षित जेब्रा क्रसिङ निर्माण।",
    bhoCommit: "सड़क कोड़ला के ७ दिन में पक्का भराई आ स्कूल के आगे स्पीड ब्रेकर-जेब्रा क्रॉसिंग।",
  },
  {
    id: 6,
    enArea: "Maisthan / Ghantaghar East",
    neArea: "माईस्थान / घण्टाघर पूर्व",
    bhoArea: "माईस्थान / घंटाघर पूरब",
    enTags: ["Maisthan", "Ghantaghar", "Clock Tower", "Main Road"],
    neTags: ["माईस्थान", "घण्टाघर", "मुख्य बजार"],
    bhoTags: ["माईस्थान", "घंटाघर", "मेन रोड"],
    track: "trade",
    enCompleted: [
      "Paved Maisthan temple plaza and restored Ghantaghar illumination",
      "Connected central commercial blocks to underground drainage trunk",
    ],
    neCompleted: [
      "माईस्थान मन्दिर चोक पेभर्स र घण्टाघर सौन्दर्यीकरण सम्पन्न",
      "मुख्य व्यापारिक क्षेत्रलाई भूमिगत ढल लाइनमा जडान",
    ],
    bhoCompleted: [
      "माईस्थान मंदिर चौक सजावल गइल आ घंटाघर के रोशनी सुधरल",
      "बाजार के मुख्य ब्लॉक के भूमिगत नाला से जोड़ल गइल",
    ],
    enTopIssues: [
      "Peak-hour gridlock around Ghantaghar roundabout",
      "Overflowing commercial waste bins after 8 PM",
      "High municipal permit wait times for small shops",
    ],
    neTopIssues: [
      "घण्टाघर चोक वरिपरि पिक आवर ट्राफिक जाम",
      "राति ८ बजेपछि व्यापारिक फोहोर थुप्रिनु",
      "साना व्यवसायीका लागि दर्ता/नवीकरण प्रक्रिया झन्झटिलो",
    ],
    bhoTopIssues: [
      "घंटाघर मोड़ पर शाम के भारी जाम",
      "राती ८ बजे के बाद बाजार कचरा जमाव",
      "छोट दुकानदार खातिर लाइसेंस-नवीकरण में देरी",
    ],
    enCommit: "Introduce night-shift market sweeping at 9 PM and 1-day digital shop renewal at Ward 6.",
    neCommit: "राति ९ बजे विशेष बजार सरसफाइ सिफ्ट र वडा ६ मा १-दिने डिजिटल व्यवसाय नवीकरण।",
    bhoCommit: "राती ९ बजे बाजार सफाई सिफ्ट आ वार्ड ६ में १ दिन में डिजिटल दुकान नवीकरण।",
  },
  {
    id: 7,
    enArea: "Ramtol / Kumhal Tole",
    neArea: "रामटोल / कुम्हाल टोल",
    bhoArea: "रामटोल / कुम्हाल टोल",
    enTags: ["Ramtol", "Kumhal Tole", "Gahawa Mai"],
    neTags: ["रामटोल", "कुम्हाल टोल", "गहवा माई"],
    bhoTags: ["रामटोल", "कुम्हाल टोल", "गहवा माई"],
    track: "sanitation",
    enCompleted: [
      "Interlocking brick-paved inner heritage residential lanes",
      "Expanded municipal piped drinking water connections",
    ],
    neCompleted: [
      "भित्री ऐतिहासिक गल्लीमा इन्टरलकिङ ब्लक बिछ्याइ सम्पन्न",
      "खानेपानी पाइपलाइन विस्तार र धारा जडान",
    ],
    bhoCompleted: [
      "भीतर के पुरान गली में पेवर ब्लॉक बिछावल गइल",
      "पीने के पानी के पाइपलाइन घर-घर बढ़ावल गइल",
    ],
    enTopIssues: [
      "Low water pressure during dry April–May months",
      "Open domestic greywater channels in older blocks",
      "Mosquito menace and irregular ward fogging",
    ],
    neTopIssues: [
      "चैत–वैशाखमा खानेपानीको चाप कम हुनु",
      "पुरानो बस्तीमा खुला घरायसी ढल निकास",
      "लामखुट्टे प्रकोप र अनियमित फगिङ",
    ],
    bhoTopIssues: [
      "गर्मी में नल के पानी कम आइल",
      "पुरान मोहल्ला में खुला घरेलू नाली",
      "मच्छर के परेशानी आ कम फॉगिंग",
    ],
    enCommit: "Cover all remaining open greywater drains and add booster storage support for summer water supply.",
    neCommit: "सबै खुला घरायसी नाली छोप्ने र गर्मीयामका लागि खानेपानी बुस्टर ट्याङ्की समन्वय।",
    bhoCommit: "सब खुला घरेलू नाली पर ढक्कन आ गर्मी खातिर पानी प्रेशर बढ़ावे के इंतजाम।",
  },
  {
    id: 8,
    enArea: "Panitanki / Ghantaghar South",
    neArea: "पानीट्याङ्की / घण्टाघर दक्षिण",
    bhoArea: "पानीटंकी / घंटाघर दक्खिन",
    enTags: ["Panitanki", "Ghantaghar", "Narayani Hospital"],
    neTags: ["पानीट्याङ्की", "घण्टाघर", "नारायणी अस्पताल"],
    bhoTags: ["पानीटंकी", "घंटाघर", "नारायणी अस्पताल"],
    track: "health",
    enCompleted: [
      "Greened Panitanki Park & laid main stormwater trunk",
      "Coordinated emergency COVID oxygen & isolation support at Narayani",
    ],
    neCompleted: [
      "पानीट्याङ्की पार्क हरियाली र मुख्य ढल लाइन जडान",
      "नारायणी अस्पतालमा कोभिड अक्सिजन र आइसोलेसन सहयोग",
    ],
    bhoCompleted: [
      "पानीटंकी पार्क हरियाली आ मुख्य नाला लाइन जोड़ल गइल",
      "नारायणी अस्पताल में कोरोना ऑक्सीजन आ आइसोलेसन मदद",
    ],
    enTopIssues: [
      "Traffic bottleneck near hospital & diagnostic clinics",
      "Encroached footpaths forcing pedestrians onto road",
      "Biomedical & clinic waste sorting enforcement",
    ],
    neTopIssues: [
      "अस्पताल र क्लिनिक क्षेत्र अगाडि ट्राफिक अवरोध",
      "फुटपाथ अतिक्रमणले पैदल यात्री सडकमा हिँड्नुपर्ने",
      "स्वास्थ्य क्लिनिक फोहोर वर्गीकरणमा कडाइ नहुनु",
    ],
    bhoTopIssues: [
      "अस्पताल आ क्लिनिक आगे गाड़ी के जाम",
      "फुटपाथ कब्जा से पैदल चले में दिक्कत",
      "क्लिनिक के कचरा अलग उठावे में ढिलाई",
    ],
    enCommit: "Create a dedicated ambulance-clear corridor, reclaim pedestrian footpaths, and audit clinic waste daily.",
    neCommit: "एम्बुलेन्स अवरोधमुक्त क्षेत्र घोषणा, फुटपाथ खाली गराउने र दैनिक क्लिनिक फोहोर अनुगमन।",
    bhoCommit: "एम्बुलेन्स खातिर खुला रास्ता, फुटपाथ खाली आ क्लिनिक कचरा के रोज जांच।",
  },
  {
    id: 9,
    enArea: "Ranighat / Ghadiarwa Pokhari",
    neArea: "रानीघाट / घडिअर्वा पोखरी",
    bhoArea: "रानीघाट / घड़िअर्वा पोखरा",
    enTags: ["Ranighat", "Ghadiarwa", "Chhath Ghat"],
    neTags: ["रानीघाट", "घडिअर्वा पोखरी", "छठ घाट"],
    bhoTags: ["रानीघाट", "घड़िअर्वा पोखरा", "छठ घाट"],
    track: "drainage",
    enCompleted: [
      "Restored Ghadiarwa Pokhari perimeter & approach roads",
      "Upgraded Chhath ghat lighting and heritage promenade",
    ],
    neCompleted: [
      "घडिअर्वा पोखरी परिसर संरक्षण र पहुँच सडक कालोपत्रे",
      "छठ घाट बत्ती र पैदलमार्ग सौन्दर्यीकरण सम्पन्न",
    ],
    bhoCompleted: [
      "घड़िअर्वा पोखरा किनारा सुंदर बनल आ पहुंच सड़क पिच भइल",
      "छठ घाट के लाइट आ पैदल पटरी बनल",
    ],
    enTopIssues: [
      "Pond water quality & algae build-up outside festival season",
      "Secondary drain siltation near Ranighat bridge",
      "Evening safety lighting in connecting residential lanes",
    ],
    neTopIssues: [
      "चाडबाड बाहेकको समयमा पोखरीको पानी सफाइ कमजोर",
      "रानीघाट पुल छेउको सहायक नालामा माटो जम्नु",
      "आवासीय गल्लीमा साँझपख बत्तीको कमी",
    ],
    bhoTopIssues: [
      "छठ छोड़ के बाकी समय पोखरा के पानी गंदा रहल",
      "रानीघाट पुल लगे सहायक नाला में कीचड़ जमाव",
      "भीतरी मोहल्ला में साँझ के बत्ती कम",
    ],
    enCommit: "Install year-round aeration & pond filtration for Ghadiarwa and upgrade Ranighat drainage outfall.",
    neCommit: "घडिअर्वा पोखरीमा वर्षैभरि पानी शुद्धीकरण प्रणाली र रानीघाट नाला निकास स्तरोन्नति।",
    bhoCommit: "घड़िअर्वा पोखरा में सालो भर पानी सफाई मशीन आ रानीघाट नाला के पक्का निकास।",
  },
  {
    id: 10,
    enArea: "Adarshanagar / Bus Park East",
    neArea: "आदर्शनगर / बसपार्क पूर्व",
    bhoArea: "आदर्शनगर / बसपार्क पूरब",
    enTags: ["Adarshanagar", "Bus Park", "Rangashala"],
    neTags: ["आदर्शनगर", "बसपार्क", "रंगशाला"],
    bhoTags: ["आदर्शनगर", "बसपार्क", "रंगशाला"],
    track: "trade",
    enCompleted: [
      "Blacktopped Adarshanagar commercial grid with covered storm drains",
      "Installed LED streetlighting and paved pedestrian sidewalks",
    ],
    neCompleted: [
      "आदर्शनगर व्यापारिक सडक कालोपत्रे र ढकिएको नाला निर्माण",
      "एलईडी सडक बत्ती जडान र सफा फुटपाथ निर्माण",
    ],
    bhoCompleted: [
      "आदर्शनगर बाजार इलाका में पिच सड़क आ ढंकल नाला बनल",
      "एलईडी स्ट्रीट लाइट आ साफ फुटपाथ लागल",
    ],
    enTopIssues: [
      "Pre-monsoon drain desilting schedule delays",
      "Parking shortages for visiting shoppers & traders",
      "Nighttime solid waste overflow behind wholesale blocks",
    ],
    neTopIssues: [
      "मनसुनअघिको नाला सफाइ तालिकामा ढिलासुस्ती",
      "किनमेल गर्न आउने ग्राहकका लागि पार्किङ अभाव",
      "थोक बजार पछाडि रातिको फोहोर थुप्रिने समस्या",
    ],
    bhoTopIssues: [
      "बरसात से पहिले नाला उड़ाही में देरी",
      "ग्राहक खातिर पार्किंग के कमी",
      "थोक बाजार के पीछे रात के कचरा जमाव",
    ],
    enCommit: "Publish fixed May drain-cleaning calendar, convert municipal lot into smart parking, and add 2 night sweepers.",
    neCommit: "जेठमै अनिवार्य नाला सफाइ तालिका, स्मार्ट पार्किङ व्यवस्था र २ रात्रि सरसफाइ टोली परिचालन।",
    bhoCommit: "मई-जेठ में तय नाला सफाई, स्मार्ट पार्किंग आ राती सफाई खातिर २ नया टीम।",
  },
  {
    id: 11,
    enArea: "Shreepur West / Vidyapati Nagar",
    neArea: "श्रीपुर पश्चिम / विद्यापति नगर",
    bhoArea: "श्रीपुर पच्छिम / विद्यापति नगर",
    enTags: ["Shreepur", "Vidyapati Nagar", "Shreepur West"],
    neTags: ["श्रीपुर", "विद्यापति नगर", "श्रीपुर पश्चिम"],
    bhoTags: ["श्रीपुर", "विद्यापति नगर", "श्रीपुर पच्छिम"],
    track: "roads",
    enCompleted: [
      "Paved major residential lanes under RUDP",
      "Established Ward 11 neighborhood health clinic room",
    ],
    neCompleted: [
      "RUDP अन्तर्गत आवासीय सडक कालोपत्रे सम्पन्न",
      "वडा ११ स्वास्थ्य क्लिनिक कक्ष स्थापना",
    ],
    bhoCompleted: [
      "RUDP से मोहल्ला के मुख्य सड़क पिच भइल",
      "वार्ड ११ स्वास्थ्य क्लिनिक कमरा शुरू भइल",
    ],
    enTopIssues: [
      "Broken inner cul-de-sac paving after fiber/water digs",
      "Stray animal & waste bin management near chowks",
      "Lack of senior-citizen shaded seating parks",
    ],
    neTopIssues: [
      "इन्टरनेट/पानी खनेपछि भित्री गल्लीको मर्मत अधुरो",
      "चोक क्षेत्रमा फोहोर डस्टबिन र छाडा चौपाया व्यवस्थापन",
      "ज्येष्ठ नागरिकका लागि टोल पार्क र विश्रामस्थल अभाव",
    ],
    bhoTopIssues: [
      "तार आ पाइप कोड़ला के बाद गली टूटल रहल",
      "चौक पर कचरा डब्बा आ आवारा पशु के दिक्कत",
      "बुजुर्ग लोग के बइठे खातिर टोल पार्क के कमी",
    ],
    enCommit: "Repave all 9 damaged interior lanes and develop 1 neighborhood pocket park with shaded benches.",
    neCommit: "बिग्रिएका सबै ९ भित्री गल्ली पुनर्निर्माण र ज्येष्ठ नागरिकमैत्री टोल पार्क निर्माण।",
    bhoCommit: "टूटल सब ९ भीतर के गली फिर से बनी आ बुजुर्ग लोग खातिर एक गो टोल पार्क बनी।",
  },
  {
    id: 12,
    enArea: "Murli / Pragatinagar",
    neArea: "मुर्ली / प्रगतिनगर",
    bhoArea: "मुर्ली / प्रगतिनगर",
    enTags: ["Murli", "Pragatinagar", "Murli Pokhari"],
    neTags: ["मुर्ली", "प्रगतिनगर", "मुर्ली पोखरी"],
    bhoTags: ["मुर्ली", "प्रगतिनगर", "मुर्ली पोखरा"],
    track: "drainage",
    enCompleted: [
      "Widened Murli main road & connected underground stormwater pipe",
      "Secured community school perimeter wall & gate",
    ],
    neCompleted: [
      "मुर्ली मुख्य सडक विस्तार र भूमिगत ढल जडान",
      "सामुदायिक विद्यालयको पर्खाल र सुरक्षा गेट निर्माण",
    ],
    bhoCompleted: [
      "मुर्ली मुख्य सड़क चौड़ा भइल आ भूमिगत नाला जुड़ल",
      "सरकारी स्कूल के चहारदीवारी आ गेट बनल",
    ],
    enTopIssues: [
      "Waterlogging in southern Murli low pockets",
      "Delayed ward birth/tax verification queues",
      "Potholes near Pragatinagar transformer chowk",
    ],
    neTopIssues: [
      "दक्षिणी मुर्लीका होचा बस्तीमा वर्षामा पानी जम्नु",
      "वडामा जन्मदर्ता र कर प्रमाणिकरणमा समय लाग्नु",
      "प्रगतिनगर चोक नजिक सडक खाल्डाखुल्डी",
    ],
    bhoTopIssues: [
      "दक्खिन मुर्ली के निचला टोल में पानी भराव",
      "वार्ड में जन्म आ टैक्स कागज में देरी",
      "प्रगतिनगर मोड़ पर सड़क में गड्ढा",
    ],
    enCommit: "Connect southern Murli pockets to main drainage outfall and enforce 24-hour digital ward desk SLA.",
    neCommit: "दक्षिणी मुर्लीलाई मुख्य ढल निकाससँग जोड्ने र २४ घण्टाभित्र वडा सिफारिस सेवा सुनिश्चित।",
    bhoCommit: "दक्खिन मुर्ली के मुख्य नाला से जोड़ल जाई आ २४ घंटा में वार्ड कागज बने के नियम लागी।",
  },
  {
    id: 13,
    enArea: "Shreepur East / Tejashwi Chowk",
    neArea: "श्रीपुर पूर्व / तेजस्वी चोक",
    bhoArea: "श्रीपुर पूरब / तेजस्वी चौक",
    enTags: ["Shreepur East", "Tejashwi Chowk", "Thakur Ram Campus"],
    neTags: ["श्रीपुर पूर्व", "तेजस्वी चोक", "ठाकुरराम क्याम्पस"],
    bhoTags: ["श्रीपुर पूरब", "तेजस्वी चौक", "ठाकुरराम कॉलेज"],
    track: "health",
    enCompleted: [
      "Resurfaced campus corridor & installed LED street poles",
      "Rolled out paperless digital scholarship & ward recommendations",
    ],
    neCompleted: [
      "क्याम्पस करिडोर कालोपत्रे र एलईडी बत्ती जडान",
      "डिजिटल छात्रवृत्ति र वडा सिफारिस प्रणाली लागू",
    ],
    bhoCompleted: [
      "कॉलेज रास्ता पिच भइल आ एलईडी पोल लागल",
      "डिजिटल छात्रवृत्ति आ वार्ड सिफारिश चालू भइल",
    ],
    enTopIssues: [
      "Lack of public youth study library & digital lab",
      "Student hostel lane drainage overflow in July",
      "Safe pedestrian lighting along college road",
    ],
    neTopIssues: [
      "युवा र विद्यार्थीका लागि सार्वजनिक पुस्तकालय र डिजिटल ल्याब अभाव",
      "साउनमा छात्रवास गल्लीको नाला ओभरफ्लो हुनु",
      "कलेज सडकमा रातिको सुरक्षित बत्ती अपुग",
    ],
    bhoTopIssues: [
      "लइकन खातिर पब्लिक लाइब्रेरी आ कंप्यूटर लैब नइखे",
      "बरसात में हॉस्टल गली के नाला भर जाला",
      "कॉलेज रोड पर रात के उजाला कम बा",
    ],
    enCommit: "Establish Birgunj Municipal Public Library & Youth IT Skill Hub right in Ward 13.",
    neCommit: "वडा १३ मै वीरगञ्ज महानगर सार्वजनिक पुस्तकालय तथा युवा आईटी सीप केन्द्र स्थापना।",
    bhoCommit: "वार्ड १३ में वीरगंज पब्लिक लाइब्रेरी आ युवा आईटी ट्रेनिंग हब खोलाइल जाई।",
  },
  {
    id: 14,
    enArea: "Pipra / Powerhouse Chowk",
    neArea: "पिपरा / पावरहाउस चोक",
    bhoArea: "पिपरा / पावरहाउस चौक",
    enTags: ["Powerhouse", "Pipra", "Gandak Link"],
    neTags: ["पावरहाउस", "पिपरा", "गण्डक चोक"],
    bhoTags: ["पावरहाउस", "पिपरा", "गंडक मोड़"],
    track: "roads",
    enCompleted: [
      "Widened Powerhouse roundabout & improved highway entry lighting",
      "Modernized Ward 14 administrative citizen office",
    ],
    neCompleted: [
      "पावरहाउस चोक विस्तार र राजमार्ग प्रवेशमा बत्ती व्यवस्थापन",
      "आधुनिक वडा १४ कार्यालय भवन निर्माण सम्पन्न",
    ],
    bhoCompleted: [
      "पावरहाउस चौक चौड़ा भइल आ हाईवे मोड़ पर लाइट लागल",
      "नया वार्ड १४ दफ्तर भवन तैयार भइल",
    ],
    enTopIssues: [
      "Dangerous truck & bus merging at Powerhouse Chowk",
      "Unpaved interior Pipra residential stretches",
      "Dust pollution from heavy highway transit",
    ],
    neTopIssues: [
      "पावरहाउस चोकमा बस र ट्रकको अव्यवस्थित मोडले दुर्घटना जोखिम",
      "पिपरा भित्री बस्तीका केही सडक अझै कच्ची",
      "राजमार्गका कारण अत्यधिक धुलो प्रदूषण",
    ],
    bhoTopIssues: [
      "पावरहाउस चौक पर बस-ट्रक के मोड़ से दुर्घटना के डर",
      "पिपरा भीतर के कुछ टोल अबहियों कच्चा बा",
      "हाईवे गाड़ी से भारी धूल-मिट्टी",
    ],
    enCommit: "Install smart traffic signals & speed bumps at Powerhouse and blacktop remaining Pipra inner lanes.",
    neCommit: "पावरहाउस चोकमा स्मार्ट ट्राफिक सिग्नल जडान र पिपराका बाँकी भित्री सडक कालोपत्रे।",
    bhoCommit: "पावरहाउस चौक पर स्मार्ट ट्रैफिक लाइट आ पिपरा के बाकी सब गली के पिच सड़क।",
  },
  {
    id: 15,
    enArea: "Bhediyahi / National Medical Corridor",
    neArea: "भेदियाही / नेशनल मेडिकल करिडोर",
    bhoArea: "भेदियाही / नेशनल मेडिकल कॉरिडोर",
    enTags: ["Bhediyahi", "National Medical", "NMC"],
    neTags: ["भेदियाही", "नेशनल मेडिकल", "अस्पताल"],
    bhoTags: ["भेदियाही", "नेशनल मेडिकल", "अस्पताल"],
    track: "health",
    enCompleted: [
      "Widened hospital approach roads & lined roadside storm drains",
      "Coordinated emergency COVID ambulance corridor",
    ],
    neCompleted: [
      "अस्पताल पहुँच सडक विस्तार र सडक छेउको नाला निर्माण",
      "कोभिड एम्बुलेन्स आपतकालीन करिडोर समन्वय",
    ],
    bhoCompleted: [
      "अस्पताल रास्ता चौड़ा भइल आ सड़क किनारे नाला बनल",
      "कोरोना इमरजेंसी एम्बुलेन्स कॉरिडोर चलावल गइल",
    ],
    enTopIssues: [
      "Unregulated pharmacy/e-rickshaw parking blocking ER gates",
      "Inadequate patient-attendant waiting shelters",
      "Overflowing roadside drains near Bhediyahi chowk",
    ],
    neTopIssues: [
      "अस्पताल गेटबाहिर अव्यवस्थित पार्किङले आकस्मिक सेवा अवरोध",
      "बिरामी कुरुवाका लागि सफा प्रतीक्षालय अभाव",
      "भेदियाही चोक नजिक नाला जाम भइरहने समस्या",
    ],
    bhoTopIssues: [
      "अस्पताल गेट पर अनियंत्रित पार्किंग से इमरजेंसी में दिक्कत",
      "मरीज के परिवार खातिर बैठकी आ छाया के कमी",
      "भेदियाही चौक पर नाला जाम के शिकायत",
    ],
    enCommit: "Build shaded family waiting pavilion outside Medical Corridor and separate ambulance-only lane.",
    neCommit: "मेडिकल करिडोर बाहिर कुरुवा विश्रामस्थल निर्माण र एम्बुलेन्सका लागि छुट्टै लेन।",
    bhoCommit: "मेडिकल रोड पर परिवार बैठकी शेड आ एम्बुलेन्स खातिर अलग खुला लेन।",
  },
  {
    id: 16,
    enArea: "Nagwa / Inarwa North",
    neArea: "नगवा / इनर्वा उत्तर",
    bhoArea: "नगवा / इनर्वा उत्तर",
    enTags: ["Nagwa", "Inarwa", "Nagwa Pokhari"],
    neTags: ["नगवा", "इनर्वा", "नगवा पोखरी"],
    bhoTags: ["नगवा", "इनर्वा", "नगवा पोखरा"],
    track: "roads",
    enCompleted: [
      "Blacktopped Nagwa main connecting road & replaced box culvert",
      "Upgraded Ward 16 primary school infrastructure",
    ],
    neCompleted: [
      "नगवा मुख्य जोड्ने सडक कालोपत्रे र कल्भर्ट निर्माण",
      "आधारभूत विद्यालय भवन र कक्षाकोठा सुधार",
    ],
    bhoCompleted: [
      "नगवा मुख्य सड़क पिच भइल आ पुलिया बनल",
      "प्राथमिक स्कूल के कमरा आ सुविधा सुधरल",
    ],
    enTopIssues: [
      "Potholed inner residential lanes in Nagwa East",
      "Lack of safe e-rickshaw charging & holding bays",
      "Poor summer drainage flow toward southern outlet",
    ],
    neTopIssues: [
      "नगवा पूर्वका भित्री गल्लीमा खाल्डाखुल्डी",
      "ई-रिक्सा चार्जिङ र पार्किङ स्थल नहुनु",
      "दक्षिणी निकासतर्फ ढल प्रवाह सुस्त हुनु",
    ],
    bhoTopIssues: [
      "पूरब नगवा के भीतर के गली में गड्ढा",
      "ई-रिक्सा चार्ज करे आ खड़ा करे के जगह नइखे",
      "दक्खिन तरफ नाला पानी बहाव धीमा बा",
    ],
    enCommit: "Pave 14 Nagwa inner stretches and build Ward 16's first solar-assisted e-rickshaw charging bay.",
    neCommit: "नगवाका १४ भित्री गल्ली पक्की गर्ने र वडा १६ मा पहिलो सोलार ई-रिक्सा चार्जिङ स्टेसन बनाउने।",
    bhoCommit: "नगवा के १४ गो गली पक्का आ वार्ड १६ में पहिला सोलर ई-रिक्सा चार्जिंग स्टैंड।",
  },
  {
    id: 17,
    enArea: "Alau / Dry Port Corridor",
    neArea: "अलौ / सुक्खा बन्दरगाह करिडोर",
    bhoArea: "अलौ / ड्राई पोर्ट कॉरिडोर",
    enTags: ["Alau", "Dry Port", "Sirsiya ICD"],
    neTags: ["अलौ", "सुक्खा बन्दरगाह", "आइसिडी"],
    bhoTags: ["अलौ", "ड्राई पोर्ट", "आईसीडी"],
    track: "trade",
    enCompleted: [
      "Expanded Alau health post building",
      "Gravel-stabilized Dry Port perimeter village connecting roads",
    ],
    neCompleted: [
      "अलौ स्वास्थ्य चौकी भवन विस्तार सम्पन्न",
      "सुक्खा बन्दरगाह वरपरका ग्रामीण सडक ग्राभेल तथा सुदृढीकरण",
    ],
    bhoCompleted: [
      "अलौ स्वास्थ्य चौकी भवन बढ़ल",
      "ड्राई पोर्ट के आसपास के गांव सड़क मजबूत भइल",
    ],
    enTopIssues: [
      "Heavy container dust & noise impacting Alau homes",
      "Flooding in agricultural fields near railway embankment",
      "Limited local youth hiring in logistics warehouses",
    ],
    neTopIssues: [
      "कन्टेनर ट्रकको धुलो र ध्वनिले बस्ती प्रभावित",
      "रेल्वे बाँध छेउको खेतमा पानी जम्ने समस्या",
      "लजिस्टिक्स गोदाममा स्थानीय युवा रोजगारी कम हुनु",
    ],
    bhoTopIssues: [
      "बड़ कंटेनर के धूल आ शोर से घर के परेशानी",
      "रेलवे बांध किनारे खेत में पानी भर जाला",
      "गोदाम-ट्रांसपोर्ट में स्थानीय युवा के काम कम मिलल",
    ],
    enCommit: "Plant green dust-buffer trees along Dry Port road, clear rail culverts, and launch warehouse logistics training.",
    neCommit: "सुक्खा बन्दरगाह सडकमा हरियाली धुलो-अवरोधक बोटविरुवा, कल्भर्ट सफाइ र युवा लजिस्टिक्स तालिम।",
    bhoCommit: "ड्राई पोर्ट रोड किनारे हरियर पेड़, पुलिया सफाई आ स्थानीय लइकन खातिर लॉजिस्टिक्स ट्रेनिंग।",
  },
  {
    id: 18,
    enArea: "Bahuari / Sukhchaina East",
    neArea: "बहुअरी / सुखचैना पूर्व",
    bhoArea: "बहुअरी / सुखचैना पूरब",
    enTags: ["Bahuari", "Sukhchaina East", "Agro Belt"],
    neTags: ["बहुअरी", "सुखचैना पूर्व", "कृषि क्षेत्र"],
    bhoTags: ["बहुअरी", "सुखचैना पूरब", "खेती इलाका"],
    track: "agriculture",
    enCompleted: [
      "Paved Bahuari–Birgunj main connecting road",
      "Initiated ward agricultural produce storage coordination",
    ],
    neCompleted: [
      "बहुअरी–वीरगञ्ज जोड्ने मुख्य सडक कालोपत्रे",
      "वडा कृषि उपज भण्डारण समन्वय सुरुवात",
    ],
    bhoCompleted: [
      "बहुअरी–वीरगंज जोड़ सड़क पिच भइल",
      "किसान उपज भंडारण के पहल शुरू भइल",
    ],
    enTopIssues: [
      "Broken irrigation canal culverts delaying planting",
      "Unmetalled farm-to-market tractor tracks",
      "Seasonal electricity voltage drops at pump sets",
    ],
    neTopIssues: [
      "सिंचाइ नहर कल्भर्ट बिग्रँदा खेतीपातीमा ढिलाइ",
      "खेतबाट बजार आउने कृषि सडक कच्ची रहनु",
      "सिंचाइ पम्पका लागि भोल्टेज कम हुने समस्या",
    ],
    bhoTopIssues: [
      "सिंचाई नहर पुलिया टूटला से खेती में देरी",
      "खेत से बाजार जाये वाला रास्ता कच्चा बा",
      "पंप चलावे खातिर बिजली वोल्टेज कम मिलेला",
    ],
    enCommit: "Rehabilitate 6 irrigation culverts and upgrade all Bahuari farm-to-market link tracks to all-weather paving.",
    neCommit: "६ सिंचाइ कल्भर्ट पुनर्निर्माण र बहुअरीका सबै कृषि सडक बाह्रै महिना चल्ने पक्की बनाइनेछ।",
    bhoCommit: "६ गो सिंचाई पुलिया मरम्मत आ बहुअरी के सब खेती रास्ता बारहो महीना चले लायक पक्का होई।",
  },
  {
    id: 19,
    enArea: "Bindabasini / Bairiya",
    neArea: "विन्दवासिनी / बैरिया",
    bhoArea: "विन्दवासिनी / बैरिया",
    enTags: ["Bindabasini", "Bairiya", "Bairiya Chowk"],
    neTags: ["विन्दवासिनी", "बैरिया", "बैरिया चोक"],
    bhoTags: ["विन्दवासिनी", "बैरिया", "बैरिया चौक"],
    track: "agriculture",
    enCompleted: [
      "Supported community school science block & solar chowk lighting",
      "Compacted and graded rural Bairiya link roads",
    ],
    neCompleted: [
      "सामुदायिक विद्यालय विज्ञान कक्ष सहयोग र चोकमा सौर्य बत्ती",
      "बैरिया ग्रामीण जोड्ने सडक ग्राभेल तथा स्तरोन्नति",
    ],
    bhoCompleted: [
      "स्कूल विज्ञान कमरा मदद आ चौक पर सोलर लाइट लागल",
      "बैरिया गांव के जोड़ सड़क ग्रैवल भइल",
    ],
    enTopIssues: [
      "Monsoon isolation on secondary Bairiya tracks",
      "Lack of regular maternal health checkups at ward post",
      "Open village drains causing mosquito surges",
    ],
    neTopIssues: [
      "वर्षामा बैरियाका भित्री सडक हिलाम्मे हुनु",
      "वडा स्वास्थ्य चौकीमा नियमित प्रसूति जाँच सेवा अभाव",
      "गाउँका खुला नालीले लामखुट्टे बढ्नु",
    ],
    bhoTopIssues: [
      "बरसात में बैरिया के रास्ता कीचड़ हो जाला",
      "वार्ड स्वास्थ्य चौकी में मातृ जांच सुविधा कम",
      "गांव के खुला नाली से मच्छर बढ़ल बा",
    ],
    enCommit: "Blacktop the Bindabasini–Bairiya spine road and staff the ward health post with weekly OB-GYN visits.",
    neCommit: "विन्दवासिनी–बैरिया मुख्य सडक कालोपत्रे र स्वास्थ्य चौकीमा साप्ताहिक विशेषज्ञ चिकित्सक सेवा।",
    bhoCommit: "विन्दवासिनी–बैरिया मुख्य सड़क पिच आ स्वास्थ्य चौकी में हफ्तावारी महिला डॉक्टर।",
  },
  {
    id: 20,
    enArea: "Harpatganj / Belwa",
    neArea: "हरपतगञ्ज / बेलवा",
    bhoArea: "हरपतगंज / बेलवा",
    enTags: ["Harpatganj", "Belwa", "Belwa Bridge"],
    neTags: ["हरपतगञ्ज", "बेलवा", "बेलवा पुल"],
    bhoTags: ["हरपतगंज", "बेलवा", "बेलवा पुल"],
    track: "agriculture",
    enCompleted: [
      "Constructed new Ward 20 administrative center",
      "Reinforced primary bridge approach embankments",
    ],
    neCompleted: [
      "नयाँ वडा २० कार्यालय भवन निर्माण सम्पन्न",
      "मुख्य पुल पहुँच मार्ग सुदृढीकरण",
    ],
    bhoCompleted: [
      "नया वार्ड २० दफ्तर भवन बनल",
      "मुख्य पुल के पहुंच रास्ता मजबूत भइल",
    ],
    enTopIssues: [
      "Floodplain water retention damaging paddy fields",
      "Slow municipal waste pickup outside central chowk",
      "Secondary school toilet and clean water gaps",
    ],
    neTopIssues: [
      "वर्षामा धानखेत डुबानमा पर्ने समस्या",
      "मुख्य चोकबाहिर फोहोर संकलन नपुग्नु",
      "माध्यमिक विद्यालयमा शौचालय र खानेपानी अभाव",
    ],
    bhoTopIssues: [
      "बरसात में धान के खेत में पानी भर के नुकसान",
      "चौक से बाहर कचरा गाड़ी कम पहुंचेला",
      "हाई स्कूल में शौचालय आ साफ पानी के कमी",
    ],
    enCommit: "Clear natural storm outfalls before June and build modern sanitation blocks at Harpatganj school.",
    neCommit: "असारअगावै प्राकृतिक पानी निकास सफाइ र हरपतगञ्ज विद्यालयमा आधुनिक शौचालय निर्माण।",
    bhoCommit: "जून से पहिले पानी निकास साफ आ हरपतगंज स्कूल में बढ़िया शौचालय-पानी व्यवस्था।",
  },
  {
    id: 21,
    enArea: "Lipani Birta / ICP Border",
    neArea: "लिपनी बिर्ता / आईसीपी सीमा",
    bhoArea: "लिपनी बिर्ता / आईसीपी बॉर्डर",
    enTags: ["Lipani Birta", "ICP", "Integrated Check Post"],
    neTags: ["लिपनी बिर्ता", "आईसीपी", "एकीकृत जाँच चौकी"],
    bhoTags: ["लिपनी बिर्ता", "आईसीपी", "चेक पोस्ट"],
    track: "trade",
    enCompleted: [
      "Graded ICP boundary service lane",
      "Installed village solar streetlights along Lipani chowk",
    ],
    neCompleted: [
      "आईसीपी सीमा सर्भिस लेन मर्मत तथा स्तरोन्नति",
      "लिपनी चोकमा सौर्य सडक बत्ती जडान",
    ],
    bhoCompleted: [
      "आईसीपी सीमा सर्विस रोड सुधार भइल",
      "लिपनी चौक पर सोलर लाइट लागल",
    ],
    enTopIssues: [
      "Industrial effluent odor & surface drainage blockage",
      "Heavy trailer parking encroaching residential roads",
      "Lack of local vocational training center for youth",
    ],
    neTopIssues: [
      "औद्योगिक क्षेत्रको निकास गन्ध र सतही नाला जाम",
      "मालवाहक ट्रेलर पार्किङले बस्ती सडक अवरुद्ध",
      "स्थानीय युवाका लागि सीपमूलक तालिम केन्द्र अभाव",
    ],
    bhoTopIssues: [
      "फैक्ट्री के पानी के बदबू आ नाला जाम",
      "बड़ ट्रेलर सड़क पर खड़ा भइला से रास्ता बंद",
      "लइकन खातिर काम सीखे के ट्रेनिंग सेंटर नइखे",
    ],
    enCommit: "Enforce industrial drainage screening, designate off-road freight staging, and open a Ward 21 trade-skill desk.",
    neCommit: "औद्योगिक निकास अनुगमन, छुट्टै मालवाहक पार्किङ र वडा २१ मा युवा सीप तालिम डेस्क।",
    bhoCommit: "फैक्ट्री पानी के जांच, ट्रक खातिर अलग पार्किंग आ वार्ड २१ में युवा कौशल डेस्क।",
  },
  {
    id: 22,
    enArea: "Maniyari / Jagarnathpur",
    neArea: "मनयारी / जगरनाथपुर",
    bhoArea: "मनयारी / जगरनाथपुर",
    enTags: ["Maniyari", "Jagarnathpur", "Northern Ward"],
    neTags: ["मनयारी", "जगरनाथपुर", "उत्तरी क्षेत्र"],
    bhoTags: ["मनयारी", "जगरनाथपुर", "उत्तरी इलाका"],
    track: "agriculture",
    enCompleted: [
      "Supported community deep-boring irrigation pump",
      "Compacted and upgraded Maniyari main gravel road",
    ],
    neCompleted: [
      "सामुदायिक डिप बोरिङ सिंचाइ पम्प सहयोग",
      "मनयारी मुख्य ग्राभेल सडक स्तरोन्नति सम्पन्न",
    ],
    bhoCompleted: [
      "सामुदायिक डीप बोरिंग सिंचाई मदद मिलल",
      "मनयारी मुख्य सड़क मजबूत कइल गइल",
    ],
    enTopIssues: [
      "Unpaved inner clusters turning muddy in monsoon",
      "Delayed fertilizer & seed subsidy information",
      "No ambulance standby coverage for northern hamlets",
    ],
    neTopIssues: [
      "मनसुनमा भित्री टोलका बाटा हिलाम्मे हुनु",
      "मल र बीउ अनुदान सूचना समयमा नपुग्नु",
      "उत्तरी बस्तीमा आकस्मिक एम्बुलेन्स पहुँच ढिलो हुनु",
    ],
    bhoTopIssues: [
      "बरसात में भीतर के टोला में कीचड़ भर जाला",
      "खाद-बीज सरकारी छूट के जानकारी समय पर ना मिले",
      "उत्तरी टोला में एम्बुलेन्स पहुंचे में देरी",
    ],
    enCommit: "Pave Maniyari central spine, launch SMS farmer alerts, and station a shared northern ambulance at Ward 22.",
    neCommit: "मनयारी मुख्य सडक कालोपत्रे, किसानलाई एसएमएस सूचना र उत्तरी वडाका लागि साझा एम्बुलेन्स सेवा।",
    bhoCommit: "मनयारी मुख्य सड़क पिच, किसान खातिर एसएमएस खबर आ साझा एम्बुलेन्स सेवा।",
  },
  {
    id: 23,
    enArea: "Prasauni Birta / Sirsiya Bridge",
    neArea: "प्रसौनी बिर्ता / सिर्सिया पुल क्षेत्र",
    bhoArea: "प्रसौनी बिर्ता / सिर्सिया पुल क्षेत्र",
    enTags: ["Prasauni Birta", "Sirsiya Bridge", "Pratima Chowk"],
    neTags: ["प्रसौनी बिर्ता", "सिर्सिया पुल", "प्रतिमा चोक"],
    bhoTags: ["प्रसौनी बिर्ता", "सिर्सिया पुल", "प्रतिमा चौक"],
    track: "sanitation",
    enCompleted: [
      "Initiated Sirsiya corridor riverfront cleanup drive",
      "Installed bridge approach streetlights for night commuters",
    ],
    neCompleted: [
      "सिर्सिया करिडोर सरसफाइ अभियान सुरुवात",
      "पुल पहुँच मार्गमा रात्रि सडक बत्ती जडान",
    ],
    bhoCompleted: [
      "सिर्सिया कॉरिडोर सफाई अभियान शुरू भइल",
      "पुल रास्ता पर राती के लाइट लागल",
    ],
    enTopIssues: [
      "River pollution and industrial waste in Sirsiya Khola",
      "Riverbank erosion threatening edge homes",
      "Uncollected plastic waste along bridge embankments",
    ],
    neTopIssues: [
      "सिर्सिया खोलामा औद्योगिक प्रदूषण र फोहोर",
      "खोला कटानले किनारका घर जोखिममा पर्नु",
      "पुल वरपर प्लास्टिक फोहोर थुप्रिनु",
    ],
    bhoTopIssues: [
      "सिर्सिया नदी में फैक्ट्री के गंदा पानी आ कचरा",
      "नदी कटान से किनारा के घर पर खतरा",
      "पुल लगे प्लास्टिक कचरा के ढेर",
    ],
    enCommit: "Coordinate provincial & municipal enforcement against untreated factory discharge and build gabion river embankments.",
    neCommit: "सिर्सियामा प्रशोधनबिनाको फोहोर फाल्ने उद्योगमाथि कडा कारबाही र ग्याबियन तटबन्ध निर्माण।",
    bhoCommit: "बिना साफ कइले नदी में गंदा पानी छोड़े वाला फैक्ट्री पर कार्रवाई आ नदी किनारे बांध।",
  },
  {
    id: 24,
    enArea: "Ramgadhwa",
    neArea: "रामगढवा",
    bhoArea: "रामगढवा",
    enTags: ["Ramgadhwa", "Ramgadhwa Chowk"],
    neTags: ["रामगढवा", "रामगढवा चोक"],
    bhoTags: ["रामगढवा", "रामगढवा चौक"],
    track: "drainage",
    enCompleted: [
      "Blacktopped Ramgadhwa main chowk junction",
      "Supported community school & madrasa classroom upgrades",
    ],
    neCompleted: [
      "रामगढवा मुख्य चोक कालोपत्रे सम्पन्न",
      "सामुदायिक विद्यालय र मदरसा कक्षाकोठा सहयोग",
    ],
    bhoCompleted: [
      "रामगढवा मुख्य चौक पिच भइल",
      "स्कूल-मदरसा के कमरा सुधार में मदद भइल",
    ],
    enTopIssues: [
      "Severe rainwater pooling along eastern low lanes",
      "Narrow overloaded drainage channels",
      "Irregular ward fogging and clean water testing",
    ],
    neTopIssues: [
      "पूर्वी होचा टोलमा वर्षाको पानी जम्ने गम्भीर समस्या",
      "साँघुरो नालाका कारण पानी छिटो बग्न नसक्नु",
      "अनियमित फगिङ र खानेपानी गुणस्तर परीक्षण अभाव",
    ],
    bhoTopIssues: [
      "पूरब के निचला टोल में बरसात के पानी भरल",
      "पातर नाली से पानी ना निकल पावल",
      "मच्छर फॉगिंग आ पानी जांच नियमित नइखे",
    ],
    enCommit: "Double Ramgadhwa outfall drain capacity and conduct monthly water-quality & mosquito control drives.",
    neCommit: "रामगढवा मुख्य निकास नालाको क्षमता दोब्बर बनाउने र मासिक पानी परीक्षण तथा फगिङ सञ्चालन।",
    bhoCommit: "रामगढवा निकास नाला के चौड़ाई दोगुना आ हर महीना पानी जांच आ मच्छर छिड़काव।",
  },
  {
    id: 25,
    enArea: "Sukhchaina West / Industrial Belt",
    neArea: "सुखचैना पश्चिम / औद्योगिक क्षेत्र",
    bhoArea: "सुखचैना पच्छिम / औद्योगिक इलाका",
    enTags: ["Sukhchaina", "Industrial Corridor", "Laxmipur"],
    neTags: ["सुखचैना", "औद्योगिक करिडोर", "लक्ष्मीपुर"],
    bhoTags: ["सुखचैना", "फैक्ट्री इलाका", "लक्ष्मीपुर"],
    track: "roads",
    enCompleted: [
      "Reinforced Sukhchaina feeder road for freight loads",
      "Placed solar streetlights near factory shift gates",
    ],
    neCompleted: [
      "सुखचैना सहायक सडक सुदृढीकरण सम्पन्न",
      "उद्योग गेट आसपास सौर्य सडक बत्ती जडान",
    ],
    bhoCompleted: [
      "सुखचैना जोड़ सड़क मजबूत कइल गइल",
      "फैक्ट्री गेट लगे सोलर लाइट लागल",
    ],
    enTopIssues: [
      "Heavy vehicle damage to residential ward roads",
      "Worker bicycle & pedestrian safety at night",
      "Industrial dust & missing roadside drains",
    ],
    neTopIssues: [
      "ठूला गाडीका कारण आवासीय सडक छिटो भत्किनु",
      "रात्रि सिफ्टका श्रमिकलाई साइकल र पैदल यात्रामा असुरक्षा",
      "सडक छेउ नाला र धुलो नियन्त्रण अभाव",
    ],
    bhoTopIssues: [
      "भारी ट्रक से मोहल्ला के सड़क टूट जाला",
      "राती सिफ्ट के मजदूर के साइकिल-पैदल चले में खतरा",
      "सड़क किनारे नाला आ धूल से परेशानी",
    ],
    enCommit: "Build dedicated cycle/pedestrian shoulders with bright LED lighting for factory-shift workers.",
    neCommit: "उद्योग श्रमिकका लागि उज्यालो एलईडीसहितको सुरक्षित साइकल र पैदल लेन निर्माण।",
    bhoCommit: "मजदूर भाई खातिर उजाला एलईडी लाइट आ साइकिल-पैदल चले वाला सुरक्षित पटरी।",
  },
  {
    id: 26,
    enArea: "Sugouli / Parsauni South",
    neArea: "सुगौली / प्रसौनी दक्षिण",
    bhoArea: "सुगौली / प्रसौनी दक्खिन",
    enTags: ["Sugouli", "Parsauni South", "Sugouli Birta"],
    neTags: ["सुगौली", "प्रसौनी दक्षिण", "सुगौली बिर्ता"],
    bhoTags: ["सुगौली", "प्रसौनी दक्खिन", "सुगौली बिर्ता"],
    track: "agriculture",
    enCompleted: [
      "Opened Sugouli ward neighborhood clinic room",
      "Leveled and compacted rural agricultural link roads",
    ],
    neCompleted: [
      "सुगौली वडा स्वास्थ्य क्लिनिक कक्ष सुरुवात",
      "ग्रामीण कृषि सडक सम्याउने र ग्राभेल कार्य सम्पन्न",
    ],
    bhoCompleted: [
      "सुगौली वार्ड क्लिनिक कमरा शुरू भइल",
      "देहाती खेती सड़क समतल कइल गइल",
    ],
    enTopIssues: [
      "Unpaved village interior roads cut off in heavy rain",
      "Inadequate veterinary & livestock support for farmers",
      "Drinking water handpump arsenic testing gaps",
    ],
    neTopIssues: [
      "भारी वर्षामा गाउँ भित्रका बाटा अवरुद्ध हुनु",
      "किसानका लागि पशु स्वास्थ्य र सेवा अभाव",
      "चापाकलको पानीमा आर्सेनिक परीक्षण नहुनु",
    ],
    bhoTopIssues: [
      "तेज बरसात में गांव के भीतर रास्ता बंद हो जाला",
      "किसान खातिर मवेशी डॉक्टर के कमी",
      "चापाकल पानी के जांच नइखे भइल",
    ],
    enCommit: "Blacktop Sugouli central link road, test every ward handpump, and run mobile veterinary camps.",
    neCommit: "सुगौली मुख्य सडक कालोपत्रे, सबै चापाकल पानी परीक्षण र घुम्ती पशु स्वास्थ्य शिविर।",
    bhoCommit: "सुगौली मुख्य सड़क पिच, सब चापाकल पानी जांच आ गांव में मवेशी इलाज कैंप।",
  },
  {
    id: 27,
    enArea: "Udaypur Ghurmi",
    neArea: "उदयपुर घुर्मी",
    bhoArea: "उदयपुर घुर्मी",
    enTags: ["Udaypur Ghurmi", "Ghurmi", "Udaypur"],
    neTags: ["उदयपुर घुर्मी", "घुर्मी", "उदयपुर"],
    bhoTags: ["उदयपुर घुर्मी", "घुर्मी", "उदयपुर"],
    track: "health",
    enCompleted: [
      "Repaired primary school roof & compound boundary",
      "Rehabilitated community drinking water sources",
    ],
    neCompleted: [
      "आधारभूत विद्यालयको छाना र पर्खाल मर्मत सम्पन्न",
      "वडा खानेपानी स्रोत संरक्षण तथा सुधार",
    ],
    bhoCompleted: [
      "प्राथमिक स्कूल के छत-दीवार मरम्मत भइल",
      "वार्ड के पानी स्रोत ठीक कइल गइल",
    ],
    enTopIssues: [
      "Shortage of primary teachers & digital learning tools",
      "Weak cell/digital connection at ward citizen desk",
      "Broken cross-drain culverts on school route",
    ],
    neTopIssues: [
      "विद्यालयमा शिक्षक र डिजिटल सिकाइ सामग्रीको कमी",
      "वडा डिजिटल सेवाका लागि इन्टरनेट गति कमजोर",
      "विद्यालय जाने बाटोका कल्भर्ट बिग्रिएको अवस्था",
    ],
    bhoTopIssues: [
      "स्कूल में मास्टर आ डिजिटल पढ़ाई सामग्री कम बा",
      "वार्ड दफ्तर में इंटरनेट धीमा बा",
      "स्कूल के रास्ता के पुलिया टूटल बा",
    ],
    enCommit: "Equip Udaypur Ghurmi school with smart classrooms, fiber ward connectivity, and safe culverts.",
    neCommit: "उदयपुर घुर्मी विद्यालयमा स्मार्ट कक्षा, वडामा फाइबर इन्टरनेट र सुरक्षित कल्भर्ट निर्माण।",
    bhoCommit: "उदयपुर घुर्मी स्कूल में स्मार्ट क्लास, वार्ड में तेज इंटरनेट आ पक्का पुलिया।",
  },
  {
    id: 28,
    enArea: "Bagaicha / Parsauni North",
    neArea: "बगैंचा / प्रसौनी उत्तर",
    bhoArea: "बगैंचा / प्रसौनी उत्तर",
    enTags: ["Bagaicha", "Parsauni North", "Haat Bazaar"],
    neTags: ["बगैंचा", "प्रसौनी उत्तर", "हाटबजार"],
    bhoTags: ["बगैंचा", "प्रसौनी उत्तर", "हाट बाजार"],
    track: "agriculture",
    enCompleted: [
      "Built ward road drainage culverts",
      "Stabilized public pond embankment for community use",
    ],
    neCompleted: [
      "वडा सडक कल्भर्ट निर्माण सम्पन्न",
      "सामुदायिक पोखरी डिल संरक्षण कार्य सम्पन्न",
    ],
    bhoCompleted: [
      "वार्ड सड़क के पुलिया बनल",
      "गांव पोखरा के डिल मजबूत कइल गइल",
    ],
    enTopIssues: [
      "Lack of grain drying & local farmer haat shed",
      "Delayed streetlamp repair in outer toles",
      "Seasonal drainage overflow near pond edge",
    ],
    neTopIssues: [
      "अनाज सुकाउने र किसान हाटबजार सेड अभाव",
      "बाहिरी टोलका सडक बत्ती मर्मतमा ढिलाइ",
      "पोखरी डिल नजिक वर्षायाममा पानी बग्नु",
    ],
    bhoTopIssues: [
      "अनाज सुखावे आ किसान हाट खातिर शेड नइखे",
      "बाहरी टोला के लाइट बने में देरी",
      "पोखरा लगे बरसात में पानी बह जाला",
    ],
    enCommit: "Construct a weatherproof Farmer Haat Bazaar & Grain Platform and guarantee 48-hour streetlight fixes.",
    neCommit: "किसानका लागि पक्की हाटबजार सेड र अन्न सुकाउने मञ्च निर्माण तथा ४८ घण्टामा बत्ती मर्मत।",
    bhoCommit: "किसान हाट खातिर शेड आ अनाज चबूतरा निर्माण आ ४८ घंटा में स्ट्रीट लाइट मरम्मत।",
  },
  {
    id: 29,
    enArea: "Basadilwa / Ramnagari",
    neArea: "बसडिलवा / रामनगरी",
    bhoArea: "बसडिलवा / रामनगरी",
    enTags: ["Basadilwa", "Ramnagari", "Highway Link"],
    neTags: ["बसडिलवा", "रामनगरी", "राजमार्ग लिङ्क"],
    bhoTags: ["बसडिलवा", "रामनगरी", "हाईवे मोड़"],
    track: "roads",
    enCompleted: [
      "Graded & compacted Basadilwa approach road",
      "Placed solar streetlights at key village intersections",
    ],
    neCompleted: [
      "बसडिलवा पहुँच सडक सम्याउने कार्य सम्पन्न",
      "मुख्य चोकमा सौर्य बत्ती जडान",
    ],
    bhoCompleted: [
      "बसडिलवा पहुंच रास्ता ठीक भइल",
      "मुख्य चौक पर सोलर लाइट लागल",
    ],
    enTopIssues: [
      "Dusty gravel stretch connecting to main highway",
      "Missing covered side drains in residential clusters",
      "Limited public transport / e-rickshaw access",
    ],
    neTopIssues: [
      "राजमार्ग जोड्ने कच्ची सडकमा धुलो समस्या",
      "बस्ती क्षेत्रमा ढकिएको नाली नहुनु",
      "सार्वजनिक यातायात र ई-रिक्साको सहज पहुँच नहुनु",
    ],
    bhoTopIssues: [
      "हाईवे से जोड़े वाला रास्ता कच्चा आ धूल भरल",
      "बस्ती में ढंकल नाला नइखे",
      "ई-रिक्सा आ सवारी गाडी के आने-जाने में दिक्कत",
    ],
    enCommit: "Blacktop the 2.4 km Basadilwa connector with covered side drains to open direct commuter access.",
    neCommit: "बसडिलवा जोड्ने २.४ कि.मि. सडक कालोपत्रे र दुवैतिर पक्की नाला निर्माण।",
    bhoCommit: "बसडिलवा जोड़े वाला २.४ कि.मी. सड़क पिच आ दुनु तरफ पक्का नाला बनी।",
  },
  {
    id: 30,
    enArea: "Lalparsa",
    neArea: "लालपर्सा",
    bhoArea: "लालपर्सा",
    enTags: ["Lalparsa", "Lalparsa Chowk"],
    neTags: ["लालपर्सा", "लालपर्सा चोक"],
    bhoTags: ["लालपर्सा", "लालपर्सा चौक"],
    track: "drainage",
    enCompleted: [
      "Upgraded Lalparsa ward health post room",
      "Digitized ward relief & citizen distribution logs",
    ],
    neCompleted: [
      "लालपर्सा स्वास्थ्य चौकी कक्ष स्तरोन्नति",
      "वडा राहत तथा सेवा वितरण अभिलेख डिजिटल",
    ],
    bhoCompleted: [
      "लालपर्सा स्वास्थ्य चौकी कमरा सुधरल",
      "वार्ड राहत रिकॉर्ड डिजिटल भइल",
    ],
    enTopIssues: [
      "Low-lying settlement flooding during August rains",
      "Overflowing village culverts along field boundaries",
      "Need for clean public drinking water stations",
    ],
    neTopIssues: [
      "भदौको वर्षामा होचो बस्ती डुबानमा पर्नु",
      "खेत सिमानाका कल्भर्ट साँघुरो भई पानी भरिने",
      "सार्वजनिक स्थानमा शुद्ध खानेपानी केन्द्र आवश्यकता",
    ],
    bhoTopIssues: [
      "भादो के बरसात में निचला टोला में पानी घुस जाला",
      "खेत के पुलिया छोटा भइला से पानी भरल",
      "साफ पीने के पानी के सार्वजनिक नल के जरूरत",
    ],
    enCommit: "Widen Lalparsa flood-relief drainage channels and install 3 solar-pumped safe water points.",
    neCommit: "लालपर्सा डुबान निकास नाला विस्तार र ३ स्थानमा सौर्य-ऊर्जा शुद्ध खानेपानी केन्द्र स्थापना।",
    bhoCommit: "लालपर्सा के पानी निकास नाला चौड़ा आ ३ जगह सोलर से चले वाला साफ पानी टंकी।",
  },
  {
    id: 31,
    enArea: "Chorni / Beltari",
    neArea: "चोर्नी / बेल्टारी",
    bhoArea: "चोर्नी / बेल्टारी",
    enTags: ["Chorni", "Beltari", "Chorni Bridge"],
    neTags: ["चोर्नी", "बेल्टारी", "चोर्नी पुल"],
    bhoTags: ["चोर्नी", "बेल्टारी", "चोर्नी पुल"],
    track: "agriculture",
    enCompleted: [
      "Stabilized Chorni main rural bridge foundations",
      "Upgraded ward school roof & classroom furniture",
    ],
    neCompleted: [
      "चोर्नी मुख्य ग्रामीण पुल सुदृढीकरण सम्पन्न",
      "वडा विद्यालयको छाना र डेस्क–बेन्च स्तरोन्नति",
    ],
    bhoCompleted: [
      "चोर्नी मुख्य देहाती पुल मजबूत भइल",
      "स्कूल के छत आ बेंच-डेस्क सुधरल",
    ],
    enTopIssues: [
      "Bridge approach erosion after heavy monsoon currents",
      "Unmetalled lanes connecting Beltari hamlets",
      "Delayed ward health post medicine restocking",
    ],
    neTopIssues: [
      "मनसुनको भेलले पुलको पहुँच छेउ कटान हुनु",
      "बेल्टारी टोल जोड्ने सडक कच्ची रहनु",
      "वडा स्वास्थ्य चौकीमा औषधि पुनर्भण्डारण ढिलो हुनु",
    ],
    bhoTopIssues: [
      "बाढ़ के पानी से पुल के किनारा कट जाला",
      "बेल्टारी टोला जोड़े वाला रास्ता कच्चा बा",
      "स्वास्थ्य चौकी में दवाई समय पर ना पहुंचे",
    ],
    enCommit: "Protect bridge approaches with concrete retaining walls, pave Beltari lanes, and automate monthly medicine supply.",
    neCommit: "पुल छेउ पक्की तटबन्ध, बेल्टारी सडक कालोपत्रे र स्वास्थ्य चौकीमा मासिक स्वचालित औषधि आपूर्ति।",
    bhoCommit: "पुल किनारा पर पक्का दीवार, बेल्टारी सड़क पिच आ स्वास्थ्य चौकी में हर महीना पक्का दवाई।",
  },
  {
    id: 32,
    enArea: "Tedi / Parwanipur Border",
    neArea: "टेढी / परवानीपुर सीमा",
    bhoArea: "टेढ़ी / परवानीपुर सीमा",
    enTags: ["Tedi", "Parwanipur", "Birgunj Gate North"],
    neTags: ["टेढी", "परवानीपुर", "उत्तरी नाका"],
    bhoTags: ["टेढ़ी", "परवानीपुर", "उत्तरी बॉर्डर"],
    track: "health",
    enCompleted: [
      "Completed Ward 32 civic office building & highway junction lighting",
      "Cleaned and fenced community pond perimeter",
    ],
    neCompleted: [
      "वडा ३२ कार्यालय भवन निर्माण र राजमार्ग चोक बत्ती जडान",
      "सामुदायिक पोखरी सरसफाइ तथा संरक्षण सम्पन्न",
    ],
    bhoCompleted: [
      "वार्ड ३२ भवन तैयार भइल आ हाईवे मोड़ पर लाइट लागल",
      "गांव पोखरा के सफाई आ घेराबंदी भइल",
    ],
    enTopIssues: [
      "Highway crossing safety for schoolchildren at Tedi",
      "Lack of municipal waste collection bins near border market",
      "Equal city-hall priority for Birgunj's farthest ward",
    ],
    neTopIssues: [
      "टेढी राजमार्ग क्रसिङमा विद्यालयका बालबालिकालाई जोखिम",
      "सीमा बजार क्षेत्रमा फोहोर संकलन कन्टेनर अभाव",
      "महानगरको अन्तिम वडा भएकाले बजेट र सुनुवाइमा प्राथमिकता कम",
    ],
    bhoTopIssues: [
      "टेढ़ी हाईवे पार करे में स्कूल लइकन के खतरा",
      "बॉर्डर बाजार में कचरा रखे के डब्बा नइखे",
      "शहर के आखिरी वार्ड भइला से सुनवाई में पीछे छूटल",
    ],
    enCommit: "Guarantee Ward 32 gets first-week monthly Mayor outreach, safe school crossing, and equal infrastructure funding.",
    neCommit: "वडा ३२ मा हरेक महिनाको पहिलो हप्ता मेयर संवाद, सुरक्षित विद्यालय क्रसिङ र समान विकास बजेट ग्यारेन्टी।",
    bhoCommit: "वार्ड ३२ में हर महीना पहिला हफ्ता मेयर खुद अइहें, सुरक्षित स्कूल क्रॉसिंग आ बराबर विकास बजट मिली।",
  },
];

export const wardsData: WardRecord[] = wardSeeds.map((seed) => {
  const enWardLabel = `Ward ${seed.id}`;
  const neWardLabel = `वडा ${seed.id}`;
  const bhoWardLabel = `वार्ड ${seed.id}`;

  const searchTokens = [
    String(seed.id),
    `w${String(seed.id).padStart(2, "0")}`,
    `ward ${seed.id}`,
    `वडा ${seed.id}`,
    `वार्ड ${seed.id}`,
    seed.enArea,
    seed.neArea,
    seed.bhoArea,
    ...seed.enTags,
    ...seed.neTags,
    ...seed.bhoTags,
  ]
    .join(" ")
    .toLowerCase();

  return {
    id: seed.id,
    searchKeywords: searchTokens,
    en: {
      wardLabel: enWardLabel,
      area: seed.enArea,
      tags: seed.enTags,
      completedWork: seed.enCompleted,
      topIssues: seed.enTopIssues,
      commitment: seed.enCommit,
      priorityTrack: trackLabels[seed.track].en.label,
      first180Days: trackLabels[seed.track].en.action180,
    },
    ne: {
      wardLabel: neWardLabel,
      area: seed.neArea,
      tags: seed.neTags,
      completedWork: seed.neCompleted,
      topIssues: seed.neTopIssues,
      commitment: seed.neCommit,
      priorityTrack: trackLabels[seed.track].ne.label,
      first180Days: trackLabels[seed.track].ne.action180,
    },
    bho: {
      wardLabel: bhoWardLabel,
      area: seed.bhoArea,
      tags: seed.bhoTags,
      completedWork: seed.bhoCompleted,
      topIssues: seed.bhoTopIssues,
      commitment: seed.bhoCommit,
      priorityTrack: trackLabels[seed.track].bho.label,
      first180Days: trackLabels[seed.track].bho.action180,
    },
  };
});
