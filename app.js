'use strict';
/* Kanz: save useful videos, links, notes and screenshots with one tap — and find them later. */

/* ---------- i18n ---------- */
const STR = {
  ar: {
    skip: 'تخطَّ', next: 'التالي', start: 'ابدأ الآن',
    ob1t: 'احفظ بضغطة مشاركة', ob1p: 'من إنستجرام أو تيك توك أو فيسبوك: اضغط «مشاركة» ثم اختر Kanz. لا نسخ ولا لصق ولا محادثات مع نفسك.',
    ob2t: 'يرتّب نفسه بنفسه', ob2p: 'يضع Kanz كل ما تحفظه في قسمه، ويكتب له عنوانًا وخلاصة. وأنت تضيف المفضلة والمجموعات متى شئت.',
    ob3t: 'تجده كما تتذكّره', ob3p: 'ابحث بكلماتك أو بصوتك، وأخفِ ما يخصّك في خزنة مشفّرة تُفتح بالبصمة. كل شيء محفوظ على جهازك.',
    obTyped: 'أداة تزيل خلفية الصور', cTools: 'أدوات ومواقع', cFitness: 'تمارين وصحة', cPlaces: 'أماكن', cFood: 'طعام ووصفات',
    vHome: 'الرئيسية', vSearch: 'البحث', anyTime: 'أي وقت', allCols: 'كل المجموعات', t1: 'آخر 24 ساعة', t7: 'آخر أسبوع', t30: 'آخر شهر', resN: n => `${n} نتيجة`, whySaved: 'لماذا حفظته؟', editSec: 'ملاحظتك وتنظيمه', busy: 'خوادم Gemini مشغولة الآن، حاول بعد دقيقة.', details: 'تفاصيل مهمة', catsTitle: 'الأقسام', vFav: 'المفضلة', vCols: 'المجموعات', vVault: 'الخزنة',
    settings: 'الإعدادات', back: 'رجوع', add: 'إضافة', close: 'إغلاق', save: 'حفظ', done: 'تم', more: 'خيارات',
    search: 'بحث', searchPh: 'ابحث بأي شيء تتذكّره…', voiceSearch: 'بحث بالصوت', smartSearch: 'بحث ذكي بالمعنى', searching: 'جارٍ البحث…',
    categories: 'الأقسام', all: 'الكل',
    count: n => n === 1 ? 'عنصر واحد محفوظ' : n === 2 ? 'عنصران محفوظان' : n <= 10 ? `${n} عناصر محفوظة` : `${n} عنصرًا محفوظًا`,
    itemsN: n => n === 0 ? 'فارغة' : n === 1 ? 'عنصر واحد' : n === 2 ? 'عنصران' : n <= 10 ? `${n} عناصر` : `${n} عنصرًا`,
    addTitle: 'أضف إلى كنزك', tLink: 'رابط', tNote: 'ملاحظة', tImage: 'صورة', link: 'الرابط', whatLiked: 'ما الذي أعجبك فيه؟', optional: '(اختياري)',
    notePh: 'مثال: أداة تزيل خلفية الصور', noteTitle: 'العنوان', noteText: 'النص', noteTextPh: 'اكتب فكرة قبل أن تنساها…',
    pickImage: 'اختر صورة أو لقطة شاشة', imageHint: 'لقطة شاشة لفيديو أعجبك تكفي', changeImage: 'تغيير الصورة',
    addToCols: 'أضف إلى مجموعة', newCol: 'مجموعة جديدة', dictate: 'إملاء صوتي',
    needLink: 'الصق رابطًا أولًا', needText: 'اكتب شيئًا أولًا', needImage: 'اختر صورة أولًا', imgFail: 'تعذّرت قراءة الصورة',
    clipTitle: 'رابط منسوخ، أتحفظه؟', clipSave: 'احفظه',
    saved: 'تم الحفظ', savedBefore: 'محفوظ من قبل، نقلناه إلى الأعلى', noLink: 'لم نجد رابطًا فيما تمت مشاركته',
    analyzing: 'جارٍ التحليل…', videoFrom: p => `فيديو من ${p}`, noteUntitled: 'ملاحظة', imageUntitled: 'صورة محفوظة',
    today: 'اليوم', week: 'هذا الأسبوع', month: 'هذا الشهر', older: 'أقدم', dueTitle: 'أردت العودة إلى هذه',
    emptyTitle: 'كنزك فارغ حتى الآن', emptyLead: 'احفظ أول فيديو مفيد بضغطة واحدة:',
    step1: 'افتح الفيديو على إنستجرام أو تيك توك أو فيسبوك', step2: 'اضغط <b>مشاركة</b> ثم اختر <b>Kanz</b>', step3: 'انتهى، حُفظ وصُنّف تلقائيًا',
    emptyKey: 'هل تريد التلخيص والبحث بالمعنى؟ أضف مفتاح Claude أو Gemini من <b>الإعدادات</b>.',
    favEmptyT: 'لا شيء في المفضلة بعد', favEmptyP: 'اضغط مطولًا على أي عنصر واختر «المفضلة»، أو اضغط النجمة داخله.',
    colEmptyT: 'هذه المجموعة فارغة', colEmptyP: 'اضغط مطولًا على أي عنصر واختر «أضف إلى مجموعة».',
    vaultEmptyT: 'الخزنة فارغة', vaultEmptyP: 'اضغط مطولًا على أي عنصر واختر «إلى الخزنة».',
    noResults: 'لا توجد نتائج مطابقة', noResultsHint: 'جرّب كلمة أخرى', noResultsSmart: 'جرّب «البحث الذكي بالمعنى» في الأعلى، أو كلمة أخرى',
    searchAllCats: 'ابحث في كل الأقسام', smartNone: 'لم نجد شيئًا قريبًا', smartFail: 'توقّف البحث الذكي: ',
    yourCols: 'مجموعاتك', autoCols: 'أقسام تلقائية', colName: 'اسم المجموعة', colNamePh: 'مثال: أفكار للنادي', color: 'اللون',
    create: 'إنشاء', editCol: 'تعديل المجموعة', deleteCol: 'حذف المجموعة', colDeleted: 'حُذفت المجموعة', colSaved: 'حُفظت المجموعة', needName: 'اكتب اسمًا للمجموعة',
    openVideo: 'افتح الرابط', summary: 'الخلاصة', points: 'النقاط', links: 'مواقع وأدوات مذكورة',
    aiErr: e => `التحليل الذكي متوقّف: ${e}. سيُعاد تلقائيًا عند فتح التطبيق مع وجود اتصال.`,
    igHint: 'لا يشارك إنستجرام نص المنشور، فاكتب كلمتين في الملاحظة ليسهل عليك العثور عليه.',
    yourNote: 'ملاحظتك', category: 'القسم', collections: 'المجموعات', remindMe: 'ذكّرني به', reanalyze: 'أعد التحليل', share: 'مشاركة', delete: 'حذف',
    fav: 'المفضلة', unfav: 'أزل النجمة', toVault: 'إلى الخزنة', fromVault: 'أخرِجه', favOn: 'أُضيف إلى المفضلة', favOff: 'أُزيل من المفضلة',
    movedIn: 'نُقل إلى الخزنة المشفّرة', movedOut: 'أُخرج من الخزنة', deleted: 'تم الحذف', undo: 'تراجع', restored: 'تمت الاستعادة',
    vaultSetT: 'أنشئ رمز الخزنة', vaultSetP: 'اختر رمزًا من 6 أرقام. ما تنقله إلى الخزنة يُشفَّر على جهازك، ولا يظهر في البحث ولا في المفضلة.',
    vaultConfirm: 'أعد إدخال الرمز للتأكيد', vaultMismatch: 'الرمزان غير متطابقين، ابدأ من جديد',
    vaultLockedT: 'الخزنة مقفلة', vaultLockedP: 'أدخل رمزك أو استخدم البصمة.', vaultLockedPNoBio: 'أدخل رمزك المكوّن من 6 أرقام.',
    vaultWrong: 'رمز غير صحيح', vaultReady: 'الخزنة جاهزة', vaultOpen: 'الخزنة مفتوحة ومشفّرة', lockNow: 'اقفل الآن', locked: 'قُفلت الخزنة',
    useBio: 'استخدم البصمة', bioPrompt: 'افتح خزنة Kanz', vaultNeedSetup: 'أنشئ رمز الخزنة أولًا', unlockTitle: 'افتح الخزنة', delKey: 'احذف رقمًا', working: 'لحظة…',
    ledgerSub: 'كنزك في أرقام', stSaved: 'محفوظ', stWeek: 'هذا الأسبوع', stFav: 'في المفضلة',
    appearance: 'المظهر', themeSystem: 'تلقائي', themeLight: 'فاتح', themeDark: 'داكن', language: 'اللغة', langArSub: 'واجهة عربية', langEnSub: 'English interface',
    vaultSec: 'الخزنة', vaultPin: 'رمز الخزنة', vaultPinOn: 'مفعّل · التشفير على جهازك', vaultPinOff: 'غير مُعدّ بعد، اضغط للإعداد',
    changePin: 'غيّر الرمز', changePinSub: 'يتطلّب فتح الخزنة', newPin: 'أدخل الرمز الجديد', pinChanged: 'تغيّر الرمز',
    bioRow: 'الفتح بالبصمة', bioSub: 'افتح الخزنة ببصمة الإصبع أو الوجه', bioNA: 'غير متاح على هذا الجهاز', bioOn: 'فُعّل الفتح بالبصمة',
    autoLock: 'قفل تلقائي', autoLockSub: 'تُقفل الخزنة تلقائيًا بعد 30 ثانية من مغادرة التطبيق',
    resetVault: 'امسح الخزنة', resetVaultSub: 'إذا نسيت الرمز: يحذف كل ما في الخزنة نهائيًا', confirmAgain: 'اضغط مرة أخرى للتأكيد', vaultReset: 'مُسحت الخزنة',
    ai: 'الذكاء الاصطناعي', aiHelp: 'التلخيص والتصنيف الذكي وقراءة لقطات الشاشة والبحث بالمعنى تعمل بمفتاح API خاص بك من Claude أو Gemini. يُحفظ المفتاح على جهازك فقط، وما في الخزنة لا يُرسَل أبدًا.', provider: 'المزوّد', claudeSub: 'مدفوع حسب الاستخدام', geminiSub: 'فيه حصة مجانية', getKey: 'احصل على مفتاح من', geminiFree: 'في الحصة المجانية قد تستخدم Google ما يُرسَل لها لتحسين نماذجها.', quota: 'انتهت الحصة المتاحة حاليًا، حاول لاحقًا',
    apiKey: 'مفتاح API', model: 'النموذج', keySaved: 'حُفظ المفتاح', reminders: 'التذكيرات',
    remHelpWeb: 'يظهر التذكير عندما يكون التطبيق مفتوحًا أو عند فتحه بعد موعده.', remHelpNative: 'يصلك التذكير في موعده حتى لو كان التطبيق مغلقًا.',
    enableNotif: 'تفعيل الإشعارات', notifOn: 'الإشعارات مفعّلة', notifOff: 'الإشعارات معطّلة من إعدادات المتصفح',
    data: 'البيانات', export: 'تصدير نسخة احتياطية', exportSub: 'ملف واحد في التنزيلات', import: 'استيراد نسخة', importSub: 'من ملف Kanz أو خزنة سابق',
    clearAll: 'امسح كل البيانات', clearAllSub: 'يحذف كل المحفوظات والمجموعات والخزنة من هذا الجهاز', cleared: 'مُسحت البيانات',
    helpSec: 'المساعدة', replayOb: 'أعد عرض الجولة التعريفية', replayObSub: 'ثلاث شاشات قصيرة',
    accounts: 'الحسابات المرتبطة', accountsHelp: 'سجّل دخولك مرة واحدة ليتمكّن كنز من فتح الفيديو وتلخيصه. كلمة المرور تُكتب في صفحة المنصة نفسها ولا يراها كنز.',
    syncSec: 'المزامنة بين الأجهزة', syncRow: 'مزامنة Google Drive', syncRowSub: 'اربط حسابك لترى محفوظاتك من الماك أو الويندوز',
    syncNow: 'مزامنة الآن', syncConnect: 'ربط', syncing: 'جارِ المزامنة…', syncLast: s => `آخر مزامنة: ${s}`,
    syncDone: 'كل حاجة محدّثة', syncDoneN: n => `تمت المزامنة، ${n} تحديث`, syncErr: 'تعذّرت المزامنة، حاول مرة أخرى',
    syncNoSetup: 'المزامنة من الكمبيوتر محتاجة إعداد Google Cloud الأول',
    syncDisconnect: 'فصل المزامنة', syncDisconnectSub: 'بياناتك تبقى محفوظة على Drive، بس هذا الجهاز هيبطّل المزامنة التلقائية',
    syncOff: 'اتفصلت المزامنة من هذا الجهاز',
    syncHelp: 'بتتخزن نسخة من محفوظاتك في مكان خاص بكنز جوه حساب Google Drive بتاعك، ومحدش يشوفها غيرك. مفاتيح الذكاء الاصطناعي والحسابات المرتبطة ما بتتزامنش.',
    linked: 'مرتبط', notLinked: 'غير مرتبط', linkBtn: 'ربط', unlinkBtn: 'فك الربط', unlinked: 'تم فك الربط',
    sumVideo: 'لخّص الفيديو', sumWorking: 'يشاهد Gemini الفيديو…', sumDone: 'تم تلخيص الفيديو', needGemini: 'تلخيص الفيديو يحتاج مفتاح Gemini من الإعدادات.',
    transcript: 'ما قيل في الفيديو', askTitle: 'اسأل عن هذا الفيديو', askPh: 'مثلًا: ما المقادير؟', askBtn: 'اسأل', askWorking: 'جارٍ التفكير…',
    vErr_no_video: 'تعذّر الوصول إلى الفيديو. اربط حسابك من الإعدادات، أو شارك ملف الفيديو نفسه مع كنز.',
    vErr_too_big: 'الفيديو أكبر من المسموح.', vErr_gone: 'ملف الفيديو لم يعد موجودًا، شاركه مرة أخرى.', vErr_quota: 'انتهت حصة Gemini مؤقتًا، جرّب لاحقًا.', vErr_key: 'مفتاح Gemini غير صالح.',
    vErr: 'تعذّر تلخيص الفيديو',  videoShared: 'فيديو محفوظ',
    aboutLine: 'كل بياناتك على جهازك. لا حسابات ولا خوادم.', version: v => `الإصدار ${v}`,
    remindBody: 'أردت العودة إلى هذا', voiceNA: 'الإملاء الصوتي غير مدعوم هنا', voiceErr: 'لم أسمع جيدًا، حاول مرة أخرى',
    exported: n => `حُفظ في التنزيلات: ${n}`, exportFail: 'تعذّر الحفظ، حاول مرة أخرى', imported: n => `أُضيف ${n} عنصر`, importBad: 'هذا الملف ليس نسخة من Kanz',
    importSkipped: n => `وتُخطّي ${n} من خزنة أخرى`, keyBad: 'المفتاح غير صحيح', badReply: 'رد غير مفهوم', hasReminder: 'عليه تذكير', isFav: 'في المفضلة'
  },
  en: {
    skip: 'Skip', next: 'Next', start: 'Get started',
    ob1t: 'Save with one Share tap', ob1p: 'On Instagram, TikTok or Facebook, tap Share and pick Kanz. No copying, no pasting, no chats with yourself.',
    ob2t: 'It sorts itself', ob2p: 'Kanz files everything into the right category and writes a title and summary. Add favorites and collections whenever you like.',
    ob3t: 'Find it the way you remember it', ob3p: 'Search in your own words or by voice, and hide personal things in an encrypted vault that opens with your fingerprint. Everything stays on your phone.',
    obTyped: 'tool that removes backgrounds', cTools: 'Tools & sites', cFitness: 'Fitness', cPlaces: 'Places', cFood: 'Recipes',
    vHome: 'Home', vSearch: 'Search', anyTime: 'Any time', allCols: 'All collections', t1: 'Last 24 hours', t7: 'Last week', t30: 'Last month', resN: n => `${n} results`, whySaved: 'Why you saved this', editSec: 'Your note & organizing', busy: 'Gemini is busy right now; try again in a minute.', details: 'Key details', catsTitle: 'Categories', vFav: 'Favorites', vCols: 'Collections', vVault: 'Vault',
    settings: 'Settings', back: 'Back', add: 'Add', close: 'Close', save: 'Save', done: 'Done', more: 'Options',
    search: 'Search', searchPh: 'Search anything you remember…', voiceSearch: 'Voice search', smartSearch: 'Smart search by meaning', searching: 'Searching…',
    categories: 'Categories', all: 'All',
    count: n => n === 1 ? '1 saved item' : `${n} saved items`,
    itemsN: n => n === 0 ? 'Empty' : n === 1 ? '1 item' : `${n} items`,
    addTitle: 'Add to your Kanz', tLink: 'Link', tNote: 'Note', tImage: 'Image', link: 'Link', whatLiked: 'What did you like about it?', optional: '(optional)',
    notePh: 'e.g. a tool that removes image backgrounds', noteTitle: 'Title', noteText: 'Text', noteTextPh: 'Write an idea down before it slips…',
    pickImage: 'Choose an image or screenshot', imageHint: 'A screenshot of a video you liked is enough', changeImage: 'Change image',
    addToCols: 'Add to a collection', newCol: 'New collection', dictate: 'Dictate',
    needLink: 'Paste a link first', needText: 'Write something first', needImage: 'Choose an image first', imgFail: 'Could not read that image',
    clipTitle: 'Copied link — save it?', clipSave: 'Save',
    saved: 'Saved', savedBefore: 'Already saved, moved it to the top', noLink: 'No link found in what was shared',
    analyzing: 'Analyzing…', videoFrom: p => `Video from ${p}`, noteUntitled: 'Note', imageUntitled: 'Saved image',
    today: 'Today', week: 'This week', month: 'This month', older: 'Older', dueTitle: 'You wanted to come back to these',
    emptyTitle: 'Your Kanz is empty for now', emptyLead: 'Save your first useful video in one tap:',
    step1: 'Open the video on Instagram, TikTok or Facebook', step2: 'Tap <b>Share</b>, then choose <b>Kanz</b>', step3: 'Done. It is saved and sorted for you',
    emptyKey: 'Want summaries and search by meaning? Add a Claude or Gemini key in <b>Settings</b>.',
    favEmptyT: 'No favorites yet', favEmptyP: 'Long-press any item and pick “Favorite”, or tap the star inside it.',
    colEmptyT: 'This collection is empty', colEmptyP: 'Long-press any item and pick “Add to a collection”.',
    vaultEmptyT: 'The vault is empty', vaultEmptyP: 'Long-press any item and pick “To vault”.',
    noResults: 'No matches', noResultsHint: 'Try another word', noResultsSmart: 'Try “Smart search by meaning” above, or another word',
    searchAllCats: 'Search all categories', smartNone: 'Nothing close found', smartFail: 'Smart search stopped: ',
    yourCols: 'Your collections', autoCols: 'Automatic categories', colName: 'Collection name', colNamePh: 'e.g. Gym ideas', color: 'Color',
    create: 'Create', editCol: 'Edit collection', deleteCol: 'Delete collection', colDeleted: 'Collection deleted', colSaved: 'Collection saved', needName: 'Give the collection a name',
    openVideo: 'Open link', summary: 'Summary', points: 'Key points', links: 'Sites and tools mentioned',
    aiErr: e => `AI analysis paused: ${e}. It will retry when you open the app online.`,
    igHint: 'Instagram does not share the caption, so add a couple of words in the note to find it easily.',
    yourNote: 'Your note', category: 'Category', collections: 'Collections', remindMe: 'Remind me', reanalyze: 'Analyze again', share: 'Share', delete: 'Delete',
    fav: 'Favorite', unfav: 'Unfavorite', toVault: 'To vault', fromVault: 'Take out', favOn: 'Added to favorites', favOff: 'Removed from favorites',
    movedIn: 'Moved to the encrypted vault', movedOut: 'Taken out of the vault', deleted: 'Deleted', undo: 'Undo', restored: 'Restored',
    vaultSetT: 'Create a vault PIN', vaultSetP: 'Pick a 6-digit PIN. What you move into the vault is encrypted on your phone and never shows in search or favorites.',
    vaultConfirm: 'Enter the PIN again to confirm', vaultMismatch: 'The PINs did not match, start again',
    vaultLockedT: 'The vault is locked', vaultLockedP: 'Enter your PIN or use your fingerprint.', vaultLockedPNoBio: 'Enter your 6-digit PIN.',
    vaultWrong: 'Wrong PIN', vaultReady: 'Your vault is ready', vaultOpen: 'Vault open · encrypted', lockNow: 'Lock now', locked: 'Vault locked',
    useBio: 'Use fingerprint', bioPrompt: 'Unlock your Kanz vault', vaultNeedSetup: 'Create a vault PIN first', unlockTitle: 'Unlock the vault', delKey: 'Delete digit', working: 'One moment…',
    ledgerSub: 'Your collection in numbers', stSaved: 'Saved', stWeek: 'This week', stFav: 'Favorites',
    appearance: 'Appearance', themeSystem: 'Auto', themeLight: 'Light', themeDark: 'Dark', language: 'Language', langArSub: 'واجهة عربية', langEnSub: 'English interface',
    vaultSec: 'Vault', vaultPin: 'Vault PIN', vaultPinOn: 'On · encrypted on this phone', vaultPinOff: 'Not set up yet, tap to set up',
    changePin: 'Change PIN', changePinSub: 'Needs the vault unlocked', newPin: 'Enter the new PIN', pinChanged: 'PIN changed',
    bioRow: 'Fingerprint unlock', bioSub: 'Open the vault with your fingerprint or face', bioNA: 'Not available on this device', bioOn: 'Fingerprint unlock is on',
    autoLock: 'Auto-lock', autoLockSub: 'The vault locks itself 30 seconds after you leave the app',
    resetVault: 'Erase vault', resetVaultSub: 'Forgot your PIN? Permanently deletes everything in the vault', confirmAgain: 'Tap again to confirm', vaultReset: 'Vault erased',
    ai: 'AI', aiHelp: 'Summaries, smart categories, reading screenshots and search by meaning use your own Claude or Gemini API key. The key stays on this device, and vault items are never sent.', provider: 'Provider', claudeSub: 'Pay as you go', geminiSub: 'Has a free tier', getKey: 'Get a key at', geminiFree: 'On the free tier, Google may use what is sent to improve its models.', quota: 'Usage quota reached for now, try again later',
    apiKey: 'API key', model: 'Model', keySaved: 'Key saved', reminders: 'Reminders',
    remHelpWeb: 'Reminders show while the app is open, or when you open it after the due time.', remHelpNative: 'Reminders arrive on time, even when the app is closed.',
    enableNotif: 'Enable notifications', notifOn: 'Notifications are on', notifOff: 'Notifications are blocked in browser settings',
    data: 'Data', export: 'Export a backup', exportSub: 'One file in Downloads', import: 'Import a backup', importSub: 'From a Kanz or older Khazna file',
    clearAll: 'Erase all data', clearAllSub: 'Deletes every saved item, collection and the vault from this phone', cleared: 'Data erased',
    helpSec: 'Help', replayOb: 'Replay the intro', replayObSub: 'Three short screens',
    accounts: 'Linked accounts', accountsHelp: 'Sign in once so Kanz can open and summarize videos. You type your password on the platform\'s own page; Kanz never sees it.',
    syncSec: 'Sync across devices', syncRow: 'Google Drive sync', syncRowSub: 'Connect your account to see your saves on Mac or Windows too',
    syncNow: 'Sync now', syncConnect: 'Connect', syncing: 'Syncing…', syncLast: s => `Last synced: ${s}`,
    syncDone: 'Everything is up to date', syncDoneN: n => `Synced, ${n} updated`, syncErr: 'Sync failed, try again',
    syncNoSetup: 'Syncing from a computer needs the Google Cloud setup first',
    syncDisconnect: 'Disconnect sync', syncDisconnectSub: 'Your data stays on Drive, but this device will stop syncing automatically',
    syncOff: 'Sync disconnected on this device',
    syncHelp: 'A copy of your saves is stored in a private space just for Kanz inside your Google Drive account, visible only to you. AI keys and linked accounts are never synced.',
    linked: 'Linked', notLinked: 'Not linked', linkBtn: 'Link', unlinkBtn: 'Unlink', unlinked: 'Unlinked',
    sumVideo: 'Summarize video', sumWorking: 'Gemini is watching the video…', sumDone: 'Video summarized', needGemini: 'Video summaries need a Gemini key in Settings.',
    transcript: 'What was said', askTitle: 'Ask about this video', askPh: 'e.g. What are the ingredients?', askBtn: 'Ask', askWorking: 'Thinking…',
    vErr_no_video: 'Could not reach the video. Link your account in Settings, or share the video file itself to Kanz.',
    vErr_too_big: 'The video is too large.', vErr_gone: 'The video file is gone; share it again.', vErr_quota: 'Gemini quota is used up for now; try later.', vErr_key: 'The Gemini key is not valid.',
    vErr: 'Could not summarize the video', videoShared: 'Saved video',
    aboutLine: 'Everything stays on your phone. No accounts, no servers.', version: v => `Version ${v}`,
    remindBody: 'You wanted to come back to this', voiceNA: 'Dictation is not supported here', voiceErr: 'Didn’t catch that, try again',
    exported: n => `Saved to Downloads: ${n}`, exportFail: 'Could not save, try again', imported: n => `Added ${n} items`, importBad: 'This file is not a Kanz backup',
    importSkipped: n => `and skipped ${n} from another vault`, keyBad: 'Invalid API key', badReply: 'Unreadable reply', hasReminder: 'Has a reminder', isFav: 'Favorite'
  }
};
const CAT_LABELS = {
  ar: { tools: 'أدوات ومواقع', business: 'عمل وأعمال', fitness: 'تمارين وصحة', places: 'أماكن', learning: 'تعليم ومعلومات', food: 'طعام ووصفات', other: 'متنوّع' },
  en: { tools: 'Tools & sites', business: 'Work & business', fitness: 'Fitness & health', places: 'Places', learning: 'Learning', food: 'Food & recipes', other: 'Other' }
};
const PF_LABELS = {
  ar: { instagram: 'إنستجرام', tiktok: 'تيك توك', facebook: 'فيسبوك', youtube: 'يوتيوب', x: 'إكس', web: 'رابط', note: 'ملاحظة', image: 'صورة' },
  en: { instagram: 'Instagram', tiktok: 'TikTok', facebook: 'Facebook', youtube: 'YouTube', x: 'X', web: 'Link', note: 'Note', image: 'Image' }
};
const CAT_WORDS = {
  tools: ['tool','app','website','site','ai','chatgpt','canva','figma','photoshop','extension','plugin','software','design','free','أداة','اداه','تطبيق','موقع','برنامج','ذكاء','اضافه','ابليكيشن','تصميم'],
  business: ['business','marketing','sales','money','startup','career','job','cv','linkedin','brand','client','productivity','بيزنس','تسويق','مبيعات','فلوس','مال','شغل','عمل','وظيفه','مشروع','عميل','براند','اداره','ربح','استثمار','انتاجيه'],
  fitness: ['workout','gym','exercise','fitness','abs','diet','yoga','stretch','health','sleep','تمرين','تمارين','جيم','رياضه','دايت','صحه','كارديو','عضلات','بطن','نوم','نادي'],
  places: ['cafe','restaurant','place','travel','hotel','beach','trip','visit','location','كافيه','مقهي','مطعم','مكان','اماكن','سفر','فندق','رحله','خروجه','زياره','الساحل','دهب','القاهره','اسكندريه'],
  learning: ['learn','course','tutorial','english','tips','how to','history','science','book','study','تعلم','كورس','دوره','شرح','انجليزي','معلومه','نصيحه','تاريخ','علم','كتاب','مذاكره','ازاي','كيف','طريقه'],
  food: ['recipe','food','cook','chicken','cake','pasta','breakfast','وصفه','اكل','طعام','طبخ','فراخ','دجاج','كيك','مكرونه','فطار','فطور','حلويات','عشا','غدا'],
  other: []
};
const CATS = Object.keys(CAT_WORDS);
const PLATFORMS = {
  instagram: /instagram\.com|instagr\.am/, tiktok: /tiktok\.com/, facebook: /facebook\.com|fb\.watch|fb\.com/,
  youtube: /youtube\.com|youtu\.be/, x: /(^|\/\/|\.)x\.com|twitter\.com/, web: /./
};
const COL_COLORS = ['#0E7A5C', '#2F6FB0', '#5B4BB5', '#A1395F', '#B4520E', '#8A6410', '#3D6B73', '#5E655F'];
const PF_KEYS = Object.keys(PF_LABELS.en);
/* Imported/synced items come from outside this device (a file, another browser, another account's Drive data);
   clamp their category/platform to known values and their image to an actual data: image URI before they ever reach render(). */
