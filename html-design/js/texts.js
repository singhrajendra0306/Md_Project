/* ========================================================================
 MD College Admission Portal - TEXTS in 3 languages (en / mr / hi)
 Every label on the page in English, Marathi and Hindi, plus the
 step-by-step admission process guides (PROC).
 To change a word: find it under "en", then change the SAME key under "mr" and "hi".
 Never rename a key (the name before the colon) - the page looks text up by that name.
 Laravel: becomes public/js/portal-lang.js
======================================================================== */

/* ---------- Text in 3 languages ---------- */
const T = {
  en:{
    portal:"Online Admission Portal", navDates:"Dates", navHow:"How to Apply", navFees:"Fees", navFaq:"FAQ", navHelp:"Help",
    pill:"ADMISSIONS OPEN", h1a:"Your admission,", h1b:"now 100% online",
    lead:"Apply for Junior College, Degree, PG and Ph.D. programmes from your phone — register, upload documents and pay fees in minutes.",
    apply:"Apply Now", viewFees:"View Fees", login:"Student Login", newReg:"New Registration",
    loginText:"Already registered? Log in with your mobile number to continue your form, pay fees or download your receipt.",
    secure:"Secure online payment only", year:"Academic Year 2026-27", datesNotices:"Dates & Notices",
    datesTitle:"Important Dates", noticesTitle:"Latest Notices", tba:"To be announced", openNow:"Open now",
    st_open:"OPEN", st_soon:"UPCOMING", st_closed:"CLOSED", isNew:"NEW",
    howTitle:"Apply in 4 simple steps", howSub:"Takes about 15 minutes. Keep your documents ready before you start.",
    feesTitle:"Fee Structure", feesSub:"Pick your section, or search your class (e.g. FYJC, B.Com, BAMMC).", search:"Search course or class…",
    colClass:"Class / Section", colOpen:"Open", colRes:"Reserved", colFree:"Freeship", noMatch:"No matching class. Try “FYJC”, “B.Com” or “M.Sc”.",
    instrTitle:"Important Instructions", alert:"Fees are to be paid ONLINE only. For challan / offline bank payment, please contact the college office.",
    docsTitle:"Keep These Ready", faqTitle:"Frequently Asked Questions",
    helpDesk:"Help Desk", tapEnlarge:"Tap the image to enlarge.", helpTitle:"Need help?", helpSub:"Our admission help desk is here for you.",
    lAddr:"Address", lPhone:"Phone", lEmail:"Email", lHours:"Office hours", lWeb:"College website",
    waBtn:"Chat on WhatsApp", callBtn:"Call Help Desk", fabWa:"WhatsApp Help", fabCall:"Call Help",
    staffTitle:"College Staff / Administrator", staffSub:"Login for office staff, faculty and administrators.", staffBtn:"Staff Login →",
    q1t:"New Admission", q1s:"Register & fill your online form", q2t:"Student Login", q2s:"Continue form, pay fees, print receipt", q3t:"Fee Structure", q3s:"Check fees for your class", q4t:"Help & FAQ", q4s:"Answers, contacts & WhatsApp",
    appHome:"Home", appFees:"Fees", appApply:"Apply", appHelp:"Help", appLogin:"Login",
    chips:["Junior College","Degree","PG & Ph.D.","NAAC ‘A’ Grade","University of Mumbai"],
    steps:[["Register","Sign up with your own mobile number and a working email ID."],["Fill the Form","Enter personal, address and previous exam details carefully."],["Upload Documents","Upload your photo, signature, mark sheets and certificates."],["Pay Online & Print","Pay fees online after approval. Print form, receipt and ID card."]],
    instructions:["Online application is compulsory for obtaining admission.","Use your own mobile number and a working email ID — all college communication is sent there.","Your mobile number is your login and an important academic credential. Keep it safe and do not change it.","Students admitted on the basis of a qualifying exam must get approval from the college authority before paying fees.","Keep printouts of the admission form, fee receipt and ID card for future reference."],
    docs:["Passport-size colour photo — scanned, 45 mm × 35 mm, 72–150 dpi, white background","Signature — scanned, on white background","Residential / communication address","Mark sheets & certificates of the last qualifying exam","Caste certificate (if applicable)"],
    faq:[["Can I pay the fees by challan or at the bank?","Fees are to be paid online on this portal. For challan / offline bank payment, please contact the college office staff."],
         ["Which mobile number should I use?","Use your own mobile number that you will keep for the whole course. It becomes your login and all college messages are sent to it."],
         ["I cannot log in. What should I do?","Use “Student Login” with the mobile number you registered with. If you still cannot log in, contact the Admission Help Desk."],
         ["What photo size is required?","A scanned colour passport-size photo, 45 mm × 35 mm, 72–150 dpi, with a white background. Signature should be scanned on a white background."],
         ["I was admitted on the basis of a qualifying exam. When do I pay?","Pay only after you get approval from the college authority."],
         ["Where can I get other information about the college?","Visit the official college website mdcollege.in."]]
  },
  mr:{
    portal:"ऑनलाइन प्रवेश पोर्टल", navDates:"तारखा", navHow:"अर्ज कसा करावा", navFees:"शुल्क", navFaq:"प्रश्नोत्तरे", navHelp:"मदत",
    pill:"प्रवेश सुरू", h1a:"तुमचा प्रवेश,", h1b:"आता 100% ऑनलाइन",
    lead:"कनिष्ठ महाविद्यालय, पदवी, पदव्युत्तर व पीएच.डी. अभ्यासक्रमांसाठी मोबाईलवरून अर्ज करा — नोंदणी, कागदपत्रे अपलोड व शुल्क भरणा काही मिनिटांत.",
    apply:"आता अर्ज करा", viewFees:"शुल्क पहा", login:"विद्यार्थी लॉगिन", newReg:"नवीन नोंदणी",
    loginText:"आधीच नोंदणी केली आहे? अर्ज पूर्ण करण्यासाठी, शुल्क भरण्यासाठी किंवा पावती डाउनलोड करण्यासाठी मोबाईल नंबरने लॉगिन करा.",
    secure:"फक्त सुरक्षित ऑनलाइन भरणा", year:"शैक्षणिक वर्ष 2026-27", datesNotices:"तारखा व सूचना",
    datesTitle:"महत्त्वाच्या तारखा", noticesTitle:"ताज्या सूचना", tba:"लवकरच जाहीर होईल", openNow:"सुरू आहे",
    st_open:"सुरू", st_soon:"आगामी", st_closed:"बंद", isNew:"नवीन",
    howTitle:"4 सोप्या पायऱ्यांत अर्ज करा", howSub:"सुमारे 15 मिनिटे लागतात. सुरुवात करण्यापूर्वी कागदपत्रे तयार ठेवा.",
    feesTitle:"शुल्क रचना", feesSub:"तुमचा विभाग निवडा किंवा वर्ग शोधा (उदा. FYJC, B.Com, BAMMC).", search:"अभ्यासक्रम किंवा वर्ग शोधा…",
    colClass:"वर्ग / विभाग", colOpen:"खुला", colRes:"राखीव", colFree:"फ्रीशिप", noMatch:"जुळणारा वर्ग सापडला नाही. “FYJC”, “B.Com” किंवा “M.Sc” शोधून पहा.",
    instrTitle:"महत्त्वाच्या सूचना", alert:"शुल्क फक्त ऑनलाइन भरावे. चलन / ऑफलाइन बँक भरण्यासाठी कृपया महाविद्यालय कार्यालयाशी संपर्क साधा.",
    docsTitle:"ही कागदपत्रे तयार ठेवा", faqTitle:"नेहमी विचारले जाणारे प्रश्न",
    helpDesk:"मदत कक्ष", tapEnlarge:"मोठे पाहण्यासाठी चित्रावर टॅप करा.", helpTitle:"मदत हवी आहे?", helpSub:"आमचा प्रवेश मदत कक्ष तुमच्या मदतीसाठी आहे.",
    lAddr:"पत्ता", lPhone:"फोन", lEmail:"ई-मेल", lHours:"कार्यालयीन वेळ", lWeb:"महाविद्यालय संकेतस्थळ",
    waBtn:"व्हॉट्सॲपवर चॅट करा", callBtn:"मदत कक्षाला कॉल करा", fabWa:"व्हॉट्सॲप मदत", fabCall:"कॉल करा",
    staffTitle:"महाविद्यालय कर्मचारी / प्रशासक", staffSub:"कार्यालयीन कर्मचारी, प्राध्यापक व प्रशासकांसाठी लॉगिन.", staffBtn:"कर्मचारी लॉगिन →",
    q1t:"नवीन प्रवेश", q1s:"नोंदणी करून ऑनलाइन अर्ज भरा", q2t:"विद्यार्थी लॉगिन", q2s:"अर्ज, शुल्क भरणा, पावती", q3t:"शुल्क रचना", q3s:"तुमच्या वर्गाचे शुल्क पहा", q4t:"मदत व प्रश्नोत्तरे", q4s:"उत्तरे, संपर्क व व्हॉट्सॲप",
    appHome:"होम", appFees:"शुल्क", appApply:"अर्ज", appHelp:"मदत", appLogin:"लॉगिन",
    chips:["कनिष्ठ महाविद्यालय","पदवी","पदव्युत्तर व पीएच.डी.","NAAC ‘A’ श्रेणी","मुंबई विद्यापीठ"],
    steps:[["नोंदणी करा","स्वतःचा मोबाईल नंबर व चालू ई-मेल वापरून नोंदणी करा."],["अर्ज भरा","वैयक्तिक, पत्ता व मागील परीक्षेचे तपशील काळजीपूर्वक भरा."],["कागदपत्रे अपलोड करा","फोटो, सही, गुणपत्रिका व प्रमाणपत्रे अपलोड करा."],["ऑनलाइन शुल्क भरा व प्रिंट घ्या","मंजुरीनंतर शुल्क ऑनलाइन भरा. अर्ज, पावती व ओळखपत्राची प्रिंट घ्या."]],
    instructions:["प्रवेशासाठी ऑनलाइन अर्ज करणे अनिवार्य आहे.","स्वतःचा मोबाईल नंबर व चालू ई-मेल वापरा — महाविद्यालयाचे सर्व संदेश यावरच येतील.","तुमचा मोबाईल नंबर हाच तुमचा लॉगिन व महत्त्वाचा शैक्षणिक तपशील आहे. तो सुरक्षित ठेवा व बदलू नका.","पात्रता परीक्षेच्या आधारे प्रवेश घेणाऱ्या विद्यार्थ्यांनी शुल्क भरण्यापूर्वी महाविद्यालय प्रशासनाची मंजुरी घ्यावी.","प्रवेश अर्ज, शुल्क पावती व ओळखपत्र यांच्या प्रिंट जपून ठेवा."],
    docs:["पासपोर्ट आकाराचा रंगीत फोटो — स्कॅन, 45 मिमी × 35 मिमी, 72–150 dpi, पांढरी पार्श्वभूमी","सही — स्कॅन, पांढऱ्या पार्श्वभूमीवर","निवासी / पत्रव्यवहाराचा पत्ता","मागील पात्रता परीक्षेच्या गुणपत्रिका व प्रमाणपत्रे","जात प्रमाणपत्र (लागू असल्यास)"],
    faq:[["शुल्क चलनाने किंवा बँकेत भरता येईल का?","शुल्क या पोर्टलवर ऑनलाइन भरावे. चलन / ऑफलाइन बँक भरण्यासाठी कृपया महाविद्यालय कार्यालयातील कर्मचाऱ्यांशी संपर्क साधा."],
         ["कोणता मोबाईल नंबर वापरावा?","संपूर्ण अभ्यासक्रमात तुमच्याकडे राहील असा स्वतःचा मोबाईल नंबर वापरा. तोच तुमचा लॉगिन असेल व महाविद्यालयाचे सर्व संदेश त्यावर येतील."],
         ["मला लॉगिन करता येत नाही. काय करावे?","नोंदणी केलेल्या मोबाईल नंबरने “विद्यार्थी लॉगिन” वापरा. तरीही लॉगिन होत नसल्यास प्रवेश मदत कक्षाशी संपर्क साधा."],
         ["फोटोचा आकार काय असावा?","स्कॅन केलेला रंगीत पासपोर्ट आकाराचा फोटो, 45 मिमी × 35 मिमी, 72–150 dpi, पांढरी पार्श्वभूमी. सही पांढऱ्या पार्श्वभूमीवर स्कॅन करावी."],
         ["पात्रता परीक्षेच्या आधारे प्रवेश मिळाला आहे. शुल्क कधी भरावे?","महाविद्यालय प्रशासनाची मंजुरी मिळाल्यानंतरच शुल्क भरा."],
         ["महाविद्यालयाची इतर माहिती कुठे मिळेल?","महाविद्यालयाचे अधिकृत संकेतस्थळ mdcollege.in पहा."]]
  },
  hi:{
    portal:"ऑनलाइन प्रवेश पोर्टल", navDates:"तिथियाँ", navHow:"आवेदन कैसे करें", navFees:"शुल्क", navFaq:"प्रश्नोत्तर", navHelp:"मदद",
    pill:"प्रवेश प्रारंभ", h1a:"आपका प्रवेश,", h1b:"अब 100% ऑनलाइन",
    lead:"जूनियर कॉलेज, डिग्री, पीजी और पीएच.डी. पाठ्यक्रमों के लिए मोबाइल से आवेदन करें — पंजीकरण, दस्तावेज़ अपलोड और शुल्क भुगतान कुछ ही मिनटों में।",
    apply:"अभी आवेदन करें", viewFees:"शुल्क देखें", login:"छात्र लॉगिन", newReg:"नया पंजीकरण",
    loginText:"पहले से पंजीकृत हैं? फॉर्म पूरा करने, शुल्क भरने या रसीद डाउनलोड करने के लिए अपने मोबाइल नंबर से लॉगिन करें।",
    secure:"केवल सुरक्षित ऑनलाइन भुगतान", year:"शैक्षणिक वर्ष 2026-27", datesNotices:"तिथियाँ व सूचनाएँ",
    datesTitle:"महत्वपूर्ण तिथियाँ", noticesTitle:"नवीनतम सूचनाएँ", tba:"जल्द घोषित होगा", openNow:"अभी शुरू है",
    st_open:"शुरू", st_soon:"आगामी", st_closed:"बंद", isNew:"नया",
    howTitle:"4 आसान चरणों में आवेदन करें", howSub:"लगभग 15 मिनट लगते हैं। शुरू करने से पहले दस्तावेज़ तैयार रखें।",
    feesTitle:"शुल्क संरचना", feesSub:"अपना विभाग चुनें या कक्षा खोजें (जैसे FYJC, B.Com, BAMMC)।", search:"पाठ्यक्रम या कक्षा खोजें…",
    colClass:"कक्षा / विभाग", colOpen:"सामान्य", colRes:"आरक्षित", colFree:"फ्रीशिप", noMatch:"कोई मेल खाती कक्षा नहीं मिली। “FYJC”, “B.Com” या “M.Sc” खोजें।",
    instrTitle:"महत्वपूर्ण निर्देश", alert:"शुल्क केवल ऑनलाइन भरें। चालान / ऑफलाइन बैंक भुगतान के लिए कृपया कॉलेज कार्यालय से संपर्क करें।",
    docsTitle:"ये दस्तावेज़ तैयार रखें", faqTitle:"अक्सर पूछे जाने वाले प्रश्न",
    helpDesk:"सहायता केंद्र", tapEnlarge:"बड़ा देखने के लिए चित्र पर टैप करें।", helpTitle:"मदद चाहिए?", helpSub:"हमारा प्रवेश सहायता केंद्र आपकी मदद के लिए है।",
    lAddr:"पता", lPhone:"फ़ोन", lEmail:"ई-मेल", lHours:"कार्यालय समय", lWeb:"कॉलेज वेबसाइट",
    waBtn:"व्हाट्सऐप पर चैट करें", callBtn:"सहायता केंद्र को कॉल करें", fabWa:"व्हाट्सऐप मदद", fabCall:"कॉल करें",
    staffTitle:"कॉलेज स्टाफ / प्रशासक", staffSub:"कार्यालय स्टाफ, प्राध्यापक और प्रशासकों के लिए लॉगिन।", staffBtn:"स्टाफ लॉगिन →",
    q1t:"नया प्रवेश", q1s:"पंजीकरण कर ऑनलाइन फॉर्म भरें", q2t:"छात्र लॉगिन", q2s:"फॉर्म, शुल्क भुगतान, रसीद", q3t:"शुल्क संरचना", q3s:"अपनी कक्षा का शुल्क देखें", q4t:"मदद व प्रश्नोत्तर", q4s:"उत्तर, संपर्क व व्हाट्सऐप",
    appHome:"होम", appFees:"शुल्क", appApply:"आवेदन", appHelp:"मदद", appLogin:"लॉगिन",
    chips:["जूनियर कॉलेज","डिग्री","पीजी व पीएच.डी.","NAAC ‘A’ ग्रेड","मुंबई विश्वविद्यालय"],
    steps:[["पंजीकरण करें","अपने मोबाइल नंबर और चालू ई-मेल से पंजीकरण करें।"],["फॉर्म भरें","व्यक्तिगत, पता और पिछली परीक्षा का विवरण ध्यान से भरें।"],["दस्तावेज़ अपलोड करें","फोटो, हस्ताक्षर, अंकपत्र और प्रमाणपत्र अपलोड करें।"],["ऑनलाइन शुल्क भरें और प्रिंट लें","स्वीकृति के बाद शुल्क ऑनलाइन भरें। फॉर्म, रसीद और पहचान पत्र का प्रिंट लें।"]],
    instructions:["प्रवेश के लिए ऑनलाइन आवेदन अनिवार्य है।","अपना मोबाइल नंबर और चालू ई-मेल उपयोग करें — कॉलेज की सभी सूचनाएँ इन्हीं पर भेजी जाएँगी।","आपका मोबाइल नंबर ही आपका लॉगिन और महत्वपूर्ण शैक्षणिक पहचान है। इसे सुरक्षित रखें और न बदलें।","योग्यता परीक्षा के आधार पर प्रवेश लेने वाले छात्र शुल्क भरने से पहले कॉलेज प्रशासन की स्वीकृति लें।","प्रवेश फॉर्म, शुल्क रसीद और पहचान पत्र के प्रिंट संभाल कर रखें।"],
    docs:["पासपोर्ट साइज़ रंगीन फोटो — स्कैन, 45 मिमी × 35 मिमी, 72–150 dpi, सफ़ेद पृष्ठभूमि","हस्ताक्षर — स्कैन, सफ़ेद पृष्ठभूमि पर","निवास / पत्राचार का पता","पिछली योग्यता परीक्षा के अंकपत्र और प्रमाणपत्र","जाति प्रमाणपत्र (यदि लागू हो)"],
    faq:[["क्या शुल्क चालान से या बैंक में भर सकते हैं?","शुल्क इस पोर्टल पर ऑनलाइन भरें। चालान / ऑफलाइन बैंक भुगतान के लिए कृपया कॉलेज कार्यालय के कर्मचारियों से संपर्क करें।"],
         ["कौन सा मोबाइल नंबर उपयोग करें?","अपना स्वयं का मोबाइल नंबर उपयोग करें जो पूरे पाठ्यक्रम में आपके पास रहेगा। यही आपका लॉगिन होगा और कॉलेज की सभी सूचनाएँ इसी पर आएँगी।"],
         ["मैं लॉगिन नहीं कर पा रहा/रही हूँ। क्या करूँ?","पंजीकृत मोबाइल नंबर से “छात्र लॉगिन” का उपयोग करें। फिर भी लॉगिन न हो तो प्रवेश सहायता केंद्र से संपर्क करें।"],
         ["फोटो का आकार क्या होना चाहिए?","स्कैन किया हुआ रंगीन पासपोर्ट साइज़ फोटो, 45 मिमी × 35 मिमी, 72–150 dpi, सफ़ेद पृष्ठभूमि। हस्ताक्षर सफ़ेद पृष्ठभूमि पर स्कैन करें।"],
         ["योग्यता परीक्षा के आधार पर प्रवेश मिला है। शुल्क कब भरें?","कॉलेज प्रशासन की स्वीकृति मिलने के बाद ही शुल्क भरें।"],
         ["कॉलेज की अन्य जानकारी कहाँ मिलेगी?","कॉलेज की आधिकारिक वेबसाइट mdcollege.in देखें।"]]
  }
};

