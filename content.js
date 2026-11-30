const topics = [
  "Himmelsrichtungen",
  "Karten & Suchgitter",
  "Maßstab",
  "Atlas",
  "Gradnetz",
  "Bundesländer",
  "Nachbarländer"
];

const states = [
  ["Baden-Württemberg","Stuttgart"],
  ["Bayern","München"],
  ["Berlin","Berlin"],
  ["Brandenburg","Potsdam"],
  ["Bremen","Bremen"],
  ["Hamburg","Hamburg"],
  ["Hessen","Wiesbaden"],
  ["Mecklenburg-Vorpommern","Schwerin"],
  ["Niedersachsen","Hannover"],
  ["Nordrhein-Westfalen","Düsseldorf"],
  ["Rheinland-Pfalz","Mainz"],
  ["Saarland","Saarbrücken"],
  ["Sachsen","Dresden"],
  ["Sachsen-Anhalt","Magdeburg"],
  ["Schleswig-Holstein","Kiel"],
  ["Thüringen","Erfurt"]
];

const neighbors = [
  ["Dänemark","Kopenhagen","Norden"],
  ["Polen","Warschau","Osten"],
  ["Tschechien","Prag","Südosten"],
  ["Österreich","Wien","Südosten"],
  ["Schweiz","Bern","Süden"],
  ["Frankreich","Paris","Südwesten"],
  ["Luxemburg","Luxemburg","Westen"],
  ["Belgien","Brüssel","Westen"],
  ["Niederlande","Amsterdam","Nordwesten"]
];