function sanitizeIncoming(it) {
  it.id = String(it.id);
  if (it.category && !CATS.includes(it.category)) it.category = 'other';
  if (it.platform && !PF_KEYS.includes(it.platform)) it.platform = 'web';
  if (it.image && !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(it.image)) it.image = null;
  return it;
}
const VERSION = '2.7';

const N = window.KhaznaNative || null; // present inside the Android app
const natCbs = {};
window.__nat = (id, res) => { const cb = natCbs[id]; delete natCbs[id]; if (cb) cb(res || {}); };
const nat = (method, ...args) => new Promise(res => { const id = Math.random().toString(36).slice(2); natCbs[id] = res; N[method](id, ...args); });
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const ls = (k, v) => v === undefined ? localStorage.getItem(k) : v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v);
const prefs = {
  get provider() { return ls('kz_provider') || 'claude'; }, set provider(v) { ls('kz_provider', v); },
  get key() { return ls(this.provider === 'gemini' ? 'kz_gkey' : 'kz_key') || ''; },
  set key(v) { ls(this.provider === 'gemini' ? 'kz_gkey' : 'kz_key', v.trim()); },
  get model() { return this.provider === 'gemini' ? (ls('kz_gmodel') || 'gemini-flash-latest') : (ls('kz_model') || 'claude-haiku-5-5'); },
  set model(v) { ls(this.provider === 'gemini' ? 'kz_gmodel' : 'kz_model', v); },
  get theme() { return ls('kz_theme') || 'system'; }, set theme(v) { ls('kz_theme', v); },
  get lang() { return ls('kz_lang') || 'ar'; }, set lang(v) { ls('kz_lang', v); },
  get onboarded() { return !!ls('kz_onboarded'); }, set onboarded(v) { ls('kz_onboarded', v ? '1' : null); }
};
const t = (k, ...a) => { const v = STR[prefs.lang][k] ?? STR.ar[k] ?? k; return typeof v === 'function' ? v(...a) : v; };
const catLabel = c => CAT_LABELS[prefs.lang][c] || c;
const pfLabel = p => PF_LABELS[prefs.lang][p] || p;
const locale = () => prefs.lang === 'ar' ? 'ar-u-nu-latn' : 'en';
const state = {
  items: [], cat: 'all', fcol: 'all', ftime: 'any', q: '', smartIds: null, view: 'home', col: null,
  cols: JSON.parse(ls('kz_cols') || '[]'),
  vaultKey: null, vaultItems: [], hiddenAt: 0
};
const saveCols = () => ls('kz_cols', JSON.stringify(state.cols));

