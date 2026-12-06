// D-10 Job Seeker Visa Interactive Guide & Points Calculator
// Languages: MN, EN, KO, VI, RU, MY, BN

const LANGS = [
  { code: "mn", label: "🇲🇳 Монгол" },
  { code: "en", label: "🇺🇸 English" },
  { code: "ko", label: "🇰🇷 한국어" },
  { code: "vi", label: "🇻🇳 Tiếng Việt" },
  { code: "ru", label: "🇷🇺 Русский" },
  { code: "my", label: "🇲🇲 မြန်မာ" },
  { code: "bn", label: "🇧🇩 বাংলা" },
];

const UI = {
  mn: {
    badge: "Солонгос улсын хууль дүрэм",
    heroTitle: "D-10 Ажил хайх виз (D-10-1 ~ D-10-T)",
    heroSub: "190 онооны тооцоолуур · Оноо чөлөөлөгдөх 6 төрөл · Бүх төрлийн шалгуур · Бүрдүүлэх бичиг баримт ба практик зөвлөгөө",
    tabs: ["Оноо тооцоолуур", "Чөлөөлөлт ба төрөл", "Бичиг баримт", "Чухал зөвлөгөө"],
    target80Label: "Хууль зүйн яамны 21 орны иргэн (Монгол г.м) B-1, B-2, C-1, C-3, C-4, D-3, E-9, E-10, G-1 визээс шилжих бол (80+ оноо шаардлагатай)",
    secBasic: "1. Үндсэн хэсэг (Дээд 50 оноо · Заавал 20+ оноо)",
    secSelect: "2. Сонгох хэсэг (Дээд 70 оноо)",
    secBonus: "3. Нэмэлт оноо (Дээд 70 оноо · Давхар тооцно)",
    secPenalty: "4. Хасах оноо (Сүүлийн 5 жил · Дээд -60)",
    lblAge: "Нас (Бүтэн нас)",
    lblEdu: "Боловсролын зэрэг",
    lblWorkKr: "Солонгост ажилласан туршлага (сүүлийн 10 жил, мэргэжлээр)",
    lblWorkAb: "Гадаадад ажилласан туршлага (сүүлийн 10 жил, мэргэжлээр)",
    lblStudyKr: "Солонгост суралцсан туршлага (2+ жил, магадлан итгэмжлэгдсэн их сургууль)",
    lblTrainKr: "Солонгост дадлага, хэлний бэлтгэл (1+ жил)",
    lblLang: "Солонгос хэлний чадвар (TOPIK / KIIP)",
    lblPenImm: "Цагаачлалын хууль зөрчсөн торгууль (5 жил доторх нийлбэр)",
    lblPenCrim: "Эрүүгийн торгууль (5 жил доторх нийлбэр)",
    resPass: "ТЭНЦЭХ БОЛОМЖТОЙ",
    resFail: "ОНОО ХҮРЭХГҮЙ БАЙНА",
    resBasicOk: "Үндсэн 20+ оноо хангасан",
    resBasicFail: "Үндсэн 20+ оноо хүрээгүй!",
    resNeed: "Шаардлагатай оноо",
    resTotal: "Таны нийт оноо",
    resBasic: "Үндсэн оноо",
    resMax: "190 онооноос",
    exemptTitle: "D-10-1 Онооноос чөлөөлөгдөх 6 төрөл",
    otherTitle: "Бусад D-10 визний төрлүүд",
    docsTitle: "Бүрдүүлэх бичиг баримт ба хураамж",
    restrictTitle: "Виз олгохыг хязгаарлах нөхцөл",
    tipsTitle: "Мэргэжлийн практик зөвлөгөө (Анхаарах 5 зүйл)",
  },
  en: {
    badge: "DAON Visa & Immigration Korea",
    heroTitle: "D-10 Job Seeker Visa Guide (D-10-1 ~ D-10-T)",
    heroSub: "190-Point Calculator · 6 Exemptions · D-10-2/3/T & Youth Track · Documents & Practical Tips",
    tabs: ["Points Calculator", "Exemptions & Types", "Documents", "Practical Tips"],
    target80Label: "Designated 21 countries (incl. Mongolia, Vietnam, etc.) switching from B-1/B-2/C-1/C-3/C-4/D-3/E-9/E-10/G-1 (80+ pts required)",
    secBasic: "1. Basic Items (Max 50 pts · Min 20 pts required)",
    secSelect: "2. Optional Items (Max 70 pts)",
    secBonus: "3. Bonus Points (Max 70 pts · Cumulative)",
    secPenalty: "4. Penalty Points (Past 5 years · Max -60)",
    lblAge: "Age (Full age)",
    lblEdu: "Highest Education",
    lblWorkKr: "Work Experience in Korea (last 10 yrs, related field)",
    lblWorkAb: "Work Experience Abroad (last 10 yrs, related field)",
    lblStudyKr: "Study in Korea (2+ yrs at accredited university)",
    lblTrainKr: "Training / Language Course in Korea (1+ yr)",
    lblLang: "Korean Proficiency (TOPIK / KIIP)",
    lblPenImm: "Immigration Law Fine (total in past 5 yrs)",
    lblPenCrim: "Criminal Fine (total in past 5 yrs)",
    resPass: "ELIGIBLE SCORE",
    resFail: "BELOW THRESHOLD",
    resBasicOk: "Basic 20+ pts met",
    resBasicFail: "Basic 20+ pts NOT met!",
    resNeed: "Required Score",
    resTotal: "Your Total Score",
    resBasic: "Basic Score",
    resMax: "out of 190",
    exemptTitle: "6 Exemptions from D-10-1 Points System",
    otherTitle: "Other D-10 Visa Tracks",
    docsTitle: "Required Documents & Fees",
    restrictTitle: "Disqualification / Restriction Criteria",
    tipsTitle: "5 Essential Practical Tips",
  },
  ko: {
    badge: "다온행정사 · DAON Visa",
    heroTitle: "D-10 구직비자 자격변경 완전 안내 (D-10-1 ~ D-10-T)",
    heroSub: "190점 점수 계산기 · 점수제 면제 6종 · D-10-2/3/T·청소년 특례 · 제출서류 및 실무 팁",
    tabs: ["점수 계산기", "면제·전체 유형", "제출서류·제한", "실무 핵심 팁"],
    target80Label: "법무부 고시 21개국(몽골·베트남 등) 국민이 B-1·B-2·C-1·C-3·C-4·D-3·E-9·E-10·G-1에서 변경 시 체크 (총점 80점 이상 필요)",
    secBasic: "1. 기본항목 (최대 50점 · 20점 이상 필수)",
    secSelect: "2. 선택항목 (최대 70점)",
    secBonus: "3. 가점항목 (최대 70점 · 중복 산정)",
    secPenalty: "4. 감점항목 (최근 5년 내 합산 · 최대 -60점)",
    lblAge: "연령 (만 나이 기준)",
    lblEdu: "최종학력 (학위증 기준, 해외 전문학사 제외)",
    lblWorkKr: "국내 취업경력 (최근 10년 이내 전공 유사분야)",
    lblWorkAb: "국외 취업경력 (최근 10년 이내 전공 유사분야)",
    lblStudyKr: "국내 유학 경력 (2년 이상 정규대학 졸업)",
    lblTrainKr: "국내 연수·어학연수 경력 (1년 이상)",
    lblLang: "한국어 능력 (TOPIK / 사회통합프로그램 KIIP)",
    lblPenImm: "출입국관리법 위반 범칙금 (최근 5년 합산, 과태료 미포함)",
    lblPenCrim: "형사처벌 벌금형 전력 (최근 5년 합산)",
    resPass: "점수 요건 충족",
    resFail: "점수 요건 미달",
    resBasicOk: "기본항목 20점 이상 충족",
    resBasicFail: "기본항목 20점 미만 (미달!)",
    resNeed: "합격 기준",
    resTotal: "예상 총점",
    resBasic: "기본항목",
    resMax: "190점 만점",
    exemptTitle: "D-10-1 점수제 면제 대상 (6종)",
    otherTitle: "기타 D-10 세부 유형 (창업·인턴·청소년·최우수인재)",
    docsTitle: "자격변경 공통·추가 제출서류 및 수수료",
    restrictTitle: "자격변경 제한 대상 기준 (결격사유)",
    tipsTitle: "행정사 실무 핵심 주의사항 5가지",
  },
  vi: {
    badge: "DAON Visa & Immigration Korea",
    heroTitle: "Hướng dẫn Visa tìm việc D-10 (D-10-1 ~ D-10-T)",
    heroSub: "Máy tính 190 điểm · 6 diện miễn điểm · D-10-2/3/T & Thanh thiếu niên · Hồ sơ & Lưu ý",
    tabs: ["Tính điểm", "Miễn điểm & Loại", "Hồ sơ & Hạn chế", "Lưu ý thực tế"],
    target80Label: "Công dân 21 nước (gồm Việt Nam, Mông Cổ...) chuyển từ B-1/B-2/C-1/C-3/C-4/D-3/E-9/E-10/G-1 (cần 80+ điểm)",
    secBasic: "1. Mục cơ bản (Tối đa 50 điểm · Bắt buộc ≥ 20 điểm)",
    secSelect: "2. Mục tự chọn (Tối đa 70 điểm)",
    secBonus: "3. Điểm cộng (Tối đa 70 điểm · Cộng dồn)",
    secPenalty: "4. Điểm trừ (Trong 5 năm gần nhất · Tối đa -60)",
    lblAge: "Độ tuổi (tuổi quốc tế)",
    lblEdu: "Bằng cấp cao nhất",
    lblWorkKr: "Kinh nghiệm tại Hàn Quốc (10 năm gần đây)",
    lblWorkAb: "Kinh nghiệm ở nước ngoài (10 năm gần đây)",
    lblStudyKr: "Du học tại Hàn Quốc (2+ năm đại học chính quy)",
    lblTrainKr: "Đào tạo / Học tiếng tại Hàn Quốc (1+ năm)",
    lblLang: "Năng lực tiếng Hàn (TOPIK / KIIP)",
    lblPenImm: "Phạt vi phạm Luật Xuất nhập cảnh (5 năm)",
    lblPenCrim: "Án phạt tiền hình sự (5 năm)",
    resPass: "ĐẠT ĐIỀU KIỆN ĐIỂM",
    resFail: "CHƯA ĐỦ ĐIỂM",
    resBasicOk: "Đạt tối thiểu 20 điểm cơ bản",
    resBasicFail: "Chưa đạt 20 điểm cơ bản!",
    resNeed: "Điểm yêu cầu",
    resTotal: "Tổng điểm",
    resBasic: "Điểm cơ bản",
    resMax: "trên 190",
    exemptTitle: "6 đối tượng miễn tính điểm D-10-1",
    otherTitle: "Các loại visa D-10 khác",
    docsTitle: "Hồ sơ cần nộp & Lệ phí",
    restrictTitle: "Trường hợp bị hạn chế chuyển đổi",
    tipsTitle: "5 lưu ý thực tế quan trọng",
  },
  ru: {
    badge: "DAON Visa & Immigration Korea",
    heroTitle: "Виза для поиска работы D-10 (D-10-1 ~ D-10-T)",
    heroSub: "Калькулятор 190 баллов · 6 категорий освобождения · D-10-2/3/T · Документы и советы",
    tabs: ["Калькулятор", "Освобождение и типы", "Документы", "Советы"],
    target80Label: "Граждане 21 страны (вкл. Монголию и др.) при смене с B-1/B-2/C-1/C-3/C-4/D-3/E-9/E-10/G-1 (нужно 80+ баллов)",
    secBasic: "1. Базовые пункты (Макс. 50 · Минимум 20 баллов)",
    secSelect: "2. Дополнительные пункты (Макс. 70)",
    secBonus: "3. Бонусные баллы (Макс. 70 · Суммируются)",
    secPenalty: "4. Штрафные баллы (За 5 лет · Макс. -60)",
    lblAge: "Возраст (полных лет)",
    lblEdu: "Образование",
    lblWorkKr: "Опыт работы в Корее (за 10 лет)",
    lblWorkAb: "Опыт работы за рубежом (за 10 лет)",
    lblStudyKr: "Обучение в вузе Кореи (2+ года)",
    lblTrainKr: "Стажировка / Языковые курсы в Корее (1+ год)",
    lblLang: "Уровень корейского (TOPIK / KIIP)",
    lblPenImm: "Штрафы за нарушение иммигр. закона (5 лет)",
    lblPenCrim: "Уголовные штрафы (5 лет)",
    resPass: "ПРОХОДНОЙ БАЛЛ",
    resFail: "НЕДОСТАТОЧНО БАЛЛОВ",
    resBasicOk: "Базовый минимум 20+ выполнен",
    resBasicFail: "Менее 20 базовых баллов!",
    resNeed: "Порог",
    resTotal: "Итого баллов",
    resBasic: "Базовые",
    resMax: "из 190",
    exemptTitle: "6 категорий освобождения от баллов D-10-1",
    otherTitle: "Другие типы визы D-10",
    docsTitle: "Необходимые документы и сборы",
    restrictTitle: "Ограничения и основания для отказа",
    tipsTitle: "5 важных практических советов",
  },
  my: {
    badge: "DAON Visa & Immigration Korea",
    heroTitle: "D-10 အလုပ်ရှာဗီဇာ လမ်းညွှန် (D-10-1 ~ D-10-T)",
    heroSub: "အမှတ် ၁၉၀ တွက်စက် · ကင်းလွတ်ခွင့် ၆ မျိုး · D-10-2/3/T · စာရွက်စာတမ်းနှင့် အကြံပြုချက်",
    tabs: ["အမှတ်တွက်စက်", "ကင်းလွတ်ခွင့်", "စာရွက်စာတမ်း", "သတိပြုရန်"],
    target80Label: "သတ်မှတ်နိုင်ငံ ၂၁ နိုင်ငံ (မြန်မာ၊ မွန်ဂိုလီးယား စသည်) B-1/C-3/E-9/G-1 မှ ပြောင်းလျှင် (၈၀+ မှတ် လိုအပ်)",
    secBasic: "၁။ အခြေခံအမှတ် (အများဆုံး ၅၀ · အနည်းဆုံး ၂၀ လိုအပ်)",
    secSelect: "၂။ ရွေးချယ်အမှတ် (အများဆုံး ၇၀)",
    secBonus: "၃။ အပိုဆောင်းအမှတ် (အများဆုံး ၇၀)",
    secPenalty: "၄။ လျှော့မှတ် (၅ နှစ်အတွင်း · အများဆုံး -၆၀)",
    lblAge: "အသက်",
    lblEdu: "ပညာအရည်အချင်း",
    lblWorkKr: "ကိုရီးယားအလုပ်အတွေ့အကြုံ (၁၀ နှစ်အတွင်း)",
    lblWorkAb: "ပြည်ပအလုပ်အတွေ့အကြုံ (၁၀ နှစ်အတွင်း)",
    lblStudyKr: "ကိုရီးယားတက္ကသိုလ်တက်ရောက်မှု (၂+ နှစ်)",
    lblTrainKr: "ကိုရီးယားသင်တန်း/ဘာသာစကား (၁+ နှစ်)",
    lblLang: "ကိုရီးယားဘာသာ (TOPIK / KIIP)",
    lblPenImm: "လဝက ဒဏ်ငွေ (၅ နှစ်အတွင်း)",
    lblPenCrim: "ရာဇဝတ်မှု ဒဏ်ငွေ (၅ နှစ်အတွင်း)",
    resPass: "အမှတ်ပြည့်မီသည်",
    resFail: "အမှတ်မပြည့်သေးပါ",
    resBasicOk: "အခြေခံ ၂၀+ မှတ် ပြည့်မီ",
    resBasicFail: "အခြေခံ ၂၀ မှတ် မပြည့်ပါ!",
    resNeed: "လိုအပ်ချက်",
    resTotal: "စုစုပေါင်းအမှတ်",
    resBasic: "အခြေခံ",
    resMax: "၁၉၀ မှ",
    exemptTitle: "D-10-1 အမှတ်စနစ် ကင်းလွတ်ခွင့် ၆ မျိုး",
    otherTitle: "အခြား D-10 ဗီဇာ အမျိုးအစားများ",
    docsTitle: "တင်ပြရမည့် စာရွက်စာတမ်းနှင့် အခကြေးငွေ",
    restrictTitle: "ဗီဇာပြောင်းလဲခွင့် ကန့်သတ်ချက်များ",
    tipsTitle: "အရေးကြီး လက်တွေ့သတိပြုရန် ၅ ချက်",
  },
  bn: {
    badge: "DAON Visa & Immigration Korea",
    heroTitle: "D-10 জব সিকার ভিসা গাইড (D-10-1 ~ D-10-T)",
    heroSub: "১৯০ পয়েন্ট ক্যালকুলেটর · ৬টি অব্যাহতি · D-10-2/3/T · কাগজপত্র ও পরামর্শ",
    tabs: ["পয়েন্ট ক্যালকুলেটর", "অব্যাহতি ও ধরন", "কাগজপত্র", "জরুরি টিপস"],
    target80Label: "নির্ধারিত ২১টি দেশ (বাংলাদেশ, মঙ্গোলিয়া ইত্যাদি) B-1/C-3/E-9/G-1 থেকে পরিবর্তন করলে (৮০+ পয়েন্ট প্রয়োজন)",
    secBasic: "১. মৌলিক পয়েন্ট (সর্বোচ্চ ৫০ · কমপক্ষে ২০ প্রয়োজন)",
    secSelect: "২. ঐচ্ছিক পয়েন্ট (সর্বোচ্চ ৭০)",
    secBonus: "৩. বোনাস পয়েন্ট (সর্বোচ্চ ৭০)",
    secPenalty: "৪. কর্তন পয়েন্ট (গত ৫ বছর · সর্বোচ্চ -৬০)",
    lblAge: "বয়স",
    lblEdu: "সর্বোচ্চ শিক্ষাগত যোগ্যতা",
    lblWorkKr: "কোরিয়ায় কাজের অভিজ্ঞতা (গত ১০ বছর)",
    lblWorkAb: "বিদেশে কাজের অভিজ্ঞতা (গত ১০ বছর)",
    lblStudyKr: "কোরিয়ায় পড়াশোনা (২+ বছর)",
    lblTrainKr: "কোরিয়ায় প্রশিক্ষণ / ভাষা কোর্স (১+ বছর)",
    lblLang: "কোরিয়ান ভাষা দক্ষতা (TOPIK / KIIP)",
    lblPenImm: "ইমিগ্রেশন আইন জরিমানা (৫ বছর)",
    lblPenCrim: "ফৌজদারি জরিমানা (৫ বছর)",
    resPass: "যোগ্য পয়েন্ট অর্জিত",
    resFail: "পয়েন্ট অপর্যাপ্ত",
    resBasicOk: "মৌলিক ২০+ পয়েন্ট পূর্ণ",
    resBasicFail: "মৌলিক ২০ পয়েন্ট পূর্ণ হয়নি!",
    resNeed: "প্রয়োজনীয় পয়েন্ট",
    resTotal: "মোট পয়েন্ট",
    resBasic: "মৌলিক",
    resMax: "১৯০ এর মধ্যে",
    exemptTitle: "D-10-1 পয়েন্ট সিস্টেম থেকে ৬টি অব্যাহতি",
    otherTitle: "অন্যান্য D-10 ভিসা ধরন",
    docsTitle: "প্রয়োজনীয় কাগজপত্র ও ফি",
    restrictTitle: "ভিসা পরিবর্তনের সীমাবদ্ধতা",
    tipsTitle: "৫টি গুরুত্বপূর্ণ বাস্তব পরামর্শ",
  },
};

