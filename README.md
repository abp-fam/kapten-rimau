# Kapten Rimau

English and maths games for young children. It runs in the browser on an Android phone, can be installed to the home screen, and works offline after the first visit.

- **140 topics, 55 levels each, three of them bosses:** 50 levels that go from Basic to Medium to Hard, then a hard and a super hard challenge. Basic is for kindergarten to Standard 2, Medium is for Standard 3 and 4, and Hard is for Standard 5 and 6.
- **Early, a stage before Basic, for children of about 4 and 5** (`early.js`): 140 short levels in 38 topics, with pictures and sounds and only 2 or 3 answers. A grown-up switches it on under "Where to start". For a child who starts there, a level counts only when 80% is right alone, in Early and later in the other difficulties too.
- **Learning to read:** English in the English subject, Indonesian in the subject Bahasa Indonesia: words in parts, sentences, texts with questions, and games with the same words.
- **English:** letter sounds, words, common words, describing and action words, speaking, stories that light up each word, grammar, listening, writing, spelling, number words, counting and maths in English, sentences, jumbled words, mix and match, fill in the words, crosswords and more.
- **Maths:** numbers, place value with beads, plus, minus, times, divide, word problems, fractions, shapes, patterns, time, money, measuring, graphs, sorting, whack the mole, catch the ball, magic piano, cooking, rockets, towers, puzzles, number crosswords and mazes. Spoken in Indonesian or English. Topics draw on the Malaysian KSSR, the Indonesian Kurikulum Merdeka and Montessori bead work.
- **Bahasa Indonesia:** letters and sounds, reading, syllables, listening, words and meanings, sentences, capitals and punctuation, prefixes and suffixes, stories, rhymes and poems, letters, signs and notices. The topics follow the national books for Grades 1 to 6; all words, texts and pictures are our own.
- **The game picks the topic:** the child taps English or Maths, and the topic changes every three levels. A parent can let a child choose, and can set where each child starts.
- **Two players:** two children sit face to face with one phone, against each other or as a team.
- **Playing together:** long board games for up to six phones of one family: snakes and ladders, Island traders, Matching cards, Family bingo, the Fox detective (everybody together), Boat routes, Pirate islands, the Treasure trail (everybody together against the octopus), the Trail of surprises, and congklak (2 players). A right answer gives a throw or a move. Before the start the family chooses how long: 1, 2 or 3 rounds of snakes and ladders, 20, 40 or 60 throws of Island traders, 3 or 5 maps of the Treasure trail, and rounds, cases, orders or huts in the newer games (`LONGER` in `together.js`). Games with a finish go on until three have arrived. Ludo and the five short games from before (race, one boat, octopus, coins, tug of war) are switched off, not deleted: `LIVE` in `together.js`. Everyone gets questions at their own level. A parent can start a game, and play too. A leaderboard keeps the points by week, by month and in all. Every right answer fills the family's chest, which brings new things to the family's island. Medals go to each child's own page.
- **Game section for parents:** starting a family game, the leaderboard, the family's island, what everybody has won, and the whole collection of each child. A parent who plays wins stars and treasures for a collection of their own, and comes to this page when a family game is over.
- **Hearts:** a wrong answer costs a heart, and hearts come back after a wait. Nobody has more than 5 (`MOST` in `store.js`); a heart won above that becomes 5 stars (`SWAP`). One heart is won with every third level passed for the first time, together with the treasure chest, and one by beating a boss for the first time.
- **Never stuck:** a question that cannot be shown is left out (`show` in `app.js`), a level that waits longer than 12 seconds goes on by itself, and a skip arrow comes after 2 minutes or an error. `easyTap` in `steady.js` counts a tap also when another finger rests on the screen, when the finger slides a little, or presses for long.
- **Star shop:** children spend stars on things to wear, pets, boat flags and things for their island, and can save up for a favourite. Spending never moves a boat back.
- **Parent and child phones:** the parent signs in with Google. Each child's phone joins with a code that works for 15 minutes.
- **List of phones:** the grown-ups page lists the children's connected phones with model, child and last use, and removes one with two taps. Each phone writes this about itself into the child's progress (`hp`, see `phonesOf` in `cloud.js`).
- **Second parent:** the first parent makes an invitation code. The other parent signs in with their own Google account and types it. They can do everything except remove a child or invite another parent. This needs the current `firestore.rules`; with older rules the invite button stays hidden and the rest works.

## Accounts

Accounts are switched on in `config.js`. With `CONFIG` set to `null`, the game keeps everything on one phone, behind a PIN. To use another Firebase project:

1. Create a project at https://console.firebase.google.com (the free Spark plan is enough).
2. Authentication: turn on the Google and Anonymous sign-in methods. Under Settings, Authorized domains, add `abp-fam.github.io`.
3. Firestore Database: create a database in production mode, then replace its rules with `firestore.rules` and publish them.
4. Project settings, Your apps: add a web app and copy its settings into `config.js` in place of the current ones. These settings are not secret. The rules protect the data.

With accounts on, a child's name, results, play time, the model and last use of the child's phone, and the parent's recorded letter sounds are stored in that Firebase project.

## Speaking

The speaking game uses the browser's speech recognition (`speak.js`). Chrome sends the sound to Google to turn it into words. The game keeps no recording. In the grown-ups page, under "Rules for all children", a parent can switch this off. The child then records and hears their own voice after the right words, and nothing leaves the phone. The same happens on a phone without speech recognition or internet.

## Change it

- English: `lessons.js` and `english.js`. Maths: `quiz.js`. How-to-play text: `how.js`. Learning to read and the moving games: `reading.js` (content) and `play.js` (boards). Puzzles, crosswords and mazes: `games.js`. Pictures: `art.js` and `pics.js`.
- `steady.js` fills the screen on Android while a child plays and makes Back do nothing. The installed game opens in full screen by itself (`display` in `manifest.webmanifest`), without Chrome's message about leaving full screen; in a browser tab, or until Chrome has updated an older install, `steady.js` asks for it and the message shows.
- `together.js` is playing together from several phones: the invitation that rings, the waiting page, the race, the team boat and the panel on the grown-ups page. `race.js` holds the rules of all family games (distance, order, sides, points, prizes), and `board.js` draws the leaderboard, the family's island and the medals. The leaderboard is a second document, `families/{family}/room/board`; with rules from before it, only the race and the team boat show. The game is one document, `families/{family}/room/now`, and needs the current `firestore.rules`; with older rules the buttons stay hidden. It loads the full Firestore library (`vendor/firebase-firestore.js`), because the lite one has no live updates. `quick` in `app.js` picks the questions. A grown-up gets questions at the level of junior high school (SMP) from `grown.js`: every subject that at least one child can see, and IPA and IPS, in turn. That file has one line for each question.
- `awards.js` is the game section of the grown-ups (`sel` in `admin.js` begins with `@` there; `gamesHome` opens it after a family game). A child's things come from the child's progress. A parent's stars and treasures are kept on the leaderboard document, `p.{player}.st` and `p.{player}.own` (`prize` in `together.js`), and need no new `firestore.rules`. Medals for places are for children only.
- `bands.js` says which level each skill belongs to. `upper.js` (maths) and `upperen.js` (English) hold the skills for Standard 5 and 6.
- `effort.js` counts answers that were right alone and answers that needed help. A level below 25% alone comes back with new questions until it reaches 80%.
- `revise.js` is the revision game "Tambal kapal" (Fix the boat). `kid.weak` counts the mistakes of each skill. From 3 mistakes on (`MANY`) the skill comes back after every 2 ordinary levels (`REST`): a hole in the child's boat for every mistake. Each answer that is right alone closes one, and 80% right alone clears the skill. `quizOf` in `app.js` marks every question with its skill (`sk`), so mistakes in mixed levels and boss levels count for the right one. The older counts by label (`kid.miss`) are turned into skills once, by `convert`.
- `jawa.js` is the subject Bahasa Jawa. `J()` puts invisible marks around Javanese text, so that `sound.js` reads it with a Javanese voice, or with the Indonesian voice and Javanese vowel spelling when the phone has none.
- `ladder.js` draws snakes and ladders for the family (`ladder` in `together.js`; the boards, the throw and the waiting rule are in `race.js`). Everybody answers at their own pace, a right answer gives a throw, and who is two throws ahead waits for the slowest player. `pos` goes on counting over the rounds (134 = square 34 of round 2); the number of rounds is `win.laps` in the room document.
- `tables.js` holds the rules of Ludo, Island traders, the Treasure trail, the Trail of surprises and congklak, without screen or database; `tableui.js` draws the boards and plays a turn; `makeBoard` shows what others did, one event after the other. The shared state of these games is `win` in the room document and only changes in a transaction (`act` in `together.js`); every action has a number, so that sending it twice counts once. `tables2.js` and `tableui2.js` do the same for Matching cards, Family bingo, the Fox detective, Boat routes and Pirate islands. To add a game: rules in `TABLES`, a board in `UI` and `tiles`, words in `TXT`, a time limit in `GAMES`, and its name in `LIVE`. No new Firebase rules are needed. Firestore allows no list inside a list.
- `kapten.js`, `paint.js`, `rasa.js`, `lagu.js` and `nabi.js` are the topics "Kapten berkata" (Bahasa Indonesia), "Lipat dan titik" (Maths), "Listen and colour" (English), "Perasaan dan kata sopan" (Pancasila), "Sambung lagu" (Art) and two PAI topics. Their boards are in `boards11.js`, the drawings in `scenes.js`. Methods come from the national Grade 1 books; words and pictures are our own. `lagu.js` may only hold songs that are free for everybody, see the note at its top.
- `moves.js` is the movement break after every third level. It can be skipped, and a grown-up can switch it off under "Rules for all children" (`S.set.moves`).
- A single topic can stay hidden until a grown-up has checked it: `wait` on the topic in `lessons.js`, `seen()` in `turn.js`, and the button under "Check the lessons". The topics `pnb` and `pbh` start hidden.
- `year2.js` is the English topic "My week and my home": days, rooms, clothes, there is / are, this / these; `boards6.js` is its word search.
- `newmath.js` makes the questions for number gates, number line, number pairs, balance scale and shape pictures; `boards5.js` holds their boards.
- `english2.js` holds "My first English" and "Can you? Let’s go!". Themes and grammar steps follow the public Cambridge lists for Starters, Movers and Flyers; the sentences are our own.
- `kata.js` holds the games about Indonesian syllables, words and sentences.
- `indo.js` (letters, words, punctuation, word forms) and `indo2.js` (sentences, stories, rhymes, letters and signs) hold the other topics of Bahasa Indonesia, always spoken in Indonesian. `INDO` in `lessons.js` lists the subject. `baca`, `kata` and `kapten` stood in Maths before; their saved names did not change, and `moved` in `app.js` takes along a level that waited to be repeated there.
- `islam.js` holds Fikih and PAI, always in Indonesian. Both have `wait:1` in `SUBS` (`lessons.js`), so children do not get them until a grown-up shows them. Arabic prayers stand between U+2061 and U+2062 and are never read by the computer voice.
- `boards7.js` holds the sums the child does by moving things: plus puts two groups in a basket, minus feeds the tiger, times fills every plate with the same number, divide shares onto plates. They are the picture skills of Basic (`plus0`, `plus1`, `minus0`, `minus1`, `times0`, `divide0`) and the sums in Early. `hands` in `quiz.js` makes a question; with `guide` it is a lesson where the next step lights up and nothing costs a heart (`tryIt`, `plates`), and the other Basic skills of these topics open with one. After a mistake in a small sum with numbers, pictures show what it means (`aid`).
- `tens.js` and `boards8.js` explain a two-digit number with a one-digit number, with bars of ten and single beads: ten ones are tied into a bar, and a bar opens into ten ones. One skill each in Plus and Minus (Basic) and in Times and Divide (Medium).
- `columns.js` and `boards9.js` are the one written method for sums with two digits and more, as schools teach it: cara bersusun for plus, minus and times, with carrying and borrowing, and bagi kurung (porogapit) for divide. The child fills one digit at a time. The bars and beads of `tens.js` stand beside it in the guided example and after a mistake. `plus_c1`, `plus6`, `minus_c1`, `minus6`, `times_2x1` and `divide_2` are played this way; `plus7`, `times_3x1` and `divide_3` open with one guided example.
- `methods.js` and `boards10.js` hold five more ways schools teach sums (method only, from the national maths books of Grade 1 and 2): make 10 first and take from the 10 (`ten`), times tables that grow by one group (`grow`), times cards in two piles (`card`, `recard`), checking a minus sum by adding back (`check`, played on the column board) and story sums that ask what we know and what is asked before counting (`story`). The times cards a child missed are kept in `kid.cards`, on that phone only, and come back in the next round.
- The Arabic voice comes with the game, because many phones have none. `sounds/arab.mp3s` holds every clip and `sounds/arab.json` says which text is where. After adding Arabic words, run `tools/arabic-texts.js` and `tools/arabic-voice.py` (how is written at the top of each), then raise `ARAB` in `sw.js`. A text without a clip falls back to the phone's own Arabic voice. Prayers have no clip.
- `mean.js` holds what the English means in Indonesian: words, whole sentences and rules for sentences the game makes itself. Arabic meanings come from the word lists in `arab.js`. A new English text without a meaning simply shows no flag button.
- `signs.js` holds the sign and the spoken instruction for each kind of question, for children who cannot read yet.
- `facts.js` holds the name and one sentence about each treasure, in English and Indonesian. The timed boards in `play.js` give a minute to think (`THINK`).
- Each topic is a list of skills. `build` in `app.js` spreads them over 50 levels. Results are saved by skill, so add new skills to the end of a list and never rename a saved name.
- After any change, raise the version (`V`) in `sw.js` so installed phones fetch it.
- Children who may choose see the English and Maths topics in groups that open with a tap: `group` of each English topic with `GROUPS`, and `MATHGROUPS` for Maths, in `lessons.js`. Indonesian names of the groups are in `names.js`.
- The grown-ups page (`admin.js`) opens with `list`: the children, playing together, and what holds for all children. A tap on a child opens `profile`, with everything about that one child.
- To run it on a computer: `python3 -m http.server` in this folder.