/* ---------- Extra text: entry paths (new vs existing students) ---------- */
const T2 = {
  en:{ pillSoon:"Admissions {y} · Opens after results", lNote:"For students whose admission is confirmed. User ID is issued after confirmation.", res10:"Opens after SSC (10th) result", res12:"Opens after HSC (12th) result", resG:"Opens after degree result", stOpen:"Open · Last date", stClosed:"Closed", notOpen:"Not open yet", popTitle:"Admissions Open", popSub:"Online applications are now open for:", lNewQ2:"New admission?", lApply:"Apply now", lTitle:"Student Login", lUser:"User ID / Mobile No.", lPass:"Password", lForgot:"Forgot password?", lBtn:"Login", lOr:"or", lNewQ:"New student? (10th / 12th pass)", lNewBtn:"New Registration", lShow:"Show", lHide:"Hide", userPh:"Enter User ID or mobile number", passPh:"Enter password", lReq:"Please enter User ID and password.", navPaths:"Admissions", tabNew:"New Admission", tabOld:"Existing Student",
    newText:"Passed 10th or 12th? Choose the class you are applying for and register with your mobile number.",
    p11t:"Apply for 11th (FYJC)", p11s:"For students who passed 10th (SSC)",
    pFYt:"Apply for First Year Degree", pFYs:"For students who passed 12th (HSC) — B.A., B.Com., B.Sc., BMS, BAMMC",
    pPGt:"Apply for PG / Ph.D.", pPGs:"For graduates — M.Com., M.Sc., Ph.D.",
    regStarted:"Already started a new application? Continue here",
    oldText:"Admission already confirmed? Log in with your existing User ID.",
    oldWho:"For SYJC (12th), S.Y. / T.Y. degree, PG Part II and all students whose admission is confirmed.",
    oldFeat:["Pay next year's fees","Download fee receipts","Download ID card","Update your profile"],
    oldBtn:"Login with existing User ID", oldShort:"Existing Student Login", oldWhoShort:"Admission confirmed students",
    pathsEyebrow:"Choose your path", pathsTitle:"Where do you start?",
    pathsSub:"Follow the arrow for your situation — new applicants register, confirmed students log in.",
    grpNew:"New applicants", grpOld:"Existing students", bNew:"Register", bOld:"Login",
    f10:"Passed 10th (SSC)", f12:"Passed 12th (HSC)", fG:"Graduate", fOld:"Admission confirmed / existing student",
    toOld:"Login to your account", toOldS:"Use your existing User ID — fees, receipts, ID card", tbOld:"Existing Student Login", tbNew:"New Admission",
    nSel:"Select class", o11:"11th Standard (FYJC)", o11tag:"10th Pass", oFY:"First Year Degree", oFYtag:"12th Pass", oPG:"PG / Ph.D.", oPGtag:"Graduate", contShort:"Continue application", oStatus:"Admission Confirmed", oFor:"Eligible", oTags:["12th (SYJC)","S.Y.","T.Y.","PG Part II"], oBtn2:"Login with User ID", oForgot:"Forgot User ID? Help Desk" },
  mr:{ pillSoon:"प्रवेश {y} · निकालानंतर सुरू", lNote:"प्रवेश निश्चित झालेल्या विद्यार्थ्यांसाठी. निश्चितीनंतर यूजर आयडी दिला जातो.", res10:"SSC (10वी) निकालानंतर सुरू", res12:"HSC (12वी) निकालानंतर सुरू", resG:"पदवी निकालानंतर सुरू", stOpen:"सुरू · शेवटची तारीख", stClosed:"बंद", notOpen:"अजून सुरू नाही", popTitle:"प्रवेश सुरू", popSub:"यांसाठी ऑनलाइन अर्ज सुरू आहेत:", lNewQ2:"नवीन प्रवेश?", lApply:"आता अर्ज करा", lTitle:"विद्यार्थी लॉगिन", lUser:"यूजर आयडी / मोबाईल क्र.", lPass:"पासवर्ड", lForgot:"पासवर्ड विसरलात?", lBtn:"लॉगिन", lOr:"किंवा", lNewQ:"नवीन विद्यार्थी? (10वी / 12वी उत्तीर्ण)", lNewBtn:"नवीन नोंदणी", lShow:"दाखवा", lHide:"लपवा", userPh:"यूजर आयडी किंवा मोबाईल नंबर टाका", passPh:"पासवर्ड टाका", lReq:"कृपया यूजर आयडी व पासवर्ड टाका.", navPaths:"प्रवेश", tabNew:"नवीन प्रवेश", tabOld:"सध्याचे विद्यार्थी",
    newText:"10वी किंवा 12वी उत्तीर्ण? ज्या वर्गासाठी अर्ज करत आहात तो निवडा आणि मोबाईल नंबरने नोंदणी करा.",
    p11t:"11वी (FYJC) साठी अर्ज", p11s:"10वी (SSC) उत्तीर्ण विद्यार्थ्यांसाठी",
    pFYt:"प्रथम वर्ष पदवीसाठी अर्ज", pFYs:"12वी (HSC) उत्तीर्ण विद्यार्थ्यांसाठी — B.A., B.Com., B.Sc., BMS, BAMMC",
    pPGt:"पदव्युत्तर / पीएच.डी. साठी अर्ज", pPGs:"पदवीधरांसाठी — M.Com., M.Sc., Ph.D.",
    regStarted:"नवीन अर्ज आधीच सुरू केला आहे? येथे पुढे सुरू ठेवा",
    oldText:"प्रवेश आधीच निश्चित झाला आहे? तुमच्या सध्याच्या यूजर आयडीने लॉगिन करा.",
    oldWho:"SYJC (12वी), द्वितीय / तृतीय वर्ष पदवी, पदव्युत्तर भाग II व ज्यांचा प्रवेश निश्चित आहे अशा सर्व विद्यार्थ्यांसाठी.",
    oldFeat:["पुढील वर्षाचे शुल्क भरा","शुल्क पावती डाउनलोड करा","ओळखपत्र डाउनलोड करा","प्रोफाइल अद्ययावत करा"],
    oldBtn:"सध्याच्या यूजर आयडीने लॉगिन", oldShort:"सध्याचे विद्यार्थी लॉगिन", oldWhoShort:"प्रवेश निश्चित विद्यार्थी",
    pathsEyebrow:"तुमचा मार्ग निवडा", pathsTitle:"सुरुवात कुठून करायची?",
    pathsSub:"तुमच्या परिस्थितीनुसार बाणाचे अनुसरण करा — नवीन अर्जदार नोंदणी करतात, प्रवेश निश्चित विद्यार्थी लॉगिन करतात.",
    grpNew:"नवीन अर्जदार", grpOld:"सध्याचे विद्यार्थी", bNew:"नोंदणी", bOld:"लॉगिन",
    f10:"10वी (SSC) उत्तीर्ण", f12:"12वी (HSC) उत्तीर्ण", fG:"पदवीधर", fOld:"प्रवेश निश्चित / सध्याचा विद्यार्थी",
    toOld:"तुमच्या खात्यात लॉगिन करा", toOldS:"सध्याचा यूजर आयडी वापरा — शुल्क, पावती, ओळखपत्र", tbOld:"सध्याचे विद्यार्थी लॉगिन", tbNew:"नवीन प्रवेश",
    nSel:"वर्ग निवडा", o11:"11वी (FYJC)", o11tag:"10वी उत्तीर्ण", oFY:"प्रथम वर्ष पदवी", oFYtag:"12वी उत्तीर्ण", oPG:"पदव्युत्तर / पीएच.डी.", oPGtag:"पदवीधर", contShort:"अर्ज पुढे सुरू ठेवा", oStatus:"प्रवेश निश्चित", oFor:"यांच्यासाठी", oTags:["12वी (SYJC)","द्वितीय वर्ष","तृतीय वर्ष","पदव्युत्तर भाग II"], oBtn2:"यूजर आयडीने लॉगिन", oForgot:"यूजर आयडी विसरलात? मदत कक्ष" },
  hi:{ pillSoon:"प्रवेश {y} · परिणाम के बाद शुरू", lNote:"प्रवेश निश्चित छात्रों के लिए। निश्चित होने के बाद यूजर आईडी दी जाती है।", res10:"SSC (10वीं) परिणाम के बाद शुरू", res12:"HSC (12वीं) परिणाम के बाद शुरू", resG:"डिग्री परिणाम के बाद शुरू", stOpen:"शुरू · अंतिम तिथि", stClosed:"बंद", notOpen:"अभी शुरू नहीं", popTitle:"प्रवेश शुरू", popSub:"इनके लिए ऑनलाइन आवेदन शुरू हैं:", lNewQ2:"नया प्रवेश?", lApply:"अभी आवेदन करें", lTitle:"छात्र लॉगिन", lUser:"यूजर आईडी / मोबाइल नं.", lPass:"पासवर्ड", lForgot:"पासवर्ड भूल गए?", lBtn:"लॉगिन", lOr:"या", lNewQ:"नए छात्र? (10वीं / 12वीं पास)", lNewBtn:"नया पंजीकरण", lShow:"दिखाएँ", lHide:"छिपाएँ", userPh:"यूजर आईडी या मोबाइल नंबर दर्ज करें", passPh:"पासवर्ड दर्ज करें", lReq:"कृपया यूजर आईडी और पासवर्ड दर्ज करें।", navPaths:"प्रवेश", tabNew:"नया प्रवेश", tabOld:"मौजूदा छात्र",
    newText:"10वीं या 12वीं पास? जिस कक्षा के लिए आवेदन कर रहे हैं उसे चुनें और मोबाइल नंबर से पंजीकरण करें।",
    p11t:"11वीं (FYJC) के लिए आवेदन", p11s:"10वीं (SSC) पास छात्रों के लिए",
    pFYt:"प्रथम वर्ष डिग्री के लिए आवेदन", pFYs:"12वीं (HSC) पास छात्रों के लिए — B.A., B.Com., B.Sc., BMS, BAMMC",
    pPGt:"पीजी / पीएच.डी. के लिए आवेदन", pPGs:"स्नातकों के लिए — M.Com., M.Sc., Ph.D.",
    regStarted:"नया आवेदन पहले ही शुरू किया है? यहाँ जारी रखें",
    oldText:"प्रवेश पहले से निश्चित है? अपनी मौजूदा यूजर आईडी से लॉगिन करें।",
    oldWho:"SYJC (12वीं), द्वितीय / तृतीय वर्ष डिग्री, पीजी भाग II और जिनका प्रवेश निश्चित है ऐसे सभी छात्रों के लिए।",
    oldFeat:["अगले वर्ष का शुल्क भरें","शुल्क रसीद डाउनलोड करें","पहचान पत्र डाउनलोड करें","प्रोफ़ाइल अपडेट करें"],
    oldBtn:"मौजूदा यूजर आईडी से लॉगिन", oldShort:"मौजूदा छात्र लॉगिन", oldWhoShort:"प्रवेश निश्चित छात्र",
    pathsEyebrow:"अपना रास्ता चुनें", pathsTitle:"शुरुआत कहाँ से करें?",
    pathsSub:"अपनी स्थिति के अनुसार तीर का पालन करें — नए आवेदक पंजीकरण करें, प्रवेश निश्चित छात्र लॉगिन करें।",
    grpNew:"नए आवेदक", grpOld:"मौजूदा छात्र", bNew:"पंजीकरण", bOld:"लॉगिन",
    f10:"10वीं (SSC) पास", f12:"12वीं (HSC) पास", fG:"स्नातक", fOld:"प्रवेश निश्चित / मौजूदा छात्र",
    toOld:"अपने खाते में लॉगिन करें", toOldS:"मौजूदा यूजर आईडी का उपयोग करें — शुल्क, रसीद, पहचान पत्र", tbOld:"मौजूदा छात्र लॉगिन", tbNew:"नया प्रवेश",
    nSel:"कक्षा चुनें", o11:"11वीं (FYJC)", o11tag:"10वीं पास", oFY:"प्रथम वर्ष डिग्री", oFYtag:"12वीं पास", oPG:"पीजी / पीएच.डी.", oPGtag:"स्नातक", contShort:"आवेदन जारी रखें", oStatus:"प्रवेश निश्चित", oFor:"इनके लिए", oTags:["12वीं (SYJC)","द्वितीय वर्ष","तृतीय वर्ष","पीजी भाग II"], oBtn2:"यूजर आईडी से लॉगिन", oForgot:"यूजर आईडी भूल गए? सहायता केंद्र" }
};
Object.keys(T2).forEach(l => Object.assign(T[l], T2[l]));

