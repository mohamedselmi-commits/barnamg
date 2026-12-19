# برنامج الـ12 أسبوع

تطبيق تمارين يشتغل من غير نت (PWA): Workout و Mobility و Daily To-Do و Progress، مع نوتفكيشن.

- التطبيق: `index.html` و `sw.js` (بيتبنوا من فولدر `src` بـ `python3 src/build.py`).
- النوتفكيشن: GitHub Actions بيشغّل `notify/pick.mjs` كل ساعة، ولما يجي معاد من `notify/config.json` بيبعت إشارة للموبايل بـ `notify/send.mjs`. الموبايل نفسه هو اللي بيكتب نص النوتفكيشن من البيانات اللي على الموبايل.
- الإعداد مرة واحدة: من التطبيق ← More ← Notifications ← انسخ الكود، وحطه في Secret اسمه `PUSH_CONFIG`.