const lessons = [
  {
    memorize: ['Haupthimmelsrichtungen im Uhrzeigersinn: Norden (N), Osten (O), Süden (S), Westen (W). Merksatz: Nie Ohne Seife Waschen.', 'Nebenhimmelsrichtungen: Nordosten (NO), Südosten (SO), Südwesten (SW), Nordwesten (NW).'],
    apply: 'Auf einer Karte die Richtung von einem Ort zu einem anderen bestimmen.',
    explanation: 'Schau zuerst auf die Kompassrose oder den Nordpfeil. Wenn Norden oben ist, liegt Osten rechts, Süden unten und Westen links. Die Nebenrichtungen liegen dazwischen. Beginne beim Ausgangsort und schau, wohin du gehen müsstest.',
    example: 'Die Burg liegt direkt über dem Dorf. Bei Norden oben liegt die Burg nördlich vom Dorf. Läge sie oben rechts, wäre es Nordosten.'
  },
  {
    memorize: ['Sechs Kartenelemente: Titel, Legende, Maßstab, Maßstabsleiste, Suchgitter und Gradnetz-Angaben (Koordinaten).', 'Aufgabe der Legende: Sie erklärt Zeichen, Farben und Symbole der Karte.'],
    apply: 'Das Planquadrat eines Ortes bestimmen und einen Ort anhand eines Planquadrats finden.',
    explanation: 'Der Titel nennt das Kartenthema. Maßstab und Maßstabsleiste helfen, echte Entfernungen abzulesen. Das Suchgitter teilt diese Beispielkarte in Spalten mit Buchstaben und Zeilen mit Zahlen. Gradnetz-Angaben nutzen geografische Breite und Länge.',
    example: 'Das Dorf liegt in Spalte B und Zeile 2. Schreibe zuerst den Buchstaben, dann die Zahl: B2.'
  },
  {
    memorize: ['Ein Maßstab zeigt, wie stark die Wirklichkeit auf der Karte verkleinert ist.', '1 : 100.000 bedeutet: 1 cm auf der Karte entspricht 100.000 cm in Wirklichkeit, also 1 km.'],
    apply: 'Kartenstrecken in Zentimetern messen, mit der Maßstabszahl multiplizieren und das Ergebnis in Meter oder Kilometer umrechnen.',
    explanation: '1. Miss die Strecke auf der Karte in Zentimetern. 2. Multipliziere die gemessenen Zentimeter mit der Zahl hinter dem Doppelpunkt. Das Ergebnis ist in Zentimetern. 3. Teile durch 100 für Meter oder durch 100.000 für Kilometer.',
    example: '4 cm auf einer Karte im Maßstab 1 : 50.000: 4 × 50.000 = 200.000 cm = 2.000 m = 2 km.'
  },
  {
    memorize: ['Inhaltsverzeichnis: Karten sind nach Themen und Regionen geordnet.', 'Register: Ortsnamen stehen alphabetisch. Daneben stehen die Seite und oft ein Planquadrat.'],
    apply: 'Entscheiden, wo du nachschlägst, und den gefundenen Eintrag im Atlas nutzen.',
    explanation: 'Suchst du eine Karte zu einem Thema oder einer Region, beginne im Inhaltsverzeichnis. Suchst du einen bestimmten Ort, beginne im Register und schlage danach die angegebene Seite auf.',
    example: 'Für „Europas Klima“ nutzt du das Inhaltsverzeichnis. Ein beispielhafter Registereintrag „Usingen 24 C3“ führt dich auf Seite 24 zum Planquadrat C3.'
  },
  {
    memorize: ['Äquator = 0° Breite, Nordpol = 90° N, Südpol = 90° S, Nullmeridian = 0° Länge.', 'Die Breitenspanne beträgt 180° (90° nach Norden und 90° nach Süden). Die Längenspanne beträgt 360° (180° nach Osten und 180° nach Westen).', 'Der Äquator ist der längste Breitenkreis. Breitenkreise werden zu den Polen kürzer. Alle Meridiane sind gleich lang und verlaufen von Pol zu Pol.', 'Koordinaten in der Reihenfolge Breite, dann Länge angeben.'],
    apply: 'Nordpol, Südpol, Äquator und Nullmeridian in einer Abbildung beschriften. Die Koordinaten einer Stadt ablesen und zu gegebenen Koordinaten eine Stadt finden.',
    explanation: 'Die Breite wird vom Äquator nach Norden oder Süden gemessen. Die Länge wird vom Nullmeridian nach Osten oder Westen gemessen. Um eine Stadt zu finden, folge dem Breitenkreis und dem Meridian bis zu ihrem Schnittpunkt.',
    example: 'Usingen liegt etwa bei 50,3° N und 8,5° O. Auf deiner Checkliste steht als grobe Angabe 50° N / 8° O. Die erste Zahl beschreibt die Lage nördlich des Äquators, die zweite die Lage östlich des Nullmeridians.'
  },
  {
    memorize: ['Alle 16 Bundesländer und ihre Landeshauptstädte. Lerne die vollständige Liste unten als Paare.'],
    apply: 'Zu einem Bundesland die Landeshauptstadt nennen. Nutze die Karte, um dir die Bundesländer einzuprägen.',
    explanation: 'Die Landeshauptstadt ist der Sitz der Landesregierung. Bei den Stadtstaaten Berlin, Bremen und Hamburg heißen Bundesland und Hauptstadt gleich.',
    example: 'Hessen → Wiesbaden. Decke zum Lernen die rechte Spalte der Tabelle ab und sag die Hauptstadt laut, bevor du nachsiehst.'
  },
  {
    memorize: ['Alle neun Nachbarländer Deutschlands mit ihren Hauptstädten. Lerne auch ihre ungefähre Lage zu Deutschland aus der Tabelle unten.'],
    apply: 'Die neun Nachbarländer auf der Karte zeigen und ihre Lage mit Himmelsrichtungen beschreiben.',
    explanation: 'Beginne bei Deutschland. Gehe auf der Karte im Uhrzeigersinn um die Grenze, vom Norden über den Osten und Süden wieder nach Westen. So kannst du die Nachbarländer der Reihe nach abrufen.',
    example: 'Dänemark liegt nördlich von Deutschland, seine Hauptstadt ist Kopenhagen. Polen liegt östlich von Deutschland, seine Hauptstadt ist Warschau.'
  }
];

