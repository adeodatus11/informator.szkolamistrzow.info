export type EventScope = "all" | "bs" | "t5";
export type EventTone = "green" | "blue" | "yellow";

export type CalendarEvent = {
  id: string;
  /** Data rozpoczęcia w formacie YYYY-MM-DD. */
  date: string;
  /** Ostatni dzień wydarzenia wielodniowego, włącznie. */
  endDate?: string;
  startTime?: string;
  endTime?: string;
  title: string;
  audience: string;
  scope: EventScope;
  tone: EventTone;
  description: string;
  action?: string;
  href?: string;
};

export const schoolYear = "2026/2027";

export const calendarEvents: CalendarEvent[] = [
  {
    id: "zaswiadczenie-lekarskie-2026",
    date: "2026-08-20",
    title: "Zaświadczenie lekarskie do szkoły",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "blue",
    description: "Dostarcz zaświadczenie o braku przeciwwskazań zdrowotnych do kształcenia w wybranym zawodzie, wydane na podstawie skierowania otrzymanego w ZSZ5.",
    action: "Termin dotyczy uczniów szkoły branżowej i technikum.",
    href: "/temat/badania-lekarskie-rekrutacja-2026/",
  },
  {
    id: "umowa-o-prace-weryfikacja-2026",
    date: "2026-08-20",
    title: "Umowa o pracę do weryfikacji",
    audience: "Tylko szkoła branżowa",
    scope: "bs",
    tone: "green",
    description: "Dostarcz umowę kierownikowi szkolenia praktycznego, p. Arkadiuszowi Mocarskiemu, gabinet 25. Kontakt: amocarski@zsz5.edupage.org.",
    action: "Termin upływa przed rozpoczęciem roku szkolnego.",
    href: "/temat/umowa-do-weryfikacji-2026/",
  },
  {
    id: "rozpoczecie-roku-klasy-starsze-2026",
    date: "2026-09-01",
    startTime: "08:00",
    title: "Rozpoczęcie roku szkolnego - klasy starsze",
    audience: "Klasy starsze",
    scope: "all",
    tone: "blue",
    description: "Uczniowie klas starszych Branżowej Szkoły I stopnia i technikum spotykają się z wychowawcami w salach lekcyjnych.",
    action: "Dotyczy klas starszych obu szkół.",
  },
  {
    id: "rozpoczecie-roku-klasy-pierwsze-2026",
    date: "2026-09-01",
    startTime: "09:00",
    title: "Rozpoczęcie roku szkolnego - klasy pierwsze",
    audience: "Klasy pierwsze",
    scope: "all",
    tone: "green",
    description: "Uroczyste rozpoczęcie roku szkolnego odbyło się na boisku szkolnym.",
    action: "Dotyczy klas 1 Branżowej Szkoły I stopnia oraz klas 1 technikum.",
  },
  {
    id: "bs2-pierwsze-zajecia-2026",
    date: "2026-09-03",
    startTime: "13:15",
    title: "Pierwsze zajęcia BS II stopnia",
    audience: "Branżowa Szkoła II stopnia",
    scope: "bs",
    tone: "yellow",
    description: "Pierwsze zajęcia i spotkanie organizacyjne semestru 1 i 3. Zajęcia BS II stopnia odbywają się w poniedziałki, wtorki, czwartki i piątki w godzinach 13:15-19:00.",
    action: "Dotyczy słuchaczy semestru 1 i 3 Branżowej Szkoły II stopnia.",
  },
  {
    id: "zebranie-rodzicow-wrzesien-2026",
    date: "2026-09-04",
    startTime: "16:00",
    title: "Zebranie rodziców klas pierwszych",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "yellow",
    description: "Spotkanie organizacyjne dla rodziców i opiekunów uczniów klas pierwszych Branżowej Szkoły I stopnia oraz Technikum nr 5.",
    action: "Spotkanie już się odbyło.",
    href: "/temat/zebranie-rodzicow-2026/",
  },
  {
    id: "swieto-szkoly-2026",
    date: "2026-09-25",
    title: "Święto Szkoły, Jubileusz Szkoły",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "green",
    description: "Uroczystość szkolna dla całej społeczności ZSZ5.",
    action: "Szczegóły organizacyjne szkoła przekaże w osobnym komunikacie i w VULCAN-ie.",
  },
  {
    id: "karta-zdrowia-2026",
    date: "2026-09-30",
    title: "Ostateczny termin dostarczenia karty zdrowia",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "blue",
    description: "Pielęgniarka zbierała karty zdrowia w pierwszych dniach września. Brakującą kartę trzeba dostarczyć najpóźniej do końca miesiąca.",
    action: "Termin dotyczy nowych uczniów obu typów szkół.",
    href: "/temat/karta-zdrowia/",
  },
  {
    id: "akademia-den-skrocone-lekcje-2026",
    date: "2026-10-13",
    title: "Akademia z okazji Dnia Edukacji Narodowej - skrócone lekcje",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "yellow",
    description: "Od 8. godziny lekcyjnej zajęcia są skrócone: 8. godzina 14:05-14:35, 9. godzina 14:40-15:10, 10. godzina 15:15-15:45, 11. godzina 15:50-16:20. Wcześniejsze godziny odbywają się według standardowego rozkładu zajęć.",
    action: "Zmiana jednorazowa, dotyczy tylko wtorku 13 października.",
  },
  {
    id: "dzien-edukacji-narodowej-2026",
    date: "2026-10-14",
    title: "Dzień Edukacji Narodowej - dzień wolny",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "yellow",
    description: "Dzień wolny od zajęć dydaktyczno-wychowawczych. Uczniowie klas 1-3 Branżowej Szkoły I stopnia są w tym dniu u pracodawców.",
    action: "Dzień wolny nie zwalnia ucznia szkoły branżowej z pracy u pracodawcy.",
  },
  {
    id: "wystawienie-ocen-polrocznych-5t-2026",
    date: "2026-12-03",
    title: "KLASY 5 TECHNIKUM: wystawienie ocen półrocznych",
    audience: "Klasy 5 technikum",
    scope: "t5",
    tone: "blue",
    description: "Nauczyciele wystawiają oceny półroczne uczniom klas 5 technikum.",
    action: "Oceny sprawdzisz w VULCAN-ie.",
  },
  {
    id: "zebranie-rodzicow-5t-grudzien-2026",
    date: "2026-12-09",
    startTime: "17:00",
    title: "KLASY 5 TECHNIKUM: zebrania z rodzicami na zakończenie I półrocza",
    audience: "Klasy 5 technikum",
    scope: "t5",
    tone: "yellow",
    description: "Wychowawcy klas 5 technikum prowadzą zebrania z rodzicami na zakończenie I półrocza.",
    action: "Spotkanie zaczyna się o godzinie 17:00.",
    href: "/temat/zebranie-rodzicow-grudzien-2026/",
  },
  {
    id: "konsultacje-grudzien-2026",
    date: "2026-12-09",
    startTime: "17:00",
    endTime: "18:00",
    title: "POZOSTAŁE KLASY: konsultacje dla uczniów i rodziców",
    audience: "Pozostałe klasy",
    scope: "all",
    tone: "yellow",
    description: "Wszyscy nauczyciele prowadzą konsultacje dla uczniów, w tym słuchaczy BS II st., i rodziców.",
    action: "Konsultacje trwają od 17:00 do 18:00.",
    href: "/temat/zebranie-rodzicow-grudzien-2026/",
  },
  {
    id: "zimowa-przerwa-swiateczna-2026",
    date: "2026-12-23",
    endDate: "2026-12-31",
    title: "Zimowa przerwa świąteczna",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "green",
    description: "Przerwa świąteczna przewidziana w organizacji roku szkolnego - brak zajęć dydaktyczno-wychowawczych dla wszystkich klas.",
    action: "Przerwa trwa od 23 do 31 grudnia 2026 r.",
  },
  {
    id: "wystawienie-ocen-srodrocznych-2027",
    date: "2027-01-07",
    title: "KLASY 1-4 TECHNIKUM, KLASY 1-3 BS I st.: wystawienie ocen śródrocznych",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "blue",
    description: "Nauczyciele wystawiają oceny śródroczne uczniom klas 1-4 technikum oraz klas 1-3 Branżowej Szkoły I stopnia.",
    action: "Oceny sprawdzisz w VULCAN-ie.",
  },
  {
    id: "zakonczenie-polrocza-5t-2026",
    date: "2026-12-11",
    title: "KLASY 5 TECHNIKUM: zakończenie I półrocza",
    audience: "Klasy 5 technikum",
    scope: "t5",
    tone: "blue",
    description: "Koniec I półrocza dla klas 5 technikum. Słuchacze semestru 3 Branżowej Szkoły II stopnia kończą semestr.",
    action: "Oceny półroczne sprawdzisz w VULCAN-ie.",
  },
  {
    id: "matura-probna-polski-2026",
    date: "2026-12-17",
    startTime: "09:00",
    title: "Matura próbna OKE: język polski",
    audience: "Klasy 5 technikum",
    scope: "t5",
    tone: "blue",
    description: "Próbny egzamin maturalny z języka polskiego przygotowany przez Okręgową Komisję Egzaminacyjną.",
    action: "Matura próbna nie jest sprawdzeniem wiedzy na ocenę.",
  },
  {
    id: "matura-probna-matematyka-2026",
    date: "2026-12-18",
    startTime: "09:00",
    title: "Matura próbna OKE: matematyka",
    audience: "Klasy 5 technikum",
    scope: "t5",
    tone: "blue",
    description: "Próbny egzamin maturalny z matematyki przygotowany przez Okręgową Komisję Egzaminacyjną.",
    action: "Matura próbna nie jest sprawdzeniem wiedzy na ocenę.",
  },
  {
    id: "nowy-rok-2027",
    date: "2027-01-01",
    title: "Nowy Rok - dzień wolny",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "green",
    description: "Dzień ustawowo wolny od pracy. W szkole nie odbywają się zajęcia.",
  },
  {
    id: "egzamin-zawodowy-zima-praktyczny-2027",
    date: "2027-01-05",
    endDate: "2027-01-21",
    title: "Egzamin zawodowy - sesja zimowa, część praktyczna",
    audience: "Klasa 5TFB i BS II stopnia",
    scope: "all",
    tone: "blue",
    description: "Termin główny części praktycznej egzaminu zawodowego w sesji zimowej: od 5 do 21 stycznia 2027 r.",
    action: "Dotyczy uczniów klasy 5TFB oraz słuchaczy Branżowej Szkoły II stopnia.",
  },
  {
    id: "trzech-kroli-2027",
    date: "2027-01-06",
    title: "Trzech Króli - dzień wolny",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "green",
    description: "Dzień ustawowo wolny od pracy. W szkole nie odbywają się zajęcia.",
  },
  {
    id: "egzamin-zawodowy-dzien-wolny-2027-01-08",
    date: "2027-01-08",
    title: "Dzień wolny od zajęć dydaktycznych - egzamin zawodowy",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "yellow",
    description: "W szkole odbywa się część teoretyczna (pisemna) egzaminu zawodowego. Klasy 1-5 technikum i klasy 1-3 Branżowej Szkoły I stopnia nie mają w tym dniu zajęć dydaktycznych.",
    action: "Branżowa Szkoła II stopnia: zajęcia według planu - to nie jest dzień wolny dla słuchaczy.",
  },
  {
    id: "zakonczenie-polrocza-2027",
    date: "2027-01-15",
    title: "Zakończenie I półrocza",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "blue",
    description: "Koniec I półrocza dla klas 1-4 technikum i klas 1-3 Branżowej Szkoły I stopnia. Słuchacze semestru 1 Branżowej Szkoły II stopnia kończą semestr.",
    action: "Oceny śródroczne sprawdzisz w VULCAN-ie.",
  },
  {
    id: "zebranie-rodzicow-styczen-2027",
    date: "2027-01-15",
    startTime: "16:30",
    title: "KLASY 1-4 TECHNIKUM, KLASY 1-3 BS I st.: zebrania z rodzicami na zakończenie I półrocza",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "yellow",
    description: "Wychowawcy klas 1-4 technikum oraz klas 1-3 Branżowej Szkoły I stopnia prowadzą zebrania z rodzicami na zakończenie I półrocza.",
    action: "Spotkanie zaczyna się o godzinie 16:30.",
  },
  {
    id: "studniowka-2027",
    date: "2027-01-16",
    title: "Studniówka",
    audience: "Klasy 5 technikum",
    scope: "t5",
    tone: "green",
    description: "Bal studniówkowy klas maturalnych.",
    action: "Szczegóły organizacyjne szkoła przekaże w osobnym komunikacie i w VULCAN-ie.",
  },
  {
    id: "ferie-zimowe-2027",
    date: "2027-01-18",
    endDate: "2027-01-31",
    title: "Ferie zimowe",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "green",
    description: "Ferie zimowe dla województwa dolnośląskiego - brak zajęć dydaktyczno-wychowawczych dla wszystkich klas.",
    action: "Ferie trwają od 18 do 31 stycznia 2027 r.",
  },
  {
    id: "praktyki-4t-2027",
    date: "2027-02-22",
    endDate: "2027-03-19",
    title: "KLASY 4 TECHNIKUM: praktyki zawodowe",
    audience: "Klasy 4 technikum",
    scope: "t5",
    tone: "blue",
    description: "Praktyka zawodowa u pracodawcy - uczniowie klas 4 technikum nie mają w tym czasie zajęć w szkole. Pozostałe klasy uczą się normalnie.",
    action: "Praktyki trwają od 22 lutego do 19 marca 2027 r.",
  },
  {
    id: "wiosenna-przerwa-swiateczna-2027",
    date: "2027-03-25",
    endDate: "2027-03-30",
    title: "Wiosenna przerwa świąteczna",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "green",
    description: "Przerwa świąteczna przewidziana w organizacji roku szkolnego - brak zajęć dydaktyczno-wychowawczych.",
    action: "Przerwa trwa od 25 do 30 marca 2027 r.",
  },
  {
    id: "proponowane-oceny-koncowe-5t-2027",
    date: "2027-04-09",
    title: "KLASY 5 TECHNIKUM: wystawienie proponowanych ocen końcowych",
    audience: "Klasy 5 technikum",
    scope: "t5",
    tone: "blue",
    description: "Nauczyciele wystawiają proponowane oceny końcowe uczniom klas 5 technikum, najpóźniej do godz. 16:00.",
    action: "Oceny sprawdzisz w VULCAN-ie.",
  },
  {
    id: "zebranie-rodzicow-5t-kwiecien-2027",
    date: "2027-04-09",
    startTime: "16:30",
    title: "KLASY 5 TECHNIKUM: zebrania z rodzicami",
    audience: "Klasy 5 technikum",
    scope: "t5",
    tone: "yellow",
    description: "Wychowawcy klas 5 technikum prowadzą zebrania z rodzicami.",
    action: "Spotkanie zaczyna się o godzinie 16:30.",
  },
  {
    id: "konsultacje-kwiecien-2027",
    date: "2027-04-09",
    startTime: "16:30",
    endTime: "17:30",
    title: "POZOSTAŁE KLASY: konsultacje dla uczniów i rodziców",
    audience: "Pozostałe klasy",
    scope: "all",
    tone: "yellow",
    description: "Wszyscy nauczyciele prowadzą konsultacje dla uczniów, w tym słuchaczy BS II st., i rodziców.",
    action: "Konsultacje trwają od 16:30 do 17:30.",
  },
  {
    id: "turniej-cukiernik-piekarz-2027",
    date: "2027-04-20",
    endDate: "2027-04-23",
    title: "Turniej na najlepszego ucznia w zawodzie cukiernik i piekarz",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "green",
    description: "Turniej zawodowy dla uczniów kształcących się w zawodach cukiernik i piekarz.",
  },
  {
    id: "oceny-koncowe-5t-2027",
    date: "2027-04-22",
    title: "KLASY 5 TECHNIKUM: wystawienie ocen końcowych",
    audience: "Klasy 5 technikum",
    scope: "t5",
    tone: "blue",
    description: "Nauczyciele wystawiają oceny końcowe uczniom klas 5 technikum.",
    action: "Oceny sprawdzisz w VULCAN-ie.",
  },
  {
    id: "zakonczenie-roku-5t-2027",
    date: "2027-04-30",
    title: "KLASY 5 TECHNIKUM i semestr 4 BS II st.: zakończenie roku szkolnego",
    audience: "Klasy 5 technikum i BS II stopnia",
    scope: "all",
    tone: "blue",
    description: "Zakończenie roku szkolnego dla klas 5 technikum oraz słuchaczy semestru 4 Branżowej Szkoły II stopnia.",
  },
  {
    id: "swieto-konstytucji-2027",
    date: "2027-05-03",
    title: "Święto Konstytucji 3 Maja - dzień wolny",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "green",
    description: "Dzień ustawowo wolny od pracy. W szkole nie odbywają się zajęcia.",
  },
  {
    id: "matura-dni-wolne-2027",
    date: "2027-05-04",
    endDate: "2027-05-06",
    title: "Egzamin maturalny - dni wolne od zajęć dla klas 1-4 technikum",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "yellow",
    description: "Matura: 4 maja - język polski, 5 maja - matematyka, 6 maja - języki obce nowożytne. Klasy 1-4 technikum mają dzień wolny od zajęć dydaktycznych, uczniowie klas 1-3 Branżowej Szkoły I stopnia są u pracodawców.",
    action: "Semestr 2 Branżowej Szkoły II stopnia: zajęcia według planu.",
  },
  {
    id: "sobota-odpracowanie-2027",
    date: "2027-05-22",
    title: "Sobota 22 maja - zajęcia według planu z piątku 28 maja",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "yellow",
    description: "W sobotę 22 maja 2027 r. zajęcia odbywają się według planu z piątku 28 maja. Dzięki temu piątek 28 maja jest dniem wolnym.",
    action: "To dzień zajęć - obecność obowiązkowa.",
  },
  {
    id: "proponowane-oceny-roczne-2027",
    date: "2027-05-24",
    title: "KLASY 1-4 TECHNIKUM, KLASY 1-3 BS I st.: wystawienie proponowanych ocen rocznych",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "blue",
    description: "Nauczyciele wystawiają proponowane oceny roczne uczniom klas 1-4 technikum oraz klas 1-3 Branżowej Szkoły I stopnia.",
    action: "Oceny sprawdzisz w VULCAN-ie.",
  },
  {
    id: "zebranie-rodzicow-maj-2027",
    date: "2027-05-25",
    startTime: "16:30",
    title: "KLASY 1-4 TECHNIKUM, KLASY 1-3 BS I st.: zebrania z rodzicami",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "yellow",
    description: "Wychowawcy klas 1-4 technikum oraz klas 1-3 Branżowej Szkoły I stopnia prowadzą zebrania z rodzicami.",
    action: "Spotkanie zaczyna się o godzinie 16:30.",
  },
  {
    id: "boze-cialo-2027",
    date: "2027-05-27",
    title: "Boże Ciało - dzień wolny",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "green",
    description: "Dzień ustawowo wolny od pracy. W szkole nie odbywają się zajęcia.",
  },
  {
    id: "dzien-wolny-28-maja-2027",
    date: "2027-05-28",
    title: "Dzień wolny (odpracowany w sobotę 22 maja)",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "green",
    description: "Dzień wolny od zajęć, odpracowany w sobotę 22 maja 2027 r.",
  },
  {
    id: "egzamin-zawodowy-lato-2027",
    date: "2027-06-01",
    endDate: "2027-06-21",
    title: "Egzamin zawodowy - sesja letnia",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "blue",
    description: "Termin główny egzaminu zawodowego w sesji letniej: od 1 do 21 czerwca 2027 r.",
  },
  {
    id: "egzamin-zawodowy-dni-wolne-czerwiec-2027",
    date: "2027-06-03",
    endDate: "2027-06-04",
    title: "Dni wolne od zajęć dydaktycznych - egzaminy zawodowe",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "yellow",
    description: "W szkole odbywa się część pisemna egzaminów zawodowych. W tych dniach nie ma zajęć dydaktycznych.",
  },
  {
    id: "oceny-roczne-2027",
    date: "2027-06-15",
    title: "KLASY 1-4 TECHNIKUM, KLASY 1-3 BS I st.: wystawienie ocen rocznych",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "blue",
    description: "Nauczyciele wystawiają oceny roczne i końcowe uczniom klas 1-4 technikum oraz klas 1-3 Branżowej Szkoły I stopnia.",
    action: "Oceny sprawdzisz w VULCAN-ie.",
  },
  {
    id: "zakonczenie-roku-2027",
    date: "2027-06-25",
    title: "Zakończenie roku szkolnego 2026/2027",
    audience: "Oba typy szkół",
    scope: "all",
    tone: "green",
    description: "Zakończenie roku szkolnego. Dzień wolny od zajęć dydaktyczno-wychowawczych.",
  },
];