/* ---------- theme & language ---------- */
const darkMQ = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => prefs.theme === 'dark' || (prefs.theme === 'system' && darkMQ.matches);
function applyTheme() {
  const dark = isDark();
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('meta[name=theme-color]').content = dark ? '#0B0F0D' : '#F6F5F0';
  if (N && N.setDarkBars) N.setDarkBars(dark);
}
darkMQ.addEventListener('change', () => { applyTheme(); if (!$('#settings').hidden) renderSettings(); });
function applyLang() {
  const l = prefs.lang, d = document.documentElement;
  d.lang = l; d.dir = l === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  $('#obLangText').textContent = l === 'ar' ? 'English' : 'العربية';
  obUpdate();
  render();
  if (!$('#settings').hidden) renderSettings();
}

/* ---------- storage (IndexedDB) ---------- */
let dbp;
function db() {
  return dbp ||= new Promise((res, rej) => {
    const r = indexedDB.open('khazna', 1); // same database as v1, so saved items carry over
    r.onupgradeneeded = () => r.result.createObjectStore('items', { keyPath: 'id' });
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
async function tx(mode, fn) {
  const d = await db();
  return new Promise((res, rej) => {
    const x = d.transaction('items', mode); const out = fn(x.objectStore('items'));
    x.oncomplete = () => res(out && out.result !== undefined ? out.result : out); x.onerror = () => rej(x.error);
  });
}
const getAll = () => tx('readonly', s => s.getAll());
const put = (item, keepTimestamp) => { if (!keepTimestamp) item.updatedAt = Date.now(); return tx('readwrite', s => s.put(item)); };
const del = id => tx('readwrite', s => s.delete(id));
const clearStore = () => tx('readwrite', s => s.clear());

/* ---------- helpers ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').toLowerCase().replace(/[ً-ٰٟـ]/g, '')
  .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
const findUrl = s => (String(s || '').match(/https?:\/\/[^\s"'<>]+/) || [])[0] || '';
const platformOf = url => Object.keys(PLATFORMS).find(k => PLATFORMS[k].test(url)) || 'web';
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const icon = (id, cls = '') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
const kindOf = i => i.type === 'note' ? 'note' : i.type === 'image' ? 'image' : i.platform || 'web';
const clip = (s, n) => s.length > n ? s.slice(0, n - 2) + '…' : s;
const vibrate = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch {} };
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function cleanUrl(u) {
  try { const x = new URL(u); ['igsh', 'igshid', 'utm_source', 'utm_medium', 'utm_campaign', 'mibextid', 'si', '_r', '_t'].forEach(p => x.searchParams.delete(p)); return x.toString(); }
  catch { return u; }
}
function ago(ts) {
  const rtf = new Intl.RelativeTimeFormat(locale(), { numeric: 'auto' });
  const s = (ts - Date.now()) / 1000, m = s / 60, h = m / 60, d = h / 24;
  if (Math.abs(m) < 1) return rtf.format(0, 'second');
  if (Math.abs(h) < 1) return rtf.format(Math.round(m), 'minute');
  if (Math.abs(d) < 1) return rtf.format(Math.round(h), 'hour');
  if (Math.abs(d) < 30) return rtf.format(Math.round(d), 'day');
  return new Date(ts).toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: 'numeric' });
}
let toastT;
function toast(msg, action) {
  const el = $('#toast'); el.textContent = ''; el.append(document.createTextNode(msg));
  el.classList.toggle('plain', !action);
  if (action) { const b = document.createElement('button'); b.type = 'button'; b.textContent = action.label; b.onclick = () => { el.classList.remove('on'); action.run(); }; el.append(b); }
  el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), action ? 5000 : 3000);
}
const timeout = (p, ms) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error('timeout')), ms))]);
function displayTitle(i) {
  if (i.type === 'note') { const s = i.title || (i.text || '').split('\n')[0].trim(); return s ? clip(s, 90) : t('noteUntitled'); }
  const s = i.title || i.rawTitle || i.note || (i.sharedText || '').replace(/#[\p{L}\p{N}_]+/gu, '').trim();
  if (s) return clip(s, 90);
  return i.type === 'image' ? t('imageUntitled') : t('videoFrom', pfLabel(i.platform));
}

/* ---------- vault crypto: AES-GCM, the vault key is wrapped by a PBKDF2 key from the PIN ---------- */
const VAULT_FIELDS = ['url', 'title', 'rawTitle', 'summary', 'note', 'author', 'sharedText', 'sharedTitle', 'tags', 'extracted', 'thumb', 'image', 'transcript', 'qa', 'localVideo', 'videoDone', 'text', 'category', 'platform', 'collections', 'type'];
const te = new TextEncoder(), td = new TextDecoder();
function b64e(buf) { const b = new Uint8Array(buf); let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(s); }
function b64d(s) { const bin = atob(s); const b = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i); return b; }
const vaultMeta = () => JSON.parse(ls('kz_vault') || 'null');
async function kekFrom(pin, salt, iter) {
  const base = await crypto.subtle.importKey('raw', te.encode(pin), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function aesEnc(key, bytes) { const iv = crypto.getRandomValues(new Uint8Array(12)); const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes); return { iv: b64e(iv), ct: b64e(ct) }; }
const aesDec = (key, o) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64d(o.iv) }, key, b64d(o.ct));
async function wrapForPin(raw, pin) {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iter = 310000;
  return { v: 1, salt: b64e(salt), iter, wrapped: await aesEnc(await kekFrom(pin, salt, iter), raw) };
}
async function vaultCreate(pin) {
  const raw = crypto.getRandomValues(new Uint8Array(32));
  ls('kz_vault', JSON.stringify(await wrapForPin(raw, pin)));
  await setVaultOpen(raw);
}
async function vaultUnlockPin(pin) {
  const m = vaultMeta(); if (!m) return false;
  try { const raw = new Uint8Array(await aesDec(await kekFrom(pin, b64d(m.salt), m.iter), m.wrapped)); await setVaultOpen(raw); return true; }
  catch { return false; }
}
async function setVaultOpen(raw) {
  state.vaultKey = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
  state.raw = raw; // held only while open: needed to re-wrap for a new PIN or for the fingerprint
  state.vaultItems = [];
  for (const stub of state.items.filter(i => i.locked)) {
    try { state.vaultItems.push({ ...stub, ...JSON.parse(td.decode(await aesDec(state.vaultKey, stub.enc))) }); } catch { /* from another vault */ }
  }
}
function vaultLock(silent) {
  if (!state.vaultKey) return;
  state.vaultKey = null; state.raw = null; state.vaultItems = [];
  $$('dialog[open]').forEach(d => { if (d.dataset.vault) d.close(); });
  if (state.view === 'vault') render();
  if (!silent) toast(t('locked'));
}
async function sealItem(i) { // decrypted item in memory -> encrypted stub on disk
  const secret = {}; VAULT_FIELDS.forEach(k => { if (i[k] !== undefined) secret[k] = i[k]; });
  const stub = { id: i.id, createdAt: i.createdAt, locked: true, enc: await aesEnc(state.vaultKey, te.encode(JSON.stringify(secret))) };
  await put(stub);
  const at = state.items.findIndex(x => x.id === i.id); if (at > -1) state.items[at] = stub; else state.items.push(stub);
}
const bioReady = () => !!(N && N.bioAvailable && N.bioAvailable());
const bioEnabled = () => bioReady() && !!ls('kz_vault_bio');
const bioCbs = {};
window.__bio = (key, ok) => { const cb = bioCbs[key]; delete bioCbs[key]; if (cb) cb(ok); };
function bioUnlock() {
  return new Promise(res => {
    if (!bioEnabled()) return res(false);
    const key = uid(); bioCbs[key] = async ok => {
      if (!ok) return res(false);
      try { await setVaultOpen(b64d(N.ksUnwrap(ls('kz_vault_bio')))); res(true); } catch { res(false); }
    };
    N.bioAuth(key, t('bioPrompt'), t('close'));
  });
}
async function enableBio() {
  if (!state.raw || !bioReady()) return false;
  const w = N.ksWrap(b64e(state.raw)); if (!w) return false;
  ls('kz_vault_bio', w); toast(t('bioOn')); return true;
}
async function ensureVaultOpen() {
  if (state.vaultKey) return true;
  if (!vaultMeta()) { toast(t('vaultNeedSetup')); setView('vault'); return false; }
  if (await bioUnlock()) return true;
  return pinDialog({ title: t('unlockTitle'), check: async pin => { const ok = await vaultUnlockPin(pin); if (!ok) toast(t('vaultWrong')); return ok; } });
}

/* ---------- PIN pad ---------- */
function pinPad(host, { title, sub, onPin, bio }) {
  let buf = '';
  host.innerHTML = `<div class="vault-ic">${icon('i-lock')}</div><h2>${esc(title)}</h2><p>${esc(sub)}</p>
    <div class="pin-dots" aria-live="polite">${'<i></i>'.repeat(6)}</div>
    <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button type="button" data-k="${n}">${n}</button>`).join('')}
      ${bio ? `<button type="button" class="ghost" data-k="bio" aria-label="${t('useBio')}">${icon('i-finger')}</button>` : '<span class="blank"></span>'}
      <button type="button" data-k="0">0</button>
      <button type="button" class="ghost" data-k="del" aria-label="${t('delKey')}">${icon('i-del')}</button></div>`;
  const dots = $('.pin-dots', host), p = $('p', host);
  const paint = () => $$('i', dots).forEach((d, n) => d.classList.toggle('on', n < buf.length));
  const pad = {
    reset() { buf = ''; paint(); },
    fail() { buf = ''; paint(); dots.classList.remove('bad'); void dots.offsetWidth; dots.classList.add('bad'); vibrate(60); },
    say(s) { sub = s; p.textContent = s; }
  };
  host.onclick = async e => {
    const b = e.target.closest('[data-k]'); if (!b || host.dataset.busy) return;
    const k = b.dataset.k;
    if (k === 'bio') return bio();
    if (k === 'del') buf = buf.slice(0, -1); else if (buf.length < 6) buf += k;
    paint();
    if (buf.length < 6) return;
    host.dataset.busy = '1'; p.textContent = t('working');
    const ok = await onPin(buf, pad);
    delete host.dataset.busy;
    if (ok === false) { p.textContent = sub; pad.fail(); }
    else if (ok === 'again') { p.textContent = sub; pad.reset(); }
  };
  return pad;
}
/* check(pin, pad) resolves true (done), false (wrong: shake) or 'again' (ask for another entry) */
function pinDialog({ title, sub, check, allowBio = true }) {
  return new Promise(res => {
    const d = $('#dlgPin'), f = $('#pinForm'); d.dataset.vault = '1';
    f.innerHTML = `<span class="grabber" aria-hidden="true"></span><div class="vault-gate" id="pinHost"></div>`;
    let done = false;
    const useBio = allowBio && bioEnabled();
    pinPad($('#pinHost'), {
      title, sub: sub || t(useBio ? 'vaultLockedP' : 'vaultLockedPNoBio'),
      bio: useBio ? async () => { if (await bioUnlock()) { done = true; d.close(); res(true); } } : null,
      onPin: async (pin, pad) => { const ok = await check(pin, pad); if (ok === true) { done = true; d.close(); res(true); } return ok; }
    });
    d.onclose = () => { d.onclose = null; if (!done) res(false); };
    d.showModal();
  });
}

/* ---------- enrichment ---------- */
async function fetchMeta(url, platform) {
  const tries = [];
  if (platform === 'tiktok') tries.push('https://www.tiktok.com/oembed?url=' + encodeURIComponent(url));
  tries.push('https://noembed.com/embed?url=' + encodeURIComponent(url));
  for (const u of tries) {
    try {
      const r = await timeout(fetch(u), 7000); if (!r.ok) continue;
      const j = await r.json(); if (j.error) continue;
      return { title: j.title || '', author: j.author_name || '', thumb: j.thumbnail_url || '' };
    } catch { /* try next */ }
  }
  return {};
}
function localClassify(text) {
  const s = norm(text); let best = 'other', score = 0;
  for (const c of CATS) {
    const n = CAT_WORDS[c].reduce((a, w) => a + (s.includes(norm(w)) ? 1 : 0), 0);
    if (n > score) { score = n; best = c; }
  }
  const links = (String(text).match(/https?:\/\/[^\s]+/g) || []).filter(l => !/instagram|tiktok|facebook/.test(l));
  const tags = [...new Set((String(text).match(/#[\p{L}\p{N}_]+/gu) || []).map(h => h.slice(1)))].slice(0, 5);
  return { category: best, tags, extracted: { links, points: [] } };
}
const parseJson = txt => { const m = String(txt || '').match(/\{[\s\S]*\}/); if (!m) throw new Error(t('badReply')); return JSON.parse(m[0]); };
const askAI = (system, content, maxTokens) => prefs.provider === 'gemini' ? askGemini(system, content, maxTokens) : askClaude(system, content, maxTokens);
async function askGemini(system, content, maxTokens = 900, ms = 45000, tries = 2) {
  const blocks = typeof content === 'string' ? [{ type: 'text', text: content }] : content;
  const parts = blocks.map(b => b.type === 'image' ? { inline_data: { mime_type: b.source.media_type, data: b.source.data } }
    : b.type === 'file' ? { file_data: b.mime ? { mime_type: b.mime, file_uri: b.uri } : { file_uri: b.uri } } : { text: b.text });
  const r = await timeout(fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(prefs.model)}:generateContent`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': prefs.key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts }],
      generationConfig: { maxOutputTokens: Math.max(4096, maxTokens), responseMimeType: 'application/json' } // room for the model's own reasoning
    })
  }), ms);
  if (!r.ok) {
    let m = `HTTP ${r.status}`, bad = r.status === 401 || r.status === 403;
    try { const e = (await r.json()).error; m = e.message || m; if (/API_KEY_INVALID|API key not valid/i.test(JSON.stringify(e))) bad = true; } catch {}
    if ((r.status === 503 || r.status === 500) && tries > 1) { await new Promise(res => setTimeout(res, 2500)); return askGemini(system, content, maxTokens, ms, tries - 1); }
    throw new Error(bad ? t('keyBad') : r.status === 429 ? t('quota') : r.status >= 500 || /high demand|overloaded/i.test(m) ? t('busy') : m);
  }
  const j = await r.json();
  return parseJson((j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join(''));
}
async function askClaude(system, content, maxTokens = 900) {
  const r = await timeout(fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': prefs.key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
    body: JSON.stringify({ model: prefs.model, max_tokens: maxTokens, system, messages: [{ role: 'user', content }] })
  }), 45000);
  if (!r.ok) { let m = `HTTP ${r.status}`; try { m = (await r.json()).error.message; } catch {} throw new Error(r.status === 401 ? t('keyBad') : m); }
  const j = await r.json();
  return parseJson((j.content || []).filter(b => b.type === 'text').map(b => b.text).join(''));
}
function enrichSystem() {
  const ar = prefs.lang === 'ar';
  return `You help a user who saves useful things: short videos from Instagram, TikTok and Facebook, links, notes and screenshots.
You receive whatever is available (link, caption, title, creator, the user's note, the note text, or a screenshot).
Write all text fields in ${ar ? 'Modern Standard Arabic (الفصحى), clear and concise — never colloquial dialect' : 'clear, concise English'}.
Return JSON only, nothing else:
{"title":"short clear title (max 6 words) describing the useful information itself",
 "summary":"one or two sentences: what the useful information is",
 "category":"one of: tools, business, fitness, places, learning, food, other",
 "tags":["3-6 search keywords in Arabic AND English the user might search later"],
 "points":["steps or key points; for ingredients, specs, prices or names use the form 'name: value'; otherwise empty"],
 "links":["any sites or tools mentioned, as full URLs when known, otherwise empty"]}
If there is little to go on, infer cautiously and never invent facts; if unsure, say so in the summary.`;
}
const isYouTube = u => /(^|\.)(youtube\.com|youtu\.be)\//.test(String(u).replace(/^https?:\/\//, ''));
async function summarizeVideo(i) {
  if (prefs.provider !== 'gemini' || !prefs.key) { toast(t('needGemini')); return; }
  i.status = 'processing'; render(); toast(t('sumWorking'));
  let file = null;
  try {
    if (i.url && isYouTube(i.url)) file = { uri: i.url };
    else {
      if (!N) throw new Error('no_video');
      const r = await timeout(nat('prepareVideo', i.url || '', i.localVideo || '', prefs.key), 300000);
      if (r.error) throw new Error(r.error);
      file = r;
    }
    const ar = prefs.lang === 'ar';
    const a = await askGemini(`You watch a short video a user saved and explain its useful content.
Write in ${ar ? 'Modern Standard Arabic (الفصحى), never dialect' : 'clear English'}, except the transcript which stays in the spoken language.
Return JSON only:
{"title":"max 6 words","summary":"2-3 sentences on what is useful here","category":"one of: tools, business, fitness, places, learning, food, other",
 "tags":["3-6 keywords in Arabic AND English"],"points":["steps or key points; for ingredients, amounts, specs, prices or names use the form 'name: value'"],
 "links":["sites/tools/apps mentioned"],"transcript":"what is said (or on-screen text), condensed, max ~1200 characters"}
Never invent facts.`, [{ type: 'file', uri: file.uri, mime: file.mime }, { type: 'text', text: `Creator: ${i.author || 'unknown'}\nCaption: ${i.sharedText || i.rawTitle || ''}\nUser note: ${i.note || ''}` }], 3000, 120000);
    Object.assign(i, {
      title: a.title || i.title, summary: a.summary || i.summary, category: CATS.includes(a.category) ? a.category : i.category,
      tags: Array.isArray(a.tags) ? a.tags.slice(0, 8) : i.tags, extracted: { points: a.points || [], links: a.links || [] },
      transcript: a.transcript || '', status: 'ai', aiError: '', videoDone: true, localVideo: ''
    });
    toast(t('sumDone'));
  } catch (e) {
    const k = 'vErr_' + e.message;
    i.status = i.title ? 'ai' : 'pending';
    toast(STR[prefs.lang][k] || `${t('vErr')}: ${e.message}`);
  } finally {
    if (file && file.name) fetch(`https://generativelanguage.googleapis.com/v1beta/${file.name}`, { method: 'DELETE', headers: { 'x-goog-api-key': prefs.key } }).catch(() => {});
    await persist(i); render();
  }
}
async function askVideo(i, q) {
  const ctx = [`Title: ${displayTitle(i)}`, `Summary: ${i.summary || ''}`, `Points: ${(i.extracted?.points || []).join('; ')}`,
    `Transcript: ${i.transcript || ''}`, `Caption: ${i.sharedText || ''}`, `User note: ${i.note || ''}`, `Link: ${i.url || ''}`].join('\n');
  const a = await askAI(`Answer the user's question about a video they saved, using only the context. If the context does not contain the answer, say so briefly and suggest pressing "${t('sumVideo')}" if no transcript exists.
Answer in ${prefs.lang === 'ar' ? 'Modern Standard Arabic' : 'English'}. Return JSON only: {"answer":"..."}`, `${ctx}\n\nQuestion: ${q}`, 800);
  i.qa = [...(i.qa || []), { q, a: a.answer || '' }].slice(-10);
  await persist(i);
  return a.answer || '';
}
window.__incomingVideo = async v => {
  const it = await addItem({ type: 'video', platform: 'other', title: '', rawTitle: t('videoShared'), sharedText: v.text || '', thumb: v.thumb || '', localVideo: v.file });
  if (!prefs.onboarded) finishOnboarding();
  if (prefs.provider === 'gemini' && prefs.key) summarizeVideo(it);
};
const inflight = new Set();
async function enrich(item) {
  if (inflight.has(item.id) || item.locked) return item;
  inflight.add(item.id);
  try { return await enrichNow(item); } finally { inflight.delete(item.id); }
}
async function enrichNow(item) {
  if (item.url) item.platform = platformOf(item.url);
  if (item.url && N && N.preview && !item.thumb && navigator.onLine) {
    const m = await timeout(nat('preview', item.url), 25000).catch(() => ({}));
    if (m.image) item.thumb = m.image;
    if (m.title && !item.rawTitle) item.rawTitle = m.title;
    if (m.desc && !item.sharedText) item.sharedText = m.desc;
  }
  if (item.url && !item.title && !item.thumb && navigator.onLine) {
    const meta = await fetchMeta(item.url, item.platform);
    item.rawTitle = meta.title || item.rawTitle || ''; item.author = meta.author || item.author || ''; item.thumb = meta.thumb || '';
  }
  const text = [item.sharedTitle, item.sharedText, item.rawTitle, item.note, item.text].filter(Boolean).join('\n');
  const keepTitle = item.type === 'note' ? item.title : '';
  if (prefs.key && navigator.onLine) {
    try {
      const info = item.url ? `Link: ${item.url}\nPlatform: ${item.platform}\nCreator: ${item.author || 'unknown'}\n` : `Type: ${item.type}\n`;
      const userText = `${info}Available text:\n${text || '(none)'}`;
      const content = item.type === 'image' && item.image
        ? [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: item.image.split(',')[1] } }, { type: 'text', text: userText }]
        : userText;
      const a = await askAI(enrichSystem(), content);
      Object.assign(item, {
        title: keepTitle || a.title || item.rawTitle || '', summary: a.summary || '',
        category: CATS.includes(a.category) ? a.category : 'other',
        tags: Array.isArray(a.tags) ? a.tags.slice(0, 8) : [],
        extracted: { points: a.points || [], links: a.links || [] }, status: 'ai', aiError: '', lang: prefs.lang
      });
    } catch (e) {
      Object.assign(item, localClassify(text), { title: item.title || '', status: 'pending', aiError: e.message });
    }
  } else {
    Object.assign(item, localClassify(text), { title: item.title || '', status: prefs.key ? 'pending' : 'local' });
  }
  if (!item.locked && state.items.includes(item)) await put(item);
  return item;
}
async function addItem(item) {
  item = { id: uid(), createdAt: Date.now(), status: 'processing', tags: [], extracted: { points: [], links: [] }, note: '', collections: [], ...item };
  state.items.unshift(item); await put(item); render(); toast(t('saved'));
  enrich(item).then(render);
  return item;
}
async function saveUrl(rawUrl, extra = {}) {
  const url = cleanUrl(rawUrl);
  const dup = state.items.find(i => !i.locked && i.url === url);
  if (dup) {
    dup.createdAt = Date.now(); if (extra.note && !dup.note) dup.note = extra.note;
    if (extra.collections) dup.collections = [...new Set([...(dup.collections || []), ...extra.collections])];
    await put(dup); toast(t('savedBefore')); render(); return dup;
  }
  return addItem({ type: 'video', url, platform: platformOf(url), ...extra });
}