const bank = [
  {"t":0,"q":"Welche Richtung liegt zwischen Norden und Osten?","a":"Nordosten","wrong":["Nordwesten","Südosten","Südwesten"]},
  {"t":0,"q":"Welche Richtung liegt gegenüber von Westen?","a":"Osten","wrong":["Norden","Süden","Nordwesten"]},
  {"t":1,"q":"Was erklärt die Legende?","a":"Zeichen, Farben und Symbole","wrong":["Entfernungen","Koordinaten","Kartentitel"]},
  {"t":1,"q":"Welcher Bestandteil zeigt die Verkleinerung?","a":"Maßstab","wrong":["Titel","Register","Suchgitter"]},
  {"t":1,"q":"Was hilft beim Finden eines Planquadrats?","a":"Suchgitter","wrong":["Maßstabsleiste","Titel","Legende"]},
  {"t":1,"q":"Spalte C, Zeile 2: Welches Planquadrat?","a":"C2","wrong":["B3","C3","A2"]},
  {"t":1,"q":"Was zeigt eine Maßstabsleiste?","a":"Entfernungen grafisch","wrong":["Ortsnamen alphabetisch","Himmelsrichtungen","Höhenfarben"]},
  {"t":3,"q":"Wo suchst du Madrid alphabetisch?","a":"Register","wrong":["Inhaltsverzeichnis","Legende","Maßstabsleiste"]},
  {"t":3,"q":"Wo suchst du eine Karte zum Thema Klima?","a":"Inhaltsverzeichnis","wrong":["Register","Suchgitter","Gradnetz"]},
  {"t":4,"q":"Welcher Breitenkreis ist am längsten?","a":"Äquator","wrong":["60° N","30° S","80° N"]},
  {"t":4,"q":"Wo liegt der Nullmeridian?","a":"0° Länge","wrong":["90° N","180° O","0° Breite"]},
  {"t":4,"q":"Wie groß ist die gesamte Längenspanne?","a":"360°","wrong":["180°","90°","270°"]},
  {"t":4,"q":"Wie groß ist die gesamte Breitenspanne?","a":"180°","wrong":["360°","90°","270°"]},
  {"t":4,"q":"Wie verlaufen Meridiane?","a":"Von Pol zu Pol","wrong":["Parallel zum Äquator","Nur auf der Nordhalbkugel","Von West nach Ost"]},
  {"t":4,"q":"Welche Angabe kommt zuerst?","a":"Breite","wrong":["Länge","Höhe","Maßstab"]},
  {"t":4,"q":"Welche Koordinaten liegen südlich des Äquators?","a":"30° S / 20° O","wrong":["30° N / 20° O","0° / 20° W","60° N / 10° W"]},
  {"t":4,"q":"Wo liegt der Nordpol?","a":"90° N","wrong":["90° S","0° N","180° O"]},
  {"t":4,"q":"Wie verändern sich Breitenkreise zu den Polen?","a":"Sie werden kürzer","wrong":["Sie werden länger","Sie bleiben gleich lang","Sie werden zu Meridianen"]},
  {"t":5,"q":"Landeshauptstadt von Baden-Württemberg?","a":"Stuttgart","wrong":["Berlin","München","Hamburg"]},
  {"t":5,"q":"Landeshauptstadt von Bayern?","a":"München","wrong":["Hannover","Stuttgart","Berlin"]},
  {"t":5,"q":"Landeshauptstadt von Berlin?","a":"Berlin","wrong":["Schwerin","Hannover","Saarbrücken"]},
  {"t":5,"q":"Landeshauptstadt von Brandenburg?","a":"Potsdam","wrong":["Bremen","Dresden","Schwerin"]},
  {"t":5,"q":"Landeshauptstadt von Bremen?","a":"Bremen","wrong":["Wiesbaden","Stuttgart","Potsdam"]},
  {"t":5,"q":"Landeshauptstadt von Hamburg?","a":"Hamburg","wrong":["Berlin","München","Saarbrücken"]},
  {"t":5,"q":"Landeshauptstadt von Hessen?","a":"Wiesbaden","wrong":["Schwerin","Erfurt","München"]},
  {"t":5,"q":"Landeshauptstadt von Mecklenburg-Vorpommern?","a":"Schwerin","wrong":["Stuttgart","Hamburg","Hannover"]},
  {"t":5,"q":"Landeshauptstadt von Niedersachsen?","a":"Hannover","wrong":["Berlin","Mainz","Saarbrücken"]},
  {"t":5,"q":"Landeshauptstadt von Nordrhein-Westfalen?","a":"Düsseldorf","wrong":["München","Schwerin","Saarbrücken"]},
  {"t":5,"q":"Landeshauptstadt von Rheinland-Pfalz?","a":"Mainz","wrong":["München","Hannover","Saarbrücken"]},
  {"t":5,"q":"Landeshauptstadt von Saarland?","a":"Saarbrücken","wrong":["Wiesbaden","Potsdam","Kiel"]},
  {"t":5,"q":"Landeshauptstadt von Sachsen?","a":"Dresden","wrong":["Stuttgart","Düsseldorf","Hannover"]},
  {"t":5,"q":"Landeshauptstadt von Sachsen-Anhalt?","a":"Magdeburg","wrong":["Stuttgart","München","Hamburg"]},
  {"t":5,"q":"Landeshauptstadt von Schleswig-Holstein?","a":"Kiel","wrong":["Düsseldorf","Dresden","Stuttgart"]},
  {"t":5,"q":"Landeshauptstadt von Thüringen?","a":"Erfurt","wrong":["Saarbrücken","Kiel","Wiesbaden"]},
  {"t":6,"q":"Hauptstadt von Dänemark?","a":"Kopenhagen","wrong":["Warschau","Paris","Prag"]},
  {"t":6,"q":"Wo liegt Dänemark ungefähr von Deutschland aus?","a":"Norden","wrong":["Nordwesten","Osten","Südosten"]},
  {"t":6,"q":"Hauptstadt von Polen?","a":"Warschau","wrong":["Kopenhagen","Paris","Prag"]},
  {"t":6,"q":"Wo liegt Polen ungefähr von Deutschland aus?","a":"Osten","wrong":["Westen","Nordwesten","Süden"]},
  {"t":6,"q":"Hauptstadt von Tschechien?","a":"Prag","wrong":["Amsterdam","Warschau","Bern"]},
  {"t":6,"q":"Wo liegt Tschechien ungefähr von Deutschland aus?","a":"Südosten","wrong":["Norden","Südwesten","Westen"]},
  {"t":6,"q":"Hauptstadt von Österreich?","a":"Wien","wrong":["Brüssel","Kopenhagen","Bern"]},
  {"t":6,"q":"Wo liegt Österreich ungefähr von Deutschland aus?","a":"Südosten","wrong":["Norden","Osten","Süden"]},
  {"t":6,"q":"Hauptstadt von Schweiz?","a":"Bern","wrong":["Amsterdam","Prag","Luxemburg"]},
  {"t":6,"q":"Wo liegt Schweiz ungefähr von Deutschland aus?","a":"Süden","wrong":["Nordwesten","Westen","Südwesten"]},
  {"t":6,"q":"Hauptstadt von Frankreich?","a":"Paris","wrong":["Brüssel","Kopenhagen","Luxemburg"]},
  {"t":6,"q":"Wo liegt Frankreich ungefähr von Deutschland aus?","a":"Südwesten","wrong":["Nordwesten","Westen","Süden"]},
  {"t":6,"q":"Hauptstadt von Luxemburg?","a":"Luxemburg","wrong":["Brüssel","Prag","Warschau"]},
  {"t":6,"q":"Wo liegt Luxemburg ungefähr von Deutschland aus?","a":"Westen","wrong":["Norden","Osten","Süden"]},
  {"t":6,"q":"Hauptstadt von Belgien?","a":"Brüssel","wrong":["Wien","Paris","Bern"]},
  {"t":6,"q":"Wo liegt Belgien ungefähr von Deutschland aus?","a":"Westen","wrong":["Norden","Osten","Süden"]},
  {"t":6,"q":"Hauptstadt von Niederlande?","a":"Amsterdam","wrong":["Kopenhagen","Brüssel","Warschau"]},
  {"t":6,"q":"Wo liegt Niederlande ungefähr von Deutschland aus?","a":"Nordwesten","wrong":["Südwesten","Südosten","Westen"]},
  {"t":2,"q":"1 cm auf einer Karte 1 : 50.000: Wie viele km?","a":"0.5 km","wrong":["5 km","0.05 km","1 km"]},
  {"t":2,"q":"1 cm auf einer Karte 1 : 100.000: Wie viele km?","a":"1 km","wrong":["10 km","0.1 km","2 km"]},
  {"t":2,"q":"1 cm auf einer Karte 1 : 200.000: Wie viele km?","a":"2 km","wrong":["20 km","0.2 km","4 km"]},
  {"t":2,"q":"1 cm auf einer Karte 1 : 500.000: Wie viele km?","a":"5 km","wrong":["50 km","0.5 km","10 km"]},
  {"t":2,"q":"2 cm auf einer Karte 1 : 50.000: Wie viele km?","a":"1 km","wrong":["10 km","0.1 km","2 km"]},
  {"t":2,"q":"2 cm auf einer Karte 1 : 100.000: Wie viele km?","a":"2 km","wrong":["20 km","0.2 km","4 km"]},
  {"t":2,"q":"2 cm auf einer Karte 1 : 200.000: Wie viele km?","a":"4 km","wrong":["40 km","0.4 km","8 km"]},
  {"t":2,"q":"2 cm auf einer Karte 1 : 500.000: Wie viele km?","a":"10 km","wrong":["100 km","1 km","20 km"]},
  {"t":2,"q":"3 cm auf einer Karte 1 : 50.000: Wie viele km?","a":"1.5 km","wrong":["15 km","0.15 km","3 km"]},
  {"t":2,"q":"3 cm auf einer Karte 1 : 100.000: Wie viele km?","a":"3 km","wrong":["30 km","0.3 km","6 km"]},
  {"t":2,"q":"3 cm auf einer Karte 1 : 200.000: Wie viele km?","a":"6 km","wrong":["60 km","0.6 km","12 km"]},
  {"t":2,"q":"3 cm auf einer Karte 1 : 500.000: Wie viele km?","a":"15 km","wrong":["150 km","1.5 km","30 km"]},
  {"t":2,"q":"4 cm auf einer Karte 1 : 50.000: Wie viele km?","a":"2 km","wrong":["20 km","0.2 km","4 km"]},
  {"t":2,"q":"4 cm auf einer Karte 1 : 100.000: Wie viele km?","a":"4 km","wrong":["40 km","0.4 km","8 km"]},
  {"t":2,"q":"4 cm auf einer Karte 1 : 200.000: Wie viele km?","a":"8 km","wrong":["80 km","0.8 km","16 km"]},
  {"t":2,"q":"4 cm auf einer Karte 1 : 500.000: Wie viele km?","a":"20 km","wrong":["200 km","2 km","40 km"]},
  {"t":2,"q":"5 cm auf einer Karte 1 : 50.000: Wie viele km?","a":"2.5 km","wrong":["25 km","0.25 km","5 km"]},
  {"t":2,"q":"5 cm auf einer Karte 1 : 100.000: Wie viele km?","a":"5 km","wrong":["50 km","0.5 km","10 km"]},
  {"t":2,"q":"5 cm auf einer Karte 1 : 200.000: Wie viele km?","a":"10 km","wrong":["100 km","1 km","20 km"]},
  {"t":2,"q":"5 cm auf einer Karte 1 : 500.000: Wie viele km?","a":"25 km","wrong":["250 km","2.5 km","50 km"]},
  {"t":2,"q":"6 cm auf einer Karte 1 : 50.000: Wie viele km?","a":"3 km","wrong":["30 km","0.3 km","6 km"]},
  {"t":2,"q":"6 cm auf einer Karte 1 : 100.000: Wie viele km?","a":"6 km","wrong":["60 km","0.6 km","12 km"]},
  {"t":2,"q":"6 cm auf einer Karte 1 : 200.000: Wie viele km?","a":"12 km","wrong":["120 km","1.2 km","24 km"]},
  {"t":2,"q":"6 cm auf einer Karte 1 : 500.000: Wie viele km?","a":"30 km","wrong":["300 km","3 km","60 km"]},
  {"t":2,"q":"7 cm auf einer Karte 1 : 50.000: Wie viele km?","a":"3.5 km","wrong":["35 km","0.35 km","7 km"]},
  {"t":2,"q":"7 cm auf einer Karte 1 : 100.000: Wie viele km?","a":"7 km","wrong":["70 km","0.7 km","14 km"]},
  {"t":2,"q":"7 cm auf einer Karte 1 : 200.000: Wie viele km?","a":"14 km","wrong":["140 km","1.4 km","28 km"]},
  {"t":2,"q":"7 cm auf einer Karte 1 : 500.000: Wie viele km?","a":"35 km","wrong":["350 km","3.5 km","70 km"]},
  {"t":2,"q":"8 cm auf einer Karte 1 : 50.000: Wie viele km?","a":"4 km","wrong":["40 km","0.4 km","8 km"]},
  {"t":2,"q":"8 cm auf einer Karte 1 : 100.000: Wie viele km?","a":"8 km","wrong":["80 km","0.8 km","16 km"]},
  {"t":2,"q":"8 cm auf einer Karte 1 : 200.000: Wie viele km?","a":"16 km","wrong":["160 km","1.6 km","32 km"]},
  {"t":2,"q":"8 cm auf einer Karte 1 : 500.000: Wie viele km?","a":"40 km","wrong":["400 km","4 km","80 km"]}
];

