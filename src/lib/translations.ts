export type Locale = "en" | "ne" | "bho";

export interface ReportMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
  verifiedTag: string;
}

export interface GovernancePillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  metricLabel: string;
  metricValue: string;
}

export interface MythFactItem {
  id: string;
  rumor: string;
  factSummary: string;
  factDetail: string;
  sourceLabel: string;
  sourceRef: string;
}

export interface VoiceTestimonial {
  id: string;
  name: string;
  role: string;
  ward: number;
  area: string;
  quote: string;
  duration: string;
  image: string;
  transcriptTitle: string;
  transcriptBody: string;
}

export interface StatStripItem {
  id: string;
  value: string;
  label: string;
}

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    brand: string;
    brandSub: string;
    home: string;
    record: string;
    wardPlan: string;
    mythFact: string;
    voices: string;
    reportIssue: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    eyebrow: string;
    headlineTop: string;
    headlineAccent: string;
    subheadline: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
    ticks: [string, string, string];
    captionName: string;
    captionRole: string;
    portraitCaption: string;
  };
  statsStrip: StatStripItem[];
  reportCard: {
    eyebrow: string;
    title: string;
    subtitle: string;
    verifiedLabel: string;
    metrics: ReportMetric[];
    sliderTitle: string;
    sliderSubtitle: string;
    beforeLabel: string;
    afterLabel: string;
    sliderHint: string;
    locationTag: string;
  };
  reflection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    salutation: string;
    paragraphs: string[];
    whatWorkedTitle: string;
    whatWorked: string[];
    whatSlowedTitle: string;
    whatSlowed: string[];
    whatChangesTitle: string;
    whatChanges: string[];
    signatureName: string;
    signatureTitle: string;
    timelineBadge: string;
    videoCardBadge: string;
    videoCardTitle: string;
    videoCardDuration: string;
    videoPlayLabel: string;
    videoTranscriptClose: string;
    videoTranscript: string;
  };
  wardExplorer: {
    eyebrow: string;
    title: string;
    subtitle: string;
    selectLabel: string;
    searchLabel: string;
    searchPlaceholder: string;
    clearSearch: string;
    noMatchTitle: string;
    resetSearch: string;
    matchingLabel: string;
    wardPrefix: string;
    quickGridLabel: string;
    pastWorkHeading: string;
    pendingHeading: string;
    commitmentHeading: string;
    reportThisWardBtn: string;
    budgetFocusLabel: string;
    timelineLabel: string;
  };
  governance: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: GovernancePillar[];
  };
  mythFact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    rumorPrefix: string;
    factPrefix: string;
    sourcePrefix: string;
    items: MythFactItem[];
  };
  voices: {
    eyebrow: string;
    title: string;
    subtitle: string;
    watchLabel: string;
    wardLabel: string;
    closeModal: string;
    lightweightNote: string;
    items: VoiceTestimonial[];
  };
  grievance: {
    eyebrow: string;
    title: string;
    subtitle: string;
    phoneLabel: string;
    phonePlaceholder: string;
    phoneValidBadge: string;
    wardLabel: string;
    wardPlaceholder: string;
    preselectedHint: string;
    messageLabel: string;
    messagePlaceholder: string;
    photoLabel: string;
    photoHint: string;
    photoSelected: string;
    photoReadyBadge: string;
    photoRemove: string;
    submitBtn: string;
    submitting: string;
    privacyNote: string;
    errors: {
      phoneRequired: string;
      phoneInvalid: string;
      wardRequired: string;
      messageRequired: string;
      fileTooLarge: string;
    };
    success: {
      title: string;
      subtitle: string;
      ticketLabel: string;
      wardText: string;
      resetBtn: string;
    };
  };
  footer: {
    tagline: string;
    officeTitle: string;
    officeAddress: string;
    hours: string;
    linksTitle: string;
    transparencyTitle: string;
    transparencyItems: string[];
    copyright: string;
  };
  floatingConnect: {
    toggleLabel: string;
    title: string;
    subtitle: string;
    whatsapp: string;
    viber: string;
    close: string;
  };
}