/* ---------- images ---------- */
function shrinkImage(src, max = 1280) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      res(c.toDataURL('image/jpeg', .82));
    };
    img.onerror = rej; img.src = src;
  });
}
const fileToDataUrl = f => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(f); });
window.__incomingImage = async (dataUrl, text) => {
  try { await addItem({ type: 'image', image: await shrinkImage(dataUrl), note: text || '' }); if (!prefs.onboarded) finishOnboarding(); }
  catch { toast(t('imgFail')); }
};

/* ---------- search & scope ---------- */
const visibleItems = () => state.items.filter(i => !i.locked);
function haystack(i) {
  return norm([i.title, i.rawTitle, i.summary, i.note, i.text, i.author, i.sharedText, i.transcript, (i.tags || []).join(' '),
    CAT_LABELS.ar[i.category], CAT_LABELS.en[i.category], PF_LABELS.ar[kindOf(i)], PF_LABELS.en[kindOf(i)],
    (i.extracted?.points || []).join(' '), (i.collections || []).map(id => state.cols.find(c => c.id === id)?.name).join(' ')].join(' '));
}
function scopeItems() {
  if (state.view === 'vault') return state.vaultItems;
  let list = visibleItems();
  if (state.view === 'fav') list = list.filter(i => i.fav);
  if (state.view === 'search') {
    if (state.fcol !== 'all') list = list.filter(i => state.fcol.startsWith('cat:') ? i.category === state.fcol.slice(4) : (i.collections || []).includes(state.fcol));
    const span = { '1': 1, '7': 7, '30': 30 }[state.ftime];
    if (span) list = list.filter(i => i.createdAt >= Date.now() - span * 864e5);
  }
  if (state.view === 'cols' && state.col) {
    list = state.col.startsWith('cat:') ? list.filter(i => i.category === state.col.slice(4)) : list.filter(i => (i.collections || []).includes(state.col));
  }
  return list;
}
function filtered() {
  let list = [...scopeItems()].sort((a, b) => b.createdAt - a.createdAt);
  if (state.view !== 'cols' && state.view !== 'search' && state.cat !== 'all') list = list.filter(i => i.category === state.cat);
  if (state.smartIds) {
    const order = new Map(state.smartIds.map((id, n) => [id, n]));
    return list.filter(i => order.has(i.id)).sort((a, b) => order.get(a.id) - order.get(b.id));
  }
  const toks = norm(state.q).split(/\s+/).filter(Boolean);
  if (toks.length) list = list.filter(i => { const h = haystack(i); return toks.every(x => h.includes(x)); });
  return list;
}
function hl(s) {
  let out = esc(s);
  const toks = norm(state.q).split(/\s+/).filter(x => x.length > 1);
  if (!toks.length || state.smartIds) return out;
  for (const x of toks) out = out.replace(new RegExp(x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), m => `<mark>${m}</mark>`);
  return out;
}
async function smartSearch() {
  const q = state.q.trim(); if (!q) return;
  const btn = $('#btnSmart'), label = btn.querySelector('span');
  btn.setAttribute('aria-busy', 'true'); label.textContent = t('searching');
  try {
    const catalog = scopeItems().slice(0, 400).map(i => ({ id: i.id, t: displayTitle(i), s: i.summary, tags: i.tags, n: i.note || i.text, c: i.category, a: i.author, p: kindOf(i) }));
    const r = await askAI('You are a search engine over saved items. The user describes what they remember in their own words (Arabic or English). Return JSON only: {"ids":[...]} ordered from closest to farthest, at most 15, only truly relevant ones.',
      `Query: ${q}\n\nItems:\n${JSON.stringify(catalog)}`, 400);
    state.smartIds = (r.ids || []).filter(id => catalog.some(i => i.id === id));
    render(); if (!state.smartIds.length) toast(t('smartNone'));
  } catch (e) { toast(t('smartFail') + e.message); }
  btn.removeAttribute('aria-busy'); label.textContent = t('smartSearch');
}