const summaries = [
  'Kompassrose und Wegbeschreibungen',
  'Legende, Planquadrate und Kartenaufbau',
  'Von Zentimetern zu Kilometern',
  'Im Register und Inhaltsverzeichnis suchen',
  'Breitenkreise, Meridiane und Städte finden',
  'Alle 16 Länder und ihre Hauptstädte',
  'Neun Länder, ihre Hauptstädte und ihre Lage'
];
const countryCodes = ['DNK','POL','CZE','AUT','CHE','FRA','LUX','BEL','NLD'];
const cities = [
  ['Usingen',50.34,8.54,'ca. 50° N / 8° O laut Checkliste'],
  ['London',51.51,-0.13,'ca. 52° N / 0°'],
  ['Kairo',30.04,31.24,'ca. 30° N / 31° O'],
  ['New York',40.71,-74,'ca. 41° N / 74° W'],
  ['Sydney',-33.87,151.21,'ca. 34° S / 151° O'],
  ['Kapstadt',-33.92,18.42,'ca. 34° S / 18° O'],
  ['Buenos Aires',-34.6,-58.38,'ca. 35° S / 58° W']
];
const cells = [
  ['A1','Wald'],['B1','Burg'],['C1','See'],
  ['A2','Bahnhof'],['B2','Dorf'],['C2','Brücke'],
  ['A3','Berg'],['B3','Wiese'],['C3','Schule']
];
const compass = [
  ['NW','Nordwesten'],['N','Norden'],['NO','Nordosten'],['W','Westen'],
  ['O','Osten'],['SW','Südwesten'],['S','Süden'],['SO','Südosten']
];
const globeLabels = [
  ['Nordpol',180,20],['Südpol',180,200],['Äquator',262,110],['Nullmeridian',180,66]
];