const OPT_LABELS = {
  age: [
    { pts: 10, mn: "20~24 нас (+10)", en: "20~24 yrs (+10)", ko: "20~24세 (+10)", vi: "20~24 tuổi (+10)", ru: "20~24 лет (+10)", my: "၂၀~၂၄ နှစ် (+10)", bn: "২০~২৪ বছর (+10)" },
    { pts: 15, mn: "25~29 нас (+15)", en: "25~29 yrs (+15)", ko: "25~29세 (+15)", vi: "25~29 tuổi (+15)", ru: "25~29 лет (+15)", my: "၂၅~၂၉ နှစ် (+15)", bn: "২৫~২৯ বছর (+15)" },
    { pts: 20, mn: "30~34 нас (+20)", en: "30~34 yrs (+20)", ko: "30~34세 (+20)", vi: "30~34 tuổi (+20)", ru: "30~34 лет (+20)", my: "၃၀~၃၄ နှစ် (+20)", bn: "৩০~৩৪ বছর (+20)" },
    { pts: 15, mn: "35~39 нас (+15)", en: "35~39 yrs (+15)", ko: "35~39세 (+15)", vi: "35~39 tuổi (+15)", ru: "35~39 лет (+15)", my: "၃၅~၃၉ နှစ် (+15)", bn: "৩৫~৩৯ বছর (+15)" },
    { pts: 5, mn: "40~49 нас (+5)", en: "40~49 yrs (+5)", ko: "40~49세 (+5)", vi: "40~49 tuổi (+5)", ru: "40~49 лет (+5)", my: "၄၀~၄၉ နှစ် (+5)", bn: "৪০~৪৯ বছর (+5)" },
    { pts: 0, mn: "Бусад / 50+ (0)", en: "Other / 50+ (0)", ko: "기타 / 50세 이상 (0)", vi: "Khác / 50+ (0)", ru: "Другое / 50+ (0)", my: "အခြား / ၅၀+ (0)", bn: "অন্যান্য / ৫০+ (0)" },
  ],
  edu: [
    { pts: 15, mn: "Солонгос коллеж / 전문학사 (+15)", en: "Korea Associate Degree (+15)", ko: "국내 전문학사 (+15)", vi: "Cao đẳng tại Hàn (+15)", ru: "Колледж в Корее (+15)", my: "ကိုရီးယား တွဲဖက်ဘွဲ့ (+15)", bn: "কোরিয়া অ্যাসোসিয়েট (+15)" },
    { pts: 15, mn: "Бакалавр / Дотоод·Гадаад (+15)", en: "Bachelor's (Korea/Abroad) (+15)", ko: "국내·국외 학사 (+15)", vi: "Cử nhân (Hàn/Nước ngoài) (+15)", ru: "Бакалавр (Корея/Заруб.) (+15)", my: "ဘွဲ့ (ပြည်တွင်း/ပြည်ပ) (+15)", bn: "স্নাতক (+15)" },
    { pts: 20, mn: "Магистр / Дотоод·Гадаад (+20)", en: "Master's (Korea/Abroad) (+20)", ko: "국내·국외 석사 (+20)", vi: "Thạc sĩ (Hàn/Nước ngoài) (+20)", ru: "Магистр (Корея/Заруб.) (+20)", my: "မဟာဘွဲ့ (+20)", bn: "স্নাতকোত্তর (+20)" },
    { pts: 30, mn: "Доктор / Дотоод·Гадаад (+30)", en: "Doctorate PhD (Korea/Abroad) (+30)", ko: "국내·국외 박사 (+30)", vi: "Tiến sĩ (Hàn/Nước ngoài) (+30)", ru: "Доктор PhD (+30)", my: "ပါရဂူဘွဲ့ PhD (+30)", bn: "পিএইচডি (+30)" },
    { pts: 0, mn: "Зэрэггүй / Гадаад коллеж (0)", en: "None / Foreign Associate (0)", ko: "해당없음 / 국외 전문학사 제외 (0)", vi: "Không / CĐ nước ngoài (0)", ru: "Нет / Заруб. колледж (0)", my: "မရှိ / ပြည်ပတွဲဖက်မပါ (0)", bn: "নেই (0)" },
  ],
  workKr: [
    { pts: 0, mn: "Байхгүй (0)", en: "None (0)", ko: "없음 (0)", vi: "Không (0)", ru: "Нет (0)", my: "မရှိ (0)", bn: "নেই (0)" },
    { pts: 5, mn: "1~2 жил (+5)", en: "1~2 yrs (+5)", ko: "국내 1~2년 (+5)", vi: "1~2 năm (+5)", ru: "1~2 года (+5)", my: "၁~၂ နှစ် (+5)", bn: "১~২ বছর (+5)" },
    { pts: 10, mn: "3~4 жил (+10)", en: "3~4 yrs (+10)", ko: "국내 3~4년 (+10)", vi: "3~4 năm (+10)", ru: "3~4 года (+10)", my: "၃~၄ နှစ် (+10)", bn: "৩~৪ বছর (+10)" },
    { pts: 15, mn: "5+ жил (+15)", en: "5+ yrs (+15)", ko: "국내 5년 이상 (+15)", vi: "5+ năm (+15)", ru: "5+ лет (+15)", my: "၅+ နှစ် (+15)", bn: "৫+ বছর (+15)" },
  ],
  workAb: [
    { pts: 0, mn: "Байхгүй (0)", en: "None (0)", ko: "없음 (0)", vi: "Không (0)", ru: "Нет (0)", my: "မရှိ (0)", bn: "নেই (0)" },
    { pts: 5, mn: "3~4 жил (+5)", en: "3~4 yrs (+5)", ko: "국외 3~4년 (+5)", vi: "3~4 năm (+5)", ru: "3~4 года (+5)", my: "၃~၄ နှစ် (+5)", bn: "৩~৪ বছর (+5)" },
    { pts: 10, mn: "5~6 жил (+10)", en: "5~6 yrs (+10)", ko: "국외 5~6년 (+10)", vi: "5~6 năm (+10)", ru: "5~6 лет (+10)", my: "၅~၆ နှစ် (+10)", bn: "৫~৬ বছর (+10)" },
    { pts: 15, mn: "7+ жил (+15)", en: "7+ yrs (+15)", ko: "국외 7년 이상 (+15)", vi: "7+ năm (+15)", ru: "7+ лет (+15)", my: "၇+ နှစ် (+15)", bn: "৭+ বছর (+15)" },
  ],
  studyKr: [
    { pts: 0, mn: "Байхгүй (0)", en: "None (0)", ko: "없음 (0)", vi: "Không (0)", ru: "Нет (0)", my: "မရှိ (0)", bn: "নেই (0)" },
    { pts: 30, mn: "Төгсөөд 3 жил дотор (Бүх зэрэг +30)", en: "Graduated within 3 yrs (All degrees +30)", ko: "졸업 후 3년 이내 (전문학사~박사 +30)", vi: "Tốt nghiệp trong 3 năm (+30)", ru: "В течение 3 лет после выпуска (+30)", my: "ဘွဲ့ရပြီး ၃ နှစ်အတွင်း (+30)", bn: "স্নাতকের ৩ বছরের মধ্যে (+30)" },
    { pts: 5, mn: "3 жил хэтэрсэн · Коллеж (+5)", en: "Over 3 yrs · Associate (+5)", ko: "3년 이후 · 전문학사 (+5)", vi: "Sau 3 năm · Cao đẳng (+5)", ru: "Более 3 лет · Колледж (+5)", my: "၃ နှစ်ကျော် · တွဲဖက် (+5)", bn: "৩ বছর পর · অ্যাসোসিয়েট (+5)" },
    { pts: 10, mn: "3 жил хэтэрсэн · Бакалавр (+10)", en: "Over 3 yrs · Bachelor (+10)", ko: "3년 이후 · 학사 (+10)", vi: "Sau 3 năm · Cử nhân (+10)", ru: "Более 3 лет · Бакалавр (+10)", my: "၃ နှစ်ကျော် · ဘွဲ့ (+10)", bn: "৩ বছর পর · স্নাতক (+10)" },
    { pts: 15, mn: "3 жил хэтэрсэн · Магистр (+15)", en: "Over 3 yrs · Master (+15)", ko: "3년 이후 · 석사 (+15)", vi: "Sau 3 năm · Thạc sĩ (+15)", ru: "Более 3 лет · Магистр (+15)", my: "၃ နှစ်ကျော် · မဟာ (+15)", bn: "৩ বছর পর · মাস্টার্স (+15)" },
    { pts: 20, mn: "3 жил хэтэрсэн · Доктор (+20)", en: "Over 3 yrs · PhD (+20)", ko: "3년 이후 · 박사 (+20)", vi: "Sau 3 năm · Tiến sĩ (+20)", ru: "Более 3 лет · Доктор (+20)", my: "၃ နှစ်ကျော် · ပါရဂူ (+20)", bn: "৩ বছর পর · পিএইচডি (+20)" },
  ],
  trainKr: [
    { pts: 0, mn: "Байхгүй (0)", en: "None (0)", ko: "없음 (0)", vi: "Không (0)", ru: "Нет (0)", my: "မရှိ (0)", bn: "নেই (0)" },
    { pts: 3, mn: "Хэлний бэлтгэл D-4-1 (12+ сар, +3)", en: "Language D-4-1 (12+ mos, +3)", ko: "어학연수 D-4-1 (12개월+, +3)", vi: "Học tiếng D-4-1 (12+ tháng, +3)", ru: "Языковые курсы D-4-1 (+3)", my: "ဘာသာစကား D-4-1 (+3)", bn: "ভাষা কোর্স D-4-1 (+3)" },
    { pts: 3, mn: "Судалгаа/Солилцоо (12~18 сар, +3)", en: "Research/Exchange (12~18 mos, +3)", ko: "연구생·교환학생 등 (12~18개월, +3)", vi: "Nghiên cứu/Trao đổi 12~18th (+3)", ru: "Стажировка/Обмен 12~18 мес (+3)", my: "သုတေသန ၁၂~၁၈ လ (+3)", bn: "গবেষণা ১২~১৮ মাস (+3)" },
    { pts: 5, mn: "Судалгаа/Солилцоо (19+ сар, +5)", en: "Research/Exchange (19+ mos, +5)", ko: "연구생·교환학생 등 (19개월+, +5)", vi: "Nghiên cứu/Trao đổi 19+ th (+5)", ru: "Стажировка/Обмен 19+ мес (+5)", my: "သုတေသန ၁၉+ လ (+5)", bn: "গবেষণা ১৯+ মাস (+5)" },
  ],
  lang: [
    { pts: 0, mn: "Байхгүй / 1-р түвшин (0)", en: "None / Level 1 (0)", ko: "없음 / 1급 (0)", vi: "Không / Cấp 1 (0)", ru: "Нет / Уровень 1 (0)", my: "မရှိ / အဆင့် ၁ (0)", bn: "নেই / লেভেল ১ (0)" },
    { pts: 5, mn: "TOPIK 2 / KIIP 2 (+5)", en: "TOPIK 2 / KIIP 2 (+5)", ko: "TOPIK 2급 / KIIP 2단계 (+5)", vi: "TOPIK 2 / KIIP 2 (+5)", ru: "TOPIK 2 / KIIP 2 (+5)", my: "TOPIK 2 / KIIP 2 (+5)", bn: "TOPIK 2 / KIIP 2 (+5)" },
    { pts: 10, mn: "TOPIK 3 / KIIP 3 (+10)", en: "TOPIK 3 / KIIP 3 (+10)", ko: "TOPIK 3급 / KIIP 3단계 (+10)", vi: "TOPIK 3 / KIIP 3 (+10)", ru: "TOPIK 3 / KIIP 3 (+10)", my: "TOPIK 3 / KIIP 3 (+10)", bn: "TOPIK 3 / KIIP 3 (+10)" },
    { pts: 15, mn: "TOPIK 4 / KIIP 4 (+15)", en: "TOPIK 4 / KIIP 4 (+15)", ko: "TOPIK 4급 / KIIP 4단계 (+15)", vi: "TOPIK 4 / KIIP 4 (+15)", ru: "TOPIK 4 / KIIP 4 (+15)", my: "TOPIK 4 / KIIP 4 (+15)", bn: "TOPIK 4 / KIIP 4 (+15)" },
    { pts: 20, mn: "TOPIK 5+ / KIIP 5 (+20)", en: "TOPIK 5+ / KIIP 5 (+20)", ko: "TOPIK 5급+ / KIIP 5단계 (+20)", vi: "TOPIK 5+ / KIIP 5 (+20)", ru: "TOPIK 5+ / KIIP 5 (+20)", my: "TOPIK 5+ / KIIP 5 (+20)", bn: "TOPIK 5+ / KIIP 5 (+20)" },
  ],
  bonus: [
    { id: "b1", pts: 20, mn: "Төрийн төв байгууллага / ЭСЯ-ны тодорхойлолт (+20)", en: "Central Gov / Embassy Recommendation (+20)", ko: "관계 중앙행정기관장·재외공관장 추천 (+20)", vi: "Giới thiệu của Bộ / Đại sứ quán (+20)", ru: "Рекомендация министерства / посольства (+20)", my: "ဝန်ကြီးဌာန/သံရုံး ထောက်ခံစာ (+20)", bn: "মন্ত্রণালয়/দূতাবাস সুপারিশ (+20)" },
    { id: "b2", pts: 20, mn: "Дэлхийн шилдэг сургууль (THE 200 / QS 500) (+20)", en: "Top Global Univ (THE 200 / QS 500) (+20)", ko: "세계 우수대학(THE 200대·QS 500대) 졸업 (+20)", vi: "ĐH Top thế giới (THE 200 / QS 500) (+20)", ru: "Топ-вуз мира (THE 200 / QS 500) (+20)", my: "ကမ္ဘာ့ထိပ်တန်းတက္ကသိုလ် (+20)", bn: "বিশ্বসেরা বিশ্ববিদ্যালয় (+20)" },
    { id: "b3", pts: 20, mn: "Fortune 500 дэлхийн компанид 1+ жил ажилласан (+20)", en: "Fortune 500 Global Company 1+ yr (+20)", ko: "글로벌기업(포천 500대) 1년 이상 근무 (+20)", vi: "Làm việc tại Fortune 500 (1+ năm) (+20)", ru: "Опыт в компании Fortune 500 (1+ год) (+20)", my: "Fortune 500 ကုမ္ပဏီ ၁+ နှစ် (+20)", bn: "ফরচুন ৫০০ কোম্পানি ১+ বছর (+20)" },
    { id: "b4", pts: 5, mn: "Инженер·Байгалийн ухааны бакалавр / Солонгос коллеж (+5)", en: "STEM Bachelor (or Korea STEM Assoc.) (+5)", ko: "이공계 학사(국내 전문학사 포함) (+5)", vi: "Cử nhân khối Kỹ thuật-Khoa học (+5)", ru: "Бакалавр STEM (IT/инженерия) (+5)", my: "STEM ဘွဲ့ (+5)", bn: "বিজ্ঞান ও প্রযুক্তি স্নাতক (+5)" },
    { id: "b5", pts: 5, mn: "Өндөр орлоготой мэргэжилтэн (Жилийн $50,000+) (+5)", en: "High-Income Specialist ($50,000+/yr) (+5)", ko: "고소득(연봉 5만 달러 이상) 전문직 경력 (+5)", vi: "Chuyên gia thu nhập cao ($50k+/năm) (+5)", ru: "Высокооплачиваемый специалист ($50k+) (+5)", my: "ဝင်ငွေမြင့် ကျွမ်းကျင်သူ ($50k+) (+5)", bn: "উচ্চ আয়ের পেশাজীবী ($50k+) (+5)" },
  ],
  penImm: [
    { pts: 0, mn: "Байхгүй (0)", en: "None (0)", ko: "없음 (0)", vi: "Không (0)", ru: "Нет (0)", my: "မရှိ (0)", bn: "নেই (0)" },
    { pts: -5, mn: "50~100 мян.вон (-5)", en: "500k~1M KRW (-5)", ko: "50만~100만 미만 (-5)", vi: "500k~1tr KRW (-5)", ru: "500т~1млн вон (-5)", my: "၅သိန်း~၁၀သိန်း (-5)", bn: "৫~১০ লাখ উওন (-5)" },
    { pts: -10, mn: "100~300 мян.вон (-10)", en: "1M~3M KRW (-10)", ko: "100만~300만 미만 (-10)", vi: "1tr~3tr KRW (-10)", ru: "1~3 млн вон (-10)", my: "၁၀သိန်း~၃၀သိန်း (-10)", bn: "১০~৩০ লাখ উওন (-10)" },
    { pts: -30, mn: "300 мян.вон+ (-30)", en: "3M+ KRW (-30)", ko: "300만 원 이상 (-30)", vi: "3tr+ KRW (-30)", ru: "3+ млн вон (-30)", my: "၃၀သိန်း+ (-30)", bn: "৩০ লাখ+ উওন (-30)" },
  ],
  penCrim: [
    { pts: 0, mn: "Байхгүй (0)", en: "None (0)", ko: "없음 (0)", vi: "Không (0)", ru: "Нет (0)", my: "မရှိ (0)", bn: "নেই (0)" },
    { pts: -5, mn: "200 мян.воноос доош (-5)", en: "Under 2M KRW (-5)", ko: "200만 원 미만 (-5)", vi: "Dưới 2tr KRW (-5)", ru: "До 2 млн вон (-5)", my: "၂၀သိန်းအောက် (-5)", bn: "২০ লাখের কম (-5)" },
    { pts: -10, mn: "200~300 мян.вон (-10)", en: "2M~3M KRW (-10)", ko: "200만~300만 미만 (-10)", vi: "2tr~3tr KRW (-10)", ru: "2~3 млн вон (-10)", my: "၂၀~၃၀သိန်း (-10)", bn: "২০~৩০ লাখ উওন (-10)" },
    { pts: -30, mn: "300 мян.вон+ (-30 · Хязгаарлана)", en: "3M+ KRW (-30 · Restricted)", ko: "300만 원 이상 (-30 · 변경제한)", vi: "3tr+ KRW (-30 · Cấm đổi)", ru: "3+ млн вон (-30 · Отказ)", my: "၃၀သိန်း+ (-30 · ကန့်သတ်)", bn: "৩০ লাখ+ উওন (-30)" },
  ],
};

