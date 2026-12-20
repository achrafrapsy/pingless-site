
(function(){
  function initMenu(menuBtn,drawer,scrim){
    if(!menuBtn||!drawer||!scrim)return;
    var menuOpen=false,closeTimer;
    function setMenu(open){
      menuOpen=open;
      clearTimeout(closeTimer);
      if(open){
        drawer.classList.add("shown");
        requestAnimationFrame(function(){requestAnimationFrame(function(){if(menuOpen)drawer.classList.add("open");});});
      }else{
        drawer.classList.remove("open");
        closeTimer=setTimeout(function(){drawer.classList.remove("shown");},360);
      }
      scrim.classList.toggle("open",open);
      menuBtn.setAttribute("aria-expanded",open?"true":"false");
    }
    menuBtn.addEventListener("click",function(){setMenu(!menuOpen);});
    scrim.addEventListener("click",function(){setMenu(false);});
    drawer.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){setMenu(false);});});
    document.addEventListener("keydown",function(e){if(e.key==="Escape")setMenu(false);});
  }
  initMenu(document.getElementById("menuBtn"),document.getElementById("drawer"),document.getElementById("scrim"));
  initMenu(document.getElementById("menuBtnHw"),document.getElementById("drawerHw"),document.getElementById("scrimHw"));
  initMenu(document.getElementById("menuBtnDl"),document.getElementById("drawerDl"),document.getElementById("scrimDl"));
  initMenu(document.getElementById("menuBtnPr"),document.getElementById("drawerPr"),document.getElementById("scrimPr"));
  initMenu(document.getElementById("menuBtnTm"),document.getElementById("drawerTm"),document.getElementById("scrimTm"));
  initMenu(document.getElementById("menuBtnPv"),document.getElementById("drawerPv"),document.getElementById("scrimPv"));
  initMenu(document.getElementById("menuBtnRf"),document.getElementById("drawerRf"),document.getElementById("scrimRf"));
})();
const AR={nav_features:"المزايا",nav_download:"التحميل",nav_home:"الرئيسية",dl_h:"حمّل <span dir=\"ltr\">PING<span class=\"less-w\">LESS</span></span>",dl_android:"APK لهواتف أندرويد",dl_windows:"مثبّت لويندوز",dl_mac:"تطبيق لماك",dl_linux:"تطبيق للينكس",dl_soon:"قريباً",dl_note:"تابع قناة تلغرام لإعلان الإطلاق.",pr_h:"الأسعار",pr_sub:"دفعات لمرة واحدة. بلا تجديد تلقائي وبلا رسوم خفية. خطتك تتفعّل فوراً على حسابك في التطبيق بعد الدفع. تفضّل المجاني؟ اكسب النقاط في التطبيق واتصل بنقطة لكل دقيقة.",pr_d30:"30 يوماً",pr_d180:"180 يوماً",pr_d365:"365 يوماً",pr_save17:"وفّر 17%",pr_save33:"وفّر 33%",pr_f1:"وقت اتصال غير محدود",pr_f2:"كل المناطق والخوادم",pr_f3:"تفعيل فوري",pr_f4:"بلا تجديد تلقائي",pr_note:"الأسعار بالدولار الأمريكي ولا تشمل ضريبة المبيعات حيث تنطبق؛ تُحسب الضريبة عند الدفع. الدفع داخل التطبيق أو عبر بوت تلغرام. اطّلع على <a href=\"#refunds\" style=\"color:var(--green)\">سياسة الاسترداد</a> قبل الشراء.",nav_pricing:"الأسعار",lede:"<span class=\"line\">ثبّت التطبيق، اختر لعبتك المفضلة،</span><span class=\"line\">واتصل بأقرب خادم إليك — لا مزيد من التقطيع.</span>",cta_download:"تحميل",cta_pricing:"شاهد الأسعار",cta_telegram:"Telegram",cta_discord:"Discord",stat_servers:"خادم لعب",stat_price:"Unlimited ابتداءً من",feat_h:"صُنع لشيء واحد: <span class=\"speed-word\"><svg class=\"bolt\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z\"/></svg>السرعة</span>",feat_sub:"بلا زخرفة وبلا معززات وهمية. يقيس PINGLESS البينغ من هاتفك، يختار أفضل منطقة، ويمرر حركة لعبتك فقط.",f1h:"بينغ حقيقي من هاتفك",f1p:"كل منطقة تُقاس على جهازك قبل الاتصال، فالرقم الذي تراه هو الرقم الذي تحصل عليه.",f3h:"حركة اللعبة فقط",f3p:"النفق يحمل لعبتك المختارة فقط. لا بصمة جهاز، لا تسجيل IP، لا بيع لبياناتك.",f4h:"مجاني بالنقاط",f4p:"اكسب النقاط من المهمات والإعلانات والإحالات. نقطة لكل دقيقة اتصال.",f5h:"مجتمع بالداخل",f5p:"منشورات وسوق لاعبين وتكوين فرق لكل لعبة.",faq_h:"أسئلة",q1:"هل PINGLESS مجاني؟",a1:"نعم. تكسب النقاط في التطبيق من المهمات والإعلانات والإحالات، والاتصال يكلف نقطة كل دقيقة. Unlimited يلغي العدّاد.",q2:"هل يتجدد تلقائياً؟",a2:"أبداً. كل خطة دفعة واحدة لأيام محددة. عندما تنتهي تنتهي، وأنت تقرر الشراء مجدداً.",q3:"كيف أحصل على التطبيق؟",a3:"روابط تحميل أندرويد وويندوز وماك ولينكس ستظهر هنا عند الإطلاق. تابع قناة تلغرام للإعلان.",q4:"ما البيانات التي تجمعونها؟",a4:"معرّف حسابك وما يحتاجه التطبيق للعمل. لا بصمة جهاز ولا تسجيل IP. التفاصيل في سياسة الخصوصية.",foot_tag:"بينغ أقل. لعب أفضل.",foot_product:"المنتج",foot_legal:"قانوني",foot_terms:"الشروط والأحكام",foot_privacy:"سياسة الخصوصية",foot_refunds:"سياسة الاسترداد",foot_contact:"تواصل"};
/* Arabic for the new feature cards, FAQ questions and How it works. */
Object.assign(AR,{nav_how:"كيف يعمل",fblockh:"حظر الخوادم البعيدة",fblockp:"اختر منطقة فتُحظر خوادم اللعبة خارجها، فلا تسحبك المباريات إلى خادم بعيد.",fstabh:"ثبات الاتصال",fstap:"WifiLock يبقي الواي فاي مستيقظاً أثناء اللعب، وkeep-alive يبقي النفق مفتوحاً، وحركة المتعقبات محظورة.",q5:"هل يعمل مع لعبتي؟",a5:"يعمل PINGLESS مع الألعاب الموجودة في التطبيق، وكل لعبة تعرض فقط المناطق المتاحة فعلاً لها. إذا لم تكن لعبتك في التطبيق بعد، فهي غير مدعومة بعد.",q6:"هل يحتاج روت؟",a6:"لا. يُثبَّت ويعمل كتطبيق عادي، بلا روت.",q7:"كم يستهلك من البيانات؟",a7:"حركة لعبتك المختارة فقط تمر في النفق، مع عبء النفق نفسه. الفيديوهات والتحميلات والتطبيقات الأخرى تبقى خارج النفق.",how_h:"كيف تستخدم <span class=\"title-wordmark\" dir=\"ltr\"><span class=\"g\">PING</span>LESS</span>",how1h:"اختر لعبتك",how1p:"افتح PINGLESS واختر لعبتك. ترى فقط المناطق المتاحة فعلاً لها.",how2h:"تحقق من البينغ الحقيقي",how2p:"هاتفك يقيس كل منطقة قبل الاتصال. اختر ما تريد — الرقم الذي تراه مقاس على جهازك.",how3h:"اتصل والعب",how3p:"اضغط اتصال. النفق يحمل لعبتك فقط، والخوادم خارج منطقتك المختارة تبقى محظورة.",how4h:"سئمت من اللعب؟",how4p:"تصفح المجتمع: منشورات وسوق لاعبين وأنشطة فرق للعبتك."});
Object.assign(AR,{
tm_h:"شروط <span style=\"color:var(--green)\">الخدمة</span>",
lg_upd:"آخر تحديث: 17 ديسمبر 2026",
tm1h:"1. القبول",
tm1b:"<p>بإنشاء حساب أو استعمال تطبيق PINGLESS وموقعه («الخدمة») فأنت توافق على هذه الشروط. إن لم توافق، لا تستعمل الخدمة.</p>",
tm2h:"2. الخدمة",
tm2b:"<p>يساعد PINGLESS اللاعبين على الاتصال بخوادم ألعاب بزمن استجابة أقل، بتمرير حركة اللعبة المختارة عبر خوادم إقليمية. ويقدم أيضاً نقاطاً داخل التطبيق تُكتسب بالمهام والإعلانات والإحالات، وخطط Unlimited مدفوعة، ومجتمعاً فيه منشورات وسوق لاعبين وأنشطة فرق. لا يقدم PINGLESS الألعاب نفسها؛ يجب أن تملك كل لعبة أو يكون لك وصول قانوني إليها.</p>",
tm3h:"3. الحسابات",
tm3b:"<p>يجب أن يكون عمرك 16 سنة على الأقل. أنت مسؤول عن حماية كلمة مرورك وعن كل نشاط في حسابك. حساب واحد لكل شخص. إنشاء حسابات متعددة لإساءة استعمال النقاط أو الإحالات محظور. قد نعلق أو نغلق الحسابات المخالفة لهذه الشروط.</p>",
tm4h:"4. المجتمع والسوق والأنشطة",
tm4b:"<p>أنت مسؤول عن كل ما تنشره. يُحظر المحتوى المسيء أو غير القانوني أو المضلل، كما تُحظر الروابط في سيرتك وروابط التواصل التي ليست صفحاتك الشخصية. السوق والأنشطة يعرضان بيانات التواصل فقط. أي صفقة أو دفع أو تبادل بين المستخدمين يحدث خارج PINGLESS وعلى مسؤوليتهم، ولا نضمن أي صفقة ولا نتدخل فيها. بيع أو تداول أي حسابات ألعاب أو عملات داخل الألعاب أو حسابات مسروقة أو بيانات دخول أو أي شيء يخالف شروط لعبة محظور في السوق وفي الخدمة كلها. تُحذف منشورات السوق تلقائياً بعد 7 أيام ومنشورات الأنشطة بعد 15 يوماً. قد نزيل المحتوى المخالف ونحظر صاحبه. يمكنك الإبلاغ عن المستخدمين وحظرهم في التطبيق.</p>",
tm5h:"5. النقاط والخطط والإحالات",
tm5b:"<p>النقاط موجودة داخل التطبيق فقط، بلا قيمة نقدية، ولا تُحوَّل بين الحسابات، وتنتهي صلاحيتها كما يظهر في التطبيق. الاتصال يستهلك نقطة واحدة في الدقيقة ويتوقف فوراً عند صفر الرصيد لمن لا خطة نشطة له. خطط Unlimited دفعات لمرة واحدة تُفعَّل فوراً بعد الدفع، ولا تتجدد تلقائياً أبداً، ولا يمكن شراء خطة جديدة أثناء نشاط خطة. تُحتسب الإحالة بعد إكمال المدعو 3 أيام نشطة و120 دقيقة اتصال وربط تيليغرام أو ديسكورد. قد نعدّل أو نزيل نقاطاً أو مكافآت اكتُسبت بإساءة أو خطأ أو مخالفة.</p>",
tm6h:"6. الاستعمال المقبول",
tm6b:"<p>محظور: بيع حسابك أو نقاطك أو جلساتك؛ إساءة استعمال المهام أو النقاط أو الإحالات بالأتمتة أو الحسابات الوهمية؛ تجاوز حدود المعدل أو ضوابط الأمان؛ التدخل في الخدمة أو بنيتها؛ أي استعمال غير قانوني.</p>",
tm7h:"7. التوفر",
tm7b:"<p>قد تتغير الخوادم والمناطق والألعاب والمزايا أو تُزال في أي وقت. تُقدم الخدمة «كما هي»، دون ضمان توفر مستمر أو خادم معين.</p>",
tm8h:"8. حذف الحساب",
tm8b:"<p>يمكنك طلب حذف حسابك من إعدادات التطبيق. تُحذف بياناتك خلال 30 يوماً كما في سياسة الخصوصية، وتضيع نقاطك وخطتك نهائياً.</p>",
tm9h:"9. الملكية الفكرية",
tm9b:"<p>اسم PINGLESS وشعاره وتصميمه ملك لـPINGLESS. أسماء الألعاب وشعاراتها ملك لأصحابها، ووجودها لا يعني تأييداً.</p>",
tm10h:"10. المسؤولية",
tm10b:"<p>إلى أقصى حد يسمح به القانون، لسنا مسؤولين عن فقدان النقاط أو تقدم اللعبة أو حسابات الألعاب، ولا عن الصفقات بين المستخدمين خارج التطبيق، ولا عن الخسائر غير المباشرة. لا شيء هنا يحد من مسؤولية لا يمكن قانوناً الحد منها.</p>",
tm11h:"11. التغييرات والتواصل",
tm11b:"<p>قد نحدّث هذه الشروط مع تغير الخدمة ونحدّث التاريخ أعلاه؛ والاستمرار في الاستعمال يعني القبول. الأسئلة: راسل info@pingless.abrdns.com أو استعمل «الإبلاغ عن مشكلة» في التطبيق.</p>",
pv_h:"سياسة <span style=\"color:var(--green)\">الخصوصية</span>",
pv1h:"ما نجمعه",
pv1b:"<ul><li><b>بيانات الحساب:</b> المعرف/اسم المستخدم الذي اخترته، وكلمة مرور مجزأة بأمان، وتفاصيل ملف اختيارية (الاسم المعروض، الصورة، السيرة).</li><li><b>روابط اختيارية:</b> إن ربطت تيليغرام أو ديسكورد نخزن معرف ذلك الحساب ليعمل الربط والاسترداد وشارة التوثيق.</li><li><b>نشاط التطبيق:</b> رصيد النقاط وسجلها، دقائق الاتصال، الإحالات، المنشورات وإعلانات السوق التي تنشرها، وبلاغات الدعم التي ترسلها.</li><li><b>المدفوعات:</b> مشتريات الخطط يعالجها مزودو الدفع لدينا (مثل Whop أو تيليغرام). نتلقى التأكيد ومرجع حسابك؛ ولا نرى أو نخزن تفاصيل بطاقتك أبداً.</li></ul>",
pv2h:"ما لا نجمعه أبداً",
pv2b:"<ul><li>لا بصمة جهاز.</li><li>لا تسجيل أو تخزين لعنوان IP للتتبع.</li><li>لا سجل تصفح: النفق يحمل فقط حركة اللعبة التي اخترتها، ولا يُفحص محتواها ولا يُسجل.</li><li>لا نبيع البيانات الشخصية.</li></ul>",
pv3h:"كيف نستعملها",
pv3b:"<p>لتشغيل حسابك، وقياس اتصالك وتمريره، ومنح النقاط والخطط، وتشغيل المجتمع، ومنع الإساءة، والرد على طلبات الدعم.</p>",
pv4h:"المشاركة",
pv4b:"<p>تُشارك البيانات فقط مع مزودي البنية والدفع اللازمين لتشغيل الخدمة (الاستضافة، قاعدة البيانات، معالجة الدفع)، أو عند طلب القانون. معلومات الملف العام (الصورة، الاسم، اسم المستخدم، تاريخ الانضمام، السيرة) وكل ما تنشره مرئية للمستخدمين الآخرين بطبيعتها.</p>",
pv5h:"الاحتفاظ والحذف",
pv5b:"<p>تُحذف منشورات السوق بعد 7 أيام ومنشورات الأنشطة بعد 15 يوماً. عند طلب حذف الحساب في التطبيق تُحذف بيانات حسابك خلال 30 يوماً. قد تُحفظ سجلات الدفع أطول حيث يطلب قانون الضرائب أو المحاسبة ذلك.</p>",
pv6h:"حقوقك",
pv6b:"<p>يمكنك عرض ملفك وتعديله في التطبيق، وإلغاء ربط تيليغرام أو ديسكورد، وطلب حذف الحساب في أي وقت. لطلبات أخرى راسلنا على info@pingless.abrdns.com</p>",
pv7h:"الأطفال",
pv7b:"<p>الخدمة للمستخدمين بعمر 16 سنة فأكثر.</p>",
pv8h:"التغييرات",
pv8b:"<p>قد نحدّث هذه السياسة مع تغير الخدمة ونحدّث التاريخ أعلاه.</p>",
rf_h:"سياسة <span style=\"color:var(--green)\">الاسترداد</span>",
rf1h:"التسليم الرقمي",
rf1b:"<p>خطط Unlimited سلع رقمية تُفعَّل فوراً على حسابك داخل التطبيق بعد الدفع. لا يوجد شحن مادي.</p>",
rf2h:"متى نسترد",
rf2b:"<ul><li><b>فشل الخدمة:</b> إن تعذر استعمال خطة مدفوعة بسبب عطل من جهتنا ولم نستطع إصلاحه، نسترد الجزء غير المستعمل أو الدفعة كاملة حسب قدر ما كان قابلاً للاستعمال من الخطة.</li><li><b>دفع مكرر أو خاطئ:</b> إن حُسبت عليك نفس الخطة مرتين، أو دفعت لحساب خاطئ ولم تُستعمل الخطة، تواصل معنا خلال 14 يوماً وسنسترد أو ننقل الخطة.</li><li><b>الحقوق القانونية:</b> لا شيء في هذه السياسة يحد من حقوق الاسترداد التي لك بموجب قانون المستهلك المعمول به، بما فيها حقوق الانسحاب للمحتوى الرقمي حيث تنطبق.</li></ul>",
rf3h:"متى لا نسترد",
rf3b:"<ul><li>تغيير الرأي بعد استعمال الخطة.</li><li>نتائج بينغ تعتمد على اتصالك أو جهازك أو خوادم اللعبة، عندما تعمل الخدمة نفسها.</li><li>حسابات أُغلقت لمخالفة شروط الخدمة.</li><li>النقاط، فهي تُكتسب مجاناً في التطبيق وبلا قيمة نقدية.</li></ul>",
rf4h:"كيف تطلب",
rf4b:"<p>راسل info@pingless.abrdns.com مع معرف حسابك وتاريخ الدفع. تُرد المبالغ المقبولة عبر وسيلة الدفع الأصلية؛ ووقت المعالجة يعتمد على مزود الدفع.</p>"
});