function addExercise(t, q, a, kind, note, wrong = []) {
  bank.push({t,q,a,kind,note,wrong});
}
compass.forEach(([direction, name]) => addExercise(0, 'Tippe auf ' + name + '.', direction, 'compass',
  'Auf dieser Karte ist Norden oben und Osten rechts.'));
cells.forEach(([cell, place]) => addExercise(1, 'In welchem Planquadrat liegt ' + place + '?', cell, 'grid',
  'Lies zuerst den Buchstaben der Spalte, dann die Zahl der Zeile.'));
[
  [2,25000],[3,25000],[5,50000],[4.5,200000],[7.2,50000],[6.5,200000],[2.5,100000],[8,25000]
].forEach(([cm, factor]) => addExercise(2,
  cm.toLocaleString('de-DE') + ' cm auf einer Karte mit Maßstab 1 : ' + factor.toLocaleString('de-DE') + '. Wie viele Kilometer sind das?',
  String(cm * factor / 100000), 'number',
  cm.toLocaleString('de-DE') + ' × ' + factor.toLocaleString('de-DE') + ' ÷ 100.000 ergibt die Strecke in Kilometern.'));
addExercise(3,'Im Register steht „Usingen 24 C3“. Was bedeutet C3?','Das Planquadrat','choice',
  'Die 24 nennt die Seite. C3 bezeichnet das Feld auf der Karte.', ['Die Seitenzahl','Der Maßstab','Die Kapitelnummer']);
