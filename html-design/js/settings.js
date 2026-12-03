/* ========================================================================
 MD College Admission Portal - SETTINGS   (EDIT THIS FILE for day-to-day changes)
 Academic year, college details, images, links, admission announcements,
 notices, important dates, help desk, fees, footer.
 Rules: keep the quotes "" and commas exactly as they are; dates as YYYY-MM-DD.
 After saving, refresh index.html in the browser to check.
 Laravel: notices/announcements/dates/fees move to the database (admin panel),
          the rest to config/portal.php
======================================================================== */

const CONFIG = {
  year: "2026-27",
  collegeShort: "M.D. College",
  collegeFull: "Maharshi Dayanand College of Arts, Science & Commerce, Parel, Mumbai",
  defaultLang: "en",               // "en" | "mr" | "hi"

  images: {
    logo: "https://www.mdcollegeonline.in/resources/img/College_Logo.png",
    helpdesk: "https://www.mdcollegeonline.in/resources/img/helpdesk-2024-25.jpeg"
  },
  links: {
    home: "https://www.mdcollegeonline.in/",
    apply: "https://www.mdcollegeonline.in/home/student_login",          // general "Apply" link – also used by any open admission that has no link of its own ("#login" = Student Login box on this page)
    newFYJC: "https://www.mdcollegeonline.in/home/student_login",        // <-- CHECK: 10th pass → 11th (FYJC) registration
    newFY: "https://www.mdcollegeonline.in/home/student_login",          // <-- CHECK: 12th pass → First Year degree registration
    newPG: "https://www.mdcollegeonline.in/home/student_login",          // <-- CHECK: Graduate → PG / Ph.D. registration
    continueApp: "https://www.mdcollegeonline.in/home/student_login",    // new applicant who already started the form
    existingLogin: "#top",   // "#top" = scroll to the login form on this page (or put a separate login page URL)
    studentLogin: "https://www.mdcollegeonline.in/home/student_login",
    staffLogin: "https://www.mdcollegeonline.in/home/staff_login",   // <-- CHECK: put the real staff/admin login URL
    collegeSite: "https://mdcollege.in"
  },
  /* EVENTS & ANNOUNCEMENTS — everything here is decided by ADMIN in the backend (/admin/events).
     ► category "admission": admin ticks WHERE it appears →  show: { online, notice, dates }
          online = Online Admission box (only between from and to)
          notice = Notice Board (on noticeDate, or from)
          dates  = Important Dates (status Upcoming / Ongoing / Completed from from–to)
     ► category "event" (scholarship, scrutiny, project submission, exam form …): Important Dates only.
     level: "all" | "jr" Junior College | "sr" Senior College | "pg" Post Graduate
     link: apply link / PDF (optional)   group: "fyjc" | "fy" | "pg" | "existing" (optional – links the Apply button in the process guide)
     ===== SAMPLE ITEMS below — for testing only; replace before going live. ===== */
  events: {
    apiUrl: "",    // e.g. "/api/academic-events"
    items: [
      { category:"admission", level:"jr", group:"existing", show:{ online:true, notice:true, dates:true }, from:"2026-11-25", to:"2026-12-15", link:"#login",
        text:{en:"Admission for 12th (SYJC) started for existing students", mr:"सध्याच्या विद्यार्थ्यांसाठी 12वी (SYJC) प्रवेश सुरू", hi:"मौजूदा छात्रों के लिए 12वीं (SYJC) प्रवेश शुरू"} },
      { category:"admission", level:"jr", show:{ online:true, notice:false, dates:true }, from:"2026-11-28", to:"2026-12-20", link:"https://www.mdcollegeonline.in/home/student_login",
        text:{en:"MCVC admission started", mr:"MCVC प्रवेश सुरू", hi:"MCVC प्रवेश शुरू"} },
      { category:"admission", level:"pg", group:"pg", show:{ online:true, notice:true, dates:true }, from:"2026-12-05", to:"2027-01-10", link:"https://www.mdcollegeonline.in/home/student_login",
        text:{en:"PG admission (M.Com. / M.Sc.) started", mr:"पदव्युत्तर प्रवेश (M.Com. / M.Sc.) सुरू", hi:"पीजी प्रवेश (M.Com. / M.Sc.) शुरू"} },
      { category:"event", level:"all", from:"2026-11-01", to:"2026-11-25", text:{en:"Fee instalment payment", mr:"शुल्क हप्ता भरणा", hi:"शुल्क किस्त भुगतान"} },
      { category:"event", level:"all", from:"2026-11-20", to:"2026-12-05", text:{en:"Scholarship / Freeship form", mr:"शिष्यवृत्ती / फ्रीशिप अर्ज", hi:"छात्रवृत्ति / फ्रीशिप फॉर्म"} },
      { category:"event", level:"jr", from:"2026-12-01", to:"2026-12-06", text:{en:"Scrutiny of admission forms", mr:"प्रवेश अर्जांची छाननी", hi:"प्रवेश फॉर्म की जाँच"} },
      { category:"event", level:"sr", from:"2026-12-01", to:"2026-12-10", text:{en:"Semester I examination form (S.Y. / T.Y.)", mr:"सत्र I परीक्षा अर्ज (S.Y. / T.Y.)", hi:"सेमेस्टर I परीक्षा फॉर्म (S.Y. / T.Y.)"} },
      { category:"event", level:"sr", from:"2026-12-10", to:"2026-12-18", text:{en:"Project submission – T.Y.B.Sc.", mr:"प्रकल्प सादरीकरण – T.Y.B.Sc.", hi:"प्रोजेक्ट जमा करना – T.Y.B.Sc."} },
      { category:"event", level:"pg", from:"2027-01-10", text:{en:"Ph.D. entrance test (PET)", mr:"पीएच.डी. प्रवेश परीक्षा (PET)", hi:"पीएच.डी. प्रवेश परीक्षा (PET)"} },
      { category:"event", level:"all", from:"2027-01-18", text:{en:"Orientation programme for new students", mr:"नवीन विद्यार्थ्यांसाठी परिचय कार्यक्रम", hi:"नए छात्रों के लिए परिचय कार्यक्रम"} }
    ]
  },

  /* ADMISSION LINKS (left box). Put a URL (page or PDF) for each; links left empty show as "Soon". */
  admissionLinks: {
    notice: "", prospectus: "", eligibility: "", merit: "", scholarship: "", refund: "", antiragging: ""
  },

  /* HELP DESK — whom to contact. Fill name / phone / email for each contact (from your help desk chart).
     Empty fields are hidden; if a contact has no phone, the college office numbers are shown instead. */
  helpdesk: {
    timing: "10:00 am – 5:00 pm, all working days (except holidays)",   // <-- CHECK
    contacts: {
      aArts:   { name:"", counter:"Ground floor office", phone:"", email:"" },
      aCom:    { name:"", counter:"Ground floor office", phone:"", email:"" },
      aSci:    { name:"", counter:"Ground floor office", phone:"", email:"" },
      aHsvc:   { name:"", counter:"Ground floor office", phone:"", email:"" },
      aPG:     { name:"", counter:"Ground floor office", phone:"", email:"" },
      uJrCom:  { name:"", counter:"Ground floor office", phone:"", email:"" },
      uJrSci:  { name:"", counter:"Ground floor office", phone:"", email:"" },
      uSr1:    { name:"", counter:"3rd floor office", phone:"", email:"" },   // B.Com B&I, B.Com FM, BAMMC
      uSr2:    { name:"", counter:"3rd floor office", phone:"", email:"" },   // B.Com A&F, BMS
      uSr3:    { name:"", counter:"3rd floor office", phone:"", email:"" },   // Commerce/Science unaided (Sr), M.Com
      uDS:     { name:"", counter:"3rd floor office", phone:"", email:"" },   // M.Sc. Data Science
      sch:     { name:"", counter:"Ground floor office", phone:"", email:"" },// Scholarship / Freeship
      cash:    { name:"", counter:"Ground floor office", phone:"", email:"" },// Cash counter (aided)
      tech:    { name:"", counter:"Ground floor office", phone:"", email:"" } // Online admission portal support
    },
    /* section → list of [option shown to student, contact key] */
    sections: {
      aided: [
        ["Junior / Senior College – Arts","aArts"],["Junior / Senior College – Commerce","aCom"],["Junior / Senior College – Science","aSci"],["Junior College – HSVC (Vocational)","aHsvc"],
        ["PG – M.Sc. Chemistry","aPG"],["PG – M.Sc. Zoology","aPG"]
      ],
      unaided: [
        ["Junior College – Commerce (Unaided)","uJrCom"],["Junior College – Science (Unaided)","uJrSci"],
        ["B.Com. (Banking & Insurance)","uSr1"],["B.Com. (Financial Markets)","uSr1"],["BAMMC (Multimedia & Mass Communication)","uSr1"],
        ["B.Com. (Accounting & Finance)","uSr2"],["BMS – Environmental Management Economics","uSr2"],
        ["Senior College – Commerce (Unaided)","uSr3"],["Senior College – Science (Unaided)","uSr3"],["M.Com. (Accountancy)","uSr3"],["M.Com. (Banking & Finance)","uSr3"],
        ["M.Sc. (Data Science)","uDS"]
      ],
      other: [
        ["Scholarship / Freeship","sch"],["Cash counter (Aided section)","cash"],["Online admission portal – technical support","tech"]
      ]
    }
  },

  /* NOTICE BOARD settings. Notices come from admin (noticesApi) — or from the "notices" list above until then. */
  noticeBoard: {
    noticesApi: "",     // e.g. "/api/notices"  (admin adds/edits notices in the backend)
    show: 3,            // notices visible at a time
    maxDates: 4,        // board shows notices from the latest N dates that have notices (older ones → "View all")
    newDays: 3,         // "NEW" badge for notices up to this many days old
    scrollSecondsPerNotice: 3   // scrolling speed (0 = no scrolling)
  },

  /* Faculty & Staff menu and Alumni — put the real page links (e.g. on mdcollege.in) */
  menuLinks: {
    hr:       "https://mdcollege.in",   // <-- CHECK: Human Resource page
    awards:   "https://mdcollege.in",   // <-- CHECK: Faculty awards and honours
    holidays: "https://mdcollege.in",   // <-- CHECK: Holiday list
    forum:    "https://mdcollege.in",   // <-- CHECK: Faculty forum
    alumni:   "https://mdcollege.in"    // <-- CHECK: Alumni page
  },

  /* Student login form — must match your portal's real login handler */
  loginForm: {
    action: "https://www.mdcollegeonline.in/home/student_login",   // <-- CHECK: URL the login form posts to
    method: "post",
    userField: "username",      // <-- CHECK: name of the User ID / mobile field your backend expects
    passField: "password",      // <-- CHECK: name of the password field
    csrfField: "",              // e.g. "_token" for Laravel (then serve this page as a Blade view and use {{ csrf_token() }})
    csrfToken: "",
    forgotUrl: "https://www.mdcollegeonline.in/home/student_login"   // <-- CHECK: forgot password page
  },
  contact: {
    address: "Dr. S. S. Rao Road, Mangaldas Verma Chowk, Parel, Mumbai – 400 012",
    phones: ["022-24130012", "022-24134541"],   // <-- CHECK with college
    whatsapp: "",            // <-- e.g. "919XXXXXXXXX" (country code, no +). Empty = shows a Call button instead
    email: "",               // optional
    hours: "Mon–Sat, 10:00 am – 5:00 pm"         // <-- CHECK with college
  },
  payModes: ["UPI", "Debit / Credit Card", "Net Banking"],   // <-- CHECK: modes your payment gateway accepts

  /* Important dates. status: "open" | "soon" | "closed". date: text, or "TBA" */


  /* Notices — newest first. date: YYYY-MM-DD. link optional (PDF etc.) */
  /* ===== SAMPLE NOTICES — for testing only. Replace or delete before going live
     (once noticesApi is connected, the admin's real notices replace these automatically). ===== */
  notices: [
    { date:"2026-11-28", link:"", text:{en:"[Sample] Last date for scholarship / freeship form submission extended to 5 December.", mr:"[नमुना] शिष्यवृत्ती / फ्रीशिप अर्ज सादर करण्याची शेवटची तारीख 5 डिसेंबरपर्यंत वाढवली.", hi:"[नमूना] छात्रवृत्ति / फ्रीशिप फॉर्म जमा करने की अंतिम तिथि 5 दिसंबर तक बढ़ाई गई।"} },
    { date:"2026-11-28", link:"", text:{en:"[Sample] Unit test timetable for F.Y.B.Com. published on the notice board.", mr:"[नमुना] F.Y.B.Com. घटक चाचणी वेळापत्रक सूचना फलकावर प्रसिद्ध.", hi:"[नमूना] F.Y.B.Com. यूनिट टेस्ट समय-सारणी सूचना पट्ट पर प्रकाशित।"} },
    { date:"2026-11-27", link:"", text:{en:"[Sample] College office will remain closed on Saturday for maintenance work.", mr:"[नमुना] देखभाल कामासाठी शनिवारी महाविद्यालय कार्यालय बंद राहील.", hi:"[नमूना] रखरखाव कार्य के कारण शनिवार को कॉलेज कार्यालय बंद रहेगा।"} },
    { date:"2026-11-26", link:"", text:{en:"[Sample] NSS camp registration open for interested students till 30 November.", mr:"[नमुना] इच्छुक विद्यार्थ्यांसाठी NSS शिबिर नोंदणी 30 नोव्हेंबरपर्यंत सुरू.", hi:"[नमूना] इच्छुक छात्रों के लिए NSS शिविर पंजीकरण 30 नवंबर तक शुरू।"} },
    { date:"2026-11-24", link:"", text:{en:"[Sample] Library will remain open till 7:00 pm during the examination period.", mr:"[नमुना] परीक्षा कालावधीत ग्रंथालय सायं. 7:00 पर्यंत सुरू राहील.", hi:"[नमूना] परीक्षा अवधि में पुस्तकालय शाम 7:00 बजे तक खुला रहेगा।"} },
    { date:"2026-11-24", link:"", text:{en:"[Sample] Parent–teacher meeting for SYJC students on Saturday at 11:00 am.", mr:"[नमुना] SYJC विद्यार्थ्यांसाठी पालक–शिक्षक सभा शनिवारी सकाळी 11:00 वाजता.", hi:"[नमूना] SYJC छात्रों के लिए अभिभावक–शिक्षक बैठक शनिवार सुबह 11:00 बजे।"} },
    { date:"2026-11-20", link:"", text:{en:"[Sample] First term examination results declared — check your student login.", mr:"[नमुना] प्रथम सत्र परीक्षेचा निकाल जाहीर — विद्यार्थी लॉगिनमध्ये पहा.", hi:"[नमूना] प्रथम सत्र परीक्षा परिणाम घोषित — छात्र लॉगिन में देखें।"} },
    { date:"2026-11-15", link:"", text:{en:"[Sample] Career guidance workshop in the seminar hall on 18 November.", mr:"[नमुना] 18 नोव्हेंबर रोजी सेमिनार हॉलमध्ये करिअर मार्गदर्शन कार्यशाळा.", hi:"[नमूना] 18 नवंबर को सेमिनार हॉल में करियर मार्गदर्शन कार्यशाला।"} },
    { date:"2026-11-10", link:"", text:{en:"[Sample] Reminder: second instalment of fees to be paid online by 25 November.", mr:"[नमुना] स्मरण: शुल्काचा दुसरा हप्ता 25 नोव्हेंबरपर्यंत ऑनलाइन भरावा.", hi:"[नमूना] स्मरण: शुल्क की दूसरी किस्त 25 नवंबर तक ऑनलाइन भरें।"} }
  ],

  feeNote: {
    en:"Fees shown are for the academic year 2026-27 as notified by the college. In case of any difference, the amount shown at the time of online payment will be final.",
    mr:"दर्शविलेले शुल्क महाविद्यालयाने जाहीर केल्याप्रमाणे शैक्षणिक वर्ष 2026-27 साठी आहे. कोणताही फरक असल्यास ऑनलाइन भरणा करताना दिसणारी रक्कम अंतिम राहील.",
    hi:"दर्शाया गया शुल्क कॉलेज द्वारा घोषित शैक्षणिक वर्ष 2026-27 के लिए है। किसी भी अंतर की स्थिति में ऑनलाइन भुगतान के समय दिखाई गई राशि अंतिम होगी।"
  },

  /* Fees: [class/section, open, reserved, freeship]. "#..." rows are sub-headings. */
  fees: {
    "Junior College (Aided)": [
      "#Arts",["XI-FYJC-ARTS",1620,1310,1320],["XII-SYJC-ARTS",2368,2060,2060],["XI-FYJC-ATKT-ARTS",1620,1310,1320],
      "#Commerce",["XI-FYJC-COM",1620,1310,1320],["XII-SYJC-COM-SP",2368,2060,2060],["XII-SYJC-COM-MATHS",2383,2075,2075],["XI-FYJC-ATKT-COM",1620,1310,1320],
      "#Science",["XI-FYJC-SCI",1705,1310,1335],["XII-SYJC-SCI-PCMB",2498,2120,2120],["XII-SYJC-SCI-PCMS",2483,2105,2105],["XII-SYJC-SCI-PCBS",2483,2105,2105],["XI-FYJC-ATKT-SCI",1705,1310,1335],
      "#HSVC – Accounting & Office Mgmt.",["XI-FYJC-HSVC-ACC",2290,0,1910],["XII-SYJC-HSVC-ACC",3160,0,2810],["XI-FYJC-ATKT-HSVC-ACC",2090,0,1710],
      "#HSVC – Fisheries Technology",["XI-FYJC-HSVC-FT",2290,0,1910],["XII-SYJC-HSVC-FT",3160,0,2810],["XI-FYJC-ATKT-HSVC-FT",2090,0,1710],
      "#HSVC – Electronics Technology",["XI-FYJC-HSVC-ELT",2290,0,1910],["XII-SYJC-HSVC-ELT",3160,0,2810],["XI-FYJC-ATKT-HSVC-ELT",2090,0,1710],
      "#HSVC – Medical Laboratory Technician",["XI-FYJC-HSVC-MLT",2290,0,1910],["XII-SYJC-HSVC-MLT",3160,0,2810],["XI-FYJC-ATKT-HSVC-MLT",2090,0,1710]
    ],
    "Junior College (Unaided)": [
      "#Commerce – Unaided",["XI-FYJC-COM-UA",6700,6700,6700],["XII-SYJC-COM-SP-UA",15150,15150,15150],["XII-SYJC-COM-MATHS-UA",15165,15165,15165],["XI-FYJC-ATKT-COM-UA",6700,6700,6700],
      "#Computer Science – Unaided",["XI-FYJC-COMPSC-UA",17200,17200,17200],["XII-SYJC-COMPSC-UA",27325,27325,27325],["XI-FYJC-ATKT-COMPSC-UA",17200,17200,17200],
      "#Science – Unaided",["XI-FYJC-SCI-UA",8000,8000,8000],["XI-FYJC-ATKT-SCI-UA",6900,6900,6900],["XII-SYJC-SCI-PCMB-UA",15810,15810,15810],["XII-SYJC-SCI-PCMS-UA",15795,15795,15795],["XII-SYJC-SCI-PCBS-UA",15795,15795,15795]
    ],
    "Senior College (Aided)": [
      "#Arts",["F.Y.B.A.",7554,4683,0],["S.Y.B.A.",8634,5983,0],["T.Y.B.A.",8884,6233,0],["T.Y.B.A. – Psychology",13884,11233,0],
      "#Commerce – Aided",["F.Y.B.COM.",7554,4683,0],["S.Y.B.COM.",8634,5983,0],["T.Y.B.COM. – EXP",8884,6233,0],["T.Y.B.COM. – COMP",8886,5880,0],
      "#Science",["F.Y.B.SC.",8754,4683,0],["S.Y.B.SC.",8234,5183,0],["T.Y.B.SC.",8484,5433,0]
    ],
    "Senior College (Unaided)": [
      "#B.Com. (Banking & Insurance)",["F.Y.B.COM. (B&I)",25487,25487,0],["S.Y.B.COM. (B&I)",24867,24867,0],["T.Y.B.COM. (B&I)",25117,25117,0],
      "#B.Com. (Financial Markets)",["F.Y.B.COM. (F.M.)",24387,24387,0],["S.Y.B.COM. (F.M.)",23867,23867,0],["T.Y.B.COM. (F.M.)",24117,24117,0],
      "#B.Com. (Accounting & Finance)",["F.Y.B.COM. (A.F.)",23987,23987,0],["S.Y.B.COM. (A.F.)",23867,23867,0],["T.Y.B.COM. (A.F.)",24117,24117,0],
      "#BMS – Environmental Management Economics",["F.Y.B.M.S. – EME",24087,24087,0],["S.Y.B.M.S. – EME",23567,23567,0],["T.Y.B.M.S. – EME",23817,23817,0],
      "#BAMMC (Multimedia & Mass Communication)",["F.Y. BAMMC",24087,24087,0],["S.Y. BAMMC",23567,23567,0],["T.Y. BAMMC – Advertising",23817,23817,0],["T.Y. BAMMC – Journalism",23817,23817,0],
      "#B.Sc. (Computer Science)",["F.Y.B.SC. – CS",33129,33129,0],["S.Y.B.SC. – CS",33834,33834,0],["T.Y.B.SC. – CS",38384,38384,0],
      "#Commerce – Unaided",["F.Y.B.COM. – UA",19349,19349,0],["S.Y.B.COM. – UA",20224,20224,0],["T.Y.B.COM. – EXP – UA",19944,19944,0],["T.Y.B.COM. – COMP – UA",21994,21994,0]
    ],
    "PG & Ph.D. (Aided)": [
      "#M.Sc. – Aided",["M.Sc. Organic Chemistry – Part I",18257,6006,0],["M.Sc. Organic Chemistry – Part II",18682,8231,0],["M.Sc. Zoology – Part I",18257,6006,0],["M.Sc. Zoology – Part II",18682,8231,0],["M.Sc. Inorganic Chemistry – Part I",18257,6006,0],["M.Sc. Inorganic Chemistry – Part II",18682,8231,0],
      "#Ph.D.",["Ph.D. Arts – Marathi",26126,26126,0],["Ph.D. Arts – Hindi",26126,26126,0],["Ph.D. Arts – English",26126,26126,0],["Ph.D. Commerce – Commerce",31103,31103,0],["Ph.D. Commerce – Management",31103,31103,0],["Ph.D. Science – Chemistry",32626,32626,0],["Ph.D. Science – Zoology",32626,32626,0],["Ph.D. Science – Mathematics",32626,32626,0]
    ],
    "PG (Unaided)": [
      "#M.Com. – Unaided",["M.Com. Accountancy – Part I",20080,20080,0],["M.Com. Accountancy – Part II",20405,20405,0],["M.Com. Banking – Part I",20080,20080,0],["M.Com. Banking – Part II",20405,20405,0],
      "#M.Sc. – Unaided",["M.Sc. Data Science – Part I",46052,46052,0],["M.Sc. Data Science – Part II",46377,46377,0]
    ]
  },

  footerLeft: "BlackBoard – Online Education Management System | Designed, Developed & Managed by Saturninfo",
  footerRight: "All Rights Reserved © 2026"
};