/* ---------- render ---------- */
function renderChips() {
  const show = state.view === 'home' || state.view === 'fav';
  $('#chips').hidden = !show; if (!show) return;
  const pool = scopeItems();
  const counts = pool.reduce((m, i) => (m[i.category] = (m[i.category] || 0) + 1, m), {});
  const chip = (k, label, n, dot) => `<button type="button" class="chip" data-cat="${k}" aria-pressed="${state.cat === k}" style="--c:var(--c-${k})">${dot ? '<span class="dot" aria-hidden="true"></span>' : ''}${esc(label)}<span class="n">${n}</span></button>`;
  const favN = visibleItems().filter(i => i.fav).length;
  $('#chips').innerHTML = `<button type="button" class="chip" data-favchip aria-pressed="${state.view === 'fav'}" style="--c:#C9971C">${icon(state.view === 'fav' ? 'i-star-f' : 'i-star')}${t('vFav')}<span class="n">${favN}</span></button>` + chip('all', t('all'), pool.length, false) + CATS.filter(k => counts[k]).map(k => chip(k, catLabel(k), counts[k], true)).join('');
}
function thumbHtml(i) {
  if (i.type === 'note') return `<span class="thumb type" style="--p:var(--p-note)">${icon('i-note')}</span>`;
  if (i.type === 'image') return `<span class="thumb type" style="--p:var(--p-image)">${i.image ? `<img src="${esc(i.image)}" alt="">` : icon('i-image')}</span>`;
  const img = i.thumb ? `<img src="${esc(i.thumb)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : '';
  return `<span class="thumb" style="--p:var(--p-${esc(kindOf(i))})">${img}<span class="play">${icon('i-play')}</span></span>`;
}
function card(i) {
  const processing = i.status === 'processing', k = kindOf(i);
  const noteRest = i.type === 'note' ? (i.text || '').split('\n').slice(i.title ? 0 : 1).join(' ').trim() : '';
  const sub = i.summary ? hl(i.summary) : processing ? t('analyzing') : noteRest ? hl(noteRest) : i.author ? esc(i.author) : i.note && i.title ? hl(i.note) : '';
  const badge = i.type === 'video' || i.url ? `<span class="pf-badge" style="--p:var(--p-${esc(k)})">${esc(pfLabel(k))}</span>` : '';
  return `<li><button type="button" class="card" data-id="${esc(i.id)}">
    ${badge}${thumbHtml(i)}
    <span class="body">
      ${processing && !i.title && !i.text ? '<span class="shimmer"></span>' : `<span class="title" dir="auto">${hl(displayTitle(i))}</span>`}
      ${sub ? `<span class="sum" dir="auto">${sub}</span>` : ''}
      <span class="foot">
        ${i.category ? `<span class="cat-pill" style="--c:var(--c-${esc(i.category)})">${esc(catLabel(i.category))}</span>` : ''}
        <span>${ago(i.createdAt)}</span>
        ${i.fav ? `<svg class="fav-mark" role="img" aria-label="${t('isFav')}"><use href="#i-star-f"/></svg>` : ''}
        ${i.remindAt ? `<svg class="bell" role="img" aria-label="${t('hasReminder')}"><use href="#i-bell"/></svg>` : ''}
      </span>
    </span></button></li>`;
}
function bucket(ts) {
  const now = new Date(), start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  if (ts >= start) return 'today';
  if (ts >= start - 6 * 864e5) return 'week';
  if (ts >= start - 29 * 864e5) return 'month';
  return 'older';
}
function renderList(list) {
  if (!list.length) return '';
  if (state.q.trim() || state.smartIds || state.view !== 'home') return `<ul class="list">${list.map(card).join('')}</ul>`;
  const groups = {};
  list.forEach(i => (groups[bucket(i.createdAt)] ||= []).push(i));
  return ['today', 'week', 'month', 'older'].filter(g => groups[g])
    .map(g => `<h2 class="group-title">${t(g)}</h2><ul class="list">${groups[g].map(card).join('')}</ul>`).join('');
}
function renderDue() {
  const due = state.view === 'home' ? visibleItems().filter(i => i.remindAt && i.remindAt <= Date.now() && !i.reminderDone) : [];
  const el = $('#due'); el.hidden = !due.length;
  if (due.length) el.innerHTML = `<h2>${icon('i-bell')}${t('dueTitle')}</h2><ul>${due.map(i => `<li><button type="button" data-id="${esc(i.id)}">${esc(displayTitle(i))}</button></li>`).join('')}</ul>`;
}
function colInfo(id) {
  if (id.startsWith('cat:')) { const c = id.slice(4); return { name: catLabel(c), color: `var(--c-${c})`, auto: true }; }
  const c = state.cols.find(x => x.id === id); return c ? { name: c.name, color: c.color } : null;
}
function renderColGrid() {
  const vis = visibleItems();
  const userTiles = state.cols.map(c => {
    const n = vis.filter(i => (i.collections || []).includes(c.id)).length;
    return `<button type="button" class="col-tile" data-col="${c.id}" style="--c:${c.color}"><span class="ic">${icon('i-stack')}</span><span><b dir="auto">${esc(c.name)}</b><small>${t('itemsN', n)}</small></span></button>`;
  }).join('');
  const counts = vis.reduce((m, i) => (m[i.category] = (m[i.category] || 0) + 1, m), {});
  const autoTiles = CATS.filter(k => counts[k]).map(k =>
    `<button type="button" class="col-tile auto" data-col="cat:${k}" style="--c:var(--c-${k})"><span class="ic">${icon('c-' + k)}</span><span><b>${catLabel(k)}</b><small>${t('itemsN', counts[k])}</small></span></button>`).join('');
  return `${autoTiles ? `<h3 class="col-section">${t('catsTitle')}</h3>${autoTiles}` : ''}
    <h3 class="col-section">${t('yourCols')}</h3>${userTiles}
    <button type="button" class="col-tile new" data-newcol>${icon('i-plus')}<span>${t('newCol')}</span></button>`;
}
const emptyHtml = (art, title, text, extra = '') => `<div class="empty-art" aria-hidden="true">${icon(art)}</div><h2>${title}</h2><p>${text}</p>${extra}`;
function render() {
  const v = state.view, vis = visibleItems();
  $$('#views [data-view]').forEach(b => b.setAttribute('aria-selected', b.dataset.view === (v === 'fav' ? 'home' : v)));
  $('#searchbar').dataset.mode = v === 'search' || v === 'vault' || (v === 'cols' && state.col) ? 'search' : 'home';
  $('#filters').hidden = v !== 'search';
  if (v === 'search') {
    const opts = [['all', t('allCols')], ...state.cols.map(c => [c.id, c.name]), ...CATS.map(k => ['cat:' + k, catLabel(k)])];
    $('#fCol').innerHTML = opts.map(([k, l]) => `<option value="${esc(k)}" ${state.fcol === k ? 'selected' : ''}>${esc(l)}</option>`).join('');
    $('#fTime').innerHTML = [['any', t('anyTime')], ['1', t('t1')], ['7', t('t7')], ['30', t('t30')]].map(([k, l]) => `<option value="${k}" ${state.ftime === k ? 'selected' : ''}>${l}</option>`).join('');
  }
  $('#count').textContent = vis.length ? t('count', vis.length) : '';
  renderDue();
  const gridMode = v === 'cols' && !state.col;
  const gateMode = v === 'vault' && !state.vaultKey;
  $('#searchbar').hidden = gridMode || gateMode;
  $('#colGrid').hidden = !gridMode;
  $('#vaultGate').hidden = !gateMode;
  $('#btnAdd').style.visibility = gateMode ? 'hidden' : '';
  $('#btnSmart').hidden = !(prefs.key && state.q.trim().length > 2) || gridMode || gateMode;
  renderChips();
  const head = $('#colHead');
  if (v === 'cols' && state.col) {
    const c = colInfo(state.col);
    head.hidden = false;
    head.innerHTML = `<button type="button" class="icon-btn" data-colback aria-label="${t('back')}">${icon('i-back', 'flip')}</button>
      <h2 style="--c:${c?.color}"><i></i><span dir="auto">${esc(c?.name || '')}</span></h2>
      ${c && !c.auto ? `<button type="button" class="icon-btn" data-editcol aria-label="${t('editCol')}">${icon('i-dots')}</button>` : ''}`;
  } else if (v === 'vault' && state.vaultKey) {
    head.hidden = false;
    head.innerHTML = `<div class="vault-bar" style="flex:1"><span>${icon('i-shield')}${t('vaultOpen')}</span><button type="button" data-lock>${t('lockNow')}</button></div>`;
  } else head.hidden = true;

  const list = gridMode || gateMode ? [] : filtered();
  const rc = $('#resCount'); rc.hidden = v !== 'search' || !list.length;
  if (!rc.hidden) rc.innerHTML = `${icon('i-search')}${t('resN', list.length)}`;
  $('#list').innerHTML = renderList(list);
  if (gridMode) $('#colGrid').innerHTML = renderColGrid();
  if (gateMode) renderVaultGate();

  const empty = $('#empty');
  empty.hidden = gridMode || gateMode || list.length > 0;
  if (empty.hidden) return;
  if (state.q.trim() || state.smartIds || (state.cat !== 'all' && scopeItems().length)) {
    empty.innerHTML = emptyHtml('i-search', t('noResults'), t(prefs.key ? 'noResultsSmart' : 'noResultsHint'),
      state.cat !== 'all' ? `<button type="button" class="btn" data-clear-cat>${t('searchAllCats')}</button>` : '');
  } else if (v === 'fav') empty.innerHTML = emptyHtml('i-star', t('favEmptyT'), t('favEmptyP'));
  else if (v === 'cols') empty.innerHTML = emptyHtml('i-stack', t('colEmptyT'), t('colEmptyP'));
  else if (v === 'vault') empty.innerHTML = emptyHtml('i-shield', t('vaultEmptyT'), t('vaultEmptyP'));
  else empty.innerHTML = emptyHtml('i-share', t('emptyTitle'), t('emptyLead'),
    `<ol class="steps"><li><span>${t('step1')}</span></li><li><span>${t('step2')}</span></li><li><span>${t('step3')}</span></li></ol>
     ${prefs.key ? '' : `<p class="help" style="margin-top:24px">${t('emptyKey')}</p>`}`);
}
let setupPin = null;
function renderVaultGate() {
  const host = $('#vaultGate');
  const mode = (vaultMeta() ? 'unlock' : setupPin ? 'confirm' : 'setup') + prefs.lang + bioEnabled();
  if (host.dataset.mode === mode && host.firstChild) return;
  host.dataset.mode = mode;
  const reopen = () => { host.dataset.mode = ''; render(); };
  if (vaultMeta()) {
    pinPad(host, {
      title: t('vaultLockedT'), sub: t(bioEnabled() ? 'vaultLockedP' : 'vaultLockedPNoBio'),
      bio: bioEnabled() ? async () => { if (await bioUnlock()) reopen(); } : null,
      onPin: async pin => { const ok = await vaultUnlockPin(pin); if (ok) reopen(); else toast(t('vaultWrong')); return ok; }
    });
  } else if (!setupPin) {
    pinPad(host, { title: t('vaultSetT'), sub: t('vaultSetP'), onPin: async pin => { setupPin = pin; reopen(); return true; } });
  } else {
    pinPad(host, {
      title: t('vaultSetT'), sub: t('vaultConfirm'),
      onPin: async pin => {
        if (pin !== setupPin) { setupPin = null; toast(t('vaultMismatch')); reopen(); return true; }
        setupPin = null; await vaultCreate(pin); toast(t('vaultReady'));
        if (bioReady()) await enableBio();
        reopen(); return true;
      }
    });
  }
}
function setView(v) {
  if (state.view !== v) { state.view = v; state.col = null; state.cat = 'all'; state.smartIds = null; }
  render(); window.scrollTo({ top: 0 });
  if (v === 'search') setTimeout(() => $('#q').focus(), 80);
}

/* ---------- item sheet ---------- */
const findItem = id => state.vaultItems.find(x => x.id === id) || state.items.find(x => x.id === id && !x.locked);
async function persist(i) { if (i.locked) await sealItem(i); else await put(i); }
const toLocalInput = ts => new Date(ts - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);
function colPills(i) {
  return `<div class="pill-row" data-pills>${state.cols.map(c => `<button type="button" class="pill" data-pill="${c.id}" aria-pressed="${(i.collections || []).includes(c.id)}" style="--c:${c.color}"><i></i><span dir="auto">${esc(c.name)}</span></button>`).join('')}
    <button type="button" class="pill" data-pillnew>${icon('i-plus')}${t('newCol')}</button></div>`;
}
const pickedCols = el => $$('[data-pill][aria-pressed="true"]', el).map(b => b.dataset.pill);
function detailsHtml(pts) {
  if (!pts.length) return '';
  const kv = pts.map(p => String(p).match(/^([^:：]{1,32})[:：]\s*(.+)$/));
  if (kv.filter(Boolean).length >= Math.ceil(pts.length * .6))
    return `<div class="block card-block"><h3>${t('details')}</h3><dl class="kv">${pts.map((p, n) => kv[n] ? `<dt dir="auto">${esc(kv[n][1])}</dt><dd dir="auto">${esc(kv[n][2])}</dd>` : `<dt></dt><dd dir="auto">${esc(p)}</dd>`).join('')}</dl></div>`;
  return `<div class="block card-block"><h3>${t('details')}</h3><ul>${pts.map(p => `<li dir="auto">${esc(p)}</li>`).join('')}</ul></div>`;
}
function openItem(id) {
  const i = findItem(id); if (!i) return;
  const f = $('#itemForm'), d = $('#dlgItem'), k = kindOf(i);
  const pts = i.extracted?.points || [], links = i.extracted?.links || [];
  if (i.locked) d.dataset.vault = '1'; else delete d.dataset.vault;
  const canSum = !i.locked && (i.url || i.localVideo) && i.type === 'video' && N;
  f.innerHTML = `
    <header class="ip-top">
      <button class="icon-btn" value="cancel" aria-label="${t('close')}">${icon('i-back', 'flip')}</button>
      <span class="ip-pf" style="--p:var(--p-${esc(k)})">${esc(pfLabel(k))}</span>
      <span class="ip-sp"></span>
      ${i.locked ? '' : `<button type="button" class="icon-btn" data-act="fav" aria-pressed="${!!i.fav}" aria-label="${t(i.fav ? 'unfav' : 'fav')}">${icon(i.fav ? 'i-star-f' : 'i-star')}</button>`}
      <button type="button" class="icon-btn" data-act="share" aria-label="${t('share')}">${icon('i-share')}</button>
    </header>
    <div class="ip-body">
      ${i.image ? `<img class="item-img" src="${esc(i.image)}" alt="">` : i.thumb ? `<a class="hero" ${i.url ? `href="${esc(i.url)}" target="_blank" rel="noopener"` : ''} aria-label="${t('openVideo')}"><img src="${esc(i.thumb)}" alt="" referrerpolicy="no-referrer">${i.url ? `<span class="play">${icon('i-play')}</span>` : ''}</a>` : ''}
      <div class="ip-head">
        <div class="meta">${i.category ? `<span class="cat-pill" style="--c:var(--c-${esc(i.category)})">${esc(catLabel(i.category))}</span>` : ''}${i.author ? `<span dir="auto">${esc(i.author)}</span><span class="sep">·</span>` : ''}<span>${ago(i.createdAt)}</span></div>
        <h2 id="dTitle" dir="auto">${esc(displayTitle(i))}</h2>
      </div>
      ${i.url || canSum ? `<div class="ip-actions">
        ${i.url ? `<a class="btn primary" href="${esc(i.url)}" target="_blank" rel="noopener">${icon('i-open')}${t('openVideo')}</a>` : ''}
        ${canSum ? `<button type="button" class="btn" data-act="sumvid">${icon('i-spark')}${t('sumVideo')}</button>` : ''}
      </div>` : ''}
      ${i.aiError ? `<p class="notice">${esc(t('aiErr', i.aiError))}</p>` : ''}
      ${!prefs.key && i.platform === 'instagram' && !i.note ? `<p class="notice">${t('igHint')}</p>` : ''}
      ${i.type !== 'note' && i.note ? `<div class="why"><b>${icon('i-bulb')}${t('whySaved')}</b><p dir="auto">${esc(i.note)}</p></div>` : ''}
      ${i.summary ? `<div class="block card-block"><h3>${t('summary')}</h3><p dir="auto">${esc(i.summary)}</p></div>` : ''}
      ${detailsHtml(pts)}
      ${links.length ? `<div class="block card-block"><h3>${t('links')}</h3><ul>${links.map(l => /^https?:/.test(l) ? `<li><a href="${esc(l)}" target="_blank" rel="noopener" dir="ltr">${esc(l)}</a></li>` : `<li>${esc(l)}</li>`).join('')}</ul></div>` : ''}
      ${i.transcript ? `<details class="block card-block"><summary><h3>${t('transcript')}</h3></summary><p dir="auto">${esc(i.transcript)}</p></details>` : ''}
      ${!i.locked && prefs.key && i.type !== 'note' ? `<div class="block card-block ask"><h3>${icon('i-spark')}${t('askTitle')}</h3>
        <div class="qa">${(i.qa || []).map(x => `<p class="q" dir="auto">${esc(x.q)}</p><p class="a" dir="auto">${esc(x.a)}</p>`).join('')}</div>
        <div class="ask-row"><input id="askQ" type="text" dir="auto" placeholder="${t('askPh')}" enterkeyhint="send"><button type="button" class="btn primary" data-act="ask">${t('askBtn')}</button></div></div>` : ''}
      <h3 class="ip-sec">${t('editSec')}</h3>
      <label class="field"><span>${i.type === 'note' ? t('noteText') : t('yourNote')}</span><div class="with-mic">
        <textarea id="eNote" dir="auto" placeholder="${i.type === 'note' ? t('noteTextPh') : t('whatLiked')}">${esc(i.type === 'note' ? i.text : i.note)}</textarea>
        <button type="button" class="mini" data-mic="eNote" aria-label="${t('dictate')}">${icon('i-mic')}</button></div></label>
      <label class="field"><span>${t('category')}</span><select id="eCat">${CATS.map(c => `<option value="${c}" ${i.category === c ? 'selected' : ''}>${catLabel(c)}</option>`).join('')}</select></label>
      ${i.locked ? '' : `<div class="field"><span>${t('collections')}</span>${colPills(i)}</div>
      <label class="field"><span>${t('remindMe')}</span><input id="eRemind" type="datetime-local" value="${i.remindAt ? toLocalInput(i.remindAt) : ''}"></label>`}
      <div class="ip-more">
        <button type="button" data-act="vault">${icon(i.locked ? 'i-unlock' : 'i-lock')}${t(i.locked ? 'fromVault' : 'toVault')}</button>
        ${prefs.key && !i.locked && (i.url || i.text || i.image) ? `<button type="button" data-act="reai">${icon('i-spark')}${t('reanalyze')}</button>` : ''}
        <button type="button" class="danger" data-act="del">${icon('i-trash')}${t('delete')}</button>
      </div>
    </div>
    <footer class="ip-foot"><button class="btn primary" value="save" data-act="save">${t('save')}</button></footer>`;
  f.dataset.id = id;
  d.showModal();
  $('.ip-body', f).scrollTop = 0; document.activeElement?.blur();
}
function scheduleNative(i) {
  if (!N) return;
  if (!i.locked && i.remindAt && i.remindAt > Date.now()) N.scheduleReminder(i.id, i.remindAt, displayTitle(i), i.summary || t('remindBody'));
  else N.cancelReminder(i.id);
}
async function toggleFav(i) {
  i.fav = !i.fav; await persist(i); render(); vibrate(12); toast(t(i.fav ? 'favOn' : 'favOff'));
}
async function moveVault(i) {
  if (i.locked) {
    if (!state.vaultKey) return;
    const plain = { ...i }; delete plain.locked; delete plain.enc;
    await put(plain); state.items = state.items.map(x => x.id === i.id ? plain : x);
    state.vaultItems = state.vaultItems.filter(x => x.id !== i.id); render(); toast(t('movedOut'));
    return;
  }
  if (!(await ensureVaultOpen())) return;
  if (N) N.cancelReminder(i.id);
  const copy = { ...i, locked: true, fav: false }; delete copy.remindAt;
  await sealItem(copy); state.vaultItems.push(copy); render(); toast(t('movedIn'));
}
async function deleteItem(i) {
  if (N) N.cancelReminder(i.id);
  const stub = state.items.find(x => x.id === i.id);
  await del(i.id); state.items = state.items.filter(x => x.id !== i.id); state.vaultItems = state.vaultItems.filter(x => x.id !== i.id); render();
  toast(t('deleted'), { label: t('undo'), run: async () => {
    await put(stub); state.items.push(stub); if (i.locked && state.vaultKey) state.vaultItems.push(i); render(); scheduleNative(stub); toast(t('restored'));
  } });
}
function shareItem(i) {
  const text = [displayTitle(i), i.summary, i.type === 'note' ? i.text : '', i.url].filter(Boolean).join('\n');
  if (N) N.share(t('share'), text);
  else if (navigator.share) navigator.share({ title: displayTitle(i), text, url: i.url || undefined }).catch(() => {});
}
async function onItemClick(e) {
  const pill = e.target.closest('[data-pill]');
  if (pill) { pill.setAttribute('aria-pressed', pill.getAttribute('aria-pressed') !== 'true'); return; }
  if (e.target.closest('[data-pillnew]')) {
    const row = e.target.closest('[data-pills]'), keep = pickedCols(row);
    const c = await colDialog(); if (c && c.id) keep.push(c.id);
    row.outerHTML = colPills({ collections: keep }); return;
  }
  const b = e.target.closest('[data-act]'); if (!b) return;
  const f = $('#itemForm'); const i = findItem(f.dataset.id); if (!i) return;
  const collect = () => {
    const v = $('#eNote').value.trim(); if (i.type === 'note') i.text = v; else i.note = v;
    i.category = $('#eCat').value;
    if (!i.locked) {
      i.collections = pickedCols(f);
      const r = $('#eRemind').value; const ts = r ? new Date(r).getTime() : 0;
      if (ts !== (i.remindAt || 0)) { i.remindAt = ts || undefined; i.reminderDone = false; i.notified = false; }
    }
  };
  const close = () => $('#dlgItem').close();
  switch (b.dataset.act) {
    case 'save': collect(); await persist(i); render(); toast(t('saved')); if (N) scheduleNative(i); else if (i.remindAt) askNotif(); break;
    case 'fav': await toggleFav(i); b.setAttribute('aria-pressed', !!i.fav); b.innerHTML = icon(i.fav ? 'i-star-f' : 'i-star'); b.setAttribute('aria-label', t(i.fav ? 'unfav' : 'fav')); break;
    case 'vault': collect(); close(); await moveVault(i); break;
    case 'reai': collect(); i.status = 'processing'; if (i.type !== 'note') i.title = ''; await put(i); close(); render(); enrich(i).then(render); break;
    case 'share': shareItem(i); break;
    case 'sumvid': collect(); close(); summarizeVideo(i); break;
    case 'ask': {
      const inp = $('#askQ'), q = inp.value.trim(); if (!q) return;
      b.disabled = true; b.textContent = t('askWorking');
      try {
        const ans = await askVideo(i, q);
        $('.qa', f).insertAdjacentHTML('beforeend', `<p class="q" dir="auto">${esc(q)}</p><p class="a" dir="auto">${esc(ans)}</p>`); inp.value = '';
      } catch (err) { toast(t('aiErr', err.message)); }
      b.disabled = false; b.textContent = t('askBtn'); break;
    }
    case 'del': close(); await deleteItem(i); break;
  }
}

/* ---------- long-press actions ---------- */
function openActions(id) {
  const i = findItem(id); if (!i) return;
  vibrate(15);
  const d = $('#dlgActions'); if (i.locked) d.dataset.vault = '1'; else delete d.dataset.vault;
  $('#actForm').innerHTML = `<span class="grabber" aria-hidden="true"></span>
    <p class="act-title" dir="auto">${esc(displayTitle(i))}</p>
    <ul class="act-list">
      ${i.locked ? '' : `<li><button type="button" data-a="fav">${icon(i.fav ? 'i-star-f' : 'i-star')}${t(i.fav ? 'unfav' : 'fav')}</button></li>
      <li><button type="button" data-a="col">${icon('i-stack')}${t('addToCols')}</button></li>`}
      <li><button type="button" data-a="vault">${icon(i.locked ? 'i-unlock' : 'i-lock')}${t(i.locked ? 'fromVault' : 'toVault')}</button></li>
      <li><button type="button" data-a="share">${icon('i-share')}${t('share')}</button></li>
      <li><button type="button" class="danger" data-a="del">${icon('i-trash')}${t('delete')}</button></li>
    </ul>`;
  $('#actForm').dataset.id = id;
  d.showModal();
}
async function onActionClick(e) {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const i = findItem($('#actForm').dataset.id); if (!i) return;
  $('#dlgActions').close();
  switch (b.dataset.a) {
    case 'fav': return toggleFav(i);
    case 'col': return pickCollections(i);
    case 'vault': return moveVault(i);
    case 'share': return shareItem(i);
    case 'del': return deleteItem(i);
  }
}

/* ---------- collections ---------- */
function colDialog(existing) {
  return new Promise(res => {
    const d = $('#dlgCol'), f = $('#colForm');
    let color = existing?.color || COL_COLORS[state.cols.length % COL_COLORS.length];
    f.innerHTML = `<span class="grabber" aria-hidden="true"></span>
      <div class="sheet-head"><h2>${t(existing ? 'editCol' : 'newCol')}</h2><button class="icon-btn" value="cancel" aria-label="${t('close')}">${icon('i-x')}</button></div>
      <label class="field"><span>${t('colName')}</span><input id="cName" dir="auto" maxlength="40" placeholder="${t('colNamePh')}" value="${esc(existing?.name || '')}"></label>
      <div class="field"><span>${t('color')}</span><div class="swatches" role="radiogroup">${COL_COLORS.map(c => `<button type="button" role="radio" aria-checked="${c === color}" aria-label="${c}" data-c="${c}" style="--c:${c}">${icon('i-check')}</button>`).join('')}</div></div>
      <button class="btn primary" value="ok" data-ok>${t(existing ? 'save' : 'create')}</button>
      ${existing ? `<button type="button" class="btn danger" data-delcol>${icon('i-trash')}${t('deleteCol')}</button>` : ''}`;
    let result = null;
    f.onclick = e => {
      const s = e.target.closest('[data-c]');
      if (s) { color = s.dataset.c; $$('[data-c]', f).forEach(x => x.setAttribute('aria-checked', x === s)); return; }
      if (e.target.closest('[data-ok]')) {
        const name = $('#cName').value.trim();
        if (!name) { e.preventDefault(); toast(t('needName')); $('#cName').focus(); return; }
        if (existing) { Object.assign(existing, { name, color }); result = existing; }
        else { result = { id: 'c' + uid(), name, color, createdAt: Date.now() }; state.cols.push(result); }
        saveCols(); toast(t('colSaved'));
      }
      if (e.target.closest('[data-delcol]')) {
        state.cols = state.cols.filter(c => c.id !== existing.id); saveCols();
        visibleItems().forEach(i => { if ((i.collections || []).includes(existing.id)) { i.collections = i.collections.filter(x => x !== existing.id); put(i); } });
        result = 'deleted'; d.close(); toast(t('colDeleted'));
      }
    };
    d.onclose = () => { d.onclose = null; f.onclick = null; render(); res(result); };
    d.showModal(); setTimeout(() => $('#cName').focus(), 60);
  });
}
function pickCollections(i) {
  const d = $('#dlgCol'), f = $('#colForm');
  f.innerHTML = `<span class="grabber" aria-hidden="true"></span>
    <div class="sheet-head"><h2>${t('addToCols')}</h2><button class="icon-btn" value="cancel" aria-label="${t('close')}">${icon('i-x')}</button></div>
    ${colPills(i)}
    <button class="btn primary" value="ok" data-ok>${t('done')}</button>`;
  f.onclick = async e => {
    const p = e.target.closest('[data-pill]'); if (p) { p.setAttribute('aria-pressed', p.getAttribute('aria-pressed') !== 'true'); return; }
    if (e.target.closest('[data-pillnew]')) {
      const keep = pickedCols(f);
      f.onclick = null; d.onclose = null; d.close(); // the same dialog hosts the new-collection form
      const c = await colDialog(); i.collections = keep.concat(c && c.id ? [c.id] : []); await put(i); render(); pickCollections(i); return;
    }
    if (e.target.closest('[data-ok]')) { i.collections = pickedCols(f); await put(i); render(); toast(t('saved')); }
  };
  d.onclose = () => { d.onclose = null; f.onclick = null; };
  d.showModal();
}

/* ---------- add sheet ---------- */
const addState = { type: 'link', image: '', cols: [] };
async function openAdd(type = 'link') {
  addState.type = type; addState.image = '';
  addState.cols = state.view === 'cols' && state.col && !state.col.startsWith('cat:') ? [state.col] : [];
  renderAdd(type === 'link' ? await readClipUrl() : '');
  $('#dlgAdd').showModal();
}
function renderAdd(url = '') {
  const ty = addState.type, f = $('#addForm');
  const tab = (k, ic, label) => `<button type="button" role="tab" data-type="${k}" aria-selected="${ty === k}">${icon(ic)}${t(label)}</button>`;
  f.innerHTML = `<span class="grabber" aria-hidden="true"></span>
    <div class="sheet-head"><h2>${t('addTitle')}</h2><button class="icon-btn" value="cancel" aria-label="${t('close')}">${icon('i-x')}</button></div>
    <div class="type-tabs" role="tablist">${tab('link', 'i-link', 'tLink')}${tab('note', 'i-note', 'tNote')}${tab('image', 'i-image', 'tImage')}</div>
    ${ty === 'link' ? `<label class="field"><span>${t('link')}</span><input id="aUrl" type="url" inputmode="url" dir="ltr" placeholder="https://" value="${esc(url)}"></label>` : ''}
    ${ty === 'note' ? `<label class="field"><span>${t('noteTitle')} <em>${t('optional')}</em></span><input id="aTitle" dir="auto"></label>` : ''}
    ${ty === 'image' ? `<button type="button" class="drop" data-pick>${addState.image ? `<img src="${addState.image}" alt=""><span>${t('changeImage')}</span>` : `${icon('i-image')}<span>${t('pickImage')}<br><small class="help">${t('imageHint')}</small></span>`}</button>` : ''}
    <label class="field"><span>${ty === 'note' ? t('noteText') : `${t('whatLiked')} <em>${t('optional')}</em>`}</span><div class="with-mic">
      <textarea id="aNote" dir="auto" placeholder="${ty === 'note' ? t('noteTextPh') : t('notePh')}"></textarea>
      <button type="button" class="mini" data-mic="aNote" aria-label="${t('dictate')}">${icon('i-mic')}</button></div></label>
    <div class="field"><span>${t('addToCols')} <em>${t('optional')}</em></span>${colPills({ collections: addState.cols })}</div>
    <button class="btn primary" value="save" data-addsave>${t('save')}</button>`;
}
async function onAddClick(e) {
  const f = $('#addForm');
  const tb = e.target.closest('[data-type]');
  if (tb) { addState.cols = pickedCols(f); addState.type = tb.dataset.type; renderAdd(addState.type === 'link' ? await readClipUrl() : ''); return; }
  if (e.target.closest('[data-pick]')) { $('#pickImage').click(); return; }
  const p = e.target.closest('[data-pill]'); if (p) { p.setAttribute('aria-pressed', p.getAttribute('aria-pressed') !== 'true'); return; }
  if (e.target.closest('[data-pillnew]')) {
    addState.cols = pickedCols(f); const note = $('#aNote').value, url = $('#aUrl')?.value || '', title = $('#aTitle')?.value || '';
    const c = await colDialog(); if (c && c.id) addState.cols.push(c.id);
    renderAdd(url); $('#aNote').value = note; if ($('#aTitle')) $('#aTitle').value = title; return;
  }
  if (!e.target.closest('[data-addsave]')) return;
  const note = $('#aNote').value.trim(), cols = pickedCols(f);
  if (addState.type === 'link') {
    const raw = $('#aUrl').value.trim(), u = findUrl(raw) || (/^[\w-]+(\.[\w-]+)+/.test(raw) ? 'https://' + raw : '');
    if (!u) { e.preventDefault(); toast(t('needLink')); return; }
    saveUrl(u, { note, collections: cols });
  } else if (addState.type === 'note') {
    if (!note) { e.preventDefault(); toast(t('needText')); return; }
    addItem({ type: 'note', title: $('#aTitle').value.trim(), text: note, collections: cols });
  } else {
    if (!addState.image) { e.preventDefault(); toast(t('needImage')); return; }
    addItem({ type: 'image', image: addState.image, note, collections: cols });
  }
}

/* ---------- clipboard ---------- */
async function readClipUrl() {
  try {
    const s = N && N.getClipboard ? N.getClipboard() : await timeout(navigator.clipboard.readText(), 400);
    return findUrl(s);
  } catch { return ''; }
}
async function checkClipboard() {
  if ($('#app').hidden) return;
  const u = await readClipUrl(), el = $('#clipBanner');
  const known = u && (ls('kz_clip_seen') === u || state.items.some(i => i.url === cleanUrl(u)));
  if (!u || known) { el.hidden = true; return; }
  el.hidden = false; el.dataset.url = u;
  el.innerHTML = `${icon('i-clip')}<div class="txt"><b>${t('clipTitle')}</b><span>${esc(u)}</span></div>
    <button type="button" class="go" data-clipgo>${t('clipSave')}</button><button type="button" class="no" data-clipno aria-label="${t('close')}">${icon('i-x')}</button>`;
}

/* ---------- settings page ---------- */
let confirmKey = '', confirmT;
function needConfirm(key, row) { // destructive rows ask for a second tap instead of a dialog
  if (confirmKey === key) { confirmKey = ''; clearTimeout(confirmT); return true; }
  confirmKey = key; $('small', row).textContent = t('confirmAgain'); vibrate(20);
  clearTimeout(confirmT); confirmT = setTimeout(() => { confirmKey = ''; if (!$('#settings').hidden) renderSettings(); }, 4000);
  return false;
}
function renderSettings() {
  const vis = visibleItems(), wk = Date.now() - 7 * 864e5;
  const counts = vis.reduce((m, i) => (m[i.category] = (m[i.category] || 0) + 1, m), {});
  const mix = CATS.filter(k => counts[k]).sort((a, b) => counts[b] - counts[a]);
  const row = o => {
    const tag = o.tag || 'button';
    return `<${tag} ${tag === 'button' ? 'type="button"' : ''} class="set-row ${o.cls || ''}" ${o.attr || ''}>
      <span class="set-ic ${o.ic2 || ''}">${icon(o.ic)}</span><span class="set-txt"><b>${o.title}</b>${o.sub ? `<small>${o.sub}</small>` : ''}</span>${o.end ?? icon('i-chev', 'chev')}</${tag}>`;
  };
  const sw = (on, attr, dis) => `<button type="button" class="switch" role="switch" aria-checked="${on}" aria-label="${t('bioRow')}" ${attr} ${dis ? 'disabled' : ''}></button>`;
  const hasVault = !!vaultMeta(), gem = prefs.provider === 'gemini';
  $('#setBody').innerHTML = `
    <div class="ledger">
      <div class="ledger-top"><svg aria-hidden="true"><use href="#logo"/></svg><div><b>Kanz</b><small>${t('ledgerSub')}</small></div></div>
      <div class="stats">
        <div><strong>${vis.length}</strong><span>${t('stSaved')}</span></div>
        <div><strong>${vis.filter(i => i.createdAt >= wk).length}</strong><span>${t('stWeek')}</span></div>
        <div><strong>${vis.filter(i => i.fav).length}</strong><span>${t('stFav')}</span></div>
      </div>
      ${mix.length ? `<div class="mix" aria-hidden="true">${mix.map(k => `<i style="--c:var(--c-${k}); flex:${counts[k]}"></i>`).join('')}</div>
      <div class="mix-legend">${mix.slice(0, 4).map(k => `<span style="--c:var(--c-${k})"><i></i>${catLabel(k)} ${counts[k]}</span>`).join('')}</div>` : ''}
    </div>

    <section class="set-sec"><h3>${t('appearance')}</h3>
      <div class="themes" role="radiogroup" aria-label="${t('appearance')}">${[['system', 'auto', 'themeSystem'], ['light', 'light', 'themeLight'], ['dark', 'dark', 'themeDark']].map(([v, m, l]) =>
        `<button type="button" class="theme-opt" role="radio" aria-checked="${prefs.theme === v}" data-theme-opt="${v}"><span class="mock ${m}" aria-hidden="true"><i></i><i></i><i></i></span>${t(l)}</button>`).join('')}</div>
    </section>

    <section class="set-sec"><h3>${t('language')}</h3>
      <div class="langs" role="radiogroup" aria-label="${t('language')}">
        <button type="button" class="lang-opt" role="radio" aria-checked="${prefs.lang === 'ar'}" data-lang-opt="ar" lang="ar" dir="rtl"><b>العربية</b><small>${STR.ar.langArSub}</small></button>
        <button type="button" class="lang-opt" role="radio" aria-checked="${prefs.lang === 'en'}" data-lang-opt="en" lang="en" dir="ltr"><b class="latin">English</b><small class="latin">${STR.en.langEnSub}</small></button>
      </div>
    </section>

    <section class="set-sec"><h3>${t('vaultSec')}</h3><div class="set-card">
      ${row({ ic: 'i-lock', ic2: hasVault ? 'acc' : '', title: t('vaultPin'), sub: t(hasVault ? 'vaultPinOn' : 'vaultPinOff'), attr: 'data-s="vault"', end: hasVault ? '' : undefined })}
      ${hasVault ? row({ ic: 'i-shield', title: t('changePin'), sub: t('changePinSub'), attr: 'data-s="pin"' }) : ''}
      ${row({ tag: 'div', ic: 'i-finger', title: t('bioRow'), sub: bioReady() ? t('bioSub') : t('bioNA'), end: sw(bioEnabled(), 'data-s="bio"', !bioReady() || !hasVault) })}
      ${hasVault ? row({ tag: 'div', ic: 'i-info', title: t('autoLock'), sub: t('autoLockSub'), end: '' }) : ''}
      ${hasVault ? row({ ic: 'i-trash', ic2: 'dan', cls: 'dan', title: t('resetVault'), sub: t('resetVaultSub'), attr: 'data-s="resetvault"', end: '' }) : ''}
    </div></section>

    <section class="set-sec"><h3>${t('ai')}</h3><div class="set-card">
      ${row({ tag: 'div', ic: 'i-spark', ic2: prefs.key ? 'acc' : '', title: t('ai'), sub: t('aiHelp'), end: '' })}
      <div class="set-extra">
        <div class="field"><span>${t('provider')}</span><div class="langs" role="radiogroup" aria-label="${t('provider')}">
          <button type="button" class="lang-opt" role="radio" aria-checked="${prefs.provider === 'claude'}" data-provider="claude"><b class="latin">Claude</b><small>${t('claudeSub')}</small></button>
          <button type="button" class="lang-opt" role="radio" aria-checked="${prefs.provider === 'gemini'}" data-provider="gemini"><b class="latin">Gemini</b><small>${t('geminiSub')}</small></button>
        </div></div>
        <label class="field"><span>${t('apiKey')}</span><input id="setKey" type="password" autocomplete="off" dir="ltr" placeholder="${gem ? 'AIza…' : 'sk-ant-…'}" value="${esc(prefs.key)}"></label>
        <p class="help">${t('getKey')} <span dir="ltr">${gem ? 'aistudio.google.com' : 'console.anthropic.com'}</span>${gem ? ' · ' + t('geminiFree') : ''}</p>
        <label class="field"><span>${t('model')}</span><select id="setModel">${(gem
          ? [['gemini-flash-latest', 'Gemini Flash'], ['gemini-flash-lite-latest', 'Gemini Flash-Lite']]
          : [['claude-haiku-5-5', 'Claude Haiku 5.5'], ['claude-sonnet-5-5', 'Claude Sonnet 5.5']])
          .map(([v, l]) => `<option value="${v}" ${prefs.model === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      </div>
    </div></section>

    ${N && N.isLinked ? `<section class="set-sec"><h3>${t('accounts')}</h3><div class="set-card">
      ${[['instagram', 'Instagram'], ['facebook', 'Facebook'], ['tiktok', 'TikTok']].map(([p, l]) => { const on = N.isLinked(p); return row({ tag: 'div', ic: 'i-link', ic2: on ? 'acc' : '',
        title: `<span class="latin">${l}</span>`, sub: t(on ? 'linked' : 'notLinked'),
        end: `<button type="button" class="btn sm ${on ? '' : 'primary'}" data-acc="${p}" data-on="${on}">${t(on ? 'unlinkBtn' : 'linkBtn')}</button>` }); }).join('')}
      <p class="help" style="padding:0 16px 14px">${t('accountsHelp')}</p>
    </div></section>` : ''}

    <section class="set-sec"><h3>${t('reminders')}</h3><div class="set-card">
      ${row({ ic: 'i-bell', title: t('enableNotif'), sub: t(N ? 'remHelpNative' : 'remHelpWeb'), attr: 'data-s="notif"' })}
    </div></section>

    <section class="set-sec"><h3>${t('syncSec')}</h3><div class="set-card">
      ${(() => { const sm = syncMeta();
        return row({ tag: 'div', ic: 'i-link', ic2: sm ? 'acc' : '', title: t('syncRow'),
          sub: syncing ? t('syncing') : sm ? t('syncLast', new Date(sm.last).toLocaleString(prefs.lang === 'ar' ? 'ar-EG' : 'en-US')) : t('syncRowSub'),
          end: `<button type="button" class="btn sm ${sm ? '' : 'primary'}" data-s="sync" ${syncing ? 'disabled' : ''}>${t(syncing ? 'syncing' : sm ? 'syncNow' : 'syncConnect')}</button>` }); })()}
      ${syncMeta() ? row({ ic: 'i-trash', ic2: 'dan', cls: 'dan', title: t('syncDisconnect'), sub: t('syncDisconnectSub'), attr: 'data-s="syncoff"', end: '' }) : ''}
      <p class="help" style="padding:0 16px 14px">${t('syncHelp')}</p>
    </div></section>

    <section class="set-sec"><h3>${t('data')}</h3><div class="set-card">
      ${row({ ic: 'i-share', title: t('export'), sub: t('exportSub'), attr: 'data-s="export"' })}
      ${row({ ic: 'i-box', title: t('import'), sub: t('importSub'), attr: 'data-s="import"' })}
      ${row({ ic: 'i-trash', ic2: 'dan', cls: 'dan', title: t('clearAll'), sub: t('clearAllSub'), attr: 'data-s="clear"', end: '' })}
    </div></section>

    <section class="set-sec"><h3>${t('helpSec')}</h3><div class="set-card">
      ${row({ ic: 'i-play', title: t('replayOb'), sub: t('replayObSub'), attr: 'data-s="tour"' })}
    </div></section>

    <div class="about"><svg aria-hidden="true"><use href="#logo"/></svg><b class="latin">Kanz</b><span>${t('version', VERSION)}</span><span>${t('aboutLine')}</span></div>`;
}
function openSettings() { renderSettings(); $('#settings').hidden = false; $('#settings').scrollTop = 0; }
function closeSettings() { $('#settings').hidden = true; render(); }
async function onSettingsClick(e) {
  const th = e.target.closest('[data-theme-opt]'); if (th) { prefs.theme = th.dataset.themeOpt; applyTheme(); renderSettings(); return; }
  const pv = e.target.closest('[data-provider]'); if (pv) { const had = prefs.key; prefs.provider = pv.dataset.provider; renderSettings(); render(); if (!had && prefs.key) retryPending(); return; }
  const ac = e.target.closest('[data-acc]');
  if (ac) { if (ac.dataset.on === 'true') { N.unlink(ac.dataset.acc); toast(t('unlinked')); renderSettings(); } else N.link(ac.dataset.acc, prefs.lang); return; }
  const lg = e.target.closest('[data-lang-opt]'); if (lg) { prefs.lang = lg.dataset.langOpt; applyLang(); return; }
  const b = e.target.closest('[data-s]'); if (!b || b.disabled) return;
  switch (b.dataset.s) {
    case 'vault': if (!vaultMeta()) { closeSettings(); setView('vault'); } break;
    case 'pin': {
      if (!(await ensureVaultOpen())) return;
      let first = '';
      const ok = await pinDialog({ title: t('newPin'), sub: t('vaultSetP'), allowBio: false, check: async (pin, pad) => {
        if (!first) { first = pin; pad.say(t('vaultConfirm')); return 'again'; }
        if (pin !== first) { first = ''; pad.say(t('vaultSetP')); toast(t('vaultMismatch')); return false; }
        ls('kz_vault', JSON.stringify(await wrapForPin(state.raw, pin))); return true;
      } });
      if (ok) toast(t('pinChanged'));
      break;
    }
    case 'bio':
      if (b.getAttribute('aria-checked') === 'true') { ls('kz_vault_bio', null); renderSettings(); break; }
      if (await ensureVaultOpen()) await enableBio();
      renderSettings(); break;
    case 'resetvault':
      if (!needConfirm('rv', b)) return;
      for (const i of state.items.filter(x => x.locked)) await del(i.id);
      state.items = state.items.filter(x => !x.locked); state.vaultItems = []; state.vaultKey = null; state.raw = null;
      ls('kz_vault', null); ls('kz_vault_bio', null); toast(t('vaultReset')); renderSettings(); break;
    case 'notif': await askNotif(); if (!N && 'Notification' in window) toast(Notification.permission === 'granted' ? t('notifOn') : t('notifOff')); break;
    case 'export': exportData(); break;
    case 'import': $('#importFile').click(); break;
    case 'clear':
      if (!needConfirm('cl', b)) return;
      if (N) state.items.forEach(i => N.cancelReminder(i.id));
      await clearStore(); state.items = []; state.vaultItems = []; state.vaultKey = null; state.raw = null; state.cols = [];
      ['kz_cols', 'kz_vault', 'kz_vault_bio', 'kz_clip_seen'].forEach(k => ls(k, null));
      toast(t('cleared')); renderSettings(); break;
    case 'tour': closeSettings(); showOnboarding(); break;
    case 'sync': driveSyncNow(!syncMeta()); break;
    case 'syncoff': driveDisconnect(); renderSettings(); break;
  }
}
function exportData() {
  const json = JSON.stringify({ app: 'kanz', v: 2, items: state.items, cols: state.cols, vault: vaultMeta() }, null, 1);
  const name = `kanz-${new Date().toISOString().slice(0, 10)}.json`;
  if (N) return toast(N.saveFile(name, json) ? t('exported', name) : t('exportFail'));
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([json], { type: 'application/json' })), download: name });
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
async function importData(file) {
  try {
    const data = JSON.parse(await file.text());
    if (!Array.isArray(data.items)) throw new Error('bad');
    const mine = vaultMeta();
    if (data.vault && !mine) ls('kz_vault', JSON.stringify(data.vault));
    const vaultOk = !data.vault || !mine || data.vault.salt === mine.salt;
    let n = 0, skipped = 0;
    for (const it of data.items) {
      if (!it.id || state.items.some(x => x.id === it.id)) continue;
      sanitizeIncoming(it);
      if (it.locked && (!vaultOk || !data.vault)) { skipped++; continue; }
      if (!it.locked && !it.url && !it.text && !it.image) continue;
      await put(it); state.items.push(it); scheduleNative(it); n++;
    }
    for (const c of data.cols || []) if (c.id && !state.cols.some(x => x.id === c.id)) state.cols.push(c);
    saveCols(); render(); if (!$('#settings').hidden) renderSettings();
    toast(t('imported', n) + (skipped ? ' ' + t('importSkipped', skipped) : ''));
  } catch { toast(t('importBad')); }
}