const CONTENT = {
  mn: {
    exempts: [
      ["1) Оюутан (D-2) төгсөөд анх удаа D-10-1 авах", "Солонгосын их сургууль (коллеж орно) төгссөн оюутан анх удаа шилжихэд оноо, амьжиргааны баталгаа чөлөөлнө (6 сар олгоно, сунгахад онооны систем орно)."],
      ["2) Солонгос хэлний өндөр мэдлэгтэй төгсөгч", "Солонгост зэрэг авснаас хойш 3 жил хүрээгүй + TOPIK 4+ эсвэл KIIP 4-р шатны дунд шалгалт тэнцсэн (амьжиргааны баталгаа чөлөөлнө)."],
      ["3) Мэргэжлийн ажилтан (E-1~E-7, E-6-2 хасагдана)", "Гэрээ дууссан эсвэл хүндэтгэх шалтгаанаар ажлаас гарч шинэ ажил хайж буй хүн (анхны шилжилтэд амьжиргааны баталгаа чөлөөлнө; өмнөх гэрээний хугацаа үлдсэн бол шилжих зөвшөөрөл 이적동의서 заавал)."],
      ["4) Ирээдүйтэй боловсон хүчин (유망인재)", "29-өөс доош нас + дэлхийн шилдэг 200 сургууль төгсөгч эсвэл Солонгос судлалын чиглэлээр TOPIK 6-тай."],
      ["5) Асран хамгаалагч (요양보호사) дадлагажигч", "Халамжийн тусгай сургалт дүүргэсэн + KIIP 3+ эсвэл TOPIK 3+ + дадлагын гэрээ."],
      ["6) Элчин сайдын яамны дадлагажигч ажилтан", "Солонгос дахь гадаадын ЭСЯ-нд дадлага хийх хүн (хоёр орны ЭСЯ-ны тодорхойлолт)."],
    ],
    others: [
      ["🌱 Солонгост өссөн гадаад өсвөр үе (D-10-1)", "18~24 нас · 18 наснаас өмнө Солонгост 7+ жил амьдарсан · Солонгосын бага·дунд·ахлах сургууль төгссөн (дутуу бол KIIP 5-р шат) · Амьжиргааны баталгаа чөлөөлнө."],
      ["💡 Технологийн гарааны бизнес бэлтгэл (D-10-2)", "Бакалавр (эсвэл Солонгосын коллеж)+ · Патент/ашигтай загвар/дизайн эзэмшсэн эсвэл мэдүүлсэн, OASIS сургалт (3 жил дотор), K-Startup Grand Challenge."],
      ["🔬 Дэвшилтэт технологийн дадлагажигч (D-10-3)", "Дэлхийн THE 200 / QS 500 сургуулийн STEM чиглэлийн оюутан/төгсөгч, 30 наснаас доош (магистр+ 35 доош)."],
      ["🏆 Шилдэг авьяастан (D-10-T)", "Сүүлийн 5 жилд дэлхийн шилдэг 100 их сургуульд магистр+ зэрэг авсан (яамны тодорхойлолт шаардлагагүй)."],
    ],
    docs: [
      "① Паспорт, гадаад иргэний үнэмлэх, хураамж 135,000 вон (шилжилт 100,000 + үнэмлэх 35,000)",
      "② Стандарт зураг 1 хувь, Нэгдсэн өргөдөл (Маягт 34)",
      "③ Оршин суугаа хаягийн баталгаа (түрээсийн гэрээ г.м)",
      "④ Сүрьеэгийн шинжилгээ (шаардлагатай бол, хүчинтэй хугацаа 3 сар)",
      "⑤ Ажил хайх төлөвлөгөө (구직활동 계획서 · сар бүрээр бичнэ)",
      "⑥ Диплом, ажилласан тодорхойлолт, TOPIK/KIIP гэрчилгээ (хамаарах бол)",
      "⑦ Амьжиргааны баталгаа: 'Тухайн жилийн 1 хүний орон сууцны тэтгэмжийн жишиг × оршин суух сар' (D-2→анхны D-10, TOPIK 4+, E-1~E-7→анхны D-10, өсвөр үе чөлөөлнө)",
      "※ Гадаадаас авсан баримт заавал Апостиль эсвэл Консулын баталгаажуулалт хийлгэнэ.",
    ],
    restricts: [
      "• Сүүлийн 5 жилд хорих ял авсан, эсвэл албадан гаргах/гарах тушаал авсан",
      "• Сүүлийн 3 жилд 3 сая+ воны эрүүгийн торгууль, эсвэл цагаачлалын хуулийн хязгаарлах торгууль авсан",
      "• Өмнөх ажил олгогчтой байгуулсан гэрээ дуусаагүй үед шилжих зөвшөөрөл (이적동의서) аваагүй бол",
    ],
    tips: [
      "1️⃣ Дадлага (인턴) эхлэх/солиход 15 хоногийн дотор заавал мэдэгдэнэ! Мэдэгдэхгүй ажиллах эсвэл албан ёсоор ажилд орохоос өмнө (E-7 виз солихоос өмнө) ажиллавал хууль бус хөдөлмөр эрхэлсэн гэж торгуулна.",
      "2️⃣ Нийт хугацаа: 1 удаа дээд тал нь 6 сар, нийт ихэвчлэн 2 жил (Солонгост магистр/доктор төгссөн бол 3 жил) сунгана. D-2-оос анх авсан ч сунгах үед онооны систем үйлчилж, ажил хайсан баталгаа (анкет илгээсэн, ярилцлага г.м) шаардана.",
      "3️⃣ Монгол зэрэг 21 орны иргэн C-3, E-9, G-1 зэрэг визээс шилжихэд 80+ оноо шаардах ба зарим визнээс дотооддоо шилжих боломжгүй байдаг тул 1345 эсвэл мэргэжилтнээс урьдчилан шалгаарай.",
      "4️⃣ Өмнөх E-7 зэрэг ажлын гэрээ дуусаагүй бол шинэ виз солиход 이적동의서 заавал хэрэгтэй.",
      "5️⃣ Визний хугацаа дуусахаас өмнө HiKorea (hikorea.go.kr)-аар урьдчилан цаг захиалж очно.",
    ],
  },
  en: {
    exempts: [
      ["1) First-time D-10 after graduating in Korea (D-2)", "Exempt from points & financial proof on first switch (6 mos granted; points apply upon extension)."],
      ["2) Korean Language Excellence (within 3 yrs of grad)", "Associate+ degree in Korea within 3 yrs + TOPIK 4+ or KIIP Level 4 mid-eval pass (financial proof exempt)."],
      ["3) Former E-1~E-7 Professional Workers (excl. E-6-2)", "Contract ended or valid termination (financial proof exempt on 1st switch; Release Letter 이적동의서 required if contract remains)."],
      ["4) Promising Talent (유망인재)", "Age ≤29 + Top 200 global univ grad OR Korean Studies major with TOPIK 6."],
      ["5) Caregiver (요양보호사) Internship Trainee", "Completed designated training + KIIP 3 / TOPIK 3 + internship contract."],
      ["6) Foreign Embassy Intern in Korea", "Recommendations from both embassies required."],
    ],
    others: [
      ["🌱 Youth Raised in Korea (D-10-1)", "Age 18~24 · 7+ yrs in Korea before age 18 · Graduated Korean elem/mid/high school (or KIIP 5 if incomplete) · Financial proof exempt."],
      ["💡 Tech Startup Prep (D-10-2)", "Bachelor's (or Korea Assoc.)+ · Patent/design/utility model, OASIS training (within 3 yrs), or K-Startup Grand Challenge."],
      ["🔬 Advanced Tech Intern (D-10-3)", "THE 200 / QS 500 STEM student or grad within 3 yrs, under age 30 (35 for Master's+)."],
      ["🏆 Top Talent (D-10-T)", "Master's+ from Top 100 global university within 5 yrs (no ministry recommendation needed)."],
    ],
    docs: [
      "① Passport, ARC (if any), Fee 135,000 KRW (Change 100k + Card 35k)",
      "② 1 standard photo, Integrated Application Form (Form 34)",
      "③ Proof of residence (lease contract, etc.)",
      "④ TB test certificate (if applicable, valid 3 mos)",
      "⑤ Plan for Seeking Employment (구직활동 계획서)",
      "⑥ Degree certificate, career proof, TOPIK/KIIP certificate (as applicable)",
      "⑦ Financial proof: '1-person housing benefit standard × stay months' (Exempt for D-2→1st D-10, TOPIK 4+ track, E-1~E-7→1st D-10, Youth)",
      "※ Overseas documents require Apostille or Korean Consulate legalization.",
    ],
    restricts: [
      "• Imprisonment or deportation/departure order within past 5 years",
      "• Criminal fine ≥3M KRW or restricted immigration fine within past 3 years",
      "• Remaining contract period with prior employer without a Release Letter (이적동의서)",
    ],
    tips: [
      "1️⃣ Report internship start/change within 15 days! Working without reporting or before switching to E-7 is illegal employment.",
      "2️⃣ Stay limit: Up to 6 mos per grant, max 2 yrs total (3 yrs for Master's/PhD in Korea or top global univ). Extensions require points + job-seeking proof.",
      "3️⃣ Designated 21 countries (incl. Mongolia) need 80+ pts when switching from B-1/C-3/E-9/G-1 (some visas also restrict domestic change — check in advance).",
      "4️⃣ Release Letter (이적동의서) is mandatory if leaving a previous E-series contract early.",
      "5️⃣ Book an immigration visit on HiKorea (hikorea.go.kr) before your current visa expires.",
    ],
  },
  ko: {
    exempts: [
      ["1) 유학생(D-2) 졸업 후 최초 구직변경", "국내 전문학사 이상 졸업 후 최초 D-10-1 변경 시 점수제·체재비 면제 (최초 6개월 부여, 연장 시에는 점수제 적용)."],
      ["2) 국내 대학 졸업 한국어능력 우수자", "국내 정규대학 졸업 후 3년 이내 + TOPIK 4급 이상 또는 사회통합프로그램(KIIP) 4단계 중간평가 합격 (체재비 면제)."],
      ["3) 전문직종(E-1~E-7, E-6-2 제외) 근무 경력자", "근로계약 만료·정당한 사유로 종료 후 재취업 희망자 (최초 변경 시 체재비 면제, 잔여 계약 있으면 이적동의서 필수)."],
      ["4) 유망인재", "29세 이하 + 최근 3년 내 세계 200위(THE/QS) 대학 학사+ 또는 한국학 관련 전공 TOPIK 6급 (체재비 면제)."],
      ["5) 요양보호사 전문연수 과정 수료자", "한국보건복지인재원 수료 + KIIP 3단계(사전 61점) 또는 TOPIK 3급 + 인턴계약서 (체재비 면제)."],
      ["6) 주한 공관 근무 인턴 직원", "자국 소재 대한민국 공관 대사 + 주한 외국공관 대사 추천서 모두 필요 (체재비 면제)."],
    ],
    others: [
      ["🌱 국내 성장 기반 외국인 청소년 (D-10-1)", "18~24세 합법체류자 · 18세 전 국내 7년+ 체류(91일+ 출국 제외) · 국내 초·중·고 졸업(일부 미졸업 시 KIIP 5단계) · 체재비·해외범죄경력(조건부) 면제."],
      ["💡 기술창업준비 (D-10-2)", "학사(국내 전문학사) 이상 · 국내 특허/실용신안/디자인권 보유·출원, OASIS 교육(3년 내), K-Startup 그랜드챌린지, OECD 지재권."],
      ["🔬 첨단기술인턴 (D-10-3)", "세계 200위(THE)/500위(QS) 대학 첨단기술분야 재학·졸업(3년 내), 만 30세 미만(석사+ 35세 미만)."],
      ["🏆 최우수인재 (D-10-T)", "최근 5년 내 세계 100위 이내 대학 석사 이상 학위자 (관계부처 추천 불요)."],
    ],
    docs: [
      "① 여권, 외국인등록증(해당자), 수수료 135,000원 (자격변경 10만 + 등록증 3.5만)",
      "② 표준규격사진 1매, 통합신청서(별지 34호)",
      "③ 체류지 입증서류 (임대차계약서 등)",
      "④ 결핵진단서 (해당자, 유효기간 3개월 · 보건소/지정병원)",
      "⑤ 구직활동 계획서 (월별 구직 계획 구체적 기재)",
      "⑥ 학위증, 경력증명서, TOPIK/KIIP 성적증명서 등 해당 서류",
      "⑦ 체재비 입증서류: '연도별 1인 가구 주거급여 기준액 × 체류개월 수' 이상 잔고증명 (유학생·한국어우수자·E계열 최초변경·청소년 등은 면제)",
      "※ 해외 발급 서류는 아포스티유 또는 대한민국 공관 영사확인 필수.",
    ],
    restricts: [
      "• 최근 5년 이내 금고 이상의 형, 강제퇴거·출국명령 받은 사람",
      "• 최근 3년 이내 300만 원 이상 벌금형, 또는 출입국관리법 범칙금 제한기준 해당자",
      "• 이전 근무처와의 근로계약 기간이 남아 있으나 이적동의서를 받지 못한 경우",
    ],
    tips: [
      "1️⃣ 인턴 활동 개시·변경 시 15일 이내 출입국 신고 필수! 미신고 인턴이나 E-7 변경 허가 전 정식 근무는 불법취업으로 처벌됩니다.",
      "2️⃣ 체류한도: 1회 최대 6개월, 총 최대 2년(국내 석·박사·우수대학 등은 최대 3년)까지 연장 가능합니다. 최초 유학생 면제자도 연장 시에는 점수제 전환 및 실제 구직활동 증빙(지원·면접 확인 등)이 필수입니다.",
      "3️⃣ 몽골 등 고시 21개국은 B-1·C-3·E-9·G-1 등에서 변경 시 80점 이상이 필요하며, 자격에 따라 국내 변경 자체가 제한될 수 있으니 사전 확인이 필수입니다.",
      "4️⃣ E-1~E-7 근무 중 퇴사 시 잔여 계약이 1개월 이상 남았다면 이전 고용주의 이적동의서를 반드시 챙기세요.",
      "5️⃣ 체류만료 전 하이코리아(hikorea.go.kr) 사전 방문예약 필수입니다.",
    ],
  },
};

