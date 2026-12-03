/**
 * ===========================================================================
 *  Admission Portal – UI text (English / मराठी / हिंदी)
 * ===========================================================================
 *  Every label, heading and message shown on the home page.
 *
 *  window.PORTAL_TEXT[lang][key]
 *      lang : "en" | "mr" | "hi"
 *      key  : referenced by data-t="key" in the Blade partials, or by
 *             public/js/portal.js. Placeholders like {d} (date) and {n}
 *             (count) are replaced at run time.
 *
 *  window.PORTAL_PROCESS[lang][category]
 *      Step-by-step admission process shown in the "Admission Process"
 *      dialog. category: fyjc | fy | pg | existing.
 *      Each step is [title, description].
 *
 *  To change wording: edit the text here for all three languages and
 *  bump PORTAL_ASSET_VERSION in .env so browsers load the new file.
 *
 *  Dynamic content (notices, dates, fees, contacts) is NOT here – it comes
 *  from the database / config via App\Services\PortalDataService.
 * ===========================================================================
 */

window.PORTAL_TEXT = {
    "en": {
        "portal": "Online Admission Portal",
        "navFees": "Fees",
        "navFaq": "FAQ",
        "apply": "Apply",
        "secure": "Secure online payment only",
        "datesTitle": "Important Dates",
        "isNew": "NEW",
        "feesTitle": "Fee Structure",
        "search": "Search course or class…",
        "colClass": "Class / Section",
        "colOpen": "Open",
        "colRes": "Reserved",
        "colFree": "Freeship",
        "noMatch": "No matching class. Try “FYJC”, “B.Com” or “M.Sc”.",
        "instrTitle": "Important Instructions",
        "alert": "Fees are to be paid ONLINE only. For challan / offline bank payment, please contact the college office.",
        "faqTitle": "Frequently Asked Questions",
        "helpDesk": "Help Desk",
        "staffTitle": "College Staff / Administrator",
        "staffSub": "Login for office staff, faculty and administrators.",
        "staffBtn": "Staff Login →",
        "instructions": [
            "Online application is compulsory for obtaining admission.",
            "Use your own mobile number and a working email ID — all college communication is sent there.",
            "Your mobile number is your login and an important academic credential. Keep it safe and do not change it.",
            "Students admitted on the basis of a qualifying exam must get approval from the college authority before paying fees.",
            "Keep printouts of the admission form, fee receipt and ID card for future reference."
        ],
        "docs": [
            "Passport-size colour photo — scanned, 45 mm × 35 mm, 72–150 dpi, white background",
            "Signature — scanned, on white background",
            "Residential / communication address",
            "Mark sheets & certificates of the last qualifying exam",
            "Caste certificate (if applicable)"
        ],
        "faq": [
            [
                "Can I pay the fees by challan or at the bank?",
                "Fees are to be paid online on this portal. For challan / offline bank payment, please contact the college office staff."
            ],
            [
                "Which mobile number should I use?",
                "Use your own mobile number that you will keep for the whole course. It becomes your login and all college messages are sent to it."
            ],
            [
                "I cannot log in. What should I do?",
                "Use “Student Login” with the mobile number you registered with. If you still cannot log in, contact the Admission Help Desk."
            ],
            [
                "What photo size is required?",
                "A scanned colour passport-size photo, 45 mm × 35 mm, 72–150 dpi, with a white background. Signature should be scanned on a white background."
            ],
            [
                "I was admitted on the basis of a qualifying exam. When do I pay?",
                "Pay only after you get approval from the college authority."
            ],
            [
                "Where can I get other information about the college?",
                "Visit the official college website mdcollege.in."
            ]
        ],
        "lNote": "For students whose admission is confirmed. User ID is issued after confirmation.",
        "res10": "Opens after SSC (10th) result",
        "res12": "Opens after HSC (12th) result",
        "resG": "Opens after degree result",
        "popTitle": "Admissions Open",
        "popSub": "Online applications are now open for:",
        "lTitle": "Student Login",
        "lUser": "User ID / Mobile No.",
        "lPass": "Password",
        "lForgot": "Forgot password?",
        "lBtn": "Login",
        "lShow": "Show",
        "lHide": "Hide",
        "userPh": "Enter User ID or mobile number",
        "passPh": "Enter password",
        "lReq": "Please enter User ID and password.",
        "tabOld": "Existing Student",
        "o11": "11th Standard (FYJC)",
        "o11tag": "10th Pass",
        "oFY": "First Year Degree",
        "oFYtag": "12th Pass",
        "oPG": "PG / Ph.D.",
        "oPGtag": "Graduate",
        "navHome": "Home",
        "navAdm": "Admission",
        "navNotices": "Notices",
        "navContact": "Contact Us",
        "quick": "Quick Links",
        "admPanel": "Online Admission",
        "board": "Notice Board",
        "latest": "Latest",
        "cEvent": "Event",
        "cDate": "Date",
        "cStatus": "Status",
        "docsReq": "Documents Required",
        "existingRow": "Existing Student Login",
        "existingSub": "Admission confirmed students",
        "procTitle": "Admission Process",
        "procSub": "Select your category to see the step-by-step process.",
        "procNew": "New",
        "procView": "View process",
        "procGoLogin": "Go to Login",
        "procClose": "Close",
        "dtPick": "Date",
        "dtOn": "Events on {d}",
        "dtOnNone": "No event on {d}.",
        "dtMore": "View all dates ({n}) →",
        "tillDate": "Till {d}",
        "lvs_jr": "JC",
        "lvs_sr": "SC",
        "lvs_pg": "PG",
        "lvs_all": "ALL",
        "cl_jr": "Junior College",
        "cl_sr": "Senior College",
        "cl_pg": "Post Graduate",
        "cl_all": "All",
        "autoLast": " — till {d}.",
        "cClass": "Class",
        "dtAll": "All",
        "dtNone": "Dates will be announced soon.",
        "evUp": "UPCOMING",
        "evOn": "ONGOING",
        "evDone": "COMPLETED",
        "nbAllTitle": "All Notices",
        "nbPick": "Archive",
        "nbArch": "Notices for {d}",
        "nbArchNone": "No notice was published on {d}.",
        "nbBack": "← Back to latest",
        "supOpen": "OPEN",
        "supClosed": "CLOSED",
        "nbNone": "No new notice today ({d}). Showing the latest notices.",
        "nbYes": "{n} new notices today ({d}).",
        "nbYes1": "1 new notice today ({d}).",
        "nbAllTxt": "View all notices →",
        "nbLess": "Show less ↑",
        "todayTag": "TODAY",
        "nbEmpty": "No notices at present.",
        "admClosed": "Online admission is currently closed. Admission notifications will appear here once admission opens.",
        "admClosedShort": "Admission closed",
        "fPick": "Select a section above to view the fee structure.",
        "fClasses": "classes",
        "fFrom": "Open fee",
        "navFac": "Faculty & Staff",
        "navAlumni": "Alumni",
        "mHR": "Human Resource",
        "mAwards": "Faculty Awards & Honours",
        "mHol": "Holiday List",
        "mForum": "Faculty Forum",
        "mStaff": "Staff Login",
        "hdIntro": "Select your section and course to see whom to contact.",
        "hdSec": "Section",
        "hdCourse": "Course / Service",
        "hdPick": "— Select —",
        "hdAided": "Aided",
        "hdUnaided": "Unaided",
        "hdOther": "Other services",
        "hdPerson": "Contact person",
        "hdCounter": "Counter",
        "hdPhone": "Phone",
        "hdEmail": "Email",
        "hdTime": "Timing",
        "hdChart": "View full help desk chart",
        "hdFallback": "Contact details for this desk will be updated soon. Please call the college office:",
        "yearLabel": "Academic Year",
        "affiliation": "University of Mumbai",
        "accreditation": "NAAC ‘A’ Grade"
    },
    "mr": {
        "portal": "ऑनलाइन प्रवेश पोर्टल",
        "navFees": "शुल्क",
        "navFaq": "प्रश्नोत्तरे",
        "apply": "अर्ज करा",
        "secure": "फक्त सुरक्षित ऑनलाइन भरणा",
        "datesTitle": "महत्त्वाच्या तारखा",
        "isNew": "नवीन",
        "feesTitle": "शुल्क रचना",
        "search": "अभ्यासक्रम किंवा वर्ग शोधा…",
        "colClass": "वर्ग / विभाग",
        "colOpen": "खुला",
        "colRes": "राखीव",
        "colFree": "फ्रीशिप",
        "noMatch": "जुळणारा वर्ग सापडला नाही. “FYJC”, “B.Com” किंवा “M.Sc” शोधून पहा.",
        "instrTitle": "महत्त्वाच्या सूचना",
        "alert": "शुल्क फक्त ऑनलाइन भरावे. चलन / ऑफलाइन बँक भरण्यासाठी कृपया महाविद्यालय कार्यालयाशी संपर्क साधा.",
        "faqTitle": "नेहमी विचारले जाणारे प्रश्न",
        "helpDesk": "मदत कक्ष",
        "staffTitle": "महाविद्यालय कर्मचारी / प्रशासक",
        "staffSub": "कार्यालयीन कर्मचारी, प्राध्यापक व प्रशासकांसाठी लॉगिन.",
        "staffBtn": "कर्मचारी लॉगिन →",
        "instructions": [
            "प्रवेशासाठी ऑनलाइन अर्ज करणे अनिवार्य आहे.",
            "स्वतःचा मोबाईल नंबर व चालू ई-मेल वापरा — महाविद्यालयाचे सर्व संदेश यावरच येतील.",
            "तुमचा मोबाईल नंबर हाच तुमचा लॉगिन व महत्त्वाचा शैक्षणिक तपशील आहे. तो सुरक्षित ठेवा व बदलू नका.",
            "पात्रता परीक्षेच्या आधारे प्रवेश घेणाऱ्या विद्यार्थ्यांनी शुल्क भरण्यापूर्वी महाविद्यालय प्रशासनाची मंजुरी घ्यावी.",
            "प्रवेश अर्ज, शुल्क पावती व ओळखपत्र यांच्या प्रिंट जपून ठेवा."
        ],
        "docs": [
            "पासपोर्ट आकाराचा रंगीत फोटो — स्कॅन, 45 मिमी × 35 मिमी, 72–150 dpi, पांढरी पार्श्वभूमी",
            "सही — स्कॅन, पांढऱ्या पार्श्वभूमीवर",
            "निवासी / पत्रव्यवहाराचा पत्ता",
            "मागील पात्रता परीक्षेच्या गुणपत्रिका व प्रमाणपत्रे",
            "जात प्रमाणपत्र (लागू असल्यास)"
        ],
        "faq": [
            [
                "शुल्क चलनाने किंवा बँकेत भरता येईल का?",
                "शुल्क या पोर्टलवर ऑनलाइन भरावे. चलन / ऑफलाइन बँक भरण्यासाठी कृपया महाविद्यालय कार्यालयातील कर्मचाऱ्यांशी संपर्क साधा."
            ],
            [
                "कोणता मोबाईल नंबर वापरावा?",
                "संपूर्ण अभ्यासक्रमात तुमच्याकडे राहील असा स्वतःचा मोबाईल नंबर वापरा. तोच तुमचा लॉगिन असेल व महाविद्यालयाचे सर्व संदेश त्यावर येतील."
            ],
            [
                "मला लॉगिन करता येत नाही. काय करावे?",
                "नोंदणी केलेल्या मोबाईल नंबरने “विद्यार्थी लॉगिन” वापरा. तरीही लॉगिन होत नसल्यास प्रवेश मदत कक्षाशी संपर्क साधा."
            ],
            [
                "फोटोचा आकार काय असावा?",
                "स्कॅन केलेला रंगीत पासपोर्ट आकाराचा फोटो, 45 मिमी × 35 मिमी, 72–150 dpi, पांढरी पार्श्वभूमी. सही पांढऱ्या पार्श्वभूमीवर स्कॅन करावी."
            ],
            [
                "पात्रता परीक्षेच्या आधारे प्रवेश मिळाला आहे. शुल्क कधी भरावे?",
                "महाविद्यालय प्रशासनाची मंजुरी मिळाल्यानंतरच शुल्क भरा."
            ],
            [
                "महाविद्यालयाची इतर माहिती कुठे मिळेल?",
                "महाविद्यालयाचे अधिकृत संकेतस्थळ mdcollege.in पहा."
            ]
        ],
        "lNote": "प्रवेश निश्चित झालेल्या विद्यार्थ्यांसाठी. निश्चितीनंतर यूजर आयडी दिला जातो.",
        "res10": "SSC (10वी) निकालानंतर सुरू",
        "res12": "HSC (12वी) निकालानंतर सुरू",
        "resG": "पदवी निकालानंतर सुरू",
        "popTitle": "प्रवेश सुरू",
        "popSub": "यांसाठी ऑनलाइन अर्ज सुरू आहेत:",
        "lTitle": "विद्यार्थी लॉगिन",
        "lUser": "यूजर आयडी / मोबाईल क्र.",
        "lPass": "पासवर्ड",
        "lForgot": "पासवर्ड विसरलात?",
        "lBtn": "लॉगिन",
        "lShow": "दाखवा",
        "lHide": "लपवा",
        "userPh": "यूजर आयडी किंवा मोबाईल नंबर टाका",
        "passPh": "पासवर्ड टाका",
        "lReq": "कृपया यूजर आयडी व पासवर्ड टाका.",
        "tabOld": "सध्याचे विद्यार्थी",
        "o11": "11वी (FYJC)",
        "o11tag": "10वी उत्तीर्ण",
        "oFY": "प्रथम वर्ष पदवी",
        "oFYtag": "12वी उत्तीर्ण",
        "oPG": "पदव्युत्तर / पीएच.डी.",
        "oPGtag": "पदवीधर",
        "navHome": "मुख्यपृष्ठ",
        "navAdm": "प्रवेश",
        "navNotices": "सूचना",
        "navContact": "संपर्क",
        "quick": "महत्त्वाचे दुवे",
        "admPanel": "ऑनलाइन प्रवेश",
        "board": "सूचना फलक",
        "latest": "ताजे",
        "cEvent": "तपशील",
        "cDate": "तारीख",
        "cStatus": "स्थिती",
        "docsReq": "आवश्यक कागदपत्रे",
        "existingRow": "सध्याचे विद्यार्थी लॉगिन",
        "existingSub": "प्रवेश निश्चित विद्यार्थी",
        "procTitle": "प्रवेश प्रक्रिया",
        "procSub": "टप्प्याटप्प्याने प्रक्रिया पाहण्यासाठी तुमची श्रेणी निवडा.",
        "procNew": "नवीन",
        "procView": "प्रक्रिया पहा",
        "procGoLogin": "लॉगिनवर जा",
        "procClose": "बंद करा",
        "dtPick": "तारीख",
        "dtOn": "{d} रोजीचे कार्यक्रम",
        "dtOnNone": "{d} रोजी कोणताही कार्यक्रम नाही.",
        "dtMore": "सर्व तारखा पहा ({n}) →",
        "tillDate": "{d} पर्यंत",
        "lvs_jr": "कनि.",
        "lvs_sr": "वरि.",
        "lvs_pg": "पद.",
        "lvs_all": "सर्व",
        "cl_jr": "कनिष्ठ महाविद्यालय",
        "cl_sr": "वरिष्ठ महाविद्यालय",
        "cl_pg": "पदव्युत्तर",
        "cl_all": "सर्व",
        "autoLast": " — {d} पर्यंत.",
        "cClass": "वर्ग",
        "dtAll": "सर्व",
        "dtNone": "तारखा लवकरच जाहीर होतील.",
        "evUp": "आगामी",
        "evOn": "सुरू",
        "evDone": "पूर्ण",
        "nbAllTitle": "सर्व सूचना",
        "nbPick": "संग्रह",
        "nbArch": "{d} च्या सूचना",
        "nbArchNone": "{d} रोजी कोणतीही सूचना प्रसिद्ध झाली नाही.",
        "nbBack": "← ताज्या सूचनांकडे परत",
        "supOpen": "सुरू",
        "supClosed": "बंद",
        "nbNone": "आज ({d}) कोणतीही नवीन सूचना नाही. ताज्या सूचना दाखवत आहोत.",
        "nbYes": "आज ({d}) {n} नवीन सूचना.",
        "nbYes1": "आज ({d}) 1 नवीन सूचना.",
        "nbAllTxt": "सर्व सूचना पहा →",
        "nbLess": "कमी दाखवा ↑",
        "todayTag": "आज",
        "nbEmpty": "सध्या कोणतीही सूचना नाही.",
        "admClosed": "ऑनलाइन प्रवेश सध्या बंद आहे. प्रवेश सुरू झाल्यावर प्रवेशासंबंधी सूचना येथे दिसतील.",
        "admClosedShort": "प्रवेश बंद",
        "fPick": "शुल्क रचना पाहण्यासाठी वरील विभाग निवडा.",
        "fClasses": "वर्ग",
        "fFrom": "खुला शुल्क",
        "navFac": "प्राध्यापक व कर्मचारी",
        "navAlumni": "माजी विद्यार्थी",
        "mHR": "मनुष्यबळ",
        "mAwards": "प्राध्यापक पुरस्कार व सन्मान",
        "mHol": "सुट्ट्यांची यादी",
        "mForum": "प्राध्यापक मंच",
        "mStaff": "कर्मचारी लॉगिन",
        "hdIntro": "कोणाशी संपर्क साधायचा ते पाहण्यासाठी विभाग व अभ्यासक्रम निवडा.",
        "hdSec": "विभाग",
        "hdCourse": "अभ्यासक्रम / सेवा",
        "hdPick": "— निवडा —",
        "hdAided": "अनुदानित",
        "hdUnaided": "विनाअनुदानित",
        "hdOther": "इतर सेवा",
        "hdPerson": "संपर्क व्यक्ती",
        "hdCounter": "काउंटर",
        "hdPhone": "फोन",
        "hdEmail": "ई-मेल",
        "hdTime": "वेळ",
        "hdChart": "संपूर्ण मदत तक्ता पहा",
        "hdFallback": "या कक्षाचे संपर्क तपशील लवकरच अद्ययावत होतील. कृपया महाविद्यालय कार्यालयाशी संपर्क साधा:",
        "yearLabel": "शैक्षणिक वर्ष",
        "affiliation": "मुंबई विद्यापीठ",
        "accreditation": "NAAC ‘A’ श्रेणी"
    },
    "hi": {
        "portal": "ऑनलाइन प्रवेश पोर्टल",
        "navFees": "शुल्क",
        "navFaq": "प्रश्नोत्तर",
        "apply": "आवेदन करें",
        "secure": "केवल सुरक्षित ऑनलाइन भुगतान",
        "datesTitle": "महत्वपूर्ण तिथियाँ",
        "isNew": "नया",
        "feesTitle": "शुल्क संरचना",
        "search": "पाठ्यक्रम या कक्षा खोजें…",
        "colClass": "कक्षा / विभाग",
        "colOpen": "सामान्य",
        "colRes": "आरक्षित",
        "colFree": "फ्रीशिप",
        "noMatch": "कोई मेल खाती कक्षा नहीं मिली। “FYJC”, “B.Com” या “M.Sc” खोजें।",
        "instrTitle": "महत्वपूर्ण निर्देश",
        "alert": "शुल्क केवल ऑनलाइन भरें। चालान / ऑफलाइन बैंक भुगतान के लिए कृपया कॉलेज कार्यालय से संपर्क करें।",
        "faqTitle": "अक्सर पूछे जाने वाले प्रश्न",
        "helpDesk": "सहायता केंद्र",
        "staffTitle": "कॉलेज स्टाफ / प्रशासक",
        "staffSub": "कार्यालय स्टाफ, प्राध्यापक और प्रशासकों के लिए लॉगिन।",
        "staffBtn": "स्टाफ लॉगिन →",
        "instructions": [
            "प्रवेश के लिए ऑनलाइन आवेदन अनिवार्य है।",
            "अपना मोबाइल नंबर और चालू ई-मेल उपयोग करें — कॉलेज की सभी सूचनाएँ इन्हीं पर भेजी जाएँगी।",
            "आपका मोबाइल नंबर ही आपका लॉगिन और महत्वपूर्ण शैक्षणिक पहचान है। इसे सुरक्षित रखें और न बदलें।",
            "योग्यता परीक्षा के आधार पर प्रवेश लेने वाले छात्र शुल्क भरने से पहले कॉलेज प्रशासन की स्वीकृति लें।",
            "प्रवेश फॉर्म, शुल्क रसीद और पहचान पत्र के प्रिंट संभाल कर रखें।"
        ],
        "docs": [
            "पासपोर्ट साइज़ रंगीन फोटो — स्कैन, 45 मिमी × 35 मिमी, 72–150 dpi, सफ़ेद पृष्ठभूमि",
            "हस्ताक्षर — स्कैन, सफ़ेद पृष्ठभूमि पर",
            "निवास / पत्राचार का पता",
            "पिछली योग्यता परीक्षा के अंकपत्र और प्रमाणपत्र",
            "जाति प्रमाणपत्र (यदि लागू हो)"
        ],
        "faq": [
            [
                "क्या शुल्क चालान से या बैंक में भर सकते हैं?",
                "शुल्क इस पोर्टल पर ऑनलाइन भरें। चालान / ऑफलाइन बैंक भुगतान के लिए कृपया कॉलेज कार्यालय के कर्मचारियों से संपर्क करें।"
            ],
            [
                "कौन सा मोबाइल नंबर उपयोग करें?",
                "अपना स्वयं का मोबाइल नंबर उपयोग करें जो पूरे पाठ्यक्रम में आपके पास रहेगा। यही आपका लॉगिन होगा और कॉलेज की सभी सूचनाएँ इसी पर आएँगी।"
            ],
            [
                "मैं लॉगिन नहीं कर पा रहा/रही हूँ। क्या करूँ?",
                "पंजीकृत मोबाइल नंबर से “छात्र लॉगिन” का उपयोग करें। फिर भी लॉगिन न हो तो प्रवेश सहायता केंद्र से संपर्क करें।"
            ],
            [
                "फोटो का आकार क्या होना चाहिए?",
                "स्कैन किया हुआ रंगीन पासपोर्ट साइज़ फोटो, 45 मिमी × 35 मिमी, 72–150 dpi, सफ़ेद पृष्ठभूमि। हस्ताक्षर सफ़ेद पृष्ठभूमि पर स्कैन करें।"
            ],
            [
                "योग्यता परीक्षा के आधार पर प्रवेश मिला है। शुल्क कब भरें?",
                "कॉलेज प्रशासन की स्वीकृति मिलने के बाद ही शुल्क भरें।"
            ],
            [
                "कॉलेज की अन्य जानकारी कहाँ मिलेगी?",
                "कॉलेज की आधिकारिक वेबसाइट mdcollege.in देखें।"
            ]
        ],
        "lNote": "प्रवेश निश्चित छात्रों के लिए। निश्चित होने के बाद यूजर आईडी दी जाती है।",
        "res10": "SSC (10वीं) परिणाम के बाद शुरू",
        "res12": "HSC (12वीं) परिणाम के बाद शुरू",
        "resG": "डिग्री परिणाम के बाद शुरू",
        "popTitle": "प्रवेश शुरू",
        "popSub": "इनके लिए ऑनलाइन आवेदन शुरू हैं:",
        "lTitle": "छात्र लॉगिन",
        "lUser": "यूजर आईडी / मोबाइल नं.",
        "lPass": "पासवर्ड",
        "lForgot": "पासवर्ड भूल गए?",
        "lBtn": "लॉगिन",
        "lShow": "दिखाएँ",
        "lHide": "छिपाएँ",
        "userPh": "यूजर आईडी या मोबाइल नंबर दर्ज करें",
        "passPh": "पासवर्ड दर्ज करें",
        "lReq": "कृपया यूजर आईडी और पासवर्ड दर्ज करें।",
        "tabOld": "मौजूदा छात्र",
        "o11": "11वीं (FYJC)",
        "o11tag": "10वीं पास",
        "oFY": "प्रथम वर्ष डिग्री",
        "oFYtag": "12वीं पास",
        "oPG": "पीजी / पीएच.डी.",
        "oPGtag": "स्नातक",
        "navHome": "होम",
        "navAdm": "प्रवेश",
        "navNotices": "सूचनाएँ",
        "navContact": "संपर्क करें",
        "quick": "महत्वपूर्ण लिंक",
        "admPanel": "ऑनलाइन प्रवेश",
        "board": "सूचना पट्ट",
        "latest": "नवीनतम",
        "cEvent": "विवरण",
        "cDate": "तिथि",
        "cStatus": "स्थिति",
        "docsReq": "आवश्यक दस्तावेज़",
        "existingRow": "मौजूदा छात्र लॉगिन",
        "existingSub": "प्रवेश निश्चित छात्र",
        "procTitle": "प्रवेश प्रक्रिया",
        "procSub": "चरण-दर-चरण प्रक्रिया देखने के लिए अपनी श्रेणी चुनें।",
        "procNew": "नया",
        "procView": "प्रक्रिया देखें",
        "procGoLogin": "लॉगिन पर जाएँ",
        "procClose": "बंद करें",
        "dtPick": "तिथि",
        "dtOn": "{d} के कार्यक्रम",
        "dtOnNone": "{d} को कोई कार्यक्रम नहीं।",
        "dtMore": "सभी तिथियाँ देखें ({n}) →",
        "tillDate": "{d} तक",
        "lvs_jr": "जू.",
        "lvs_sr": "सी.",
        "lvs_pg": "पीजी",
        "lvs_all": "सभी",
        "cl_jr": "जूनियर कॉलेज",
        "cl_sr": "सीनियर कॉलेज",
        "cl_pg": "स्नातकोत्तर",
        "cl_all": "सभी",
        "autoLast": " — {d} तक।",
        "cClass": "कक्षा",
        "dtAll": "सभी",
        "dtNone": "तिथियाँ जल्द घोषित होंगी।",
        "evUp": "आगामी",
        "evOn": "जारी",
        "evDone": "पूर्ण",
        "nbAllTitle": "सभी सूचनाएँ",
        "nbPick": "संग्रह",
        "nbArch": "{d} की सूचनाएँ",
        "nbArchNone": "{d} को कोई सूचना प्रकाशित नहीं हुई।",
        "nbBack": "← नवीनतम सूचनाओं पर वापस",
        "supOpen": "शुरू",
        "supClosed": "बंद",
        "nbNone": "आज ({d}) कोई नई सूचना नहीं है। नवीनतम सूचनाएँ दिखाई जा रही हैं।",
        "nbYes": "आज ({d}) {n} नई सूचनाएँ।",
        "nbYes1": "आज ({d}) 1 नई सूचना।",
        "nbAllTxt": "सभी सूचनाएँ देखें →",
        "nbLess": "कम दिखाएँ ↑",
        "todayTag": "आज",
        "nbEmpty": "अभी कोई सूचना नहीं है।",
        "admClosed": "ऑनलाइन प्रवेश अभी बंद है। प्रवेश शुरू होने पर प्रवेश संबंधी सूचनाएँ यहाँ दिखाई देंगी।",
        "admClosedShort": "प्रवेश बंद",
        "fPick": "शुल्क संरचना देखने के लिए ऊपर विभाग चुनें।",
        "fClasses": "कक्षाएँ",
        "fFrom": "सामान्य शुल्क",
        "navFac": "फैकल्टी व स्टाफ",
        "navAlumni": "पूर्व छात्र",
        "mHR": "मानव संसाधन",
        "mAwards": "फैकल्टी पुरस्कार व सम्मान",
        "mHol": "अवकाश सूची",
        "mForum": "फैकल्टी फोरम",
        "mStaff": "स्टाफ लॉगिन",
        "hdIntro": "किससे संपर्क करें, यह देखने के लिए विभाग और पाठ्यक्रम चुनें।",
        "hdSec": "विभाग",
        "hdCourse": "पाठ्यक्रम / सेवा",
        "hdPick": "— चुनें —",
        "hdAided": "अनुदानित",
        "hdUnaided": "गैर-अनुदानित",
        "hdOther": "अन्य सेवाएँ",
        "hdPerson": "संपर्क व्यक्ति",
        "hdCounter": "काउंटर",
        "hdPhone": "फ़ोन",
        "hdEmail": "ई-मेल",
        "hdTime": "समय",
        "hdChart": "पूरा सहायता चार्ट देखें",
        "hdFallback": "इस डेस्क का संपर्क विवरण जल्द अपडेट होगा। कृपया कॉलेज कार्यालय से संपर्क करें:",
        "yearLabel": "शैक्षणिक वर्ष",
        "affiliation": "मुंबई विश्वविद्यालय",
        "accreditation": "NAAC ‘A’ ग्रेड"
    }
};

