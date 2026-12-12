# ITI MASTER — Main Admin / Sub Admin और Instructor & Groups

## भूमिका
- **Main Admin** Sub Admin का Registered Email चुनता है, उसे एक Trade देता है और हर Admin section की granular permission अलग-अलग चालू/बंद करता है।
- **Sub Admin** को Main Admin ने जो Trade और permissions दी हैं, केवल उन्हीं के अनुसार access मिलता है।
- **Instructor & Groups** permission चालू होने पर Sub Admin उस Trade में groups बना सकता है, group details बदल सकता है और group के students/roster संभाल सकता है। हर group या instructor को Main Admin से अलग-अलग assign करने की जरूरत नहीं है।
- एक ही Trade में कई Sub Admins को Groups permission दी गई हो, तो वे उसी Trade की group directory साझा रूप से manage कर सकते हैं। दूसरे Trade की group directory/roster नहीं दिखती।

## Firebase Rules और Indexes
1. Firebase Console → Project `iti-copa-master-c5205` → Firestore Database → Rules खोलें।
2. इस package के `firestore.rules` की पूरी सामग्री publish करें। `firestore.rules.txt` और Admin Settings का rules-copy template भी इसी संस्करण से मेल खाते हैं।
3. Firebase Console में missing composite index error आए तो `firestore.indexes.json` deploy करें।
4. Main Admin एक बार Sub Admin management खोलें। पुराने role में केवल एक Trade के legacy `assignedScopes` हों, तो app उसे explicit `assignedTrade` में migrate करने की कोशिश करेगी। Multiple legacy Trades हों, तो Main Admin role edit करके एक Trade चुनकर Save करे।

**इस workspace से Firebase Rules/Indexes publish या deploy नहीं किए गए हैं।** Publish के बाद ही cloud authorization और group roster actions को target project पर जाँचें।

## Sub Admin बनाना या बदलना
1. Sub Admin बनने वाले व्यक्ति का Firebase Student Account पहले बनना चाहिए; उसे उसी Gmail से कम-से-कम एक बार Login कराएँ।
2. Main Admin उसी account में Login करके Admin Dashboard → **Sub Admin** खोलें।
3. Registered Email, Assigned Trade, Role Preset/permissions और Access Duration चुनें। Permissions granular रहती हैं; preset चुनने के बाद भी sections अलग-अलग बदले जा सकते हैं।
4. **Save Sub Admin** दबाएँ। बाद में इसी सूची से Edit, Suspend, Activate, Renew या Remove करें।
5. Sub Admin सामान्य Account Login के बाद menu से Sub Admin/Admin Dashboard खोले। Role active, email verified और Firebase password सही होना चाहिए।

## Trade में group बनाना और roster देखना
1. Main Admin उस Sub Admin को एक Trade दें और **Instructor & Groups** permission चालू करें।
2. Sub Admin Admin Dashboard → **Instructor & Groups** खोले। केवल assigned Trade के groups दिखेंगे।
3. **New group** चुनकर Institute, Batch, Year और चाहें तो Group name/Notes भरें। Trade role से अपने-आप आता है।
4. Group directory से group चुनें। Group खुलने के बाद Overview, Students, Announcements, Live Tests, Settings और Polls & Events के अलग sections मिलते हैं। जरूरत के tools nested accordions में हैं। Search और Batch/Year filter से लंबी group list में ढूँढें।
5. **Students** section group roster दिखाता है। यह `group_members` और उसी scope/key वाले `users` records को merge करता है। Roster नहीं खुले तो पहले Internet, current rules publication, Trade, selected group और Firebase permission error जाँचें।
6. Group name/description बदलने के लिए उसी group का **Settings** section खोलें। Group identity (Institute/Trade/Batch/Year) को बदलने के बजाय जरूरत हो तो अलग group बनाएँ।

## विद्यार्थियों का group enrollment
- Student profile में Institute, Trade, Batch और Year पूरा कर Save करने पर matching group membership cloud पर लिखी जाती है।
- Group documents का identity key Institute + Trade + Batch + Year पर आधारित है। उसी identity का group पहले से मौजूद हो तो duplicate बनाने के बजाय directory में मौजूद group खोलें।
- Manual add का विकल्प केवल पहले से registered और matching profile वाले Student के लिए है; इससे नया Firebase Auth account नहीं बनता।

## Refresh पर वही जगह खोलना
- Firebase Auth browser/local persistence के साथ same-browser login बनाए रखता है; app password को local storage में नहीं रखता।
- उसी account में refresh के बाद पिछला screen और चुना हुआ Admin tab/group tab या Student Group tab restore होता है। Search/filter और Admin accordion state भी रखी जाती है।
- Practice quiz progress local device पर checkpoint होती है। In-progress Live Test को restore करने से पहले app published/locked status, end time, allowed profile और existing result फिर जाँचता है। Browser storage साफ करने या अलग device/browser इस्तेमाल करने पर local route/quiz snapshot उपलब्ध नहीं होगा।
- Logout करने पर saved screen और active quiz snapshot साफ किए जाते हैं।

## सुरक्षा सीमा
- केवल UI में tab छिपाना सुरक्षा नहीं है; Firestore Rules ही निर्णायक हैं।
- Rules active Sub Admin, unexpired role, Groups permission और exact assigned Trade जाँचती हैं। Student roster access group identity से scoped है।
- इस package को deploy करने से पहले Rules/Indexes publish करें और Main Admin, Trade-assigned Sub Admin, दूसरे Trade के Sub Admin, और Student account से सकारात्मक/नकारात्मक access cases जाँचें।