/* ---------- Drive sync: a private per-account file in appDataFolder, so the same account sees the same items on any device ---------- */
const DRIVE_WEB_CLIENT_ID = '296732942483-2e6lefmdavqac8u0s9kssaferjgeu0jp.apps.googleusercontent.com';
const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
const DRIVE_FILE = 'kanz-sync.json';
let driveTokenCache = null, gisClient, gisReady, syncing = false;
function driveTokenNative() {
  return nat('driveToken').then(d => { if (d.error) throw new Error(d.error); return d.token; });
}
function loadGis() {
  return gisReady ||= new Promise((res, rej) => {
    if (window.google && google.accounts && google.accounts.oauth2) return res();
    const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
    s.onload = res; s.onerror = () => rej(new Error('gis_load_failed')); document.head.appendChild(s);
  });
}
async function driveTokenWeb(force) {
  if (!DRIVE_WEB_CLIENT_ID) throw new Error('no_client_id');
  await loadGis();
  return new Promise((res, rej) => {
    gisClient ||= google.accounts.oauth2.initTokenClient({ client_id: DRIVE_WEB_CLIENT_ID, scope: DRIVE_SCOPE, callback: () => {} });
    gisClient.callback = resp => resp.error ? rej(new Error(resp.error)) : res(resp.access_token);
    gisClient.requestAccessToken({ prompt: force ? 'consent' : '' });
  });
}
async function driveToken(force) {
  if (!force && driveTokenCache && driveTokenCache.exp > Date.now()) return driveTokenCache.token;
  const token = await (N ? driveTokenNative() : driveTokenWeb(force));
  driveTokenCache = { token, exp: Date.now() + 50 * 60000 };
  return token;
}
async function driveFind(token) {
  const r = await fetch(`https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=name%3D%27${DRIVE_FILE}%27&fields=files(id)`, { headers: { Authorization: 'Bearer ' + token } });
  if (!r.ok) throw new Error('list_failed');
  const j = await r.json(); return (j.files || [])[0] || null;
}
async function driveDownload(token, fileId) {
  const r = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, { headers: { Authorization: 'Bearer ' + token } });
  if (!r.ok) throw new Error('download_failed');
  return r.json();
}
async function driveUpload(token, fileId, obj) {
  const meta = fileId ? {} : { name: DRIVE_FILE, parents: ['appDataFolder'] };
  const body = `--kanzb\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--kanzb\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(obj)}\r\n--kanzb--`;
  const url = `https://www.googleapis.com/upload/drive/v3/files${fileId ? '/' + fileId : ''}?uploadType=multipart`;
  const r = await fetch(url, { method: fileId ? 'PATCH' : 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'multipart/related; boundary=kanzb' }, body });
  if (!r.ok) throw new Error('upload_failed');
  return r.json();
}
const syncSnapshot = () => ({ app: 'kanz', v: 2, items: state.items, cols: state.cols, vault: vaultMeta() });
async function mergeRemote(data) {
  if (!data || !Array.isArray(data.items)) return { added: 0, updated: 0 };
  const mine = vaultMeta();
  if (data.vault && !mine) ls('kz_vault', JSON.stringify(data.vault));
  const vaultOk = !data.vault || !mine || data.vault.salt === mine.salt;
  let added = 0, updated = 0;
  for (const it of data.items) {
    if (!it.id) continue;
    sanitizeIncoming(it);
    if (it.locked && !vaultOk) continue;
    if (!it.locked && !it.url && !it.text && !it.image) continue;
    const ex = state.items.find(x => x.id === it.id);
    if (!ex) { await put(it, true); state.items.push(it); scheduleNative(it); added++; }
    else if ((it.updatedAt || 0) > (ex.updatedAt || ex.createdAt || 0)) { Object.assign(ex, it); await put(ex, true); scheduleNative(ex); updated++; }
  }
  for (const c of data.cols || []) { const ex = state.cols.find(x => x.id === c.id); if (!ex) state.cols.push(c); else Object.assign(ex, c); }
  saveCols();
  if (state.vaultKey) await setVaultOpen(state.raw);
  return { added, updated };
}
const syncMeta = () => JSON.parse(ls('kz_sync_meta') || 'null');
async function driveSyncNow(force, silent) {
  if (syncing) return false; syncing = true;
  if (!$('#settings').hidden) renderSettings();
  try {
    const token = await driveToken(force);
    const found = await driveFind(token);
    let merged = { added: 0, updated: 0 };
    if (found) { const remote = await driveDownload(token, found.id); merged = await mergeRemote(remote); }
    const res = await driveUpload(token, found ? found.id : null, syncSnapshot());
    ls('kz_sync_meta', JSON.stringify({ fileId: res.id || (found && found.id), last: Date.now() }));
    render();
    if (!silent) toast(merged.added + merged.updated ? t('syncDoneN', merged.added + merged.updated) : t('syncDone'));
    return true;
  } catch (e) {
    if (!silent) toast(e && e.message === 'no_client_id' ? t('syncNoSetup') : t('syncErr'));
    return false;
  } finally { syncing = false; if (!$('#settings').hidden) renderSettings(); }
}
function driveDisconnect() {
  driveTokenCache = null; ls('kz_sync_meta', null);
  toast(t('syncOff'));
}
/* Runs quietly (no error toast) whenever the app opens or comes back to the foreground, so the user never has to press "sync" by hand once connected. */
function driveAutoSync() {
  if (syncMeta() && !syncing) driveSyncNow(false, true);
}