const P = {
  edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z"/>',
  phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
  chat:'<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.5 8.5 0 1 1 21 11.5Z"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  check:'<path d="M20 6 9 17l-5-5"/>', arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/>',
  print:'<path d="M6 9V2h12v7"/><rect x="6" y="14" width="12" height="8"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  warn:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>',
  plus:'<path d="M12 5v14M5 12h14"/>'
};
const ic = (n, s) => `<svg class="i" viewBox="0 0 24 24"${s?` style="width:${s}px;height:${s}px"`:''}>${P[n]}</svg>`;

/* ---------- Extra text for the university-portal layout ---------- */
const T3 = {
  en:{ navHome:"Home", navAdm:"Admission", navNotices:"Notices", navInstr:"Instructions", navContact:"Contact Us", quick:"Quick Links", admPanel:"Online Admission", board:"Notice Board", latest:"Latest", cEvent:"Event", cDate:"Date", cStatus:"Status", docsReq:"Documents Required", apply:"Apply", existingRow:"Existing Student Login", existingSub:"Admission confirmed students" },
  mr:{ navHome:"मुख्यपृष्ठ", navAdm:"प्रवेश", navNotices:"सूचना", navInstr:"मार्गदर्शक सूचना", navContact:"संपर्क", quick:"महत्त्वाचे दुवे", admPanel:"ऑनलाइन प्रवेश", board:"सूचना फलक", latest:"ताजे", cEvent:"तपशील", cDate:"तारीख", cStatus:"स्थिती", docsReq:"आवश्यक कागदपत्रे", apply:"अर्ज करा", existingRow:"सध्याचे विद्यार्थी लॉगिन", existingSub:"प्रवेश निश्चित विद्यार्थी" },
  hi:{ navHome:"होम", navAdm:"प्रवेश", navNotices:"सूचनाएँ", navInstr:"निर्देश", navContact:"संपर्क करें", quick:"महत्वपूर्ण लिंक", admPanel:"ऑनलाइन प्रवेश", board:"सूचना पट्ट", latest:"नवीनतम", cEvent:"विवरण", cDate:"तिथि", cStatus:"स्थिति", docsReq:"आवश्यक दस्तावेज़", apply:"आवेदन करें", existingRow:"मौजूदा छात्र लॉगिन", existingSub:"प्रवेश निश्चित छात्र" }
};
Object.keys(T3).forEach(l => Object.assign(T[l], T3[l]));