## Credits

Many pictures are from Fluent Emoji by Microsoft (MIT). Fonts: Andika, Baloo 2 and Lilita One, licences in `fonts/`. Arabic letters use Noto Naskh Arabic and Javanese letters use Noto Sans Javanese. Built-in letter sounds were generated with eSpeak NG. The Arabic voice is Kareem (`ar_JO-kareem-medium`), made with Piper. Sign-in uses the Firebase JavaScript SDK in `vendor/` (Apache 2.0).

## Subjects and the timetable

- English, Maths (with sempoa), Bahasa Indonesia (`INDO`), Informatics, Pancasila (`civic.js`, `CIVIC`) seni budaya (`seni.js`, `ARTS`) and Bahasa Arab (`arab.js`, `ARAB`). `SUBS`, `TECH` and `MATHS` in `lessons.js` list them; the questions for sempoa and informatics are in `skills2.js`, their boards in `lab.js`.
- `teach.js` puts a short lesson before every new skill. `SAY` holds the lessons written by hand; the rest are made from the skill's own questions.
- `turn.js` decides which subject a child gets now: one picked for today, then the timetable, then taking turns by day or by hour. The grown-ups page writes this into `kid.open`.
- Avatars are in `FUR` in `art.js`. Add new ones at the end, because a child's choice is saved by its number. `FREE` in `loot.js` are free; the others have a price in `AVATARS` there and also come from chests and from the first 1st place of a day in a family game.
- The saved-data names still start with `tiger-cub`, the first name of the game. Do not rename them: progress hangs on them.

