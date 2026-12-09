# ITI MASTER – Sub Admin Setup (Hindi)

## इस अपडेट में क्या जोड़ा गया
- दोनों Main Admin ईमेल को समान Full Access:
  - surajksaniya@gmail.com
  - pmaheshwari148@gmail.com
- Main Admin के Settings टैब में अलग **Sub Admin Management** सेक्शन।
- Sub Admin के लिए मौजूदा Admin Panel जैसा ही Dashboard और वही छह मुख्य सेक्शन।
- Main Admin इन सेक्शन की Permission अलग-अलग ON/OFF कर सकता है:
  - Dashboard / Overview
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

**ध्यान दें:** Rules Publish किए बिना Sub Admin के लिए Firestore permission enforcement चालू नहीं होगा। केवल HTML में विकल्प छिपाना सुरक्षा नहीं है।

## Sub Admin जोड़ने का तरीका
1. जिस व्यक्ति को Sub Admin बनाना है, वह पहले ITI MASTER में सामान्य Student Sign Up करे।
2. वह कम-से-कम एक बार Login करे ताकि Firestore में `users/{uid}` प्रोफाइल बन जाए।
3. Main Admin Login करके Admin Dashboard → Settings → Sub Admin Management खोले।
4. Registered Student Email लिखे और Permissions चुनकर **Add / Update Sub Admin** दबाए।
5. अगली बार उस व्यक्ति के Login पर Sub Admin Panel और चुनी हुई Permissions लागू होंगी।

## महत्वपूर्ण
- Main Admin ईमेल को Sub Admin नहीं बनाया जा सकता।
- Sub Admin का Student Account हटाया नहीं जाता; Remove केवल Admin Access हटाता है।
- Suspend करने पर अगली बार Login / role verification पर Admin Access बंद होगा। पहले से खुला हुआ session अधिकतम अगली role-check या re-login पर निष्क्रिय होगा; तुरंत session revoke करने के लिए Firebase Authentication से उस user को disable/revoke भी करें।
- `firestore.rules` में Main Admin ईमेल की सूची और `index.html` की `ADMIN_EMAILS` सूची एक जैसी रखें।
- इस अपडेट में Permission छह मौजूदा Admin tabs/sections के स्तर पर है। उसी सेक्शन के भीतर मौजूद सभी मौजूदा actions उसी section permission के अधीन हैं।
