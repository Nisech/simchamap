# How week.js is filled in

`week.js` is the only file that changes from day to day. The comment at its top explains each field, and the existing lines show the style: follow them closely.

## Which paper is which
- The papers are posted at https://groups.google.com/g/mevasrhayoim05 (and come by email). The date is printed at the bottom of every page.
- Subject with SUN, MON, TUE, WED or THU, like "B071 SUN, Shemois 5787": the daily paper for that day.
- Subject with "Fri", like "Y24 G14 Fri Vayechi 5787": the Friday paper, with the Shabbos simchas and a short list for the coming week.
- Subject with "Fri" and "Beis Hamedresh Edition": the second Friday paper. The entries marked with a star (*) are new since the first one: add them, or correct what changed.
- "Printing Layout" is the same Friday paper, laid out for printing.
- A post can start with "Events reminder": it repeats simchas that were already printed. Use it only to check.

## The time of the update
- Whenever simchas or notices are put in or changed, set `done` to the London date and time of that moment, like `2026-12-27 17:58`. Don't touch it when only `views` changes.

## A daily sheet (היום יום), same week
- Add new lines at the END of `events` only, above "add new lines above this one". Never delete or reorder lines, because people's saved lists use the line numbers.
- If the simcha is already there (same day, address and family), improve that line in place: fuller names, time, place. For a cancelled one, set its day field to `''`.
- Set `upto` to the sheet's date.

## The Friday list (קול מבשר), new week
- Replace all the events with those of the new list, and set `id` and `upto` to that Friday's date. Include the calendar of the coming week printed at the back.
- Set `parsha` to that Shabbos's parsha, " - ", the next parsha and the year, exactly like `פר' שמות - וארא תשפ"ז` (the page shows the first until Motzei Shabbos and the second from Sunday). Write a double parsha without spaces round its hyphen.
- Keep what is in `loc`. Take out adverts dated before that Friday.

## Types
- sholom zochor = 'fri' zachor; kiddush = 'shab' kiddush; aufruf = 'shab' aufruf; sheva brochos on Friday and Shabbos = same day field as the older lines of that type; plus bris, bar, tenoim, pidyon, wedding.
- 'event' = any dinner, reception, mesiba, hilula seudah, l'chaim, melave malka or gathering.
- 'shiur' = shown as Miscellaneous, in its place by the clock and before the evening simchas: shiurim, Tehillim minyanim and anything else with an address.
- A simcha on the Friday morning after this list is 'fr2'.

## Names
- Copy Yiddish and Hebrew names exactly as printed.
- Weddings, tenoim and sheva brochos are "chassan's father ~ kallah's father". Family details start with `החתן ... ני"ו` when the sheet gives his name, then " · ", then the maiden names in brackets as "x ~ y".
- For zachor, kiddush, bris and pidyon the details are `בן ... · חתן ...`.
- Aufruf lines have their own layout with `\n`: copy the layout of an older aufruf line.

## Times and notes
- The daily paper (היום יום) is printed in the order of the day: bris in the morning, pidyon haben at midday, Tehillim and other things in the afternoon, then the evening: shiur, bar mitzvah, tenoim, chasuna. Use the place on the paper to tell morning from evening. A shiur printed after the midday or afternoon events, just before the evening simchas, is in the EVENING: its 9:00 is 9:00 pm.
- Write times like 6:30. The page works out am or pm by itself for a bris (morning) and for bar mitzvah, tenoim, weddings, sheva brochos and events (evening), and takes 1:00 to 6:59 as afternoon. For anything else that is different, write it out, like `9:00 pm` for an evening shiur or `11:00 am` for a morning event.
- In winter, a time printed with ערש"ק or שב"ק doesn't need am or pm on the sheet: Friday 6:00 pm is already Shabbos, and Shabbos 6:00 pm is already Motzei Shabbos. So a time like 6:00 or 7:00 there is morning: write `6:00 am` in the English note, with no remark that the sheet doesn't say. An early afternoon time, like Mincha on Friday at 1:00, stays afternoon. In summer, when 6:00 or 7:00 pm can still be Erev Shabbos or Shabbos, this doesn't settle it.
- People mostly come to tenoim and weddings after 10 pm; the printed times are for those who come early, and the chuppah is for the family. Copy the printed times all the same.
- Notes: English in field 8, Yiddish in field 9. Give both.
- For a wedding with more times write them exactly in this way, because the reminder buttons read them: `Reception (kabolas ponim) 5:00, chuppah 6:00, simchas chosson v'kallah 10:00` and `קבלת פנים 5:00, חופה 6:00, שמחת חתן וכלה 10:00`.

## Addresses
- In English, number and full road name, spelt as on the map ("St Kilda's Road", "Clapton Common").
- Yesodey Hatorah is 'Yesodey Hatorah, Egerton Road'; Belz hall (Yismach Moshe) is 'Belz Terrace'; Bobov hall '90 Egerton Road'; The Venue '93 Stamford Hill'; The Heritage '2 Amhurst Park'; Aden Hall '127 Clapton Common'; Pardes Banqueting '26 Lampard Grove'; Continental '117 Stamford Hill'; Malchus Suite '53 Oldhill Street'; 'Meridian Grand'; 'The Decorium'; 'Marcus Samuel Hall'.
- For an address not used before, find its postcode by a web search, get latitude and longitude from `https://api.postcodes.io/postcodes/<postcode without space>`, and add it to `loc` as `'address':[lat,lng],`. If it can't be found, leave it out of `loc`: the page then puts the pin halfway along that road and says so.
- The map covers all of London: every street in Stamford Hill and around it, Enfield, Golders Green, Hendon, Finchley and Edgware, and the main roads everywhere else. Every address in London must get a pin. For an address outside Stamford Hill, write the area too ("12 Example Road, Edgware") and ALWAYS put it in `loc`, because the same road name can be in more than one place. If no postcode can be found for it, or it is on a small street outside those areas, still put in the simcha, and tell Shmili.

## Adverts and notices (`ads`)
- `showads` is the switch. While it is `false` the page doesn't show them. Never change it; still fill in `ads` as below, so that they are ready if it is switched on, and don't report them as being on the page.
- Put in every advert and notice of the DAILY sheet that has no simcha in it: the box מעלדונגען and the chesed or volunteer notices (such as ועושה חסד). They are for the date printed on that sheet, and show on that day only.
- One line each, in the order of the sheet: `['date','name in English ~ name in Yiddish','English','Yiddish exactly as printed','phone / second phone']`. If the name is in English on the sheet, give only that name.
- The Yiddish is word for word as printed, with its prices, hours and conditions. The English is a plain translation that leaves out no condition (cash only, except hats, until 7:00). Never improve an offer or add anything.
- Phones exactly as printed, like `020-8806-0070` or `8442-7455` (the page adds the 020 itself). Check every digit twice against the picture. If a digit isn't clear, leave the number out.
- Don't repeat in `ads` a shiur or event that is already in `events`. Leave out Kol Mevasr's own phone, bank and contact lines, the zmanim, the hilula list, shidduchim and Ateres Zkeinim.
- Remove adverts whose date is past.
