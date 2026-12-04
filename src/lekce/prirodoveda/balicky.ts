/**
 * Lekce „kartičky“: nejdřív balíček otáčecích kartiček (pojem → vysvětlení),
 * pak krátké procvičování s hvězdami. Obsah podle učebnice Přírodověda 4 (rostliny, živočichové, potravní vztahy).
 */

export interface Karticka {
  /** Přední strana: pojem. */
  pojem: string
  /** Zadní strana: krátké vysvětlení. */
  vysvetleni: string
  /** Příklady pod vysvětlením (nepovinné). */
  priklad?: string
}

export interface UlohaKarticky {
  /** Zadání nad kartou („Bylina, keř, nebo strom?“). */
  otazka: string
  /** Co je na kartě (název rostliny, zvířete nebo otázka). */
  karta: string
  moznosti: string[]
  spravna: string
  vysvetleni: string
}

export interface LekceKarticky {
  karticky: Karticka[]
  ulohy: UlohaKarticky[]
}

const zarad = (otazka: string, moznosti: string[]) => (karta: string, spravna: string, vysvetleni: string): UlohaKarticky => ({
  otazka,
  karta,
  moznosti,
  spravna,
  vysvetleni,
})

const rostlina = zarad('Bylina, keř, nebo strom?', ['Bylina', 'Keř', 'Strom'])
const plod = zarad('Je to plod dužnatý, nebo suchý?', ['Dužnatý', 'Suchý'])
const kostra = zarad('Bezobratlý, nebo obratlovec?', ['Bezobratlý', 'Obratlovec'])
const hmyz = zarad('Patří mezi hmyz?', ['Ano, je to hmyz', 'Ne, není to hmyz'])
const trida = zarad('Do které skupiny obratlovců patří?', ['Ryba', 'Obojživelník', 'Plaz', 'Pták', 'Savec'])
const potrava = zarad('Čím se živí?', ['Býložravec', 'Masožravec', 'Všežravec'])

