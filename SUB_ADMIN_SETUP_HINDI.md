# ITI MASTER – Sub Admin / Instructor Setup (Hindi)

## इस अपडेट में क्या जोड़ा गया
- दोनों Main Admin ईमेल को समान Full Access:
  - surajksaniya@gmail.com
  - pmaheshwari148@gmail.com
- Main Admin के **Sub Admin** टैब में अलग **Sub Admin Management** सेक्शन।
- Sub Admin के लिए मौजूदा Admin Panel जैसा ही Dashboard और मुख्य सेक्शन, जिनमें **Instructor & Groups** शामिल है।
- Sub Admin management और Instructor & Groups के मुख्य भाग accordion हैं; जरूरत के समय खोलें, ताकि मोबाइल स्क्रीन पर कम भीड़ रहे।
- Main Admin इन सेक्शन की Permission अलग-अलग ON/OFF कर सकता है:
  - Dashboard / Overview
  - Instructor & Groups — Auto Enrollment, Student Roster और Announcements
  - Live Tests
  - Locks
  - Questions
  - Results
  - Settings / Backup / Restore / History / Cloud Sync
- Sub Admin को Suspend, Activate, Permission Update या Remove किया जा सकता है।
- `admin_activity` में Sub Admin प्रबंधन की गतिविधियों का रिकॉर्ड रखा जाता है।

## जरूरी सेटअप – Firebase Rules Publish करें
1. Firebase Console खोलें: https://console.firebase.google.com/
2. Project `iti-copa-master-c5205` चुनें।
3. Firestore Database → Rules खोलें।
4. इस ZIP में मौजूद `firestore.rules` की पूरी सामग्री Rules में कॉपी करें।
5. Publish दबाएँ।
6. Firebase CLI से deploy करने पर `firestore.indexes.json` को भी अपने Firebase project configuration में शामिल करके indexes deploy करें। Console में index error/link दिखे तो उसी index को बनवाएँ।

**ध्यान दें:** Rules Publish किए बिना Cloud पर Profile save और automatic group enrollment काम नहीं करेंगे। Rules publish होने के बाद Main Admin एक बार app में Login करे; Group-panel initialization पुराने Instructor assignments को exact scope/group pair में migrate और पुराने group records को backfill करेगा। केवल HTML में विकल्प छिपाना सुरक्षा नहीं है। विद्यार्थी केवल अपने ही User Profile और Group Membership को, अपने Profile के Institute/Trade/Batch/Year से मेल खाते हुए, लिख सकते हैं। Instructor roster, announcements और Live Tests पर अधिकार exact assigned scope/group pair से नियंत्रित हैं।

## Admin Login Buttons
- पहले सामान्य **Account / Login** में अपने Firebase Gmail से Login करें। 3-dot menu में `Admin Login` केवल Main Admin ईमेल को दिखेगा।
- Active Sub Admin अपने Registered Gmail से Login करेगा; हर बार 3-dot menu खुलने पर role Firestore से refresh होता है और active role मिलने पर `Sub Admin Login` button दिखेगा। Button email को account से बाँधता है—दूसरे Gmail से Admin प्रवेश नहीं होगा।
- Role button न दिखे तो target Gmail से Student Account बनाकर एक बार Login करें; फिर Main Admin से उस Registered Email को Active Sub Admin बनाएँ। उसी account में menu दोबारा खोलें। फिर भी न दिखे तो role status/expiry/email जाँचें और इस ZIP के updated `firestore.rules` Publish करें—signed-in user को अपना `admin_roles/{uid}` role पढ़ने की अनुमति चाहिए। Firebase Email/Password sign-in और Email verification भी पूरा करें।
- Admin Login पर unverified account के लिए **Send / Resend Verification Email** button दिखेगा—इसे दबाएँ, उसी registered email के Inbox और Spam/Junk में link खोलें, फिर ITI MASTER पर वापस आकर Admin Login दोबारा करें। Firebase Console → Authentication → Templates में केवल email का template customize होता है; link भेजने के लिए app का resend button इस्तेमाल करें। Login failure पर app Sub Admin को Student Login पर force-sign-out नहीं करती; role/error संदेश Admin screen पर रहता है।

## Sub Admin जोड़ने का तरीका
1. जिस व्यक्ति को Sub Admin बनाना है, वह पहले ITI MASTER में सामान्य Student Sign Up करे।
2. वह कम-से-कम एक बार Login करे ताकि Firestore में `users/{uid}` प्रोफाइल बन जाए।
3. Main Admin account से Login करके Admin Dashboard → **Sub Admin** tab → Sub Admin Management खोले।
4. Registered Student Email लिखे, Permissions चुनें और **Save Sub Admin** दबाएँ।
5. Sub Admin अगली बार सामान्य **Account / Login** से अपने Registered Gmail में Login करे; सक्रिय role मिलने पर menu में **Sub Admin Login** दिखेगा। Password और Email verification सफल होने पर चुनी हुई Permissions के साथ Panel खुलेगा।