/* ---------- Admission process guides (edit steps here) ---------- */
const PROC = {
  en:{ procTitle:"Admission Process", procSub:"Select your category to see the step-by-step process.", procNew:"New", procView:"View process", procGoLogin:"Go to Login", procClose:"Close",
    fyjc:[["Check eligibility","10th (SSC) passed. Keep your SSC result and marks ready."],["Register","When admission opens, register with your own mobile number and email ID."],["Pay form fee","Pay the application (form) fee online. The form opens only after this payment."],["Fill the form","Enter personal details, address and SSC marks carefully."],["Upload documents","Photo, signature, SSC mark sheet & certificates, caste certificate (if applicable)."],["Scrutiny & approval","College staff check your form and documents. You are informed once approved."],["Pay admission fees online","After approval, pay the admission fees online only."],["Print & confirm","Print the form and fee receipt. Your User ID is issued after admission is confirmed."]],
    pg0:"Graduate (degree passed). Keep your degree results and marks ready.", pg2:"Enter personal details, address and degree marks carefully.", pg3:"Photo, signature, degree mark sheets & certificates, caste certificate (if applicable).",
    existing:[["Pass your current year","After your result is declared and you have passed, you can apply for the next year."],["Login","Log in with your existing User ID and password."],["Pay form fee","Pay the form fee online. The form opens only after this payment."],["Fill form & select subjects","Check your details and select your subjects for the next year."],["Staff & admin approval","College staff and admin verify your form and subjects."],["Pay admission fees online","After approval, pay the admission fees online only."],["Download","Download your fee receipt and ID card."]],
    rep:[["10th (SSC)","12th (HSC)"],["SSC","HSC"]] },
  mr:{ procTitle:"प्रवेश प्रक्रिया", procSub:"टप्प्याटप्प्याने प्रक्रिया पाहण्यासाठी तुमची श्रेणी निवडा.", procNew:"नवीन", procView:"प्रक्रिया पहा", procGoLogin:"लॉगिनवर जा", procClose:"बंद करा",
    fyjc:[["पात्रता तपासा","10वी (SSC) उत्तीर्ण. तुमचा SSC निकाल व गुण तयार ठेवा."],["नोंदणी करा","प्रवेश सुरू झाल्यावर स्वतःचा मोबाईल नंबर व ई-मेल वापरून नोंदणी करा."],["अर्ज शुल्क भरा","अर्ज (फॉर्म) शुल्क ऑनलाइन भरा. हे भरल्यानंतरच अर्ज भरता येतो."],["अर्ज भरा","वैयक्तिक तपशील, पत्ता व SSC गुण काळजीपूर्वक भरा."],["कागदपत्रे अपलोड करा","फोटो, सही, SSC गुणपत्रिका व प्रमाणपत्रे, जात प्रमाणपत्र (लागू असल्यास)."],["छाननी व मंजुरी","महाविद्यालय कर्मचारी तुमचा अर्ज व कागदपत्रे तपासतात. मंजुरी मिळाल्यावर कळवले जाते."],["प्रवेश शुल्क ऑनलाइन भरा","मंजुरीनंतर प्रवेश शुल्क फक्त ऑनलाइन भरा."],["प्रिंट व निश्चिती","अर्ज व शुल्क पावतीची प्रिंट घ्या. प्रवेश निश्चित झाल्यानंतर यूजर आयडी दिला जातो."]],
    pg0:"पदवी उत्तीर्ण. तुमचे पदवीचे निकाल व गुण तयार ठेवा.", pg2:"वैयक्तिक तपशील, पत्ता व पदवीचे गुण काळजीपूर्वक भरा.", pg3:"फोटो, सही, पदवी गुणपत्रिका व प्रमाणपत्रे, जात प्रमाणपत्र (लागू असल्यास).",
    existing:[["चालू वर्ष उत्तीर्ण व्हा","निकाल जाहीर होऊन तुम्ही उत्तीर्ण झाल्यानंतर पुढील वर्षासाठी अर्ज करू शकता."],["लॉगिन करा","तुमच्या सध्याच्या यूजर आयडी व पासवर्डने लॉगिन करा."],["अर्ज शुल्क भरा","अर्ज शुल्क ऑनलाइन भरा. हे भरल्यानंतरच अर्ज भरता येतो."],["अर्ज भरा व विषय निवडा","तुमचे तपशील तपासा आणि पुढील वर्षाचे विषय निवडा."],["कर्मचारी व प्रशासन मंजुरी","महाविद्यालय कर्मचारी व प्रशासन तुमचा अर्ज व विषय तपासतात."],["प्रवेश शुल्क ऑनलाइन भरा","मंजुरीनंतर प्रवेश शुल्क फक्त ऑनलाइन भरा."],["डाउनलोड करा","शुल्क पावती व ओळखपत्र डाउनलोड करा."]],
    rep:[["10वी (SSC)","12वी (HSC)"],["SSC","HSC"]] },
  hi:{ procTitle:"प्रवेश प्रक्रिया", procSub:"चरण-दर-चरण प्रक्रिया देखने के लिए अपनी श्रेणी चुनें।", procNew:"नया", procView:"प्रक्रिया देखें", procGoLogin:"लॉगिन पर जाएँ", procClose:"बंद करें",
    fyjc:[["पात्रता जाँचें","10वीं (SSC) पास। अपना SSC परिणाम और अंक तैयार रखें।"],["पंजीकरण करें","प्रवेश शुरू होने पर अपने मोबाइल नंबर और ई-मेल से पंजीकरण करें।"],["फॉर्म शुल्क भरें","आवेदन (फॉर्म) शुल्क ऑनलाइन भरें। इसके बाद ही फॉर्म भरा जा सकता है।"],["फॉर्म भरें","व्यक्तिगत विवरण, पता और SSC अंक ध्यान से भरें।"],["दस्तावेज़ अपलोड करें","फोटो, हस्ताक्षर, SSC अंकपत्र व प्रमाणपत्र, जाति प्रमाणपत्र (यदि लागू हो)।"],["जाँच व स्वीकृति","कॉलेज स्टाफ आपका फॉर्म और दस्तावेज़ जाँचता है। स्वीकृति मिलने पर सूचित किया जाता है।"],["प्रवेश शुल्क ऑनलाइन भरें","स्वीकृति के बाद प्रवेश शुल्क केवल ऑनलाइन भरें।"],["प्रिंट व पुष्टि","फॉर्म और शुल्क रसीद का प्रिंट लें। प्रवेश निश्चित होने के बाद यूजर आईडी दी जाती है।"]],
    pg0:"स्नातक (डिग्री पास)। अपनी डिग्री के परिणाम और अंक तैयार रखें।", pg2:"व्यक्तिगत विवरण, पता और डिग्री के अंक ध्यान से भरें।", pg3:"फोटो, हस्ताक्षर, डिग्री अंकपत्र व प्रमाणपत्र, जाति प्रमाणपत्र (यदि लागू हो)।",
    existing:[["चालू वर्ष उत्तीर्ण करें","परिणाम घोषित होने और उत्तीर्ण होने के बाद आप अगले वर्ष के लिए आवेदन कर सकते हैं।"],["लॉगिन करें","अपनी मौजूदा यूजर आईडी और पासवर्ड से लॉगिन करें।"],["फॉर्म शुल्क भरें","फॉर्म शुल्क ऑनलाइन भरें। इसके बाद ही फॉर्म भरा जा सकता है।"],["फॉर्म भरें व विषय चुनें","अपना विवरण जाँचें और अगले वर्ष के विषय चुनें।"],["स्टाफ व प्रशासन स्वीकृति","कॉलेज स्टाफ और प्रशासन आपका फॉर्म और विषय जाँचते हैं।"],["प्रवेश शुल्क ऑनलाइन भरें","स्वीकृति के बाद प्रवेश शुल्क केवल ऑनलाइन भरें।"],["डाउनलोड करें","शुल्क रसीद और पहचान पत्र डाउनलोड करें।"]],
    rep:[["10वीं (SSC)","12वीं (HSC)"],["SSC","HSC"]] }
};
Object.keys(PROC).forEach(l => { const P = PROC[l];
  P.fy = P.fyjc.map(st => st.map(x => P.rep.reduce((a, r) => a.split(r[0]).join(r[1]), x)));
  P.pg = P.fyjc.map((st, i) => i === 0 ? [st[0], P.pg0] : i === 3 ? [st[0], P.pg2] : i === 4 ? [st[0], P.pg3] : st.slice());
  Object.assign(T[l], { procTitle:P.procTitle, procSub:P.procSub, procNew:P.procNew, procView:P.procView, procGoLogin:P.procGoLogin, procClose:P.procClose });
});
const T5 = {
  en:{ dtPick:"Date", dtOn:"Events on {d}", dtOnNone:"No event on {d}.", dtMore:"View all dates ({n}) →", tillDate:"Till {d}", lvs_jr:"JC", lvs_sr:"SC", lvs_pg:"PG", lvs_all:"ALL", cl_jr:"Junior College", cl_sr:"Senior College", cl_pg:"Post Graduate", cl_all:"All", ev_admission:"Online admission – {c}", autoNotice:"Online admission is open for {c}.{last}", autoLast:" — till {d}.", cClass:"Class", dtAll:"All", dtNone:"Dates will be announced soon.", evUp:"UPCOMING", evOn:"ONGOING", evDone:"COMPLETED",
    cl_fyjc:"11th (FYJC)", cl_fy:"FY Degree",
    ev_registration:"Online registration & form fee", ev_verification:"Document verification / scrutiny", ev_merit:"Merit list", ev_fees:"Admission fee payment", ev_instalment:"Fee instalment payment", ev_scholarship:"Scholarship / Freeship form", ev_classes:"Commencement of classes",
    admUpcoming:"Upcoming admissions", admStartsOn:"Admission starts on {d}", admAllDates:"View all important dates", nbAllTitle:"All Notices", nbPick:"Archive", nbArch:"Notices for {d}", nbArchNone:"No notice was published on {d}.", nbBack:"← Back to latest", supOpen:"OPEN", supClosed:"CLOSED", nbNone:"No new notice today ({d}). Showing the latest notices.", nbYes:"{n} new notices today ({d}).", nbYes1:"1 new notice today ({d}).", nbAllTxt:"View all notices →", nbLess:"Show less ↑", todayTag:"TODAY", nbEmpty:"No notices at present.", admClosed:"Online admission is currently closed. Admission notifications will appear here once admission opens.", admClosedShort:"Admission closed", admLinks:"Admission Links", alNotice:"Admission Notice", alProspectus:"Admission Prospectus", alElig:"Eligibility Criteria", alMerit:"Merit List", alSch:"Scholarship / Freeship", alRefund:"Cancellation & Refund Policy", alRag:"Anti-Ragging Undertaking", alSoon:"Soon", fPick:"Select a section above to view the fee structure.", fClasses:"classes", fFrom:"Open fee", navFac:"Faculty & Staff", navAlumni:"Alumni", mHR:"Human Resource", mAwards:"Faculty Awards & Honours", mHol:"Holiday List", mForum:"Faculty Forum", mStaff:"Staff Login" },
  mr:{ dtPick:"तारीख", dtOn:"{d} रोजीचे कार्यक्रम", dtOnNone:"{d} रोजी कोणताही कार्यक्रम नाही.", dtMore:"सर्व तारखा पहा ({n}) →", tillDate:"{d} पर्यंत", lvs_jr:"कनि.", lvs_sr:"वरि.", lvs_pg:"पद.", lvs_all:"सर्व", cl_jr:"कनिष्ठ महाविद्यालय", cl_sr:"वरिष्ठ महाविद्यालय", cl_pg:"पदव्युत्तर", cl_all:"सर्व", ev_admission:"ऑनलाइन प्रवेश – {c}", autoNotice:"{c} साठी ऑनलाइन प्रवेश सुरू आहे.{last}", autoLast:" — {d} पर्यंत.", cClass:"वर्ग", dtAll:"सर्व", dtNone:"तारखा लवकरच जाहीर होतील.", evUp:"आगामी", evOn:"सुरू", evDone:"पूर्ण",
    cl_fyjc:"11वी (FYJC)", cl_fy:"प्रथम वर्ष पदवी",
    ev_registration:"ऑनलाइन नोंदणी व अर्ज शुल्क", ev_verification:"कागदपत्र पडताळणी / छाननी", ev_merit:"गुणवत्ता यादी", ev_fees:"प्रवेश शुल्क भरणा", ev_instalment:"शुल्क हप्ता भरणा", ev_scholarship:"शिष्यवृत्ती / फ्रीशिप अर्ज", ev_classes:"वर्ग सुरू",
    admUpcoming:"आगामी प्रवेश", admStartsOn:"प्रवेश {d} पासून सुरू", admAllDates:"सर्व महत्त्वाच्या तारखा पहा", nbAllTitle:"सर्व सूचना", nbPick:"संग्रह", nbArch:"{d} च्या सूचना", nbArchNone:"{d} रोजी कोणतीही सूचना प्रसिद्ध झाली नाही.", nbBack:"← ताज्या सूचनांकडे परत", supOpen:"सुरू", supClosed:"बंद", nbNone:"आज ({d}) कोणतीही नवीन सूचना नाही. ताज्या सूचना दाखवत आहोत.", nbYes:"आज ({d}) {n} नवीन सूचना.", nbYes1:"आज ({d}) 1 नवीन सूचना.", nbAllTxt:"सर्व सूचना पहा →", nbLess:"कमी दाखवा ↑", todayTag:"आज", nbEmpty:"सध्या कोणतीही सूचना नाही.", admClosed:"ऑनलाइन प्रवेश सध्या बंद आहे. प्रवेश सुरू झाल्यावर प्रवेशासंबंधी सूचना येथे दिसतील.", admClosedShort:"प्रवेश बंद", admLinks:"प्रवेश संबंधित दुवे", alNotice:"प्रवेश सूचना", alProspectus:"प्रवेश माहितीपुस्तिका", alElig:"पात्रता निकष", alMerit:"गुणवत्ता यादी", alSch:"शिष्यवृत्ती / फ्रीशिप", alRefund:"प्रवेश रद्द व परतावा धोरण", alRag:"रॅगिंगविरोधी हमीपत्र", alSoon:"लवकरच", fPick:"शुल्क रचना पाहण्यासाठी वरील विभाग निवडा.", fClasses:"वर्ग", fFrom:"खुला शुल्क", navFac:"प्राध्यापक व कर्मचारी", navAlumni:"माजी विद्यार्थी", mHR:"मनुष्यबळ", mAwards:"प्राध्यापक पुरस्कार व सन्मान", mHol:"सुट्ट्यांची यादी", mForum:"प्राध्यापक मंच", mStaff:"कर्मचारी लॉगिन" },
  hi:{ dtPick:"तिथि", dtOn:"{d} के कार्यक्रम", dtOnNone:"{d} को कोई कार्यक्रम नहीं।", dtMore:"सभी तिथियाँ देखें ({n}) →", tillDate:"{d} तक", lvs_jr:"जू.", lvs_sr:"सी.", lvs_pg:"पीजी", lvs_all:"सभी", cl_jr:"जूनियर कॉलेज", cl_sr:"सीनियर कॉलेज", cl_pg:"स्नातकोत्तर", cl_all:"सभी", ev_admission:"ऑनलाइन प्रवेश – {c}", autoNotice:"{c} के लिए ऑनलाइन प्रवेश शुरू है।{last}", autoLast:" — {d} तक।", cClass:"कक्षा", dtAll:"सभी", dtNone:"तिथियाँ जल्द घोषित होंगी।", evUp:"आगामी", evOn:"जारी", evDone:"पूर्ण",
    cl_fyjc:"11वीं (FYJC)", cl_fy:"प्रथम वर्ष डिग्री",
    ev_registration:"ऑनलाइन पंजीकरण व फॉर्म शुल्क", ev_verification:"दस्तावेज़ सत्यापन / जाँच", ev_merit:"मेरिट सूची", ev_fees:"प्रवेश शुल्क भुगतान", ev_instalment:"शुल्क किस्त भुगतान", ev_scholarship:"छात्रवृत्ति / फ्रीशिप फॉर्म", ev_classes:"कक्षाओं का प्रारंभ",
    admUpcoming:"आगामी प्रवेश", admStartsOn:"प्रवेश {d} से शुरू", admAllDates:"सभी महत्वपूर्ण तिथियाँ देखें", nbAllTitle:"सभी सूचनाएँ", nbPick:"संग्रह", nbArch:"{d} की सूचनाएँ", nbArchNone:"{d} को कोई सूचना प्रकाशित नहीं हुई।", nbBack:"← नवीनतम सूचनाओं पर वापस", supOpen:"शुरू", supClosed:"बंद", nbNone:"आज ({d}) कोई नई सूचना नहीं है। नवीनतम सूचनाएँ दिखाई जा रही हैं।", nbYes:"आज ({d}) {n} नई सूचनाएँ।", nbYes1:"आज ({d}) 1 नई सूचना।", nbAllTxt:"सभी सूचनाएँ देखें →", nbLess:"कम दिखाएँ ↑", todayTag:"आज", nbEmpty:"अभी कोई सूचना नहीं है।", admClosed:"ऑनलाइन प्रवेश अभी बंद है। प्रवेश शुरू होने पर प्रवेश संबंधी सूचनाएँ यहाँ दिखाई देंगी।", admClosedShort:"प्रवेश बंद", admLinks:"प्रवेश संबंधी लिंक", alNotice:"प्रवेश सूचना", alProspectus:"प्रवेश विवरणिका", alElig:"पात्रता मानदंड", alMerit:"मेरिट सूची", alSch:"छात्रवृत्ति / फ्रीशिप", alRefund:"रद्दीकरण व धनवापसी नीति", alRag:"रैगिंग विरोधी शपथपत्र", alSoon:"जल्द", fPick:"शुल्क संरचना देखने के लिए ऊपर विभाग चुनें।", fClasses:"कक्षाएँ", fFrom:"सामान्य शुल्क", navFac:"फैकल्टी व स्टाफ", navAlumni:"पूर्व छात्र", mHR:"मानव संसाधन", mAwards:"फैकल्टी पुरस्कार व सम्मान", mHol:"अवकाश सूची", mForum:"फैकल्टी फोरम", mStaff:"स्टाफ लॉगिन" }
};
Object.keys(T5).forEach(l => Object.assign(T[l], T5[l]));
const T4 = {
  en:{ hdIntro:"Select your section and course to see whom to contact.", hdSec:"Section", hdCourse:"Course / Service", hdPick:"— Select —", hdAided:"Aided", hdUnaided:"Unaided", hdOther:"Other services", hdPerson:"Contact person", hdCounter:"Counter", hdPhone:"Phone", hdEmail:"Email", hdTime:"Timing", hdChart:"View full help desk chart", hdFallback:"Contact details for this desk will be updated soon. Please call the college office:", hdOffice:"College office" },
  mr:{ hdIntro:"कोणाशी संपर्क साधायचा ते पाहण्यासाठी विभाग व अभ्यासक्रम निवडा.", hdSec:"विभाग", hdCourse:"अभ्यासक्रम / सेवा", hdPick:"— निवडा —", hdAided:"अनुदानित", hdUnaided:"विनाअनुदानित", hdOther:"इतर सेवा", hdPerson:"संपर्क व्यक्ती", hdCounter:"काउंटर", hdPhone:"फोन", hdEmail:"ई-मेल", hdTime:"वेळ", hdChart:"संपूर्ण मदत तक्ता पहा", hdFallback:"या कक्षाचे संपर्क तपशील लवकरच अद्ययावत होतील. कृपया महाविद्यालय कार्यालयाशी संपर्क साधा:", hdOffice:"महाविद्यालय कार्यालय" },
  hi:{ hdIntro:"किससे संपर्क करें, यह देखने के लिए विभाग और पाठ्यक्रम चुनें।", hdSec:"विभाग", hdCourse:"पाठ्यक्रम / सेवा", hdPick:"— चुनें —", hdAided:"अनुदानित", hdUnaided:"गैर-अनुदानित", hdOther:"अन्य सेवाएँ", hdPerson:"संपर्क व्यक्ति", hdCounter:"काउंटर", hdPhone:"फ़ोन", hdEmail:"ई-मेल", hdTime:"समय", hdChart:"पूरा सहायता चार्ट देखें", hdFallback:"इस डेस्क का संपर्क विवरण जल्द अपडेट होगा। कृपया कॉलेज कार्यालय से संपर्क करें:", hdOffice:"कॉलेज कार्यालय" }
};
Object.keys(T4).forEach(l => Object.assign(T[l], T4[l]));