/* ---------- voice input ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const voiceCbs = {};
window.__voice = (key, text) => { const cb = voiceCbs[key]; delete voiceCbs[key]; $$('.rec').forEach(b => b.classList.remove('rec')); if (cb && text) cb(text); };
function listen(btn, onText) {
  const lang = prefs.lang === 'ar' ? 'ar' : 'en-US';
  if (N) { const key = uid(); voiceCbs[key] = onText; btn.classList.add('rec'); N.listen(key, lang); return; }
  if (!SR) return toast(t('voiceNA'));
  const r = new SR(); r.lang = lang; r.interimResults = false; btn.classList.add('rec');
  r.onresult = ev => onText(ev.results[0][0].transcript);
  r.onerror = () => toast(t('voiceErr'));
  r.onend = () => btn.classList.remove('rec');
  r.start();
}

/* ---------- reminders ---------- */
async function askNotif() {
  if (N) return N.requestNotif();
  if (!('Notification' in window) || Notification.permission !== 'default') return;
  await Notification.requestPermission();
}
async function checkReminders() {
  const due = visibleItems().filter(i => i.remindAt && i.remindAt <= Date.now() && !i.notified);
  for (const i of due) {
    i.notified = true; await put(i);
    if (!N && 'Notification' in window && Notification.permission === 'granted') {
      const reg = await navigator.serviceWorker?.getRegistration();
      const opts = { body: i.summary || t('remindBody'), icon: 'icons/icon-192.png', tag: i.id, data: { id: i.id }, lang: prefs.lang, dir: prefs.lang === 'ar' ? 'rtl' : 'ltr' };
      reg ? reg.showNotification(displayTitle(i), opts) : new Notification(displayTitle(i), opts);
    }
  }
  if (due.length) renderDue();
}