## Instructor Group और Automatic Student Enrollment
1. Sub Admin बनाते समय **Instructor & Groups** Permission चालू रखें।
2. Main Admin → Admin Dashboard → **Instructor & Groups** में Instructor का Registered Email और Institute, Trade, Batch, Year चुनकर **Assign Group Scope** करें। नई Assignment में `assignedScopes`, `assignedScopeIds`, `assignedGroupKeys` और हर `scopeId`/`groupKey` का exact `assignedGroupPairs` जोड़ा सेव होता है।
3. Student Sign Up पर या Student Profile में Institute, Trade, Batch और Year पूरा करके Save करने पर विद्यार्थी उसी Group में स्वतः जुड़ जाता है—Instructor के Assign होने से पहले भी। Login पर पूर्ण Profile वाले पुराने Student Accounts भी Cloud Group Membership से sync होते हैं।
4. Instructor अपने Admin Dashboard → **Instructor & Groups** में खुले हुए “My Group Workspace” से केवल अपने assigned teaching groups देखता है। Group खोलने पर Students/Roster, Announcements, Live Tests, Settings और Polls & Events के स्पष्ट tabs मिलते हैं। Main Admin को पहले “Assign Instructor → Select Group → Manage” guide दिखता है और वह नया Instructor/Group assign कर सकता है। Live Test summaries चुने हुए Group तक सीमित रहती हैं। Instructor बाद में Assign हो, तो पहले से Group में जुड़े विद्यार्थी भी दिखाई देते हैं। Existing scoped records और पुराने group members को Main Admin की Group-panel initialization पर group metadata से sync किया जाता है; पुराने Instructor assignments भी उसी समय exact scope/group pair में migrate होते हैं।
5. जरूरत पड़ने पर **Manually Add Student** विकल्प पहले से Registered/Login किए Student को सही matching group में जोड़ सकता है; इससे नया Firebase Auth account नहीं बनता। Instructor केवल अपने Assigned Group को नियंत्रित करता है।
6. Student Home पर group status, जैसे **COPA Group**, Practice section के बाद दिखता है। Group के Announcements भी वहीं दिखते हैं। Group Live Chat नहीं जोड़ा गया है; app में अभी group-specific shared Resources का supported module भी नहीं है.

## विद्यार्थी Group Workspace
- Student Home पर स्पष्ट **Open group** action दबाने पर उसी Profile Group का workspace खुलता है। इसमें Group जानकारी, केवल-पढ़ने योग्य Members, pinned Announcements और reactions, Group search, इस device पर update-badge mute, Poll voting, Event RSVP और मौजूदा Trade Notes का link है।
- Instructor/Main Admin चयनित Assigned Group के लिए Announcement pin कर सकता है, Poll/Event publish कर सकता है और Poll बंद / Event cancel कर सकता है। Instructor अपने बनाए Poll/Event को manage करता है; Main Admin सभी manage कर सकता है।
- Live Chat, audio/video calls, push notifications और group में photo/file upload नहीं जोड़े गए हैं। Trade Notes ऐप के मौजूदा study resources हैं, group-uploaded media नहीं।
- Updated `firestore.rules` Firebase Console में Publish करें। `group_polls` और `group_events` की student reads अब single-field `groupKey` query इस्तेमाल करती हैं; Instructor के scoped management queries के लिए ZIP के composite indexes deploy करें।

## Subjects
Home और Chapter-wise **Choose Your Subject** में वही सभी Subjects दिखते हैं जो Student Profile में चुनी गई Trade से जुड़े हैं। Student Profile में अलग Subject multi-select नहीं है। COPA में COPA Theory और Employability Skills दोनों शामिल हैं।

## महत्वपूर्ण
- Main Admin ईमेल को Sub Admin नहीं बनाया जा सकता।
- Sub Admin का Student Account हटाया नहीं जाता; Remove केवल Admin Access हटाता है।
- Suspend करने पर अगली बार Login / role verification पर Admin Access बंद होगा। पहले से खुला हुआ session अधिकतम अगली role-check या re-login पर निष्क्रिय होगा; तुरंत session revoke करने के लिए Firebase Authentication से उस user को disable/revoke भी करें।
- `firestore.rules` में Main Admin ईमेल की सूची और `index.html` की `ADMIN_EMAILS` सूची एक जैसी रखें।
- Instructor access group-scoped रहता है; Groups को publicly manageable नहीं किया गया है।
