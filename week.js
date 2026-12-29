/* This week's simchas. This is the only file that changes from day to day.
   Each line: ['day(s)','type','address','venue','name','family details','time','note in English','note in Yiddish']
   days: fri (Friday night) shab (Shabbos day) mot (Motzei Shabbos) sun mon tue wed thu fr2 (the Friday after, daytime)
   types: zachor kiddush aufruf sheva bris bar tenoim pidyon wedding event (dinners, receptions, mesibos) shiur (shown last, as Miscellaneous: shiurim, Tehillim and anything else)
   Within one week, only add lines at the end: people's own lists remember the line numbers. */
var WEEK={
id:'2026-12-25', /* the Friday this list starts on */
done:'2026-12-29 20:57', /* London date and time when simchas or notices were last put in or changed, 24-hour clock; the page shows it */
upto:'2026-12-30', /* the date of the newest sheet that is in here */
parsha:"פר' ויחי - שמות תשפ\"ז", /* Shabbos's parsha - the next one; the page shows the first until Motzei Shabbos and the second from Sunday */
views:{n:698,at:'2026-12-27'}, /* how many times the claude.ai page was opened */
/* addresses that are new to the map: 'address':[latitude,longitude] */
loc:{
'Adath Yisroel Cemetery, Carterhatch Lane, Enfield':[51.663569,-0.067578], /* EN1 4BG */
'99 Clapton Common':[51.572224,-0.069276], /* E5 9AB */
'42 Craven Walk':[51.573929,-0.063576], /* N16 6BU */
},
events:[
['fri','zachor','82 Fairholt Road','בבית זקינו הגאון ראש ישיבה הרמה שליט"א',"ר' אברהם ארי' אייז הי\"ו","בן הרב יעקב אייז (בעק) ציריך · חתן הרב יצחק שלעזינגער (בלוי)"],
['fri','zachor','Belz Terrace','בעלזא',"ר' בן ציון מרדכי פארגעס הי\"ו","בן ר' חיים אביגדור פארגעס (ראזענפעלד) מאנטריאל · חתן ר' יושע האנשטעטער (לעווין)"],
['fri','zachor','89 Stamford Hill','וויזניץ',"ר' בערל פאללאק הי\"ו","בן ר' יודא מאיר פאללאק (לערנער) אלעד · חתן הרב נפתלי הערץ שטערן (פדהורצור)"],
['fri','zachor','44 Firsby Road','בבית חותנו',"ר' חיים שלמה גינזבערג הי\"ו","בן הרב מרדכי גינזבערג (יונגרייז) בארא פארק · חתן ר' מרדכי פעלדמאן (הלברשטאם)"],
['fri','zachor',"49 St Kilda's Road",'בעלזא',"ר' יודא לייבוש רובינפעלד הי\"ו","בן הרב אהרן הלוי רובינפעלד (קארניאל) ירושת\"ו · חתן הרב אהרן העניג (אבעלעס)"],
['fri','zachor','52 East Bank','בבית אביו',"ר' יוסף דוב מאנן הי\"ו","בן ר' פינחס עזריאל הלוי מאנן (פריעדמאן) · חתן הרב מרדכי לייב פרענקל מב\"ח (ליפשיץ)"],
['fri','zachor','21 Northfield Road','טשערנאביל',"ר' יחזקאל טעשער הי\"ו","בן ר' שלמה טעשער (פדווא) · חתן הרב ישראל ציג (בראנדער)"],
['fri','zachor','14 Barry Avenue','בבית חותנו',"ר' לייבל גליק הי\"ו","בן ר' הערשל בר\"י גליק (האפפמאן) · חתן הרב עקיבא האניג (רובינפעלד)"],
['fri','zachor','22 Oldhill Street','בבית חותנו',"ר' נפתלי עמרם אופמאן הי\"ו","בן הרב זאב וואלף אופמאן (יאקאבאוויטש) · חתן ר' יצחק גרשון מנחם מענדל טאגער (שטערן)"],
['fri','zachor','5 Glaserton Road','בבית חותנו',"ר' עקיבא ברוננער הי\"ו","בן הרב שלמה יודא ברוננער (וויינשטאק) מאנטשעסטער · חתן ר' בנימין אוריאל חיים שטערן (לובעלסקי)"],
['fri','zachor','12 Glaserton Road','בבית חותנו',"ר' צבי זאב ראטטענבערג הי\"ו","בן ר' אלחנן טובי' ראטטענבערג (פעסיל) ירושת\"ו · חתן ר' ארי' לייב פיעקארסקי (פערעלמאן)"],
['fri','zachor','52 Richmond Road','בבית חותנו',"ר' שלו' סימון הי\"ו","בן הרב שלמה סימון (בראנדער) · חתן הרב בן ציון מרדכי פרייא (קליין)"],
['fri','zachor','Braydon Road','באבוב-45',"ר' שלמה גענגער הי\"ו","בן הרב ברוך לייב גענגער (וואגשאהל) ירושת\"ו · חתן ר' יואל הערצאג (גאלדבערגער)"],
['fri','zachor','67 Heathland Road','ויואל משה',"ר' שלמה קרעמער הי\"ו","בן הרב ניסן קרעמער (גאדינגער) ז\"ל וויליאמסבורג · חתן ר' חיים יוסף דוד ארגעל (געלבאך)"],
['fri','zachor','109 Clapton Common','אלכסנדר',"ר' שלמה זלמן גוטמאן הי\"ו","בן ר' אהרן משה גוטמאן (שפונד) ציריך · חתן ר' מרדכי איוואניער (מוסבאכער)"],
['shab','kiddush','148 Upper Clapton Road','תהלות יואל',"ר' חיים עוזר סאנדער הי\"ו","בן הרב שמואל יצחק הכהן סאנדער (פריעד) בני ברק · חתן ר' אהרן אבערלאנדער (לויפער)"],
['shab','kiddush','148 Upper Clapton Road','תהלות יואל',"ר' לוי יצחק טויב הי\"ו","בן ר' יואל שלמה טויב (יאזעפאוויטש) מאנטשעסטער · חתן ר' שמואל יוסף טאמבור (דושינסקי)"],
['shab','kiddush','126 Stamford Hill','וויזניץ',"ר' יוסף שמואל ראזענבערג הי\"ו","בן ר' אשר ראזענבערג (קרויס) · חתן ר' יעקב לייב וויזניצער (ווייס)"],
['shab','kiddush','26 Lampard Grove','פשעווארסק',"הרב יחזקאל אשר לייזער שליט\"א","בן הרב נפתלי אלימלך לייזער (שנעעבאלג) אב\"ד פשעווארסק · חתן הרב ישראל חיים דאווידאוויטש (שאטלאנד) ירושת\"ו",'','Ladies: 38 Portland Avenue'],
['shab','kiddush','38 Portland Avenue','קידוש לנשים',"הרב יחזקאל אשר לייזער שליט\"א","בן הרב נפתלי אלימלך לייזער (שנעעבאלג) אב\"ד פשעווארסק · חתן הרב ישראל חיים דאווידאוויטש (שאטלאנד) ירושת\"ו",'','Ladies only. Men: 26 Lampard Grove. Printed as "38 Portland"'],
['shab','kiddush','22 Braydon Road','טיב לבב',"ר' יעקב שלו' פריינד הי\"ו","בן ר' חיים פריינד (עקשטיין) ירושת\"ו · חתן ר' שמחה אשר לעמיל גרין (בלומענטאל)"],
['shab','kiddush','48 Firsby Road','בעלזא',"ר' לוי יצחק מאשקאוויטש הי\"ו","בן ר' בן ציון מאשקאוויטש (שטרויס) קרית גת · חתן ר' יושע מרדכי הלוי מאנן (רומפלער)"],
['shab','kiddush','2 Lampard Grove','גור',"ר' מיכאל יצחק טענענבוים הי\"ו","בן ר' יוסף אליעזר טענענבוים (ווייץ) לעיקוואוד · חתן ר' ישראל נחום פערלבערגער (פשיטיק)"],
['shab','kiddush','121 Clapton Common','וויזשניץ לונדון',"ר' מרדכי בערגער הי\"ו","בן ר' אלטר ישראל ברש\"ד בערגער (בערגער) וויליאמסבורג · חתן הרב פינחס אלימלך דוד זינגער (שפירא)"],
['shab','kiddush','153 Stamford Hill','קאסוב',"הרב משה מרדכי אינדורסקי שליט\"א","ראש ישיבת תפארת התורה · בן הרב שמואל יעקב אינדורסקי (אייכלער) ציריך · חתן ר' דוד ישעי' גליק (רייזנער)"],
['shab','kiddush','87 Egerton Road','באבוב',"ר' שלמה קוואדראט הי\"ו","בן ר' חיים אברהם קוואדראט (גראסבערגער) בארא פארק · חתן ר' ישכר חיים בלוי (פרידריך)",'','Printed as "Egerton Rd."'],
['shab','kiddush','21 Northfield Road','טשערנאביל',"ר' שמואל אליעזר מענדלאוויטש הי\"ו","בן ר' יוסף מרדכי מנחם מענדלאוויטש (גראסס) אנטווערפען · חתן ר' משה ארי' כ\"ץ (ראטטענבערג)"],
['shab','kiddush','67 Ravensdale Road','עבודת ישראל',"ר' שמואל צבי הערצקא הי\"ו","בן ר' יוסף אברהם הערצקא (קופליק) · חתן הרב חיים מנחם זינגער (שיפף)"],
['shab','kiddush','47 East Bank','סקווירא',"ר' שמעון אשר זינגער הי\"ו","בן ר' ישכר דוב זינגער (סורקיס) · חתן ר' יוסף יצחק מאסטער (הירש)"],
['shab','aufruf','89 Darenth Road','חשב האפוד',"ר' אלימלך בינדיגער ~ ר' חיים משה זארגער / ר' גד סאמסאן","החתן: מנחם מענדל הכהן גראס ני\"ו\nבן המנוח ר' אהרן גראס ז\"ל\nצד החתן: ר' אלימלך בינדיגער (פדווא)\nצד הכלה: ר' חיים משה זארגער ירושת\"ו / ר' גד סאמסאן (פר\"מ)\nהחתונה: יום ג' אנטווערפען",'',"Check the place first: the sheet adds [כעת ב'ביאלאווע]"],
['shab','aufruf','26 Clapton Common','סאטמאר',"ר' בערל ג-אטטעסמאן ~ ר' הערשל שרייבער","החתן: עמרם יוסף ג-אטטעסמאן ני\"ו\nצד החתן: ר' בערל ג-אטטעסמאן (גראסבערגער)\nצד הכלה: ר' הערשל שרייבער (בערגער)\nהחתונה: יום ג' לאנדאן"],
['shab','aufruf','26 Lampard Grove','פשעווארסק',"ר' יצחק דוב אללעך ~ ר' אברהם בער קליין","החתן: שמעי' אללעך ני\"ו\nצד החתן: ר' יצחק דוב אללעך (רייכמאן)\nצד הכלה: ר' אברהם בער קליין (ווייס)\nהחתונה: יום ד' לאנדאן"],
['shab','aufruf','48 Firsby Road','בעלזא',"ר' ישראל דוד געמינדער ~ ר' ישראל גאלדענבערג","החתן: מרדכי יודא געמינדער ני\"ו\nצד החתן: ר' ישראל דוד געמינדער (בוים)\nצד הכלה: ר' ישראל ב\"ר מרדכי יודא גאלדענבערג\nהחתונה: יום א' לאנדאן"],
['shab','bris','44 Firsby Road','בבית חותנו',"ר' חיים שלמה גינזבערג הי\"ו","בן הרב מרדכי גינזבערג, בארא פארק · חתן ר' מרדכי פעלדמאן",'11:45'],
['fri shab','sheva','Yesodey Hatorah, Egerton Road','Y.H. Egerton Rd.',"הרב משה לייב ווארלי ~ הרב אשר ישעי' שפירא","החתן: שמעון ישראל ווארלי ני\"ו\nצד החתן: הרב משה לייב ווארלי (נויפעלד) מאנטשעסטער\nצד הכלה: הרב אשר ישעי' שפירא (גליק)"],
['fri shab','sheva','Yesodey Hatorah, Egerton Road','Y.H. Egerton Rd.',"ר' עמרם ברא\"פ ג-אטעספעלד ~ ר' ברוך ברב\"ב בארד","החתן: יושע העשיל ג-אטעספעלד ני\"ו\nצד החתן: ר' עמרם ברא\"פ ג-אטעספעלד (געלדציילער) אנטווערפען\nצד הכלה: ר' ברוך ברב\"ב בארד (ראזענבערג)",'','Change of venue (שינוי מקום)'],
['fri shab','sheva','90 Egerton Road','באבוב שמחה זאל',"הרב יואל צבי פאללאק ~ הרב יואל נתן לעוו","החתן: חיים פאללאק ני\"ו\nצד החתן: הרב יואל צבי פאללאק (גרין)\nצד הכלה: הרב יואל נתן לעוו (שווארטץ)"],
['fri shab','sheva','45 Moundfield Road','ביאלא שמחה זאל',"הרב ראובן יעקב פריעד ~ ר' בן ציון בירנבוים","החתן: צבי הירש פריעד ני\"ו\nצד החתן: הרב ראובן יעקב פריעד (יאזעפאוויטש) רב דקהל אפטא מאנ.\nצד הכלה: ר' בן ציון בירנבוים (ליבערמאן)"],
['fri shab','sheva','55 Ravensdale Road','טאטענהאם עדת',"ר' יצחק ראטבארט ~ ר' משה יצחק ווערטהיים","החתן: ישעי' ראטבארט ני\"ו\nצד החתן: ר' יצחק ראטבארט (ברייער)\nצד הכלה: ר' משה יצחק ווערטהיים (שטערן)"],
['mot','bar','Marcus Samuel Hall','שערי ציון',"ר' ישראל מארמארשטיין (לעוו) הי\"ו","בנו הב' שמואל ני\"ו · תורה ויראה סאטמאר",'10:30'],
['mot','bar','2 Amhurst Park','The Heritage',"הרב לייבוש גראס (כץ) שליט\"א","בנו הב' אברהם שלמה ני\"ו · ישיבה לפעוטים סאטמאר",'10:30'],
['mot','tenoim','127 Clapton Common','Aden Hall',"ר' יואל שווארטץ ~ הרב שלמה יוסף לאנדא","החתן מתתי' נתן ני\"ו · (שטערנגאלד) ~ (בעליס)",'9:00'],
['mot','tenoim','26 Lampard Grove','Pardes Banqueting',"הרב יעקב אברהם פויגל ~ ר' מנחם מענדל ג-אטעספעלד","החתן נפתלי הערץ ני\"ו · (טויסיג) ~ (פאללאק)",'9:00'],
['sun','pidyon','127 Clapton Common','Aden Hall',"ר' בנימין יוסף שפיטצער הי\"ו","בן הרב אהרן שפיטצער בית שמש · חתן ר' יוחנן בר\"נ האכהייזער",'1:30'],
['sun','bar','Marcus Samuel Hall','שערי ציון',"ר' יודא בר\"מ שטערן (שווארץ) הי\"ו","בנו הב' צבי הירש ני\"ו · ישיבה לפעוטים סאטמאר",'10:30'],
['sun','bar','2 Amhurst Park','The Heritage',"ר' משה מאירוביץ (רייז) הי\"ו","בנו הב' חיים שמעון ני\"ו · מחזיקי הדת בעלזא",'10:00'],
['sun','bar','83 Bethune Road','בעלזא שמחה זאל',"ר' מרדכי יואל כהנא (אייזנער) הי\"ו","בנו הב' יעקב הכהן ני\"ו · דרכי חיים",'10:15'],
['sun','bar','180 Bethune Road','ישמח לב',"ר' יחזקאל שרגא סג\"ל (ראזענבערג) הי\"ו","בנו הב' ישראל הלוי ני\"ו · חיים מאירים וויזניץ",'10:15'],
['sun','tenoim','93 Stamford Hill','The Venue',"הרב יואל אליקים געציל גראס ~ ר' חיים דן גרינבערגער","החתן משה גראס ני\"ו · סעקולא ~ שווימער",'8:30'],
['sun','wedding','Yesodey Hatorah, Egerton Road','Yesodey Hatorah N16 6UB',"ר' ישראל דוד געמינדער ~ ר' ישראל ב\"ר מרדכי יודא גאלדענבערג","החתן מרדכי יודא געמינדער ני\"ו · בוים ~ רידער",'6:00','Reception (kabolas ponim) 5:00, chuppah 6:00','קבלת פנים 5:00, חופה 6:00'],
['mon','bris',"49 St Kilda's Road",'בעלזא',"ר' בערל קאהן הי\"ו","בן ר' יעקב אלימלך קאהן ז\"ל אנטווערפען · חתן ר' יעקב שלמה גראס",'8:30','Shacharis 8:30, then the bris','שחרית 8:30, דערנאך די ברית'],
['mon','wedding','Yesodey Hatorah, Egerton Road','Yesodey Hatorah N16 6UB',"ר' דוד ב\"ר דניאל שפיטצער (מאנטשעסטער) ~ ר' דוד אליעזר בארד","החתן שניאור חיים הכהן ני\"ו · רפאפורט ~ מענצער",'6:30',"Reception (kabolas ponim) 5:45, chuppah 6:30","קבלת פנים 5:45, חופה 6:30"],
['mon','wedding','Belz Terrace','ישמח משה, בעלזא E5 9SN',"ר' משה יצחק פראנצויז (ציריך) ~ ר' אלכסנדר קליין","החתן יעקב הכהן ני\"ו · מענדלאוויטש ~ לערנער",'6:30',"Reception (kabolas ponim) 5:45, chuppah 6:30","קבלת פנים 5:45, חופה 6:30"],
['tue','tenoim','117 Stamford Hill','Continental',"ר' יודל י. צבי בערגער (אנטווערפען) ~ הרב שמשון בארד","החתן פינחס ני\"ו · פריעדמאן ~ כ\"ץ",'8:30'],
['tue','wedding','Yesodey Hatorah, Egerton Road','Yesodey Hatorah N16 6UB',"ר' בערל ג-אטטעסמאן ~ ר' הערשל שרייבער","החתן עמרם יוסף ני\"ו · גראסבערגער ~ בערגער",'6:30','Reception (kabolas ponim) 5:45, chuppah 6:30','קבלת פנים 5:45, חופה 6:30'],
['tue','wedding','Belz Terrace','ישמח משה, בעלזא E5 9SN',"ר' יוסף צבי זילבערמאן (מאנטריאל) ~ ר' יושע העשיל פריעדמאן","החתן אהרן אלימלך הלוי ני\"ו · לעבל ~ גוטמאן",'6:30','Reception (kabolas ponim) 5:45, chuppah 6:30, simchas chosson v\'kallah 10:00','קבלת פנים 5:45, חופה 6:30, שמחת חתן וכלה 10:00'],
['wed','bar','45 Moundfield Road','ביאלא שמחה זאל',"ר' חיים יונתן געווירץ (קלאפהאלץ) הי\"ו","בנו הב' נתן ני\"ו · דרכי חיים",'10:00'],
['wed','wedding','Belz Terrace','ישמח משה, בעלזא E5 9SN',"ר' אברהם יצחק וואלטער (מאנטשעסטער) ~ ר' אברהם יושע וויינבערגער","החתן יואל יוסף ני\"ו · אייזנבאך ~ אבעלעס",'6:30','Reception (kabolas ponim) 5:45, chuppah 6:30','קבלת פנים 5:45, חופה 6:30'],
['wed','wedding','Yesodey Hatorah, Egerton Road','Yesodey Hatorah N16 6UB',"הרב יחיאל יושע ראבינאוויטש (ירושת\"ו) ~ ר' מיכאל דוב יוסט","החתן שמואל אלי' ני\"ו · מרגליות ~ שטערן",'7:15','Reception (kabolas ponim) 6:30, chuppah 7:15','קבלת פנים 6:30, חופה 7:15'],
['wed','wedding','Meridian Grand','Advent Way N18 3BB',"ר' יצחק דוב אללעך ~ ר' אברהם בער קליין","החתן שמעי' ני\"ו · רייכמאן ~ ווייס",'6:30',"Reception (kabolas ponim) 5:45, chuppah 6:30. Off the North Circular. The hall's own listings give the postcode as N18 3AF.","קבלת פנים 5:45, חופה 6:30. נעבן די North Circular. ביי די זאל אליין שטייט די פאסטקאוד N18 3AF."],
['thu','bar','53 Oldhill Street','Malchus Suite',"ר' יעקב ציק (קליין) הי\"ו","בנו הב' אברהם יוסף ני\"ו",'10:00'],
['sun','bris','109 Clapton Common','אלכסנדר',"ר' שלמה יצחק שטערן הי\"ו","בן הרב יו\"ט ליפמאן שטערן בני ברק · חתן הרב מאיר דוב ראטהפעלד",'8:00','Shacharis 8:00, then the bris. Seudah straight after.','שחרית 8:00, דערנאך די ברית. די סעודה גלייך נאכדעם.'],
['sun','event','26 Clapton Common','סאטמאר, עזרת נשים',"מסיבת \"ירושלים של מעלה\"","לטובת כולל \"ויואל משה\" בירושלים עיה\"ק · נערכת ע\"י ר' אהרן לאנגבערג",'',"Mesiba for Kollel Vayoel Moshe in Yerushalayim, in the ezras noshim","מסיבה לטובת כולל ויואל משה, אין די עזרת נשים"],
['thu','event',"42 St Kilda's Road",'בית שלו\' שאץ',"סעודת הילולא של כ\"ק רבינו הגה\"ק מ'שאץ זי\"ע","דבר ההילולא: הרב משה מנחם ווייס, אב\"ד סאטמאר · נואם הכבוד: אדמו\"ר מ'ליזענסק, ארה\"ב",'8:30',"Hilula dinner (seudas hilula) of the Shotzer Rebbe, Thursday evening","דאנערשטאג ביינאכט, אור ליום כ\"ב טבת"],
['sun mon tue wed thu','shiur','86 Cazenove Road','סאטמאר',"שיעור בהלכות טבילת כלים","ע\"י הרה\"ג ר' פלטיאל שווארטץ, מו\"ץ בבית הוראה דקיט\"ל",'3:40',"Shiur on Tevilas Keilim, every day 3:40 to 4:30","יעדן טאג פון 3:40 ביז 4:30"],
['sun','shiur','26 Clapton Common','סאטמאר',"שיעור בהלכות הנוגעים בבני'","ע\"י הרה\"ג ר' מרדכי אייזנער, דומ\"ץ בהתאקה\"ח",'12:00',"Shiur on the halochos of construction","הלכות וועגן בויען (Construction)"],
['sun','shiur','57 Bethune Road','סאטמאר 57',"שיעור כללי ביו\"ד ח\"ב","ע\"י הרה\"ג ר' יואל שטיין",'9:00 pm'],
['sun','shiur','45 Heathland Road',"ביהמ\"ד פינטער'ס","מנין תהלים - שובו בנים שובבי\"ם","יעדן זונטאג אין שובבי\"ם",'2:30',"Tehillim minyan, this week 2:30 to 4:30","די וואך פון 2:30 ביז 4:30"],
['mon','bris','89 Stamford Hill','וויזניץ',"ר' בערל פאללאק הי\"ו","בן ר' יודא מאיר פאללאק אלעד · חתן הרב נפתלי הערץ שטערן",'10:00','Bris 10:00. Seudah straight after.','די ברית 10:00. די סעודה גלייך נאכדעם.'],
['mon','bris','87 Egerton Road','באבוב',"ר' שלו' סימון הי\"ו","בן הרב שלמה סימון · חתן הרב בן ציון מרדכי פרייא",'11:00',"Bris 11:00. Then the seudah at 15 Darenth Road, at his grandfather Harav Avrohom Klein.","די ברית 11:00. דערנאך די סעודה אין 15 Darenth Road, בבית זקינו הרב אברהם קליין."],
['mon','shiur','26 Clapton Common','סאטמאר',"שיעור בהל' הנוגעים לנוסע בדרך","ע\"י הגה\"צ ר' משה מנחם ווייס, אב\"ד ור\"מ דסאטמאר",'12:00',"Shiur on the halochos of travelling: tefillah, mikvaos, yichud, kashrus, hotels","תפלה - מקוואות - יחוד - כשרות - האטעל'ס"],
['mon','shiur','Adath Yisroel Cemetery, Carterhatch Lane, Enfield','ביה"ח ענפיעלד',"מנין לאמירת תהלים","עבור הגה\"צ רבי שמואל בנימין בן שרה לרפו\"ש",'2:30',"Tehillim minyan at the Enfield cemetery, on the yahrzeit, at the kever of his grandfather Hagaon Rav Avrohom Schreiber. Postcode EN1 4BG.","היום! י\"ח טבת ביום היא\"צ אצל ציון זקינו הג\"ר אברהם בהג\"ר שלמה זצ\"ל שרייבער נכד מרן הכת\"ס זי\"ע. פאסטקאוד EN1 4BG."],
['tue','bris','86 Cazenove Road','סאטמאר',"הרב יעקב ברוך ליכטענשטיין שליט\"א","בן ר' ישראל יודא ליכטענשטיין וויען · חתן הרב אלימלך קרויס",'9:50',"Bris 9:50. Then the seudah at 1:30 at 36 Cranwich Road, at his father-in-law.","די ברית 9:50. דערנאך די סעודה 1:30 אין 36 Cranwich Road, בבית חותנו."],
['wed','bris','99 Clapton Common','חרדים',"ר' לייבל גליק הי\"ו","בן ר' הערשל בר\"י גליק · חתן הרב עקיבא האניג",'9:15'],
['wed','bris','42 Craven Walk','סאטמאר',"ר' יחיאל מיכל באקאר הי\"ו","בן ר' חיים יוסף הלוי באקאר · חתן הרב יצחק ראזמאן, דומ\"ץ היכל המשפט",'8:45'],
['wed','bris','109 Clapton Common','אלכסנדר',"ר' צבי זאב ראטטענבערג הי\"ו","בן ר' אלחנן טובי' ראטטענבערג ירושת\"ו · חתן ר' ארי' לייב פיעקארסקי",'9:00'],
/* add new lines above this one */
],
showads:true, /* the switch for the adverts below: false = they are not shown on the page. Only Shmili decides this; never change it */
/* adverts and notices from the daily sheet, shown under the simchas on that date only:
   ['date','name in English ~ name in Yiddish (or one name)','English','Yiddish exactly as printed','phone / second phone'] */
ads:[
['2026-12-29',"Hakaras hatov: Dr Wetzler ~ הכרת הטוב! דאקטאר \"וועצלער\" שיחי'","He has helped thousands of patients with the best and most devoted service for so many years, and now needs our help! Simply write a letter in his praise about how he, as a doctor, treated his patients and devoted himself to them. [See the other notices for where to send it.]","הכרת הטוב! דאקטאר \"וועצלער\" שיחי' וואס האט געהאלפן טויזענטער פאציענטן מיט דער בעסטער און געטרייער סערוויס אזויפיל יארן, דארף יעצט אונזער הילף! מיט פשוט שרייבן א בריוו \"בשבחו\" וויאזוי ער אלס דאקטאר האט באהאנדלט און זיך אפגעגעבן מיט זיינע פאציענטן [זעהט די אנדערע מודעות וואו עס צו שיקן]",''],
['2026-12-29','Drinks4U','We deliver all kinds of water and sweet drinks.','מיר דעליווערן אלערליי וואסער און זיסע טרינקן','020-8050-5794 / 07471-560-018'],
['2026-12-29','Satmar Meat Shop ~ סאטמאר פלייש געשעפט','Every Tuesday, a special 20% discount on the Deli department.','יעדן דינסטאג ספעציעלע דיסקאונט 20% אויף די Deli אפטיילונג','8442-7455'],
['2026-12-29','Ayin hora, by pouring lead ~ שפרעכט אפ עין הרע','With Harav Menachem Mendel Grinfeld.','שפרעכט אפ עין הרע דאהי דורך גיסן בליי, ביי: הרב מנחם מענדל גרינפעלד','07779-800-258'],
['2026-12-29','Antwerp, flat to let short term ~ אנטווערפען','A beautiful new 2 bedroom flat, for short term, suitable for Pshevorsk guests. Call 0032-483-998-052.',"א הערליכע נייע 2 בעדרום דירה, פאר Short Term פאסיג פאר פשעווארסק'ע געסט, 0032-483-998-052",''],
['2026-12-29','Divrei Kodesh Shovavim ~ דברות קודש שובבי"ם','The set is available at Mesorah / Olam Hasefer.','צו באקומען: די סעט דברות קודש שובבי"ם ה"כ ביי: מסרה / עולם הספר',''],
['2026-12-29','Shovavim Torahs of the Satmar Rebbe ~ שובבי"ם תורות',"Botei medrash, kollelim, yeshivos and chadorim that want to hear the Shovavim Torahs of the Satmar Rebbe zy\"a should call by Wednesday 3:00 in the afternoon.","בתי מדרשים / כוללים / ישיבות / חדרים, וואס ווילן הערן די שובבי\"ם תורות פון רביה\"ק מ'סאטמאר זי\"ע, זאלן רופן: 07757-825-590 ביז מיטוואך 3:00 נאכמיטאג",'07757-825-590'],
['2026-12-29','Mordechai Rubinstein, heimishe musician ~ מרדכי רובינשטיין','A heimishe musician to enhance your sheva brochos / bar mitzvah, for £150.','א היימישע שפילער צו באשיינען אייערע שבע ברכות / בר מצוה | פאר £150 | מרדכי רובינשטיין','07561-684-092'],
['2026-12-30','Lee Avenue','Winter sale! 20% off everything in the shop (except hats) if you pay cash, 10% off by card. A big selection of everything... Open today from 11:00 until 8:00.','ווינטער סעיל! אלעס אין געשעפט (אויסער "הוטן") 20% אראפ [באצאהלט מיט מזומן], [מיט קארד 10% אראפ] ~ א גרויסע אויסוואהל פון אלעס... אפן היינט פון 11:00 ביז 8:00','020-8806-0070'],
['2026-12-30','Belfast Matzah Bakery','We are looking for a few more capable "workers". Call and leave a clear message.','מיר זיכן! נאך געציילטע טויגליכע "ארבייטער" רופט: 020-8806-8575 און לאזט א קלאהרע מעסעדזש','020-8806-8575'],
['2026-12-30','Weiners','Sale! 15% off the whole men\'s department. Go in and enter a draw to win the whole shopping. Open today, Wednesday, until 7:00.','סעיל! 15% הנחה אויף די גאנצע מענער אפטיילונג, גייט אריין און א גורל צו געווינען דער גאנצע שאָפינג. אפן היינט מיטוואך ביז 7:00',''],
['2026-12-30','Grill On The Hill','Open every day from 11:30 am until 11:30 pm.','Grill On The Hill איז אפן יעדן טאג פון 11:30am אינדערפרי ביז 11:30pm ביינאכט','020-3601-6636'],
['2026-12-30','Antwerp, wedding breakfast ~ אנטווערפען','Making a chasuna in Antwerp? For a tasty breakfast, call Simcha Kampf: +32-495-678-972.','מאכט איר חתונה אין אנטווערפען? פאר א געשמאקע פרישטאג, רופט: שמחה קאמפף ⁦+32-495-678-972⁩',''],
['2026-12-30','Shovavim, taanis ~ שובבי"ם','Those fasting tomorrow, Thursday [alos 6:55], should not forget to accept the fast today, Wednesday, at Mincha.','שובבי"ם: אלו המתענים מחר ביום ה\' [עלות 6:55] לא ישכחו לקבל תענית היום יום ד\' במנחה',''],
['2026-12-30','Beis Hamedrash Dushinsky ~ ביהמ"ד דושינסקיא','Shacharis and Selichos minyan for Shovavim Tat, every Thursday at 7:30.','בביהמ"ד דושינסקיא מנין שחרית וסליחות לשובבי"ם ת"ת כל יום ה\' בשעה 7:30',''],
['2026-12-30','Chesed, Volunteer Hospital Transport ~ "חסד"','We are looking for drivers, to be able to keep up with all the Chesed calls. If you can free yourself for certain hours during the day / week, do a "chesed" and call.','מיר זיכן דרייווער\'ס צו קענען נאכקומען די אלע חסד קאלס, אויב קענט איר זיך פריי מאכן געוויסע שעות במשך די טאג / וואך, מאכט א "חסד" און רופט: 8806-1000','8806-1000'],
['2026-12-30','Beis Sholom Shotz ~ בית שלום שאץ','Get ready!!! Thousands achieve yeshuos in Shotz. Here, locally, a step away. Friday 22 Teves. A kvittel, three candles and a kabalah, in Shotz.','הכונו!!! טויזענטער פועל\'ן ישועות אין שאץ. דא לאקאל. א שפאן אוועק. פרייטיג כ"ב טבת. א קוויטל, דריי לעכט, און קבלה - אין שאץ.',''],
/* add new adverts above this one */
]};
