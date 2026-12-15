/* Satzbau lessons 7–12. Block syntax: "text=gloss:ROLE" joined by " / ".
   A block starting with "," gets a comma before it (deshalb, trotzdem…). */
GL.push(
/* ------------------------------------------------------------------ 7 */
{ id: 'praep', n: 7, lvl: 'A2', title: 'Präpositionen', sub: 'DOGFU · aus-bei-mit · wo? or wohin?',
  rules: 'durch, ohne, gegen, für, um always take the Akkusativ. aus, bei, mit, nach, seit, von, zu always take the Dativ. Two-way prepositions (an, auf, hinter, in, neben, über, unter, vor, zwischen): wo? (position) = Dativ, wohin? (movement) = Akkusativ.',
  teach: [
    { h: 'The preposition decides the case', p: 'Every preposition fixes the case of the noun after it. Learn them in **three groups** and you never have to guess.',
      s: 'Das Geschenk=the present:S / ist=is:V / für meinen Chef=for my boss:X', en: 'The present is for my boss.', tools: ['praep'] },
    { h: 'Group 1 · DOGFU → Akkusativ', p: '**d**urch, **o**hne, **g**egen, **f**ür, **u**m — always Akkusativ.',
      more: [{ s: 'Ich=I:S / trinke=drink:V / Kaffee=coffee:A / ohne Zucker=without sugar:M', en: 'I drink coffee without sugar.' },
             { s: 'Wir=we:S / fahren=drive:V / durch den Tunnel=through the tunnel:L', en: 'We’re driving through the tunnel.' },
             { s: 'Das Meeting=the meeting:S / beginnt=begins:V / um zehn Uhr=at ten clock:T', en: 'The meeting starts at ten.' }] },
    { h: 'Group 2 · Always Dativ', p: '**aus, bei, mit, nach, seit, von, zu** (+ gegenüber) — sing it like a little song. Short forms: zu dem = **zum**, zu der = **zur**, von dem = **vom**, bei dem = **beim**.',
      more: [{ s: 'Ich=I:S / fahre=drive:V / mit dem Bus=with the bus:M / zur Arbeit=to-the work:L', en: 'I take the bus to work.' },
             { s: 'Ich=I:S / wohne=live:V / seit zwei Jahren=since two years:T / bei meiner Tante=at my aunt:L', en: 'I’ve been living at my aunt’s for two years.' }],
      note: 'Plural Dativ adds **-n**: seit zwei Jahre**n**, mit den Kinder**n**.' },
    { h: 'Group 3 · wo? or wohin?', p: 'Two-way prepositions (**an, auf, hinter, in, neben, über, unter, vor, zwischen**): **wo?** (no movement) → Dativ. **wohin?** (movement to a new place) → Akkusativ.',
      more: [{ s: 'Ich=I:S / bin=am:V / im Büro=in-the office:L', en: 'I’m in the office. (wo? → Dativ)' },
             { s: 'Ich=I:S / gehe=go:V / ins Büro=into-the office:L', en: 'I’m going into the office. (wohin? → Akkusativ)' },
             { s: 'Der Laptop=the laptop:S / liegt=lies:V / auf dem Tisch=on the table:L', en: 'The laptop is on the table.' },
             { s: 'Ich=I:S / lege=lay:V / den Laptop=the laptop:A / auf den Tisch=onto the table:L', en: 'I put the laptop on the table.' }],
      note: 'Verb pairs: **liegen** (wo) / **legen** (wohin) · **stehen / stellen** · **sitzen / setzen** · **hängen / hängen**. in dem = **im**, in das = **ins**, an dem = **am**.' }
  ],
  ex: [
    { t: 'pick', q: 'Choose the right form.', q2: 'Das ist ein Geschenk für ___ Kollegen.', o: ['mein', 'meinen', 'meinem'], a: 1, s: 'Das=that:S / ist=is:V / ein Geschenk für meinen Kollegen=a present for my colleague:X', why: '**für** is DOGFU → Akkusativ → mein**en** Kollegen.' },
    { t: 'pick', q: 'Choose the right article.', q2: 'Ich fahre mit ___ Zug nach München.', o: ['den', 'dem', 'der'], a: 1, s: 'Ich=I:S / fahre=drive:V / mit dem Zug=with the train:M / nach München=to Munich:L', why: '**mit** always takes the Dativ → dem Zug.' },
    { t: 'pick', q: 'wo or wohin?', q2: 'Ich bin gerade ___ Büro.', o: ['im', 'ins'], a: 0, s: 'Ich=I:S / bin=am:V / gerade=right-now:T / im Büro=in-the office:L', why: 'sein = no movement → **wo?** → Dativ → in dem = **im**.' },
    { t: 'pick', q: 'wo or wohin?', q2: 'Ich gehe jetzt ___ Büro.', o: ['im', 'ins'], a: 1, s: 'Ich=I:S / gehe=go:V / jetzt=now:T / ins Büro=into-the office:L', why: 'gehen = movement → **wohin?** → Akkusativ → in das = **ins**.' },
    { t: 'build', q: '“I still live with my parents.”', s: 'Ich=I:S / wohne=live:V / noch=still:T / bei meinen Eltern=at my parents:L', why: '**bei** + Dativ → bei mein**en** Eltern (Dativ plural).' },
    { t: 'build', q: '“After work I’m going to the doctor.”', s: 'Nach der Arbeit=after the work:T / gehe=go:V / ich=I:S / zum Arzt=to-the doctor:L', alt: ['Ich / gehe / nach der Arbeit / zum Arzt'], why: '**nach** and **zu** are both Dativ. zu dem Arzt → **zum** Arzt.' },
    { t: 'pick', q: 'Movement or position?', q2: 'Ich lege das Handy auf ___ Tisch.', o: ['den', 'dem'], a: 0, s: 'Ich=I:S / lege=lay:V / das Handy=the phone:A / auf den Tisch=onto the table:L', why: '**legen** = movement → wohin? → Akkusativ → auf **den** Tisch.' },
    { t: 'pick', q: 'Movement or position?', q2: 'Das Handy liegt auf ___ Tisch.', o: ['den', 'dem'], a: 1, s: 'Das Handy=the phone:S / liegt=lies:V / auf dem Tisch=on the table:L', why: '**liegen** = position → wo? → Dativ → auf **dem** Tisch.' },
    { t: 'pick', q: 'Choose the right form.', q2: 'Ich arbeite seit zwei ___ hier.', o: ['Jahre', 'Jahren'], a: 1, s: 'Ich=I:S / arbeite=work:V / seit zwei Jahren=since two years:T / hier=here:L', why: '**seit** + Dativ, and the Dativ plural adds **-n**: Jahre**n**.' },
    { t: 'build', q: '“I’m going home without my umbrella.”', s: 'Ich=I:S / gehe=go:V / ohne meinen Regenschirm=without my umbrella:M / nach Hause=to home:L', why: '**ohne** + Akkusativ. TeKaMoLo: manner (Mo) before place (Lo).' },
    { t: 'build', q: '“I’m hanging the picture on the wall.”', s: 'Ich=I:S / hänge=hang:V / das Bild=the picture:A / an die Wand=onto the wall:L', why: 'The picture moves to the wall → wohin? → **an die Wand** (Akkusativ).' },
    { t: 'pick', q: 'Choose the right form.', q2: 'Wir treffen uns um acht ___ Bahnhof.', o: ['am', 'ans', 'zum'], a: 0, s: 'Wir=we:S / treffen=meet:V / uns=us:R / um acht=at eight:T / am Bahnhof=at-the station:L', why: 'Where do we meet? → **wo?** → Dativ → an dem = **am** Bahnhof.' }
  ] },

/* ------------------------------------------------------------------ 8 */
{ id: 'perfekt', n: 8, lvl: 'A2', title: 'Das Perfekt', sub: 'haben/sein + Partizip II',
  rules: 'Spoken past: haben or sein in position 2, Partizip II at the very end (verb bracket). sein for movement from A to B, change of state, and sein/bleiben/passieren. Partizip: ge-…-t (regular), ge-…-en (irregular), no ge- for -ieren and be-/ver-/er-/ent- verbs, -ge- in the middle of separable verbs.',
  teach: [
    { h: 'Spoken past = Perfekt', p: 'In conversation Germans talk about the past with the **Perfekt**: **haben/sein** in position 2 + the **Partizip II** at the very end. It’s the same bracket as with modal verbs.',
      s: 'Ich=I:S / habe=have:V / gestern=yesterday:T / lange=long:M / gearbeitet=worked:VE', en: 'I worked late yesterday.', tools: ['klammer'] },
    { h: 'Building the Partizip II', p: 'Regular: **ge- + stem + -t** → gemacht, gekauft, gearbeitet. Irregular: **ge- + (changed) stem + -en** → geschrieben, gefunden, getrunken, gegessen.',
      s: 'Ich=I:S / habe=have:V / die E-Mail=the email:A / schon=already:T / geschrieben=written:VE', en: 'I’ve already written the email.' },
    { h: 'Separable verbs & verbs without ge-', p: 'Separable verbs put **-ge-** in the middle: an**ge**rufen, ein**ge**kauft, auf**ge**standen. **No ge-** at all: verbs on **-ieren** (telefoniert, studiert) and verbs with **be-, ver-, er-, ent-** (bekommen, verstanden, erklärt).',
      more: [{ s: 'Ich=I:S / habe=have:V / dich=you:A / gestern=yesterday:T / angerufen=called:VE', en: 'I called you yesterday.' },
             { s: 'Hast=have:V / du=you:S / das=that:A / verstanden=understood:VE', end: '?', en: 'Did you understand that?' }] },
    { h: 'haben or sein?', p: 'Most verbs use **haben**. Use **sein** for **movement from A to B** (gehen, fahren, fliegen, kommen), **change of state** (aufstehen, einschlafen, werden) — plus **sein, bleiben, passieren**.',
      more: [{ s: 'Ich=I:S / bin=am:V / mit dem Zug=with the train:M / nach Berlin=to Berlin:L / gefahren=driven:VE', en: 'I went to Berlin by train.' },
             { s: 'Was=what:Q / ist=is:V / passiert=happened:VE', end: '?', en: 'What happened?' }],
      note: 'Trick: if you can draw an **arrow from A to B**, it’s **sein**.' }
  ],
  ex: [
    { t: 'build', q: '“I worked a lot yesterday.”', s: 'Ich=I:S / habe=have:V / gestern=yesterday:T / viel=much:M / gearbeitet=worked:VE', alt: ['Gestern / habe / ich / viel / gearbeitet'], why: '**habe** in position 2, **gearbeitet** closes the bracket.' },
    { t: 'pick', q: 'haben or sein?', q2: 'Ich ___ am Wochenende nach Hamburg gefahren.', o: ['habe', 'bin'], a: 1, s: 'Ich=I:S / bin=am:V / am Wochenende=at-the weekend:T / nach Hamburg=to Hamburg:L / gefahren=driven:VE', why: 'fahren = movement from A to B → **sein**.' },
    { t: 'pick', q: 'haben or sein?', q2: 'Wir ___ gestern Pizza gegessen.', o: ['haben', 'sind'], a: 0, s: 'Wir=we:S / haben=have:V / gestern=yesterday:T / Pizza=pizza:A / gegessen=eaten:VE', why: 'essen is no movement and no change of state → **haben**.' },
    { t: 'build', q: '“Have you already called the doctor?”', s: 'Hast=have:V / du=you:S / den Arzt=the doctor:A / schon=already:T / angerufen=called:VE', end: '?', alt: ['Hast / du / schon / den Arzt / angerufen'], why: 'Yes/no question: hast first, Partizip at the end. Separable: an**ge**rufen.' },
    { t: 'pick', q: 'Partizip II of „einkaufen“', q2: 'Ich habe im Supermarkt ___.', o: ['geeinkauft', 'eingekauft', 'einkaufte'], a: 1, s: 'Ich=I:S / habe=have:V / im Supermarkt=in-the supermarket:L / eingekauft=shopped:VE', why: 'Separable verb → **-ge-** goes between prefix and stem: ein**ge**kauft.' },
    { t: 'fix', q: 'Close the bracket correctly.', bad: 'Ich habe gearbeitet gestern im Büro.', s: 'Ich=I:S / habe=have:V / gestern=yesterday:T / im Büro=in-the office:L / gearbeitet=worked:VE', alt: ['Gestern / habe / ich / im Büro / gearbeitet'], why: 'Unlike English, the Partizip goes to the **very end**.' },
    { t: 'build', q: '“What happened?”', s: 'Was=what:Q / ist=is:V / passiert=happened:VE', end: '?', why: '**passieren** always takes **sein**.' },
    { t: 'pick', q: 'Choose the Partizip.', q2: 'Ich habe Informatik ___.', o: ['gestudiert', 'studiert'], a: 1, s: 'Ich=I:S / habe=have:V / Informatik=computer-science:A / studiert=studied:VE', why: 'Verbs on **-ieren** never get ge-: studiert, telefoniert, repariert.' },
    { t: 'build', q: '“I got up late this morning.”', s: 'Ich=I:S / bin=am:V / heute Morgen=today morning:T / spät=late:T / aufgestanden=got-up:VE', alt: ['Heute Morgen / bin / ich / spät / aufgestanden'], why: 'aufstehen = change of state → **sein**. Separable → auf**ge**standen.' },
    { t: 'pick', q: 'Choose the Partizip.', q2: 'Ich habe die Aufgabe nicht ___.', o: ['geverstanden', 'verstanden', 'verstehte'], a: 1, s: 'Ich=I:S / habe=have:V / die Aufgabe=the task:A / nicht=not:N / verstanden=understood:VE', why: '**ver-** verbs take no ge-: verstanden.' },
    { t: 'build', q: '“We stayed at home at the weekend.”', s: 'Wir=we:S / sind=are:V / am Wochenende=at-the weekend:T / zu Hause=at home:L / geblieben=stayed:VE', alt: ['Am Wochenende / sind / wir / zu Hause / geblieben'], why: '**bleiben** takes sein — even though nobody moves. Learn it as an exception.' },
    { t: 'build', q: '“I bought a new laptop last week.”', s: 'Ich=I:S / habe=have:V / letzte Woche=last week:T / einen neuen Laptop=a new laptop:A / gekauft=bought:VE', alt: ['Letzte Woche / habe / ich / einen neuen Laptop / gekauft'], why: 'Time before the object, Partizip at the end.' }
  ] },

/* ------------------------------------------------------------------ 9 */
{ id: 'praet', n: 9, lvl: 'A2', title: 'Präteritum & Plusquamperfekt', sub: 'war · hatte · musste · before the past',
  rules: 'Präteritum is the written past; in speech use it for sein (war), haben (hatte) and modal verbs (konnte, musste, wollte…). Regular: stem + -te. Plusquamperfekt = hatte/war + Partizip II for something that happened before another past event.',
  teach: [
    { h: 'The written past', p: 'News, stories and reports use the **Präteritum**. When you speak, you mostly need it for **sein, haben** and the **modal verbs**: war, hatte, konnte, musste, wollte, sollte, durfte.',
      s: 'Gestern=yesterday:T / war=was:V / ich=I:S / krank=sick:X', en: 'I was ill yesterday.',
      more: [{ s: 'Ich=I:S / hatte=had:V / keine Zeit=no time:A', en: 'I didn’t have time.' },
             { s: 'Ich=I:S / musste=had-to:V / länger=longer:M / arbeiten=work:VE', en: 'I had to work longer.' }] },
    { h: 'The forms', p: 'Regular: stem + **-te**: machte, kaufte, arbeitete. Irregular verbs get a new stem: ging, kam, fuhr, schrieb, fand, aß. **ich and er/sie/es are always identical**: ich war — er war, ich ging — sie ging.',
      s: 'Er=he:S / kam=came:V / um neun Uhr=at nine clock:T / ins Büro=into-the office:L', en: 'He came into the office at nine.' },
    { h: 'Plusquamperfekt: before the past', p: 'To say that something had happened **before** another past event: **hatte/war + Partizip II**. Same bracket, same haben/sein rule.',
      s: 'Ich=I:S / hatte=had:V / den Bericht=the report:A / schon=already:T / geschrieben=written:VE', en: 'I had already written the report.',
      more: [{ s: 'Der Zug=the train:S / war=was:V / schon=already:T / abgefahren=departed:VE', en: 'The train had already left.' }],
      note: 'You’ll use it most with **nachdem** (Lektion 12): _Nachdem ich gegessen **hatte**, …_' }
  ],
  ex: [
    { t: 'pick', q: 'Choose the form.', q2: 'Letzte Woche ___ ich keine Zeit.', o: ['habe', 'hatte', 'hat'], a: 1, s: 'Letzte Woche=last week:T / hatte=had:V / ich=I:S / keine Zeit=no time:A', why: 'haben in the past → **hatte**.' },
    { t: 'pick', q: 'Choose the form.', q2: 'Gestern ___ wir im Kino.', o: ['waren', 'sind', 'war'], a: 0, s: 'Gestern=yesterday:T / waren=were:V / wir=we:S / im Kino=in-the cinema:L', why: 'sein, past, wir → **waren**.' },
    { t: 'build', q: '“I couldn’t come yesterday.”', s: 'Ich=I:S / konnte=could:V / gestern=yesterday:T / nicht=not:N / kommen=come:VE', alt: ['Gestern / konnte / ich / nicht / kommen'], why: 'Modal in the Präteritum works like always: konnte (2) … kommen (end).' },
    { t: 'build', q: '“Yesterday I had to work longer.”', s: 'Gestern=yesterday:T / musste=had-to:V / ich=I:S / länger=longer:M / arbeiten=work:VE', alt: ['Ich / musste / gestern / länger / arbeiten'], why: '**musste** (no umlaut in the past!) in position 2, arbeiten at the end.' },
    { t: 'pick', q: 'Präteritum of „gehen“', q2: 'Er ___ früh nach Hause.', o: ['gehte', 'ging', 'gang'], a: 1, s: 'Er=he:S / ging=went:V / früh=early:T / nach Hause=to home:L', why: 'gehen is irregular: **ging**.' },
    { t: 'pick', q: 'Choose the form.', q2: 'Als Kind ___ ich Pilot werden.', o: ['wollte', 'will', 'wolltet'], a: 0, s: 'Als Kind=as child:T / wollte=wanted:V / ich=I:S / Pilot=pilot:X / werden=become:VE', why: 'ich in the Präteritum = same as er: **wollte**.' },
    { t: 'build', q: '“I had already eaten.”', s: 'Ich=I:S / hatte=had:V / schon=already:T / gegessen=eaten:VE', why: 'Plusquamperfekt: **hatte** + Partizip II.' },
    { t: 'build', q: '“The train had already left.”', s: 'Der Zug=the train:S / war=was:V / schon=already:T / abgefahren=departed:VE', why: 'abfahren = movement → **war** + Partizip.' },
    { t: 'pick', q: 'Präteritum of „schreiben“', q2: 'Sie ___ einen Brief an ihre Oma.', o: ['schreibte', 'schrieb', 'schrob'], a: 1, s: 'Sie=she:S / schrieb=wrote:V / einen Brief=a letter:A / an ihre Oma=to her grandma:P', why: 'schreiben is irregular: **schrieb**.' },
    { t: 'fix', q: 'Fix the word order.', bad: 'Ich musste arbeiten gestern lange.', s: 'Ich=I:S / musste=had-to:V / gestern=yesterday:T / lange=long:M / arbeiten=work:VE', alt: ['Gestern / musste / ich / lange / arbeiten'], why: 'Infinitive to the end; time and manner inside the bracket.' },
    { t: 'pick', q: 'Which sounds natural in a WhatsApp message to a friend?', o: ['Ich habe gestern Pizza gegessen.', 'Ich aß gestern Pizza.'], a: 0, s: 'Ich=I:S / habe=have:V / gestern=yesterday:T / Pizza=pizza:A / gegessen=eaten:VE', why: 'Speaking and chatting → **Perfekt**. „Ich aß“ sounds like a novel.' },
    { t: 'build', q: '“Were you at the meeting?”', s: 'Warst=were:V / du=you:S / beim Meeting=at-the meeting:L', end: '?', why: 'Yes/no question with sein in the past: **Warst** du …?' }
  ] },

/* ------------------------------------------------------------------ 10 */
{ id: 'aduso', n: 10, lvl: 'A2', title: 'ADUSO & Adverbien', sub: 'denn vs. deshalb · trotzdem · dann',
  rules: 'aber, denn, und, sondern, oder (ADUSO) stand in position 0 and change nothing. Adverbs like deshalb, trotzdem, dann, danach, außerdem, sonst take position 1, so the verb comes right after them.',
  teach: [
    { h: 'ADUSO: position 0', p: '**a**ber, **d**enn, **u**nd, **s**ondern, **o**der join two main clauses. They sit in **position 0** — they don’t count — so the second clause starts completely normally.',
      s: 'Ich=I:S / bin=am:V / müde=tired:X / aber=but:C / ich=I:S / muss=must:V / noch=still:T / arbeiten=work:VE', en: 'I’m tired, but I still have to work.', tools: ['aduso'],
      more: [{ s: 'Ich=I:S / bleibe=stay:V / zu Hause=at home:L / denn=because:C / ich=I:S / bin=am:V / krank=sick:X', en: 'I’m staying at home, because I’m ill.' }] },
    { h: 'Adverbs ARE position 1', p: '**deshalb / deswegen** (that’s why), **trotzdem** (anyway), **dann / danach** (then, after that), **außerdem** (also), **sonst** (otherwise) are not position 0 — they **fill position 1**. So the verb comes right after them, and the subject moves behind it.',
      more: [{ s: 'Ich=I:S / bin=am:V / krank=sick:X / , deshalb=that’s-why:K / bleibe=stay:V / ich=I:S / zu Hause=at home:L', en: 'I’m ill, that’s why I’m staying at home.' },
             { s: 'Es=it:S / regnet=rains:V / , trotzdem=anyway:K / gehe=go:V / ich=I:S / joggen=jog:VE', en: 'It’s raining, but I’m going jogging anyway.' }] },
    { h: 'Same meaning, three word orders', p: 'This is the heart of German sentence building. One idea, three connector families, three verb positions:',
      ladder: [{ s: 'Ich=I:S / komme=come:V / nicht=not:N / denn=because:C / ich=I:S / habe=have:V / keine Zeit=no time:A', en: 'denn → position 0 → verb stays 2nd' },
               { s: 'Ich=I:S / habe=have:V / keine Zeit=no time:A / , deshalb=that’s-why:K / komme=come:V / ich=I:S / nicht=not:N', en: 'deshalb → position 1 → verb right after it' },
               { s: 'Ich=I:S / komme=come:V / nicht=not:N / weil=because:J / ich=I:S / keine Zeit=no time:A / habe=have:VF', en: 'weil → verb kicker → verb to the end (Lektion 11)' }] },
    { h: 'und / oder: skip the repeated subject', p: 'After **und** and **oder** you can drop a subject that repeats.',
      s: 'Ich=I:S / stehe=stand:V / um sieben=at seven:T / auf=up:VE / und=and:C / trinke=drink:V / einen Kaffee=a coffee:A', en: 'I get up at seven and drink a coffee.' }
  ],
  ex: [
    { t: 'pick', q: 'Look at the verb after the gap.', q2: 'Ich bin müde, ___ ich habe schlecht geschlafen.', o: ['denn', 'weil', 'deshalb'], a: 0, s: 'Ich=I:S / bin=am:V / müde=tired:X / denn=because:C / ich=I:S / habe=have:V / schlecht=badly:M / geschlafen=slept:VE', why: 'After the gap comes „ich habe“ — normal order → position-0 word: **denn**.', wrong: { 1: '**weil** would kick the verb to the end: … weil ich schlecht geschlafen **habe**.', 2: '**deshalb** takes position 1, so the verb would follow directly: … deshalb **habe** ich …' } },
    { t: 'pick', q: 'Look at the verb after the gap.', q2: 'Ich habe schlecht geschlafen, ___ bin ich müde.', o: ['denn', 'deshalb', 'aber'], a: 1, s: 'Ich=I:S / habe=have:V / schlecht=badly:M / geschlafen=slept:VE / , deshalb=that’s-why:K / bin=am:V / ich=I:S / müde=tired:X', why: 'The verb comes right after the gap → the gap is position 1 → adverb: **deshalb**.' },
    { t: 'build', q: '“The flat is small, but it’s cheap.”', s: 'Die Wohnung=the flat:S / ist=is:V / klein=small:X / aber=but:C / sie=it:S / ist=is:V / günstig=cheap:X', why: '**aber** = position 0, the second clause starts normally: sie ist …' },
    { t: 'build', q: '“I’m ill, that’s why I’m staying at home.”', s: 'Ich=I:S / bin=am:V / krank=sick:X / , deshalb=that’s-why:K / bleibe=stay:V / ich=I:S / zu Hause=at home:L', why: '**deshalb** fills position 1 → bleibe → ich.' },
    { t: 'fix', q: 'Fix the second clause.', bad: 'Es regnet, trotzdem ich gehe joggen.', s: 'Es=it:S / regnet=rains:V / , trotzdem=anyway:K / gehe=go:V / ich=I:S / joggen=jog:VE', why: '**trotzdem** is position 1, so the verb must come right after it.' },
    { t: 'build', q: '“We’ll eat first, then we’ll go to the cinema.”', s: 'Wir=we:S / gehen=go:V / zuerst=first:T / essen=eat:VE / , dann=then:T / gehen=go:V / wir=we:S / ins Kino=into-the cinema:L', why: '**dann** takes position 1 → gehen → wir.' },
    { t: 'pick', q: 'Choose the connector.', q2: 'Ich komme nicht mit, ___ ich habe keine Zeit.', o: ['denn', 'deshalb', 'trotzdem'], a: 0, s: 'Ich=I:S / komme=come:V / nicht=not:N / mit=along:VE / denn=because:C / ich=I:S / habe=have:V / keine Zeit=no time:A', why: 'A reason + normal word order after it → **denn**.' },
    { t: 'pick', q: 'Choose the connector.', q2: 'Das ist kein Tee, ___ Kaffee.', o: ['aber', 'sondern', 'oder'], a: 1, s: 'Das=that:S / ist=is:V / kein Tee=no tea:X / sondern=but-rather:C / Kaffee=coffee:X', why: 'After a negation, the correction comes with **sondern**.' },
    { t: 'build', q: '“I’m learning German, because I want to work in Germany.” (use denn)', s: 'Ich=I:S / lerne=learn:V / Deutsch=German:A / denn=because:C / ich=I:S / will=want:V / in Deutschland=in Germany:L / arbeiten=work:VE', why: 'denn = position 0 → „ich will … arbeiten“ is a normal main clause with a bracket.' },
    { t: 'pick', q: 'Choose the connector.', q2: 'Hast du heute Zeit, ___ sollen wir es morgen machen?', o: ['oder', 'aber', 'sonst'], a: 0, s: 'Hast=have:V / du=you:S / heute=today:T / Zeit=time:A / oder=or:C / sollen=should:V / wir=we:S / es=it:A / morgen=tomorrow:T / machen=do:VE', end: '?', why: 'Two alternatives → **oder**, position 0. The second question starts with its verb.' },
    { t: 'build', q: '“I have little time, but I’m coming anyway.”', s: 'Ich=I:S / habe=have:V / wenig Zeit=little time:A / , trotzdem=anyway:K / komme=come:V / ich=I:S', why: '**trotzdem** → position 1 → komme ich.' },
    { t: 'pick', q: 'Which is correct?', o: ['Ich war krank, deshalb ich habe gefehlt.', 'Ich war krank, deshalb habe ich gefehlt.'], a: 1, s: 'Ich=I:S / war=was:V / krank=sick:X / , deshalb=that’s-why:K / habe=have:V / ich=I:S / gefehlt=been-absent:VE', why: 'deshalb = position 1 → **habe** comes next.' }
  ] },

/* ------------------------------------------------------------------ 11 */
{ id: 'nebensatz', n: 11, lvl: 'A2', title: 'weil, dass, wenn, ob', sub: 'Verb kickers · side clauses · indirect questions',
  rules: 'weil, dass, wenn, ob and question words in indirect questions open a side clause and send the conjugated verb to the very end. A side clause in front fills position 1, so the main verb follows right after the comma (verb, verb).',
  teach: [
    { h: 'Verbkicker', p: '**weil, dass, wenn, ob** open a side clause (_Nebensatz_) and **kick the conjugated verb to the very end**. A comma always separates the two clauses.',
      s: 'Ich=I:S / bleibe=stay:V / zu Hause=at home:L / weil=because:J / ich=I:S / krank=sick:X / bin=am:VF', en: 'I’m staying at home because I’m ill.', tools: ['aduso'] },
    { h: 'Two verbs: the conjugated one is last', p: 'With a modal verb or Perfekt, the infinitive/Partizip comes first and the **conjugated verb is the very last word**. Separable verbs stay in one piece.',
      more: [{ s: 'Ich=I:S / gehe=go:V / früher=earlier:T / weil=because:J / ich=I:S / zum Arzt=to-the doctor:L / gehen=go:VE / muss=must:VF', en: 'I’m leaving earlier because I have to go to the doctor.' },
             { s: 'Ich=I:S / glaube=believe:V / dass=that:J / er=he:S / schon=already:T / angerufen=called:VE / hat=has:VF', en: 'I think he has already called.' },
             { s: 'Ich=I:S / hoffe=hope:V / dass=that:J / du=you:S / morgen=tomorrow:T / mitkommst=come-along:VF', en: 'I hope you’re coming along tomorrow.' }] },
    { h: 'Side clause first = position 1', p: 'Put the side clause first and it **fills position 1** — so the main verb comes right after the comma. **Verb, verb** is your proof the sentence is right.',
      s: 'Wenn=if:J / ich=I:S / Zeit=time:A / habe=have:VF / komme=come:V / ich=I:S / vorbei=by:VE', en: 'If I have time, I’ll drop by.' },
    { h: 'ob & indirect questions', p: '**ob** = whether (for yes/no questions). W-words (wann, wo, warum, wie…) are verb kickers too. Polite questions start with _Wissen Sie, …_ or _Können Sie mir sagen, …_',
      more: [{ s: 'Weißt=know:V / du=you:S / ob=whether:J / der Zug=the train:S / pünktlich=on-time:M / ist=is:VF', end: '?', en: 'Do you know whether the train is on time?' },
             { s: 'Können=can:V / Sie=you:S / mir=me:D / sagen=tell:VE / wann=when:J / der Kurs=the course:S / beginnt=begins:VF', end: '?', en: 'Could you tell me when the course starts?' }] }
  ],
  ex: [
    { t: 'build', q: '“I’m late because the train was delayed.”', s: 'Ich=I:S / komme=come:V / zu spät=too late:T / weil=because:J / der Zug=the train:S / Verspätung=delay:A / hatte=had:VF', why: '**weil** kicks „hatte“ to the very end.' },
    { t: 'pick', q: 'Choose the right side clause.', q2: 'Ich weiß, ___.', o: ['dass du recht hast', 'dass du hast recht'], a: 0, s: 'Ich=I:S / weiß=know:V / dass=that:J / du=you:S / recht=right:X / hast=have:VF', why: '**dass** = verb kicker → hast at the end.' },
    { t: 'build', q: '“If it rains, we’ll stay at home.”', s: 'Wenn=if:J / es=it:S / regnet=rains:VF / bleiben=stay:V / wir=we:S / zu Hause=at home:L', alt: ['Wir / bleiben / zu Hause / wenn / es / regnet'], why: 'Side clause in position 1 → **regnet, bleiben** (verb, verb).' },
    { t: 'fix', q: 'Fix the side clause.', bad: 'Ich lerne Deutsch, weil ich will in Deutschland arbeiten.', s: 'Ich=I:S / lerne=learn:V / Deutsch=German:A / weil=because:J / ich=I:S / in Deutschland=in Germany:L / arbeiten=work:VE / will=want:VF', why: 'After weil, the conjugated verb **will** goes to the very end — after the infinitive.' },
    { t: 'build', q: '“Do you know whether the shop is open?”', s: 'Weißt=know:V / du=you:S / ob=whether:J / der Laden=the shop:S / offen=open:X / ist=is:VF', end: '?', why: '**ob** = whether → ist at the end.' },
    { t: 'pick', q: 'Choose the main clause.', q2: 'Weil ich krank bin, ___ zu Hause.', o: ['ich bleibe', 'bleibe ich'], a: 1, s: 'Weil=because:J / ich=I:S / krank=sick:X / bin=am:VF / bleibe=stay:V / ich=I:S / zu Hause=at home:L', why: 'The side clause is position 1 → main verb next: **bin, bleibe**.' },
    { t: 'build', q: '“I think the meeting has already started.”', s: 'Ich=I:S / glaube=believe:V / dass=that:J / das Meeting=the meeting:S / schon=already:T / angefangen=started:VE / hat=has:VF', why: 'Perfekt in a side clause: Partizip first, **hat** last.' },
    { t: 'pick', q: 'Choose the indirect question.', q2: 'Kannst du mir sagen, ___?', o: ['wann der Bus kommt', 'wann kommt der Bus'], a: 0, s: 'Kannst=can:V / du=you:S / mir=me:D / sagen=tell:VE / wann=when:J / der Bus=the bus:S / kommt=comes:VF', end: '?', why: 'In an indirect question the W-word is a verb kicker: **kommt** at the end.' },
    { t: 'build', q: '“I’ll call you when I’m at home.”', s: 'Ich=I:S / rufe=call:V / dich=you:A / an=up:VE / wenn=when:J / ich=I:S / zu Hause=at home:L / bin=am:VF', why: 'Main clause closes its bracket (an), then the side clause with **bin** at the end.' },
    { t: 'pick', q: 'Separable verb in a side clause', q2: 'Ich hoffe, dass du morgen ___.', o: ['mitkommst', 'kommst mit', 'mit kommst'], a: 0, s: 'Ich=I:S / hoffe=hope:V / dass=that:J / du=you:S / morgen=tomorrow:T / mitkommst=come-along:VF', why: 'In a side clause the separable verb stays **in one piece** at the end.' },
    { t: 'build', q: '“If you have questions, write to me!” (du)', s: 'Wenn=if:J / du=you:S / Fragen=questions:A / hast=have:VF / schreib=write:V / mir=me:D', end: '!', why: '**hast, schreib** — verb, verb again.' },
    { t: 'pick', q: 'Which is correct?', o: ['Ich weiß nicht, ob er kommt.', 'Ich weiß nicht, ob kommt er.', 'Ich weiß nicht, wenn er kommt.'], a: 0, s: 'Ich=I:S / weiß=know:V / nicht=not:N / ob=whether:J / er=he:S / kommt=comes:VF', why: '“whether” = **ob** (not wenn), and the verb goes to the end.' }
  ] },

/* ------------------------------------------------------------------ 12 */
{ id: 'zeit', n: 12, lvl: 'B1', title: 'Zeit-Nebensätze', sub: 'als/wenn · bevor · nachdem · während · bis · seit',
  rules: 'als = one single time in the past; wenn = repeated or present/future. bevor = before, nachdem = after (nachdem + Plusquamperfekt when the main clause is in the past), während = while, bis = until, seit(dem) = since. All are verb kickers.',
  teach: [
    { h: 'als or wenn?', p: 'Past + **one single time** → **als**. **Every time** (repeated) or present/future → **wenn**.',
      more: [{ s: 'Als=when:J / ich=I:S / nach Deutschland=to Germany:L / gekommen=come:VE / bin=am:VF / konnte=could:V / ich=I:S / kein Deutsch=no German:A', en: 'When I came to Germany, I couldn’t speak any German.' },
             { s: 'Immer wenn=always when:J / ich=I:S / Stress=stress:A / habe=have:VF / gehe=go:V / ich=I:S / joggen=jog:VE', en: 'Whenever I’m stressed, I go jogging.' }] },
    { h: 'bevor & nachdem', p: '**bevor** = before. **nachdem** = after — and the earlier action goes one tense further back: past main clause → **nachdem + Plusquamperfekt**.',
      more: [{ s: 'Bevor=before:J / ich=I:S / zur Arbeit=to-the work:L / gehe=go:VF / trinke=drink:V / ich=I:S / einen Kaffee=a coffee:A', en: 'Before I go to work, I drink a coffee.' },
             { s: 'Nachdem=after:J / ich=I:S / gegessen=eaten:VE / hatte=had:VF / ging=went:V / ich=I:S / spazieren=walk:VE', en: 'After I had eaten, I went for a walk.' }] },
    { h: 'während, bis, seit', p: '**während** = while · **bis** = until · **seit / seitdem** = since (and it’s still true).',
      more: [{ s: 'Während=while:J / ich=I:S / koche=cook:VF / höre=listen:V / ich=I:S / Podcasts=podcasts:A', en: 'While I cook, I listen to podcasts.' },
             { s: 'Ich=I:S / warte=wait:V / bis=until:J / du=you:S / fertig=done:X / bist=are:VF', en: 'I’ll wait until you’re ready.' },
             { s: 'Seit=since:J / ich=I:S / in Berlin=in Berlin:L / wohne=live:VF / fahre=ride:V / ich=I:S / Fahrrad=bike:A', en: 'Since I’ve lived in Berlin, I cycle.' }] }
  ],
  ex: [
    { t: 'pick', q: 'als or wenn?', q2: '___ ich klein war, wohnte ich in Polen.', o: ['Wenn', 'Als'], a: 1, s: 'Als=when:J / ich=I:S / klein=small:X / war=was:VF / wohnte=lived:V / ich=I:S / in Polen=in Poland:L', why: 'Childhood = one period in the past → **als**.' },
    { t: 'pick', q: 'als or wenn?', q2: '___ ich nach Hause komme, koche ich.', o: ['Als', 'Wenn'], a: 1, s: 'Wenn=when:J / ich=I:S / nach Hause=to home:L / komme=come:VF / koche=cook:V / ich=I:S', why: 'Present / every time → **wenn**.' },
    { t: 'build', q: '“Before I go to bed, I read a book.”', s: 'Bevor=before:J / ich=I:S / ins Bett=into-the bed:L / gehe=go:VF / lese=read:V / ich=I:S / ein Buch=a book:A', alt: ['Ich / lese / ein Buch / bevor / ich / ins Bett / gehe'], why: 'bevor kicks „gehe“ to the end; then **gehe, lese** — verb, verb.' },
    { t: 'build', q: '“After I had finished work, I went home.”', s: 'Nachdem=after:J / ich=I:S / die Arbeit=the work:A / beendet=finished:VE / hatte=had:VF / ging=went:V / ich=I:S / nach Hause=to home:L', why: 'nachdem + **Plusquamperfekt** (beendet hatte), main clause in the Präteritum.' },
    { t: 'pick', q: 'Choose the tense.', q2: 'Nachdem ich gegessen ___, ging ich spazieren.', o: ['habe', 'hatte'], a: 1, s: 'Nachdem=after:J / ich=I:S / gegessen=eaten:VE / hatte=had:VF / ging=went:V / ich=I:S / spazieren=walk:VE', why: 'The main clause is in the past (ging) → the earlier action needs the Plusquamperfekt: **hatte**.' },
    { t: 'build', q: '“Wait until I call you!” (du)', s: 'Warte=wait:V / bis=until:J / ich=I:S / dich=you:A / anrufe=call:VF', end: '!', why: 'Command first, then **bis** kicks „anrufe“ (in one piece) to the end.' },
    { t: 'fix', q: 'Fix the main clause.', bad: 'Während ich koche, ich höre Musik.', s: 'Während=while:J / ich=I:S / koche=cook:VF / höre=listen:V / ich=I:S / Musik=music:A', why: 'The side clause is position 1 → the main verb comes next: **koche, höre**.' },
    { t: 'build', q: '“Since I’ve been working here, I’ve had less free time.”', s: 'Seit=since:J / ich=I:S / hier=here:L / arbeite=work:VF / habe=have:V / ich=I:S / weniger Freizeit=less free-time:A', why: '**seit** + present for something still true. arbeite, habe — verb, verb.' },
    { t: 'pick', q: 'Choose the connector.', q2: 'Ich räume auf, ___ die Gäste kommen.', o: ['bevor', 'nachdem', 'seit'], a: 0, s: 'Ich=I:S / räume=tidy:V / auf=up:VE / bevor=before:J / die Gäste=the guests:S / kommen=come:VF', why: 'Tidy up first, guests come later → **bevor**.' },
    { t: 'pick', q: 'als or wenn?', q2: '___ ich in Deutschland ankam, sprach ich kein Deutsch.', o: ['Als', 'Wenn', 'Bis'], a: 0, s: 'Als=when:J / ich=I:S / in Deutschland=in Germany:L / ankam=arrived:VF / sprach=spoke:V / ich=I:S / kein Deutsch=no German:A', why: 'One single moment in the past → **als**.' },
    { t: 'build', q: '“Every time I’m in Hamburg, I visit my friend.”', s: 'Immer wenn=always when:J / ich=I:S / in Hamburg=in Hamburg:L / bin=am:VF / besuche=visit:V / ich=I:S / meinen Freund=my friend:A', why: 'Repeated → **(immer) wenn**. bin, besuche — verb, verb.' },
    { t: 'pick', q: 'Which is correct?', o: ['Ich warte, bis du bist fertig.', 'Ich warte, bis du fertig bist.'], a: 1, s: 'Ich=I:S / warte=wait:V / bis=until:J / du=you:S / fertig=done:X / bist=are:VF', why: '**bis** is a verb kicker → bist at the end.' }
  ] }
);