export const KARTICKY: Record<string, LekceKarticky> = {
  'prirodoveda-casti-rostliny': {
    karticky: [
      {
        pojem: 'Kořen',
        vysvetleni: 'Podzemní část rostliny. Drží rostlinu v půdě a saje z ní vodu s živinami.',
        priklad: 'Některé kořeny jíme, třeba mrkev nebo řepu.',
      },
      {
        pojem: 'Stonek',
        vysvetleni: 'Nadzemní část, ze které rostou listy, květy a plody. Rozvádí vodu a živiny po celé rostlině.',
      },
      {
        pojem: 'List',
        vysvetleni: 'V listech probíhá fotosyntéza: rostlina si tu za pomoci světla vyrábí potravu. Zelený je díky zeleni listové (chlorofylu).',
        priklad: 'Části listu: čepel, řapík a žilnatina.',
      },
      {
        pojem: 'Květ',
        vysvetleni: 'Slouží k rozmnožování. Nejdůležitější jsou tyčinky, ve kterých vzniká pyl, a pestík. Barvami láká opylovače.',
      },
      {
        pojem: 'Opylení',
        vysvetleni: 'Pylová zrna se přenesou z tyčinek na pestík. Pomáhá vítr, voda nebo zvířata, hlavně hmyz.',
        priklad: 'Nejznámější opylovač je včela medonosná.',
      },
      {
        pojem: 'Plod',
        vysvetleni: 'Vznikne z květu po opylení. Ukrývá semena a chrání je oplodím.',
        priklad: 'Třešeň má jedno semeno, rajče jich má víc.',
      },
    ],
    ulohy: [
      {
        otazka: 'Vyber správnou část rostliny',
        karta: 'Drží rostlinu v půdě a saje vodu.',
        moznosti: ['Kořen', 'Stonek', 'List'],
        spravna: 'Kořen',
        vysvetleni: 'Kořen je pod zemí. Upevňuje rostlinu v půdě a přijímá vodu s živinami.',
      },
      {
        otazka: 'Vyber správnou část rostliny',
        karta: 'Tady probíhá fotosyntéza.',
        moznosti: ['List', 'Kořen', 'Plod'],
        spravna: 'List',
        vysvetleni: 'V listech je zeleň listová. Díky ní si rostlina za pomoci světla vyrábí potravu.',
      },
      {
        otazka: 'Vyber správnou část rostliny',
        karta: 'Rozvádí vodu a živiny po celé rostlině.',
        moznosti: ['Stonek', 'Květ', 'Plod'],
        spravna: 'Stonek',
        vysvetleni: 'Stonek vede vodu a živiny z kořenů do listů, květů i plodů.',
      },
      {
        otazka: 'Vyber správnou odpověď',
        karta: 'Ve které části květu vzniká pyl?',
        moznosti: ['V tyčinkách', 'V pestíku', 'V řapíku'],
        spravna: 'V tyčinkách',
        vysvetleni: 'Pylová zrna vznikají v tyčinkách. Při opylení se dostanou na pestík.',
      },
      {
        otazka: 'Vyber správnou odpověď',
        karta: 'Co je opylení?',
        moznosti: ['Pyl se přenese z tyčinek na pestík', 'Rostlina dostane vodu', 'Na podzim opadají listy'],
        spravna: 'Pyl se přenese z tyčinek na pestík',
        vysvetleni: 'Při opylení se pylová zrna přenesou z tyčinek na pestík. Pomáhá vítr, voda nebo hmyz.',
      },
      {
        otazka: 'Vyber správnou odpověď',
        karta: 'Co ukrývá plod?',
        moznosti: ['Semena', 'Pyl', 'Kořeny'],
        spravna: 'Semena',
        vysvetleni: 'V plodu jsou semena. Chrání je oplodí, třeba dužina jablka.',
      },
      {
        otazka: 'Vyber správnou část rostliny',
        karta: 'Kterou část mrkve jíme?',
        moznosti: ['Kořen', 'Stonek', 'Květ'],
        spravna: 'Kořen',
        vysvetleni: 'Mrkev si do kořene ukládá zásobní látky. Proto je sladká a dá se jíst.',
      },
      {
        otazka: 'Vyber správnou odpověď',
        karta: 'Proč bývají květy barevné?',
        moznosti: ['Aby přilákaly opylovače', 'Aby lépe sály vodu', 'Aby je nesežrala zvířata'],
        spravna: 'Aby přilákaly opylovače',
        vysvetleni: 'Barvy a vůně lákají hmyz. Ten přenáší pyl z květu na květ.',
      },
    ],
  },

  'prirodoveda-byliny-dreviny': {
    karticky: [
      {
        pojem: 'Bylina',
        vysvetleni: 'Rostlina s dužnatým, tedy měkkým stonkem.',
        priklad: 'Narcis, tulipán, pampeliška.',
      },
      {
        pojem: 'Dřevina',
        vysvetleni: 'Rostlina s dřevnatým, tvrdým stonkem. Dřeviny jsou keře a stromy.',
      },
      {
        pojem: 'Keř',
        vysvetleni: 'Dřevina bez kmene. Větví se těsně nad zemí nebo pod ní.',
        priklad: 'Růže šípková, bez černý, maliník.',
      },
      {
        pojem: 'Strom',
        vysvetleni: 'Dřevina s jedním kmenem a korunou z větví.',
        priklad: 'Třešeň, javor, lípa.',
      },
      {
        pojem: 'Dužnatý plod',
        vysvetleni: 'Plod se šťavnatou dužinou.',
        priklad: 'Peckovice (třešeň, broskev), malvice (jablko), bobule (rajče).',
      },
      {
        pojem: 'Suchý plod',
        vysvetleni: 'Plod se suchým, tvrdým obalem.',
        priklad: 'Obilka (zrno obilí), oříšek, lusk (hrách).',
      },
    ],
    ulohy: [
      rostlina('Sedmikráska', 'Bylina', 'Sedmikráska má měkký, dužnatý stonek. Je to bylina.'),
      rostlina('Jabloň', 'Strom', 'Jabloň má kmen a korunu z větví. Je to strom.'),
      rostlina('Maliník', 'Keř', 'Maliník nemá kmen, větví se hned u země. Je to keř.'),
      rostlina('Lípa', 'Strom', 'Lípa má silný kmen a velkou korunu. Je to strom.'),
      rostlina('Bez černý', 'Keř', 'Bez černý se větví těsně nad zemí. Je to keř.'),
      plod('Jablko', 'Dužnatý', 'Jablko má šťavnatou dužinu. Je to dužnatý plod, malvice.'),
      plod('Třešeň', 'Dužnatý', 'Třešeň má dužinu a uvnitř pecku. Je to dužnatý plod, peckovice.'),
      plod('Lusk hrachu', 'Suchý', 'Lusk je suchý obal, ve kterém jsou semena hrachu. Je to suchý plod.'),
      plod('Lískový oříšek', 'Suchý', 'Oříšek má tvrdou suchou skořápku. Je to suchý plod.'),
    ],
  },

  'prirodoveda-zivocichove': {
    karticky: [
      {
        pojem: 'Bezobratlí',
        vysvetleni: 'Nemají uvnitř těla žádné kosti ani páteř.',
        priklad: 'Hmyz, žížala, hlemýžď, rak.',
      },
      {
        pojem: 'Obratlovci',
        vysvetleni: 'Mají uvnitř těla kostru. Její součástí je páteř složená z obratlů.',
        priklad: 'Ryby, obojživelníci, plazi, ptáci a savci.',
      },
      {
        pojem: 'Hmyz',
        vysvetleni: 'Tělo má hlavu, hruď a zadeček. Má tři páry nohou, tykadla a obvykle dva páry křídel.',
        priklad: 'Včela, mravenec, kobylka, motýl.',
      },
      {
        pojem: 'Ryby',
        vysvetleni: 'Žijí ve vodě a dýchají žábrami. Mají ploutve a tělo většinou pokryté šupinami.',
        priklad: 'Kapr, pstruh, štika.',
      },
      {
        pojem: 'Obojživelníci',
        vysvetleni: 'Žijí ve vodě i na souši a mají vlhkou kůži. Z vajíček se ve vodě líhnou pulci.',
        priklad: 'Skokan, ropucha, mlok.',
      },
      {
        pojem: 'Plazi',
        vysvetleni: 'Mají suchou šupinatou kůži, kladou vajíčka na souši a dýchají plícemi.',
        priklad: 'Ještěrka, užovka, želva.',
      },
      {
        pojem: 'Ptáci',
        vysvetleni: 'Mají peří, křídla a zobák. Kladou vajíčka do hnízd.',
        priklad: 'Sýkora, čáp, datel.',
      },
      {
        pojem: 'Savci',
        vysvetleni: 'Mají většinou srst. Rodí živá mláďata a krmí je mateřským mlékem.',
        priklad: 'Pes, veverka, kočka i člověk.',
      },
    ],
    ulohy: [
      kostra('Hlemýžď zahradní', 'Bezobratlý', 'Hlemýžď nemá žádné kosti. Jeho měkké tělo chrání jen ulita.'),
      kostra('Užovka obojková', 'Obratlovec', 'Užovka nemá nohy, ale uvnitř těla má dlouhou páteř. Je to plaz, tedy obratlovec.'),
      hmyz('Slunéčko sedmitečné', 'Ano, je to hmyz', 'Slunéčko je brouk. Má hlavu, hruď, zadeček a tři páry nohou.'),
      hmyz('Pavouk křižák', 'Ne, není to hmyz', 'Pavouk má čtyři páry nohou a nemá tykadla. Hmyz má jen tři páry nohou.'),
      trida('Skokan zelený', 'Obojživelník', 'Skokan žije ve vodě i na souši a má vlhkou kůži. Je to obojživelník.'),
      trida('Ještěrka obecná', 'Plaz', 'Ještěrka má suchou šupinatou kůži a klade vajíčka na souši. Je to plaz.'),
      trida('Mlok skvrnitý', 'Obojživelník', 'Mlok vypadá jako ještěrka, ale má vlhkou kůži a jeho larvy žijí ve vodě. Je to obojživelník.'),
      trida('Čáp bílý', 'Pták', 'Čáp má peří, křídla a zobák. Je to pták.'),
      trida('Netopýr', 'Savec', 'Netopýr sice létá, ale má srst a mláďata krmí mlékem. Je to savec.'),
    ],
  },

  'prirodoveda-potravni-vztahy': {
    karticky: [
      {
        pojem: 'Býložravec',
        vysvetleni: 'Živí se rostlinami.',
        priklad: 'Srnec, koza, zajíc, bobr.',
      },
      {
        pojem: 'Masožravec',
        vysvetleni: 'Živí se jinými živočichy.',
        priklad: 'Liška, kočka, vydra, rys.',
      },
      {
        pojem: 'Všežravec',
        vysvetleni: 'Jí rostliny i živočichy.',
        priklad: 'Prase, potkan, medvěd hnědý i člověk.',
      },
      {
        pojem: 'Lovec a kořist',
        vysvetleni: 'Lovec (predátor) loví jiná zvířata. Kořist je to zvíře, které uloví.',
        priklad: 'Kočka je lovec, myš je její kořist.',
      },
      {
        pojem: 'Potravní řetězec',
        vysvetleni: 'Ukazuje, kdo koho jí. Na začátku bývají zelené rostliny.',
        priklad: 'Pšenice – myš – kočka.',
      },
    ],
    ulohy: [
      potrava('Srnec', 'Býložravec', 'Srnec spásá trávu, listy a pupeny. Je to býložravec.'),
      potrava('Liška', 'Masožravec', 'Liška loví myši, zajíce i ptáky. Je to masožravec.'),
      potrava('Medvěd hnědý', 'Všežravec', 'Medvěd jí maliny, kořínky, med i ryby. Je to všežravec.'),
      potrava('Zajíc', 'Býložravec', 'Zajíc jí trávu, byliny a kůru. Je to býložravec.'),
      potrava('Rys', 'Masožravec', 'Rys loví hlavně srnce. Je to masožravec.'),
      potrava('Člověk', 'Všežravec', 'Lidé jedí rostlinnou i živočišnou potravu, třeba chleba, zeleninu i maso. Člověk je všežravec.'),
      {
        otazka: 'Vyber správnou odpověď',
        karta: 'Co bývá na začátku potravního řetězce?',
        moznosti: ['Zelené rostliny', 'Masožravci', 'Všežravci'],
        spravna: 'Zelené rostliny',
        vysvetleni: 'Rostliny si potravu vyrobí samy ze světla. Ostatní je pak jedí.',
      },
      {
        otazka: 'Potravní řetězec: pšenice – myš – kočka',
        karta: 'Kdo je kořist kočky?',
        moznosti: ['Myš', 'Pšenice', 'Nikdo'],
        spravna: 'Myš',
        vysvetleni: 'Myš jí zrní pšenice a kočka loví myš. Kočka je lovec a myš její kořist.',
      },
    ],
  },
}