// Reuse EN detailed texts for VI, RU, MY, BN if not overridden, keeping UI fully translated
["vi", "ru", "my", "bn"].forEach((c) => {
  CONTENT[c] = CONTENT.en;
});

let state = {
  lang: window.DEFAULT_LANG || "mn",
  tab: 0,
  need80: false,
  age: 1,
  edu: 1,
  workKr: 0,
  workAb: 0,
  studyKr: 0,
  trainKr: 0,
  langIdx: 0,
  bonuses: {},
  penImm: 0,
  penCrim: 0,
};

function calc() {
  const agePts = OPT_LABELS.age[state.age].pts;
  const eduPts = OPT_LABELS.edu[state.edu].pts;
  const basic = agePts + eduPts; // max 50

  const selRaw =
    OPT_LABELS.workKr[state.workKr].pts +
    OPT_LABELS.workAb[state.workAb].pts +
    OPT_LABELS.studyKr[state.studyKr].pts +
    OPT_LABELS.trainKr[state.trainKr].pts +
    OPT_LABELS.lang[state.langIdx].pts;
  const sel = Math.min(70, selRaw);

  let bonRaw = 0;
  OPT_LABELS.bonus.forEach((b) => {
    if (state.bonuses[b.id]) bonRaw += b.pts;
  });
  const bon = Math.min(70, bonRaw);

  const penRaw = OPT_LABELS.penImm[state.penImm].pts + OPT_LABELS.penCrim[state.penCrim].pts;
  const pen = Math.max(-60, penRaw);

  const total = Math.max(0, basic + sel + bon + pen);
  const threshold = state.need80 ? 80 : 60;
  const pass = basic >= 20 && total >= threshold;
  return { basic, sel, bon, pen, total, threshold, pass };
}