/* Arabic for the three legal pages, same text as the English. */
Object.assign(AR,{"lg_upd": "آخر تحديث: 17 ديسمبر 2026", "tm_h": "الشروط <span style=\"color:var(--green)\">والأحكام</span>", "tm1h": "1. القبول", "tm1b": "<p>بإنشاء حساب أو استخدام تطبيق PINGLESS وموقعه («الخدمة»)، أنت توافق على هذه الشروط. إذا لم توافق، لا تستخدم الخدمة.</p>", "tm2h": "2. الخدمة", "tm2b": "<p>يساعد PINGLESS اللاعبين على الاتصال بخوادم الألعاب بزمن استجابة أقل، عبر تمرير حركة اللعبة المختارة من خلال خوادم إقليمية. ويوفّر أيضاً نقاطاً داخل التطبيق تُكتسب من المهمات والإعلانات والإحالات، وخطط Unlimited مدفوعة، ومجتمعاً فيه منشورات وسوق لاعبين وأنشطة فرق. PINGLESS لا يوفّر الألعاب نفسها؛ يجب أن تملك كل لعبة أو يكون لديك وصول قانوني إليها.</p>", "tm3h": "3. الحسابات", "tm3b": "<ul><li>يجب أن يكون عمرك 16 سنة على الأقل.</li><li>أنت مسؤول عن كلمة مرورك وكل النشاط على حسابك.</li><li>حساب واحد لكل شخص. إنشاء حسابات متعددة لإساءة استخدام النقاط أو الإحالات محظور.</li><li>قد نعلّق أو نغلق الحسابات التي تخالف هذه الشروط.</li></ul>", "tm4h": "4. المجتمع والسوق والأنشطة", "tm4b": "<ul><li>أنت مسؤول عن كل ما تنشره. المحتوى المسيء أو غير القانوني أو المضلّل محظور، وكذلك الروابط في سيرتك وروابط التواصل التي ليست صفحات ملفاتك الشخصية.</li><li>السوق والأنشطة يعرضان تفاصيل التواصل فقط. أي صفقة أو دفع أو تبادل بين المستخدمين يحدث خارج PINGLESS وعلى مسؤوليتهم. PINGLESS لا يضمن أي صفقة ولا يتدخل فيها.</li><li>بيع أو تبادل الحسابات المسروقة أو بيانات الدخول أو أي شيء يخالف شروط اللعبة نفسها محظور.</li><li>تُحذف منشورات السوق تلقائياً بعد 7 أيام ومنشورات الأنشطة بعد 15 يوماً.</li><li>قد نزيل المحتوى المخالف ونحظر صاحبه. يمكنك الإبلاغ عن المستخدمين وحظرهم في التطبيق.</li></ul>", "tm5h": "5. النقاط والخطط والإحالات", "tm5b": "<ul><li>النقاط موجودة داخل التطبيق فقط، بلا قيمة نقدية، ولا يمكن تحويلها بين الحسابات، وتنتهي صلاحيتها كما هو موضّح في التطبيق.</li><li>الاتصال يستهلك نقطة لكل دقيقة ويتوقف فوراً عند وصول الرصيد إلى الصفر للمستخدمين دون خطة نشطة.</li><li>خطط Unlimited دفعات لمرة واحدة تتفعّل فوراً بعد الدفع. لا تتجدد تلقائياً أبداً، ولا يمكن شراء خطة جديدة أثناء وجود خطة نشطة.</li><li>تُحتسب الإحالة بعد أن يكمل المستخدم المدعو 3 أيام نشطة و120 دقيقة اتصال ويربط Telegram أو Discord.</li><li>قد نعدّل أو نزيل النقاط أو المكافآت المكتسبة عبر الإساءة أو الخطأ أو المخالفة.</li></ul>", "tm6h": "6. الاستخدام المقبول", "tm6b": "<p>محظور: بيع حسابك أو نقاطك أو جلساتك؛ إساءة استخدام المهمات أو النقاط أو الإحالات بالأتمتة أو الحسابات الوهمية؛ تجاوز حدود المعدل أو ضوابط الأمان؛ التدخل في الخدمة أو بنيتها التحتية؛ أي استخدام غير قانوني.</p>", "tm7h": "7. التوفر", "tm7b": "<p>قد تتغير الخوادم والمناطق والألعاب والمزايا أو تُزال في أي وقت. تُقدَّم الخدمة «كما هي»، دون ضمان توفر مستمر أو خادم محدد.</p>", "tm8h": "8. حذف الحساب", "tm8b": "<p>يمكنك طلب حذف الحساب في إعدادات التطبيق. تُحذف بياناتك خلال 30 يوماً كما هو موضّح في سياسة الخصوصية، وتضيع نقاطك وخطتك نهائياً.</p>", "tm9h": "9. الملكية الفكرية", "tm9b": "<p>اسم PINGLESS وشعاره وتصميمه ملك لـPINGLESS. أسماء الألعاب وشعاراتها ملك لأصحابها؛ وجودها لا يعني أي تأييد.</p>", "tm10h": "10. المسؤولية", "tm10b": "<p>إلى أقصى حد يسمح به القانون، لسنا مسؤولين عن النقاط الضائعة أو تقدم اللعبة أو حسابات الألعاب، أو عن الصفقات بين المستخدمين خارج التطبيق، أو عن الخسائر غير المباشرة. لا شيء هنا يحدّ من مسؤولية لا يمكن قانوناً الحدّ منها.</p>", "tm11h": "11. التغييرات والتواصل", "tm11b": "<p>قد نحدّث هذه الشروط مع تغيّر الخدمة وسنحدّث التاريخ أعلاه؛ الاستمرار في الاستخدام يعني القبول. للأسئلة: راسلنا على <a href=\"mailto:info@pingless.abrdns.com\" dir=\"ltr\" style=\"color:var(--green)\">info@pingless.abrdns.com</a> أو استخدم «الإبلاغ عن مشكلة» في التطبيق.</p>", "pv_h": "سياسة <span style=\"color:var(--green)\">الخصوصية</span>", "pv1h": "ما نجمعه", "pv1b": "<ul><li><b>بيانات الحساب:</b> المعرّف/اسم المستخدم الذي اخترته، وكلمة مرور مجزّأة بأمان، وتفاصيل ملف اختيارية (اسم العرض، الصورة، السيرة).</li><li><b>روابط اختيارية:</b> إذا ربطت Telegram أو Discord، نخزّن معرّف ذلك الحساب ليعمل الربط والاسترداد وشارة التحقق.</li><li><b>نشاط التطبيق:</b> رصيد النقاط وسجلها، ودقائق الاتصال، والإحالات، والمنشورات وإعلانات السوق التي تنشرها، وبلاغات الدعم التي ترسلها.</li><li><b>المدفوعات:</b> مشتريات الخطط يعالجها مزودو الدفع لدينا (مثل Whop أو Paddle أو Telegram). نتلقى التأكيد ومرجع حسابك؛ لا نرى أو نخزّن تفاصيل بطاقتك أبداً.</li></ul>", "pv2h": "ما لا نجمعه أبداً", "pv2b": "<ul><li>لا بصمة جهاز.</li><li>لا تسجيل لعنوان IP أو تخزينه للتتبع.</li><li>لا سجل تصفح: النفق يحمل حركة اللعبة التي تختارها فقط، ومحتوياته لا تُفحص ولا تُسجَّل.</li><li>لا نبيع البيانات الشخصية.</li></ul>", "pv3h": "كيف نستخدمها", "pv3b": "<p>لتشغيل حسابك، وقياس اتصالك وتوجيهه، وإضافة النقاط والخطط، وتشغيل المجتمع، ومنع الإساءة، والرد على طلبات الدعم.</p>", "pv4h": "المشاركة", "pv4b": "<p>تُشارك البيانات فقط مع مزودي البنية التحتية والدفع اللازمين لتشغيل الخدمة (الاستضافة، قاعدة البيانات، معالجة الدفع)، أو عندما يقتضي القانون ذلك. معلومات الملف العامة (الصورة، الاسم، اسم المستخدم، تاريخ الانضمام، السيرة) وكل ما تنشره مرئية للمستخدمين الآخرين بحكم التصميم.</p>", "pv5h": "الاحتفاظ والحذف", "pv5b": "<p>تُحذف منشورات السوق بعد 7 أيام ومنشورات الأنشطة بعد 15 يوماً. عندما تطلب حذف الحساب في التطبيق، تُحذف بيانات حسابك خلال 30 يوماً. قد يُحتفظ بسجلات الدفع مدة أطول حيث يقتضي قانون الضرائب أو المحاسبة ذلك.</p>", "pv6h": "حقوقك", "pv6b": "<p>يمكنك عرض ملفك وتحريره في التطبيق، وفك ربط Telegram أو Discord، وطلب حذف الحساب في أي وقت. للطلبات الأخرى، تواصل معنا على <a href=\"mailto:info@pingless.abrdns.com\" dir=\"ltr\" style=\"color:var(--green)\">info@pingless.abrdns.com</a>.</p>", "pv7h": "الأطفال", "pv7b": "<p>الخدمة للمستخدمين بعمر 16 سنة فما فوق.</p>", "pv8h": "التغييرات", "pv8b": "<p>قد نحدّث هذه السياسة مع تغيّر الخدمة وسنحدّث التاريخ أعلاه.</p>", "rf_h": "سياسة <span style=\"color:var(--green)\">الاسترداد</span>", "rf1h": "التسليم الرقمي", "rf1b": "<p>خطط Unlimited سلع رقمية تتفعّل فوراً على حسابك في التطبيق بعد الدفع. لا يوجد شحن مادي.</p>", "rf2h": "متى نردّ المال", "rf2b": "<ul><li><b>فشل الخدمة:</b> إذا تعذّر استخدام خطة مدفوعة بسبب عطل من جهتنا ولم نستطع إصلاحه، نردّ الجزء غير المستخدم أو الدفعة كاملة، حسب مقدار ما كان قابلاً للاستخدام من الخطة.</li><li><b>دفعة مكررة أو خاطئة:</b> إذا خُصم منك مرتين للخطة نفسها، أو دفعت لحساب خاطئ ولم تُستخدم الخطة، تواصل معنا خلال 14 يوماً وسنردّ المال أو ننقل الخطة.</li><li><b>الحقوق القانونية:</b> لا شيء في هذه السياسة يحدّ من حقوق الاسترداد التي لديك بموجب قانون المستهلك المعمول به، بما في ذلك حقوق التراجع عن المحتوى الرقمي حيث تنطبق.</li></ul>", "rf3h": "متى لا نردّ المال", "rf3b": "<ul><li>تغيير الرأي بعد استخدام الخطة.</li><li>نتائج بينغ تعتمد على اتصالك أو جهازك أو خوادم اللعبة، عندما تعمل الخدمة نفسها.</li><li>الحسابات المغلقة لمخالفة <a href=\"#terms\" style=\"color:var(--green)\">الشروط والأحكام</a>.</li><li>النقاط، التي تُكتسب مجاناً في التطبيق وبلا قيمة نقدية.</li></ul>", "rf4h": "كيف تطلب", "rf4b": "<p>راسلنا على <a href=\"mailto:info@pingless.abrdns.com\" dir=\"ltr\" style=\"color:var(--green)\">info@pingless.abrdns.com</a> مع معرّف حسابك وتاريخ الدفع. المبالغ المستردة المعتمدة تعود عبر وسيلة الدفع الأصلية؛ ووقت المعالجة يعتمد على مزود الدفع.</p>"});
/* Size the two-line hero text to the rendered PINGLESS name: the wider
   line ends exactly where the name ends, edge to edge, whatever the
   screen, the device font, or the language. */
