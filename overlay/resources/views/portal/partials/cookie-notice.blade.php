{{--
| Cookie notice (bottom of the public pages).
| Script: public/js/cookie-notice.js – shows it until the visitor clicks OK,
| then remembers that for 1 year in this browser (localStorage "portal_cookie_ok").
| The site uses ONLY essential storage: login session + security token (admin),
| chosen language and "popup already seen". No tracking or advertising cookies.
| If analytics / ads are ever added, this must become a real consent choice.
--}}
<div class="cookie-notice" id="cookieNotice" role="region" aria-label="Cookie notice" hidden
     data-en="This website uses only essential cookies – to keep staff logged in securely and to remember your language. No tracking or advertising cookies are used."
     data-mr="ही वेबसाइट फक्त आवश्यक कुकीज वापरते – कर्मचाऱ्यांचे लॉगिन सुरक्षित ठेवण्यासाठी आणि तुमची भाषा लक्षात ठेवण्यासाठी. ट्रॅकिंग किंवा जाहिरात कुकीज वापरल्या जात नाहीत."
     data-hi="यह वेबसाइट केवल आवश्यक कुकीज़ का उपयोग करती है – कर्मचारियों का लॉगिन सुरक्षित रखने और आपकी भाषा याद रखने के लिए। ट्रैकिंग या विज्ञापन कुकीज़ का उपयोग नहीं होता।"
     data-ok-en="OK, got it" data-ok-mr="ठीक आहे" data-ok-hi="ठीक है">
    <p id="cookieNoticeText"></p>
    <button type="button" class="btn btn-n" id="cookieNoticeOk"></button>
</div>
