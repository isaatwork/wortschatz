/* Satzbau lessons 13–18 (B1). */
GL.push(
/* ------------------------------------------------------------------ 13 */
{ id: 'obwohl', n: 13, lvl: 'B1', title: 'obwohl, damit, um … zu', sub: 'Contrast & purpose · ohne … zu · statt … zu',
  rules: 'obwohl (although) is a verb kicker; trotzdem says the same with the verb in position 2. Purpose: um … zu + infinitive when the subject is the same, damit + verb at the end when the subjects differ. ohne … zu = without …ing, statt … zu = instead of …ing.',
  teach: [
    { h: 'obwohl vs. trotzdem', p: 'Same idea, two word orders. **obwohl** is a verb kicker. **trotzdem** is an adverb in position 1.',
      s: 'Ich=I:S / gehe=go:V / zur Arbeit=to-the work:L / obwohl=although:J / ich=I:S / krank=sick:X / bin=am:VF', en: 'I’m going to work although I’m ill.',
      more: [{ s: 'Ich=I:S / bin=am:V / krank=sick:X / , trotzdem=anyway:K / gehe=go:V / ich=I:S / zur Arbeit=to-the work:L', en: 'I’m ill, but I’m going to work anyway.' }], tools: ['aduso'] },
    { h: 'Purpose: um … zu or damit', p: '**um … zu + infinitive** when both parts have the **same subject**. **damit** + verb at the end when the subjects are **different**. In both, the verb goes to the end.',
      more: [{ s: 'Ich=I:S / lerne=learn:V / Deutsch=German:A / um=in-order:J / in Deutschland=in Germany:L / zu arbeiten=to work:VF', en: 'I’m learning German in order to work in Germany.' },
             { s: 'Ich=I:S / spreche=speak:V / langsam=slowly:M / damit=so-that:J / du=you:S / mich=me:A / verstehst=understand:VF', en: 'I speak slowly so that you understand me.' }],
      note: 'um … zu has **no subject and no conjugation** — just zu + infinitive at the end. Separable verbs put zu inside: um früh auf**zu**stehen.' },
    { h: 'ohne … zu & statt … zu', p: '**ohne … zu** = without …ing. **statt … zu** = instead of …ing. Same build as um … zu.',
      more: [{ s: 'Er=he:S / geht=goes:V / ohne=without:J / etwas=something:A / zu sagen=to say:VF', en: 'He leaves without saying anything.' },
             { s: 'Statt=instead-of:J / zu lernen=to study:VF / schaue=watch:V / ich=I:S / Serien=series:A', en: 'Instead of studying, I’m watching series.' }] }
  ],
  ex: [
    { t: 'build', q: '“I’m going for a walk although it’s raining.”', s: 'Ich=I:S / gehe=go:V / spazieren=walk:VE / obwohl=although:J / es=it:S / regnet=rains:VF', why: '**obwohl** kicks „regnet“ to the end.' },
    { t: 'pick', q: 'Look at the word order after the gap.', q2: '___ ich müde bin, lerne ich noch eine Stunde.', o: ['Obwohl', 'Trotzdem', 'Weil'], a: 0, s: 'Obwohl=although:J / ich=I:S / müde=tired:X / bin=am:VF / lerne=learn:V / ich=I:S / noch eine Stunde=still an hour:T', why: 'The verb „bin“ is at the end → verb kicker. The meaning is a contrast → **obwohl**.' },
    { t: 'pick', q: 'Look at the word order after the gap.', q2: 'Ich bin müde, ___ lerne ich noch eine Stunde.', o: ['obwohl', 'trotzdem'], a: 1, s: 'Ich=I:S / bin=am:V / müde=tired:X / , trotzdem=anyway:K / lerne=learn:V / ich=I:S / noch eine Stunde=still an hour:T', why: 'The verb comes right after the gap → position 1 → **trotzdem**.' },
    { t: 'build', q: '“I’m saving money in order to buy a car.”', s: 'Ich=I:S / spare=save:V / Geld=money:A / um=in-order:J / ein Auto=a car:A / zu kaufen=to buy:VF', why: 'Same subject (ich) → **um … zu**, with zu kaufen at the end.' },
    { t: 'build', q: '“I’m explaining it again so that you understand it.”', s: 'Ich=I:S / erkläre=explain:V / es=it:A / noch einmal=once more:T / damit=so-that:J / du=you:S / es=it:A / verstehst=understand:VF', why: 'Different subjects (ich / du) → **damit**, verb at the end.' },
    { t: 'pick', q: 'um or damit?', q2: 'Ich fahre nach Berlin, ___ meine Freundin zu besuchen.', o: ['um', 'damit', 'für'], a: 0, s: 'Ich=I:S / fahre=drive:V / nach Berlin=to Berlin:L / um=in-order:J / meine Freundin=my girlfriend:A / zu besuchen=to visit:VF', why: 'There is „zu besuchen“ and no second subject → **um … zu**.' },
    { t: 'pick', q: 'um or damit?', q2: 'Ich gebe dir meine Nummer, ___ du mich anrufen kannst.', o: ['um', 'damit'], a: 1, s: 'Ich=I:S / gebe=give:V / dir=you:D / meine Nummer=my number:A / damit=so-that:J / du=you:S / mich=me:A / anrufen=call:VE / kannst=can:VF', why: 'A new subject (du) → **damit**.' },
    { t: 'build', q: '“He left without saying goodbye.”', s: 'Er=he:S / ist=is:V / gegangen=gone:VE / ohne=without:J / sich=himself:R / zu verabschieden=to say-goodbye:VF', why: '**ohne … zu**: zu + infinitive at the very end.' },
    { t: 'fix', q: 'Something is missing — rebuild it.', bad: 'Ich lerne viel, um die Prüfung bestehen.', s: 'Ich=I:S / lerne=learn:V / viel=a-lot:M / um=in-order:J / die Prüfung=the exam:A / zu bestehen=to pass:VF', why: 'um always needs **zu** + infinitive.' },
    { t: 'build', q: '“Instead of cooking, we’re ordering pizza.”', s: 'Statt=instead-of:J / zu kochen=to cook:VF / bestellen=order:V / wir=we:S / Pizza=pizza:A', alt: ['Wir / bestellen / Pizza / statt / zu kochen'], why: 'The statt-part fills position 1 → **bestellen** right after the comma.' },
    { t: 'pick', q: 'Separable verb with um … zu', q2: 'Ich gehe früh ins Bett, um morgen früh ___.', o: ['aufzustehen', 'zu aufstehen', 'aufstehen zu'], a: 0, s: 'Ich=I:S / gehe=go:V / früh=early:T / ins Bett=into-the bed:L / um=in-order:J / morgen früh=tomorrow early:T / aufzustehen=to-get-up:VF', why: 'With separable verbs, **zu** goes between prefix and stem: auf**zu**stehen.' },
    { t: 'pick', q: 'Which is correct?', o: ['Obwohl es teuer ist, kaufe ich es.', 'Obwohl es teuer ist, ich kaufe es.', 'Obwohl es ist teuer, kaufe ich es.'], a: 0, s: 'Obwohl=although:J / es=it:S / teuer=expensive:X / ist=is:VF / kaufe=buy:V / ich=I:S / es=it:A', why: '„ist“ at the end of the side clause, then **verb, verb**: ist, kaufe.' }
  ] },

/* ------------------------------------------------------------------ 14 */
{ id: 'zuinf', n: 14, lvl: 'B1', title: 'Infinitiv mit zu', sub: 'versuchen, vergessen, Lust haben … + zu',
  rules: 'After verbs like versuchen, vergessen, anfangen, aufhören, vorhaben, planen and phrases like Lust haben, Zeit haben, es ist wichtig, the second verb comes as zu + infinitive at the end. Separable verbs put zu in the middle (anzurufen). Modal verbs never take zu.',
  teach: [
    { h: 'zu + infinitive at the end', p: 'After **versuchen, vergessen, anfangen, aufhören, vorhaben, planen, hoffen** and phrases like **Lust haben, Zeit haben, es ist wichtig/schwer**, the second verb comes as **zu + infinitive** at the very end of its group.',
      s: 'Ich=I:S / versuche=try:V / , jeden Tag=every day:T / Deutsch=German:A / zu sprechen=to speak:VE', en: 'I try to speak German every day.',
      more: [{ s: 'Ich=I:S / habe=have:V / keine Lust=no desire:A / , heute=today:T / zu kochen=to cook:VE', en: 'I don’t feel like cooking today.' },
             { s: 'Es=it:S / ist=is:V / wichtig=important:X / , pünktlich=on-time:M / zu sein=to be:VE', en: 'It’s important to be on time.' }] },
    { h: 'Separable verbs: zu in the middle', p: 'an**zu**rufen, auf**zu**stehen, ein**zu**kaufen, mit**zu**kommen — one word.',
      s: 'Ich=I:S / habe=have:V / vergessen=forgotten:VE / , dich=you:A / anzurufen=to-call:VE', en: 'I forgot to call you.' },
    { h: 'Modal verbs: never zu', p: 'After **können, müssen, wollen, sollen, dürfen, möchten** (and werden, lassen) — **no zu**.',
      more: [{ s: 'Ich=I:S / muss=must:V / morgen=tomorrow:T / arbeiten=work:VE', en: 'I have to work tomorrow. (no zu!)' },
             { s: 'Ich=I:S / habe=have:V / morgen=tomorrow:T / keine Zeit=no time:A / , einkaufen=shopping:M / zu gehen=to go:VE', en: 'I don’t have time to go shopping tomorrow.' }] }
  ],
  ex: [
    { t: 'build', q: '“I’m trying to get up earlier.”', s: 'Ich=I:S / versuche=try:V / , früher=earlier:T / aufzustehen=to-get-up:VE', why: 'versuchen + **zu**. Separable: auf**zu**stehen.' },
    { t: 'pick', q: 'zu or no zu?', q2: 'Ich muss heute länger ___.', o: ['arbeiten', 'zu arbeiten'], a: 0, s: 'Ich=I:S / muss=must:V / heute=today:T / länger=longer:M / arbeiten=work:VE', why: 'Modal verb → **never zu**.' },
    { t: 'pick', q: 'Choose the form.', q2: 'Ich habe vergessen, die Tür ___.', o: ['abschließen', 'abzuschließen', 'zu abschließen'], a: 1, s: 'Ich=I:S / habe=have:V / vergessen=forgotten:VE / , die Tür=the door:A / abzuschließen=to-lock:VE', why: 'vergessen + zu. Separable: ab**zu**schließen.' },
    { t: 'build', q: '“Do you feel like going to the cinema tonight?”', s: 'Hast=have:V / du=you:S / Lust=desire:A / , heute Abend=today evening:T / ins Kino=into-the cinema:L / zu gehen=to go:VE', end: '?', why: '**Lust haben** + zu + infinitive at the very end.' },
    { t: 'build', q: '“It’s important to ask questions.”', s: 'Es=it:S / ist=is:V / wichtig=important:X / , Fragen=questions:A / zu stellen=to ask:VE', why: '**es ist wichtig** + zu. Germans “stellen” a question.' },
    { t: 'pick', q: 'zu or no zu?', q2: 'Ich höre auf, so viel Kaffee ___.', o: ['trinken', 'zu trinken'], a: 1, s: 'Ich=I:S / höre=hear:V / auf=up:VE / , so viel Kaffee=so much coffee:A / zu trinken=to drink:VE', why: 'aufhören + **zu**.' },
    { t: 'build', q: '“I’m planning to move next year.” (vorhaben)', s: 'Ich=I:S / habe=have:V / vor=ahead:VE / , nächstes Jahr=next year:T / umzuziehen=to-move:VE', why: 'vorhaben splits (habe … vor), then **umzuziehen** — zu inside the separable verb.' },
    { t: 'fix', q: 'Fix the infinitive.', bad: 'Ich habe keine Zeit, heute zu einkaufen.', s: 'Ich=I:S / habe=have:V / keine Zeit=no time:A / , heute=today:T / einzukaufen=to-shop:VE', why: 'einkaufen is separable → ein**zu**kaufen, one word.' },
    { t: 'pick', q: 'zu or no zu?', q2: 'Wir können morgen ___.', o: ['telefonieren', 'zu telefonieren'], a: 0, s: 'Wir=we:S / können=can:V / morgen=tomorrow:T / telefonieren=phone:VE', why: 'können is a modal verb → **no zu**.' },
    { t: 'build', q: '“I’ve started to learn Spanish.”', s: 'Ich=I:S / habe=have:V / angefangen=started:VE / , Spanisch=Spanish:A / zu lernen=to learn:VE', why: 'Perfekt bracket closes (angefangen), then the zu-group follows.' },
    { t: 'pick', q: 'Which is correct?', o: ['Es ist schwer, eine Wohnung in München zu finden.', 'Es ist schwer, zu finden eine Wohnung in München.'], a: 0, s: 'Es=it:S / ist=is:V / schwer=hard:X / , eine Wohnung=a flat:A / in München=in Munich:L / zu finden=to find:VE', why: '**zu finden** always closes the group, at the very end.' },
    { t: 'build', q: '“Don’t forget to call me!” (du)', s: 'Vergiss=forget:V / nicht=not:N / , mich=me:A / anzurufen=to-call:VE', end: '!', why: 'Command first, then the zu-group: mich an**zu**rufen.' }
  ] },

/* ------------------------------------------------------------------ 15 */
{ id: 'relativ', n: 15, lvl: 'B1', title: 'Relativsätze', sub: 'der, die, das … who/which · with prepositions',
  rules: 'A relative clause describes a noun. The relative pronoun is a verb kicker. Gender and number come from the noun, the case from the pronoun’s job inside the relative clause. Forms = definite article, except Dativ plural denen and Genitiv dessen/deren. With a preposition it goes first: mit dem, bei der. After alles, nichts, etwas, das → was.',
  teach: [
    { h: 'Describe a noun with a side clause', p: 'A relative clause adds information about a noun. The **relative pronoun** (der, die, das…) is a verb kicker — the verb goes to the end.',
      s: 'Das=that:S / ist=is:V / der Kollege=the colleague:X / der=who:J / neben mir=next-to me:L / sitzt=sits:VF', en: 'That’s the colleague who sits next to me.' },
    { h: 'The case comes from INSIDE', p: 'Gender and number come from the noun. The **case** comes from the pronoun’s job in the relative clause. Ask the question inside the clause: wer? wen? wem?',
      more: [{ s: 'Das=that:S / ist=is:V / die Frau=the woman:X / die=who:J / mir=me:D / geholfen=helped:VE / hat=has:VF', en: 'That’s the woman who helped me. (wer hat geholfen? → Nom.)' },
             { s: 'Das=that:S / ist=is:V / der Laptop=the laptop:X / den=which:J / ich=I:S / gekauft=bought:VE / habe=have:VF', en: 'That’s the laptop I bought. (wen/was habe ich gekauft? → Akk.)' },
             { s: 'Das=that:S / ist=is:V / der Kollege=the colleague:X / dem=whom:J / ich=I:S / helfe=help:VF', en: 'That’s the colleague I help. (wem helfe ich? → Dat.)' }],
      note: 'The forms are the definite article — except **Dativ plural: denen** and Genitiv **dessen / deren**.' },
    { h: 'With a preposition', p: 'If the verb needs a preposition, it moves to the **front** of the relative clause together with the pronoun: **mit dem, bei der, für die, in dem…**',
      more: [{ s: 'Das=that:S / ist=is:V / die Firma=the company:X / bei der=at which:J / ich=I:S / arbeite=work:VF', en: 'That’s the company I work for.' },
             { s: 'Das=that:S / ist=is:V / der Kollege=the colleague:X / mit dem=with whom:J / ich=I:S / zusammenarbeite=work-together:VF', en: 'That’s the colleague I work with.' }],
      note: 'English can drop the pronoun (“the laptop I bought”). German **never** can.' },
    { h: 'was after alles, nichts, etwas', p: 'After **alles, nichts, etwas, vieles, das** the relative pronoun is **was**.',
      s: 'Das=that:S / ist=is:V / alles=everything:X / was=that:J / ich=I:S / weiß=know:VF', en: 'That’s all I know.' }
  ],
  ex: [
    { t: 'pick', q: 'Choose the relative pronoun.', q2: 'Das ist der Mann, ___ im dritten Stock wohnt.', o: ['der', 'den', 'dem'], a: 0, s: 'Das=that:S / ist=is:V / der Mann=the man:X / der=who:J / im dritten Stock=in-the third floor:L / wohnt=lives:VF', why: 'Who lives there? → he is the subject → Nominativ **der**.' },
    { t: 'pick', q: 'Choose the relative pronoun.', q2: 'Das ist die Wohnung, ___ ich gemietet habe.', o: ['die', 'der', 'den'], a: 0, s: 'Das=that:S / ist=is:V / die Wohnung=the flat:X / die=which:J / ich=I:S / gemietet=rented:VE / habe=have:VF', why: 'I rented what? → Akkusativ, feminine → **die**.' },
    { t: 'pick', q: 'Choose the relative pronoun.', q2: 'Wie heißt der Kollege, ___ du geholfen hast?', o: ['den', 'dem', 'der'], a: 1, s: 'Wie=how:Q / heißt=is-called:V / der Kollege=the colleague:S / dem=whom:J / du=you:S / geholfen=helped:VE / hast=have:VF', end: '?', why: 'helfen + Dativ → masculine Dativ → **dem**.' },
    { t: 'build', q: '“That’s the boss who hired me.”', s: 'Das=that:S / ist=is:V / der Chef=the boss:X / der=who:J / mich=me:A / eingestellt=hired:VE / hat=has:VF', why: 'der = verb kicker → „hat“ last, after the Partizip.' },
    { t: 'build', q: '“I’m looking for a flat that has a balcony.”', s: 'Ich=I:S / suche=look-for:V / eine Wohnung=a flat:A / die=which:J / einen Balkon=a balcony:A / hat=has:VF', why: 'die Wohnung → **die**; the verb „hat“ goes to the end.' },
    { t: 'pick', q: 'Choose the right start.', q2: 'Das ist die Firma, ___ ich arbeite.', o: ['die', 'bei der', 'bei die'], a: 1, s: 'Das=that:S / ist=is:V / die Firma=the company:X / bei der=at which:J / ich=I:S / arbeite=work:VF', why: 'arbeiten **bei** + Dativ → **bei der**.' },
    { t: 'fix', q: 'Fix the relative clause.', bad: 'Das ist das Buch, das ich habe gelesen.', s: 'Das=that:S / ist=is:V / das Buch=the book:X / das=which:J / ich=I:S / gelesen=read:VE / habe=have:VF', why: 'Relative pronoun = verb kicker → **habe** at the very end.' },
    { t: 'pick', q: 'Dativ plural!', q2: 'Die Kollegen, mit ___ ich arbeite, sind sehr nett.', o: ['denen', 'den', 'die'], a: 0, why: 'mit + Dativ, plural → the special form **denen**.' },
    { t: 'build', q: '“Is that the laptop you bought?”', s: 'Ist=is:V / das=that:S / der Laptop=the laptop:X / den=which:J / du=you:S / gekauft=bought:VE / hast=have:VF', end: '?', why: 'English drops “which”, German needs **den** (you bought it → Akkusativ).' },
    { t: 'pick', q: 'Choose the relative pronoun.', q2: 'Das ist alles, ___ ich weiß.', o: ['das', 'was', 'welches'], a: 1, s: 'Das=that:S / ist=is:V / alles=everything:X / was=that:J / ich=I:S / weiß=know:VF', why: 'After **alles** → **was**.' },
    { t: 'build', q: '“That’s the city where I was born.”', s: 'Das=that:S / ist=is:V / die Stadt=the city:X / in der=in which:J / ich=I:S / geboren=born:VE / bin=am:VF', why: 'in + die Stadt (wo?) → **in der**. „bin“ last.' },
    { t: 'pick', q: 'Choose the relative pronoun.', q2: 'Kennst du jemanden, ___ ein Zimmer vermietet?', o: ['der', 'den', 'was'], a: 0, s: 'Kennst=know:V / du=you:S / jemanden=someone:A / der=who:J / ein Zimmer=a room:A / vermietet=rents-out:VF', end: '?', why: 'That person rents out a room → subject → **der**.' }
  ] },

/* ------------------------------------------------------------------ 16 */
{ id: 'adjektiv', n: 16, lvl: 'B1', title: 'Adjektivendungen', sub: 'The signal rule',
  rules: 'Gender and case are shown once before a noun. If the article shows it (der, den, dem…), the adjective takes -e or -en. If the article is silent (ein, kein, mein for der/das) or missing, the adjective takes the strong ending (-er, -es, -em…).',
  teach: [
    { h: 'One signal per noun', p: 'German shows gender and case **once** in front of a noun — like a signal. Either the **article** gives it, or the **adjective** does. Never neither, never both.',
      s: 'Ich=I:S / habe=have:V / einen neuen Laptop=a new laptop:A', en: 'I have a new laptop.', tools: ['signal'] },
    { h: 'After der/die/das: -e or -en', p: 'The article already signals, so the adjective relaxes: **-e** in the 5 easy spots (Nom. der/die/das, Akk. die/das), **-en** everywhere else.',
      more: [{ s: 'Der neue Kollege=the new colleague:S / ist=is:V / nett=nice:X', en: 'The new colleague is nice.' },
             { s: 'Ich=I:S / kenne=know:V / den neuen Kollegen=the new colleague:A', en: 'I know the new colleague.' },
             { s: 'Ich=I:S / spreche=speak:V / mit der neuen Kollegin=with the new colleague:P', en: 'I’m talking to the new colleague.' }] },
    { h: 'After ein: the adjective signals', p: '**ein** is silent: _ein Laptop_ (der) and _ein Handy_ (das) look the same. So the adjective must show it: ein neu**er** Laptop · ein neu**es** Handy · eine neu**e** Wohnung.',
      more: [{ s: 'Das=that:S / ist=is:V / ein guter Plan=a good plan:X', en: 'That’s a good plan.' },
             { s: 'Das=that:S / ist=is:V / ein gutes Angebot=a good offer:X', en: 'That’s a good offer.' }] },
    { h: 'No article: the adjective takes over', p: 'With no article the adjective carries the full signal, like an article would: schwarz**er** Kaffee (der), bei schlecht**em** Wetter (dem), mit freundlich**en** Grüßen (Dat. plural).',
      s: 'Ich=I:S / trinke=drink:V / gern=gladly:M / schwarzen Kaffee=black coffee:A', en: 'I like drinking black coffee.' }
  ],
  ex: [
    { t: 'pick', q: 'Choose the ending.', q2: 'Ich brauche einen ___ Laptop.', o: ['neue', 'neuen', 'neuer'], a: 1, s: 'Ich=I:S / brauche=need:V / einen neuen Laptop=a new laptop:A', why: '**einen** already signals masculine Akkusativ → adjective relaxes: **-en**.' },
    { t: 'pick', q: 'Choose the ending.', q2: 'Das ist eine ___ Idee!', o: ['gut', 'gute', 'guten'], a: 1, s: 'Das=that:S / ist=is:V / eine gute Idee=a good idea:X', end: '!', why: 'eine + feminine Nominativ → **-e**.' },
    { t: 'pick', q: 'Choose the ending.', q2: 'Der ___ Chef ist sehr nett.', o: ['neue', 'neuen', 'neuer'], a: 0, s: 'Der neue Chef=the new boss:S / ist=is:V / sehr nett=very nice:X', why: 'der (Nominativ) is one of the 5 easy spots → **-e**.' },
    { t: 'pick', q: 'Choose the ending.', q2: 'Ich wohne in einer ___ Wohnung.', o: ['kleine', 'kleinen', 'kleiner'], a: 1, s: 'Ich=I:S / wohne=live:V / in einer kleinen Wohnung=in a small flat:L', why: '**einer** signals Dativ feminine → adjective: **-en**.' },
    { t: 'pick', q: 'Choose the ending.', q2: 'Das ist ein ___ Handy.', o: ['teurer', 'teures', 'teure'], a: 1, s: 'Das=that:S / ist=is:V / ein teures Handy=an expensive phone:X', why: 'ein is silent, das Handy → adjective signals neuter: **-es** (teuer drops its e: teures).' },
    { t: 'pick', q: 'Choose the ending.', q2: 'Ich trinke gern ___ Tee.', o: ['grünen', 'grüner', 'grünem'], a: 0, s: 'Ich=I:S / trinke=drink:V / gern=gladly:M / grünen Tee=green tea:A', why: 'No article, der Tee, Akkusativ → the adjective takes the article ending: (de)**n** → grün**en**.' },
    { t: 'pick', q: 'The classic email ending', q2: 'Mit ___ Grüßen', o: ['freundliche', 'freundlichen', 'freundlicher'], a: 1, why: 'mit + Dativ plural, no article → **-en**: Mit freundlich**en** Grüßen.' },
    { t: 'pick', q: 'Choose the ending.', q2: 'Ich spreche mit dem ___ Kunden.', o: ['neue', 'neuen'], a: 1, s: 'Ich=I:S / spreche=speak:V / mit dem neuen Kunden=with the new customer:P', why: 'dem already signals → **-en** (not an easy spot).' },
    { t: 'pick', q: 'Job advert German', q2: 'Wir suchen einen ___ Mitarbeiter.', o: ['motivierte', 'motivierten', 'motivierter'], a: 1, s: 'Wir=we:S / suchen=look-for:V / einen motivierten Mitarbeiter=a motivated employee:A', why: 'einen signals masculine Akkusativ → **-en**.' },
    { t: 'pick', q: 'Choose the ending.', q2: 'Das ist ein ___ Tag!', o: ['schöner', 'schönen', 'schönes'], a: 0, s: 'Das=that:S / ist=is:V / ein schöner Tag=a nice day:X', end: '!', why: 'ein is silent, der Tag, Nominativ → adjective signals: **-er**.' },
    { t: 'pick', q: 'Choose the ending.', q2: 'Bei ___ Wetter bleibe ich zu Hause.', o: ['schlechtem', 'schlechten', 'schlechtes'], a: 0, s: 'Bei schlechtem Wetter=at bad weather:K / bleibe=stay:V / ich=I:S / zu Hause=at home:L', why: 'bei + Dativ, das Wetter, no article → adjective takes (de)**m**: schlecht**em**.' },
    { t: 'pick', q: 'Choose the ending.', q2: 'Die ___ Kollegen sind nett.', o: ['neue', 'neuen'], a: 1, s: 'Die neuen Kollegen=the new colleagues:S / sind=are:V / nett=nice:X', why: 'Plural is not one of the 5 easy spots → **-en**.' }
  ] },

/* ------------------------------------------------------------------ 17 */
{ id: 'vergleich', n: 17, lvl: 'B1', title: 'Komparativ & Superlativ', sub: 'größer als · so … wie · am besten',
  rules: 'Comparative: adjective + -er + als (short words often get an umlaut). Equal: so … wie. Superlative: am …-sten after a verb, der/die/das …-ste before a noun. Irregular: gut/besser/am besten, viel/mehr/am meisten, gern/lieber/am liebsten. The als-part usually stands after the verb end.',
  teach: [
    { h: '-er + als', p: 'Add **-er** and compare with **als**. Short words often take an umlaut: alt → **ä**lter, groß → gr**ö**ßer, jung → j**ü**nger.',
      s: 'Der Zug=the train:S / ist=is:V / schneller=faster:X / als der Bus=than the bus:X', en: 'The train is faster than the bus.',
      more: [{ s: 'Ich=I:S / bin=am:V / zwei Jahre=two years:M / älter=older:X / als mein Bruder=than my brother:X', en: 'I’m two years older than my brother.' }] },
    { h: 'Equal: so … wie', p: 'For equal things use **so … wie** (as … as). Never „als“ here.',
      s: 'Berlin=Berlin:S / ist=is:V / nicht=not:N / so teuer=so expensive:X / wie München=as Munich:X', en: 'Berlin isn’t as expensive as Munich.' },
    { h: 'Superlativ', p: 'After a verb: **am …-sten** (am schnellsten). Before a noun: **der/die/das …-ste** + ending.',
      more: [{ s: 'Am liebsten=most-gladly:M / trinke=drink:V / ich=I:S / Tee=tea:A', en: 'Most of all I like drinking tea.' },
             { s: 'Das=that:S / ist=is:V / die beste Lösung=the best solution:X', en: 'That’s the best solution.' }],
      note: 'Irregular: **gut → besser → am besten** · **viel → mehr → am meisten** · **gern → lieber → am liebsten** · **hoch → höher → am höchsten**.' },
    { h: 'als goes after the bracket', p: 'With a verb bracket, the als-part is usually pushed **behind** the verb end.',
      s: 'Ich=I:S / habe=have:V / heute=today:T / mehr=more:A / gearbeitet=worked:VE / als gestern=than yesterday:X', en: 'I worked more today than yesterday.' }
  ],
  ex: [
    { t: 'pick', q: 'Choose the form.', q2: 'Mein Bruder ist ___ als ich.', o: ['größer', 'mehr groß', 'großer'], a: 0, s: 'Mein Bruder=my brother:S / ist=is:V / größer=bigger:X / als ich=than I:X', why: 'groß → gr**ö**ß**er** (umlaut + -er). Never „mehr groß“.' },
    { t: 'pick', q: 'Choose the word.', q2: 'Der Zug ist schneller ___ das Auto.', o: ['wie', 'als', 'dann'], a: 1, s: 'Der Zug=the train:S / ist=is:V / schneller=faster:X / als das Auto=than the car:X', why: 'Comparative (-er) → **als**.' },
    { t: 'pick', q: 'Choose the form.', q2: 'Ich trinke ___ Tee als Kaffee.', o: ['lieber', 'gerner', 'mehr gern'], a: 0, s: 'Ich=I:S / trinke=drink:V / lieber=rather:M / Tee=tea:A / als Kaffee=than coffee:X', why: 'gern → **lieber** → am liebsten.' },
    { t: 'build', q: '“My flat is as big as yours.”', s: 'Meine Wohnung=my flat:S / ist=is:V / so groß=so big:X / wie deine=as yours:X', why: 'Equal → **so … wie**.' },
    { t: 'pick', q: 'Choose the form.', q2: 'Das ist das ___ Restaurant in der Stadt.', o: ['beste', 'besten', 'am besten'], a: 0, s: 'Das=that:S / ist=is:V / das beste Restaurant=the best restaurant:X / in der Stadt=in the city:L', why: 'Before a noun: **das beste** (das → easy spot → -e).' },
    { t: 'pick', q: 'Choose the form.', q2: 'Ich mag Pizza, aber ___ esse ich Pasta.', o: ['am liebsten', 'am gernsten', 'liebst'], a: 0, s: 'Ich=I:S / mag=like:V / Pizza=pizza:A / aber=but:C / am liebsten=most-gladly:M / esse=eat:V / ich=I:S / Pasta=pasta:A', why: 'gern → lieber → **am liebsten**. It fills position 1, so the verb follows.' },
    { t: 'build', q: '“Today I worked more than yesterday.”', s: 'Heute=today:T / habe=have:V / ich=I:S / mehr=more:A / gearbeitet=worked:VE / als gestern=than yesterday:X', alt: ['Ich / habe / heute / mehr / gearbeitet / als gestern'], why: 'The als-part comes **after** the Partizip.' },
    { t: 'pick', q: 'Choose the form.', q2: 'Im Sommer sind die Tage ___ als im Winter.', o: ['länger', 'langer', 'mehr lang'], a: 0, s: 'Im Sommer=in-the summer:T / sind=are:V / die Tage=the days:S / länger=longer:X / als im Winter=than in-the winter:X', why: 'lang → l**ä**ng**er**.' },
    { t: 'fix', q: 'Fix the comparison.', bad: 'Er ist älter wie ich.', s: 'Er=he:S / ist=is:V / älter=older:X / als ich=than I:X', why: '-er form → **als**. („wie“ only with so … wie.)' },
    { t: 'pick', q: 'Choose the form.', q2: 'Die Zugspitze ist der ___ Berg Deutschlands.', o: ['höchste', 'hochste', 'höheste'], a: 0, s: 'Die Zugspitze=the Zugspitze:S / ist=is:V / der höchste Berg Deutschlands=the highest mountain of-Germany:X', why: 'hoch → höher → **höchste** (irregular).' },
    { t: 'build', q: '“Who runs the fastest?”', s: 'Wer=who:Q / läuft=runs:V / am schnellsten=at-the fastest:M', end: '?', why: 'After a verb: **am …-sten**.' },
    { t: 'pick', q: 'Choose the word.', q2: 'Es ist ___ teurer, als ich dachte.', o: ['viel', 'sehr'], a: 0, s: 'Es=it:S / ist=is:V / viel teurer=much more-expensive:X / als=than:J / ich=I:S / dachte=thought:VF', why: 'With comparatives use **viel** (much), never „sehr“.' }
  ] },

/* ------------------------------------------------------------------ 18 */
{ id: 'reflexiv', n: 18, lvl: 'B1', title: 'Reflexive Verben', sub: 'sich freuen · mich/mir · where sich goes',
  rules: 'Many verbs need a reflexive pronoun (mich, dich, sich, uns, euch, sich). It stands right after the conjugated verb, or right after the subject when the subject follows the verb. If there is already an Akkusativ object, ich/du use the Dativ form: mir, dir.',
  teach: [
    { h: 'sich = oneself', p: 'Many German verbs come with a reflexive pronoun: **sich freuen, sich treffen, sich beeilen, sich fühlen, sich interessieren, sich bewerben, sich anmelden, sich erinnern**. Forms: mich, dich, sich, uns, euch, sich.',
      s: 'Ich=I:S / freue=look-forward:V / mich=myself:R / auf das Wochenende=onto the weekend:P', en: 'I’m looking forward to the weekend.' },
    { h: 'Where sich goes', p: 'The reflexive pronoun is short, so it comes **early**: right after the conjugated verb — or right after the subject if the subject follows the verb.',
      more: [{ s: 'Morgen=tomorrow:T / treffen=meet:V / wir=we:S / uns=ourselves:R / mit Kollegen=with colleagues:M', en: 'Tomorrow we’re meeting up with colleagues.' },
             { s: 'Ich=I:S / muss=must:V / mich=myself:R / beeilen=hurry:VE', en: 'I have to hurry.' }], tools: ['mittel'] },
    { h: 'mir / dir when there is an object', p: 'If the sentence already has an Akkusativ object, **ich** and **du** switch to the Dativ: **mir, dir**.',
      more: [{ s: 'Ich=I:S / wasche=wash:V / mir=myself:R / die Hände=the hands:A', en: 'I’m washing my hands.' },
             { s: 'Das=that:A / merke=note:V / ich=I:S / mir=myself:R', en: 'I’ll remember that.' }] },
    { h: 'Perfekt & side clauses', p: 'Reflexive verbs take **haben** in the Perfekt. In side clauses, sich still comes early.',
      more: [{ s: 'Ich=I:S / habe=have:V / mich=myself:R / bei Siemens=at Siemens:L / beworben=applied:VE', en: 'I applied to Siemens.' },
             { s: 'Ich=I:S / glaube=believe:V / dass=that:J / er=he:S / sich=himself:R / verspätet=delayed:VE / hat=has:VF', en: 'I think he’s running late.' }] }
  ],
  ex: [
    { t: 'pick', q: 'Choose the pronoun.', q2: 'Ich freue ___ auf den Urlaub.', o: ['mich', 'mir', 'sich'], a: 0, s: 'Ich=I:S / freue=look-forward:V / mich=myself:R / auf den Urlaub=onto the holiday:P', why: 'ich → **mich** (no other object).' },
    { t: 'build', q: '“We meet every Friday.”', s: 'Wir=we:S / treffen=meet:V / uns=ourselves:R / jeden Freitag=every Friday:T', why: 'sich treffen → wir treffen **uns**, right after the verb.' },
    { t: 'build', q: '“I have to hurry.”', s: 'Ich=I:S / muss=must:V / mich=myself:R / beeilen=hurry:VE', why: 'mich comes early, the infinitive closes the bracket.' },
    { t: 'pick', q: 'mich or mir?', q2: 'Ich wasche ___ die Hände.', o: ['mich', 'mir'], a: 1, s: 'Ich=I:S / wasche=wash:V / mir=myself:R / die Hände=the hands:A', why: 'There is already an Akkusativ object (die Hände) → **mir**.' },
    { t: 'build', q: '“I applied for the position.”', s: 'Ich=I:S / habe=have:V / mich=myself:R / um die Stelle=for the position:P / beworben=applied:VE', why: 'sich bewerben **um** + Akk. Perfekt with haben.' },
    { t: 'pick', q: 'Choose the pronoun.', q2: 'Interessierst du ___ für Politik?', o: ['dich', 'dir', 'sich'], a: 0, s: 'Interessierst=interest:V / du=you:S / dich=yourself:R / für Politik=for politics:P', end: '?', why: 'du → **dich**; sich interessieren **für**.' },
    { t: 'fix', q: 'Fix the position of mich.', bad: 'Ich fühle nicht mich gut.', s: 'Ich=I:S / fühle=feel:V / mich=myself:R / nicht=not:N / gut=good:M', why: 'The reflexive pronoun comes **right after the verb**, before nicht.' },
    { t: 'build', q: '“Tomorrow I’m signing up for the course.”', s: 'Morgen=tomorrow:T / melde=sign:V / ich=I:S / mich=myself:R / für den Kurs=for the course:P / an=up:VE', alt: ['Ich / melde / mich / morgen / für den Kurs / an'], why: 'sich anmelden: melde … an, and **mich** right after ich.' },
    { t: 'pick', q: 'Polite (Sie)', q2: 'Können Sie ___ bitte kurz vorstellen?', o: ['sich', 'Sie', 'Ihnen'], a: 0, s: 'Können=can:V / Sie=you:S / sich=yourself:R / bitte=please:M / kurz=briefly:M / vorstellen=introduce:VE', end: '?', why: 'The reflexive for Sie is **sich** (lower case!).' },
    { t: 'build', q: '“Get some rest!” (du)', s: 'Ruh=rest:V / dich=yourself:R / aus=out:VE', end: '!', why: 'sich ausruhen → Ruh **dich** aus!' },
    { t: 'pick', q: 'mich or mir?', q2: 'Ich kaufe ___ ein neues Fahrrad.', o: ['mich', 'mir'], a: 1, s: 'Ich=I:S / kaufe=buy:V / mir=myself:R / ein neues Fahrrad=a new bike:A', why: 'Akkusativ object present (ein neues Fahrrad) → **mir**.' },
    { t: 'build', q: '“I don’t know if he remembers that.”', s: 'Ich=I:S / weiß=know:V / nicht=not:N / ob=whether:J / er=he:S / sich=himself:R / daran=of-it:P / erinnert=remembers:VF', why: 'In the side clause: sich early, **erinnert** at the end.' }
  ] }
);