function fitLede(){
  var lede=document.querySelector(".lede"),name=document.querySelector(".herotitle > span");
  if(!lede||!name)return;
  lede.style.fontSize="";
  var target=name.getBoundingClientRect().width,widest=0;
  lede.querySelectorAll(".line").forEach(function(l){widest=Math.max(widest,l.getBoundingClientRect().width);});
  if(!target||!widest)return; /* home page hidden */
  lede.style.fontSize=(parseFloat(getComputedStyle(lede).fontSize)*target/widest)+"px";
}
fitLede();
window.addEventListener("resize",fitLede);
window.addEventListener("load",fitLede);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitLede);
const orig={};document.querySelectorAll("[data-i]").forEach(e=>orig[e.dataset.i]=e.innerHTML);
let ar=false;
const metaDesc=document.getElementById("metaDesc"),metaDescEn=metaDesc?metaDesc.content:"";
const metaDescAr="يمرر PINGLESS حركة لعبتك عبر خوادم إقليمية منخفضة زمن الاستجابة ليخفض البينغ داخل اللعبة. بينغ حقيقي مقاس من هاتفك، وحظر للخوادم البعيدة. مجاني بالنقاط، أو Unlimited ابتداءً من 1$.";
function applyLang(){document.documentElement.lang=ar?"ar":"en";document.documentElement.dir=ar?"rtl":"ltr";if(metaDesc)metaDesc.content=ar?metaDescAr:metaDescEn;document.title=ar?"PINGLESS — بينغ أقل، خوادم أقرب":"PINGLESS — Lower ping, nearer servers";document.querySelectorAll(".langbtn").forEach(b=>b.setAttribute("aria-label",ar?"English":"العربية"));document.querySelectorAll("[data-i]").forEach(e=>{const k=e.dataset.i;if(ar&&AR[k])e.innerHTML=AR[k];else e.innerHTML=orig[k]});fitLede();}function toggleLang(){ar=!ar;try{localStorage.setItem("pingless.lang",ar?"ar":"en")}catch(e){}applyLang();}try{if(localStorage.getItem("pingless.lang")==="ar"){ar=true;applyLang();}}catch(e){}function toggleLangOld(){ar=!ar;document.documentElement.lang=ar?"ar":"en";document.documentElement.dir=ar?"rtl":"ltr";if(metaDesc)metaDesc.content=ar?metaDescAr:metaDescEn;document.querySelectorAll(".langbtn").forEach(b=>b.setAttribute("aria-label",ar?"English":"العربية"));document.querySelectorAll("[data-i]").forEach(e=>{const k=e.dataset.i;if(ar&&AR[k])e.innerHTML=AR[k];else e.innerHTML=orig[k]});fitLede();}
document.querySelectorAll(".langbtn").forEach(b=>b.addEventListener("click",toggleLang));
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("in")),{threshold:.15});
document.querySelectorAll(".reveal").forEach(e=>io.observe(e));
const c=document.getElementById("wave"),x=c.getContext("2d");let t=0;
function size(){var d=Math.min(devicePixelRatio||1,2);c.width=c.offsetWidth*d;c.height=c.offsetHeight*d}size();addEventListener("resize",size);
(function draw(){if(document.hidden||!c.offsetParent){requestAnimationFrame(draw);return}t+=.012;x.clearRect(0,0,c.width,c.height);
for(let l=0;l<3;l++){x.beginPath();x.strokeStyle=`rgba(34,255,30,${.5-l*.15})`;x.lineWidth=2*devicePixelRatio;
for(let px=0;px<=c.width;px+=6){const y=c.height*.55+Math.sin(px/c.width*9+t*2+l)*c.height*.16*Math.sin(px/c.width*Math.PI);px===0?x.moveTo(px,y):x.lineTo(px,y)}x.stroke()}
requestAnimationFrame(draw)})();