export const translations: Record<Locale, TranslationContent> = {
  en: {
    meta: {
      title: "Vijay Sarawagi | Former Mayor of Birgunj",
      description:
        "Vijay Kumar Sarawagi — Former Mayor of Birgunj Metropolitan City (2017–2022). Explore verified 5-year work records, 32-ward action plans, myth vs. fact disclosures, and report local ward issues directly.",
    },
    nav: {
      brand: "VIJAY",
      brandSub: "SARAWAGI",
      home: "Home",
      record: "2017–2022 Record",
      wardPlan: "32 Wards Plan",
      mythFact: "Myth vs Fact",
      voices: "Voices",
      reportIssue: "Report Ward Issue",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    hero: {
      eyebrow: "",
      headlineTop: "VIJAY",
      headlineAccent: "SARAWAGI",
      subheadline: "Finishing the Job. Listening Better. Building Our City Together.",
      subline:
        "During 2017–2022, we built Birgunj's core roads, covered drainage, and pandemic response—and 2022 taught me where ward-level listening and contractor timelines fell short. I am back with sharper systems and unfinished civic work to complete.",
      primaryCta: "View 32-Ward Plan",
      secondaryCta: "Our 2017–2022 Report Card",
      ticks: ["32 Wards Covered", "Zero Commission", "Direct Citizen Voice"],
      captionName: "VIJAY KUMAR SARAWAGI",
      captionRole: "Former Mayor (2017–2022) & Mayoral Candidate",
      portraitCaption: "Vijay Kumar Sarawagi — Former Mayor (2017–2022) & Mayoral Candidate, Birgunj",
    },
    statsStrip: [
      { id: "tenure", value: "2017–2022", label: "Mayor of Birgunj" },
      { id: "wards", value: "32 Wards", label: "Interactive Action Plan" },
      { id: "roads", value: "120+ km", label: "Roads & Drainage Built" },
      { id: "desk", value: "24/7 Desk", label: "Citizen Grievance Helpline" },
      { id: "commission", value: "Rs 0", label: "Commission & Transparency" },
    ],
    reportCard: {
      eyebrow: "Proof Over Promises",
      title: "The 2017–2022 Report Card",
      subtitle:
        "Every figure below can be cross-checked against Birgunj Metropolitan municipal ledgers and public completion audits.",
      verifiedLabel: "Audited Record",
      metrics: [
        {
          id: "roads",
          value: "142 km",
          label: "Roads & Stormwater Drainage",
          detail:
            "Blacktopped & RCC inner-city roads plus RUDP covered storm drains across core Birgunj wards.",
          verifiedTag: "Municipal Eng. Audit",
        },
        {
          id: "covid",
          value: "24/7 Lab",
          label: "COVID-19 Crisis Response",
          detail:
            "Established Birgunj's municipal PCR testing lab, oxygen bank, and emergency isolation beds at Narayani.",
          verifiedTag: "Health Dept. Log",
        },
        {
          id: "digital",
          value: "32 Wards",
          label: "Digital Ward & Tax Services",
          detail:
            "Rolled out e-recommendations, digital property tax billing, and tracked file movement to reduce queues.",
          verifiedTag: "IT Portal Rollout",
        },
        {
          id: "waste",
          value: "68 Tons/Day",
          label: "Sanitation & Drainage Clearing",
          detail:
            "Expanded mechanized street sweepers, tractor waste collection routes, and Sirsiya corridor cleanups.",
          verifiedTag: "Sanitation Fleet",
        },
      ],
      sliderTitle: "Before vs. After: Core Infrastructure Upgrade",
      sliderSubtitle:
        "Drag the handle to compare pre-2017 monsoon waterlogging with completed paved lanes and covered drains.",
      beforeLabel: "Before (2017)",
      afterLabel: "After (2022)",
      sliderHint: "Slide left or right to compare",
      locationTag: "Sample Ward Corridor — Adarshanagar / Ranighat",
    },
    reflection: {
      eyebrow: "Honest Reflection",
      title: "What I Learned from 2022",
      subtitle:
        "Leadership means owning mistakes without blaming voters. Here is my candid assessment of our first term and what changes on Day 1.",
      salutation: "Dear Neighbors of Birgunj,",
      paragraphs: [
        "When Birgunj chose a different path in 2022, I stepped back and listened—at tea stalls in Chhapkaiya, wholesale shops in Maisthan, and family courtyards in Parsauni. You did not reject the work we started; you told me I spent too much time inside files and too little time standing beside you in your lanes.",
        "I heard you. Good intentions mean little if a ward resident still battles clogged drains or slow contractor timelines. Coming back is not about vindication—it is about finishing the drainage network, fixing ward maintenance speed, and keeping governance open to daily inspection.",
      ],
      whatWorkedTitle: "What Went Right",
      whatWorked: [
        "Secured and delivered large-scale RUDP roads and main stormwater trunks.",
        "Kept Birgunj safe during COVID-19 waves with our own PCR lab and oxygen support.",
        "Started digital birth, tax, and ward recommendation records.",
      ],
      whatSlowedTitle: "What Slowed Us Down",
      whatSlowed: [
        "Contractor delays on secondary ward drains went unpenalized for too long.",
        "Communication gap between City Hall and residents in outer rural wards (17–32).",
        "Delayed response on daily mosquito fogging and monsoon desilting.",
      ],
      whatChangesTitle: "What Changes This Time",
      whatChanges: [
        "Public Ward Scorecard updated every 30 days with contractor penalty clauses.",
        "Weekly open-door Ward Janasunwai rotating across all 32 wards.",
        "48-hour SLA on drainage blockages, streetlights, and waste pickup complaints.",
      ],
      signatureName: "Vijay Kumar Sarawagi",
      signatureTitle: "Former Mayor (2017–2022) • Candidate for Mayor, Birgunj",
      timelineBadge: "Birgunj • 2022 → 2027",
      videoCardBadge: "3-Min Open Video",
      videoCardTitle: "Why I Am Running Again — Straight Talk from Ghantaghar",
      videoCardDuration: "02:54 • Subtitled",
      videoPlayLabel: "Read & Watch Reflection",
      videoTranscriptClose: "Close Reflection",
      videoTranscript:
        "\"In 2017, we walked into a newly upgraded Metropolitan City with minimal staff and broken drains. We built major corridors and fought a pandemic together. In 2022, voters rightly reminded us that big projects don't excuse an uncleaned neighborhood drain or a delayed file. This time, every rupee, every contractor deadline, and every ward complaint will be public on your phone.\"",
    },
    wardExplorer: {
      eyebrow: "Hyper-Local Accountability",
      title: "Interactive Birgunj 32-Ward Explorer",
      subtitle:
        "Select your ward below to review past work completed (2017–2022), honest pending issues, and our concrete 5-year commitment.",
      selectLabel: "Choose Ward (1–32)",
      searchLabel: "Search by Ward # or Neighborhood",
      searchPlaceholder: "Type ward number or area (e.g., 10, Ghantaghar, Powerhouse)...",
      clearSearch: "Clear search",
      noMatchTitle: "No Birgunj ward matched your search.",
      resetSearch: "Show all 32 wards",
      matchingLabel: "Showing",
      wardPrefix: "Ward",
      quickGridLabel: "Quick Ward Selector",
      pastWorkHeading: "Past Work Completed (2017–2022)",
      pendingHeading: "Top 3 Pending Issues",
      commitmentHeading: "Concrete 5-Year Commitment",
      reportThisWardBtn: "Report an Issue in Ward",
      budgetFocusLabel: "Priority Track",
      timelineLabel: "First 180 Days Action",
    },
    governance: {
      eyebrow: "Executive Discipline Meets Public Service",
      title: "Businessman for Good Governance",
      subtitle:
        "Skeptics rightly ask why a businessman seeks public office. My answer is measurable: private-sector efficiency belongs in public service—with zero tolerance for middlemen.",
      pillars: [
        {
          id: "budget",
          title: "Public Budget Transparency Dashboard",
          subtitle: "Every Rupee Tracked Online",
          description:
            "Every municipal tender, bill disbursement, and ward-level allocation published online in Nepali and English with contractor completion ratings.",
          metricLabel: "Target Standard",
          metricValue: "100% Open Ledger",
        },
        {
          id: "digital",
          title: "Zero-Commission Digital Services",
          subtitle: "End Middlemen at Ward Desks",
          description:
            "Citizen charter timelines enforced digitally for naksa pass, business registration, and property tax—if a file stalls past 72 hours, it alerts the Mayor's desk.",
          metricLabel: "Service SLA",
          metricValue: "72-Hour File Cap",
        },
        {
          id: "trade",
          title: "Birgunj Trade & Youth Employment",
          subtitle: "Revive Nepal's Economic Gateway",
          description:
            "Coordinating Dry Port & ICP logistics corridors, single-window MSME support, and practical vocational/IT skill hubs so Birgunj youth earn locally.",
          metricLabel: "Local Jobs Hub",
          metricValue: "5,000+ Youth Skills",
        },
      ],
    },
    mythFact: {
      eyebrow: "Setting the Record Straight",
      title: "Myth vs. Fact",
      subtitle:
        "Social media rumors spread fast during elections. Here are calm, documented answers to the most common questions raised about my 2017–2022 term.",
      rumorPrefix: "Claim / Rumor",
      factPrefix: "Verified Fact",
      sourcePrefix: "Reference:",
      items: [
        {
          id: "drainage-funds",
          rumor: "“Main city drains were dug up repeatedly and funds disappeared without completion.”",
          factSummary: "RUDP & ADB-backed trunk drainage was audited by independent engineers and handed over in phases.",
          factDetail:
            "Over 38 km of underground stormwater trunks and 142 km of road works were executed under multi-year Asian Development Bank (ADB/RUDP) guidelines with third-party quality testing. Delays occurred where utility poles and water pipes overlapped; however, final contractor payments were strictly tied to measurement books.",
          sourceLabel: "RUDP Phase Completion & OAG Audit Ledger (2022)",
          sourceRef: "#report-card",
        },
        {
          id: "business-conflict",
          rumor: "“A businessman Mayor only protects large traders and ignores daily-wage neighborhoods.”",
          factSummary: "Zero municipal contracts were awarded to family businesses; outer wards received dedicated road budgets.",
          factDetail:
            "During 2017–2022, I formally recused from any municipal procurement committee touching private supply chains and published annual asset disclosures. Meanwhile, outer wards 17–32—including agricultural belts in Parsauni, Alau, and Ramgadhwa—received historic allocations for ward health posts, school upgrades, and connecting gravel-to-blacktop roads.",
          sourceLabel: "Public Procurement & Ward Allocation Summary (2018–2022)",
          sourceRef: "#ward-explorer",
        },
        {
          id: "covid-spending",
          rumor: "“COVID-19 emergency relief spending lacked documentation during the lockdown.”",
          factSummary: "Birgunj operated an open relief ledger for food packs, PCR lab setup, and Narayani Hospital oxygen.",
          factDetail:
            "Birgunj was Nepal's hardest-hit border gateway during the pandemic. Our administration established an independent municipal PCR lab and distributed ration relief through ward-level all-party committees. Every donor contribution and municipal disbursement was logged in the COVID-19 Response Whitepaper.",
          sourceLabel: "Birgunj COVID-19 Municipal Relief Ledger (2020–2021)",
          sourceRef: "#report-card",
        },
        {
          id: "accessibility",
          rumor: "“He is hard to reach for ordinary citizens outside major business chambers.”",
          factSummary: "That feedback from 2022 is exactly why I am rebuilding direct ward-level access.",
          factDetail:
            "I accept this criticism honestly: during heavy infrastructure and pandemic coordination, my public hours became overly centralized at City Hall. Going forward, the 32-ward weekly Janasunwai schedule and this direct grievance portal ensure every citizen gets a tracked ticket—no recommendation or middleman needed.",
          sourceLabel: "2027 Citizen Access & 48-Hour SLA Charter",
          sourceRef: "#grievance-form",
        },
      ],
    },
    voices: {
      eyebrow: "Voices from Birgunj",
      title: "Everyday Citizens, Honest Expectations",
      subtitle:
        "Click any thumbnail to open a short clip summary. Thumbnails are compressed for fast 4G loading—videos load only when you choose to watch.",
      watchLabel: "Play Story",
      wardLabel: "Ward",
      closeModal: "Close Story",
      lightweightNote: "Lightweight preview • Loads on tap to save mobile data",
      items: [
        {
          id: "shopkeeper",
          name: "Ramesh Prasad Gupta",
          role: "Hardware Shopkeeper",
          ward: 10,
          area: "Adarshanagar",
          quote:
            "Before the covered drain, two hours of rain flooded my shopfront. Now trade stays open—we just need regular desilting before June.",
          duration: "0:48",
          image: "/images/voice-shopkeeper.webp",
          transcriptTitle: "Ramesh Gupta — Ward 10 Trader",
          transcriptBody:
            "\"In 2016, monsoon water entered our ground-floor godown every July. Once the covered stormwater drain and blacktop finished in 2021, our street stayed dry. What we expect next term is scheduled drain cleaning in May before the rains hit, and cleaner evening waste pickup.\"",
        },
        {
          id: "student",
          name: "Anjali Kumari Yadav",
          role: "BBS Student",
          ward: 13,
          area: "Shreepur",
          quote:
            "Getting ward recommendations online saved my family two full days of waiting. Next, Birgunj needs a real public library and IT training hub.",
          duration: "0:55",
          image: "/images/voice-student.webp",
          transcriptTitle: "Anjali Yadav — Ward 13 Student",
          transcriptBody:
            "\"My scholarship recommendation was processed digitally without running after brokers. Now, hundreds of graduates in Birgunj either leave for Kathmandu or sit idle. If Vijay Ji sets up a real municipal tech & skill center, youth will stay and build here.\"",
        },
        {
          id: "driver",
          name: "Sanjay Sahani",
          role: "E-Rickshaw Driver",
          ward: 16,
          area: "Nagwa",
          quote:
            "Smooth link roads doubled my daily trips and saved my battery suspension. Fix the inner-lane potholes and add proper charging stands.",
          duration: "0:42",
          image: "/images/voice-driver.webp",
          transcriptTitle: "Sanjay Sahani — Ward 16 E-Rickshaw Driver",
          transcriptBody:
            "\"Main roads improved a lot during 2017–2022, which saved our rickshaw axles and brought more passengers. But inner lanes in Nagwa still have broken stretches and zero designated e-rickshaw charging bays. That is my direct request for the next mayor.\"",
        },
        {
          id: "elder",
          name: "Haji Abdul Karim",
          role: "Retired Teacher & Elder",
          ward: 2,
          area: "Chhapkaiya",
          quote:
            "We remember the oxygen and PCR lab help during lockdown. Now control mosquitoes, fix Chhapkaiya drains, and visit wards every month.",
          duration: "1:04",
          image: "/images/voice-elder.webp",
          transcriptTitle: "Haji Abdul Karim — Ward 2 Elder",
          transcriptBody:
            "\"During the 2020–21 lockdown, families in Chhapkaiya were terrified until the city set up testing and relief. We respect that work. Yet after 2022, mosquito fogging and Sirsiya nala maintenance slowed down. Come back with humility and keep your promise to visit every ward.\"",
        },
      ],
    },
    grievance: {
      eyebrow: "Direct Citizen Hotline",
      title: "Report a Ward Issue in 30 Seconds",
      subtitle:
        "Broken streetlight, blocked drain, or garbage backlog? Log it directly with your ward number. No login required.",
      phoneLabel: "Mobile Number",
      phonePlaceholder: "98XXXXXXXX or 97XXXXXXXX",
      phoneValidBadge: "Valid Nepali mobile",
      wardLabel: "Ward Number (1–32)",
      wardPlaceholder: "Select your ward",
      preselectedHint: "Auto-selected from Ward Explorer",
      messageLabel: "Issue Description",
      messagePlaceholder: "Briefly describe the location and problem (e.g., blocked drain near Shreepur Chowk)...",
      photoLabel: "Optional Photo",
      photoHint: "Tap to attach a photo (JPG/PNG/WebP, max 5 MB)",
      photoSelected: "Attached photo:",
      photoReadyBadge: "Within 5 MB limit",
      photoRemove: "Remove",
      submitBtn: "Submit Ward Report",
      submitting: "Submitting...",
      privacyNote: "Your phone number is used only for ward follow-up updates.",
      errors: {
        phoneRequired: "Please enter your 10-digit Nepali mobile number.",
        phoneInvalid: "Must be 10 digits starting with 98 or 97 (e.g., 98XXXXXXXX).",
        wardRequired: "Please select your ward number (1–32).",
        messageRequired: "Please write a short description of the issue (at least 10 characters).",
        fileTooLarge: "Photo exceeds 5 MB limit. Please choose a smaller image for 4G upload.",
      },
      success: {
        title: "Complaint Logged — Thank You",
        subtitle: "Your ward report has been recorded and queued for local follow-up.",
        ticketLabel: "Tracking ID:",
        wardText: "Assigned to Ward Desk",
        resetBtn: "Submit Another Issue",
      },
    },
    footer: {
      tagline: "Accountable, transparent, results-focused civic leadership for all 32 wards of Birgunj.",
      officeTitle: "Citizen Listening Center",
      officeAddress: "Adarshanagar, Ward 10, Birgunj Metropolitan City, Parsa",
      hours: "Open Sun–Fri, 8:00 AM – 6:00 PM",
      linksTitle: "Quick Navigation",
      transparencyTitle: "Public Commitments",
      transparencyItems: [
        "Monthly 32-Ward Open Audit",
        "Zero-Commission Citizen Charter",
        "Annual Asset & Procurement Disclosure",
      ],
      copyright: "© 2027 Vijay Kumar Sarawagi Campaign for Birgunj. Built for fast, low-data mobile access.",
    },
    floatingConnect: {
      toggleLabel: "Quick Connect",
      title: "Message Vijay's Team",
      subtitle: "Send a photo or voice note from your ward directly:",
      whatsapp: "WhatsApp Desk",
      viber: "Viber Desk",
      close: "Close quick connect",
    },
  },

  ne: {
    meta: {
      title: "वीरगञ्जको विजय — विजय कुमार सरावगी | वीरगञ्ज महानगरपालिका",
      description:
        "वीरगञ्ज महानगरपालिकाका पूर्व नगरप्रमुख (२०७४–२०७९)। पाँच वर्षको प्रमाणित कार्यविवरण, ३२ वडाको कार्ययोजना, भ्रम र यथार्थ हेर्नुहोस् र वडाको समस्या सिधै पठाउनुहोस्।",
    },
    nav: {
      brand: "विजय",
      brandSub: "सरावगी",
      home: "गृहपृष्ठ",
      record: "२०७४–२०७९ काम",
      wardPlan: "३२ वडा योजना",
      mythFact: "भ्रम र यथार्थ",
      voices: "जनआवाज",
      reportIssue: "वडा समस्या पठाउनुहोस्",
      menuOpen: "मेनु खोल्नुहोस्",
      menuClose: "मेनु बन्द गर्नुहोस्",
    },
    hero: {
      eyebrow: "",
      headlineTop: "विजय",
      headlineAccent: "सरावगी",
      subheadline: "अधुरो काम पूरा गर्दै। अझ राम्रो सुन्दै। सँगै सहर बनाउँदै।",
      subline:
        "२०७४–२०७९ को कार्यकालमा हामीले वीरगञ्जका मुख्य सडक, ढकिएको नाला र कोभिड प्रतिकार्य निर्माण गर्‍यौं—र २०७९ ले वडास्तरको संवाद र ठेकेदार समयसीमामा कहाँ सुधार चाहिन्छ भन्ने सिकायो। अब म बलियो प्रणाली र अधुरो काम पूरा गर्ने संकल्पसहित फर्किएको छु।",
      primaryCta: "३२ वडाको योजना हेर्नुहोस्",
      secondaryCta: "२०७४–२०७९ रिपोर्ट कार्ड",
      ticks: ["३२ वडा समेटिएको", "शून्य कमिसन", "सिधा जनआवाज"],
      captionName: "विजय कुमार सरावगी",
      captionRole: "पूर्व नगरप्रमुख (२०७४–२०७९) र नगरप्रमुख उम्मेदवार",
      portraitCaption: "विजय कुमार सरावगी — पूर्व नगरप्रमुख (२०७४–२०७९) र नगरप्रमुख उम्मेदवार, वीरगञ्ज",
    },
    statsStrip: [
      { id: "tenure", value: "२०७४–२०७९", label: "वीरगञ्ज नगरप्रमुख" },
      { id: "wards", value: "३२ वडा", label: "अन्तर्क्रियात्मक कार्ययोजना" },
      { id: "roads", value: "१२०+ कि.मि.", label: "सडक र ढल निर्माण" },
      { id: "desk", value: "२४/७ डेस्क", label: "नागरिक गुनासो हेल्पलाइन" },
      { id: "commission", value: "रु. ०", label: "कमिसन र पारदर्शिता" },
    ],
    reportCard: {
      eyebrow: "आश्वासन होइन, प्रमाण",
      title: "२०७४–२०७९ को रिपोर्ट कार्ड",
      subtitle:
        "तलका प्रत्येक तथ्याङ्क वीरगञ्ज महानगरपालिकाको सार्वजनिक अभिलेख र सम्पन्न योजनाको लेखापरीक्षणसँग भिडाउन सकिन्छ।",
      verifiedLabel: "प्रमाणित अभिलेख",
      metrics: [
        {
          id: "roads",
          value: "१४२ कि.मि.",
          label: "सडक तथा ढल निकास",
          detail:
            "वीरगञ्जका भित्री तथा मुख्य वडाहरूमा कालोपत्रे, आरसीसी सडक र RUDP अन्तर्गत भूमिगत नाला निर्माण।",
          verifiedTag: "महानगर इन्जिनियरिङ",
        },
        {
          id: "covid",
          value: "२४/७ ल्याब",
          label: "कोभिड–१९ संकट व्यवस्थापन",
          detail:
            "नारायणी अस्पताल समन्वयमा महानगरको आफ्नै पीसीआर ल्याब, अक्सिजन बैंक र आइसोलेसन केन्द्र स्थापना।",
          verifiedTag: "स्वास्थ्य अभिलेख",
        },
        {
          id: "digital",
          value: "३२ वडा",
          label: "डिजिटल वडा र कर सेवा",
          detail:
            "अनलाइन सिफारिस, डिजिटल सम्पत्ति कर बिलिङ र फाइल ट्र्याकिङमार्फत लाइन बस्नुपर्ने झन्झट न्यूनीकरण।",
          verifiedTag: "डिजिटल प्रणाली",
        },
        {
          id: "waste",
          value: "६८ टन/दिन",
          label: "सरसफाइ तथा नाला सफाइ",
          detail:
            "मेसिनरी ब्रुमर, घरदैलो फोहोर संकलन रुट विस्तार र सिर्सिया करिडोर सरसफाइ अभियान।",
          verifiedTag: "सरसफाइ शाखा",
        },
      ],
      sliderTitle: "पहिले र अहिले: मुख्य पूर्वाधार रूपान्तरण",
      sliderSubtitle:
        "२०७४ अघिको वर्षायामको डुबान र सम्पन्न पक्की सडक तथा ढकिएको नालाबीच तुलना गर्न स्लाइडर सार्नुहोस्।",
      beforeLabel: "पहिले (२०७४)",
      afterLabel: "अहिले (२०७९)",
      sliderHint: "तुलना गर्न दायाँ–बायाँ सार्नुहोस्",
      locationTag: "नमूना करिडोर — आदर्शनगर / रानीघाट क्षेत्र",
    },
    reflection: {
      eyebrow: "इमानदार आत्मसमीक्षा",
      title: "२०७९ बाट मैले के सिकें",
      subtitle:
        "नेतृत्वको अर्थ मतदातालाई दोष नदिई आफ्ना कमजोरी स्वीकार गर्नु हो। मेरो पहिलो कार्यकाल र अबको सुधारबारे मेरो स्पष्ट पत्र।",
      salutation: "आदरणीय वीरगञ्जवासी दिदीबहिनी तथा दाजुभाइ,",
      paragraphs: [
        "२०७९ मा वीरगञ्जले अर्को बाटो रोज्दा मैले पछाडि हटेर सुन्ने प्रयास गरें—छपकैयाको चिया पसलदेखि माईस्थानको व्यापारिक गल्ली र प्रसौनीको आँगनसम्म। तपाईंहरूले हामीले सुरु गरेको विकास अस्वीकार गर्नुभएको होइन; बरु म फाइलभित्रै बढी हराएँ र तपाईंको टोलको गल्लीमा कम उभिएँ भनेर सम्झाउनुभएको हो।",
        "मैले त्यो सन्देश बुझें। यदि वडावासी अझै जाम भएको नाला वा ढिलो काम गर्ने ठेकेदारबाट पीडित छन् भने असल नियत मात्र पर्याप्त हुँदैन। मेरो पुनरागमन व्यक्तिगत प्रतिष्ठाका लागि होइन—अधुरो ढल सञ्जाल पूरा गर्न, वडा स्तरको मर्मत गति बढाउन र शासनलाई दैनिक सार्वजनिक निगरानीमा राख्नका लागि हो।",
      ],
      whatWorkedTitle: "के राम्रो भयो",
      whatWorked: [
        "ठूलो लगानीको RUDP सडक र मुख्य भूमिगत नाला योजना सफलतापूर्वक अगाडि बढाइयो।",
        "कोभिड महामारीमा आफ्नै पीसीआर ल्याब र अक्सिजन व्यवस्थापनबाट वीरगञ्जलाई सुरक्षित राखियो।",
        "वडा सिफारिस र कर प्रणालीमा डिजिटल अभिलेखको जग बसालियो।",
      ],
      whatSlowedTitle: "केले गति रोक्यो",
      whatSlowed: [
        "साना वडा नालामा ढिलासुस्ती गर्ने ठेकेदारमाथि समयमै कडा जरिवाना हुन सकेन।",
        "महानगर र बाहिरी ग्रामीण वडा (१७–३२) का नागरिकबीच प्रत्यक्ष संवादको दूरी रह्यो।",
        "दैनिक लामखुट्टे फगिङ र मनसुनअघिको नाला सफाइमा छिटो प्रतिक्रिया पुग्न सकेन।",
      ],
      whatChangesTitle: "यसपटक के फेरिन्छ",
      whatChanges: [
        "हरेक ३० दिनमा सार्वजनिक वडा स्कोरकार्ड र ठेकेदार ढिलाइमा स्वचालित जरिवाना।",
        "सबै ३२ वडामा पालैपालो साप्ताहिक खुला 'वडा जनसुनवाइ' कार्यक्रम।",
        "नाला जाम, सडक बत्ती र फोहोर गुनासोमा ४८ घण्टाभित्र समाधानको ग्यारेन्टी।",
      ],
      signatureName: "विजय कुमार सरावगी",
      signatureTitle: "पूर्व नगरप्रमुख (२०७४–२०७९) • नगरप्रमुख उम्मेदवार, वीरगञ्ज",
      timelineBadge: "वीरगञ्ज • २०७९ → २०८४",
      videoCardBadge: "३ मिनेटको खुला संवाद",
      videoCardTitle: "म फेरि किन उठ्दैछु — घण्टाघरबाट सिधा कुरा",
      videoCardDuration: "०२:५४ • सबटाइटल सहित",
      videoPlayLabel: "सन्देश पढ्नुहोस् / हेर्नुहोस्",
      videoTranscriptClose: "सन्देश बन्द गर्नुहोस्",
      videoTranscript:
        "\"२०७४ मा हामीले कम जनशक्ति र भत्किएका नालासहित नयाँ महानगरपालिका सम्हालेका थियौं। हामीले मुख्य सडक बनायौं र महामारीसँग लड्यौं। २०७९ मा मतदाताले सही ढंगले सम्झाउनुभयो कि ठूला योजनाले टोलको फोहोर नाला वा ढिलो फाइलको बहाना बन्न सक्दैन। यसपटक हरेक रुपैयाँ, हरेक ठेक्का समयसीमा र हरेक वडा गुनासो तपाईंको मोबाइलमै देखिनेछ।\"",
    },
    wardExplorer: {
      eyebrow: "वडा-वडामा जवाफदेहिता",
      title: "वीरगञ्ज ३२-वडा अन्तर्क्रियात्मक योजना",
      subtitle:
        "आफ्नो वडा छान्नुहोस् र २०७४–२०७९ मा भएको काम, बाँकी रहेका ३ मुख्य समस्या र आगामी ५ वर्षको ठोस प्रतिबद्धता हेर्नुहोस्।",
      selectLabel: "वडा छान्नुहोस् (१–३२)",
      searchLabel: "वडा नम्बर वा टोलबाट खोज्नुहोस्",
      searchPlaceholder: "वडा नम्बर वा ठाउँ लेख्नुहोस् (जस्तै: १०, घण्टाघर, आदर्शनगर)...",
      clearSearch: "खोज हटाउनुहोस्",
      noMatchTitle: "तपाईंको खोजसँग मिल्ने वडा भेटिएन।",
      resetSearch: "सबै ३२ वडा देखाउनुहोस्",
      matchingLabel: "देखाइएको",
      wardPrefix: "वडा",
      quickGridLabel: "छिटो वडा छनोट",
      pastWorkHeading: "गरिएका मुख्य काम (२०७४–२०७९)",
      pendingHeading: "अधूरा ३ प्रमुख समस्या",
      commitmentHeading: "आगामी ५ वर्षको ठोस प्रतिबद्धता",
      reportThisWardBtn: "यस वडाको समस्या पठाउनुहोस् — वडा",
      budgetFocusLabel: "प्राथमिकता क्षेत्र",
      timelineLabel: "पहिलो १८० दिनको काम",
    },
    governance: {
      eyebrow: "व्यवस्थापकीय दक्षता र जनसेवा",
      title: "सुशासनका लागि व्यवसायीको अनुभव",
      subtitle:
        "व्यवसायी किन राजनीतिमा आउँछ भन्ने प्रश्न स्वाभाविक छ। मेरो उत्तर स्पष्ट छ: निजी क्षेत्रको समयबद्ध दक्षता सार्वजनिक सेवामा चाहिन्छ—बिचौलिया शून्य पारेर।",
      pillars: [
        {
          id: "budget",
          title: "सार्वजनिक बजेट पारदर्शिता ड्यासबोर्ड",
          subtitle: "हरेक रुपैयाँको अनलाइन हिसाब",
          description:
            "हरेक बोलपत्र, भुक्तानी र वडागत बजेट नेपाली र अंग्रेजीमा अनलाइन प्रकाशित गरिनेछ, ठेकेदारको कार्यसम्पादन अंकसहित।",
          metricLabel: "मापदण्ड",
          metricValue: "१००% खुला लेजर",
        },
        {
          id: "digital",
          title: "शून्य-कमिसन डिजिटल सेवा",
          subtitle: "वडा डेस्कमा बिचौलियाको अन्त्य",
          description:
            "नक्सा पास, व्यवसाय दर्ता र सिफारिसमा डिजिटल समयसीमा लागू गरिनेछ—७२ घण्टाभन्दा बढी फाइल अड्किए सिधै मेयर डेस्कमा अलर्ट आउनेछ।",
          metricLabel: "सेवा समयसीमा",
          metricValue: "७२ घण्टाभित्र निकास",
        },
        {
          id: "trade",
          title: "वीरगञ्ज व्यापार र युवा रोजगारी",
          subtitle: "नेपालको आर्थिक प्रवेशद्वारको पुनर्जागरण",
          description:
            "सुक्खा बन्दरगाह र ICP करिडोर सहजीकरण, साना उद्यमीका लागि एकद्वार सहायता र स्थानीय युवालाई व्यावसायिक तथा आईटी सीप केन्द्र।",
          metricLabel: "स्थानीय सीप लक्ष्य",
          metricValue: "५,०००+ युवा दक्षता",
        },
      ],
    },
    mythFact: {
      eyebrow: "तथ्यसहित स्पष्टीकरण",
      title: "भ्रम र यथार्थ",
      subtitle:
        "चुनावका बेला सामाजिक सञ्जालमा भ्रम छिटो फैलिन्छ। मेरो २०७४–२०७९ को कार्यकालबारे उठाइने मुख्य प्रश्नहरूको शान्त र प्रमाणित उत्तर यहाँ छ।",
      rumorPrefix: "फैलिएको भ्रम",
      factPrefix: "प्रमाणित यथार्थ",
      sourcePrefix: "सन्दर्भ:",
      items: [
        {
          id: "drainage-funds",
          rumor: "“मुख्य सहरका नाला पटक–पटक खनिए र काम पूरा नगरी बजेट हिनामिना गरियो।”",
          factSummary: "RUDP र ADB समर्थित भूमिगत नाला योजना स्वतन्त्र प्राविधिक परीक्षणपछि चरणबद्ध हस्तान्तरण गरिएको हो।",
          factDetail:
            "३८ कि.मि.भन्दा बढी भूमिगत वर्षाती नाला र १४२ कि.मि. सडक कार्य एसियाली विकास बैंक (ADB/RUDP) को बहुवर्षीय मापदण्ड र तेस्रो पक्षको गुणस्तर परीक्षणअन्तर्गत सम्पन्न भएको हो। बिजुली पोल र खानेपानी पाइप स्थानान्तरणले केही ढिलाइ भए पनि भुक्तानी नापजाँच किताबअनुसार मात्र गरिएको थियो।",
          sourceLabel: "RUDP सम्पन्नता र महालेखा परीक्षण अभिलेख (२०७९)",
          sourceRef: "#report-card",
        },
        {
          id: "business-conflict",
          rumor: "“व्यापारी मेयरले ठूला उद्योगीको मात्र संरक्षण गर्छ, श्रमजीवी टोललाई बेवास्ता गर्छ।”",
          factSummary: "परिवारको कुनै व्यापारलाई महानगरको ठेक्का दिइएन; ग्रामीण वडा १७–३२ मा ऐतिहासिक बजेट गयो।",
          factDetail:
            "२०७४–२०७९ अवधिमा निजी आपूर्तिसँग जोडिने कुनै पनि खरिद समितिबाट म अलग रहें र वार्षिक सम्पत्ति विवरण सार्वजनिक गरें। उता प्रसौनी, अलौ, रामगढवा लगायत वडा १७–३२ मा स्वास्थ्य चौकी, विद्यालय सुधार र कालोपत्रे जोड्ने सडकमा ऐतिहासिक बजेट विनियोजन गरियो।",
          sourceLabel: "सार्वजनिक खरिद तथा वडागत बजेट सारांश (२०७५–२०७९)",
          sourceRef: "#ward-explorer",
        },
        {
          id: "covid-spending",
          rumor: "“कोभिड–१९ लकडाउनको राहत खर्चको पारदर्शी अभिलेख राखिएन।”",
          factSummary: "खाद्यान्न राहत, पीसीआर ल्याब र नारायणी अस्पताल अक्सिजन सहयोगको खुला लेजर राखिएको थियो।",
          factDetail:
            "महामारीमा वीरगञ्ज देशकै सबैभन्दा संवेदनशील नाका थियो। हाम्रो नेतृत्वमा महानगरकै पीसीआर ल्याब स्थापना गरियो र सर्वदलीय वडा समितिमार्फत खाद्यान्न वितरण गरियो। प्रत्येक दाता र महानगर खर्च कोभिड–१९ श्वेतपत्रमा अभिलेख गरिएको छ।",
          sourceLabel: "वीरगञ्ज कोभिड–१९ राहत तथा खर्च अभिलेख (२०७७–२०७८)",
          sourceRef: "#report-card",
        },
        {
          id: "accessibility",
          rumor: "“साधारण नागरिकका लागि उहाँ भेट्न गाह्रो हुनुहुन्छ।”",
          factSummary: "२०७९ को यही जनगुनासो सुनेर नै म वडा-स्तरको प्रत्यक्ष पहुँच पुनर्निर्माण गर्दैछु।",
          factDetail:
            "म यो आलोचना इमानदारीपूर्वक स्वीकार गर्छु: ठूला पूर्वाधार र महामारी समन्वयका क्रममा मेरो समय नगर कार्यपालिकाभित्रै बढी केन्द्रित भयो। अब ३२ वडाको साप्ताहिक जनसुनवाइ र यो प्रत्यक्ष गुनासो पोर्टलमार्फत बिना बिचौलिया हरेक नागरिकले ट्र्याक गर्न मिल्ने टिकट पाउनुहुनेछ।",
          sourceLabel: "२०८४ नागरिक पहुँच र ४८-घण्टा सेवा बडापत्र",
          sourceRef: "#grievance-form",
        },
      ],
    },
    voices: {
      eyebrow: "वीरगञ्जको आवाज",
      title: "आम नागरिकका वास्तविक अपेक्षा",
      subtitle:
        "कथा पढ्न वा सुन्न कार्डमा ट्याप गर्नुहोस्। 4G मोबाइल डाटा बचत गर्न हल्का तस्बिर मात्र पहिले लोड हुन्छ।",
      watchLabel: "कथा हेर्नुहोस्",
      wardLabel: "वडा",
      closeModal: "बन्द गर्नुहोस्",
      lightweightNote: "छिटो 4G लोडिङ • ट्याप गरेपछि मात्र खुल्ने",
      items: [
        {
          id: "shopkeeper",
          name: "रमेश प्रसाद गुप्ता",
          role: "हार्डवेयर व्यवसायी",
          ward: 10,
          area: "आदर्शनगर",
          quote:
            "पक्की नाला बन्नुअघि दुई घण्टा पानी पर्दा पसल डुब्थ्यो। अहिले व्यापार चल्छ—बस असारअघि नियमित नाला सफाइ चाहिन्छ।",
          duration: "०:४८",
          image: "/images/voice-shopkeeper.webp",
          transcriptTitle: "रमेश गुप्ता — वडा १० का व्यवसायी",
          transcriptBody:
            "\"२०७३ सम्म साउनको पानीमा हाम्रो गोदाम डुब्थ्यो। २०७८ मा ढकिएको नाला र कालोपत्रे सकिएपछि पानी जम्न छाड्यो। अबको कार्यकालमा जेठमै नाला सफाइ र बेलुकीको नियमित फोहोर उठान पक्का होस् भन्ने हाम्रो अपेक्षा छ।\"",
        },
        {
          id: "student",
          name: "अञ्जली कुमारी यादव",
          role: "बीबीएस छात्रा",
          ward: 13,
          area: "श्रीपुर",
          quote:
            "अनलाइन सिफारिसले हाम्रो परिवारको दुई दिनको लाइन बचायो। अब वीरगञ्जमा आधुनिक सार्वजनिक पुस्तकालय र आईटी तालिम केन्द्र चाहिन्छ।",
          duration: "०:५५",
          image: "/images/voice-student.webp",
          transcriptTitle: "अञ्जली यादव — वडा १३ की विद्यार्थी",
          transcriptBody:
            "\"मेरो छात्रवृत्ति सिफारिस बिचौलिया नखोजी डिजिटल रूपमै बन्यो। तर अझै वीरगञ्जका स्नातक युवा काठमाडौं जान बाध्य छन्। विजयजीले वास्तविक सीप र आईटी केन्द्र खोल्नुभयो भने युवाहरू यहीं रोकिनेछन्।\"",
        },
        {
          id: "driver",
          name: "सञ्जय सहनी",
          role: "ई–रिक्सा चालक",
          ward: 16,
          area: "नगवा",
          quote:
            "राम्रो मुख्य सडकले दैनिक कमाइ बढायो र ब्याट्री–पट्टा बचायो। अब भित्री गल्लीका खाल्डा पुरेर चार्जिङ स्ट्यान्ड बनाइदिनुहोस्।",
          duration: "०:४२",
          image: "/images/voice-driver.webp",
          transcriptTitle: "सञ्जय सहनी — वडा १६ का ई–रिक्सा चालक",
          transcriptBody:
            "\"२०७४–२०७९ मा मुख्य सडक राम्रो बनेपछि गाडी बिग्रन कम भयो र यात्रु बढे। तर नगवाका भित्री गल्लीमा अझै मर्मत बाँकी छ र व्यवस्थित चार्जिङ स्ट्यान्ड छैन। यही मेरो सिधा अनुरोध हो।\"",
        },
        {
          id: "elder",
          name: "हाजी अब्दुल करिम",
          role: "सेवानिवृत्त शिक्षक",
          ward: 2,
          area: "छपकैया",
          quote:
            "लकडाउनमा अक्सिजन र पीसीआर ल्याबको मद्दत हामी सम्झन्छौं। अब लामखुट्टे नियन्त्रण गर्नुहोस् र हरेक महिना वडामा आउनुहोस्।",
          duration: "१:०४",
          image: "/images/voice-elder.webp",
          transcriptTitle: "हाजी अब्दुल करिम — वडा २ का ज्येष्ठ नागरिक",
          transcriptBody:
            "\"कोभिड लकडाउनमा छपकैयाका परिवार डराएका बेला महानगरको परीक्षण र राहतले ठूलो भर दियो। त्यो कामको सम्मान छ। तर पछि लामखुट्टे फगिङ र सिर्सिया नाला सफाइ सुस्त भयो। विनयशील भएर फर्कनुहोस् र वडा–वडामा नियमित आउनुहोस्।\"",
        },
      ],
    },
    grievance: {
      eyebrow: "प्रत्यक्ष नागरिक हेल्पलाइन",
      title: "३० सेकेन्डमा वडाको समस्या पठाउनुहोस्",
      subtitle:
        "बिग्रिएको सडक बत्ती, जाम नाला वा नउठेको फोहोर? लगइन नगरी सिधै वडा नम्बरसहित जानकारी पठाउनुहोस्।",
      phoneLabel: "मोबाइल नम्बर",
      phonePlaceholder: "९८XXXXXXXX वा ९७XXXXXXXX",
      phoneValidBadge: "मान्य नेपाली नम्बर",
      wardLabel: "वडा नम्बर (१–३२)",
      wardPlaceholder: "आफ्नो वडा छान्नुहोस्",
      preselectedHint: "वडा योजनाबाट स्वतः छानिएको",
      messageLabel: "समस्याको विवरण",
      messagePlaceholder: "ठाउँ र समस्या संक्षेपमा लेख्नुहोस् (जस्तै: श्रीपुर चोक नजिक नाला जाम भएको)...",
      photoLabel: "वैकल्पिक फोटो",
      photoHint: "फोटो राख्न ट्याप गर्नुहोस् (अधिकतम ५ एमबी)",
      photoSelected: "संलग्न फोटो:",
      photoReadyBadge: "५ एमबी सीमाभित्र",
      photoRemove: "हटाउनुहोस्",
      submitBtn: "वडा रिपोर्ट पठाउनुहोस्",
      submitting: "पठाउँदैछ...",
      privacyNote: "तपाईंको मोबाइल नम्बर केवल वडा समस्याको अद्यावधिक जानकारी दिन प्रयोग गरिनेछ।",
      errors: {
        phoneRequired: "कृपया १० अंकको नेपाली मोबाइल नम्बर लेख्नुहोस्।",
        phoneInvalid: "९८ वा ९७ बाट सुरु हुने १० अंकको नम्बर लेख्नुहोस् (जस्तै: ९८XXXXXXXX)।",
        wardRequired: "कृपया आफ्नो वडा नम्बर (१–३२) छान्नुहोस्।",
        messageRequired: "कृपया समस्याको कम्तीमा १० अक्षरको संक्षिप्त विवरण लेख्नुहोस्।",
        fileTooLarge: "फोटो ५ एमबीभन्दा ठूलो छ। कृपया सानो साइजको फोटो छान्नुहोस्।",
      },
      success: {
        title: "गुनासो दर्ता भयो — धन्यवाद",
        subtitle: "तपाईंको वडा समस्या हाम्रो नागरिक समाधान डेस्कमा सुरक्षित रूपमा दर्ता भएको छ।",
        ticketLabel: "ट्र्याकिङ आईडी:",
        wardText: "जिम्मेवार वडा डेस्क:",
        resetBtn: "अर्को समस्या पठाउनुहोस्",
      },
    },
    footer: {
      tagline: "वीरगञ्जका सबै ३२ वडाका लागि जवाफदेही, पारदर्शी र नतिजामुखी नगर नेतृत्व।",
      officeTitle: "नागरिक संवाद केन्द्र",
      officeAddress: "आदर्शनगर, वडा १०, वीरगञ्ज महानगरपालिका, पर्सा",
      hours: "आइतबार–शुक्रबार, बिहान ८:०० – बेलुका ६:०० बजे",
      linksTitle: "छिटो मेनु",
      transparencyTitle: "सार्वजनिक प्रतिबद्धता",
      transparencyItems: [
        "मासिक ३२-वडा खुला लेखापरीक्षण",
        "शून्य-कमिसन नागरिक बडापत्र",
        "वार्षिक सम्पत्ति तथा खरिद विवरण",
      ],
      copyright: "© २०२७ विजय कुमार सरावगी अभियान, वीरगञ्ज। छिटो र कम डाटामा चल्ने गरी निर्मित।",
    },
    floatingConnect: {
      toggleLabel: "सिधा सम्पर्क",
      title: "विजयको टिमलाई म्यासेज गर्नुहोस्",
      subtitle: "आफ्नो वडाको फोटो वा भ्वाइस नोट सिधै पठाउनुहोस्:",
      whatsapp: "ह्वाट्सएप डेस्क",
      viber: "भाइबर डेस्क",
      close: "सम्पर्क प्यानल बन्द गर्नुहोस्",
    },
  },

  bho: {
    meta: {
      title: "विजय सरावगी | वीरगंज के पूर्व मेयर",
      description:
        "वीरगंज महानगरपालिका के पूर्व मेयर (२०१७–२०२२)। पाँच बरिस के कामकाज के प्रमाणित हिसाब, ३२ वार्ड के योजना, अफवाह बनाम सच्चाई देखीं आ आपन वार्ड के समस्या सीधे भेजीं।",
    },
    nav: {
      brand: "विजय",
      brandSub: "सरावगी",
      home: "होम",
      record: "२०१७–२०२२ काम",
      wardPlan: "३२ वार्ड योजना",
      mythFact: "अफवाह बनाम सच",
      voices: "जनता के बात",
      reportIssue: "वार्ड समस्या भेजीं",
      menuOpen: "मेनु खोलीं",
      menuClose: "मेनु बंद करीं",
    },
    hero: {
      eyebrow: "",
      headlineTop: "विजय",
      headlineAccent: "सरावगी",
      subheadline: "अधूरा काम पूरा करत बानी। अउरी ध्यान से सुनत बानी। संगे शहर बनावत बानी।",
      subline:
        "२०१७–२०२२ के कार्यकाल में हमनी के वीरगंज के मुख्य सड़क, ढंकल नाला आ कोरोना संकट के काम कइनी जा—आ २०२२ सिखवलस कि वार्ड स्तर के संवाद आ ठेका के रफ्तार में कहाँ सुधार चाहीं। अब हम मजबूत सिस्टम आ अधूरा काम पूरा करे खातिर वापस आइल बानी।",
      primaryCta: "३२ वार्ड के योजना देखीं",
      secondaryCta: "२०१७–२०२२ रिपोर्ट कार्ड",
      ticks: ["३२ वार्ड शामिल", "जीरो कमीशन", "सीधा जनता के बात"],
      captionName: "विजय कुमार सरावगी",
      captionRole: "पूर्व मेयर (२०१७–२०२२) आ मेयर उम्मीदवार",
      portraitCaption: "विजय कुमार सरावगी — पूर्व मेयर (२०१७–२०२२) आ मेयर उम्मीदवार, वीरगंज",
    },
    statsStrip: [
      { id: "tenure", value: "२०१७–२०२२", label: "वीरगंज के मेयर" },
      { id: "wards", value: "३२ वार्ड", label: "इंटरैक्टिव कार्ययोजना" },
      { id: "roads", value: "१२०+ कि.मी.", label: "सड़क आ नाला बनल" },
      { id: "desk", value: "२४/७ डेस्क", label: "नागरिक शिकायत हेल्पलाइन" },
      { id: "commission", value: "रु. ०", label: "कमीशन आ पारदर्शिता" },
    ],
    reportCard: {
      eyebrow: "वादा ना, पक्का सबूत",
      title: "२०१७–२०२२ के रिपोर्ट कार्ड",
      subtitle:
        "नीचे दिहल हर आंकड़ा वीरगंज महानगरपालिका के सरकारी खाता आ पूरा भइल काम के ऑडिट रिपोर्ट से मिलावल जा सकेला।",
      verifiedLabel: "प्रमाणित रिकॉर्ड",
      metrics: [
        {
          id: "roads",
          value: "१४२ कि.मी.",
          label: "सड़क आ बरसाती नाला",
          detail:
            "वीरगंज के शहरी आ भीतर के वार्ड में पिच सड़क, ढलाई आ RUDP के तहत ढंकल बरसाती नाला के निर्माण।",
          verifiedTag: "महानगर इंजीनियरिंग",
        },
        {
          id: "covid",
          value: "२४/७ लैब",
          label: "कोरोना संकट में बचाव",
          detail:
            "नारायणी अस्पताल के साथे मिल के महानगर के आपन पीसीआर लैब, ऑक्सीजन बैंक आ आइसोलेसन वार्ड शुरू भइल।",
          verifiedTag: "स्वास्थ्य विभाग लॉग",
        },
        {
          id: "digital",
          value: "३२ वार्ड",
          label: "डिजिटल वार्ड आ टैक्स सेवा",
          detail:
            "ऑनलाइन सिफारिश, डिजिटल घर-जमीन टैक्स बिल आ फाइल ट्रैकिंग से लाइन में लागे के झंझट कम भइल।",
          verifiedTag: "डिजिटल पोर्टल",
        },
        {
          id: "waste",
          value: "६८ टन/दिन",
          label: "सफाई आ नाला उड़ाही",
          detail:
            "सड़क झाड़े वाला मशीन, घर-घर कचरा उठावे के गाड़ी आ सिर्सिया कॉरिडोर सफाई अभियान।",
          verifiedTag: "सफाई शाखा",
        },
      ],
      sliderTitle: "पहिले आ अब: मुख्य सड़क-नाला बदलाव",
      sliderSubtitle:
        "२०१७ से पहिले के बरसात में पानी जमाव आ बनल पक्का सड़क-नाला के तुलना करे खातिर स्लाइडर घसकाईं।",
      beforeLabel: "पहिले (२०१७)",
      afterLabel: "अब (२०२२)",
      sliderHint: "तुलना खातिर दाहिने–बाएँ घसकाईं",
      locationTag: "नमूना सड़क — आदर्शनगर / रानीघाट क्षेत्र",
    },
    reflection: {
      eyebrow: "ईमानदार आत्ममंथन",
      title: "२०२२ से हम का सिखनी",
      subtitle:
        "असली नेता उहे ह जे जनता के दोष ना देके आपन कमी कबूल करे। पहिला कार्यकाल आ अब के बदलाव पर हमार साफ चिट्ठी।",
      salutation: "वीरगंज के आदरणीय भाई-बहिन आ बुजुर्ग लोगन,",
      paragraphs: [
        "२०२२ में जब वीरगंज दोसर फैसला कइलस, त हम पीछे हट के रउआ सभन के बात सुननी—छपकैया के चाय दुकान से लेके माईस्थान के बाजार आ प्रसौनी के दुआरी तक। रउआ लोग हमनी के शुरू कइल काम के नकारनी ना; बस ई बतवनी कि हम फाइल में बेसी रहनी आ रउआ गली में कम खड़ा भइनी।",
        "हम रउआ बात दिल से समझ गइनी। अगर वार्ड के लोग अबहियों जाम नाला भा धीमा ठेकेदार से परेशान बा, त खाली नीयत से काम ना चली। हमार वापसी केहू से बदला लेवे खातिर ना, बलुक अधूरा नाला नेटवर्क पूरा करे, वार्ड के मरम्मत तेज करे आ हर काम के जनता के नजर के सामने राखे खातिर बा।",
      ],
      whatWorkedTitle: "का सही भइल",
      whatWorked: [
        "बड़ योजना के तहत RUDP सड़क आ मुख्य भूमिगत नाला के काम आगे बढ़ल।",
        "कोरोना महामारी में आपन पीसीआर लैब आ ऑक्सीजन से वीरगंज के जान बचावल गइल।",
        "वार्ड सिफारिश आ टैक्स में डिजिटल रिकॉर्ड के नींव राखल गइल।",
      ],
      whatSlowedTitle: "का काम धीमा कइलस",
      whatSlowed: [
        "छोट वार्ड नाला में देरी करे वाला ठेकेदारन पर समय पर कड़ा जुर्माना ना लागल।",
        "महानगर दफ्तर आ बाहरी देहाती वार्ड (१७–३२) के लोगन बीच सीधा संवाद कम पड़ल।",
        "मच्छर के धुआँ (फॉगिंग) आ बरसात से पहिले नाला सफाई में फुर्ती के कमी रहल।",
      ],
      whatChangesTitle: "एह बेर का बदली",
      whatChanges: [
        "हर ३० दिन पर सार्वजनिक वार्ड रिपोर्ट कार्ड आ देरी पर ठेकेदार से जुर्माना।",
        "सब ३२ वार्ड में बारी-बारी से हफ्ता में एक दिन खुला 'वार्ड जनसुनवाई'।",
        "नाला जाम, स्ट्रीट लाइट आ कचरा के शिकायत ४८ घंटा में ठीक करे के गारंटी।",
      ],
      signatureName: "विजय कुमार सरावगी",
      signatureTitle: "पूर्व मेयर (२०१७–२०२२) • मेयर पद के उम्मीदवार, वीरगंज",
      timelineBadge: "वीरगंज • २०२२ → २०२७",
      videoCardBadge: "३ मिनट के सीधा बात",
      videoCardTitle: "हम फेर से काहे खड़ा बानी — घंटाघर से साफ संवाद",
      videoCardDuration: "०२:५४ • सबटाइटल सहित",
      videoPlayLabel: "संदेश पढ़ीं / देखीं",
      videoTranscriptClose: "संदेश बंद करीं",
      videoTranscript:
        "\"२०१७ में हमनी के कम स्टाफ आ टूटल नाला के साथे नया महानगर संभलनी जा। बड़ सड़क बनवनी आ महामारी से लड़नी जा। २०२२ में जनता ठीक याद दिलवलस कि बड़ प्रोजेक्ट के आड़ में गली के गंदा नाला भा देरी भइल फाइल के माफी नइखे। एह बेर हर रुपिया, हर ठेका के तारीख आ हर वार्ड शिकायत रउआ फोन पर लउकी।\"",
    },
    wardExplorer: {
      eyebrow: "वार्ड-वार्ड के हिसाब",
      title: "वीरगंज ३२-वार्ड इंटरैक्टिव योजना",
      subtitle:
        "आपन वार्ड चुनीं आ देखीं कि २०१७–२०२२ में का काम भइल, अबहियों ३ गो मुख्य समस्या का बा आ आवे वाला ५ बरिस में हमनी के पक्का वादा का बा।",
      selectLabel: "वार्ड चुनीं (१–३२)",
      searchLabel: "वार्ड नंबर भा इलाका से खोजीं",
      searchPlaceholder: "वार्ड नंबर भा मोहल्ला लिखीं (जइसे: १०, घंटाघर, पावरहाउस)...",
      clearSearch: "खोज हटाईं",
      noMatchTitle: "रउआ खोज से मिलत कवनो वार्ड ना मिलल।",
      resetSearch: "सब ३२ वार्ड देखाईं",
      matchingLabel: "लउकत बा",
      wardPrefix: "वार्ड",
      quickGridLabel: "झटपट वार्ड चुनीं",
      pastWorkHeading: "भइल मुख्य काम (२०१७–२०२२)",
      pendingHeading: "बाकी ३ गो बड़ समस्या",
      commitmentHeading: "५ बरिस के पक्का संकल्प",
      reportThisWardBtn: "एह वार्ड के समस्या भेजीं — वार्ड",
      budgetFocusLabel: "मुख्य फोकस",
      timelineLabel: "पहिला १८० दिन के काम",
    },
    governance: {
      eyebrow: "प्रबंधन के अनुभव आ जनसेवा",
      title: "सुशासन खातिर व्यापारी के अनुशासन",
      subtitle:
        "लोग पूछेला कि व्यापारी राजनीति में काहे आवेला। हमार जवाब साफ बा: प्राइवेट सेक्टर के समय आ हिसाब के अनुशासन सरकारी काम में लागे—बिना एक रुपिया दलाली के।",
      pillars: [
        {
          id: "budget",
          title: "सार्वजनिक बजट पारदर्शिता डैशबोर्ड",
          subtitle: "हर रुपिया के हिसाब ऑनलाइन",
          description:
            "हर टेंडर, बिल के भुगतान आ वार्ड के बजट नेपाली आ अंग्रेजी में ऑनलाइन दिहल जाई, ठेकेदार के काम के नंबर के साथे।",
          metricLabel: "लक्ष्य नियम",
          metricValue: "१००% खुला खाता",
        },
        {
          id: "digital",
          title: "जीरो-कमीशन डिजिटल सेवा",
          subtitle: "वार्ड दफ्तर में दलाली बंद",
          description:
            "नक्सा पास, दुकान रजिस्ट्रेशन आ सिफारिश पर डिजिटल समयसीमा लागी—७२ घंटा से बेसी फाइल अटकल त सीधे मेयर डेस्क पर अलर्ट आई।",
          metricLabel: "सेवा समय",
          metricValue: "७२ घंटा के सीमा",
        },
        {
          id: "trade",
          title: "वीरगंज व्यापार आ युवा रोजगार",
          subtitle: "नेपाल के आर्थिक द्वार के मजबूती",
          description:
            "ड्राई पोर्ट आ ICP व्यापार रास्ता के सहूलियत, छोट व्यापारी खातिर एक-खिड़की मदद आ स्थानीय लइकन खातिर काम-धंधा आ आईटी ट्रेनिंग केंद्र।",
          metricLabel: "युवा कौशल लक्ष्य",
          metricValue: "५,०००+ युवा प्रशिक्षण",
        },
      ],
    },
    mythFact: {
      eyebrow: "सच आ सबूत के साथ",
      title: "अफवाह बनाम सच्चाई",
      subtitle:
        "चुनाव के समय सोशल मीडिया पर गलत बात जल्दी फैलेला। २०१७–२०२२ के हमरा कामकाज पर उठल सवालन के शांत आ प्रमाणित जवाब नीचे बा।",
      rumorPrefix: "फैलावल अफवाह",
      factPrefix: "पक्का सच्चाई",
      sourcePrefix: "प्रमाण:",
      items: [
        {
          id: "drainage-funds",
          rumor: "“शहर के मुख्य नाला बार-बार कोड़ल गइल आ बिना काम पूरा भइले पैसा गायब हो गइल।”",
          factSummary: "RUDP आ ADB के भूमिगत नाला योजना स्वतंत्र इंजीनियरिंग जांच के बाद चरणबद्ध सौंपल गइल।",
          factDetail:
            "३८ कि.मी. से बेसी भूमिगत बरसाती नाला आ १४२ कि.मी. सड़क काम एशियाई विकास बैंक (ADB/RUDP) के नियम आ बाहरी क्वालिटी टेस्ट के तहत बनल। बिजली के खंभा आ पानी पाइप हटावे में कुछ देरी भइल, बाकिर ठेकेदार के भुगतान नाप-जोख के हिसाब से ही भइल।",
          sourceLabel: "RUDP पूरा भइल काम आ महालेखा ऑडिट रिकॉर्ड (२०२२)",
          sourceRef: "#report-card",
        },
        {
          id: "business-conflict",
          rumor: "“व्यापारी मेयर खाली बड़ सेठ लोगन के देखेला, गरीब टोला के ना।”",
          factSummary: "परिवार के केहू कंपनी के महानगर के ठेका ना मिलल; बाहरी वार्ड १७–३२ में सबसे बेसी बजट गइल।",
          factDetail:
            "२०१७–२०२२ के बीच निजी कारोबार से जुड़ल कवनो खरीद समिति से हम दूर रहनी आ सालाना संपत्ति विवरण सार्वजनिक कइनी। ओहिजे प्रसौनी, अलौ, रामगढवा जइसन देहाती वार्ड १७–३२ में स्वास्थ्य चौकी, स्कूल आ पिच सड़क खातिर ऐतिहासिक बजट दिहल गइल।",
          sourceLabel: "सार्वजनिक खरीद आ वार्ड बजट हिसाब (२०१८–२०२२)",
          sourceRef: "#ward-explorer",
        },
        {
          id: "covid-spending",
          rumor: "“कोरोना लॉकडाउन में राशन आ राहत खर्च के सही हिसाब ना राखल गइल।”",
          factSummary: "राशन पैकेट, पीसीआर लैब आ नारायणी अस्पताल ऑक्सीजन के पूरा खुला खाता राखल गइल।",
          factDetail:
            "महामारी में वीरगंज देश के सबसे संवेदनशील बॉर्डर शहर रहे। हमनी के महानगर के आपन पीसीआर लैब बनवनी जा आ सब दल के वार्ड समिति से राशन बंटवनी जा। हर दान आ महानगर खर्च कोरोना श्वेतपत्र में दर्ज बा।",
          sourceLabel: "वीरगंज कोरोना राहत आ खर्च खाता (२०२०–२०२१)",
          sourceRef: "#report-card",
        },
        {
          id: "accessibility",
          rumor: "“आम आदमी खातिर उहाँ से भेंट कइल मुश्किल बा।”",
          factSummary: "२०२२ के इहे शिकायत सुन के हम वार्ड-वार्ड से सीधा जुड़ाव फिर से बनावत बानी।",
          factDetail:
            "हम ई कमी ईमानदारी से मानत बानी: बड़का प्रोजेक्ट आ कोरोना के काम में हमार समय नगर दफ्तर के अंदर बेसी बितल। अब ३२ वार्ड के साप्ताहिक जनसुनवाई आ ई सीधा शिकायत फॉर्म से बिना कवनो पैरवी के हर नागरिक के पक्का टिकट नंबर मिली।",
          sourceLabel: "२०२७ नागरिक पहुंच आ ४८-घंटा सेवा नियम",
          sourceRef: "#grievance-form",
        },
      ],
    },
    voices: {
      eyebrow: "वीरगंज के आवाज",
      title: "आम लोगन के सच्चा उम्मीद",
      subtitle:
        "कहानी पढ़े भा सुने खातिर कार्ड पर दबाईं। 4G मोबाइल डाटा बचावे खातिर पहिले खाली हल्का फोटो लोड होला।",
      watchLabel: "बात सुनीं",
      wardLabel: "वार्ड",
      closeModal: "बंद करीं",
      lightweightNote: "कम डाटा में चलेला • दबवला पर ही खुली",
      items: [
        {
          id: "shopkeeper",
          name: "रमेश प्रसाद गुप्ता",
          role: "हार्डवेयर दुकानदार",
          ward: 10,
          area: "आदर्शनगर",
          quote:
            "ढंकल नाला बने से पहिले दु घंटा बरसात में दुकान डूब जात रहे। अब धंधा चालू रहेला—बस जेठ-असार से पहिले नाला साफ होत रहे।",
          duration: "०:४८",
          image: "/images/voice-shopkeeper.webp",
          transcriptTitle: "रमेश गुप्ता — वार्ड १० के दुकानदार",
          transcriptBody:
            "\"२०१६ तक बरसात में हमरा गोदाम में पानी घुस जात रहे। २०२१ में ढंकल नाला आ पिच बनला के बाद पानी लागल बंद हो गइल। अबकी उम्मीद इहे बा कि बरसात से पहिले समय पर नाला उड़ाही आ साँझ के कचरा उठाव नियमित होखे।\"",
        },
        {
          id: "student",
          name: "अंजली कुमारी यादव",
          role: "बीबीएस छात्रा",
          ward: 13,
          area: "श्रीपुर",
          quote:
            "ऑनलाइन सिफारिश से हमरा परिवार के दू दिन के दौड़-धूप बचल। अब वीरगंज में बढ़िया पब्लिक लाइब्रेरी आ आईटी ट्रेनिंग सेंटर चाहीं।",
          duration: "०:५५",
          image: "/images/voice-student.webp",
          transcriptTitle: "अंजली यादव — वार्ड १३ के विद्यार्थी",
          transcriptBody:
            "\"हमार छात्रवृत्ति के सिफारिश बिना दलाल धइले डिजिटल तरीका से बन गइल। बाकिर पढ़-लिख के युवा के अबहियों काठमांडू भागे के पड़ेला। अगर विजय जी शहर में आईटी आ कौशल केंद्र खोल दिहीं, त इहें काम मिली।\"",
        },
        {
          id: "driver",
          name: "संजय सहनी",
          role: "ई-रिक्सा चालक",
          ward: 16,
          area: "नगवा",
          quote:
            "बढ़िया मुख्य सड़क से रोज के कमाई बढ़ल आ गाड़ी कम टूटल। अब भीतर के गली के गड्ढा भर के चार्जिंग स्टैंड बनवा दीं।",
          duration: "०:४२",
          image: "/images/voice-driver.webp",
          transcriptTitle: "संजय सहनी — वार्ड १६ के ई-रिक्सा चालक",
          transcriptBody:
            "\"२०१७–२०२२ में मेन रोड बढ़िया बनला से सवारी बढ़ल आ रिक्सा के पट्टा कम टूटल। बाकिर नगवा के भीतर के गली में अबहियों मरम्मत बाकी बा आ चार्जिंग स्टैंड नइखे। इहे हमार सीधा मांग बा।\"",
        },
        {
          id: "elder",
          name: "हाजी अब्दुल करीम",
          role: "सेवानिवृत्त मास्टर साहेब",
          ward: 2,
          area: "छपकैया",
          quote:
            "लकडाउन में ऑक्सीजन आ जांच के मदद हमनी के याद बा। अब मच्छर पर काबू करीं आ हर महीना वार्ड में दर्शन दीं।",
          duration: "१:०४",
          image: "/images/voice-elder.webp",
          transcriptTitle: "हाजी अब्दुल करीम — वार्ड २ के बुजुर्ग",
          transcriptBody:
            "\"कोरोना में छपकैया के लोग डराइल रहे त महानगर के लैब आ राशन से बड़ा सहारा मिलल। ओह काम के इज्जत बा। बाकिर बाद में फॉगिंग आ सिर्सिया नाला सफाई ढीला पड़ गइल। नम्र बन के आईं आ हर वार्ड में लगातार आईं।\"",
        },
      ],
    },
    grievance: {
      eyebrow: "सीधा नागरिक हेल्पलाइन",
      title: "३० सेकंड में वार्ड के समस्या भेजीं",
      subtitle:
        "खराब स्ट्रीट लाइट, जाम नाला भा ना उठल कचरा? बिना लॉगिन के सीधे आपन वार्ड नंबर डाल के भेजीं।",
      phoneLabel: "मोबाइल नंबर",
      phonePlaceholder: "98XXXXXXXX भा 97XXXXXXXX",
      phoneValidBadge: "सही नेपाली नंबर",
      wardLabel: "वार्ड नंबर (१–३२)",
      wardPlaceholder: "आपन वार्ड चुनीं",
      preselectedHint: "वार्ड योजना से अपने आप चुनल गइल",
      messageLabel: "समस्या के जानकारी",
      messagePlaceholder: "जगह आ दिक्कत संक्षेप में लिखीं (जइसे: श्रीपुर चौक लगे नाला जाम बा)...",
      photoLabel: "फोटो (अगर होखे त)",
      photoHint: "फोटो जोड़े खातिर दबाईं (JPG/PNG/WebP, ५ MB से कम)",
      photoSelected: "जुड़ल फोटो:",
      photoReadyBadge: "५ MB सीमा के भीतर",
      photoRemove: "हटाईं",
      submitBtn: "वार्ड शिकायत भेजीं",
      submitting: "भेजात बा...",
      privacyNote: "रउआ मोबाइल नंबर खाली वार्ड समस्या के जानकारी देवे खातिर इस्तेमाल होई।",
      errors: {
        phoneRequired: "कृपया १० अंक के नेपाली मोबाइल नंबर लिखीं।",
        phoneInvalid: "98 भा 97 से शुरू होखे वाला १० अंक के नंबर लिखीं (जइसे: 98XXXXXXXX)।",
        wardRequired: "कृपया आपन वार्ड नंबर (१–३२) चुनीं।",
        messageRequired: "कृपया समस्या के कम से कम १० अक्षर में जानकारी लिखीं।",
        fileTooLarge: "फोटो ५ MB से बड़ बा। कृपया छोट फोटो चुनीं।",
      },
      success: {
        title: "शिकायत दर्ज हो गइल — धन्यवाद",
        subtitle: "रउआ वार्ड के समस्या हमनी के नागरिक समाधान डेस्क में दर्ज हो गइल बा।",
        ticketLabel: "ट्रैकिंग आईडी (Tracking ID):",
        wardText: "जिम्मेवार वार्ड डेस्क:",
        resetBtn: "एक अउर समस्या भेजीं",
      },
    },
    footer: {
      tagline: "वीरगंज के सब ३२ वार्ड खातिर जवाबदेह, पारदर्शी आ काम करे वाला नेतृत्व।",
      officeTitle: "नागरिक सुनवाई केंद्र",
      officeAddress: "आदर्शनगर, वार्ड १०, वीरगंज महानगरपालिका, पर्सा",
      hours: "रविवार–शुक्रवार, सुबह ८:०० – साँझ ६:०० बजे",
      linksTitle: "मुख्य लिंक",
      transparencyTitle: "पक्का वादा",
      transparencyItems: [
        "मासिक ३२-वार्ड खुला ऑडिट",
        "बिना दलाली नागरिक सेवा नियम",
        "सालाना संपत्ति आ खरीद हिसाब",
      ],
      copyright: "© २०२७ विजय कुमार सरावगी अभियान, वीरगंज। कम डाटा आ तेज मोबाइल लोड खातिर बनावल।",
    },
    floatingConnect: {
      toggleLabel: "सीधा बात",
      title: "विजय के टीम के मैसेज करीं",
      subtitle: "आपन वार्ड के फोटो भा आवाज सीधे भेजीं:",
      whatsapp: "ह्वाट्सएप डेस्क",
      viber: "भाइबर डेस्क",
      close: "संपर्क पट्टी बंद करीं",
    },
  },
};