function renderSelect(key, label, items, val) {
  const L = state.lang;
  const opts = items
    .map((it, idx) => `<option value="${idx}" ${idx === val ? "selected" : ""}>${it[L] || it.en}</option>`)
    .join("");
  return `
    <div style="margin-bottom:10px;">
      <label style="display:block;font-size:13px;font-weight:700;margin-bottom:4px;color:#2c3e55;">${label}</label>
      <select data-field="${key}" style="width:100%;padding:9px 10px;border:1px solid #cfdcf0;border-radius:10px;background:#fff;font-size:13px;">
        ${opts}
      </select>
    </div>
  `;
}

function render() {
  const u = UI[state.lang] || UI.en;
  const c = CONTENT[state.lang] || CONTENT.en;
  const res = calc();
  const fbUrl =
    state.lang === "mn"
      ? "https://www.facebook.com/MonKoreaLaw"
      : "https://www.facebook.com/profile.php?id=61596826095438";

  const langBtns = LANGS.map(
    (l) => `<button class="lang-btn ${l.code === state.lang ? "active" : ""}" data-lang="${l.code}">${l.label}</button>`
  ).join("");

  const tabBtns = u.tabs
    .map(
      (t, i) =>
        `<button class="tab-btn ${i === state.tab ? "active" : ""}" data-tab="${i}" style="padding:9px 6px;border-radius:10px;border:1px solid ${
          i === state.tab ? "#0b57d0" : "#d0dcf0"
        };background:${i === state.tab ? "#0b57d0" : "#fff"};color:${i === state.tab ? "#fff" : "#2c3e55"};font-weight:700;font-size:12px;cursor:pointer;">${t}</button>`
    )
    .join("");

  let body = "";
  if (state.tab === 0) {
    const bonusHtml = OPT_LABELS.bonus
      .map(
        (b) => `
      <label style="display:flex;align-items:flex-start;gap:8px;margin-bottom:8px;font-size:13px;cursor:pointer;">
        <input type="checkbox" data-bonus="${b.id}" ${state.bonuses[b.id] ? "checked" : ""} style="margin-top:3px;" />
        <span>${b[state.lang] || b.en}</span>
      </label>`
      )
      .join("");

    body = `
      <div style="background:${res.pass ? "#e8f8ee" : "#fdeeee"};border:1.5px solid ${
      res.pass ? "#22a05b" : "#d93025"
    };border-radius:14px;padding:14px 16px;margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div>
            <div style="font-size:12px;font-weight:700;color:${res.pass ? "#137333" : "#b31412"};">${
      res.pass ? "✅ " + u.resPass : "⚠️ " + u.resFail
    }</div>
            <div style="font-size:26px;font-weight:800;color:#162235;">${res.total} <span style="font-size:13px;font-weight:600;color:#556;">/ ${
      u.resMax
    }</span></div>
          </div>
          <div style="text-align:right;font-size:12px;color:#334;">
            <div>${u.resNeed}: <strong>${res.threshold}+</strong></div>
            <div style="color:${res.basic >= 20 ? "#137333" : "#b31412"};font-weight:700;">${u.resBasic}: ${res.basic} (${
      res.basic >= 20 ? u.resBasicOk : u.resBasicFail
    })</div>
          </div>
        </div>
      </div>

      <div style="background:#fff7e6;border:1px solid #f5c26b;border-radius:12px;padding:10px 12px;margin-bottom:14px;">
        <label style="display:flex;align-items:flex-start;gap:8px;font-size:12.5px;font-weight:600;cursor:pointer;color:#6b4500;">
          <input type="checkbox" id="need80" ${state.need80 ? "checked" : ""} style="margin-top:2px;" />
          <span>${u.target80Label}</span>
        </label>
      </div>

      <div style="background:#fff;border-radius:14px;padding:14px;margin-bottom:12px;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
        <h3 style="margin:0 0 10px;font-size:14px;color:#0b57d0;">${u.secBasic}</h3>
        ${renderSelect("age", u.lblAge, OPT_LABELS.age, state.age)}
        ${renderSelect("edu", u.lblEdu, OPT_LABELS.edu, state.edu)}
      </div>

      <div style="background:#fff;border-radius:14px;padding:14px;margin-bottom:12px;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
        <h3 style="margin:0 0 10px;font-size:14px;color:#0b57d0;">${u.secSelect}</h3>
        ${renderSelect("workKr", u.lblWorkKr, OPT_LABELS.workKr, state.workKr)}
        ${renderSelect("workAb", u.lblWorkAb, OPT_LABELS.workAb, state.workAb)}
        ${renderSelect("studyKr", u.lblStudyKr, OPT_LABELS.studyKr, state.studyKr)}
        ${renderSelect("trainKr", u.lblTrainKr, OPT_LABELS.trainKr, state.trainKr)}
        ${renderSelect("langIdx", u.lblLang, OPT_LABELS.lang, state.langIdx)}
      </div>

      <div style="background:#fff;border-radius:14px;padding:14px;margin-bottom:12px;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
        <h3 style="margin:0 0 10px;font-size:14px;color:#0b57d0;">${u.secBonus}</h3>
        ${bonusHtml}
      </div>

      <div style="background:#fff;border-radius:14px;padding:14px;margin-bottom:12px;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
        <h3 style="margin:0 0 10px;font-size:14px;color:#c5221f;">${u.secPenalty}</h3>
        ${renderSelect("penImm", u.lblPenImm, OPT_LABELS.penImm, state.penImm)}
        ${renderSelect("penCrim", u.lblPenCrim, OPT_LABELS.penCrim, state.penCrim)}
      </div>
    `;
  } else if (state.tab === 1) {
    body = `
      <div style="background:#fff;border-radius:14px;padding:14px;margin-bottom:12px;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
        <h3 style="margin:0 0 10px;font-size:15px;color:#0b57d0;">${u.exemptTitle}</h3>
        ${c.exempts
          .map(
            ([t, d]) =>
              `<div style="padding:9px 0;border-bottom:1px solid #eef2f8;"><div style="font-weight:700;font-size:13.5px;">${t}</div><div style="font-size:13px;color:#445;margin-top:3px;">${d}</div></div>`
          )
          .join("")}
      </div>
      <div style="background:#fff;border-radius:14px;padding:14px;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
        <h3 style="margin:0 0 10px;font-size:15px;color:#0b57d0;">${u.otherTitle}</h3>
        ${c.others
          .map(
            ([t, d]) =>
              `<div style="padding:9px 0;border-bottom:1px solid #eef2f8;"><div style="font-weight:700;font-size:13.5px;">${t}</div><div style="font-size:13px;color:#445;margin-top:3px;">${d}</div></div>`
          )
          .join("")}
      </div>
    `;
  } else if (state.tab === 2) {
    body = `
      <div style="background:#fff;border-radius:14px;padding:14px;margin-bottom:12px;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
        <h3 style="margin:0 0 10px;font-size:15px;color:#0b57d0;">${u.docsTitle}</h3>
        <ul style="margin:0;padding-left:18px;font-size:13px;color:#223;">
          ${c.docs.map((x) => `<li style="margin-bottom:7px;">${x}</li>`).join("")}
        </ul>
      </div>
      <div style="background:#fdeeee;border:1px solid #f5b8b8;border-radius:14px;padding:14px;">
        <h3 style="margin:0 0 10px;font-size:15px;color:#b31412;">${u.restrictTitle}</h3>
        <div style="font-size:13px;color:#521;">
          ${c.restricts.map((x) => `<div style="margin-bottom:6px;">${x}</div>`).join("")}
        </div>
      </div>
    `;
  } else {
    body = `
      <div style="background:#fff;border-radius:14px;padding:14px;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
        <h3 style="margin:0 0 10px;font-size:15px;color:#0b57d0;">${u.tipsTitle}</h3>
        ${c.tips
          .map(
            (x) =>
              `<div style="padding:10px 12px;background:#f7faff;border-radius:10px;margin-bottom:8px;font-size:13px;color:#162235;">${x}</div>`
          )
          .join("")}
      </div>
    `;
  }

  document.getElementById("app").innerHTML = `
    <div class="topbar">
      <a class="fb-badge" href="${fbUrl}" target="_blank" rel="noopener">📘 ${u.badge}</a>
      <div class="lang-switch">${langBtns}</div>
    </div>
    <div class="hero">
      <h1>${u.heroTitle}</h1>
      <p>${u.heroSub}</p>
    </div>
    <div class="tabs" style="grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:14px;">${tabBtns}</div>
    ${body}
  `;

  document.querySelectorAll("[data-lang]").forEach((el) => {
    el.onclick = () => {
      state.lang = el.getAttribute("data-lang");
      render();
    };
  });
  document.querySelectorAll("[data-tab]").forEach((el) => {
    el.onclick = () => {
      state.tab = Number(el.getAttribute("data-tab"));
      render();
    };
  });
  const chk80 = document.getElementById("need80");
  if (chk80) {
    chk80.onchange = () => {
      state.need80 = chk80.checked;
      render();
    };
  }
  document.querySelectorAll("select[data-field]").forEach((el) => {
    el.onchange = () => {
      state[el.getAttribute("data-field")] = Number(el.value);
      render();
    };
  });
  document.querySelectorAll("input[data-bonus]").forEach((el) => {
    el.onchange = () => {
      state.bonuses[el.getAttribute("data-bonus")] = el.checked;
      render();
    };
  });
}

render();
