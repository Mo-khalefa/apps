# صفحة المشاركة — Mo Khalefa Ai

صفحة ويب بسيطة (ستاتيك) لكل تطبيق من تطبيقات Mo Khalefa Ai، عشان أي حد يقدر يشارك التطبيق على بروفايله في فيسبوك من غير أي صلاحيات ولا مراجعة.

الفكرة: فيسبوك مش بيسمح لأي تطبيق ينشر على بروفايل شخص. اللي بيحصل هنا إن الصفحة فيها Open Graph tags (صورة 1200×630 + عنوان + وصف)، وزرار «شارك على فيسبوك» بيفتح نافذة البوست في فيسبوك، والشخص هو اللي بيدوس نشر أو إلغاء.

## الملفات

```
apps/
  apps.json              بيانات الموقع وكل تطبيق (المصدر الوحيد للتعديل)
  build.js               بيبني الصفحات من apps.json
  index.html             صفحة الهَب (بتتولد)
  <slug>/index.html      صفحة كل تطبيق (بتتولد)
  <slug>/og.png          صورة المشاركة 1200×630 (بتتولد)
  og.png                 صورة مشاركة الهَب (بتتولد)
  favicon.png            أيقونة الموقع (بتتولد)
  og-src/*.html          مصادر صور المشاركة والأيقونة (HTML بيتصوّر بـ Chrome)
```

## إضافة تطبيق جديد

1. ضيف عنصر جديد في `apps.json` جوه `apps` (انسخ عنصر موجود وغيّر: `slug`, `name`, `tagline`, `short`, `desc`, `ogTitle`, `ogDesc`, `icon`, `favicon`, `shots`, `links`).
2. اعمل نسخة من `og-src/truth-or-dare.html` باسم `<slug>.html` وغيّر الصور والنصوص.
3. من الفولدر ده:

```bash
node build.js
CHROME="google-chrome --headless --disable-gpu --hide-scrollbars --force-device-scale-factor=1"
$CHROME --window-size=1200,630 --screenshot=./<slug>/og.png file://$PWD/og-src/<slug>.html
```

4. ارفع التعديلات على GitHub Pages، وبعدها اتأكد إن الصورة والعنوان بيظهروا في نافذة المشاركة.

## ملاحظات

- كل الروابط مطلقة (`og:url`, `og:image`) لأن فيسبوك بيقراها من برّه الصفحة.
- الصور المرجعية للتطبيق (الأيقونة والسكرين شوتس) مستضافة على `mo-khalefa.github.io/le3bet-alsaraha/`.
- مفيش أي سكربتات تحليلات ولا إعلانات ولا حسابات على الصفحات دي.
- لو اتغيّر اسم الدومين، عدّل `site.base` في `apps.json` وشغّل `node build.js` تاني.
