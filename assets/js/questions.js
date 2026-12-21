// questions.js – 180 Lernaufgaben für "Robin Hood: Abenteuer in Sherwood"
// Aufteilung: Klasse 1–4 | je 15 Deutsch, 15 Mathe, 15 Sachkunde = 45 Fragen pro Klasse

window.QUIZ_DATA = {
  // ==========================================================
  // 1. KLASSE (45 Fragen: 15 Deutsch, 15 Mathe, 15 Sachkunde)
  // ==========================================================
  1: [
    // --- DEUTSCH (15) ---
    { subject: "deutsch", q: "Welcher Buchstabe steht am Anfang von 'Bogen'?", options: ["B", "P", "D"], answer: 0, hint: "Sprich das Wort langsam: B-ogen." },
    { subject: "deutsch", q: "Wie viele Silben hat das Wort 'Pfeil'?", options: ["1 Silbe", "2 Silben", "3 Silben"], answer: 0, hint: "Klatsch einmal beim Sprechen: Pfeil!" },
    { subject: "deutsch", q: "Was reimt sich auf 'Wald'?", options: ["kalt", "Baum", "Haus"], answer: 0, hint: "Hör genau auf das Ende: -ald." },
    { subject: "deutsch", q: "Welches Wort beginnt mit einem 'S'?", options: ["Dorf", "Sack", "Turm"], answer: 1, hint: "Dort stecken die Goldmünzen drin." },
    { subject: "deutsch", q: "Wie heißt die Mehrzahl von 'der Baum'?", options: ["die Baume", "die Bäume", "die Bäumer"], answer: 1, hint: "Im Sherwood Forest stehen viele davon." },
    { subject: "deutsch", q: "Wie viele Silben hat das Wort 'Ro-bin'?", options: ["1 Silbe", "2 Silben", "3 Silben"], answer: 1, hint: "Klatsch mit: Ro - bin." },
    { subject: "deutsch", q: "Welcher Buchstabe steht am Anfang von 'Münze'?", options: ["N", "M", "W"], answer: 1, hint: "Der Laut klingt wie beim Summen: Mmm." },
    { subject: "deutsch", q: "Was reimt sich auf 'Tor'?", options: ["Ohr", "Hut", "Ball"], answer: 0, hint: "Es klingt am Ende wie -or." },
    { subject: "deutsch", q: "Welches Wort beginnt mit einem 'K'?", options: ["Geld", "Krone", "Burg"], answer: 1, hint: "Die trägt der König auf dem Kopf." },
    { subject: "deutsch", q: "Wie heißt die Mehrzahl von 'der Pfeil'?", options: ["die Pfeile", "die Pfeilen", "die Pfeils"], answer: 0, hint: "Ein Pfeil, viele ..." },
    { subject: "deutsch", q: "Welcher Buchstabe fehlt: 'B _ rg'?", options: ["u", "o", "a"], answer: 0, hint: "Dort wohnt Prinz John." },
    { subject: "deutsch", q: "Wie viele Silben hat 'Kö-nig'?", options: ["1 Silbe", "2 Silben", "3 Silben"], answer: 1, hint: "Klatsch mit: Kö - nig." },
    { subject: "deutsch", q: "Was reimt sich auf 'Gold'?", options: ["Sold", "Silber", "Geld"], answer: 0, hint: "Das Ende klingt gleich: -old." },
    { subject: "deutsch", q: "Welches Wort beginnt mit einem 'H'?", options: ["Arm", "Hut", "Ohr"], answer: 1, hint: "Robin trägt einen grünen ..." },
    { subject: "deutsch", q: "Welcher Artikel passt zu 'Schloss'?", options: ["der", "die", "das"], answer: 2, hint: "Sag es laut: ___ Schloss." },

    // --- MATHE (15) ---
    { subject: "mathe", q: "Robin hat 3 Pfeile und findet 2 weitere. Wie viele sind es?", options: ["4", "5", "6"], answer: 1, hint: "Rechne 3 + 2." },
    { subject: "mathe", q: "Auf dem Tisch liegen 7 Goldmünzen. Robin gibt 3 weg. Wie viele bleiben?", options: ["3", "4", "5"], answer: 1, hint: "Rechne 7 - 3." },
    { subject: "mathe", q: "Welche Zahl kommt direkt nach der 8?", options: ["7", "9", "10"], answer: 1, hint: "Zähl weiter: 6, 7, 8, ..." },
    { subject: "mathe", q: "Wie viel ist 4 + 4?", options: ["6", "8", "9"], answer: 1, hint: "Doppelt so viel wie 4." },
    { subject: "mathe", q: "Welche Zahl ist kleiner als 5?", options: ["3", "6", "9"], answer: 0, hint: "Sie kommt beim Zählen vor der 5." },
    { subject: "mathe", q: "Wie viel ist 5 + 5?", options: ["9", "10", "11"], answer: 1, hint: "Beide Hände zusammen." },
    { subject: "mathe", q: "Von 10 Äpfeln werden 4 gegessen. Wie viele sind noch da?", options: ["5", "6", "7"], answer: 1, hint: "Rechne 10 - 4." },
    { subject: "mathe", q: "Welche Zahl liegt genau zwischen 4 und 6?", options: ["3", "5", "7"], answer: 1, hint: "Zähl: 4, ___, 6." },
    { subject: "mathe", q: "Wie viel ist 6 + 3?", options: ["8", "9", "10"], answer: 1, hint: "Zähl von der 6 drei weiter." },
    { subject: "mathe", q: "Wie viel ist 8 - 2?", options: ["5", "6", "7"], answer: 1, hint: "Geh zwei Schritte rückwärts." },
    { subject: "mathe", q: "Welche Zahl ist am größten?", options: ["7", "4", "9"], answer: 2, hint: "Welche kommt beim Zählen zuletzt?" },
    { subject: "mathe", q: "Wie viel ist 2 + 7?", options: ["8", "9", "10"], answer: 1, hint: "Tausche es um: 7 + 2." },
    { subject: "mathe", q: "Robin hat 9 Münzen und verliert 5. Wie viele hat er noch?", options: ["3", "4", "5"], answer: 1, hint: "Rechne 9 - 5." },
    { subject: "mathe", q: "Wie viel ist 3 + 3?", options: ["5", "6", "7"], answer: 1, hint: "Das Doppelte von 3." },
    { subject: "mathe", q: "Welche Zahl kommt direkt vor der 10?", options: ["8", "9", "11"], answer: 1, hint: "Zähl rückwärts von 10." },

    // --- SACHKUNDE (15) ---
    { subject: "sachkunde", q: "Was wächst im Sherwood Forest?", options: ["Palmen", "Eichen", "Kakteen"], answer: 1, hint: "Große, starke Laubbäume." },
    { subject: "sachkunde", q: "Welches Tier lebt bei uns im Wald?", options: ["Löwe", "Eichhörnchen", "Pinguin"], answer: 1, hint: "Es klettert schnell auf Bäume." },
    { subject: "sachkunde", q: "Woraus wird Brot gemacht?", options: ["Aus Weizen", "Aus Steinen", "Aus Blättern"], answer: 0, hint: "Die Bauern ernten es auf dem Feld." },
    { subject: "sachkunde", q: "In welcher Jahreszeit fallen die Blätter ab?", options: ["Frühling", "Sommer", "Herbst"], answer: 2, hint: "Dann wird es wieder kühler." },
    { subject: "sachkunde", q: "Wofür brauchen die Dorfbewohner Stroh?", options: ["Für Dächer und Tiere", "Zum Kochen", "Für Pfeile"], answer: 0, hint: "Es ist weich, trocken und hält warm." },
    { subject: "sachkunde", q: "Welche Jahreszeit kommt nach dem Winter?", options: ["Frühling", "Herbst", "Sommer"], answer: 0, hint: "Dann blühen die ersten Blumen." },
    { subject: "sachkunde", q: "Womit hören wir die Vögel im Wald?", options: ["Mit den Augen", "Mit den Ohren", "Mit der Nase"], answer: 1, hint: "Sie sitzen links und rechts am Kopf." },
    { subject: "sachkunde", q: "Was brauchen wir Menschen jeden Tag zum Trinken?", options: ["Wasser", "Sand", "Holz"], answer: 0, hint: "Es fließt in Flüssen und Bächen." },
    { subject: "sachkunde", q: "Welche Farbe haben die meisten Blätter im Sommer?", options: ["Blau", "Grün", "Lila"], answer: 1, hint: "Genau wie das Gras." },
    { subject: "sachkunde", q: "Welches Tier legt Eier?", options: ["Die Kuh", "Das Huhn", "Der Hund"], answer: 1, hint: "Es gackert auf dem Bauernhof." },
    { subject: "sachkunde", q: "Was leuchtet tagsüber hell am Himmel?", options: ["Die Sonne", "Der Mond", "Die Kerze"], answer: 0, hint: "Sie macht es warm und hell." },
    { subject: "sachkunde", q: "Wie viele Beine hat ein Pferd?", options: ["2", "4", "6"], answer: 1, hint: "Zähl sie mal im Kopf ab." },
    { subject: "sachkunde", q: "Woraus ist eine warme Wintermütze meistens gemacht?", options: ["Aus Wolle", "Aus Stein", "Aus Papier"], answer: 0, hint: "Die kommt oft vom Schaf." },
    { subject: "sachkunde", q: "Was macht man bei roter Ampel?", options: ["Laufen", "Stehenbleiben", "Springen"], answer: 1, hint: "Rot heißt Stopp." },
    { subject: "sachkunde", q: "Welcher Baum trägt im Herbst Eicheln?", options: ["Die Eiche", "Die Tanne", "Der Apfelbaum"], answer: 0, hint: "Der Name steckt schon im Wort." }
  ],

  // ==========================================================
  // 2. KLASSE (45 Fragen: 15 Deutsch, 15 Mathe, 15 Sachkunde)
  // ==========================================================
  2: [
    // --- DEUTSCH (15) ---
    { subject: "deutsch", q: "Was ist das Gegenteil von 'mutig'?", options: ["stark", "ängstlich", "schnell"], answer: 1, hint: "Wenn man sich gar nicht traut." },
    { subject: "deutsch", q: "Welches Wort ist ein Nomen (Hauptwort)?", options: ["laufen", "Schloss", "grün"], answer: 1, hint: "Man kann 'das' davor setzen." },
    { subject: "deutsch", q: "Welches Wort ist ein Verb (Tunwort)?", options: ["schießen", "Pfeil", "schnell"], answer: 0, hint: "Was kann man tun?" },
    { subject: "deutsch", q: "Wie heißt die Einzahl von 'die Dörfer'?", options: ["das Dorf", "die Dorfe", "der Dörfer"], answer: 0, hint: "Nur ein einziges ..." },
    { subject: "deutsch", q: "Welcher Artikel passt zu 'Brücke'?", options: ["der", "die", "das"], answer: 1, hint: "Sag es laut: ___ Brücke." },
    { subject: "deutsch", q: "Was ist das Gegenteil von 'reich'?", options: ["teuer", "arm", "voll"], answer: 1, hint: "Wenn jemand kaum Gold hat." },
    { subject: "deutsch", q: "Welches Wort ist ein Adjektiv (Wiewort)?", options: ["schnell", "Wald", "rennen"], answer: 0, hint: "Wie läuft Robin?" },
    { subject: "deutsch", q: "Wie heißt die Mehrzahl von 'die Maus'?", options: ["die Mause", "die Mäuse", "die Mäusen"], answer: 1, hint: "Eine Maus, zwei ..." },
    { subject: "deutsch", q: "Welches Wort gehört NICHT in die Reihe?", options: ["Hund", "Katze", "Tisch"], answer: 2, hint: "Zwei davon sind Tiere." },
    { subject: "deutsch", q: "Wie schreibt man richtig?", options: ["der Baum", "der baum", "der Bäum"], answer: 0, hint: "Nomen werden immer großgeschrieben." },
    { subject: "deutsch", q: "Was ist das Gegenteil von 'leise'?", options: ["ruhig", "laut", "klein"], answer: 1, hint: "Wenn man ruft oder trommelt." },
    { subject: "deutsch", q: "Welcher Artikel passt zu 'Münze'?", options: ["der", "die", "das"], answer: 1, hint: "___ Münze glänzt." },
    { subject: "deutsch", q: "Wie heißt die Mehrzahl von 'das Haus'?", options: ["die Hause", "die Häuser", "die Hausen"], answer: 1, hint: "Im Dorf stehen viele ..." },
    { subject: "deutsch", q: "Welches Wort reimt sich auf 'Nacht'?", options: ["Wacht", "Tag", "Stern"], answer: 0, hint: "Hör auf das Ende: -acht." },
    { subject: "deutsch", q: "Was ist ein Tunwort (Verb)?", options: ["teilen", "Bogen", "tapfer"], answer: 0, hint: "Robin tut es mit dem Gold." },

    // --- MATHE (15) ---
    { subject: "mathe", q: "Wie viel ist 14 + 7?", options: ["20", "21", "22"], answer: 1, hint: "14 + 6 = 20, plus 1." },
    { subject: "mathe", q: "Wie viel ist 2 × 5?", options: ["7", "10", "15"], answer: 1, hint: "5 + 5 = ..." },
    { subject: "mathe", q: "3 Äpfel kosten zusammen 6 Münzen. Wie viel kostet 1 Apfel?", options: ["1", "2", "3"], answer: 1, hint: "Teile 6 durch 3." },
    { subject: "mathe", q: "Wie viel ist 30 - 12?", options: ["18", "20", "22"], answer: 0, hint: "30 - 10 = 20, dann noch 2 weg." },
    { subject: "mathe", q: "Wie viel ist 4 × 10?", options: ["14", "40", "44"], answer: 1, hint: "Vier Zehner sind ..." },
    { subject: "mathe", q: "Wie viel ist 5 × 5?", options: ["20", "25", "30"], answer: 1, hint: "Die 5er-Reihe: 5, 10, 15, 20, ..." },
    { subject: "mathe", q: "Wie viel ist 24 + 8?", options: ["31", "32", "34"], answer: 1, hint: "24 + 6 = 30, plus 2." },
    { subject: "mathe", q: "Wie viel ist 50 - 15?", options: ["35", "40", "45"], answer: 0, hint: "50 - 10 = 40, minus 5." },
    { subject: "mathe", q: "Wie viel ist 2 × 8?", options: ["14", "16", "18"], answer: 1, hint: "Das Doppelte von 8." },
    { subject: "mathe", q: "Wie viel ist die Hälfte von 18?", options: ["8", "9", "10"], answer: 1, hint: "Welche Zahl plus sich selbst ergibt 18?" },
    { subject: "mathe", q: "Wie viel ist 10 × 7?", options: ["17", "70", "77"], answer: 1, hint: "Häng eine Null an die 7." },
    { subject: "mathe", q: "Wie viel ist 36 + 14?", options: ["40", "50", "60"], answer: 1, hint: "6 + 4 = 10, also ein voller Zehner." },
    { subject: "mathe", q: "Wie viel ist 60 - 20?", options: ["30", "40", "50"], answer: 1, hint: "Rechne 6 - 2." },
    { subject: "mathe", q: "Wie viel ist 5 × 6?", options: ["25", "30", "35"], answer: 1, hint: "6 mal die 5." },
    { subject: "mathe", q: "Welche Zahl fehlt: 12 + ___ = 20?", options: ["6", "8", "10"], answer: 1, hint: "Ergänze zum nächsten Zehner." },

    // --- SACHKUNDE (15) ---
    { subject: "sachkunde", q: "Wer mahlt im Dorf das Getreide zu Mehl?", options: ["Der Schmied", "Der Müller", "Der Wächter"], answer: 1, hint: "Er arbeitet in der Mühle." },
    { subject: "sachkunde", q: "Wer schmiedet Pfeilspitzen aus Metall?", options: ["Der Bäcker", "Der Schmied", "Der Hirte"], answer: 1, hint: "Er nutzt Hammer, Amboss und Feuer." },
    { subject: "sachkunde", q: "Welches Sinnesorgan braucht Robin beim Zielen?", options: ["Die Nase", "Die Augen", "Die Ohren"], answer: 1, hint: "Damit sieht er die Scheibe." },
    { subject: "sachkunde", q: "Was brauchen Pflanzen zum Wachsen?", options: ["Licht und Wasser", "Gold und Stein", "Musik"], answer: 0, hint: "Sonne und Regen helfen dabei." },
    { subject: "sachkunde", q: "Wo geht die Sonne morgens auf?", options: ["Im Osten", "Im Westen", "Im Norden"], answer: 0, hint: "Im Osten geht sie auf." },
    { subject: "sachkunde", q: "Wie viele Monate hat ein Jahr?", options: ["10", "12", "14"], answer: 1, hint: "Von Januar bis Dezember." },
    { subject: "sachkunde", q: "Wie viele Tage hat eine Woche?", options: ["5", "7", "10"], answer: 1, hint: "Montag bis Sonntag." },
    { subject: "sachkunde", q: "Was passiert mit Wasser, wenn es sehr kalt (unter 0 °C) wird?", options: ["Es gefriert zu Eis", "Es verdampft", "Es wird grün"], answer: 0, hint: "Im Winter kann man darauf rutschen." },
    { subject: "sachkunde", q: "Welches Tier hält im Winter Winterschlaf?", options: ["Der Igel", "Der Hund", "Die Ente"], answer: 0, hint: "Es hat Stacheln." },
    { subject: "sachkunde", q: "Wer backt im Dorf das frische Brot?", options: ["Der Bäcker", "Der Schuster", "Der Zimmermann"], answer: 0, hint: "Seine Arbeit duftet morgens gut." },
    { subject: "sachkunde", q: "Wie heißt der Planet, auf dem wir leben?", options: ["Mars", "Erde", "Sonne"], answer: 1, hint: "Er wird auch der blaue Planet genannt." },
    { subject: "sachkunde", q: "Was zieht ein Magnet an?", options: ["Holz", "Eisen", "Plastik"], answer: 1, hint: "Bestimmte Metalle." },
    { subject: "sachkunde", q: "Welcher Körperteil pumpt Blut durch unseren Körper?", options: ["Der Magen", "Das Herz", "Die Lunge"], answer: 1, hint: "Du fühlst es klopfen, wenn du rennst." },
    { subject: "sachkunde", q: "Aus welchem Tierprodukt macht man Käse?", options: ["Aus Milch", "Aus Eiern", "Aus Wolle"], answer: 0, hint: "Die gibt uns oft die Kuh." },
    { subject: "sachkunde", q: "Was ist ein Nadelbaum?", options: ["Die Tanne", "Die Eiche", "Die Buche"], answer: 0, hint: "Er bleibt auch im Winter grün." }
  ],

  // ==========================================================
  // 3. KLASSE (45 Fragen: 15 Deutsch, 15 Mathe, 15 Sachkunde)
  // ==========================================================
  3: [
    // --- DEUTSCH (15) ---
    { subject: "deutsch", q: "Wie schreibt man das Wort richtig?", options: ["die Brükke", "die Brücke", "die Brüke"], answer: 1, hint: "Nach kurzem 'ü' steht oft 'ck'." },
    { subject: "deutsch", q: "Welches Satzzeichen steht am Ende einer Frage?", options: [".", "!", "?"], answer: 2, hint: "Wo geht es zum Schloss___" },
    { subject: "deutsch", q: "Was ist ein Adjektiv (Wiewort)?", options: ["Burg", "laufen", "tapfer"], answer: 2, hint: "Wie ist Robin Hood?" },
    { subject: "deutsch", q: "Wie heißt die Grundform von 'er lief'?", options: ["laufen", "liefen", "laufend"], answer: 0, hint: "Was macht man mit den Beinen?" },
    { subject: "deutsch", q: "Welche Schreibweise ist richtig?", options: ["der Schif", "das Ziel", "der Zil"], answer: 1, hint: "Das 'i' klingt lang – also 'ie'." },
    { subject: "deutsch", q: "Welches Wort wird mit 'tz' geschrieben?", options: ["Schatz", "Platz", "Beide"], answer: 2, hint: "Sprich beide laut: kurzes 'a'." },
    { subject: "deutsch", q: "Wie heißt die 1. Vergangenheit (Präteritum) von 'sehen'?", options: ["er sehte", "er sah", "er gesehen"], answer: 1, hint: "Gestern ___ Robin den Sheriff." },
    { subject: "deutsch", q: "Welches Wort gehört zur Wortfamilie 'fahren'?", options: ["Fahrrad", "Faden", "Farbe"], answer: 0, hint: "Es hat dieselbe Bedeutung im Kern." },
    { subject: "deutsch", q: "Welcher Satz ist ein Ausrufesatz?", options: ["Pass auf!", "Wo bist du?", "Der Baum ist groß."], answer: 0, hint: "Er endet mit einem Ausrufezeichen." },
    { subject: "deutsch", q: "Wie schreibt man das Wort richtig?", options: ["der Fater", "der Vater", "der Wader"], answer: 1, hint: "Mit dem Buchstaben 'V'." },
    { subject: "deutsch", q: "Was ist die Steigerung von 'stark'?", options: ["starker", "stärker", "am starkesten"], answer: 1, hint: "Der Umlaut ändert sich: a -> ä." },
    { subject: "deutsch", q: "Welche Endung passt zu 'Freund___' (Nomen)?", options: ["-schaft", "-lich", "-bar"], answer: 0, hint: "Die ___ verbindet Robin und Little John." },
    { subject: "deutsch", q: "Wie schreibt man richtig?", options: ["diene", "bienen", "Bienen"], answer: 2, hint: "Nomen groß, langes 'ie'." },
    { subject: "deutsch", q: "Was ist ein zusammengesetztes Nomen?", options: ["Baumhaus", "laufen", "fröhlich"], answer: 0, hint: "Es besteht aus zwei Hauptwörtern." },
    { subject: "deutsch", q: "Welches Wort schreibt man mit 'ß'?", options: ["Straße", "Kasse", "Tasse"], answer: 0, hint: "Nach einem langen 'a'." },

    // --- MATHE (15) ---
    { subject: "mathe", q: "Robin verteilt 24 Münzen auf 4 Familien. Wie viele bekommt jede?", options: ["5", "6", "7"], answer: 1, hint: "Rechne 24 : 4." },
    { subject: "mathe", q: "Wie viel ist 7 × 8?", options: ["54", "56", "64"], answer: 1, hint: "Eselsbrücke: 5, 6, 7, 8 -> 56 = 7 × 8." },
    { subject: "mathe", q: "Ein Bogen kostet 120, ein Köcher 80 Münzen. Zusammen?", options: ["190", "200", "210"], answer: 1, hint: "120 + 80 = ..." },
    { subject: "mathe", q: "Wie viel ist 9 × 6?", options: ["45", "54", "63"], answer: 1, hint: "10 × 6 minus 6." },
    { subject: "mathe", q: "Wie viele Minuten hat eine halbe Stunde?", options: ["15", "30", "60"], answer: 1, hint: "Eine ganze Stunde hat 60 Minuten." },
    { subject: "mathe", q: "Wie viel ist 6 × 7?", options: ["40", "42", "48"], answer: 1, hint: "6 × 6 = 36, plus 6." },
    { subject: "mathe", q: "Wie viel ist 48 : 6?", options: ["6", "7", "8"], answer: 2, hint: "6 × ? = 48." },
    { subject: "mathe", q: "Wie viele Cent sind 2 Euro?", options: ["20", "100", "200"], answer: 2, hint: "1 Euro hat 100 Cent." },
    { subject: "mathe", q: "Wie viel ist 350 + 150?", options: ["400", "500", "600"], answer: 1, hint: "300 + 100 = 400, 50 + 50 = 100." },
    { subject: "mathe", q: "Wie viel ist 8 × 8?", options: ["56", "64", "72"], answer: 1, hint: "Eine Quadratzahl." },
    { subject: "mathe", q: "Wie viel ist 1000 - 250?", options: ["650", "750", "850"], answer: 1, hint: "Zieh erst 200, dann 50 ab." },
    { subject: "mathe", q: "Wie viele Tage hat der Januar?", options: ["28", "30", "31"], answer: 2, hint: "Der erste Knöchel auf der Faust." },
    { subject: "mathe", q: "Wie viel ist 9 × 9?", options: ["72", "81", "90"], answer: 1, hint: "90 - 9 = ..." },
    { subject: "mathe", q: "Wie viel ist 63 : 7?", options: ["7", "8", "9"], answer: 2, hint: "7 × ? = 63." },
    { subject: "mathe", q: "Wie viele Millimeter sind 1 Zentimeter?", options: ["10 mm", "100 mm", "1000 mm"], answer: 0, hint: "Schau auf ein Lineal." },

    // --- SACHKUNDE (15) ---
    { subject: "sachkunde", q: "Wofür diente ein Burggraben im Mittelalter?", options: ["Schutz vor Angreifern", "Als Blumenbeet", "Für Schiffe"], answer: 0, hint: "Mit Wasser war die Mauer schwer zu erreichen." },
    { subject: "sachkunde", q: "Wie nennt man die Zacken oben auf einer Burgmauer?", options: ["Zinnen", "Tore", "Säulen"], answer: 0, hint: "Dahinter schützten sich die Wächter." },
    { subject: "sachkunde", q: "Wohin zeigt die rote Spitze einer Kompassnadel?", options: ["Immer nach Norden", "Immer nach Süden", "Zur Sonne"], answer: 0, hint: "Sie hilft bei der Orientierung." },
    { subject: "sachkunde", q: "Womit beleuchtete man im Mittelalter dunkle Burgen?", options: ["Taschenlampen", "Fackeln und Kerzen", "LEDs"], answer: 1, hint: "Strom gab es damals noch nicht." },
    { subject: "sachkunde", q: "Welches Metall wurde oft für Rüstungen genutzt?", options: ["Eisen", "Gold", "Plastik"], answer: 0, hint: "Sehr hart und stabil." },
    { subject: "sachkunde", q: "Wie viele Himmelsrichtungen gibt es als Hauptrichtungen?", options: ["2", "4", "6"], answer: 1, hint: "Norden, Osten, Süden, Westen." },
    { subject: "sachkunde", q: "Welches Tier ist ein Säugetier?", options: ["Die Fledermaus", "Der Adler", "Die Forelle"], answer: 0, hint: "Es säugt seine Jungen mit Milch." },
    { subject: "sachkunde", q: "Was ist ein Schaltjahr?", options: ["Ein Jahr mit 366 Tagen", "Ein Jahr ohne Winter", "Ein Jahr mit 10 Monaten"], answer: 0, hint: "Der Februar hat dann 29 Tage." },
    { subject: "sachkunde", q: "Wofür braucht man im Mittelalter eine Zugbrücke?", options: ["Um Angreifer auszusperren", "Für Schiffe", "Als Rutsche"], answer: 0, hint: "Man konnte sie hochziehen." },
    { subject: "sachkunde", q: "Wie heißt der höchste Turm einer mittelalterlichen Burg?", options: ["Bergfried", "Kirchturm", "Leuchtturm"], answer: 0, hint: "Dorthin zogen sich die Verteidiger zurück." },
    { subject: "sachkunde", q: "Welches Organ nutzen Fische zum Atmen unter Wasser?", options: ["Kiemen", "Lungen", "Ohren"], answer: 0, hint: "Sie liegen seitlich hinter dem Kopf." },
    { subject: "sachkunde", q: "Was ist die Hauptaufgabe der Feuerwehr?", options: ["Löschen, Retten, Bergen, Schützen", "Nur Straßen bauen", "Briefe austragen"], answer: 0, hint: "Sie hilft bei Bränden und Unfällen." },
    { subject: "sachkunde", q: "Welche Notrufnummer gilt in ganz Europa für Feuerwehr & Rettung?", options: ["110", "112", "118"], answer: 1, hint: "Die europaweite Notrufnummer." },
    { subject: "sachkunde", q: "Was entsteht, wenn Wasser kocht und zu Gas wird?", options: ["Wasserdampf", "Eis", "Schnee"], answer: 0, hint: "Er steigt über dem Topf auf." },
    { subject: "sachkunde", q: "Welcher Fluss fließt durch Berlin?", options: ["Die Elbe", "Die Spree", "Der Rhein"], answer: 1, hint: "Sie fließt direkt am Reichstag vorbei." }
  ],

  // ==========================================================
  // 4. KLASSE (45 Fragen: 15 Deutsch, 15 Mathe, 15 Sachkunde)
  // ==========================================================
  4: [
    // --- DEUTSCH (15) ---
    { subject: "deutsch", q: "Wie lautet der Superlativ von 'mutig'?", options: ["mutiger", "am mutigsten", "sehr mutig"], answer: 1, hint: "mutig – mutiger – ..." },
    { subject: "deutsch", q: "Welche Zeitform ist: 'Robin half dem Dorf.'?", options: ["Präsens", "Präteritum", "Futur"], answer: 1, hint: "Die 1. Vergangenheit." },
    { subject: "deutsch", q: "Was gehört zur Wortfamilie 'schützen'?", options: ["Schutz", "Schatz", "Schnur"], answer: 0, hint: "Gleicher Wortstamm." },
    { subject: "deutsch", q: "Was ist ein Synonym für 'gerecht'?", options: ["fair", "gemein", "vorsichtig"], answer: 0, hint: "Niemand wird benachteiligt." },
    { subject: "deutsch", q: "Was ist das Subjekt in: 'Der mutige Robin schießt den Pfeil.'?", options: ["Der mutige Robin", "schießt", "den Pfeil"], answer: 0, hint: "Frage: Wer oder was schießt?" },
    { subject: "deutsch", q: "Was ist das Prädikat in: 'Die Wache schläft tief.'?", options: ["Die Wache", "schläft", "tief"], answer: 1, hint: "Frage: Was tut sie?" },
    { subject: "deutsch", q: "Welche Zeitform ist: 'Morgen wird Robin gewinnen.'?", options: ["Präsens", "Perfekt", "Futur"], answer: 2, hint: "Es passiert in der Zukunft." },
    { subject: "deutsch", q: "Wie heißt die wörtliche Rede richtig eingeleitet?", options: ["Robin ruft: „Kommt her!“", "Robin ruft, kommt her!", "Robin ruft „kommt her“."], answer: 0, hint: "Mit Doppelpunkt und Anführungszeichen." },
    { subject: "deutsch", q: "Welches Wort ist eine Konjunktion (Bindewort)?", options: ["weil", "Burg", "schnell"], answer: 0, hint: "Es verbindet zwei Sätze." },
    { subject: "deutsch", q: "Was ist das Gegenteil von 'geizig'?", options: ["großzügig", "reich", "klug"], answer: 0, hint: "Robin gibt gerne ab." },
    { subject: "deutsch", q: "In welchem Fall (Kasus) steht 'des Königs'?", options: ["Nominativ", "Genitiv", "Akkusativ"], answer: 1, hint: "Frage: Wessen Krone?" },
    { subject: "deutsch", q: "Welches Wort wird mit 'h' als Dehnungs-h geschrieben?", options: ["Fahren", "Tor", "Bogen"], answer: 0, hint: "Das 'h' macht das 'a' lang." },
    { subject: "deutsch", q: "Was bedeutet die Vorsilbe 'un-' in 'ungerecht'?", options: ["Das Gegenteil", "Sehr viel", "Noch einmal"], answer: 0, hint: "Prinz John ist das Gegenteil von gerecht." },
    { subject: "deutsch", q: "Wie heißt das Perfekt von 'schreiben'?", options: ["er schrieb", "er hat geschrieben", "er wird schreiben"], answer: 1, hint: "Die 2. Vergangenheit mit 'haben'." },
    { subject: "deutsch", q: "Welcher Satz enthält eine Vergleichsform (Komparativ)?", options: ["Robin ist schneller als der Sheriff.", "Robin ist schnell.", "Robin ist am schnellsten."], answer: 0, hint: "Mit dem Wort 'als'." },

    // --- MATHE (15) ---
    { subject: "mathe", q: "Robin verteilt 36 Münzen auf 5 Säcke. Wie viel Rest bleibt?", options: ["0 Rest", "1 Rest", "2 Rest"], answer: 1, hint: "5 × 7 = 35." },
    { subject: "mathe", q: "Eine Mauer ist 15 m lang und 4 m hoch. Fläche?", options: ["38 m²", "60 m²", "19 m²"], answer: 1, hint: "15 × 4." },
    { subject: "mathe", q: "Wie viel ist 450 + 275?", options: ["715", "725", "735"], answer: 1, hint: "450 + 250 = 700, plus 25." },
    { subject: "mathe", q: "Der Turm ist 1200 cm hoch. Wie viele Meter sind das?", options: ["12 m", "120 m", "1,2 m"], answer: 0, hint: "1 m = 100 cm." },
    { subject: "mathe", q: "Was ist ein Viertel von 100 Münzen?", options: ["20", "25", "50"], answer: 1, hint: "Teile 100 durch 4." },
    { subject: "mathe", q: "Wie viel ist 12 × 12?", options: ["124", "144", "164"], answer: 1, hint: "12 × 10 = 120, plus 24." },
    { subject: "mathe", q: "Wie viel ist 1000 : 4?", options: ["200", "250", "500"], answer: 1, hint: "Die Hälfte von 500." },
    { subject: "mathe", q: "Ein Rechteck ist 8 m lang und 5 m breit. Wie groß ist der Umfang?", options: ["13 m", "26 m", "40 m"], answer: 1, hint: "Alle 4 Seiten zusammenzählen: 8+5+8+5." },
    { subject: "mathe", q: "Wie viele Gramm sind 2 Kilogramm?", options: ["200 g", "2000 g", "20000 g"], answer: 1, hint: "1 kg = 1000 g." },
    { subject: "mathe", q: "Wie viel ist 3.400 + 1.600?", options: ["4.000", "5.000", "6.000"], answer: 1, hint: "400 + 600 = 1000." },
    { subject: "mathe", q: "Punkt vor Strich: Wie viel ist 4 + 3 × 5?", options: ["19", "35", "20"], answer: 0, hint: "Erst 3 × 5 = 15, dann + 4." },
    { subject: "mathe", q: "Wie viel ist die Hälfte von 1.500?", options: ["650", "750", "850"], answer: 1, hint: "Die Hälfte von 1400 ist 700, plus 50." },
    { subject: "mathe", q: "Wie viele Sekunden hat eine Minute?", options: ["30", "60", "100"], answer: 1, hint: "Genau so viele wie Minuten in einer Stunde." },
    { subject: "mathe", q: "Wie viel ist 72 : 9?", options: ["7", "8", "9"], answer: 1, hint: "9 × ? = 72." },
    { subject: "mathe", q: "Wie viele Liter sind 5 Halbliter-Flaschen?", options: ["2 Liter", "2,5 Liter", "3 Liter"], answer: 1, hint: "5 × 0,5 = ..." },

    // --- SACHKUNDE (15) ---
    { subject: "sachkunde", q: "Wie nennt man das Zeitalter von Burgen und Rittern?", options: ["Steinzeit", "Mittelalter", "Neuzeit"], answer: 1, hint: "Zwischen Antike und Neuzeit." },
    { subject: "sachkunde", q: "Welches Gas nehmen Bäume auf, um Sauerstoff zu bilden?", options: ["CO₂", "Helium", "Eisen"], answer: 0, hint: "Das atmen wir aus." },
    { subject: "sachkunde", q: "Wie viele Bundesländer hat Deutschland?", options: ["12", "16", "20"], answer: 1, hint: "Darunter Berlin, Bayern und NRW." },
    { subject: "sachkunde", q: "Was ist eine Sage?", options: ["Eine überlieferte Erzählung", "Ein Mathebuch", "Eine Karte"], answer: 0, hint: "Wie die Geschichte von Robin Hood." },
    { subject: "sachkunde", q: "Wofür sind Steuern eigentlich gedacht?", options: ["Gemeinsame Aufgaben wie Schulen & Straßen", "Nur für den König", "Strafe für Kinder"], answer: 0, hint: "Damit alle etwas davon haben." },
    { subject: "sachkunde", q: "Was ist eine Demokratie?", options: ["Das Volk wählt seine Vertreter", "Ein einzelner König bestimmt alles", "Es gibt keine Gesetze"], answer: 0, hint: "Volksherrschaft." },
    { subject: "sachkunde", q: "Welcher Kontinent ist der flächenmäßig größte?", options: ["Europa", "Asien", "Afrika"], answer: 1, hint: "Dort liegen z. B. China und Indien." },
    { subject: "sachkunde", q: "Wie heißt die Hauptstadt von Großbritannien?", options: ["London", "Paris", "Dublin"], answer: 0, hint: "Robin Hood stammt aus England." },
    { subject: "sachkunde", q: "Was wandert im Wasserkreislauf vom Meer in die Wolken?", options: ["Verdunstetes Wasser", "Salz", "Sand"], answer: 0, hint: "Die Sonne erwärmt das Wasser." },
    { subject: "sachkunde", q: "Welches Organ steuert alle unsere Gedanken und Bewegungen?", options: ["Das Gehirn", "Die Leber", "Der Magen"], answer: 0, hint: "Es liegt geschützt im Schädel." },
    { subject: "sachkunde", q: "Wie nennt man Energie aus Sonne, Wind und Wasser?", options: ["Erneuerbare Energie", "Fossile Energie", "Atomenergie"], answer: 0, hint: "Sie gehen nicht aus und sind klimafreundlich." },
    { subject: "sachkunde", q: "Welcher Ozean liegt zwischen Europa und Amerika?", options: ["Pazifik", "Atlantik", "Indischer Ozean"], answer: 1, hint: "Man spricht oft von ihm als dem großen Teich." },
    { subject: "sachkunde", q: "Wozu diente im Mittelalter eine Zunft?", options: ["Zusammenschluss von Handwerkern", "Eine Art Burg", "Ein Geldstück"], answer: 0, hint: "Sie regelte Preise und Ausbildung." },
    { subject: "sachkunde", q: "Was dreht sich um die Sonne?", options: ["Die Erde", "Nur der Mond", "Der Nordpol"], answer: 0, hint: "Sie braucht dafür 365 Tage." },
    { subject: "sachkunde", q: "Wie nennt man die drei Aggregatzustände von Wasser?", options: ["fest, flüssig, gasförmig", "kalt, warm, heiß", "süß, sauer, salzig"], answer: 0, hint: "Eis, Wasser und Dampf." }
  ]
};

// ==========================================================
// DYNAMISCHER MATHE-GENERATOR (für Schießübung & Gold-Verteilen)
// ==========================================================
window.generateMathTask = function (grade) {
  let a, b, op, answer;

  if (grade === 1) {
    a = Math.floor(Math.random() * 5) + 1;
    b = Math.floor(Math.random() * 5) + 1;
    op = "+";
    answer = a + b;
  } else if (grade === 2) {
    a = Math.floor(Math.random() * 10) + 1;
    b = [2, 5, 10][Math.floor(Math.random() * 3)];
    op = "×";
    answer = a * b;
  } else if (grade === 3) {
    a = Math.floor(Math.random() * 8) + 2;
    b = Math.floor(Math.random() * 8) + 2;
    op = "×";
    answer = a * b;
  } else {
    a = Math.floor(Math.random() * 80) + 20;
    b = Math.floor(Math.random() * 40) + 10;
    op = "-";
    answer = a - b;
  }

  return {
    subject: "mathe",
    q: `${a} ${op} ${b} = ?`,
    answer: answer
  };
};