window.PORTAL_PROCESS = {
    "en": {
        "fyjc": [
            [
                "Check eligibility",
                "10th (SSC) passed. Keep your SSC result and marks ready."
            ],
            [
                "Register",
                "When admission opens, register with your own mobile number and email ID."
            ],
            [
                "Pay form fee",
                "Pay the application (form) fee online. The form opens only after this payment."
            ],
            [
                "Fill the form",
                "Enter personal details, address and SSC marks carefully."
            ],
            [
                "Upload documents",
                "Photo, signature, SSC mark sheet & certificates, caste certificate (if applicable)."
            ],
            [
                "Scrutiny & approval",
                "College staff check your form and documents. You are informed once approved."
            ],
            [
                "Pay admission fees online",
                "After approval, pay the admission fees online only."
            ],
            [
                "Print & confirm",
                "Print the form and fee receipt. Your User ID is issued after admission is confirmed."
            ]
        ],
        "fy": [
            [
                "Check eligibility",
                "12th (HSC) passed. Keep your HSC result and marks ready."
            ],
            [
                "Register",
                "When admission opens, register with your own mobile number and email ID."
            ],
            [
                "Pay form fee",
                "Pay the application (form) fee online. The form opens only after this payment."
            ],
            [
                "Fill the form",
                "Enter personal details, address and HSC marks carefully."
            ],
            [
                "Upload documents",
                "Photo, signature, HSC mark sheet & certificates, caste certificate (if applicable)."
            ],
            [
                "Scrutiny & approval",
                "College staff check your form and documents. You are informed once approved."
            ],
            [
                "Pay admission fees online",
                "After approval, pay the admission fees online only."
            ],
            [
                "Print & confirm",
                "Print the form and fee receipt. Your User ID is issued after admission is confirmed."
            ]
        ],
        "pg": [
            [
                "Check eligibility",
                "Graduate (degree passed). Keep your degree results and marks ready."
            ],
            [
                "Register",
                "When admission opens, register with your own mobile number and email ID."
            ],
            [
                "Pay form fee",
                "Pay the application (form) fee online. The form opens only after this payment."
            ],
            [
                "Fill the form",
                "Enter personal details, address and degree marks carefully."
            ],
            [
                "Upload documents",
                "Photo, signature, degree mark sheets & certificates, caste certificate (if applicable)."
            ],
            [
                "Scrutiny & approval",
                "College staff check your form and documents. You are informed once approved."
            ],
            [
                "Pay admission fees online",
                "After approval, pay the admission fees online only."
            ],
            [
                "Print & confirm",
                "Print the form and fee receipt. Your User ID is issued after admission is confirmed."
            ]
        ],
        "existing": [
            [
                "Pass your current year",
                "After your result is declared and you have passed, you can apply for the next year."
            ],
            [
                "Login",
                "Log in with your existing User ID and password."
            ],
            [
                "Pay form fee",
                "Pay the form fee online. The form opens only after this payment."
            ],
            [
                "Fill form & select subjects",
                "Check your details and select your subjects for the next year."
            ],
            [
                "Staff & admin approval",
                "College staff and admin verify your form and subjects."
            ],
            [
                "Pay admission fees online",
                "After approval, pay the admission fees online only."
            ],
            [
                "Download",
                "Download your fee receipt and ID card."
            ]
        ]
    },
    "mr": {
        "fyjc": [
            [
                "पात्रता तपासा",
                "10वी (SSC) उत्तीर्ण. तुमचा SSC निकाल व गुण तयार ठेवा."
            ],
            [
                "नोंदणी करा",
                "प्रवेश सुरू झाल्यावर स्वतःचा मोबाईल नंबर व ई-मेल वापरून नोंदणी करा."
            ],
            [
                "अर्ज शुल्क भरा",
                "अर्ज (फॉर्म) शुल्क ऑनलाइन भरा. हे भरल्यानंतरच अर्ज भरता येतो."
            ],
            [
                "अर्ज भरा",
                "वैयक्तिक तपशील, पत्ता व SSC गुण काळजीपूर्वक भरा."
            ],
            [
                "कागदपत्रे अपलोड करा",
                "फोटो, सही, SSC गुणपत्रिका व प्रमाणपत्रे, जात प्रमाणपत्र (लागू असल्यास)."
            ],
            [
                "छाननी व मंजुरी",
                "महाविद्यालय कर्मचारी तुमचा अर्ज व कागदपत्रे तपासतात. मंजुरी मिळाल्यावर कळवले जाते."
            ],
            [
                "प्रवेश शुल्क ऑनलाइन भरा",
                "मंजुरीनंतर प्रवेश शुल्क फक्त ऑनलाइन भरा."
            ],
            [
                "प्रिंट व निश्चिती",
                "अर्ज व शुल्क पावतीची प्रिंट घ्या. प्रवेश निश्चित झाल्यानंतर यूजर आयडी दिला जातो."
            ]
        ],
        "fy": [
            [
                "पात्रता तपासा",
                "12वी (HSC) उत्तीर्ण. तुमचा HSC निकाल व गुण तयार ठेवा."
            ],
            [
                "नोंदणी करा",
                "प्रवेश सुरू झाल्यावर स्वतःचा मोबाईल नंबर व ई-मेल वापरून नोंदणी करा."
            ],
            [
                "अर्ज शुल्क भरा",
                "अर्ज (फॉर्म) शुल्क ऑनलाइन भरा. हे भरल्यानंतरच अर्ज भरता येतो."
            ],
            [
                "अर्ज भरा",
                "वैयक्तिक तपशील, पत्ता व HSC गुण काळजीपूर्वक भरा."
            ],
            [
                "कागदपत्रे अपलोड करा",
                "फोटो, सही, HSC गुणपत्रिका व प्रमाणपत्रे, जात प्रमाणपत्र (लागू असल्यास)."
            ],
            [
                "छाननी व मंजुरी",
                "महाविद्यालय कर्मचारी तुमचा अर्ज व कागदपत्रे तपासतात. मंजुरी मिळाल्यावर कळवले जाते."
            ],
            [
                "प्रवेश शुल्क ऑनलाइन भरा",
                "मंजुरीनंतर प्रवेश शुल्क फक्त ऑनलाइन भरा."
            ],
            [
                "प्रिंट व निश्चिती",
                "अर्ज व शुल्क पावतीची प्रिंट घ्या. प्रवेश निश्चित झाल्यानंतर यूजर आयडी दिला जातो."
            ]
        ],
        "pg": [
            [
                "पात्रता तपासा",
                "पदवी उत्तीर्ण. तुमचे पदवीचे निकाल व गुण तयार ठेवा."
            ],
            [
                "नोंदणी करा",
                "प्रवेश सुरू झाल्यावर स्वतःचा मोबाईल नंबर व ई-मेल वापरून नोंदणी करा."
            ],
            [
                "अर्ज शुल्क भरा",
                "अर्ज (फॉर्म) शुल्क ऑनलाइन भरा. हे भरल्यानंतरच अर्ज भरता येतो."
            ],
            [
                "अर्ज भरा",
                "वैयक्तिक तपशील, पत्ता व पदवीचे गुण काळजीपूर्वक भरा."
            ],
            [
                "कागदपत्रे अपलोड करा",
                "फोटो, सही, पदवी गुणपत्रिका व प्रमाणपत्रे, जात प्रमाणपत्र (लागू असल्यास)."
            ],
            [
                "छाननी व मंजुरी",
                "महाविद्यालय कर्मचारी तुमचा अर्ज व कागदपत्रे तपासतात. मंजुरी मिळाल्यावर कळवले जाते."
            ],
            [
                "प्रवेश शुल्क ऑनलाइन भरा",
                "मंजुरीनंतर प्रवेश शुल्क फक्त ऑनलाइन भरा."
            ],
            [
                "प्रिंट व निश्चिती",
                "अर्ज व शुल्क पावतीची प्रिंट घ्या. प्रवेश निश्चित झाल्यानंतर यूजर आयडी दिला जातो."
            ]
        ],
        "existing": [
            [
                "चालू वर्ष उत्तीर्ण व्हा",
                "निकाल जाहीर होऊन तुम्ही उत्तीर्ण झाल्यानंतर पुढील वर्षासाठी अर्ज करू शकता."
            ],
            [
                "लॉगिन करा",
                "तुमच्या सध्याच्या यूजर आयडी व पासवर्डने लॉगिन करा."
            ],
            [
                "अर्ज शुल्क भरा",
                "अर्ज शुल्क ऑनलाइन भरा. हे भरल्यानंतरच अर्ज भरता येतो."
            ],
            [
                "अर्ज भरा व विषय निवडा",
                "तुमचे तपशील तपासा आणि पुढील वर्षाचे विषय निवडा."
            ],
            [
                "कर्मचारी व प्रशासन मंजुरी",
                "महाविद्यालय कर्मचारी व प्रशासन तुमचा अर्ज व विषय तपासतात."
            ],
            [
                "प्रवेश शुल्क ऑनलाइन भरा",
                "मंजुरीनंतर प्रवेश शुल्क फक्त ऑनलाइन भरा."
            ],
            [
                "डाउनलोड करा",
                "शुल्क पावती व ओळखपत्र डाउनलोड करा."
            ]
        ]
    },
    "hi": {
        "fyjc": [
            [
                "पात्रता जाँचें",
                "10वीं (SSC) पास। अपना SSC परिणाम और अंक तैयार रखें।"
            ],
            [
                "पंजीकरण करें",
                "प्रवेश शुरू होने पर अपने मोबाइल नंबर और ई-मेल से पंजीकरण करें।"
            ],
            [
                "फॉर्म शुल्क भरें",
                "आवेदन (फॉर्म) शुल्क ऑनलाइन भरें। इसके बाद ही फॉर्म भरा जा सकता है।"
            ],
            [
                "फॉर्म भरें",
                "व्यक्तिगत विवरण, पता और SSC अंक ध्यान से भरें।"
            ],
            [
                "दस्तावेज़ अपलोड करें",
                "फोटो, हस्ताक्षर, SSC अंकपत्र व प्रमाणपत्र, जाति प्रमाणपत्र (यदि लागू हो)।"
            ],
            [
                "जाँच व स्वीकृति",
                "कॉलेज स्टाफ आपका फॉर्म और दस्तावेज़ जाँचता है। स्वीकृति मिलने पर सूचित किया जाता है।"
            ],
            [
                "प्रवेश शुल्क ऑनलाइन भरें",
                "स्वीकृति के बाद प्रवेश शुल्क केवल ऑनलाइन भरें।"
            ],
            [
                "प्रिंट व पुष्टि",
                "फॉर्म और शुल्क रसीद का प्रिंट लें। प्रवेश निश्चित होने के बाद यूजर आईडी दी जाती है।"
            ]
        ],
        "fy": [
            [
                "पात्रता जाँचें",
                "12वीं (HSC) पास। अपना HSC परिणाम और अंक तैयार रखें।"
            ],
            [
                "पंजीकरण करें",
                "प्रवेश शुरू होने पर अपने मोबाइल नंबर और ई-मेल से पंजीकरण करें।"
            ],
            [
                "फॉर्म शुल्क भरें",
                "आवेदन (फॉर्म) शुल्क ऑनलाइन भरें। इसके बाद ही फॉर्म भरा जा सकता है।"
            ],
            [
                "फॉर्म भरें",
                "व्यक्तिगत विवरण, पता और HSC अंक ध्यान से भरें।"
            ],
            [
                "दस्तावेज़ अपलोड करें",
                "फोटो, हस्ताक्षर, HSC अंकपत्र व प्रमाणपत्र, जाति प्रमाणपत्र (यदि लागू हो)।"
            ],
            [
                "जाँच व स्वीकृति",
                "कॉलेज स्टाफ आपका फॉर्म और दस्तावेज़ जाँचता है। स्वीकृति मिलने पर सूचित किया जाता है।"
            ],
            [
                "प्रवेश शुल्क ऑनलाइन भरें",
                "स्वीकृति के बाद प्रवेश शुल्क केवल ऑनलाइन भरें।"
            ],
            [
                "प्रिंट व पुष्टि",
                "फॉर्म और शुल्क रसीद का प्रिंट लें। प्रवेश निश्चित होने के बाद यूजर आईडी दी जाती है।"
            ]
        ],
        "pg": [
            [
                "पात्रता जाँचें",
                "स्नातक (डिग्री पास)। अपनी डिग्री के परिणाम और अंक तैयार रखें।"
            ],
            [
                "पंजीकरण करें",
                "प्रवेश शुरू होने पर अपने मोबाइल नंबर और ई-मेल से पंजीकरण करें।"
            ],
            [
                "फॉर्म शुल्क भरें",
                "आवेदन (फॉर्म) शुल्क ऑनलाइन भरें। इसके बाद ही फॉर्म भरा जा सकता है।"
            ],
            [
                "फॉर्म भरें",
                "व्यक्तिगत विवरण, पता और डिग्री के अंक ध्यान से भरें।"
            ],
            [
                "दस्तावेज़ अपलोड करें",
                "फोटो, हस्ताक्षर, डिग्री अंकपत्र व प्रमाणपत्र, जाति प्रमाणपत्र (यदि लागू हो)।"
            ],
            [
                "जाँच व स्वीकृति",
                "कॉलेज स्टाफ आपका फॉर्म और दस्तावेज़ जाँचता है। स्वीकृति मिलने पर सूचित किया जाता है।"
            ],
            [
                "प्रवेश शुल्क ऑनलाइन भरें",
                "स्वीकृति के बाद प्रवेश शुल्क केवल ऑनलाइन भरें।"
            ],
            [
                "प्रिंट व पुष्टि",
                "फॉर्म और शुल्क रसीद का प्रिंट लें। प्रवेश निश्चित होने के बाद यूजर आईडी दी जाती है।"
            ]
        ],
        "existing": [
            [
                "चालू वर्ष उत्तीर्ण करें",
                "परिणाम घोषित होने और उत्तीर्ण होने के बाद आप अगले वर्ष के लिए आवेदन कर सकते हैं।"
            ],
            [
                "लॉगिन करें",
                "अपनी मौजूदा यूजर आईडी और पासवर्ड से लॉगिन करें।"
            ],
            [
                "फॉर्म शुल्क भरें",
                "फॉर्म शुल्क ऑनलाइन भरें। इसके बाद ही फॉर्म भरा जा सकता है।"
            ],
            [
                "फॉर्म भरें व विषय चुनें",
                "अपना विवरण जाँचें और अगले वर्ष के विषय चुनें।"
            ],
            [
                "स्टाफ व प्रशासन स्वीकृति",
                "कॉलेज स्टाफ और प्रशासन आपका फॉर्म और विषय जाँचते हैं।"
            ],
            [
                "प्रवेश शुल्क ऑनलाइन भरें",
                "स्वीकृति के बाद प्रवेश शुल्क केवल ऑनलाइन भरें।"
            ],
            [
                "डाउनलोड करें",
                "शुल्क रसीद और पहचान पत्र डाउनलोड करें।"
            ]
        ]
    }
};