/** Identyfikator wydarzenia zapowiadanego w oknie na stronie głównej. */
export const announcedEventId = "zebranie-rodzicow-5t-grudzien-2026";

function byDate(first: CalendarEvent, second: CalendarEvent) {
  return first.date.localeCompare(second.date)
    || (first.startTime ?? "").localeCompare(second.startTime ?? "");
}

/** Dzisiejsza data w strefie szkoły. Format "sv-SE" to YYYY-MM-DD, więc daty można porównywać jako tekst. */
export function today() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Warsaw" }).format(new Date());
}

export function isPast(event: CalendarEvent, reference = today()) {
  return (event.endDate ?? event.date) < reference;
}

export function eventById(id: string) {
  return calendarEvents.find((event) => event.id === id);
}

export function upcomingEvents(scope: EventScope = "all", reference = today()) {
  return calendarEvents
    .filter((event) => !isPast(event, reference))
    .filter((event) => scope === "all" || event.scope === "all" || event.scope === scope)
    .sort(byDate);
}

/** Archiwum: od najnowszego dnia, ale w obrębie dnia zachowujemy kolejność godzin. */
export function archivedEvents(reference = today()) {
  return calendarEvents
    .filter((event) => isPast(event, reference))
    .sort((first, second) => second.date.localeCompare(first.date)
      || (first.startTime ?? "").localeCompare(second.startTime ?? ""));
}

export function eventsOnDay(date: string) {
  return calendarEvents.filter((event) => event.date === date).sort(byDate);
}