`review.js` is the grown-ups' page to read all lessons and answers.

## Rewards

`families.js` holds the pages of the main admin (who is playing, all families, letting parents in, stopping access, subjects of a child) and the pages a parent sees while waiting. `firestore.rules` decides who may do what: `admins/{user id}` marks the main admin and is made by hand in the Firebase console, `access/{user id}` holds the main admin's decision, `people/{user id}` holds the parent's email address. A new parent waits until the main admin lets them in; a family from before these rules stays in.

`loot.js` holds the rules (a chest after every 3 new levels, things to wear, the treasure book, the island, boats and trophies) and `isle.js` the pages. Every boat in `BOATS` has its own island in `ISLES` at the same place in the list; the last number of a thing in `ISLE` says which island it is for. Things to wear are in `WEAR` in `art.js`. Add new ones at the end and never rename an id, because children own them by id.

`shop.js` is the star shop. Its shelves are in `loot.js`: `PETS`, `FLAGS`, `GOODS` (things for the island, names in `facts.js`), and everything in `WEAR` that has a price. What has the mark `islam` stands on its own shelf of Muslim-friendly things; chests never hold these. `kid.stars` is every star ever earned and never goes down, because the boats depend on it. What was paid is in `kid.loot.buy`, and `purse(k)` is what is left to spend. `kid.loot.fresh` lists new things until the child has seen them: the treasures page goes to the newest one and marks it.

## Languages

The menus are in Indonesian unless a grown-up changes it. `ID()` and `g(id, en)` in `store.js` are for the grown-ups' pages: the button at the top changes them for that phone. `guide(id, en)` in `quiz.js` is for the child's pages and follows `S.set.menu`, which the grown-up sets under "Rules for all children". `S.set.lang` is only the language of the Maths and Informatics questions. Indonesian names of the English topics and levels are in `names.js`; add a line there for every new English level.

Avatars are in `FUR` in `art.js`; add new ones at the end. A child can change their own name and avatar (`look.js`). The change is kept in the child's progress as `look`, and the newest change, by the child or by a grown-up (`lookAt`), counts.

What a child may choose is set for each child under "Who chooses?": the subject, the topic and the difficulty (`free()` in `turn.js`). Without any of them the game decides.

## Sound

`sound.js` speaks and plays the sound files. A new `play()` stops the sentence before it, so a game that goes on by itself must first wait with `spoken()`; in the family games use `calm()` and `sayNext()` in `together.js`. Do not guess with a timer how long a sentence takes: an iPhone and an Android phone differ. All sound files go through one player that the first tap starts, because an iPhone refuses a new player outside a tap.
