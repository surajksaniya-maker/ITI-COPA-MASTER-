# ITI MASTER — Main Admin / Sub Admin setup

## भूमिका और Trade access
- **Main Admin** Sub Admin का Registered Email चुनता है, उसे एक Assigned Trade देता है और उपलब्ध Admin sections की permissions सेट करता है।
- **Sub Admin** को केवल assigned Trade के Live Tests और उन्हीं sections का access मिलता है जिनकी permission दी गई है।
- **Instructor & Groups** सुविधा हटा दी गई है। इस package की Rules में पुराने group collections के लिए access grants नहीं हैं। पुराने Firestore records अपने-आप delete नहीं होते।
- Main Admin किसी भी उपलब्ध Trade के लिए Live Test बना सकता है। Sub Admin Live Test केवल अपने Assigned Trade में बना और manage कर सकता है।
- Active Sub Admin को Topic Lock / Unlock की सुविधा केवल अपने Assigned Trade के लिए मिलती है। Live Test lock भी केवल उसी के अपने, assigned Trade वाले test पर लागू होता है।

## Firebase Rules और Indexes
1. Firebase Console → Project `iti-copa-master-c5205` → Firestore Database → Rules खोलें।
2. इस package के `firestore.rules` की पूरी सामग्री publish करें। `firestore.rules.txt` और Admin Settings का Rules-copy template भी इसी संस्करण से मेल खाना चाहिए।
3. `firestore.indexes.json` deploy करें यदि Firebase missing composite index बताए।
4. Target project में Main Admin, assigned-Trade Sub Admin, दूसरे Trade के Sub Admin और Student accounts से access की जाँच करें।

**इस workspace से Firebase Rules/Indexes publish या deploy नहीं किए गए हैं।** जब तक publish न हों, target project के मौजूदा Rules लागू रहेंगे। Emulator tests live Firebase project का test नहीं हैं।

## Sub Admin बनाना या बदलना
1. Sub Admin बनने वाले व्यक्ति का Firebase account registered email से होना चाहिए।
2. Main Admin login करके Admin Dashboard → **Sub Admin** खोलें।
3. Registered Email, Assigned Trade, उपलब्ध section permissions और Access Duration चुनें।
4. **Save Sub Admin** दबाएँ। बाद में सूची से Edit, Suspend, Activate, Renew या Remove किया जा सकता है।
5. Sub Admin सामान्य login के बाद menu से Sub Admin/Admin Dashboard खोले। Role active और email verified होना चाहिए।
6. यदि पुराने role में `assignedTrade` खाली हो और `assignedScopes` में केवल एक अलग Trade हो, तो Main Admin के Sub Admin management खोलने पर app उसे `assignedTrade` में migrate करता है। एक से अधिक Trade हों तो auto-migration नहीं होती; Edit करके सही एक Trade चुनें।

## Live Test eligibility
- Student Live Test access उसके saved Student Profile के Trade, Batch और Year से जाँचा जाता है। Profile में Institute, Trade, Batch और Year सही रखें। Group membership या approval status eligibility के लिए उपयोग नहीं होता।
- Live Test बनाते/edit करते समय Allowed Trade, Batch और Year सेट करें। Main Admin उपलब्ध Trades चुन सकता है; Sub Admin का target उसके assigned Trade तक सीमित रहता है।
- Student के **Live Tests** view में eligible tests दिखते हैं। **Live Test History** में matching published tests के end होने के बाद test और attempt result, या **Not attempted**, दिखता है।
- **Roll / Registration Number वैकल्पिक है।** नंबर अभी जारी नहीं हुआ हो तो Signup या Profile में खाली छोड़ सकते हैं; बाद में Profile में जोड़ें।

## Topic Lock के पुराने records
- नए/अपडेट किए गए `topicLocks` documents में `trade` field होना चाहिए, ताकि Sub Admin केवल अपने Trade के locks देख और बदल सके। नया app नई lock writes में यह field जोड़ता है।
- पुराने `topicLocks` documents में `trade` field न हो तो वे Students और Main Admin के लिए पढ़ने योग्य रहते हैं, लेकिन Sub Admin उन्हें नहीं देख या बदल पाएगा। Main Admin को पुराने records की `subject` देखकर सही Trade tag करना होगा; अस्पष्ट record को अनुमान से tag न करें।
- जब तक पुराने locks tag न हों, Sub Admin को पुराने lock records manage करने के लिए न दें; Main Admin उन्हें manage कर सकता है। यह package live records को अपने-आप migrate नहीं करता।

## Refresh और quiz progress
- Firebase Auth same-browser persistence के साथ login बनाए रखता है; app password को local storage में नहीं रखता।
- Refresh पर पिछला screen और app state restore हो सकती है। Practice quiz progress local device पर checkpoint होती है। In-progress Live Test restore करने से पहले app Firestore से eligibility/status फिर जाँचता है।
- Browser storage साफ करने या अलग device/browser उपयोग करने पर local state उपलब्ध नहीं होगी। Logout पर saved screen और active quiz snapshot साफ होते हैं।

## Legacy group data (वैकल्पिक cleanup)
इस package से कोई live Firestore records delete नहीं किए गए हैं। पुराने group data को हटाना हो तो पहले export/backup करें, फिर Firebase Console में `instructor_groups`, `student_requests`, `group_members`, `announcements`, `group_polls`, और `group_events` को review करें। Delete करने से पहले nested subcollections (जैसे reactions, votes, RSVPs) और संस्था की retention requirements भी जाँचें। `users` के पुराने group-related fields और `admin_roles` की legacy `assignedScopes` सूची इस package में automatically remove नहीं होती। केवल एक Trade वाली सूची से Main Admin के Sub Admin management खोलने पर `assignedTrade` migrate होता है; अनेक Trades हों तो Main Admin पहले सही एक Trade चुने। Verified backup और approval के बिना records delete न करें।
