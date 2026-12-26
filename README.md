# MoneyMap — خريطة فلوسك

خريطة فلوسك — نظام إدارة مالية شخصي بواسطة **Hossam Al-Zomor**
Your money, mapped — personal finance by **Hossam Al-Zomor**

**Live:** https://hosamelzomor.github.io/moneymap/

MoneyMap يساعدك تتابع حساباتك ومصاريفك وميزانياتك الشهرية، بالعربي والإنجليزي،
ويشتغل على الموبايل والكمبيوتر ويتثبت كتطبيق (PWA) ويشتغل من غير نت.

MoneyMap helps you track your accounts, expenses and monthly budgets, in Arabic
and English. It runs on phone and desktop, installs as an app (PWA), and works
offline.

## بياناتك عندك — Your data stays with you

- لا يوجد سيرفر يستقبل بياناتك. النظام بيشتغل بالكامل على جهازك، وبياناتك
  بتتسجل في متصفحك.
- مزامنة Google Drive اختيارية وبضغطة واحدة: ملف البيانات `moneymap-data.json` بيتنشأ داخل
  Google Drive الخاص بيك انت (ولو عندك ملف `fintrack-data.json` من النسخة القديمة بيكمل عليه)، بصلاحية `drive.file` فقط (الملف اللي أنشأه
  التطبيق نفسه). صاحب النظام لا يستطيع الوصول إلى بياناتك.
- There is no server receiving your data. The app runs entirely on your
  device and stores data in your browser.
- Google Drive sync is optional and one-tap: the `moneymap-data.json` data file is created inside
  **your own** Google Drive (an existing legacy `fintrack-data.json` keeps being used), with the `drive.file` permission only (the file
  the app itself created). The system owner cannot access your data.

## الاستخدام — Usage

افتح رابط النظام من المتصفح، وهيقابلك معالج إعداد البداية: حساباتك وأرصدتها الافتتاحية، اللي ليك واللي عليك ولمين، وبنود الدخل والمصاريف وفروعها. كل خطوة قابلة للتخطي، وتقدر تعيد فتح المعالج من دليل الاستخدام.
من قائمة المتصفح تقدر تثبته على شاشة موبايلك كتطبيق.

Open the app link in your browser and the first-run setup wizard walks you
through your accounts and opening balances, who owes you and who you owe, and
your income/expense categories and subcategories. Every step is skippable, and
you can re-open it from the user guide. From the browser menu you can install it on your home screen.

## حالة الإعداد — Setup status

- النسخة العامة منفصلة تمامًا عن نسخة صاحب النظام الشخصية وبياناته.
- ربط Drive بضغطة واحدة شغال: Client ID مضمّن في الكود وشاشة موافقة
  OAuth منشورة، وملف البيانات بيتنشأ في Drive الخاص بالمستخدم نفسه.
- This public version is fully separate from the owner's personal copy and data.
- One-tap Drive connect is live: the Client ID is embedded and the OAuth
  consent screen is published; the data file is created in the user's own Drive.

## قاعدة الدليل — Guide rule

قاعدة ثابتة (2026-12-26): دليل الاستخدام داخل النظام بالعربي والإنجليزي لازم
يوثّق كل ميزة واستخدام في النظام، وأي تعديل مستقبلي يضيف أو يغيّر سلوكًا
ظاهرًا للمستخدم لازم يحدّث الدليل باللغتين في نفس الرفعة تلقائيًا، من غير
ما يتطلب طلب منفصل.

Standing rule (2026-12-26): the in-app guide in Arabic and English must
document every feature and usage in the system, and any future change that
adds or changes user-facing behavior must update the guide in both languages
in the same push, automatically, without a separate request.

## التواصل — Contact

hosam.elzomor@gmail.com

Copyright © 2026 Hossam Al-Zomor. All Rights Reserved.
