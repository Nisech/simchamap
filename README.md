# SH Simchas

The files behind the map at https://shsimchas.netlify.app

- `week.js`: this week's list of simchas, and the notices of the day. This is the only file that changes from day to day.
- `page.html`: the page itself.
- `roads-2.js`: the street map (`roads-1.js` is the older, smaller one). The outer streets come through [Overture Maps](https://overturemaps.org). Map data © OpenStreetMap contributors, available under the [Open Database License](https://opendatacommons.org/licenses/odbl/).
- `HOWTO.md`: how the list is filled in.
- `check.js`: checks the list (`node check.js week.js`).
- `site/`: the small starting page on Netlify, which loads the files above. Changes here need a Netlify deploy (15 credits each), so leave it alone unless it is really needed.

Credit: Kol Mevasr. This is not a Kol Mevasr project.
