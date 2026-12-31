/* Dorado Project. Only load an external player or stream after a listener clicks. */
(() => {
  'use strict';
  const catalogue = [
 [
  "/releases/2050.html",
  "2050",
  "spotify:track:00YqZmbpA0MDjhWZeERB3c"
 ],
 [
  "/albums/forever-on-fm/a-table-for-tomorrow.html",
  "A Table for Tomorrow",
  "spotify:track:2zFQWCTnNg442sJkwMyjTM"
 ],
 [
  "/albums/frequency-flashback/after-the-last-train.html",
  "After The Last Train",
  "spotify:track:2yh8WS6XZSdCrLuVcGU3Lk"
 ],
 [
  "/albums/frequency-flashback/alles-in-kleur.html",
  "Alles In Kleur",
  "spotify:track:13vX8YPNy6yHwVogGf7XJT"
 ],
 [
  "/albums/frequency-flashback/alles-wat-nog-komt.html",
  "Alles Wat Nog Komt",
  "spotify:track:0XlgWLJHKuqphQl7kOy2ta"
 ],
 [
  "/releases/back-to-who-we-are.html",
  "Back to Who We Are",
  "spotify:track:0B57BNAT5Zc77597ubUsr9"
 ],
 [
  "/albums/the-press-won/bad-bearing.html",
  "Bad Bearing",
  "spotify:track:6a3yUV53CheciLGtv0FQHU"
 ],
 [
  "/albums/the-press-won/bad-teeth-concerto.html",
  "Bad Teeth Concerto",
  "spotify:track:3IaEE9BHgijI126OjLdV2e"
 ],
 [
  "/albums/halloween-the-dark-forest/before-the-dawn.html",
  "Before the Dawn",
  "spotify:track:7xliHUfS5WDv9QAoSgww4O"
 ],
 [
  "/albums/the-city-wont-switch-off/before-the-first-train.html",
  "Before the First Train",
  "spotify:track:078J7PUDR36XxyACTKxxNq"
 ],
 [
  "/releases/bergschoenen-aan-hakken-naar-de-top.html",
  "Bergschoenen Aan (Hakken Naar De Top)",
  "spotify:track:2jZod1Uy88mIenkCKPQQ3N"
 ],
 [
  "/releases/best-driver.html",
  "Best Driver (Pete)",
  "spotify:track:6sng8YF0EC10RvmskluXAH"
 ],
 [
  "/albums/frequency-flashback/blue-light-boulevard.html",
  "Blue Light Boulevard",
  "spotify:track:2qd4NTrpzdXWMHbQvKiS7H"
 ],
 [
  "/albums/the-kitchen-clock-is-wrong/borrowed-days.html",
  "Borrowed Days",
  "spotify:track:4sb89lwv8HOlQdT3LAVl5E"
 ],
 [
  "/albums/the-city-wont-switch-off/borrowed-electricity.html",
  "Borrowed Electricity",
  "spotify:track:5Qq9hcAwMOEWP9GmrhgvPI"
 ],
 [
  "/albums/frequency-flashback/borrowed-leather.html",
  "Borrowed Leather",
  "spotify:track:5I5LF9svGdWTmp47CvY46w"
 ],
 [
  "/albums/current-leak/brickwork-kicks-back.html",
  "Brickwork Kicks Back",
  "spotify:track:3jJvAnNeNAZWFLWvBg4KRM"
 ],
 [
  "/releases/bring-the-roof-down.html",
  "Bring The Roof Down",
  "spotify:track:4aFT8oIDQlBLVIUSXsf1jN"
 ],
 [
  "/releases/brood-met-pasta-en-hagelslag.html",
  "Brood met pasta én hagelslag",
  "spotify:track:2k0VtQtXkw3K3J0lVV1qng"
 ],
 [
  "/releases/brood-met-pindakaas.html",
  "Brood met pindakaas",
  "spotify:track:5t0DhDVzLco7fVkwnxSg1s"
 ],
 [
  "/chamonix.html",
  "CHAMONIX 2712",
  "spotify:track:76GIGuqKAEbLPikUncWRsE"
 ],
 [
  "/albums/sun-on-the-dash/cheap-sunglasses-good-company.html",
  "Cheap Sunglasses, Good Company",
  "https://cdn2.songer.co/audio/fd83aa538410856e111832c924c62d010f13bb078e88ac3324cd4d44b81f4b34/song/K8IbwHCsNVppq60GuQga192E4tj1UCg83qPy1yab.mp3"
 ],
 [
  "/albums/the-kitchen-clock-is-wrong/cities-made-of-glass.html",
  "Cities Made of Glass",
  "spotify:track:6nCJO1o27DBaOUnMiAtG7X"
 ],
 [
  "/albums/the-press-won/cold-start-debt.html",
  "Cold Start Debt",
  "spotify:track:4Hk4mihj28Rc6zSMuuTCff"
 ],
 [
  "/albums/current-leak.html",
  "Current Leak",
  "spotify:album:5sVXg5Yn5IbXa3uZMnVzTv"
 ],
 [
  "/albums/frequency-flashback/dansvloerfilosofie.html",
  "Dansvloerfilosofie",
  "spotify:track:4iiAbRarqZe2IVMZIF46Vd"
 ],
 [
  "/albums/the-city-wont-switch-off/daylight-finds-us.html",
  "Daylight Finds Us",
  "spotify:track:4Mc3DS0tU8XOnyMgCMzh9I"
 ],
 [
  "/albums/current-leak/daylight-on-the-meter.html",
  "Daylight on the Meter",
  "spotify:track:0MzPiAiMWGHgCzyHLB9FRj"
 ],
 [
  "/releases/de-dagen-vliegen-voorbij.html",
  "De dagen vliegen voorbij",
  "spotify:track:3Qr8TcnCRNOniP8Bc1Ek2L"
 ],
 [
  "/releases/de-daken-dansen.html",
  "De Daken Dansen",
  "spotify:track:5a72XUYjVkUrxjeDQzeD8C"
 ],
 [
  "/releases/de-tent-gaat-los.html",
  "De tent gaat los!",
  "spotify:track:28tfslxvz1vTTSHMR0eDMT"
 ],
 [
  "/releases/de-top-is-nooit-het-eindpunt.html",
  "De top is nooit het eindpunt",
  "spotify:track:5ocVnbCZkumVALinHFYfCD"
 ],
 [
  "/releases/de-zaal-gaat-dicht-wij-nog-niet.html",
  "De zaal gaat dicht (wij nog niet)",
  "spotify:track:1B81wX3KBnCGVl0UyMaygv"
 ],
 [
  "/albums/forever-on-fm/der-fremde-schlussel.html",
  "Der fremde Schlüssel",
  "spotify:track:1pXkQSJ2IzhZOoAogcvnIJ"
 ],
 [
  "/releases/die-paddenstoel-weet-meer.html",
  "Die Paddenstoel Weet Meer",
  "spotify:track:17zpvvkcjxZjtixDVihz2z"
 ],
 [
  "/albums/the-press-won/dog-teeth.html",
  "Dog Teeth",
  "spotify:track:1DNTbIVgtafrHGHefNTvDY"
 ],
 [
  "/releases/dorado-christmas-night.html",
  "Dorado Christmas Night",
  "spotify:track:3n5q4adtCU4ECPPRJwq68d"
 ],
 [
  "/releases/dorado-danst-door-de-melkweg.html",
  "Dorado Danst Door De Melkweg",
  "spotify:track:0a9m01T0YeX8IQqgZaSRhB"
 ],
 [
  "/releases/dorado-verovert-het-heelal.html",
  "Dorado Verovert Het Heelal",
  "spotify:track:3zGgI9UbqueS991ZDYch8N"
 ],
 [
  "/releases/dorado-zet-de-zwaartekracht-uit.html",
  "Dorado Zet De Zwaartekracht Uit",
  "spotify:track:4yxwr4PZX9A1B6xwFyHV2j"
 ],
 [
  "/albums/forever-on-fm/dressed-for-the-wrong-goodbye.html",
  "Dressed for the Wrong Goodbye",
  "spotify:track:55lCrkSe37qHc9fKzi5NAL"
 ],
 [
  "/releases/droge-woarst.html",
  "Droege Woarst",
  "youtube:video:J5vYHzWxCGg"
 ],
 [
  "/albums/forever-on-fm/everybody-brings-a-little-light.html",
  "Everybody Brings a Little Light",
  "spotify:track:1R3kUIwLHPGaaxhoJzFapE"
 ],
 [
  "/albums/the-city-wont-switch-off/everybodys-awake-somewhere.html",
  "Everybody's Awake Somewhere",
  "spotify:track:00gFUDSUhmjKT7z5PjTXuL"
 ],
 [
  "/albums/the-kitchen-clock-is-wrong/everything-we-leave-alight.html",
  "Everything We Leave Alight",
  "spotify:track:3FysgkNNOVXJ0zc3mrFEOD"
 ],
 [
  "/releases/falco-coverband.html",
  "Falco Coverband",
  "spotify:track:5qa4XW7xv0dBsyn8QZWz3t"
 ],
 [
  "/albums/current-leak/floor-zero.html",
  "Floor Zero",
  "spotify:track:3Hp7mijvebTjbLsvCljnzX"
 ],
 [
  "/albums/halloween-the-dark-forest/footsteps-behind-you.html",
  "Footsteps Behind You",
  "spotify:track:7rWknRqsxavt7fZLXuPXC8"
 ],
 [
  "/albums/halloween-the-dark-forest/footsteps-behind-you-part-2.html",
  "Footsteps Behind You, Pt. 2",
  "spotify:track:0W85C8sACb201BYMskAJSh"
 ],
 [
  "/albums/forever-on-fm.html",
  "FOREVER ON FM",
  "spotify:album:0KL3ABhEigEdJpyM1mV60R"
 ],
 [
  "/albums/the-press-won/forklift-disco.html",
  "Forklift Disco",
  "spotify:track:0x9a2dHYks2zBHDqePocwt"
 ],
 [
  "/albums/frequency-flashback.html",
  "Frequency Flashback",
  "spotify:album:28cec3nND2vngqLYuKEE1c"
 ],
 [
  "/albums/frequency-flashback/geen-bereik.html",
  "Geen Bereik",
  "spotify:track:2UDG06znJqjA4lVSu61BMs"
 ],
 [
  "/releases/good-mood-groove.html",
  "Good Mood Groove",
  "spotify:track:44ojCw9inC6AKG66eUaaay"
 ],
 [
  "/releases/gravity-can-wait.html",
  "Gravity Can Wait",
  "youtube:video:D0eJCrV8uX0"
 ],
 [
  "/albums/frequency-flashback/halfway-to-anywhere.html",
  "Halfway To Anywhere",
  "spotify:track:6PThnZRecA2Mh6fVwUYSgv"
 ],
 [
  "/albums/halloween-night-of-terror.html",
  "Halloween: Night Of Terror",
  "spotify:album:2l7Q5PDIvRzlsRQleO4gzJ"
 ],
 [
  "/albums/halloween-the-dark-forest.html",
  "Halloween: The Dark Forest",
  "spotify:album:3TaGGfwfAQAQyKVF3Bd0om"
 ],
 [
  "/releases/herz-aus-neon.html",
  "Herz aus Neon",
  "spotify:track:5gSCZ2ePvpmJeFXc5kF32c"
 ],
 [
  "/releases/het-begon-als-een-grap.html",
  "Het begon als een grap",
  "spotify:track:36YcmMQPlOAH4MILDGQ8Hn"
 ],
 [
  "/albums/halloween-night-of-terror/hunted-in-the-black-woods.html",
  "Hunted in the Black Woods",
  "spotify:track:7CCgL7QmmblaQYcGiYk4nl"
 ],
 [
  "/releases/johan-hoen-mooi-spul-moet-t-doen.html",
  "Johan Hoen, mooi spul moet 't doen!",
  "spotify:track:6EnZbUlaUG2KphQRNsQaq4"
 ],
 [
  "/albums/frequency-flashback/klein-groot-geluk.html",
  "Klein Groot Geluk",
  "spotify:track:0h8QtxjtRxMdKmh8uNUHgr"
 ],
 [
  "/albums/frequency-flashback/laat-de-stad-maar-slapen.html",
  "Laat De Stad Maar Slapen",
  "spotify:track:74EiqwavhEsZwkeFo8jNhY"
 ],
 [
  "/releases/laat-maar-waaien.html",
  "Laat Maar Waaien",
  "spotify:track:3TrRLRwYLOb2Hga0S4s6Ab"
 ],
 [
  "/releases/laat-morgen-maar-komen.html",
  "Laat Morgen Maar Komen",
  "spotify:track:7HNTqwE0p5kwhNWrKi9C6j"
 ],
 [
  "/albums/sun-on-the-dash/last-table-in-the-sun.html",
  "Last Table in the Sun",
  "https://cdn2.songer.co/audio/fd83aa538410856e111832c924c62d010f13bb078e88ac3324cd4d44b81f4b34/song/7Rc32GhZ5STzd8UMYYBRN1cVoHqbhZmQNMqNSedP.mp3"
 ],
 [
  "/albums/forever-on-fm/leave-the-porch-light-blue.html",
  "Leave the Porch Light Blue",
  "spotify:track:1yqswgFj9x5r0Rygihdgg9"
 ],
 [
  "/releases/leg-m-op-de-tijdlijn.html",
  "Leg ’m op de tijdlijn",
  "spotify:track:3WCS9F1LU7tYFZpgUmaZ75"
 ],
 [
  "/albums/forever-on-fm/les-fenetres-allumees.html",
  "Les fenêtres allumées",
  "spotify:track:0Vyad8mYw2FXfKog9w1r2y"
 ],
 [
  "/albums/sun-on-the-dash/let-the-good-road-roll.html",
  "Let the Good Road Roll",
  "https://cdn2.songer.co/audio/fd83aa538410856e111832c924c62d010f13bb078e88ac3324cd4d44b81f4b34/song/5G7m3fBtDnDHsaeWebFlVqdPI1He57ZCTw2PCe6d.mp3"
 ],
 [
  "/albums/forever-on-fm/lucky-on-the-corner.html",
  "Lucky on the Corner",
  "spotify:track:6OOXJHKpMxxctcOv0QTp0A"
 ],
 [
  "/albums/forever-on-fm/make-room-for-the-rhythm.html",
  "Make Room for the Rhythm",
  "spotify:track:78WWYHifOXcDs9E9hxz8Kn"
 ],
 [
  "/albums/current-leak/meter-teeth.html",
  "Meter Teeth",
  "spotify:track:0Fk5yobe7DaVABdIeZZu1l"
 ],
 [
  "/albums/frequency-flashback/midnight-chemistry.html",
  "Midnight Chemistry",
  "spotify:track:7pw1WRojuqXf7nLnnY8vaQ"
 ],
 [
  "/releases/midnight-overdrive.html",
  "Midnight Overdrive",
  "spotify:track:387TkwMvZBSsrUE1vJpvdb"
 ],
 [
  "/releases/mijn-tranen-hebben-de-slappe-lach.html",
  "Mijn tranen hebben de slappe lach...",
  "spotify:track:3MQYYc5yYZZVGjmQvzeCT7"
 ],
 [
  "/albums/frequency-flashback/morgen-is-van-ons.html",
  "Morgen Is Van Ons",
  "spotify:track:3CfBHjKKoC2g7P6yYrXcvy"
 ],
 [
  "/releases/neon-sax-drive.html",
  "Neon Sax Drive",
  "spotify:track:24uxBM9Q1QBSMO1K5md8fg"
 ],
 [
  "/albums/the-city-wont-switch-off/neon-under-skin.html",
  "Neon Under Skin",
  "spotify:track:17ZONi0nv9Ze2zVRfrXTZE"
 ],
 [
  "/releases/never-fade.html",
  "Never Fade",
  "spotify:track:7FDY0meBtDDpSdpmZxtF9c"
 ],
 [
  "/releases/niet-te-programmeren.html",
  "Niet te programmeren",
  "spotify:track:68wi94GPHBS2peFzAXVrdF"
 ],
 [
  "/albums/current-leak/night-meter.html",
  "Night Meter",
  "spotify:track:2pc58ya5MEmMFshW3lzFzP"
 ],
 [
  "/albums/halloween-night-of-terror/night-of-the-monsters.html",
  "Night of the Monsters",
  "spotify:track:46ZtfacvkeHIHh1TxcnfYk"
 ],
 [
  "/albums/halloween-night-of-terror/night-of-the-monsters-part-2.html",
  "Night of the Monsters, Pt. 2",
  "spotify:track:6wa24nUsLTWiakkEtdPf9q"
 ],
 [
  "/albums/halloween-night-of-terror/night-of-the-monsters-part-3.html",
  "Night of the Monsters, Pt. 3",
  "spotify:track:6PSnbLKtgVD6aLDH9ZeybM"
 ],
 [
  "/albums/the-press-won/no-clean-edges.html",
  "No Clean Edges",
  "spotify:track:1CFQNhihfoz7n95sEVzMfe"
 ],
 [
  "/albums/sun-on-the-dash/no-roof-no-hurry.html",
  "No Roof, No Hurry",
  "https://cdn2.songer.co/audio/fd83aa538410856e111832c924c62d010f13bb078e88ac3324cd4d44b81f4b34/song/DIlgpwNxYPWsXVyyDfxZIjvvhPG0W4zEISaVvcaV.mp3"
 ],
 [
  "/albums/the-city-wont-switch-off/nothing-left-to-say-tonight.html",
  "Nothing Left to Say Tonight",
  "spotify:track:68w53WKdO6TMnAXeh6JN3Y"
 ],
 [
  "/albums/frequency-flashback/onder-dezelfde-zon.html",
  "Onder Dezelfde Zon",
  "spotify:track:06d2a0n2cykQ1b37FWVEMv"
 ],
 [
  "/albums/sun-on-the-dash/one-more-bend.html",
  "One More Bend",
  "https://cdn2.songer.co/audio/fd83aa538410856e111832c924c62d010f13bb078e88ac3324cd4d44b81f4b34/song/H7aG7s5L3P1VeAVe6al31I6RUt7oYIizdbTAFM6W.mp3"
 ],
 [
  "/albums/frequency-flashback/one-more-sunrise.html",
  "One More Sunrise",
  "spotify:track:2BISqKPKdFTcBuvladFYqX"
 ],
 [
  "/albums/current-leak/one-stop-past.html",
  "One Stop Past",
  "spotify:track:35KIn97QOZs0hE2ZfuA5El"
 ],
 [
  "/releases/op-karakter.html",
  "Op karakter",
  "spotify:track:7IMz24mCG6edSlB9tGUgSH"
 ],
 [
  "/albums/sun-on-the-dash/paper-map.html",
  "Paper Map",
  "https://cdn2.songer.co/audio/fd83aa538410856e111832c924c62d010f13bb078e88ac3324cd4d44b81f4b34/song/XDQ0p8cfioOihV77xJ7c7EC0vcAfqoCLHSBVckDn.mp3"
 ],
 [
  "/albums/frequency-flashback/paper-satellites.html",
  "Paper Satellites",
  "spotify:track:6fktzhBmXJUNM9RrJssPkU"
 ],
 [
  "/releases/parkeer-je-schotel.html",
  "Parkeer Je Schotel",
  "spotify:track:1BkDl3QEQuYvQo4NiXa0E5"
 ],
 [
  "/albums/sun-on-the-dash/peaches-in-a-paper-bag.html",
  "Peaches in a Paper Bag",
  "https://cdn2.songer.co/audio/fd83aa538410856e111832c924c62d010f13bb078e88ac3324cd4d44b81f4b34/song/2WTm5Jyp0c5WGihJM9fknN2cNNPA0aDhCEKZnp6x.mp3"
 ],
 [
  "/albums/forever-on-fm/permission-to-move.html",
  "Permission to Move",
  "spotify:track:1tHtG0ZgXkbHHBwGss7Ers"
 ],
 [
  "/albums/forever-on-fm/photograph-in-motion.html",
  "Photograph in Motion",
  "spotify:track:4YJYNYixkJBYVSGWy4QHLj"
 ],
 [
  "/albums/current-leak/platform-zero.html",
  "Platform Zero",
  "spotify:track:1NQJo4JVkbuguJd7P7D1c7"
 ],
 [
  "/albums/the-press-won/pressure-test.html",
  "Pressure Test",
  "spotify:track:6KGeRGIl1FNDrdXIRTRpSc"
 ],
 [
  "/albums/forever-on-fm/quando-a-mare-voltar.html",
  "Quando a maré voltar",
  "spotify:track:4RnuNupWBnRB1DZYXdMMNp"
 ],
 [
  "/albums/frequency-flashback/recht-door-zee.html",
  "Recht Door Zee",
  "spotify:track:792lGspa1BSJx1uI124MXE"
 ],
 [
  "/albums/the-press-won/redline-is-a-suggestion.html",
  "Redline Is a Suggestion",
  "spotify:track:0kkEilBpCayyaEumf1F4JE"
 ],
 [
  "/albums/current-leak/relay-race.html",
  "Relay Race",
  "spotify:track:6vePrMhuhMItTlh1blnGMD"
 ],
 [
  "/releases/rooftops.html",
  "Rooftops",
  "spotify:track:730wYkNuWtu4NYA5Zbv4Xu"
 ],
 [
  "/releases/room-for-the-noise.html",
  "Room for the Noise",
  "spotify:track:3gQMnpLdtT9WWnYGZoVWfC"
 ],
 [
  "/releases/ruby-runs-the-night.html",
  "Ruby Runs the Night",
  "spotify:track:28D1RQuRq2GWrBL5HbhTdP"
 ],
 [
  "/albums/sun-on-the-dash/salt-on-your-shoulder.html",
  "Salt on Your Shoulder",
  "https://cdn2.songer.co/audio/fd83aa538410856e111832c924c62d010f13bb078e88ac3324cd4d44b81f4b34/song/mSqp6NxYOirAKSqT5m2ph3fqrlxpQxVhNE2yCHbP.mp3"
 ],
 [
  "/albums/forever-on-fm/saturday-pays-in-gold.html",
  "Saturday Pays in Gold",
  "spotify:track:0d313DAwDcK175LuMZSf0J"
 ],
 [
  "/albums/the-press-won/shear-pin.html",
  "Shear Pin",
  "spotify:track:1RmDYgbP6l6O5NKOw4dT4G"
 ],
 [
  "/albums/the-kitchen-clock-is-wrong/signals-in-the-rain.html",
  "Signals in the Rain",
  "spotify:track:6Vq5lCi7c6WU7Pe6ehr16s"
 ],
 [
  "/releases/slow-down-the-sun.html",
  "Slow Down the Sun",
  "spotify:track:0GsOYT5mxPVxvQFIzO518Z"
 ],
 [
  "/albums/forever-on-fm/small-enough-to-save.html",
  "Small Enough to Save",
  "spotify:track:0AIQAGDKQ6Y8V4XJw3dDE6"
 ],
 [
  "/albums/forever-on-fm/small-talk-big-trouble.html",
  "Small Talk, Big Trouble",
  "spotify:track:40uwtM4Tagxk8E5CvDbvF8"
 ],
 [
  "/albums/current-leak/soft-fuse.html",
  "Soft Fuse",
  "spotify:track:2icSSf0nPhd4hfiYMGzfgy"
 ],
 [
  "/albums/the-city-wont-switch-off/somewhere-between-stations.html",
  "Somewhere Between Stations",
  "spotify:track:4qTqLxoEjgX7Ui9vbq4edO"
 ],
 [
  "/albums/frequency-flashback/static-hearts.html",
  "Static Hearts",
  "spotify:track:3eK4o6KHiXLBozgI5nHtp7"
 ],
 [
  "/albums/the-city-wont-switch-off/static-in-my-blood.html",
  "Static in My Blood",
  "spotify:track:56gvrOHoSrQpc30M8ARqs2"
 ],
 [
  "/releases/still-human.html",
  "Still Human",
  "spotify:track:64D776QyLcPkEafRDS26vL"
 ],
 [
  "/albums/sun-on-the-dash/sun-on-the-dash.html",
  "Sun on the Dash",
  "https://cdn2.songer.co/audio/fd83aa538410856e111832c924c62d010f13bb078e88ac3324cd4d44b81f4b34/song/7FtoRJQRN0X7go5eGP7vfdVnaKm9MxKWmkwyfH7i.mp3"
 ],
 [
  "/albums/forever-on-fm/sunday-on-the-stairs.html",
  "Sunday on the Stairs",
  "spotify:track:1ohq5EIPSShRxY9nOSlPTw"
 ],
 [
  "/releases/sunshine-in-the-leaves.html",
  "Sunshine in the Leaves",
  "spotify:track:0ze38GtaFg6cUQzbzCcX8c"
 ],
 [
  "/releases/swag.html",
  "SWAG",
  "spotify:track:1TzOyF8kV8rnmq7l2RyBZ5"
 ],
 [
  "/albums/sun-on-the-dash/take-the-long-way-home.html",
  "Take the Long Way Home",
  "https://cdn2.songer.co/audio/fd83aa538410856e111832c924c62d010f13bb078e88ac3324cd4d44b81f4b34/song/Itc5MbaisVXqw2jIspDHKsnjHYxfUZm2aVkzjnDW.mp3"
 ],
 [
  "/releases/takkeherrie.html",
  "Takkeherrie",
  "spotify:track:3sJrxuQXBeII3XuvpNsBDE"
 ],
 [
  "/albums/halloween-night-of-terror/the-abandoned-dollhouse.html",
  "The Abandoned Dollhouse",
  "spotify:track:06EHpyDBnrQaOdpC2TmOiA"
 ],
 [
  "/albums/halloween-night-of-terror/the-abandoned-dollhouse-part-2.html",
  "The Abandoned Dollhouse, Pt. 2",
  "spotify:track:1EUbj8OcQjgSJjMjmLa8eS"
 ],
 [
  "/releases/the-barn.html",
  "The Barn",
  "spotify:track:2we77KjADEbvUcAod8peEd"
 ],
 [
  "/albums/halloween-the-dark-forest/the-bat-cave.html",
  "The Bat Cave",
  "spotify:track:1ggT5lPZKxa4H9z8vpQdKo"
 ],
 [
  "/albums/halloween-the-dark-forest/the-bat-cave-part-2.html",
  "The Bat Cave, Pt. 2",
  "spotify:track:4pPWqWgDPNQ0oxE9Vqee4V"
 ],
 [
  "/albums/halloween-night-of-terror/the-cellar-beneath-the-forest-cabin.html",
  "The Cellar Beneath the Forest Cabin",
  "spotify:track:5yWRPofzOF4MEPkVytSMG6"
 ],
 [
  "/albums/the-city-wont-switch-off/the-city-wont-switch-off.html",
  "The City Won't Switch Off",
  "spotify:track:2NGiMR2yTgG0bnIiuDWYFh"
 ],
 [
  "/albums/the-city-wont-switch-off.html",
  "The City Won't Switch Off",
  "spotify:album:0kLjYQ201rzeYQ143NTmno"
 ],
 [
  "/releases/the-city-wont-switch-off-after-hours-mix.html",
  "The City Won’t Switch Off (After Hours Mix)",
  "spotify:track:0V6LgDVKnowIqUWzxfmroV"
 ],
 [
  "/albums/halloween-the-dark-forest/the-creaking-trees.html",
  "The Creaking Trees",
  "spotify:track:1ywmwioxb0ym5nditunEIA"
 ],
 [
  "/albums/halloween-the-dark-forest/the-creaking-trees-part-2.html",
  "The Creaking Trees, Pt. 2",
  "spotify:track:5i1GR7J93SH0ZZTaYwgKjL"
 ],
 [
  "/albums/sun-on-the-dash/the-fan-above-the-bar.html",
  "The Fan Above the Bar",
  "https://cdn2.songer.co/audio/fd83aa538410856e111832c924c62d010f13bb078e88ac3324cd4d44b81f4b34/song/BCjvvCk3V2JywO1ikd1i9nAQeVIUbs0z5gKeOvYW.mp3"
 ],
 [
  "/releases/the-floor-was-alive.html",
  "The Floor Was Alive",
  "spotify:track:7LURc5FibnJBJ9onq2xuGz"
 ],
 [
  "/albums/halloween-the-dark-forest/the-gate-to-the-dark-forest.html",
  "The Gate to the Dark Forest",
  "spotify:track:0Ab0TnpyDX1PrIYzw1cl2q"
 ],
 [
  "/albums/halloween-the-dark-forest/the-gate-to-the-dark-forest-part-2.html",
  "The Gate to the Dark Forest, Pt. 2",
  "spotify:track:522mZrD8pUW2YCCeJu8SpH"
 ],
 [
  "/albums/halloween-the-dark-forest/the-gate-to-the-dark-forest-part-3.html",
  "The Gate to the Dark Forest, Pt. 3",
  "spotify:track:6ar8c3bYrBcDjxD3ZtcOXY"
 ],
 [
  "/albums/halloween-the-dark-forest/the-ghost-by-the-pond.html",
  "The Ghost by the Pond",
  "spotify:track:1Z6AKkkNXRNAxKZUEFnfsX"
 ],
 [
  "/albums/halloween-night-of-terror/the-haunted-circus.html",
  "The Haunted Circus",
  "spotify:track:2yQ1mnDbar2IuZCGPku6Jz"
 ],
 [
  "/albums/halloween-night-of-terror/the-haunted-circus-part-2.html",
  "The Haunted Circus (Part 2",
  "spotify:track:1Zs9Pf4FQmrf7Vic8cA5DN"
 ],
 [
  "/albums/halloween-night-of-terror/the-haunted-circus-part-3.html",
  "The Haunted Circus, Pt. 3",
  "spotify:track:1sWj19ouGv46irQltSBeIz"
 ],
 [
  "/albums/halloween-night-of-terror/the-haunted-circus-part-4.html",
  "The Haunted Circus, Pt. 4",
  "spotify:track:3JuqanHSO18XLA7SvR08Ng"
 ],
 [
  "/releases/the-key-still-turns.html",
  "The Key Still Turns",
  "spotify:track:6gElEq7uFpNsdjYAd6b870"
 ],
 [
  "/albums/the-kitchen-clock-is-wrong.html",
  "The Kitchen Clock Is Wrong",
  "spotify:album:135iz1AeNQ1jLYFrxzWB6N"
 ],
 [
  "/releases/the-last-glacier.html",
  "The Last Glacier",
  "spotify:track:1O1pbxHeHB9LGypy1RbiJk"
 ],
 [
  "/releases/the-light-between-worlds.html",
  "The Light Between Worlds",
  "spotify:track:540wu2gfF2ye1ax7i3hFoj"
 ],
 [
  "/releases/the-miles-we-leave-behind.html",
  "The Miles We Leave Behind",
  "spotify:track:0Ch3vL3IQF9LWKjpmqJoqK"
 ],
 [
  "/albums/halloween-the-dark-forest/the-moonlit-graveyard.html",
  "The Moonlit Graveyard",
  "spotify:track:0IVgCaA321gcNXgMkNmZ8b"
 ],
 [
  "/albums/halloween-the-dark-forest/the-moonlit-graveyard-part-2.html",
  "The Moonlit Graveyard, Pt. 2",
  "spotify:track:4k7LYQnnihaB8dsZWkX7QB"
 ],
 [
  "/albums/forever-on-fm/the-morning-ferry.html",
  "The Morning Ferry",
  "spotify:track:4Yqgfo3SItpNeuwOd3tAXZ"
 ],
 [
  "/releases/the-mountain-wants-us-dead.html",
  "The mountain wants us dead",
  "spotify:track:2R1SzHd4KoPAG1A6ySMRvH"
 ],
 [
  "/albums/forever-on-fm/the-night-bus-knows.html",
  "The Night Bus Knows",
  "spotify:track:5GBpBJRRHLMpCU3ZgIg524"
 ],
 [
  "/albums/the-press-won/the-organ-failed-inspection.html",
  "The Organ Failed Inspection",
  "spotify:track:4qEJzWF59IYLZEfhIrKnuT"
 ],
 [
  "/albums/the-kitchen-clock-is-wrong/the-other-side-of-noon.html",
  "The Other Side of Noon",
  "spotify:track:7nNsokhFKEE0TGvhufu5Ea"
 ],
 [
  "/albums/halloween-night-of-terror/the-possessed-cellar.html",
  "The Possessed Cellar",
  "spotify:track:5IENHqBIzLbXOcIhRVHdrp"
 ],
 [
  "/albums/halloween-night-of-terror/the-possessed-cellar-part-2.html",
  "The Possessed Cellar, Pt. 2",
  "spotify:track:7CaKDOB3E9yZrvD1CriYAa"
 ],
 [
  "/albums/the-press-won/the-press-won.html",
  "The Press Won",
  "spotify:track:3i3ylCAxvQnUgjh4lQDCFs"
 ],
 [
  "/albums/the-press-won.html",
  "The Press Won",
  "spotify:album:16BLrpg0fL6lovT0iH1gqS"
 ],
 [
  "/albums/halloween-the-dark-forest/the-pumpkin-guardians.html",
  "The Pumpkin Guardians",
  "spotify:track:2wtN7YolXMts1t7FB9FNhX"
 ],
 [
  "/albums/halloween-the-dark-forest/the-pumpkin-guardians-part-2.html",
  "The Pumpkin Guardians, Pt. 2",
  "spotify:track:3CTpHRnJxsg4X3hVx0dLfT"
 ],
 [
  "/albums/the-city-wont-switch-off/the-room-behind-the-noise.html",
  "The Room Behind the Noise",
  "spotify:track:5frIJOzPl3CEvQGWd1x0tQ"
 ],
 [
  "/albums/halloween-night-of-terror/the-screaming-asylum.html",
  "The Screaming Asylum",
  "spotify:track:40A2EfNNusjpZh9fzjWqny"
 ],
 [
  "/albums/halloween-night-of-terror/the-screaming-asylum-part-2.html",
  "The Screaming Asylum, Pt. 2",
  "spotify:track:0ekVD8zqDcAlpMqtt70fW7"
 ],
 [
  "/releases/the-space-between-the-signals.html",
  "The Space Between the Signals",
  "spotify:track:7nXXsy77nMBw13mBr0RUuS"
 ],
 [
  "/albums/halloween-the-dark-forest/the-swamp-monster.html",
  "The Swamp Monster",
  "spotify:track:4kxY0V36tl4VNHae2e2CM7"
 ],
 [
  "/albums/forever-on-fm/the-velvet-alibi.html",
  "The Velvet Alibi",
  "spotify:track:6aZTyJm2Id1JacWQWgObSM"
 ],
 [
  "/albums/the-kitchen-clock-is-wrong/the-weight-of-quiet.html",
  "The Weight of Quiet",
  "spotify:track:3wYxXymIZ9b3SqgMy5XPBI"
 ],
 [
  "/albums/halloween-night-of-terror/the-werewolf-on-the-hill.html",
  "The Werewolf on the Hill",
  "spotify:track:2t8CSRmj3vweRCwzHm821a"
 ],
 [
  "/albums/halloween-night-of-terror/the-werewolf-on-the-hill-part-2.html",
  "The Werewolf on the Hill, Pt. 2",
  "spotify:track:2IvUyiXTDhRUIJmNoWFZpI"
 ],
 [
  "/albums/halloween-the-dark-forest/the-whispering-mist.html",
  "The Whispering Mist",
  "spotify:track:0W70uuFhYxdSnmkX2gXuK4"
 ],
 [
  "/albums/halloween-the-dark-forest/the-witches-circle.html",
  "The Witches' Circle",
  "spotify:track:0orbNfd06Wyb3k6bUncX8K"
 ],
 [
  "/albums/halloween-the-dark-forest/the-witches-circle-part-2.html",
  "The Witches' Circle, Pt. 2",
  "spotify:track:2AJtF3yXUK9NUqsEqIeOLI"
 ],
 [
  "/albums/the-kitchen-clock-is-wrong/threshold-of-morning.html",
  "Threshold of Morning",
  "spotify:track:2vtbc6N2rmDMNjVtchacGQ"
 ],
 [
  "/releases/thunder-in-the-floorboards.html",
  "Thunder in the Floorboards",
  "spotify:track:5aU2FhoRA1owF4jfGB5h8s"
 ],
 [
  "/releases/turn-the-night-around.html",
  "Turn the Night Around",
  "spotify:track:6JPuwJmiaCJ5xAGYUXSjsV"
 ],
 [
  "/albums/frequency-flashback/turn-up-the-summer.html",
  "Turn Up The Summer",
  "spotify:track:7Hd8X6JCFnBXaKpuhbeI2o"
 ],
 [
  "/releases/twenty-one-days-in-scarlet.html",
  "Twenty-One Days in Scarlet",
  "youtube:video:ZmcYJIB3-ow"
 ],
 [
  "/albums/frequency-flashback/velvet-hotline.html",
  "Velvet Hotline",
  "spotify:track:69T8AxzI0pMNtUpc5k0a9C"
 ],
 [
  "/albums/forever-on-fm/walls-we-can-write-on.html",
  "Walls We Can Write On",
  "spotify:track:04WRVnKFwEeu5Db4SLzFSD"
 ],
 [
  "/releases/wat-een-heerlijk-dagje.html",
  "Wat een heerlijk dagje",
  "spotify:track:1JZVHP91GGP9uHAQ3O0eXN"
 ],
 [
  "/releases/wat-is-dat-licht-daarboven.html",
  "Wat is dat licht daarboven",
  "spotify:track:6gtQi60FNvBTA97Hm0VwOE"
 ],
 [
  "/releases/we-burn-like-stars.html",
  "We Burn Like Stars",
  "spotify:track:6LUzAOlTrbQcubJpM1nfDA"
 ],
 [
  "/releases/welkom-terug.html",
  "Welkom Terug",
  "spotify:track:4FPUXGObcyEAsCRNU0leo4"
 ],
 [
  "/releases/what-a-way-to-be-alive.html",
  "What A Way To Be Alive",
  "spotify:track:3kYt3UEhQoEintJy3oHpDu"
 ],
 [
  "/albums/forever-on-fm/what-the-weather-couldn-t-take.html",
  "What the Weather Couldn't Take",
  "spotify:track:1oSQy94mL332HnAGFVgJB3"
 ],
 [
  "/releases/when-the-last-song-plays.html",
  "When The Last Song Plays",
  "spotify:track:78RiGEgn9JucVBXB0GGLOJ"
 ],
 [
  "/releases/where-music-meets-the-sky.html",
  "Where Music Meets The Sky",
  "spotify:track:2jKSjWodQV145zMrGffpYI"
 ],
 [
  "/albums/the-press-won/you-can-keep-the-sparks.html",
  "You Can Keep the Sparks",
  "spotify:track:3X15pnIF2bj7Hp3DHk9Zr2"
 ],
 [
  "/albums/frequency-flashback/zeg-het-zonder-woorden.html",
  "Zeg Het Zonder Woorden",
  "spotify:track:41hTGSl8wBgw8i2uhkXKXr"
 ],
 [
  "/releases/knock-knock-mushroom.html",
  "Knock Knock, Mushroom!",
  "youtube:video:EsRnV_bEIFw"
 ]
];
  const byPage = new Map(catalogue.map(row => [row[0], row]));
  const here = location.pathname;
  const style = document.createElement('style');
  style.textContent = `
  .dp-play{font:600 .94rem/1.3 system-ui,sans-serif;display:inline-flex;align-items:center;justify-content:center;gap:.55rem;border:1px solid #205653;background:#153c43;color:#fff9eb;padding:.75rem 1.15rem;border-radius:32px;cursor:pointer;margin:.45rem 0;max-width:100%;min-height:44px}
  .dp-play::before{content:'▶';font-size:.87em;color:#ffda8b}
  .dp-play:hover,.dp-play[aria-pressed=true]{background:#26615f}
  .dp-play:focus-visible,.dp-dock button:focus-visible{outline:3px solid #e8ab3e;outline-offset:3px}
  .dp-dock{box-sizing:border-box;position:fixed;bottom:calc(10px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);width:min(640px,calc(100% - 20px));max-height:85vh;overflow:auto;z-index:500;background:#102e36;color:#fff9eb;border:1px solid #ffffff3d;border-radius:20px;box-shadow:0 12px 60px #06141b65;padding:10px 12px 12px;font:600 16px/1.4 system-ui,sans-serif}
  .dp-row{display:flex;align-items:center;gap:6px;margin-bottom:6px}.dp-label{min-width:0;flex:1;padding:0 6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .dp-row button{border:0;border-radius:50%;height:42px;width:42px;cursor:pointer;font:600 21px system-ui;color:#ffe8b5;background:#ffffff13}
  .dp-row button:disabled{opacity:.35;cursor:default}
  .dp-dock iframe,.dp-dock audio{display:block;width:100%;border:0;border-radius:12px}
  .dp-dock iframe{height:152px}.dp-dock a{color:#ffda8b}.dp-dock [hidden]{display:none}
  .dp-open{padding-bottom:255px}.track-grid li .dp-play{margin-top:.7rem}
  `;
  document.head.append(style);
  const el = (tag, cls, label) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (label) node.textContent = label;
    return node;
  };
  const dock = el('section','dp-dock');
  dock.setAttribute('aria-label','Dorado Project player');
  const top = el('div','dp-row');
  const label = el('span','dp-label');
  label.setAttribute('aria-live','polite');
  const pane = el('div');
  const audio = el('audio');
  audio.preload = 'none';
  audio.controls = true;
  audio.setAttribute('controlslist','nodownload');
  audio.addEventListener('contextmenu', e => e.preventDefault());
  let queue = [], index = -1, trigger, current;
  function reset() {
    current = null;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    pane.replaceChildren();
    trigger?.setAttribute('aria-pressed','false');
  }
  function close() {
    reset();
    dock.remove();
    document.body.classList.remove('dp-open');
    trigger?.focus({preventScroll:true});
  }
  function control(symbol, name, handler) {
    const button = el('button','',symbol);
    button.type = 'button';
    button.setAttribute('aria-label',name);
    button.addEventListener('click', handler);
    return button;
  }
  const prev = control('‹','Previous track',()=>play(index-1));
  const next = control('›','Next track',()=>play(index+1));
  top.append(label,prev,next,control('×','Close player',close));
  dock.append(top,pane);
  function play(position) {
    if (!queue[position]) return;
    reset();
    current = queue[index = position];
    const [path,name,source] = current;
    label.textContent = name;
    label.title = name;
    prev.hidden = next.hidden = queue.length < 2;
    prev.disabled = index === 0;
    next.disabled = index === queue.length-1;
    trigger?.setAttribute('aria-pressed','true');
    if (!dock.isConnected) document.body.append(dock);
    document.body.classList.add('dp-open');
    if (source.startsWith('spotify:') || source.startsWith('youtube:')) {
      const [service,type,id] = source.split(':');
      const frame = el('iframe');
      frame.style.height=service==='youtube'?'min(40vh,320px)':type==='album'?'min(48vh,352px)':'152px';
      frame.title = name + ' · ' + service;
      frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      frame.src = service === 'spotify'
        ? 'https://open.spotify.com/embed/' + type + '/' + id + '?theme=0'
        : 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1';
      pane.append(frame);
      return;
    }
    pane.append(audio);
    audio.setAttribute('aria-label', name);
    audio.src = source;
    if ('mediaSession' in navigator && window.MediaMetadata) {
      navigator.mediaSession.metadata = new MediaMetadata({title:name, artist:'Dorado Project'});
    }
    audio.play().catch(()=>{ /* The user can retry with the native controls. */ });
  }
  audio.addEventListener('ended',()=>{ if (queue[index+1]) play(index+1); });
  audio.addEventListener('error',()=>{
    if (!current || !audio.getAttribute('src') || !pane.contains(audio)) return;
    const link=el('a','','Playback unavailable · Open track details →');
    link.href=current[0];
    pane.replaceChildren(link);
  });
  document.addEventListener('keydown',event=>{ if (event.key==='Escape' && dock.isConnected) close(); });
  function action(row, list=[row]) {
    const [,name,source]=row;
    const text=source.startsWith('spotify:')?'Spotify player':source.startsWith('youtube:')?'Play video':'Play here';
    const button=el('button','dp-play',text);
    button.type='button';
    button.setAttribute('aria-label',text+' · '+name);
    button.addEventListener('click',()=>{
      if (button===trigger && dock.isConnected && current===row) {
        if(pane.contains(audio)) {
          if(audio.paused) audio.play().catch(()=>{});
          else audio.pause();
        } else close();
        return;
      }
      trigger?.setAttribute('aria-pressed','false');
      trigger=button;
      queue=list;
      play(Math.max(0,list.indexOf(row)));
    });
    return button;
  }
  const feature=document.querySelector('.release-feature-copy, .story-hero-copy');
  const paths=Array.from(document.querySelectorAll('a.track-tile'));
  const album=paths.map(a=>byPage.get(a.pathname)).filter(Boolean);
  if(feature) {
    const anchor=feature.querySelector('.release-description, .story-intro') || feature.querySelector('h1');
    const item=byPage.get(here);
    if(album.length && album.length===paths.length && album.every(row=>!row[2].startsWith('spotify:'))) {
      const start=action(album[0],album);
      start.textContent='Play album';
      start.setAttribute('aria-label','Play album · '+document.querySelector('h1').textContent);
      anchor?.after(start);
    } else if(item) anchor?.after(action(item));
  }
  paths.forEach(a=>{
    const row=byPage.get(a.pathname);
    if(row) a.after(action(row,album));
  });
  function addCard(card) {
    if(card.querySelector('.dp-play')) return;
    const link=card.querySelector('.release-detail-link, .search-result-title') || card.querySelector('a[href="chamonix.html"], a[href*="/albums/"]');
    const item=link && byPage.get(link.pathname);
    if(!item) return;
    const actions=card.querySelector('.release-actions');
    const lead=card.querySelector('.release-meta');
    if(actions) actions.prepend(action(item));
    else if(lead) lead.after(action(item));
    else card.append(action(item));
  }
  document.querySelectorAll('article.release-card,article.album-card').forEach(addCard);
  const results=document.getElementById('music-search-results');
  if(results) new MutationObserver(()=>results.querySelectorAll('article.search-result').forEach(addCard)).observe(results,{childList:true});
})();
