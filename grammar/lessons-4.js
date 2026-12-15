/* Satzbau lessons 19–24 (B1). */
GL.push(
/* ------------------------------------------------------------------ 19 */
{ id: 'praeverb', n: 19, lvl: 'B1', title: 'Verben mit Präpositionen', sub: 'warten auf · sich freuen auf/über · darauf, worauf',
  rules: 'Many verbs come with their own fixed preposition (warten auf, denken an, sich interessieren für). Learn verb + preposition + case as one chunk. For things, use da- / wo- words (darauf, worauf); for people, preposition + pronoun (auf ihn, auf wen).',
  teach: [
    { h: 'The verb chooses the preposition', p: 'In English you wait **for**, in German you wait **auf**. The preposition belongs to the verb — the app marks this object as **Präp.-Objekt**. Learn it as a chunk: **warten auf + Akk**.',
      s: 'Ich=I:S / warte=wait:V / auf den Bus=on the bus:P', en: 'I’m waiting for the bus.',
      more: [{ s: 'Ich=I:S / denke=think:V / oft=often:T / an dich=at you:P', en: 'I often think of you.' },
             { s: 'Ich=I:S / kümmere=care:V / mich=myself:R / um die Kunden=around the customers:P', en: 'I take care of the customers.' }],
      note: 'B1 must-knows: **warten auf, denken an, sich freuen auf** (future) / **über** (now/past), **sich interessieren für, sich ärgern über, sich kümmern um, sich erinnern an, Angst haben vor + Dat, teilnehmen an + Dat, sprechen mit + Dat / über + Akk, sich bewerben um, träumen von, abhängen von**.', tools: ['chunks'] },
    { h: 'Things: da- and wo- words', p: 'For a **thing**, German glues the preposition to **da-** (answer) or **wo-** (question). Before a vowel add **r**: dar-auf, wor-an.',
      more: [{ s: 'Worauf=on-what:Q / wartest=wait:V / du=you:S', end: '?', en: 'What are you waiting for?' },
             { s: 'Ich=I:S / warte=wait:V / auf mein Paket=on my parcel:P', en: 'I’m waiting for my parcel.' },
             { s: 'Ich=I:S / warte=wait:V / schon lange=already long:T / darauf=on-it:P', en: 'I’ve been waiting for it for a long time.' }],
      note: 'For **people** there is no da-/wo-: **Auf wen** wartest du? — **Auf ihn.**' },
    { h: 'da-word + dass / zu', p: 'The da-word can point forward to a whole idea. Then a **dass**-clause or a **zu**-infinitive follows.',
      more: [{ s: 'Ich=I:S / freue=please:V / mich=myself:R / darauf=on-it:P / , dich=you:A / zu sehen=to see:VE', en: 'I’m looking forward to seeing you.' },
             { s: 'Ich=I:S / habe=have:V / nicht=not:N / daran=at-it:P / gedacht=thought:VE / dass=that:J / heute=today:T / Feiertag=holiday:X / ist=is:VF', en: 'I didn’t think of the fact that today is a holiday.' }] }
  ],
  ex: [
    { t: 'build', q: '“I’m waiting for the train.”', s: 'Ich=I:S / warte=wait:V / auf den Zug=on the train:P', why: '**warten auf + Akkusativ** — learn it as one chunk.' },
    { t: 'pick', q: 'The weekend is still coming.', q2: 'Ich freue mich ___ das Wochenende.', o: ['auf', 'über', 'für'], a: 0, s: 'Ich=I:S / freue=please:V / mich=myself:R / auf das Wochenende=on the weekend:P', why: '**sich freuen auf** = look forward to (future).' },
    { t: 'pick', q: 'You already got the present.', q2: 'Ich habe mich sehr ___ dein Geschenk gefreut.', o: ['über', 'auf', 'an'], a: 0, s: 'Ich=I:S / habe=have:V / mich=myself:R / sehr=very:M / über dein Geschenk=over your gift:P / gefreut=pleased:VE', why: '**sich freuen über** = be happy about something you have / that happened.' },
    { t: 'build', q: '“She is interested in technology.”', s: 'Sie=she:S / interessiert=interests:V / sich=herself:R / für Technik=for technology:P', why: '**sich interessieren für + Akk**. „sich“ comes right after the verb.' },
    { t: 'build', q: '“I often think of my family.”', s: 'Ich=I:S / denke=think:V / oft=often:T / an meine Familie=at my family:P', alt: ['Oft / denke / ich / an meine Familie'], why: '**denken an + Akk**. The Präp.-Objekt usually comes late in the middle field.' },
    { t: 'pick', q: 'You are asking about a thing.', q2: '___ wartest du? — Auf die Antwort.', o: ['Worauf', 'Auf wen', 'Wofür'], a: 0, s: 'Worauf=on-what:Q / wartest=wait:V / du=you:S', end: '?', why: 'warten **auf** + thing → **wo(r) + auf = worauf**.' },
    { t: 'pick', q: 'You are asking about a person.', q2: 'Auf ___ wartest du? — Auf meine Schwester.', o: ['wen', 'was', 'wem'], a: 0, s: 'Auf wen=on whom:Q / wartest=wait:V / du=you:S', end: '?', why: 'People → preposition + **wen/wem**. auf (here) + Akkusativ → **wen**.' },
    { t: 'build', q: '“I’m looking forward to it.”', s: 'Ich=I:S / freue=please:V / mich=myself:R / darauf=on-it:P', why: 'auf + it (a thing) → **darauf**.' },
    { t: 'build', q: '“Did you think of it?” (du)', s: 'Hast=have:V / du=you:S / daran=at-it:P / gedacht=thought:VE', end: '?', why: 'denken **an** + it → **daran**. Perfekt bracket: hast … gedacht.' },
    { t: 'fix', q: 'Wrong preposition — rebuild it.', bad: 'Ich interessiere mich über Politik.', s: 'Ich=I:S / interessiere=interest:V / mich=myself:R / für Politik=for politics:P', why: 'It’s **sich interessieren für**. („über“ belongs to sich ärgern / sich freuen.)' },
    { t: 'build', q: '“I’m looking forward to seeing you.”', s: 'Ich=I:S / freue=please:V / mich=myself:R / darauf=on-it:P / , dich=you:A / zu sehen=to see:VE', why: '**darauf** points forward to the zu-infinitive: dich zu sehen.' },
    { t: 'pick', q: 'Choose the preposition.', q2: 'Viele haben Angst ___ der Prüfung.', o: ['vor', 'für', 'über'], a: 0, s: 'Viele=many:S / haben=have:V / Angst=fear:A / vor der Prüfung=before the exam:P', why: '**Angst haben vor + Dativ** — „vor der Prüfung“.' }
  ] },

/* ------------------------------------------------------------------ 20 */
{ id: 'konj2', n: 20, lvl: 'B1', title: 'Konjunktiv II', sub: 'würde · hätte · wäre · könnte — polite, advice, wishes',
  rules: 'Konjunktiv II is the “would” world: polite requests, advice, wishes and unreal conditions. Most verbs: würde + infinitive at the end. Own forms you must know: wäre (sein), hätte (haben), könnte, müsste, sollte, dürfte. The verb bracket stays the same.',
  teach: [
    { h: 'Polite: könnten, würden, hätte gern', p: 'Asking politely in German = **Konjunktiv II**. It works like a modal verb: **könnten** in position 1 (yes/no question), the infinitive at the end.',
      s: 'Könnten=could:V / ^Sie=you:S / mir=me:D / bitte=please:M / helfen=help:VE', en: 'Could you help me, please?', end: '?',
      more: [{ s: 'Ich=I:S / hätte=would-have:V / gern=gladly:M / einen Kaffee=a coffee:A', en: 'I’d like a coffee.' },
             { s: 'Würden=would:V / ^Sie=you:S / das Fenster=the window:A / öffnen=open:VE', end: '?', en: 'Would you open the window?' }], tools: ['chunks'] },
    { h: 'Advice: solltest & an deiner Stelle', p: 'Advice uses **sollte** or **würde**. Very common chunk: **An deiner Stelle würde ich …** (In your place I would …).',
      more: [{ s: 'Du=you:S / solltest=should:V / mehr=more:M / schlafen=sleep:VE', en: 'You should sleep more.' },
             { s: 'An deiner Stelle=at your place:M / würde=would:V / ich=I:S / den Chef=the boss:A / fragen=ask:VE', en: 'If I were you, I’d ask the boss.' }] },
    { h: 'Unreal: Wenn ich … hätte, würde ich …', p: 'An unreal condition: **wenn** kicks hätte/wäre to the end, the whole wenn-clause fills position 1, then **würde** follows — verb, verb.',
      s: 'Wenn=if:J / ich=I:S / mehr Zeit=more time:A / hätte=had:VF / würde=would:V / ich=I:S / mehr=more:M / reisen=travel:VE', en: 'If I had more time, I would travel more.',
      more: [{ s: 'Ich=I:S / wäre=would-be:V / jetzt=now:T / gern=gladly:M / am Strand=at-the beach:L', en: 'I’d love to be at the beach now.' }],
      note: '**würde** + infinitive works for almost every verb. Only sein, haben and the modals use their own form (wäre, hätte, könnte …).', tools: ['werden'] }
  ],
  ex: [
    { t: 'build', q: '“Could you help me, please?” (Sie)', s: 'Könnten=could:V / ^Sie=you:S / mir=me:D / bitte=please:M / helfen=help:VE', end: '?', why: 'Yes/no question → **könnten** first, infinitive **helfen** at the end.' },
    { t: 'pick', q: 'Ordering politely in a café.', q2: 'Ich ___ gern einen Tee.', o: ['hätte', 'habe', 'würde'], a: 0, s: 'Ich=I:S / hätte=would-have:V / gern=gladly:M / einen Tee=a tea:A', why: '**Ich hätte gern …** is the polite chunk for ordering.' },
    { t: 'pick', q: 'Giving advice.', q2: 'Du ___ zum Arzt gehen.', o: ['solltest', 'sollst', 'hättest'], a: 0, s: 'Du=you:S / solltest=should:V / zum Arzt=to-the doctor:L / gehen=go:VE', why: '**solltest** = should (advice). „sollst“ is an order from someone else.' },
    { t: 'build', q: '“If I had more time, I would learn Spanish.”', s: 'Wenn=if:J / ich=I:S / mehr Zeit=more time:A / hätte=had:VF / würde=would:V / ich=I:S / Spanisch=Spanish:A / lernen=learn:VE', alt: ['Ich / würde / Spanisch / lernen / wenn / ich / mehr Zeit / hätte'], why: 'wenn-clause in position 1 → **hätte, würde** (verb, verb).' },
    { t: 'pick', q: 'Unreal: you are not me.', q2: 'Wenn ich du ___, würde ich das Angebot annehmen.', o: ['wäre', 'war', 'bin'], a: 0, s: 'Wenn=if:J / ich=I:S / du=you:X / wäre=were:VF / würde=would:V / ich=I:S / das Angebot=the offer:A / annehmen=accept:VE', why: 'Unreal → Konjunktiv II of sein: **wäre**.' },
    { t: 'build', q: '“Would you close the door?” (Sie)', s: 'Würden=would:V / ^Sie=you:S / die Tür=the door:A / schließen=close:VE', end: '?', why: '**Würden Sie …?** + infinitive at the end — polite request.' },
    { t: 'build', q: '“If I were you, I would talk to the boss.”', s: 'An deiner Stelle=at your place:M / würde=would:V / ich=I:S / mit dem Chef=with the boss:P / sprechen=speak:VE', alt: ['Ich / würde / an deiner Stelle / mit dem Chef / sprechen'], why: '„An deiner Stelle“ takes position 1, **würde** stays 2nd.' },
    { t: 'pick', q: 'Polite wish.', q2: 'Ich ___ gern länger bleiben, aber ich muss los.', o: ['würde', 'werde', 'wurde'], a: 0, s: 'Ich=I:S / würde=would:V / gern=gladly:M / länger=longer:T / bleiben=stay:VE / aber=but:C / ich=I:S / muss=must:V / los=off:VE', why: '**würde** = would. (werde = will, wurde = became/was.)' },
    { t: 'fix', q: 'The second part is wrong — rebuild it.', bad: 'Wenn ich reich wäre, ich würde ein Haus kaufen.', s: 'Wenn=if:J / ich=I:S / reich=rich:X / wäre=were:VF / würde=would:V / ich=I:S / ein Haus=a house:A / kaufen=buy:VE', why: 'The wenn-clause is position 1 → **würde** must come right after the comma.' },
    { t: 'pick', q: 'What does it mean?', q2: 'Hätten Sie kurz Zeit? → ___', o: ['Would you have a moment?', 'Did you have a moment?', 'Will you have a moment?'], a: 0, s: 'Hätten=would-have:V / ^Sie=you:S / kurz=briefly:M / Zeit=time:A', end: '?', why: '**hätten** = would have — the polite version of „Haben Sie Zeit?“.' },
    { t: 'build', q: '“We could meet tomorrow.”', s: 'Wir=we:S / könnten=could:V / uns=ourselves:R / morgen=tomorrow:T / treffen=meet:VE', alt: ['Morgen / könnten / wir / uns / treffen'], why: '**könnten** = could (suggestion). sich treffen → uns right after the verb.' },
    { t: 'pick', q: 'A wish with sein.', q2: 'Ich ___ jetzt lieber zu Hause.', o: ['wäre', 'würde', 'hätte'], a: 0, s: 'Ich=I:S / wäre=would-be:V / jetzt=now:T / lieber=rather:M / zu Hause=at home:L', why: 'sein → **wäre**. (Not „würde sein“ — sounds wrong.)' }
  ] },

/* ------------------------------------------------------------------ 21 */
{ id: 'passiv', n: 21, lvl: 'B1', title: 'Das Passiv', sub: 'wird gemacht · wurde gemacht · muss gemacht werden',
  rules: 'Passive = the action is important, not who does it. werden (conjugated, position 2) + Partizip II at the end. Past: wurde. With a modal verb: modal in position 2, Partizip + werden at the end. The doer (if needed) comes with von + Dativ.',
  teach: [
    { h: 'Aktiv → Passiv', p: 'The **object** of the active sentence becomes the **subject**. werden takes position 2, the Partizip II closes the bracket.',
      more: [{ s: 'Der Mechaniker=the mechanic:S / repariert=repairs:V / das Auto=the car:A', en: 'Active: The mechanic repairs the car.' },
             { s: 'Das Auto=the car:S / wird=becomes:V / repariert=repaired:VE', en: 'Passive: The car is being repaired.' },
             { s: 'Das Auto=the car:S / wird=becomes:V / vom Mechaniker=by-the mechanic:M / repariert=repaired:VE', en: 'The car is being repaired by the mechanic.' }], tools: ['werden', 'klammer'] },
    { h: 'Past: wurde', p: 'Präteritum passive: **wurde** + Partizip. This is what you read in news and reports.',
      more: [{ s: 'Das Haus=the house:S / wurde=became:V / 1950=1950:T / gebaut=built:VE', en: 'The house was built in 1950.' },
             { s: 'Ich=I:S / wurde=became:V / zum Gespräch=to-the interview:L / eingeladen=invited:VE', en: 'I was invited to the interview.' }],
      note: 'Perfekt passive uses **worden** (not geworden): Ich **bin** eingeladen **worden**.' },
    { h: 'With modal verbs', p: 'Modal in position 2, then **Partizip + werden** together at the very end. Very common in rules, signs and at work.',
      more: [{ s: 'Das Formular=the form:S / muss=must:V / bis Freitag=by Friday:T / ausgefüllt werden=filled-out become:VE', en: 'The form must be filled out by Friday.' },
             { s: 'Hier=here:L / darf=may:V / nicht=not:N / geraucht werden=smoked become:VE', en: 'Smoking is not allowed here.' }] }
  ],
  ex: [
    { t: 'build', q: '“The car is being repaired.”', s: 'Das Auto=the car:S / wird=becomes:V / repariert=repaired:VE', why: '**wird** in position 2, Partizip **repariert** at the end.' },
    { t: 'build', q: '“The letter was sent yesterday.”', s: 'Der Brief=the letter:S / wurde=became:V / gestern=yesterday:T / geschickt=sent:VE', alt: ['Gestern / wurde / der Brief / geschickt'], why: 'Past passive: **wurde** … geschickt.' },
    { t: 'pick', q: 'Present passive.', q2: 'In Deutschland ___ viel Brot gegessen.', o: ['wird', 'ist', 'hat'], a: 0, s: 'In Deutschland=in Germany:L / wird=becomes:V / viel Brot=much bread:S / gegessen=eaten:VE', why: 'Passive = **werden** + Partizip: wird gegessen.' },
    { t: 'pick', q: 'Past passive.', q2: 'Das Rathaus ___ 1890 gebaut.', o: ['wurde', 'wird', 'würde'], a: 0, s: 'Das Rathaus=the town-hall:S / wurde=became:V / 1890=1890:T / gebaut=built:VE', why: 'In the past → **wurde**.' },
    { t: 'build', q: '“The invoice must be paid by Friday.”', s: 'Die Rechnung=the invoice:S / muss=must:V / bis Freitag=by Friday:T / bezahlt werden=paid become:VE', why: 'Modal + passive: **muss … bezahlt werden**.' },
    { t: 'build', q: '“I was invited to the interview.”', s: 'Ich=I:S / wurde=became:V / zum Vorstellungsgespräch=to-the interview:L / eingeladen=invited:VE', why: '**wurde** … eingeladen. You get invited → passive.' },
    { t: 'pick', q: 'Who does it?', q2: 'Das Paket wird ___ der Post geliefert.', o: ['von', 'durch', 'mit'], a: 0, s: 'Das Paket=the parcel:S / wird=becomes:V / von der Post=from the post:M / geliefert=delivered:VE', why: 'The doer in the passive: **von + Dativ**.' },
    { t: 'fix', q: 'The bracket is broken — rebuild it.', bad: 'Die Büros werden geputzt jeden Abend.', s: 'Die Büros=the offices:S / werden=become:V / jeden Abend=every evening:T / geputzt=cleaned:VE', why: 'Satzklammer: **geputzt** closes the sentence.' },
    { t: 'pick', q: 'A rule on a sign.', q2: 'Hier ___ nicht geparkt werden.', o: ['darf', 'wird', 'ist'], a: 0, s: 'Hier=here:L / darf=may:V / nicht=not:N / geparkt werden=parked become:VE', why: 'Modal + passive: **darf … geparkt werden**.' },
    { t: 'build', q: '“When will the parcel be delivered?”', s: 'Wann=when:Q / wird=becomes:V / das Paket=the parcel:S / geliefert=delivered:VE', end: '?', why: 'W-question → **wird** 2nd, Partizip at the end.' },
    { t: 'pick', q: 'Make it passive: „Der Chef lädt mich ein.“', o: ['Ich werde vom Chef eingeladen.', 'Ich wurde vom Chef eingeladen.', 'Der Chef wird mich eingeladen.'], a: 0, s: 'Ich=I:S / werde=become:V / vom Chef=by-the boss:M / eingeladen=invited:VE', why: 'Present stays present: **werde** eingeladen. mich → ich (new subject).' },
    { t: 'build', q: '“I know that the meeting was cancelled.”', s: 'Ich=I:S / weiß=know:V / dass=that:J / das Meeting=the meeting:S / abgesagt=cancelled:VE / wurde=became:VF', why: 'Verb kicker: **wurde** goes to the very end, after the Partizip.' }
  ] },

/* ------------------------------------------------------------------ 22 */
{ id: 'futur', n: 22, lvl: 'B1', title: 'Futur & lassen', sub: 'werden + Infinitiv · lassen + Infinitiv',
  rules: 'Futur I = werden (position 2) + infinitive at the end — for promises, predictions and plans (with a time word Germans often just use the present). lassen + infinitive = have something done / let someone do something. Neither takes zu.',
  teach: [
    { h: 'Futur I: werden + Infinitiv', p: 'Same bracket as the modal verbs: **werden** in position 2, the infinitive at the end. Use it for promises and predictions.',
      s: 'Ich=I:S / werde=will:V / dich=you:A / morgen=tomorrow:T / anrufen=call:VE', en: 'I’ll call you tomorrow.',
      more: [{ s: 'Es=it:S / wird=will:V / morgen=tomorrow:T / regnen=rain:VE', en: 'It will rain tomorrow.' },
             { s: 'Morgen=tomorrow:T / gehe=go:V / ich=I:S / zum Arzt=to-the doctor:L', en: 'Tomorrow I’m going to the doctor. (present = future)' }], tools: ['werden', 'klammer'] },
    { h: 'werden has 3 jobs', p: 'Look at the **end** of the sentence: nothing / adjective → **become**, infinitive → **future**, Partizip → **passive**.',
      more: [{ s: 'Ich=I:S / werde=become:V / Ingenieur=engineer:X', en: 'I’m going to be an engineer. (become)' },
             { s: 'Ich=I:S / werde=will:V / mehr=more:M / lernen=learn:VE', en: 'I will study more. (future)' },
             { s: 'Das Büro=the office:S / wird=becomes:V / renoviert=renovated:VE', en: 'The office is being renovated. (passive)' }] },
    { h: 'lassen + Infinitiv', p: '**lassen** = have something done (by someone else) or let someone do something. Infinitive at the end, **no zu**.',
      more: [{ s: 'Ich=I:S / lasse=let:V / mein Auto=my car:A / reparieren=repair:VE', en: 'I’m having my car repaired.' },
             { s: 'Lass=let:V / mich=me:A / das=that:A / machen=do:VE', en: 'Let me do it!', end: '!' }],
      note: 'In the Perfekt, lassen stays an infinitive: Ich habe mein Auto reparieren **lassen** (not gelassen).' }
  ],
  ex: [
    { t: 'build', q: '“I’ll call you tomorrow.”', s: 'Ich=I:S / werde=will:V / dich=you:A / morgen=tomorrow:T / anrufen=call:VE', alt: ['Morgen / werde / ich / dich / anrufen'], why: '**werde … anrufen**. Pronoun dich before the time.' },
    { t: 'pick', q: 'A prediction.', q2: 'Es ___ morgen bestimmt regnen.', o: ['wird', 'ist', 'würde'], a: 0, s: 'Es=it:S / wird=will:V / morgen=tomorrow:T / bestimmt=certainly:M / regnen=rain:VE', why: 'Futur = **wird** + infinitive.' },
    { t: 'pick', q: 'Which job does werden have here?', q2: 'Mein Bruder wird Arzt. → ___', o: ['become', 'future', 'passive'], a: 0, s: 'Mein Bruder=my brother:S / wird=becomes:V / Arzt=doctor:X', why: 'werden + noun → **become**.' },
    { t: 'pick', q: 'Which job does werden have here?', q2: 'Die Wohnung wird renoviert. → ___', o: ['passive', 'future', 'become'], a: 0, s: 'Die Wohnung=the flat:S / wird=becomes:V / renoviert=renovated:VE', why: 'werden + Partizip II → **passive**.' },
    { t: 'build', q: '“We will never forget that.”', s: 'Wir=we:S / werden=will:V / das=that:A / nie=never:N / vergessen=forget:VE', alt: ['Das / werden / wir / nie / vergessen'], why: '**werden … vergessen**. nie stands just before the verb end.' },
    { t: 'build', q: '“I’m having my car repaired.”', s: 'Ich=I:S / lasse=let:V / mein Auto=my car:A / reparieren=repair:VE', why: '**lassen** + infinitive = have it done by someone else.' },
    { t: 'pick', q: 'At the hairdresser’s.', q2: 'Ich lasse mir die Haare ___.', o: ['schneiden', 'zu schneiden', 'geschnitten'], a: 0, s: 'Ich=I:S / lasse=let:V / mir=me:D / die Haare=the hair:A / schneiden=cut:VE', why: 'lassen + plain infinitive — **no zu**.' },
    { t: 'build', q: '“Let me help you!” (du)', s: 'Lass=let:V / mich=me:A / dir=you:D / helfen=help:VE', end: '!', why: 'Command → verb first. Two pronouns: Akkusativ (mich) before Dativ (dir).' },
    { t: 'fix', q: 'Remove the mistake — rebuild it.', bad: 'Ich werde morgen zu kommen.', s: 'Ich=I:S / werde=will:V / morgen=tomorrow:T / kommen=come:VE', why: 'werden + infinitive — **never zu**.' },
    { t: 'pick', q: 'Perfekt with lassen.', q2: 'Ich habe mein Fahrrad reparieren ___.', o: ['lassen', 'gelassen', 'zu lassen'], a: 0, s: 'Ich=I:S / habe=have:V / mein Fahrrad=my bike:A / reparieren lassen=repair let:VE', why: 'With an infinitive, lassen stays **lassen** in the Perfekt (double infinitive).' },
    { t: 'build', q: '“Will you come to the party?” (du)', s: 'Wirst=will:V / du=you:S / zur Party=to-the party:L / kommen=come:VE', end: '?', why: 'Yes/no question → **wirst** first, kommen at the end.' },
    { t: 'build', q: '“I think that he will pass the exam.”', s: 'Ich=I:S / glaube=believe:V / dass=that:J / er=he:S / die Prüfung=the exam:A / bestehen=pass:VE / wird=will:VF', why: 'Verb kicker: **wird** at the very end, after the infinitive.' }
  ] },

/* ------------------------------------------------------------------ 23 */
{ id: 'genitiv', n: 23, lvl: 'B1', title: 'Genitiv & n-Deklination', sub: 'des/der · wegen, trotz, während · den Kollegen',
  rules: 'Genitiv answers wessen? (whose?): des + noun-(e)s for der/das, der for die and plural. It stands after the noun it describes. wegen, trotz, während, statt take the Genitiv. n-Deklination: some masculine nouns (Kollege, Kunde, Name, Student, Nachbar, Praktikant, Mensch, Herr) add -(e)n in every case except Nominativ singular.',
  teach: [
    { h: 'Genitiv: whose?', p: 'The Genitiv block comes **after** the noun it belongs to: das Auto **meines Vaters** = my father’s car. der/das → **des** + -(e)s, die/plural → **der**.',
      s: 'Das=that:S / ist=is:V / das Auto=the car:X / meines Vaters=of-my father:G', en: 'That is my father’s car.',
      more: [{ s: 'Der Name der Firma=the name of-the company:S / ist=is:V / sehr=very:M / lang=long:X', en: 'The company’s name is very long.' },
             { s: 'Das=that:S / ist=is:V / ^Annas Handy=Anna’s phone:X', en: 'That is Anna’s phone. (names: just -s, no apostrophe)' }], tools: ['kasus'] },
    { h: 'wegen · trotz · während', p: 'These prepositions take the **Genitiv** in writing (in speech you’ll often hear the Dativ). They give the **reason (Ka)** or **time (Te)**.',
      more: [{ s: 'Wegen des Regens=because-of the rain:K / bleiben=stay:V / wir=we:S / zu Hause=at home:L', en: 'Because of the rain we’re staying at home.' },
             { s: 'Trotz des Staus=despite the traffic-jam:K / bin=am:V / ich=I:S / pünktlich=on-time:M / gekommen=come:VE', en: 'Despite the traffic jam I arrived on time.' },
             { s: 'Während der Arbeit=during the work:T / telefoniere=phone:V / ich=I:S / nicht=not:N / privat=privately:M', en: 'I don’t make private calls during work.' }], tools: ['tekamolo'] },
    { h: 'n-Deklination', p: 'A small group of **masculine** nouns — mostly people ending in **-e** (Kollege, Kunde) or **-ant/-ent/-ist** (Praktikant, Student, Polizist) — add **-(e)n** everywhere except Nominativ singular.',
      more: [{ s: 'Ich=I:S / frage=ask:V / meinen Kollegen=my colleague:A', en: 'I’m asking my colleague.' },
             { s: 'Ich=I:S / helfe=help:V / dem Kunden=the customer:D', en: 'I’m helping the customer.' }],
      note: 'Nominativ stays short: **der Kollege** ist nett. Every other case: den/dem/des **Kollegen**. Also: Herr → Herr**n** (Sehr geehrter Herr Müller → an Herr**n** Müller).' }
  ],
  ex: [
    { t: 'build', q: '“That is my sister’s car.”', s: 'Das=that:S / ist=is:V / das Auto=the car:X / meiner Schwester=of-my sister:G', why: 'Genitiv after the noun. die Schwester → **meiner** Schwester.' },
    { t: 'pick', q: 'der Chef → Genitiv', q2: 'Das ist der Laptop ___ Chefs.', o: ['des', 'dem', 'der'], a: 0, s: 'Das=that:S / ist=is:V / der Laptop=the laptop:X / des Chefs=of-the boss:G', why: 'der/das → **des** + -s: des Chef**s**.' },
    { t: 'pick', q: 'die Tasche → Genitiv', q2: 'Die Farbe ___ Tasche gefällt mir.', o: ['der', 'des', 'die'], a: 0, s: 'Die Farbe der Tasche=the colour of-the bag:S / gefällt=pleases:V / mir=me:D', why: 'die → **der** in the Genitiv (no -s on the noun).' },
    { t: 'build', q: '“Because of the strike, the train isn’t running today.”', s: 'Wegen des Streiks=because-of the strike:K / fährt=drives:V / der Zug=the train:S / heute=today:T / nicht=not:N', alt: ['Der Zug / fährt / heute / wegen des Streiks / nicht'], why: 'The wegen-block takes position 1 → **fährt** 2nd, subject behind it.' },
    { t: 'pick', q: 'der Regen → Genitiv', q2: 'Trotz ___ Regens gehen wir spazieren.', o: ['des', 'dem', 'den'], a: 0, s: 'Trotz des Regens=despite the rain:K / gehen=go:V / wir=we:S / spazieren=walk:VE', why: '**trotz + Genitiv**: des Regens.' },
    { t: 'build', q: '“During the meeting I switch off my phone.”', s: 'Während des Meetings=during the meeting:T / schalte=switch:V / ich=I:S / mein Handy=my phone:A / aus=off:VE', alt: ['Ich / schalte / während des Meetings / mein Handy / aus'], why: '**während + Genitiv**. Separable verb: schalte … aus.' },
    { t: 'pick', q: 'n-Deklination', q2: 'Ich habe gestern mit dem ___ gesprochen.', o: ['Kunden', 'Kunde', 'Kundes'], a: 0, s: 'Ich=I:S / habe=have:V / gestern=yesterday:T / mit dem Kunden=with the customer:P / gesprochen=spoken:VE', why: 'Kunde is n-Deklination → dem Kunde**n**.' },
    { t: 'pick', q: 'n-Deklination', q2: 'Kennst du schon den neuen ___?', o: ['Kollegen', 'Kollege'], a: 0, s: 'Kennst=know:V / du=you:S / schon=already:T / den neuen Kollegen=the new colleague:A', end: '?', why: 'Akkusativ → den Kollege**n**.' },
    { t: 'build', q: '“I’m helping my neighbour.”', s: 'Ich=I:S / helfe=help:V / meinem Nachbarn=my neighbour:D', why: 'helfen + Dativ, and Nachbar is n-Deklination → meinem Nachbar**n**.' },
    { t: 'fix', q: 'One ending is missing — rebuild it.', bad: 'Ich habe den Praktikant gefragt.', s: 'Ich=I:S / habe=have:V / den Praktikanten=the intern:A / gefragt=asked:VE', why: 'Praktikant → **den Praktikanten** (n-Deklination).' },
    { t: 'pick', q: 'Careful — which case?', q2: 'Wie ist Ihr ___?', o: ['Name', 'Namen'], a: 0, s: 'Wie=how:Q / ist=is:V / Ihr Name=your name:S', end: '?', why: '„Ihr Name“ is the **subject** (Nominativ) → no -n.' },
    { t: 'build', q: '“I don’t know the student’s name.”', s: 'Ich=I:S / kenne=know:V / den Namen des Studenten=the name of-the student:A / nicht=not:N', why: 'den Name**n** (Akk) + des Student**en** (Gen) — both n-Deklination. nicht at the end.' }
  ] },

/* ------------------------------------------------------------------ 24 */
{ id: 'paare', n: 24, lvl: 'B1', title: 'Zweiteilige Konnektoren', sub: 'sowohl … als auch · weder … noch · je … desto',
  rules: 'Two-part connectors link two options: sowohl … als auch (both … and), weder … noch (neither … nor), entweder … oder (either … or), nicht nur … sondern auch (not only … but also), zwar … aber (admittedly … but). je + verb at the end, then desto + comparative + verb right after (verb, verb).',
  teach: [
    { h: 'both / neither', p: '**sowohl … als auch** = both … and. **weder … noch** = neither … nor (already negative — no nicht/kein!). They sit around the two things you compare.',
      more: [{ s: 'Ich=I:S / spreche=speak:V / sowohl=both:X / Deutsch=German:A / als auch=as also:X / Englisch=English:A', en: 'I speak both German and English.' },
             { s: 'Ich=I:S / habe=have:V / weder=neither:X / Zeit=time:A / noch=nor:X / Geld=money:A', en: 'I have neither time nor money.' }] },
    { h: 'either / not only / admittedly', p: '**entweder … oder**, **nicht nur … sondern auch** (comma before sondern) and **zwar … aber** (aber is ADUSO, position 0).',
      more: [{ s: 'Entweder=either:C / wir=we:S / gehen=go:V / ins Kino=into-the cinema:L / oder=or:C / wir=we:S / bleiben=stay:V / zu Hause=at home:L', en: 'Either we go to the cinema or we stay at home.' },
             { s: 'Er=he:S / spricht=speaks:V / nicht nur=not only:X / Deutsch=German:A / , sondern auch=but also:X / Arabisch=Arabic:A', en: 'He speaks not only German but also Arabic.' },
             { s: 'Die Wohnung=the flat:S / ist=is:V / zwar=admittedly:M / klein=small:X / aber=but:C / sie=it:S / ist=is:V / günstig=cheap:X', en: 'The flat is small, but it’s cheap.' }] },
    { h: 'je … desto', p: '**je** is a verb kicker (verb at the end). The **je-clause** stands before the main clause, then **desto + comparative** takes position 1 and the verb follows: verb, verb.',
      s: 'Je=the:J / mehr=more:M / ich=I:S / übe=practise:VF / desto besser=the better:M / spreche=speak:V / ich=I:S', en: 'The more I practise, the better I speak.',
      ladder: [{ s: 'Ich=I:S / übe=practise:V / mehr=more:M', en: 'I practise more.' },
               { s: 'Je=the:J / mehr=more:M / ich=I:S / übe=practise:VF / desto besser=the better:M / spreche=speak:V / ich=I:S', en: 'je → übe to the end · desto besser → spreche right after' }] },
    { h: 'Exam frames (Schreiben & Sprechen)', p: 'For the B1 exam, learn a few **opinion frames**. They are only V2, verb kickers and two-part connectors.',
      more: [{ s: 'Meiner Meinung nach=my opinion after:M / ist=is:V / das=that:S / eine gute Idee=a good idea:X', en: 'In my opinion, that’s a good idea.' },
             { s: 'Ich=I:S / bin=am:V / der Meinung=of-the opinion:X / dass=that:J / wir=we:S / mehr Pausen=more breaks:A / brauchen=need:VF', en: 'I am of the opinion that we need more breaks.' },
             { s: 'Einerseits=on-one-side:M / ist=is:V / die Stadt=the city:S / teuer=expensive:X / , andererseits=on-the-other-side:M / gibt=gives:V / es=it:S / viele Jobs=many jobs:A', en: 'On the one hand the city is expensive, on the other hand there are many jobs.' }], tools: ['redemittel'] }
  ],
  ex: [
    { t: 'build', q: '“I speak both German and English.”', s: 'Ich=I:S / spreche=speak:V / sowohl=both:X / Deutsch=German:A / als auch=as also:X / Englisch=English:A', why: '**sowohl** before the first thing, **als auch** before the second.' },
    { t: 'build', q: '“I have neither time nor money.”', s: 'Ich=I:S / habe=have:V / weder=neither:X / Zeit=time:A / noch=nor:X / Geld=money:A', why: '**weder … noch** is already negative — no „keine“.' },
    { t: 'pick', q: 'Complete the pair.', q2: 'Wir fahren entweder mit dem Zug ___ mit dem Bus.', o: ['oder', 'noch', 'als auch'], a: 0, s: 'Wir=we:S / fahren=drive:V / entweder=either:X / mit dem Zug=with the train:M / oder=or:X / mit dem Bus=with the bus:M', why: '**entweder … oder** = either … or.' },
    { t: 'pick', q: 'Complete the pair.', q2: 'Er spricht nicht nur Deutsch, ___ auch Arabisch.', o: ['sondern', 'aber', 'oder'], a: 0, s: 'Er=he:S / spricht=speaks:V / nicht nur=not only:X / Deutsch=German:A / , sondern auch=but also:X / Arabisch=Arabic:A', why: '**nicht nur … sondern auch**, with a comma before sondern.' },
    { t: 'pick', q: 'Complete the pair.', q2: 'Ich trinke weder Kaffee ___ Tee.', o: ['noch', 'oder', 'und'], a: 0, s: 'Ich=I:S / trinke=drink:V / weder=neither:X / Kaffee=coffee:A / noch=nor:X / Tee=tea:A', why: '**weder … noch** = neither … nor.' },
    { t: 'build', q: '“The more I practise, the better I speak.”', s: 'Je=the:J / mehr=more:M / ich=I:S / übe=practise:VF / desto besser=the better:M / spreche=speak:V / ich=I:S', why: '**je** → übe at the end. **desto besser** → spreche right after: verb, verb.' },
    { t: 'pick', q: 'Which ending is right?', q2: 'Je länger ich in Deutschland lebe, desto besser ___.', o: ['verstehe ich die Leute', 'ich verstehe die Leute', 'die Leute verstehe ich'], a: 0, s: 'Je=the:J / länger=longer:T / ich=I:S / in Deutschland=in Germany:L / lebe=live:VF / desto besser=the better:M / verstehe=understand:V / ich=I:S / die Leute=the people:A', why: 'After „desto besser“ (position 1) the **verb** comes next.' },
    { t: 'build', q: '“The flat is admittedly small, but it’s cheap.”', s: 'Die Wohnung=the flat:S / ist=is:V / zwar=admittedly:M / klein=small:X / aber=but:C / sie=it:S / ist=is:V / günstig=cheap:X', why: '**zwar** in the middle field, **aber** in position 0 of the second clause.' },
    { t: 'fix', q: 'The second half is wrong — rebuild it.', bad: 'Je mehr ich arbeite, desto müder ich bin.', s: 'Je=the:J / mehr=more:M / ich=I:S / arbeite=work:VF / desto müder=the more-tired:X / bin=am:V / ich=I:S', why: '„desto müder“ is position 1 → **bin** comes right after it.' },
    { t: 'build', q: '“Either you come along or you stay at home.” (du)', s: 'Entweder=either:C / du=you:S / kommst=come:V / mit=along:VE / oder=or:C / du=you:S / bleibst=stay:V / zu Hause=at home:L', alt: ['Entweder / kommst / du / mit / oder / du / bleibst / zu Hause'], why: '**entweder** can stand in position 0 (du kommst) or position 1 (kommst du) — both are correct.' },
    { t: 'build', q: '“In my opinion, that’s a good idea.”', s: 'Meiner Meinung nach=my opinion after:M / ist=is:V / das=that:S / eine gute Idee=a good idea:X', alt: ['Das / ist / meiner Meinung nach / eine gute Idee'], why: 'The opinion frame fills position 1 → **ist** follows. Great opener for the exam.' },
    { t: 'build', q: '“I am of the opinion that we need more breaks.”', s: 'Ich=I:S / bin=am:V / der Meinung=of-the opinion:X / dass=that:J / wir=we:S / mehr Pausen=more breaks:A / brauchen=need:VF', why: '**Ich bin der Meinung, dass …** — verb kicker, brauchen at the end.' }
  ] }
);