addExercise(3,'Du kennst den Ortsnamen. Was suchst du zuerst?','Den Eintrag im Register','choice',
  'Orte stehen im Register alphabetisch.', ['Das Thema in der Legende','Den Maßstab','Die Himmelsrichtung']);
globeLabels.forEach(([name]) => addExercise(4, 'Markiere auf dem Globus: ' + name, name, 'globe',
  {Nordpol:'Der nördlichste Punkt liegt bei 90° N.', Südpol:'Der südlichste Punkt liegt bei 90° S.',
    Äquator:'Der Äquator liegt auf 0° Breite.', Nullmeridian:'Der Nullmeridian liegt auf 0° Länge.'}[name]));
cities.forEach(([city,lat,lon,coords]) => {
  addExercise(4,'Welche Stadt liegt bei ' + coords + '?',city,'cities',
    'Die erste Zahl gibt die Breite an, die zweite die Länge.');
  const alternatives = cities.filter(row => row[0] !== city).slice(0,3).map(row => row[3]);
  addExercise(4,'Welche Koordinaten passen zu ' + city + '?',coords,'choice',
    'Die Stadt liegt bei etwa ' + Math.abs(lat).toLocaleString('de-DE') + '° ' + (lat > 0 ? 'N' : 'S') +
    ' und ' + Math.abs(lon).toLocaleString('de-DE') + '° ' + (lon > 0 ? 'O' : 'W') + '.', alternatives);
});
states.forEach(([state,capital]) => addExercise(5,'Zeige ' + state + ' auf der Karte.',state,'states',
  'Die Landeshauptstadt ist ' + capital + '.'));