/* Page switching for the one-file preview: #home #how #download #pricing #terms #privacy #refunds,
   plus the home page's own #features / #faq anchors. */
(function(){
  var pages=["home","how","download","pricing","terms","privacy","refunds"];
  var titles={home:"PINGLESS \u2014 Lower ping. Better game.",how:"How to use PINGLESS \u2014 PINGLESS",download:"Download \u2014 PINGLESS",pricing:"Pricing \u2014 PINGLESS",terms:"Terms of Service \u2014 PINGLESS",privacy:"Privacy Policy \u2014 PINGLESS",refunds:"Refund Policy \u2014 PINGLESS"};
  function show(name){
    pages.forEach(function(p){document.getElementById("page-"+p).classList.toggle("active",p===name);});
    document.title=titles[name];
    var arPage=ar;
    document.documentElement.lang=arPage?"ar":"en";
    document.documentElement.dir=arPage?"rtl":"ltr";
    if(name==="home")window.dispatchEvent(new Event("resize"));
  }
  function markCurrent(key){
    document.querySelectorAll(".dbtn").forEach(function(a){
      var on=key!==""&&a.getAttribute("href")==="#"+key;
      a.classList.toggle("current",on);
      if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
    });
  }
  var firstRoute=true;
  function route(){
    var h=(location.hash||"").replace("#","");
    if(firstRoute&&(h==="features"||h==="faq")){
      firstRoute=false;
      history.replaceState(null,"",location.pathname+location.search);
      show("home");markCurrent("");
      window.scrollTo({top:0,left:0,behavior:"instant"});
      return;
    }
    firstRoute=false;
    if(h==="features"||h==="faq"){
      show("home");
      markCurrent(h==="features"?"features":"");
      var el=document.getElementById(h);
      if(el)el.scrollIntoView();
      return;
    }
    var name=pages.indexOf(h)>=0?h:"home";
    show(name);
    markCurrent(name==="home"?"":name);
    window.scrollTo({top:0,left:0,behavior:"instant"});
  }
  window.addEventListener("hashchange",route);
  route();
})();