/* ---------- onboarding ---------- */
const obIndex = () => { const tr = $('#obTrack'); return Math.round(Math.abs(tr.scrollLeft) / Math.max(1, tr.clientWidth)); };
function obUpdate() {
  const n = $$('.ob-slide').length, i = Math.min(obIndex(), n - 1);
  $('#obDots').innerHTML = Array.from({ length: n }, (_, k) => `<span class="${k === i ? 'on' : ''}"></span>`).join('');
  $('#obNext').textContent = t(i === n - 1 ? 'start' : 'next');
  $('#obSkip').style.visibility = i === n - 1 ? 'hidden' : '';
}
function showOnboarding() {
  $('#onboard').hidden = false; $('#app').hidden = true;
  $('#obTrack').scrollTo({ left: 0 }); obUpdate();
}
function finishOnboarding() {
  prefs.onboarded = true; $('#onboard').hidden = true; $('#app').hidden = false; render(); checkClipboard();
}

/* ---------- incoming shares, shortcuts & back button ---------- */
async function handleIncoming() {
  const p = new URLSearchParams(location.search), act = p.get('do');
  const clean = () => history.replaceState(null, '', location.pathname);
  if (p.has('open')) setTimeout(() => { const id = p.get('open'); if (findItem(id)) openItem(id); }, 50);
  if (act === 'note' || act === 'link' || act === 'image') setTimeout(() => openAdd(act), 80);
  if (act === 'search') setTimeout(() => $('#q').focus(), 80);
  if (act === 'vault') state.view = 'vault';
  if (!(p.has('url') || p.has('text') || p.has('title'))) { if (act || p.has('open')) clean(); return !!act; }
  const url = p.get('url') || findUrl(p.get('text')) || findUrl(p.get('title'));
  clean();
  if (!url) {
    const text = (p.get('text') || '').trim();
    if (text) { await addItem({ type: 'note', title: p.get('title') || '', text }); return true; }
    toast(t('noLink')); return false;
  }
  await saveUrl(url, { sharedText: (p.get('text') || '').replace(url, '').trim(), sharedTitle: p.get('title') || '' });
  return true;
}
async function retryPending() {
  const canAI = prefs.key && navigator.onLine;
  for (const i of visibleItems().filter(x => x.status === 'processing' || (canAI && (x.status === 'pending' || x.status === 'local')))) {
    await enrich(i); render();
  }
}
window.__back = () => { // called by the Android back button; 1 = handled here
  const d = $('dialog[open]'); if (d) { d.close(); return 1; }
  if (!$('#settings').hidden) { closeSettings(); return 1; }
  if (!$('#onboard').hidden) return 0;
  if (state.view === 'cols' && state.col) { state.col = null; render(); return 1; }
  if (state.q) { $('#q').value = ''; state.q = ''; state.smartIds = null; render(); return 1; }
  if (state.view !== 'home') { setView('home'); return 1; }
  return 0;
};

/* ---------- events ---------- */
function bindCards() { // tap opens, long-press (or right-click) shows quick actions
  let timer = 0, sx = 0, sy = 0, fired = false, target = null;
  const cancel = () => { clearTimeout(timer); target?.classList.remove('pressing'); target = null; };
  document.addEventListener('pointerdown', e => {
    const c = e.target.closest('.card'); if (!c || e.button) return;
    fired = false; target = c; sx = e.clientX; sy = e.clientY; c.classList.add('pressing');
    timer = setTimeout(() => { fired = true; c.classList.remove('pressing'); openActions(c.dataset.id); }, 480);
  });
  document.addEventListener('pointermove', e => { if (target && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) cancel(); });
  ['pointerup', 'pointercancel', 'scroll'].forEach(ev => document.addEventListener(ev, cancel, true));
  document.addEventListener('contextmenu', e => { const c = e.target.closest('.card'); if (!c) return; e.preventDefault(); if (!fired) { fired = true; cancel(); openActions(c.dataset.id); } });
  document.addEventListener('click', e => {
    const c = e.target.closest('.card');
    if (c) { if (fired) { fired = false; e.preventDefault(); return; } openItem(c.dataset.id); return; }
    const due = e.target.closest('.due [data-id]'); if (due) openItem(due.dataset.id);
  });
}
function bind() {
  bindCards();
  let qT;
  $('#q').addEventListener('input', e => { state.q = e.target.value; state.smartIds = null; clearTimeout(qT); qT = setTimeout(render, 120); });
  $('#q').addEventListener('keydown', e => { if (e.key === 'Enter' && prefs.key && !filtered().length) smartSearch(); });
  $('#btnSmart').addEventListener('click', smartSearch);
  $('#btnVoiceSearch').addEventListener('click', e => listen(e.currentTarget, s => { $('#q').value = s; state.q = s; state.smartIds = null; render(); if (prefs.key && !filtered().length) smartSearch(); }));
  $('#fCol').addEventListener('change', e => { state.fcol = e.target.value; render(); });
  $('#fTime').addEventListener('change', e => { state.ftime = e.target.value; render(); });
  $('#chips').addEventListener('click', e => { if (e.target.closest('[data-favchip]')) { setView(state.view === 'fav' ? 'home' : 'fav'); return; } const c = e.target.closest('.chip'); if (c) { state.cat = c.dataset.cat; render(); } });
  $('#views').addEventListener('click', e => { const b = e.target.closest('[data-view]'); if (b) setView(b.dataset.view); });
  document.addEventListener('click', async e => {
    if (e.target.closest('[data-clear-cat]')) { state.cat = 'all'; render(); return; }
    const m = e.target.closest('[data-mic]'); if (m) { const inp = document.getElementById(m.dataset.mic); listen(m, s => { inp.value = (inp.value ? inp.value + ' ' : '') + s; }); return; }
    const col = e.target.closest('[data-col]'); if (col) { state.col = col.dataset.col; state.q = ''; $('#q').value = ''; render(); window.scrollTo({ top: 0 }); return; }
    if (e.target.closest('[data-newcol]')) { await colDialog(); return; }
    if (e.target.closest('[data-colback]')) { state.col = null; render(); return; }
    if (e.target.closest('[data-editcol]')) { const c = state.cols.find(x => x.id === state.col); if (c && (await colDialog(c)) === 'deleted') { state.col = null; render(); } return; }
    if (e.target.closest('[data-lock]')) { vaultLock(); return; }
    if (e.target.closest('[data-clipgo]')) { const u = $('#clipBanner').dataset.url; ls('kz_clip_seen', u); $('#clipBanner').hidden = true; saveUrl(u); return; }
    if (e.target.closest('[data-clipno]')) { ls('kz_clip_seen', $('#clipBanner').dataset.url); $('#clipBanner').hidden = true; }
  });
  $('#itemForm').addEventListener('click', onItemClick);
  $('#actForm').addEventListener('click', onActionClick);
  $('#addForm').addEventListener('click', onAddClick);
  $('#btnAdd').addEventListener('click', () => openAdd('link'));
  $('#pickImage').addEventListener('change', async e => {
    const file = e.target.files[0]; e.target.value = ''; if (!file) return;
    try {
      addState.image = await shrinkImage(await fileToDataUrl(file));
      const note = $('#aNote')?.value || ''; addState.cols = pickedCols($('#addForm'));
      renderAdd(); $('#aNote').value = note;
    } catch { toast(t('imgFail')); }
  });
  $('#btnSettings').addEventListener('click', openSettings);
  $('#setBack').addEventListener('click', closeSettings);
  $('#setBody').addEventListener('click', onSettingsClick);
  $('#setBody').addEventListener('change', e => {
    if (e.target.id === 'setKey') { const had = prefs.key; prefs.key = e.target.value; toast(t('keySaved')); render(); if (!had && prefs.key) retryPending(); }
    if (e.target.id === 'setModel') { prefs.model = e.target.value; toast(t('saved')); }
  });
  $('#importFile').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) importData(f); });

  $('#obTrack').addEventListener('scroll', () => requestAnimationFrame(obUpdate), { passive: true });
  $('#obNext').addEventListener('click', () => {
    const slides = $$('.ob-slide'), i = obIndex();
    if (i >= slides.length - 1) return finishOnboarding();
    slides[i + 1].scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
  });
  $('#obSkip').addEventListener('click', finishOnboarding);
  $('#obLang').addEventListener('click', () => { prefs.lang = prefs.lang === 'ar' ? 'en' : 'ar'; applyLang(); $('#obTrack').scrollTo({ left: 0 }); });

  document.addEventListener('visibilitychange', () => { // auto-lock the vault; offer a freshly copied link
    if (document.hidden) { state.hiddenAt = Date.now(); return; }
    if (state.vaultKey && state.hiddenAt && Date.now() - state.hiddenAt > 30000) vaultLock(true);
    state.hiddenAt = 0; checkClipboard(); checkReminders(); driveAutoSync();
  });
  window.addEventListener('online', retryPending);
}

(async function boot() {
  const t0 = performance.now();
  bind();
  applyTheme();
  try { state.items = await timeout(getAll(), 5000); } catch { state.items = []; } // never leave the splash up
  applyLang();
  const shared = await handleIncoming();
  const wait = Math.max(0, (reduced() ? 150 : 850) - (performance.now() - t0));
  setTimeout(() => {
    if (prefs.onboarded || shared) { prefs.onboarded = true; $('#app').hidden = false; render(); checkClipboard(); }
    else showOnboarding();
    $('#splash').classList.add('out');
    setTimeout(() => $('#splash').remove(), 400);
  }, wait);
  checkReminders(); setInterval(checkReminders, 30000);
  retryPending();
  if (!N && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  driveAutoSync();
})();

window.__resume = () => { if (!$('#settings').hidden) renderSettings(); driveAutoSync(); };