neighbors.forEach(([country,capital,direction]) => addExercise(6,'Zeige ' + country + ' auf der Karte.',country,'europe',
  country + ' liegt von Deutschland aus ungefähr im ' + direction + '. Die Hauptstadt ist ' + capital + '.'));

const conceptCards = [
  [0,'Wie lauten die Haupthimmelsrichtungen im Uhrzeigersinn?','Norden, Osten, Süden, Westen.'],
  [0,'Wie lauten die vier Nebenhimmelsrichtungen?','Nordosten, Südosten, Südwesten, Nordwesten.'],
  [1,'Wozu dient eine Kartenlegende?','Sie erklärt Zeichen, Farben und Symbole.'],
  [1,'Was bedeutet B2 im Suchgitter?','Spalte B und Zeile 2.'],
  [1,'Welche sechs Bestandteile nennt die Checkliste?','Titel, Legende, Maßstab, Maßstabsleiste, Suchgitter und Gradnetz-Angaben.'],
  [2,'Was bedeutet 1 : 100.000?','1 cm auf der Karte entspricht 100.000 cm oder 1 km in Wirklichkeit.'],
  [2,'Wie rechne ich den Kartenabstand in Kilometer um?','Zentimeter × Maßstabszahl ÷ 100.000.'],
  [3,'Wann verwende ich das Inhaltsverzeichnis?','Wenn ich eine Kartenregion oder ein Kartenthema suche.'],
  [3,'Wann verwende ich das Register?','Wenn ich einen Ortsnamen alphabetisch nachschlage.'],
  [4,'Was kommt bei Koordinaten zuerst?','Geografische Breite, dann geografische Länge.'],
  [4,'Welcher Breitenkreis ist am längsten?','Der Äquator. In Richtung der Pole werden die Breitenkreise kürzer.'],
  [4,'Sind Meridiane gleich lang?','Ja. Jeder Meridian verbindet den Nordpol mit dem Südpol.'],
  [4,'Wie groß sind die gesamte Breiten- und Längenspanne?','180° Breite und 360° Länge.'],
  ...states.map(([state,capital]) => [5,'Wie heißt die Landeshauptstadt von ' + state + '?',capital]),
  ...neighbors.map(([country,capital,direction]) => [6,'Hauptstadt und Lage von ' + country + '?',capital + ' · ungefähr im ' + direction])
];
