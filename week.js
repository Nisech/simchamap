/* This week's simchas. This is the only file that changes from day to day.
   Each line: ['day(s)','type','address','venue','name','family details','time','note in English','note in Yiddish']
   days: fri (Friday night) shab (Shabbos day) mot (Motzei Shabbos) sun mon tue wed thu fr2 (the Friday after, daytime)
   types: zachor kiddush aufruf sheva bris bar tenoim pidyon wedding event (dinners, receptions, mesibos) shiur (shown last, as Miscellaneous: shiurim, Tehillim and anything else)
   Within one week, only add lines at the end: people's own lists remember the line numbers. */
var WEEK={
id:'2027-01-01', /* the Friday this list starts on */
done:'2027-01-01 11:31', /* London date and time when simchas or notices were last put in or changed, 24-hour clock; the page shows it */
upto:'2027-01-01', /* the date of the newest sheet that is in here */
parsha:"פר' שמות - וארא תשפ\"ז", /* Shabbos's parsha - the next one; the page shows the first until Motzei Shabbos and the second from Sunday */
views:{n:698,at:'2026-12-27'}, /* how many times the claude.ai page was opened */
/* addresses that are new to the map: 'address':[latitude,longitude] */
loc:{
'Adath Yisroel Cemetery, Carterhatch Lane, Enfield':[51.663569,-0.067578], /* EN1 4BG */
'99 Clapton Common':[51.572224,-0.069276], /* E5 9AB */
'42 Craven Walk':[51.573929,-0.063576], /* N16 6BU */
'98 High Road':[51.57854,-0.072761], /* N15 6JR, Deli98 */
'26 Amhurst Parade':[51.573995,-0.073588], /* N16 5AA */
'27 Alderney Road, E1':[51.523167,-0.045273], /* E1 4EG */
'Velho Cemetery, Mile End Road, E1':[51.5229,-0.044], /* behind 253 Mile End Road */
'115 Stamford Hill':[51.57239,-0.073029], /* next to 117 */
'95 Stamford Hill':[51.570881,-0.07311], /* next to 93 */
'135 Clapton Common':[51.572541,-0.070277], /* a few doors from 127 */
},
events:[
['fri','zachor','89 Stamford Hill','וויזניץ',"ר' אלי שטערן הי\"ו","בן ר' ברוך שטערן (כהנא) · חתן ר' דוד משה באנאך (גאלדפינגער) אנטווערפען"],
['fri','zachor','71 Durlston Road','בבית חותנו',"ר' בנימין זאב טאגער הי\"ו","בן ר' שמעון נתן נטע טאגער (ליפשיץ) · חתן ר' מרדכי מענדל שטערן (הערמאן)"],
['fri','zachor','14 Wilderton Road','בבית אביו',"ר' חיים לאנדא הי\"ו",'בן הרב מיכאל לאנדא (שלעזינגער) · חתן הרב יצחק מאיר פירסטאן (ברויער) ג"ג'],
['fri','zachor','56 Dunsmure Road','בבית חמותו',"ר' יואל צבי קטינא הי\"ו","בן ר' מאיר לייב קטינא (עקשטיין) אנטווערפען · חתן הרב יוחנן בר\"י האכהייזער (מענצער) ז\"ל"],
['fri','zachor','121 Clapton Common','וויזשניץ לונדון',"ר' יודא הורוויץ הי\"ו","בן הרב יעקב הורוויץ (האס) מאנסי, מ'מעליץ · חתן הרב שרגא שמואל שווארץ (געשטעטנער)"],
['fri','zachor','121 Clapton Common','וויזשניץ לונדון',"ר' מאיר מאנדערער הי\"ו","בן הרב דוד ארי' מאנדערער (סופר) קאסוב בית שמש · חתן ר' חיים משה ב\"ר אשר הלוי בארד (לאווען)"],
['fri','zachor','1 Moresby Road','בבית חותנו',"ר' יוסף מארמארשטיין הי\"ו","בן הרב אלכסנדר אהרן מארמארשטיין (ווייס) בני ברק · חתן ר' חיים יעקב הכהן ענדצווייג (שרייבער)"],
['fri','zachor','58 Portland Avenue','בביתו',"ר' יוסף יצחק ישראל ברעטער הי\"ו",'בן הרב משה יודא ברעטער (בריעף) ירושת"ו · חתן הרב בעריש ענגלענדער (פישער) ז"ל'],
['fri','zachor','135 Clapton Common','ישמח משה',"ר' מאיר גראסבערגער הי\"ו","בן ר' נחמי' גראסבערגער (ליטקה) מאנטשעסטער · חתן ר' אהרן דוד גרינפעלד (פריעדמאן)"],
['fri','zachor','38 Knightland Road','בבית אביו',"ר' משה ניישלאס הי\"ו",'בן הרב יצחק יחיאל מיכל ניישלאס (בענעדיקט) · חתן הרב אברהם ישכר חיים עסטרייכער (פדווא)'],
['fri','zachor','2 Lampard Grove','גור',"ר' פינחס מנחם גליק הי\"ו","בן ר' אהרן גליק (בערגמאן) · חתן ר' יונה טונק (יונג)"],
['fri','zachor',"14 St Kilda's Road",'בבית אביו',"ר' שלו' בארד הי\"ו","בן ר' ברוך הלוי בארד (פארקאש) · חתן ר' משולם זלמן ראזענבערג (זינגער)"],
['fri','zachor',"14 St Andrew's Mews",'בבית חותנו',"ר' שלמה טויבער הי\"ו","בן הרב חיים נחום הלוי טויבער (שטראה) · חתן ר' דוד אליעזר הלוי אבעלעס (שטערן)"],
['fri','zachor','30 Durley Road','בבית חותנו',"ר' שמעון קארנבלי הי\"ו","בן ר' יעקב קארנבלי (לאנגבערג) · חתן הרב שלו' יוסף אייזנער (לאווען)"],
['shab','kiddush','26 Amhurst Parade','גור אברכים',"ר' אהרן לב הי\"ו",'בן הרב יצחק מאיר לב (לעווינטאל) בני ברק · חתן הרב יעקב עקיבא ברוננער (ליבערמאן)'],
['shab','kiddush','22 Braydon Road','טיב לבב',"ר' ברוך מיכל גראס הי\"ו","בן ר' ישראל זונדל גראס (וויעדער) · חתן ר' אברהם שמואל שטערן (וואזנער)"],
['shab','kiddush','67 Heathland Road','ויואל משה',"ר' יואל קאפף הי\"ו","בן ר' מנחם יצחק קאפף (ראזנער) · חתן הרב אהרן יוסף בלוי (שטערן)"],
['shab','kiddush','Spring Hill','צמח צדיק','הרב יעקב אלכסנדר ווערטהיים שליט"א','בן הרב יצחק משה הכהן ווערטהיים (בינדיגער) · חתן הרב אברהם נחמן קלעפנער (לענצקי)','','Corner of Clapton Common. Printed as "Spring Hill cor.Clapton"','עק קלעפטאן. געדרוקט "Spring Hill cor.Clapton"'],
['shab','kiddush','33 Paget Road','ריזשין - באיאן',"ר' יצחק פריעדמאן הי\"ו","בן הרב דוב בער פריעדמאן (שטרענגער) טשארטקוב אנטווערפען · חתן ר' מרדכי דוד ראנד (פעלדמאן)"],
['shab','kiddush','51 Amhurst Park','רחמיסטריווקא','הרב לוי יצחק גרינצווייג שליט"א',"דומ\"ץ רחמיסטריווקא · בן הרב אהרן גרינצווייג (טווערסקי) ז\"ל ירושת\"ו · חתן ר' שלו' דוב בערגער (קאהן)"],
['shab','kiddush','Belz Terrace','בעלזא',"ר' מרדכי יודא אייזנבאך הי\"ו","בן ר' אהרן אייזנבאך (לוריא) ירושת\"ו · חתן ר' אליעזר ליפא לערנער (האניג)"],
['shab','kiddush','67 Ravensdale Road','עבודת ישראל',"ר' משה קליין הי\"ו","בן ר' אשר אנשיל קליין (גריסג-אטט) · חתן ר' אשר בר\"מ הכהן ברעכער (אדלער)"],
['shab','kiddush','2 Amhurst Park','גור צעירים (בת"ת יסוה"ת)',"ר' משה יודא לייב אורזעל הי\"ו","בן ר' שלו' הלוי אורזעל (ליבערמאן) · חתן ר' רפאל גראסקאפף (קליין)"],
['shab','kiddush','Braydon Road','באבוב-45','הרב נפתלי הירץ ראטהפעלד שליט"א',"בן הרב מאיר דוב ראטהפעלד (טשערסקי) · חתן ר' שלמה האניג (שטערן) ז\"ל"],
['shab','kiddush','48 Firsby Road','בעלזא','הרב שאול אלישע מאליק שליט"א',"בן ר' חיים מאליק (בוים) · חתן ר' אהרן ב\"ר מאיר גאלאנדויער (יאמפל) בני ברק"],
['shab','kiddush','95 Stamford Hill','צא"י',"ר' שלו' מרדכי האמבורגער הי\"ו","בן ר' אליעזר דוד האמבורגער (קרויס) טאראנטא · חתן ר' אפרים הלל שיפפער (שטראה)"],
['shab','kiddush','26 Clapton Common','סאטמאר',"ר' שלמה יודא לעפקאוויטש הי\"ו","בן ר' יואל הלוי לעפקאוויטש (בערקאוויטש) אנטווערפען · חתן ר' חיים סאמעט (עבדלחק)"],
['shab','kiddush','148 Upper Clapton Road','תהלות יואל',"ר' שמואל גרינהוט הי\"ו",'בן הרב משה גרינהוט (הערצקא) · חתן הרב יואל בראי"מ פריעדמאן (פריעדמאן)'],
['shab','bar','115 Stamford Hill','ליובאוויטש',"ר' מרדכי וואגעל (סיגעלמאן) הי\"ו","בנו הב' יעקב קאפיל ני\"ו · ישיב\"ק ליובאוויטש",'','Kiddush','קידוש'],
['fri shab','sheva','83 Bethune Road','בעלזא שמחה זאל',"הרב דוד שפיטצער ~ ר' דוד אליעזר בארד","החתן: שניאור חיים הכהן ני\"ו\nצד החתן: הרב דוד שפיטצער (רפאפורט) מאנטשעסטער\nצד הכלה: ר' דוד אליעזר בארד (מענצער)"],
['fri shab','sheva','127 Clapton Common','Aden Hall',"ר' אברהם יצחק וואלטער ~ ר' אברהם יושע וויינבערגער","החתן: יואל יוסף ני\"ו\nצד החתן: ר' אברהם יצחק וואלטער (אייזנבאך) מאנטשעסטער\nצד הכלה: ר' אברהם יושע וויינבערגער (אבעלעס)"],
['fri shab','sheva','Marcus Samuel Hall','שערי ציון',"ר' יוסף צבי זילבערמאן ~ ר' יושע העשיל פריעדמאן","החתן: אהרן אלימלך הלוי ני\"ו\nצד החתן: ר' יוסף צבי זילבערמאן (לעבל) מאנטריאל\nצד הכלה: ר' יושע העשיל פריעדמאן (גוטמאן)"],
['fri shab','sheva','Hurstdene Gardens','The Terrace',"הרב יחיאל יושע ראבינאוויטש ~ ר' מיכאל דוב יוסט","החתן: שמואל אלי' ני\"ו\nצד החתן: הרב יחיאל יושע ראבינאוויטש (מרגליות) ירושת\"ו\nצד הכלה: ר' מיכאל דוב יוסט (שטערן)"],
['fri shab','sheva','98 High Road','Deli98',"ר' ישראל דוד געמינדער ~ ר' ישראל ב\"ר מרדכי יודא גאלדענבערג","החתן: מרדכי יודא ני\"ו\nצד החתן: ר' ישראל דוד געמינדער (בוים)\nצד הכלה: ר' ישראל ב\"ר מרדכי יודא גאלדענבערג"],
['fri shab','sheva','26 Lampard Grove','Pardes Banqueting',"ר' יצחק דוב אללעך ~ ר' אברהם בער קליין","החתן: שמעי' ני\"ו\nצד החתן: ר' יצחק דוב אללעך (רייכמאן)\nצד הכלה: ר' אברהם בער קליין (ווייס)"],
['fri shab','sheva','98 Lordship Park','Pavilion',"ר' משה יצחק פראנצויז ~ ר' אלכסנדר קליין","החתן: יעקב הכהן ני\"ו\nצד החתן: ר' משה יצחק פראנצויז (מענדלאוויטש) ציריך\nצד הכלה: ר' אלכסנדר קליין (לערנער)"],
['fri shab','sheva','45 Moundfield Road','ביאלא שמחה זאל',"ר' בערל ג-אטטעסמאן ~ ר' הערשל שרייבער","החתן: עמרם יוסף ני\"ו\nצד החתן: ר' בערל ג-אטטעסמאן (גראסבערגער)\nצד הכלה: ר' הערשל שרייבער (בערגער)"],
['mot','bar','45 Moundfield Road','ביאלא שמחה זאל','הרב יושע לעפקאווויטש (קליין) שליט"א',"בנו הב' צבי ני\"ו · ישיבה לפעוטים סאטמאר",'10:30'],
['mot','shiur','67 Heathland Road',"ויואל משה ד'סאטמאר",'שיעור כללי ביור"ד ח"ב - שובבי"ם ת"ת',"ע\"י הדומ\"ץ הרה\"ג ר' מאיר מארקאוויטש שליט\"א",'7:45 pm','Shiur in Yoreh Deah part 2, starting this Motzei Shabbos at 7:45. Always two and a half hours after Rabbeinu Tam.','מתחילין במוצש"ק זו בשעה 7:45. 2 און א האלב שעה נאך זמן מוצש"ק ר"ת.'],
['mot','shiur','54 Clapton Common','ביהמ"ד היכל הכולל, למעלה בעז"נ','שיעור כללי ביור"ד ח"ב - שובבי"ם ת"ת',"ע\"י הרה\"ג ר' שמעי' לעוו שליט\"א, דומ\"ץ וראה\"כ קהל יטב לב ד'סאטמאר",'8:45 pm','Shiur in Yoreh Deah part 2, upstairs in the ezras noshim, every Motzei Shabbos from Shemois until Mishpotim. Starts this week.',"בכל מוצש\"ק, ממוצש\"ק פ' שמות עד פ' משפטים. מתחילין בשבוע זה."],
['sun','bris','69 Lordship Road','תורה עץ חיים',"ר' יעקב יואל זינגער (פריעדמאן) הי\"ו",'','9:30'],
['sun','pidyon','2 Amhurst Park','The Heritage',"ר' עקיבא משה גאלדשטיין (רז\"ב) הי\"ו",'','1:30'],
['sun','event','26 Clapton Common','סאטמאר, עזרת נשים',"מסיבת 'יום בחצריך'","מגבית השנתית לטובת ישיבה תורה ויראה דרב\"י ד'סאטמאר",'8:30',"Yearly appeal evening for Yeshivas Torah V'Yirah of Satmar, in the ezras noshim, from 8:30",'מגבית השנתית, משעה 8:30'],
['tue','event','61 Heathland Road','בבית ראש הכולל הרה"ג רבי אשר אנשיל האלפרין','מסיבה לטובת רשת הכוללים דקהילת וויזניץ','','','Mesiba for the Vizhnitz kollelim, at the home of the Rosh Kollel, Harav Asher Anshel Halperin. The sheet gives no time.','די צייט שטייט נישט אויפן בלאט.'],
['wed','tenoim','2 Amhurst Park','The Heritage',"ר' נתן משה ב\"ר זלמן חיים ליווי (מאנטשעסטער) ~ ר' מנחם דע יונג","החתן דוד ארי' ני\"ו · שפילמאן ~ סילבערמאן",'7:30','From 7:30 until 10:30','מ-7:30 עד 10:30'],
['wed','event','Yesodey Hatorah, Egerton Road','Yesodey Hatorah Halls','מעמד האדיר "ליל השידוכים" - א נאכט פאר שידוכים',"נואם הכבוד: רבי אהרן שיף, גאב\"ד אנטווערפען · משא הערב: הרה\"ג המגיד מישרים אלעזר ניסן רובין · דבר ה\"קשר\": ר' חיים לאנדא · דבר המעמד: ר' יוסף יוזפא ווייסמאן",'','Evening about shidduchim, for all parents and shadchonim in London. Wednesday night (Nittel). The sheet gives no time.','מיטוואך נאכט, ליל ניטל. פאר אלע עלטערן און שדכנים אין לאנדאן. די צייט שטייט נישט אויפן בלאט.'],
['thu','event','117 Stamford Hill','Continental','דינער השנתי - בנות ירושלים',"לטובת מוסדנו הק' בנות ירושלים בלאנדאן",'8:00','Yearly dinner of Bnos Yerushalayim, Thursday evening','ליל שישי, בשעה 8:00 בערב'],
['sun','shiur','Cranwich Road','אין הויף פון בנות ירושלים','ווינטער האלידעיס פאון-פעיר (Funfair)','אויסשליסליך נאר פאר מיידלעך','12:00','Winter holidays funfair in the yard of Bnos Yerushalayim, 12:00 until 4:00. Girls only. Entrance from Cranwich Road.','פון 12:00 ביז 4:00. אריינגאנג פון Cranwich Rd.'],
['thu','shiur','Velho Cemetery, Mile End Road, E1','ביה"ח הישן דקהל הספרדים',"אמירת תהלים ברוב עם - הילולא הגה\"ק ר' דוד ניטו זצ\"ל","ביים ציון הגה\"ק ר' דוד ניטו בהג\"מ פינחס זצ\"ל, אב\"ד דק\"ק הספרדים 'שערי שמים' בלאנדאן",'2:00','Tehillim at the old Sephardi cemetery (Velho), on the Queen Mary University campus, 2:00. The cemetery is open from 12:00 until 3:00 exactly. Transport details to follow.','ערב ראש חודש מוקדם. הביה"ח פתוח משעה 12:00 עד 3:00 בדיוק. פרטים פאר טראנספארטאציע וועלן נאך פאלגן.'],
['thu','shiur','27 Alderney Road, E1','ביה"ח, ציון הגה"ק רבי דוד טעבלי שיף זצ"ל','מתפלל זיין ביים ציון הגה"ק רבי דוד טעבלי שיף זצ"ל','','','On Thursday you can also daven here, close to the Velho cemetery. Postcode E1 4EG. The sheet gives no separate time.',"יום ה' ער\"ח קען מען אויך מתפלל זיין דא. פאסטקאוד E1 4EG."],
/* add new lines above this one */
],
showads:true, /* the switch for the adverts below: false = they are not shown on the page. Only Shmili decides this; never change it */
/* adverts and notices from the daily sheet, shown under the simchas on that date only:
   ['date','name in English ~ name in Yiddish (or one name)','English','Yiddish exactly as printed','phone / second phone'] */
ads:[
/* add new adverts above this one */
]};
