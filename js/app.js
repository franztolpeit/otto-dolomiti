{
/* =========================================================
   OTTO · Dolomiti Ski Crew
   Läuft in Claude (geteilte Live-Daten) oder eigenständig
   (z. B. GitHub Pages, Daten lokal im Browser).
   ========================================================= */
const ARTIFACT_URL="https://claude.ai/artifact/AFcBd5TNg6FMjhiwousZ9f";
const LANGS={de:"Deutsch",it:"Italiano",en:"English"};
const LOCALE={de:"de-DE",it:"it-IT",en:"en-GB"};

/* ---------- Texte [de, it, en] ---------- */
const T={
tagline:["Dolomiti Ski Crew · max. 8","Dolomiti Ski Crew · max. 8","Dolomiti Ski Crew · max. 8"],
nav_list:["Gruppen","Gruppi","Groups"],nav_plan:["Planen","Organizza","Plan"],nav_inv:["Einladungen","Inviti","Invites"],nav_slides:["Gebiete","Zone","Areas"],nav_design:["Design","Design","Design"],
lang:["Sprache","Lingua","Language"],
hero_t:["Acht Plätze. Ein Tag in den Dolomiten.","Otto posti. Una giornata sulle Dolomiti.","Eight seats. One day in the Dolomites."],
hero_p:["Skitour oder Pistentag im Dolomiti Superski: Gruppe aufmachen, Freunde einladen, in der Gruppe chatten. Sind 8 dabei, ist sie ausgebucht.","Scialpinismo o giornata in pista nel Dolomiti Superski: crea un gruppo, invita gli amici, chatta nel gruppo. Con 8 persone è al completo.","Ski tour or piste day in the Dolomiti Superski: open a group, invite friends, chat inside the group. With 8 in, it's sold out."],
hero_ski:["Skitag planen","Organizza una giornata","Plan a ski day"],hero_tour:["Skitour einladen","Invita a un'uscita","Invite to a ski tour"],
list_t:["Offene Gruppen","Gruppi aperti","Open groups"],
f_all:["Alle","Tutti","All"],f_ski:["Skifahren","Sci in pista","Skiing"],f_tour:["Skitouren","Scialpinismo","Ski touring"],f_free:["Freie Plätze","Posti liberi","Seats free"],f_mine:["Meine","I miei","Mine"],
empty_t:["Noch keine Gruppe unterwegs","Ancora nessun gruppo","No groups yet"],empty_t2:["Nichts für diesen Filter","Nessun risultato","Nothing for this filter"],
empty_p:["Mach den Anfang: ein Skitag oder eine Skitour für bis zu 8 Leute.","Inizia tu: una giornata o un'uscita per massimo 8 persone.","Start one: a ski day or a ski tour for up to 8 people."],
empty_btn:["Gruppe planen","Crea un gruppo","Plan a group"],
kind_ski:["Skifahren","Sci in pista","Skiing"],kind_tour:["Skitour","Scialpinismo","Ski tour"],demo:["Beispiel","Esempio","Example"],
free_n:["{0} von {1} frei","{0} su {1} liberi","{0} of {1} free"],wait_n:["Warteliste: {0}","Lista d'attesa: {0}","Waitlist: {0}"],booked:["Ausgebucht","Al completo","Fully booked"],
plan_ski:["Skitag organisieren","Organizza una giornata sugli sci","Organise a ski day"],plan_tour:["Skitour einladen","Invita a un'uscita di scialpinismo","Invite to a ski tour"],
plan_p:["Du bist Admin der Gruppe und Platz 1. Anmeldungen kommen als Anfrage zu dir: Du nimmst sie an oder lehnst sie ab. Max. 8 Personen, dann „Sold out“.","Sei l'admin del gruppo e il posto 1. Le iscrizioni arrivano a te come richieste: le accetti o le rifiuti. Massimo 8 persone, poi „Sold out“.","You're the group admin and seat 1. Sign-ups reach you as requests: you accept or decline them. Max. 8 people, then sold out."],
l_kind:["Art","Tipo","Type"],l_title:["Titel","Titolo","Title"],ph_title:["z. B. Sella Ronda im Uhrzeigersinn","es. Sella Ronda in senso orario","e.g. Sella Ronda clockwise"],
l_area:["Skigebiet","Comprensorio","Ski area"],l_route:["Route / Ziel","Percorso / Meta","Route / Goal"],ph_route:["z. B. Orange Runde","es. giro arancione","e.g. orange loop"],
l_date:["Datum","Data","Date"],l_time:["Treffzeit","Ora di ritrovo","Meeting time"],l_meet:["Treffpunkt","Punto d'incontro","Meeting point"],ph_meet:["z. B. Talstation Ciampinoi, Wolkenstein","es. partenza Ciampinoi, Selva","e.g. Ciampinoi valley station, Selva"],
l_level:["Niveau","Livello","Level"],l_hm:["Höhenmeter Aufstieg","Dislivello in salita","Ascent (m)"],ph_hm:["z. B. 900","es. 900","e.g. 900"],l_cap:["Plätze inkl. dir","Posti incluso te","Seats incl. you"],
l_note:["Infos für die Gruppe","Info per il gruppo","Info for the group"],ph_note:["Skipass, Mittagspause auf der Hütte, Tempo …","Skipass, pranzo in rifugio, ritmo …","Ski pass, lunch at the hut, pace …"],
warn_tour:["Skitour: LVS-Gerät, Schaufel und Sonde für alle Pflicht. Vorher den Lawinenbericht prüfen:","Scialpinismo: ARTVA, pala e sonda obbligatori per tutti. Controlla prima il bollettino valanghe:","Ski tour: transceiver, shovel and probe required for everyone. Check the avalanche report first:"],
btn_create:["Gruppe erstellen","Crea gruppo","Create group"],err_title:["Bitte gib einen Titel ein.","Inserisci un titolo.","Please enter a title."],err_date:["Bitte wähle ein Datum ab heute.","Scegli una data da oggi in poi.","Please pick a date from today."],
preview:["Vorschau","Anteprima","Preview"],def_ski:["Dein Skitag","La tua giornata","Your ski day"],def_tour:["Deine Skitour","La tua uscita","Your ski tour"],
lv_ski:[["Blau · gemütlich","Rot · sportlich","Schwarz · steil"],["Blu · tranquillo","Rossa · sportivo","Nera · ripido"],["Blue · relaxed","Red · sporty","Black · steep"]],
lv_tour:[["Leicht · WS-","Mittel · WS","Anspruchsvoll · ZS"],["Facile · MS","Medio · BS","Impegnativo · OS"],["Easy · F/PD-","Moderate · PD","Demanding · AD"]],
inv_t:["Deine Einladungen","I tuoi inviti","Your invites"],inv_from:["{0} lädt dich ein:","{0} ti invita:","{0} invites you:"],
inv_view:["Ansehen","Apri","View"],inv_acc:["Zusagen","Accetta","Accept"],inv_already:["Schon dabei","Già dentro","Already in"],inv_wait:["Auf Warteliste","In lista d'attesa","Join waitlist"],inv_dec:["Ablehnen","Rifiuta","Decline"],
inv_empty:["Keine offenen Einladungen. Wenn dich jemand in eine Gruppe einlädt, siehst du es hier.","Nessun invito. Quando qualcuno ti invita in un gruppo, lo vedi qui.","No open invites. When someone invites you to a group, it shows up here."],
slides_t:["Winter-Slides: Dolomiti Superski","Winter slides: Dolomiti Superski","Winter slides: Dolomiti Superski"],
slides_p:["Ideen für den nächsten Gruppentag. Mit einem Tipp übernimmst du sie in die Planung.","Idee per la prossima uscita. Con un tocco le porti nella pianificazione.","Ideas for the next group day. One tap copies them into the planner."],
slide_btn:["Mit Gruppe planen","Organizza col gruppo","Plan with a group"],areas_note:["12 Gebiete, ein Skipass","12 zone, uno skipass","12 areas, one ski pass"],
design_t:["Design wählen","Scegli il design","Choose a design"],design_p:["Das Design gilt nur auf deinem Gerät.","Il design vale solo sul tuo dispositivo.","The design applies to your device only."],
d_glow:["Alpenglühen","Enrosadira","Alpenglow"],d_ice:["Gletscher","Ghiacciaio","Glacier"],d_night:["Nacht","Notte","Night"],d_powder:["Pulverschnee","Neve fresca","Powder"],
m_when:["Wann","Quando","When"],m_area_ski:["Skigebiet","Comprensorio","Ski area"],m_area_tour:["Skitour","Scialpinismo","Ski tour"],m_meet:["Treffpunkt","Ritrovo","Meeting point"],m_meet_tbd:["wird noch bekanntgegeben","da definire","to be announced"],m_level:["Niveau","Livello","Level"],
m_gondola:["Die Gondel","La cabina","The gondola"],m_by:["Organisiert von {0}","Organizzato da {0}","Organised by {0}"],m_by_me:["Von dir organisiert","Organizzato da te","Organised by you"],m_wait:["Warteliste:","Lista d'attesa:","Waitlist:"],m_free:["Platz {0} frei","Posto {0} libero","Seat {0} free"],guest:["Gast","Ospite","Guest"],
tab_info:["Infos","Info","Info"],tab_chat:["Chat","Chat","Chat"],tab_photos:["Fotos","Foto","Photos"],
join:["Anmelden · Platz {0}","Iscriviti · posto {0}","Join · seat {0}"],join_wait:["Auf die Warteliste","In lista d'attesa","Join the waitlist"],leave:["Abmelden","Cancellati","Leave"],leave_wait:["Von Warteliste nehmen","Esci dalla lista","Leave waitlist"],
del_group:["Gruppe löschen","Elimina gruppo","Delete group"],del_q:["Gruppe wirklich löschen? Das kann nicht rückgängig gemacht werden.","Eliminare davvero il gruppo? Non si può annullare.","Really delete this group? This can't be undone."],del_yes:["Ja, löschen","Sì, elimina","Yes, delete"],cancel:["Abbrechen","Annulla","Cancel"],
chat_locked:["Der Chat ist nur für Teilnehmer dieser Gruppe. Melde dich an, um mitzuschreiben.","La chat è solo per i partecipanti di questo gruppo. Iscriviti per scrivere.","The chat is for members of this group only. Join to take part."],
chat_wait:["Deine Anfrage ist noch offen. Der Chat öffnet sich, sobald der Organisator dich bestätigt.","La tua richiesta è in attesa. La chat si apre quando l'organizzatore ti conferma.","Your request is pending. The chat opens once the organiser accepts you."],
chat_empty:["Noch keine Nachrichten. Sag Hallo und klärt Treffpunkt, Skipass und Hütte.","Ancora nessun messaggio. Saluta e organizzatevi su ritrovo, skipass e rifugio.","No messages yet. Say hi and sort out meeting point, ski pass and hut."],
chat_ph:["Nachricht an die Gruppe …","Messaggio al gruppo …","Message the group …"],send:["Senden","Invia","Send"],photo:["Foto senden","Invia foto","Send photo"],
photos_empty:["Noch keine Fotos. Teile Bilder vom Gipfel, von der Piste oder der Hütte.","Ancora nessuna foto. Condividi scatti dalla cima, dalla pista o dal rifugio.","No photos yet. Share shots from the summit, the piste or the hut."],
photo_up:["Foto hochladen","Carica foto","Upload photo"],uploading:["Foto wird hochgeladen …","Caricamento foto …","Uploading photo …"],photo_fail:["Foto konnte nicht hochgeladen werden.","Impossibile caricare la foto.","Couldn't upload the photo."],photo_full:["Speicher voll: Foto konnte nicht gespeichert werden.","Memoria piena: foto non salvata.","Storage full: photo not saved."],
del_msg:["löschen","elimina","delete"],today:["Heute","Oggi","Today"],
invite_t:["Freunde einladen","Invita amici","Invite friends"],invite_link:["Einladungslink","Link d'invito","Invite link"],
copy_link:["Link kopieren","Copia link","Copy link"],whatsapp:["WhatsApp","WhatsApp","WhatsApp"],share:["Teilen …","Condividi …","Share …"],
link_note_db:["Wer den Link öffnet, landet direkt in dieser Gruppe. Die Person braucht Zugriff auf OTTO (über „Teilen“ in Claude als Mitwirkende/r).","Chi apre il link arriva direttamente in questo gruppo. Serve l'accesso a OTTO (tramite „Condividi“ in Claude come collaboratore).","Whoever opens the link lands straight in this group. They need access to OTTO (shared in Claude as Contributor)."],
link_note_local:["Der Link enthält alle Infos zur Gruppe. Anmeldungen und Chat werden in dieser Version nur auf dem jeweiligen Gerät gespeichert.","Il link contiene tutte le info del gruppo. Iscrizioni e chat in questa versione restano solo sul singolo dispositivo.","The link carries all group details. In this version sign-ups and chat are stored on each device only."],
search_ph:["Name suchen …","Cerca un nome …","Search a name …"],invited:["Eingeladen:","Invitati:","Invited:"],invite_btn:["Einladen","Invita","Invite"],in_group:["Dabei","Dentro","In"],inv_sent:["Eingeladen","Invitato","Invited"],
nobody_db:["Niemand gefunden. Teile OTTO über „Teilen“ mit deinen Freunden, dann tauchen sie hier auf.","Nessuno trovato. Condividi OTTO con i tuoi amici tramite „Condividi“ e appariranno qui.","Nobody found. Share OTTO with your friends via “Share” and they'll show up here."],nobody:["Keine Treffer.","Nessun risultato.","No matches."],
guest_ph:["Gast ohne App hinzufügen","Aggiungi ospite senza app","Add a guest without the app"],guest_btn:["Gast eintragen","Aggiungi ospite","Add guest"],
cal_t:["In den Kalender","Nel calendario","Add to calendar"],cal_ics:["Apple / Outlook (.ics)","Apple / Outlook (.ics)","Apple / Outlook (.ics)"],cal_google:["Google Kalender","Google Calendar","Google Calendar"],cal_saved:["Kalendereintrag gespeichert","Evento salvato","Calendar entry saved"],cal_fail:["Download nicht möglich – nimm den Google-Link.","Download non riuscito – usa il link Google.","Download blocked – use the Google link."],
share_text:["⛷ {0}\n{1} · {2}\n{3}\nMelde dich hier an: {4}","⛷ {0}\n{1} · {2}\n{3}\nIscriviti qui: {4}","⛷ {0}\n{1} · {2}\n{3}\nJoin here: {4}"],
t_joined:["Angemeldet – bis auf der Piste!","Iscritto – ci vediamo in pista!","You're in – see you on the slopes!"],t_wait:["Du stehst auf der Warteliste","Sei in lista d'attesa","You're on the waitlist"],t_left:["Abgemeldet","Cancellato","You left"],
t_created:["Gruppe erstellt – jetzt Freunde einladen!","Gruppo creato – ora invita gli amici!","Group created – now invite friends!"],t_deleted:["Gruppe gelöscht","Gruppo eliminato","Group deleted"],t_invited:["Einladung verschickt","Invito inviato","Invite sent"],t_declined:["Einladung abgelehnt","Invito rifiutato","Invite declined"],t_guest:["{0} eingetragen","{0} aggiunto","{0} added"],
t_ro:["Du kannst hier nur lesen. Der Besitzer muss dich als Mitwirkende/r freigeben.","Puoi solo leggere. Il proprietario deve darti accesso come collaboratore.","Read-only. The owner needs to give you Contributor access."],t_quota:["Speicher voll – bitte alte Gruppen löschen.","Memoria piena – elimina i vecchi gruppi.","Storage full – please delete old groups."],t_fail:["Hat nicht geklappt, bitte nochmal versuchen.","Non è andato, riprova.","That didn't work, please try again."],
t_copied:["Link kopiert","Link copiato","Link copied"],t_copyfail:["Kopieren nicht möglich – Link markieren und kopieren.","Copia non riuscita – seleziona il link e copialo.","Copy blocked – select the link and copy it."],t_reset:["Zurückgesetzt","Ripristinato","Reset done"],
t_imported:["Einladung geöffnet","Invito aperto","Invite opened"],t_notfound:["Diese Gruppe gibt es nicht mehr.","Questo gruppo non esiste più.","This group no longer exists."],
mode_loading:["Lade Gruppen …","Carico i gruppi …","Loading groups …"],
mode_live:["Live: Alle, mit denen du OTTO teilst, sehen Gruppen, Anmeldungen und Chats in Echtzeit.","Live: chi condivide OTTO con te vede gruppi, iscrizioni e chat in tempo reale.","Live: everyone you share OTTO with sees groups, sign-ups and chats in real time."],
mode_local:["Lokaler Modus: Daten werden nur in diesem Browser gespeichert.","Modalità locale: i dati restano solo in questo browser.","Local mode: data is stored in this browser only."],
mode_slow:["Gruppen können gerade nicht geladen werden – Verbindung prüfen.","Impossibile caricare i gruppi – controlla la connessione.","Groups can't be loaded right now – check your connection."],
mode_err:["Verbindung unterbrochen – Seite später neu öffnen.","Connessione interrotta – riapri la pagina più tardi.","Connection lost – reopen the page later."],
req_title:["Bei der Gruppe anmelden","Iscriviti al gruppo","Join the group"],req_invited:["Du wurdest eingeladen!","Sei stato invitato!","You've been invited!"],
req_p:["Gib deine Daten ein. {0} bestätigt deine Anmeldung oder lehnt sie ab.","Inserisci i tuoi dati. {0} conferma o rifiuta la tua iscrizione.","Enter your details. {0} will accept or decline your request."],
l_name:["Dein Name","Il tuo nome","Your name"],l_phone:["Telefon / WhatsApp (optional)","Telefono / WhatsApp (facoltativo)","Phone / WhatsApp (optional)"],l_email:["E-Mail (optional)","E-mail (facoltativa)","Email (optional)"],
l_skill:["Dein Können","Il tuo livello","Your level"],sk_beg:["Anfänger","Principiante","Beginner"],sk_int:["Fortgeschritten","Intermedio","Intermediate"],sk_adv:["Experte","Esperto","Expert"],
l_gear:["Ich habe LVS-Gerät, Schaufel und Sonde dabei","Porto ARTVA, pala e sonda","I'll bring transceiver, shovel and probe"],l_msg:["Nachricht an den Organisator (optional)","Messaggio all'organizzatore (facoltativo)","Message to the organiser (optional)"],
req_vis:["Dein Name ist für die Gruppe sichtbar. Telefon, E-Mail und Nachricht werden nur dem Organisator angezeigt.","Il tuo nome è visibile al gruppo. Telefono, e-mail e messaggio vengono mostrati solo all'organizzatore.","Your name is visible to the group. Phone, email and message are shown to the organiser only."],
req_send:["Anfrage senden","Invia richiesta","Send request"],err_name:["Bitte gib deinen Namen ein.","Inserisci il tuo nome.","Please enter your name."],err_gear:["Für Skitouren ist die Notfallausrüstung Pflicht.","Per lo scialpinismo l'attrezzatura di sicurezza è obbligatoria.","Safety gear is required for ski tours."],
back:["Zurück","Indietro","Back"],t_requested:["Anfrage gesendet – der Organisator entscheidet.","Richiesta inviata – decide l'organizzatore.","Request sent – the organiser decides."],
st_pending:["Deine Anfrage wartet auf Bestätigung durch {0}.","La tua richiesta attende la conferma di {0}.","Your request is waiting for {0} to confirm."],st_declined:["Deine Anfrage wurde leider abgelehnt.","Purtroppo la tua richiesta è stata rifiutata.","Sorry, your request was declined."],st_in:["Du bist dabei!","Ci sei!","You're in!"],
st_admin:["Du bist Admin dieser Gruppe","Sei l'admin di questo gruppo","You're the admin of this group"],
withdraw:["Anfrage zurückziehen","Ritira richiesta","Withdraw request"],remove:["Entfernen","Rimuovi","Remove"],
req_btn:["Anmelden","Iscriviti","Join"],req_btn_full:["Für Warteliste anfragen","Chiedi un posto in lista d'attesa","Request a waitlist spot"],
adm_t:["Anfragen","Richieste","Requests"],adm_none:["Keine offenen Anfragen.","Nessuna richiesta aperta.","No open requests."],accept:["Annehmen","Accetta","Accept"],decline:["Ablehnen","Rifiuta","Decline"],
adm_full:["Gruppe voll – erst einen Platz freimachen.","Gruppo pieno – libera prima un posto.","Group full – free a seat first."],t_accepted:["{0} ist jetzt dabei","{0} è nel gruppo","{0} is in"],t_declined_req:["Anfrage von {0} abgelehnt","Richiesta di {0} rifiutata","Declined {0}"],
adm_list:["Teilnehmer & Kontakte","Partecipanti e contatti","Members & contacts"],req_n:["{0} Anfrage(n)","{0} richiesta/e","{0} request(s)"],st_badge_p:["Anfrage offen","Richiesta inviata","Request pending"],
inv_req_t:["Anfragen zu deinen Gruppen","Richieste ai tuoi gruppi","Requests for your groups"],inv_inv_t:["Einladungen an dich","Inviti per te","Invites for you"],
req_send_host:["Damit der Organisator deine Anfrage bekommt, schick sie ihm:","Per far arrivare la richiesta all'organizzatore, inviagliela:","So the organiser gets your request, send it to them:"],
req_wa:["Hallo! Ich möchte bei „{0}“ mitmachen. Hier ist meine Anfrage in OTTO: {1}","Ciao! Vorrei partecipare a „{0}“. Ecco la mia richiesta su OTTO: {1}","Hi! I'd like to join “{0}”. Here's my OTTO request: {1}"],
t_req_in:["Anfrage von {0} empfangen","Richiesta di {0} ricevuta","Request from {0} received"],t_req_foreign:["Diese Anfrage gehört zu einer Gruppe, die du auf diesem Gerät nicht verwaltest.","Questa richiesta riguarda un gruppo che non gestisci su questo dispositivo.","This request belongs to a group you don't manage on this device."],
l_hostname:["Dein Name (als Organisator)","Il tuo nome (organizzatore)","Your name (organiser)"],
org:["Organisator","Organizzatore","Organiser"],you:["du","tu","you"],
mode_fb:["Online: Gruppen, Anfragen und Chats werden live zwischen allen Geräten geteilt.","Online: gruppi, richieste e chat sono condivisi in tempo reale tra tutti i dispositivi.","Online: groups, requests and chats sync live across all devices."],
link_note_fb:["Wer den Link öffnet, landet direkt im Anmeldefenster dieser Gruppe. Du bekommst die Anfrage sofort in deiner App.","Chi apre il link arriva direttamente al modulo d'iscrizione. Ricevi subito la richiesta nella tua app.","Whoever opens the link lands straight in this group's sign-up form. The request reaches your app instantly."],
fb_err:["Verbindung zur Datenbank fehlgeschlagen – Seite neu laden.","Connessione al database non riuscita – ricarica la pagina.","Couldn't connect to the database – reload the page."],
wx_t:["Wetter & Lawinenlage","Meteo e valanghe","Weather & avalanches"],wx_at:["auf ca. {0} m","a circa {0} m","at approx. {0} m"],wx_load:["Lade Wetter und Lawinenbericht …","Carico meteo e bollettino …","Loading weather and avalanche report …"],
wx_far:["Die Wetterprognose gibt es ab dem {0}.","Le previsioni sono disponibili dal {0}.","The forecast is available from {0}."],wx_fail:["Wetter konnte nicht geladen werden.","Impossibile caricare il meteo.","Couldn't load the weather."],
wx_temp:["Temperatur","Temperatura","Temperature"],wx_wind:["Wind (Böen)","Vento (raffiche)","Wind (gusts)"],wx_snow:["Neuschnee am Tag","Neve fresca nel giorno","New snow that day"],wx_snow72:["Neuschnee 3 Tage davor","Neve fresca 3 giorni prima","New snow 3 days before"],wx_frz:["Nullgradgrenze (Mittag)","Zero termico (mezzogiorno)","Freezing level (noon)"],
av_t:["Lawinengefahr","Pericolo valanghe","Avalanche danger"],av_lv:[["gering","mäßig","erheblich","groß","sehr groß"],["debole","moderato","marcato","forte","molto forte"],["low","moderate","considerable","high","very high"]],
av_later:["Der Lawinenbericht für diesen Tag erscheint am Vorabend um ca. 17 Uhr.","Il bollettino per questo giorno esce la sera prima verso le 17.","The report for this day is published the evening before, around 5 pm."],
av_none:["Für dieses Gebiet liegt noch kein Lawinenbericht vor.","Per questa zona non c'è ancora un bollettino.","No avalanche report for this area yet."],
av_note:["Höchste Stufe im Gebiet. Vor der Tour immer den vollständigen Bericht lesen.","Grado massimo nella zona. Prima dell'uscita leggi sempre il bollettino completo.","Highest level in the area. Always read the full report before the tour."],
av_link:["Ganzer Lawinenbericht","Bollettino completo","Full avalanche report"],wx_src:["Wetter: Open-Meteo · Lawinen: EAWS / Euregio / ARPAV","Meteo: Open-Meteo · Valanghe: EAWS / Euregio / ARPAV","Weather: Open-Meteo · Avalanches: EAWS / Euregio / ARPAV"],
wx_claude:["Live-Wetter und Lawinenstufe werden in der GitHub-Version angezeigt. Hier findest du die Berichte:","Meteo e grado di pericolo in tempo reale sono nella versione GitHub. Qui trovi i bollettini:","Live weather and danger level show in the GitHub version. Reports here:"],
photo_fmt:["Dieses Bildformat geht nicht (z. B. HEIC). Am iPhone: Einstellungen → Kamera → Formate → „Maximale Kompatibilität“, oder einen Screenshot des Fotos senden.","Formato non supportato (es. HEIC). Su iPhone: Impostazioni → Fotocamera → Formati → „Più compatibile“, oppure invia uno screenshot della foto.","This image format isn't supported (e.g. HEIC). On iPhone: Settings → Camera → Formats → “Most Compatible”, or send a screenshot of the photo."],
photo_perm:["Keine Berechtigung: Fotos können nur Organisator und angenommene Teilnehmer senden.","Nessun permesso: solo l'organizzatore e i partecipanti accettati possono inviare foto.","No permission: only the organiser and accepted members can send photos."],
photo_ok:["Foto gesendet","Foto inviata","Photo sent"],
reset:["Beispieldaten zurücksetzen","Ripristina dati di esempio","Reset example data"],close:["Schließen","Chiudi","Close"],prev:["Zurück","Indietro","Previous"],next:["Weiter","Avanti","Next"],
};
const AREAS=[["Cortina d'Ampezzo"],["Kronplatz","Plan de Corones","Kronplatz"],["Alta Badia"],["Gröden / Seiser Alm","Val Gardena / Alpe di Siusi","Val Gardena / Seiser Alm"],["Val di Fassa / Carezza"],["Arabba / Marmolada"],["3 Zinnen Dolomiten","Tre Cime Dolomiti","3 Zinnen Dolomites"],["Val di Fiemme / Obereggen"],["San Martino / Passo Rolle"],["Gitschberg Jochtal / Plose","Rio Pusteria / Bressanone","Gitschberg Jochtal / Plose"],["Alpe Lusia / San Pellegrino"],["Civetta"]];
const SLIDES=[
 {k:"ski",a:3,p:"dawn",lv:"red",t:["Sella Ronda","Sella Ronda","Sella Ronda"],r:["Orange Runde (im Uhrzeigersinn)","Giro arancione (orario)","Orange loop (clockwise)"],
  d:["Die Runde um das Sellamassiv durch Gröden, Alta Badia, Arabba und Fassa. Ca. 40 km, davon gut die Hälfte Piste.","Il giro del Gruppo Sella tra Val Gardena, Alta Badia, Arabba e Fassa. Circa 40 km, oltre metà su pista.","The loop around the Sella massif through Val Gardena, Alta Badia, Arabba and Fassa. About 40 km, over half of it on piste."]},
 {k:"ski",a:0,p:"day",lv:"red",t:["Hidden Valley am Lagazuoi","Hidden Valley al Lagazuoi","Hidden Valley at Lagazuoi"],r:["Lagazuoi – Armentarola","Lagazuoi – Armentarola","Lagazuoi – Armentarola"],
  d:["Lange Talabfahrt unter Felswänden, am Ende zieht ein Pferdegespann zur Skiliftbahn.","Lunga discesa sotto pareti di roccia, alla fine i cavalli ti trainano fino agli impianti.","A long run beneath rock walls; at the end horses tow you back to the lifts."]},
 {k:"tour",a:2,p:"dusk",lv:"blue",t:["Skitour Fanes","Scialpinismo a Fanes","Ski tour Fanes"],r:["Fanes-Hochebene","Altopiano di Fanes","Fanes plateau"],
  d:["Weite Hochflächen im Naturpark Fanes-Sennes-Prags. Ideal für eine ruhige Gruppentour.","Ampi altopiani nel Parco Fanes-Senes-Braies. Ideale per un'uscita tranquilla in gruppo.","Wide plateaus in the Fanes-Sennes-Prags nature park. Ideal for a relaxed group tour."]},
 {k:"ski",a:5,p:"day",lv:"black",t:["Marmolada – La Bellunese","Marmolada – La Bellunese","Marmolada – La Bellunese"],r:["Punta Rocca – Malga Ciapela","Punta Rocca – Malga Ciapela","Punta Rocca – Malga Ciapela"],
  d:["Vom Gletscher der Königin der Dolomiten rund 12 km hinunter. Für starke Beine.","Dal ghiacciaio della Regina delle Dolomiti, circa 12 km di discesa. Per gambe forti.","About 12 km down from the glacier of the Queen of the Dolomites. For strong legs."]},
 {k:"ski",a:5,p:"dawn",lv:"red",t:["Giro della Grande Guerra","Giro della Grande Guerra","Great War Ski Tour"],r:["Kriegsrunde","Giro della Grande Guerra","WWI loop"],
  d:["Skisafari entlang der historischen Frontlinie des Ersten Weltkriegs, mit Hütten und Museen.","Ski safari lungo l'antico fronte della Prima guerra mondiale, tra rifugi e musei.","A ski safari along the historic WWI front line, with huts and museums."]},
 {k:"tour",a:3,p:"night",lv:"blue",t:["Nachtskitour Seiser Alm","Scialpinismo notturno all'Alpe di Siusi","Night ski tour Seiser Alm"],r:["Aufstieg zur Hütte","Salita al rifugio","Climb to the hut"],
  d:["Mit Stirnlampe hinauf zur Hütte, Knödel und Abfahrt unterm Sternenhimmel.","Con la frontale fino al rifugio, canederli e discesa sotto le stelle.","Headlamps up to the hut, dumplings, and a descent under the stars."]}];
/* Koordinaten, Tourenhöhe und Lawinen-Regionen (EAWS) je Skigebiet */
const GEO={"Cortina d'Ampezzo":[46.54,12.14,2300,["IT-34-BL"]],"Kronplatz":[46.74,11.96,2200,["IT-32-BZ-19"]],"Alta Badia":[46.56,11.89,2400,["IT-32-BZ-18-02","IT-32-BZ-19"]],
 "Gröden / Seiser Alm":[46.56,11.72,2400,["IT-32-BZ-18-02"]],"Val di Fassa / Carezza":[46.43,11.70,2400,["IT-32-TN-16","IT-32-BZ-17"]],"Arabba / Marmolada":[46.47,11.87,2500,["IT-34-BL","IT-32-TN-16"]],
 "3 Zinnen Dolomiten":[46.66,12.35,2300,["IT-32-BZ-20"]],"Val di Fiemme / Obereggen":[46.38,11.53,2200,["IT-32-TN-09","IT-32-BZ-17"]],"San Martino / Passo Rolle":[46.27,11.80,2300,["IT-32-TN-13"]],
 "Gitschberg Jochtal / Plose":[46.70,11.70,2200,["IT-32-BZ-18-01","IT-32-BZ-10"]],"Alpe Lusia / San Pellegrino":[46.37,11.78,2200,["IT-32-TN-16"]],"Civetta":[46.38,12.03,2200,["IT-34-BL"]]};
const AVCOL=["#ccff66","#ffff00","#ff9900","#ff0000","#a00000"];
const WX={},AV={};
const wmo=c=>c===0?["☀️",["Sonnig","Sereno","Sunny"]]:c<=2?["⛅",["Teils bewölkt","Poco nuvoloso","Partly cloudy"]]:c===3?["☁️",["Bewölkt","Nuvoloso","Overcast"]]:c<=48?["🌫️",["Nebel","Nebbia","Fog"]]:c<=67?["🌧️",["Regen","Pioggia","Rain"]]:c<=77?["❄️",["Schneefall","Neve","Snow"]]:c<=82?["🌦️",["Schauer","Rovesci","Showers"]]:c<=86?["🌨️",["Schneeschauer","Rovesci di neve","Snow showers"]]:["⛈️",["Gewitter","Temporale","Thunderstorm"]];
const dShift=(d,n)=>{const x=new Date(d+"T12:00");x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};
async function loadWx(x){const g=GEO[x.area];if(!g||window.claude)return;const k=x.area+"|"+x.date;if(WX[k])return;WX[k]={state:"load"};
 const last=dShift(today,15);if(x.date>last){WX[k]={state:"far",from:dShift(x.date,-15)};return}
 try{const u="https://api.open-meteo.com/v1/forecast?latitude="+g[0]+"&longitude="+g[1]+"&elevation="+g[2]+"&timezone=Europe%2FRome&start_date="+dShift(x.date,-3)+"&end_date="+x.date+"&daily=weather_code,temperature_2m_max,temperature_2m_min,snowfall_sum,wind_speed_10m_max,wind_gusts_10m_max&hourly=freezing_level_height";
  const r=await fetch(u);if(!r.ok)throw 0;const j=await r.json(),d=j.daily,i=d.time.indexOf(x.date);if(i<0)throw 0;
  const fz=j.hourly.time.indexOf(x.date+"T12:00");WX[k]={state:"ok",code:d.weather_code[i],tmax:d.temperature_2m_max[i],tmin:d.temperature_2m_min[i],snow:d.snowfall_sum[i],snow72:d.snowfall_sum.slice(0,i).reduce((a,b)=>a+(b||0),0),wind:d.wind_speed_10m_max[i],gust:d.wind_gusts_10m_max[i],frz:fz>=0?j.hourly.freezing_level_height[fz]:null}}
 catch(e){WX[k]={state:"fail"}}}
async function loadAv(x){const g=GEO[x.area];if(!g||window.claude)return;const k=x.area+"|"+x.date;if(AV[k])return;
 if(x.date>dShift(today,1)){AV[k]={state:"later"};return}AV[k]={state:"load"};
 try{const r=await fetch("https://static.avalanche.report/eaws_bulletins/"+x.date+"/"+x.date+".ratings.json");if(!r.ok)throw 0;const j=(await r.json()).maxDangerRatings||{};let mx=0;
  for(const [key,v] of Object.entries(j))if(g[3].some(id=>key===id||key.startsWith(id+"-")||key.startsWith(id+":"))&&+v>mx)mx=+v;
  AV[k]=mx>0?{state:"ok",lv:Math.min(5,mx)}:{state:"none"}}catch(e){AV[k]={state:"none"}}}
async function loadConditions(x){if(x.kind!=="tour"||x.date<today)return;const k=x.area+"|"+x.date;const had=!!(WX[k]&&AV[k]);await Promise.all([loadWx(x),loadAv(x)]);if(!had&&openId===x.id&&mtab==="info"&&!signupFor)renderModal()}
function avLink(x){const g=GEO[x.area];return g&&g[3].some(i=>i.startsWith("IT-34"))&&!g[3].some(i=>i.startsWith("IT-32"))?"https://www.avalanches.org/":"https://lawinen.report/bulletin/"+(x.date>dShift(today,1)?"latest":x.date)}
function wxHTML(x){if(x.kind!=="tour"||x.date<today)return "";const g=GEO[x.area],k=x.area+"|"+x.date,w=WX[k],a=AV[k];
 if(window.claude||!g)return `<div class="box"><h3>${esc(t("wx_t"))}</h3><p class="meta" style="margin:0">${esc(t("wx_claude"))}</p><div class="row"><a class="btn b-soft" href="${esc(avLink(x))}" target="_blank" rel="noopener">⚠️ ${esc(t("av_link"))}</a><a class="btn b-soft" href="https://open-meteo.com/en/docs" target="_blank" rel="noopener">☁️ Open-Meteo</a></div></div>`;
 let wh;if(!w||w.state==="load")wh=`<p class="meta" style="margin:0">${esc(t("wx_load"))}</p>`;else if(w.state==="far")wh=`<p class="meta" style="margin:0">${esc(t("wx_far",longDate(w.from)))}</p>`;else if(w.state==="fail")wh=`<p class="meta" style="margin:0">${esc(t("wx_fail"))}</p>`;
 else{const c=wmo(w.code),r=v=>v==null?"–":Math.round(v);wh=`<div class="row" style="gap:14px;align-items:center"><span style="font-size:40px;line-height:1">${c[0]}</span><div><b style="font-size:20px">${esc(c[1][LI()])}</b><div class="meta">${esc(t("wx_at",g[2]))}</div></div></div>
  <div class="facts"><div><small>${esc(t("wx_temp"))}</small><b>${r(w.tmin)}° / ${r(w.tmax)}°C</b></div><div><small>${esc(t("wx_wind"))}</small><b>${r(w.wind)} (${r(w.gust)}) km/h</b></div><div><small>${esc(t("wx_snow"))}</small><b>${r(w.snow)} cm</b></div><div><small>${esc(t("wx_snow72"))}</small><b>${r(w.snow72)} cm</b></div><div><small>${esc(t("wx_frz"))}</small><b>${w.frz==null?"–":Math.round(w.frz/50)*50+" m"}</b></div></div>`}
 let ah;if(!a||a.state==="load")ah="";else if(a.state==="later")ah=`<p class="meta" style="margin:0">${esc(t("av_later"))}</p>`;else if(a.state==="none")ah=`<p class="meta" style="margin:0">${esc(t("av_none"))}</p>`;
 else ah=`<div class="row" style="gap:12px;align-items:center"><span style="display:grid;place-items:center;width:52px;height:52px;border-radius:10px;background:${AVCOL[a.lv-1]};color:${a.lv>=4?"#fff":"#1a1c2e"};font-size:26px;font-weight:900">${a.lv}</span><div><b style="font-size:18px">${esc(T.av_lv[LI()][a.lv-1])}</b><div class="meta">${esc(t("av_note"))}</div></div></div>`;
 return `<div class="box" style="border-color:var(--ice)"><h3>${esc(t("wx_t"))} · ${esc(fmt(x.date).d+". "+fmt(x.date).m)}</h3>${wh}<h3 style="margin-top:6px">${esc(t("av_t"))}</h3>${ah}
  <div class="row"><a class="btn b-soft" href="${esc(avLink(x))}" target="_blank" rel="noopener">⚠️ ${esc(t("av_link"))}</a></div><p class="meta" style="margin:0;font-size:13px">${esc(t("wx_src"))}</p></div>`}
const LVCOL={blue:"#2f6fd0",red:"#d62839",black:"var(--ink)"};
const PAL={
 dawn:{s1:"#f7b6a6",s2:"#9fb2e0",b:"#cbbfe0",f1:"#ffc6b8",f2:"#8b7aa0",sun:"#fff1d6"},
 day:{s1:"#bfe0f7",s2:"#4f8fd0",b:"#c6d6ea",f1:"#fff4f0",f2:"#8d93ad",sun:"#ffffff"},
 dusk:{s1:"#f39a7a",s2:"#5b4b8a",b:"#a88fc2",f1:"#ff9fa8",f2:"#6a527f",sun:"#ffe0b0"},
 night:{s1:"#2c2b5a",s2:"#0f0f2a",b:"#3a3870",f1:"#8f8fc8",f2:"#34315f",sun:"#f4f2ff"},
 snow:{s1:"#eef1f5",s2:"#a9b3c2",b:"#d6dbe3",f1:"#ffffff",f2:"#7e8494",sun:"#ffffff"}};
const DESIGNS={glow:{hero:"dawn",col:"#e0607e"},ice:{hero:"day",col:"#1d8fb5"},night:{hero:"night",col:"#ff7aa2"},powder:{hero:"snow",col:"#d62839"}};

/* ---------- Helfer ---------- */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}};
let lang=lsGet("otto-lang");if(!LANGS[lang]){const n=(navigator.language||"de").slice(0,2);lang=LANGS[n]?n:"de"}
let design=lsGet("otto-design");if(!DESIGNS[design])design="glow";
const LI=()=>({de:0,it:1,en:2})[lang];
function t(k,...a){const v=T[k];let s=v?(v[LI()]??v[0]):k;a.forEach((x,i)=>{s=s.split("{"+i+"}").join(x)});return s}
const areaName=k=>{const r=AREAS.find(a=>a[0]===k);return r?(r[LI()]||r[0]):k};
const rnd=seed=>{let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}};
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const today=new Date().toISOString().slice(0,10);
const addDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);

/* ---------- Dolomiten-Szene (SVG) ---------- */
let gid=0;
function ridge(r,W,base,amp,spire){let x=0,p=[`0,${base}`];while(x<W){x=Math.min(W,x+14+r()*38);if(spire&&r()<.28){const w=6+r()*10,top=base-amp*(1+r()*.35);p.push(`${x},${top+18}`,`${x+2},${top}`,`${x+w},${top+2}`,`${x+w+2},${top+20}`);x+=w+2}else p.push(`${x},${base-amp*(.35+r()*.65)}`)}p.push(`${W},${base+400}`,`0,${base+400}`);return p.join(" ")}
function scene(seed,pal,W=800,H=400,big){const r=rnd(seed),P=PAL[pal]||PAL.dawn,id="g"+(gid++),night=pal==="night";
 let stars="";if(night)for(let i=0;i<40;i++)stars+=`<circle cx="${r()*W}" cy="${r()*H*.5}" r="${r()*1.4+.3}" fill="#fff" opacity="${.4+r()*.6}"/>`;
 const sx=W*(.15+r()*.7),sy=H*(night?.18:.22);let pines="";const py=H*.78;
 for(let i=0;i<(big?26:12);i++){const x=r()*W,s=(big?14:9)+r()*(big?22:12),y=py+r()*H*.08;if(x>W*.3&&x<W*.6)continue;pines+=`<path d="M${x},${y-s*2.2}L${x-s*.7},${y}H${x+s*.7}Z" fill="${night?"#1b2240":pal==="snow"?"#55606e":"#2f4a52"}"/>`}
 const tr=night?"#9aa1d8":"#b9c8dd";
 return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
 <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.s2}"/><stop offset="1" stop-color="${P.s1}"/></linearGradient>
 <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.f1}"/><stop offset=".55" stop-color="${P.f2}"/></linearGradient>
 <linearGradient id="${id}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night?"#c9cdf0":"#ffffff"}"/><stop offset="1" stop-color="${night?"#7d84bd":"#dfe8f5"}"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#${id}s)"/>${stars}
 <circle cx="${sx}" cy="${sy}" r="${H*.07}" fill="${P.sun}" opacity=".9"/><circle cx="${sx}" cy="${sy}" r="${H*.16}" fill="${P.sun}" opacity=".18"/>
 <polygon points="${ridge(r,W,H*.55,H*.28,false)}" fill="${P.b}" opacity=".85"/>
 <polygon points="${ridge(r,W,H*.66,H*.42,true)}" fill="url(#${id}f)"/>
 <polygon points="${ridge(r,W,H*.66,H*.12,false)}" fill="#fff" opacity=".25"/>
 <path d="M0,${H*.74} C${W*.3},${H*.66} ${W*.65},${H*.8} ${W},${H*.7} V${H} H0Z" fill="url(#${id}n)"/>${pines}
 <path d="M${W*.38},${H*.72} c30,40 -40,60 10,100 s-30,60 0,90" stroke="${tr}" stroke-width="2.5" fill="none" stroke-dasharray="6 5"/>
 <path d="M${W*.44},${H*.72} c30,40 -40,60 10,100 s-30,60 0,90" stroke="${tr}" stroke-width="2.5" fill="none" stroke-dasharray="6 5"/></svg>`}
const forced=()=>design==="glow"?null:DESIGNS[design].hero;
const palOf=x=>forced()||(x.kind==="tour"?(x.time&&x.time<"07:00"?"dawn":"dusk"):["day","dawn","day","dusk"][hash(x.id)%4]);

/* ---------- Zustand ---------- */
let FB=false;const CONTACTS={};
let db=null,user=null,assets=null,downloads=null,ME="me",mode="local",admin=false,readOnly=false;
let view="list",filter="all",openId=null,mtab="info",modeKey="mode_loading",persist=false,pendingHash=location.hash;
const S={tours:{},signups:{},invites:{},chats:{}};
const CHAT={};let chatSub=null,chatSubId=null;
const NAMES={me:"Du",p1:"Giulia",p2:"Matthias",p3:"Sofia",p4:"Lukas",p5:"Chiara",p6:"Jonas",p7:"Elena",p8:"Thomas"};
const F={hostName:lsGet("otto-me-name")||"",kind:"ski",title:"",area:AREAS[0][0],route:"",date:addDays(7),time:"08:30",meet:"",level:"blue",hm:"",cap:8,note:""};
const LS_KEY="otto-dolomiti-v2";

function demo(){const D=(id,o)=>S.tours[id]={id,demo:true,at:1,...o};
 D("d1",{kind:"ski",title:"Sella Ronda – Orange Runde",area:"Gröden / Seiser Alm",route:"Im Uhrzeigersinn",date:addDays(7),time:"08:30",meet:"Talstation Ciampinoi, Wolkenstein",level:"red",cap:8,note:"Mittag auf einer Hütte am Pordoijoch. Dolomiti Superski Pass nötig.",host:"p1"});
 D("d2",{kind:"tour",title:"Skitour Fanes bei Sonnenaufgang",area:"Alta Badia",route:"Fanes-Hochebene",date:addDays(10),time:"06:00",meet:"Parkplatz Pederü",level:"blue",cap:6,hm:900,note:"LVS-Check am Parkplatz.",host:"p2"});
 D("d3",{kind:"ski",title:"Marmolada Gletscherabfahrt",area:"Arabba / Marmolada",route:"La Bellunese",date:addDays(14),time:"09:00",meet:"Malga Ciapela, Talstation",level:"black",cap:8,note:"",host:"p3"});
 const add=(x,u,i,o)=>S.signups[x+"__"+u]={id:x+"__"+u,tour:x,uid:u,at:i,status:"accepted",...(o||{})};
 ["p1","p4","p5"].forEach((u,i)=>add("d1",u,i));["p2","p6","p7","p8",ME].forEach((u,i)=>add("d2",u,i));["p3","p1","p2","p4","p5","p6","p7","p8"].forEach((u,i)=>add("d3",u,i));
 D("d4",{kind:"ski",title:"Alta Badia Genuss-Skitag",area:"Alta Badia",route:"Gran Risa & Hütten",date:addDays(5),time:"09:00",meet:"Talstation Piz Sorega, St. Kassian",level:"blue",cap:8,note:"Gemütliches Tempo, Mittag auf der Hütte.",host:ME});
 add("d4",ME,0);add("d4","p5",1,{name:"Chiara",skill:"int",phone:"+39 333 1234567"});
 add("d4","p3",2,{status:"pending",name:"Sofia",skill:"adv",phone:"+39 347 7654321",msg:"Darf ich mitkommen? Fahre seit 15 Jahren."});
 add("d4","p8",3,{status:"pending",name:"Thomas",skill:"beg",email:"thomas@example.com",msg:"Erst zweite Saison – ist das ok?"});
 S.invites["d1__"+ME]={id:"d1__"+ME,tour:"d1",to:ME,from:"p1",at:1};
 const n=Date.now();S.chats.d2={m1:{id:"m1",uid:"p2",text:"Servus! Treffpunkt 6:00 am Parkplatz Pederü. Stirnlampe nicht vergessen.",at:n-7200e3},m2:{id:"m2",uid:"p7",text:"Bin dabei. Kann jemand eine Sonde leihen?",at:n-5400e3},m3:{id:"m3",uid:"p6",text:"Ich hab eine zweite dabei 👍",at:n-3600e3}}}
function save(){if(!persist)return true;return lsSet(LS_KEY,JSON.stringify(S))}
const nm=id=>id===ME?(lang==="it"?"Tu":lang==="en"?"You":"Du"):(NAMES[id]||(lang==="it"?"Qualcuno":lang==="en"?"Someone":"Jemand"));
const pending=new Set();
async function names(ids){if(mode!=="db"||!user)return;const need=[...new Set(ids)].filter(i=>i&&!NAMES[i]&&!pending.has(i));if(!need.length)return;need.forEach(i=>pending.add(i));
 try{const ps=await user.profiles(need);let ch=false;for(const i of need){const n=ps?.[i]?.name;if(n){NAMES[i]=n;ch=true}}if(ch)render()}catch(e){}}
const members=x=>Object.values(S.signups).filter(s=>s.tour===x.id).sort((a,b)=>(a.at||0)-(b.at||0));
const isAcc=s=>!s.status||s.status==="accepted";
const dn=s=>{if(s.guest)return s.guest+" ("+t("guest")+")";if(s.name)return s.name;const x=S.tours[s.tour];if(x&&s.uid===x.host&&x.host!==ME&&x.hostName)return x.hostName;return nm(s.uid)};
function seats(x){const m=members(x),c=Math.min(8,Math.max(2,+x.cap||8));const acc=m.filter(isAcc),conf=acc.slice(0,c),pend=m.filter(s=>s.status==="pending");
 return{conf,wait:pend,pend,cap:c,full:acc.length>=c,mine:m.find(s=>s.uid===ME),seated:conf.some(s=>s.uid===ME)}}
const isAdmin=x=>x.host===ME||admin;
const hostLabel=x=>x.host===ME?(x.hostName||lsGet("otto-me-name")||nm(ME)):(NAMES[x.host]||x.hostName||nm(x.host));
const orgName=x=>hostLabel(x)+(x.host===ME&&(x.hostName||lsGet("otto-me-name"))?" ("+t("you")+")":"");
const canChat=x=>x.host===ME||seats(x).seated;
const fmt=d=>{const x=new Date(d+"T12:00");return isNaN(x)?{d:"?",m:""}:{d:x.getDate(),m:x.toLocaleDateString(LOCALE[lang],{weekday:"short",month:"short"})}};
const longDate=d=>{const x=new Date(d+"T12:00");return isNaN(x)?d:x.toLocaleDateString(LOCALE[lang],{weekday:"long",day:"numeric",month:"long",year:"numeric"})};
const lvlLabel=(k,l)=>{const i=["blue","red","black"].indexOf(l);return T[k==="tour"?"lv_tour":"lv_ski"][LI()][i<0?0:i]};

/* ---------- Shell ---------- */
function applyDesign(){document.documentElement.dataset.design=design;document.documentElement.lang=lang;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=DESIGNS[design].col}
function renderShell(){applyDesign();gid=0;
 $("#bar").innerHTML=`<div class="logo"><svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true"><path d="M1 25 9 6l3 6 4-11 5 12 3-5 9 17Z" fill="var(--rose)"/><path d="m14 6 2-5 2 5-2-1Z" fill="#fff"/></svg>OTTO <small>${esc(t("tagline"))}</small></div>
 <nav class="nav">${["list","plan","inv","slides"].map(v=>`<button data-act="nav" data-v="${v}" aria-current="${view===v}">${esc(t("nav_"+v))}${v==="inv"?'<span class="pill" id="invc" hidden>0</span>':""}</button>`).join("")}</nav>
 <div class="prefs"><select id="langsel" aria-label="${esc(t("lang"))}">${Object.entries(LANGS).map(([k,v])=>`<option value="${k}" ${k===lang?"selected":""}>${k.toUpperCase()} · ${v}</option>`).join("")}</select>
 <select id="dessel" aria-label="${esc(t("nav_design"))}">${Object.keys(DESIGNS).map(k=>`<option value="${k}" ${k===design?"selected":""}>${esc(t("d_"+k))}</option>`).join("")}</select></div>`;
 $("#hero").innerHTML=scene(20261205,DESIGNS[design].hero,1600,600,true)+`<div class="shade"></div><div class="snow"></div><div class="copy"><h1>${esc(t("hero_t"))}</h1><p>${esc(t("hero_p"))}</p>
 <div class="row"><button class="btn b-rose" data-act="goplan" data-k="ski">${esc(t("hero_ski"))}</button><button class="btn b-ghost" data-act="goplan" data-k="tour">${esc(t("hero_tour"))}</button></div></div>`;
 $("#list").innerHTML=`<div class="head"><h2>${esc(t("list_t"))}</h2><div class="chips">${["all","ski","tour","free","mine"].map(f=>`<button data-act="filter" data-f="${f}" aria-pressed="${filter===f}">${esc(t("f_"+f))}</button>`).join("")}</div></div><div class="grid" id="grid"></div><p class="note" id="mode"></p>`;
 $("#inv").innerHTML=`<h2 style="margin-bottom:18px">${esc(t("inv_t"))}</h2><div class="inv" id="invlist"></div>`;
 renderPlan();
 $("#slides").innerHTML=`<div class="head"><div><h2>${esc(t("slides_t"))}</h2><p class="meta" style="margin:6px 0 0">${esc(t("slides_p"))}</p></div>
 <div class="arrows"><button data-act="prev" aria-label="${esc(t("prev"))}">←</button><button data-act="next" aria-label="${esc(t("next"))}">→</button></div></div>
 <div class="scroller" id="scroller" tabindex="0">${SLIDES.map((s,i)=>`<article class="slide">${scene(hash(s.t[0]),forced()||s.p,900,560,true)}<span class="tag">${esc(t(s.k==="tour"?"kind_tour":"kind_ski"))} · ${esc(areaName(AREAS[s.a][0]))}</span><div class="sc"><h3>${esc(s.t[LI()])}</h3><p>${esc(s.d[LI()])}</p><button class="btn b-rose" data-act="slide" data-i="${i}">${esc(t("slide_btn"))}</button></div></article>`).join("")}</div>
 <div class="areas">${AREAS.map(a=>`<span>${esc(areaName(a[0]))}</span>`).join("")}<span style="border:0;background:none;color:var(--mut)">${esc(t("areas_note"))}</span></div>`;
 $("#design").innerHTML=`<h2>${esc(t("design_t"))}</h2><p class="meta" style="margin:6px 0 0">${esc(t("design_p"))}</p><div class="designs">${Object.keys(DESIGNS).map(k=>`<button class="dz" data-act="design" data-d="${k}" aria-pressed="${k===design}"><div class="sw">${scene(77+k.length,DESIGNS[k].hero,400,160)}</div><b>${esc(t("d_"+k))}</b></button>`).join("")}</div>`;
 $("#lbx").setAttribute("aria-label",t("close"));
 $("#langsel").onchange=e=>{lang=e.target.value;lsSet("otto-lang",lang);renderShell()};
 $("#dessel").onchange=e=>{design=e.target.value;lsSet("otto-design",design);renderShell()};
 render()}

/* ---------- Planen ---------- */
function renderPlan(){const k=F.kind;
 $("#plan").innerHTML=`<div><h2>${esc(t(k==="tour"?"plan_tour":"plan_ski"))}</h2><p class="meta" style="margin:8px 0 18px">${esc(t("plan_p"))}</p>
 <form id="form" novalidate>
  <div class="seg" role="group" aria-label="${esc(t("l_kind"))}">${["ski","tour"].map(x=>`<button type="button" data-act="kind" data-k="${x}" aria-pressed="${k===x}">${esc(t(x==="tour"?"kind_tour":"kind_ski"))}</button>`).join("")}</div>
  <label>${esc(t("l_hostname"))}<input data-f="hostName" maxlength="40" autocomplete="name" value="${esc(F.hostName)}"></label>
  <label>${esc(t("l_title"))}<input data-f="title" maxlength="70" placeholder="${esc(t("ph_title"))}" value="${esc(F.title)}"></label>
  <div class="two"><label>${esc(t("l_area"))}<select data-f="area">${AREAS.map(a=>`<option value="${esc(a[0])}" ${a[0]===F.area?"selected":""}>${esc(areaName(a[0]))}</option>`).join("")}</select></label>
  <label>${esc(t("l_route"))}<input data-f="route" maxlength="80" placeholder="${esc(t("ph_route"))}" value="${esc(F.route)}"></label></div>
  <div class="two"><label>${esc(t("l_date"))}<input data-f="date" type="date" min="${today}" value="${esc(F.date)}"></label><label>${esc(t("l_time"))}<input data-f="time" type="time" value="${esc(F.time)}"></label></div>
  <label>${esc(t("l_meet"))}<input data-f="meet" maxlength="80" placeholder="${esc(t("ph_meet"))}" value="${esc(F.meet)}"></label>
  <div class="two"><label>${esc(t("l_level"))}<select data-f="level">${["blue","red","black"].map(l=>`<option value="${l}" ${l===F.level?"selected":""}>${esc(lvlLabel(k,l))}</option>`).join("")}</select></label>
  ${k==="tour"?`<label>${esc(t("l_hm"))}<input data-f="hm" type="number" min="0" max="3000" step="50" placeholder="${esc(t("ph_hm"))}" value="${esc(F.hm)}"></label>`:""}</div>
  <div><div style="font-weight:600;font-size:14px;margin-bottom:6px">${esc(t("l_cap"))}</div><div class="capsel">${[2,3,4,5,6,7,8].map(n=>`<button type="button" data-act="cap" data-n="${n}" aria-pressed="${n===F.cap}">${n}</button>`).join("")}</div></div>
  <label>${esc(t("l_note"))}<textarea data-f="note" maxlength="500" placeholder="${esc(t("ph_note"))}">${esc(F.note)}</textarea></label>
  ${k==="tour"?`<div class="warn">${esc(t("warn_tour"))} <a href="https://lawinen.report" target="_blank" rel="noopener">lawinen.report</a></div>`:""}
  <div class="row"><button class="btn b-rose" type="submit" id="fsub">${esc(t("btn_create"))}</button><span class="meta" id="ferr"></span></div>
 </form></div><aside class="preview"><p class="meta" style="margin:0 0 8px">${esc(t("preview"))}</p><div id="pv"></div></aside>`;
 $("#form").oninput=e=>{const f=e.target.dataset.f;if(f){F[f]=e.target.value;renderPreview()}};
 $("#form").onsubmit=create;renderPreview()}
function draft(){return{id:"preview",kind:F.kind,title:F.title.trim()||t(F.kind==="tour"?"def_tour":"def_ski"),area:F.area,route:F.route.trim(),date:F.date,time:F.time,meet:F.meet.trim(),level:F.level,cap:F.cap,hm:F.kind==="tour"?(+F.hm||0):0,note:F.note.trim(),host:ME,hostName:F.hostName.trim().slice(0,40)}}
function renderPreview(){const pv=$("#pv");if(!pv)return;S.signups.__pv={id:"__pv",tour:"preview",uid:ME,at:0};pv.innerHTML=cardHTML(draft(),true);delete S.signups.__pv}
async function create(e){e.preventDefault();const d=draft();
 if(!F.hostName.trim()){$("#ferr").textContent=t("err_name");$('[data-f=hostName]').focus();return}
 if(!F.title.trim()){$("#ferr").textContent=t("err_title");$('[data-f=title]').focus();return}
 if(!d.date||d.date<today){$("#ferr").textContent=t("err_date");return}
 if(readOnly){toast(t("t_ro"));return}$("#ferr").textContent="";$("#fsub").disabled=true;
 const id="t"+uid();const{id:_,...body}=d;
 lsSet("otto-me-name",d.hostName);if(!SF.name)SF.name=d.hostName;const ok=await put("tours",id,{...body,at:Date.now()});if(ok!==false)await put("signups",id+"__"+ME,{tour:id,uid:ME,guest:null,name:d.hostName,status:"accepted",by:ME,at:Date.now()});
 Object.assign(F,{title:"",route:"",meet:"",note:"",hm:"",cap:8,date:addDays(7),time:"08:30"});renderPlan();
 show("list");toast(t("t_created"));setTimeout(()=>openModal(id),250)}
function prefill(s){Object.assign(F,{kind:s.k,title:s.t[LI()],area:AREAS[s.a][0],route:s.r[LI()],level:s.lv,time:s.k==="tour"?(s.p==="night"?"18:00":"07:00"):"08:30"});renderPlan();show("plan")}

/* ---------- Liste ---------- */
function cardHTML(x,preview){const s=seats(x),f=fmt(x.date),past=x.date<today;
 const dots=Array.from({length:8},(_,i)=>i>=s.cap?'<i class="x"></i>':`<i class="${s.conf[i]?(s.conf[i].uid===ME?"me":"on"):""}"></i>`).join("");
 return `<article class="card${past?" past":""}" ${preview?"":`data-act="open" data-id="${esc(x.id)}" tabindex="0"`}>
 <div class="strip">${scene(hash(x.area+x.id),palOf(x),600,150)}<span class="kind">${esc(t(x.kind==="tour"?"kind_tour":"kind_ski"))}</span>${x.demo?`<span class="demo">${esc(t("demo"))}</span>`:""}${s.full?'<span class="stamp">SOLD OUT</span>':""}</div>
 <div class="cbody"><div class="date"><b>${esc(f.d)}</b><span>${esc(f.m)}</span></div><h3>${esc(x.title)}</h3>
 <div class="meta">${esc(areaName(x.area))}${x.route?" · "+esc(x.route):""}</div>
 <div class="row" style="gap:12px"><span class="lvl"><i style="background:${LVCOL[x.level]||LVCOL.blue}"></i>${esc(lvlLabel(x.kind,x.level))}</span><span class="meta">${esc(x.time||"")}${x.hm?" · ↑ "+esc(x.hm)+" m":""}</span></div>
 <div class="meta" style="grid-column:2">${esc(t("org"))}: <b style="color:var(--ink)">${esc(orgName(x))}</b></div>
 <div class="seatsrow"><div class="seats">${dots}</div><span class="free">${s.full?esc(t("booked")):esc(t("free_n",s.cap-s.conf.length,s.cap))}</span>${!preview&&isAdmin(x)&&s.pend.length?`<span class="pill" style="margin:0;padding:0 9px">${esc(t("req_n",s.pend.length))}</span>`:s.mine&&s.mine.status==="pending"?`<span class="meta">${esc(t("st_badge_p"))}</span>`:""}</div></div></article>`}
function render(){
 const all=Object.values(S.tours).sort((a,b)=>((a.date<today)-(b.date<today))||String(a.date).localeCompare(b.date));
 const list=all.filter(x=>{const s=seats(x);return filter==="all"||(filter==="free"?!s.full&&x.date>=today:filter==="mine"?(s.mine||x.host===ME):x.kind===filter)});
 $("#grid").innerHTML=list.length?list.map(x=>cardHTML(x)).join(""):`<div class="empty" style="grid-column:1/-1"><h3 style="color:var(--ink);margin-bottom:6px">${esc(t(all.length?"empty_t2":"empty_t"))}</h3><p style="margin:0 0 14px">${esc(t("empty_p"))}</p><button class="btn b-rose" data-act="goplan">${esc(t("empty_btn"))}</button></div>`;
 $("#mode").innerHTML=esc(t(modeKey))+(mode==="local"&&persist?` <button class="btn b-soft" data-act="reset" style="min-height:36px;margin-left:8px">${esc(t("reset"))}</button>`:"");
 const inv=Object.values(S.invites).filter(i=>i.to===ME&&S.tours[i.tour]);
 const reqs=[];all.forEach(x=>{if(x.host===ME)seats(x).pend.forEach(r=>reqs.push([r,x]))});
 const ic=$("#invc");if(ic){ic.hidden=!(inv.length+reqs.length);ic.textContent=inv.length+reqs.length}
 const reqH=reqs.length?`<h3>${esc(t("inv_req_t"))}</h3>`+reqs.map(([r,x])=>{const full=seats(x).full;return `<div class="invc"><div class="t"><b>${esc(dn(r))}</b> → ${esc(x.title)}<div class="meta">${esc(longDate(x.date))} · ${reqLine(r,x)}</div>${msgOf(r)?`<div style="margin-top:4px">„${esc(msgOf(r))}“</div>`:""}</div>
  <div class="row"><button class="btn b-soft" data-act="open" data-id="${esc(x.id)}">${esc(t("inv_view"))}</button><button class="btn b-rose" data-act="accept" data-id="${esc(r.id)}" ${full||readOnly?"disabled":""}>${esc(t("accept"))}</button><button class="btn b-ghost" data-act="decline" data-id="${esc(r.id)}" ${readOnly?"disabled":""}>${esc(t("decline"))}</button></div></div>`}).join("")+(inv.length?`<h3 style="margin-top:10px">${esc(t("inv_inv_t"))}</h3>`:""):"";
 $("#invlist").innerHTML=(!inv.length&&!reqs.length)?`<div class="empty">${esc(t("inv_empty"))}</div>`:reqH+(inv.length?inv.map(i=>{const x=S.tours[i.tour],s=seats(x);return `<div class="invc"><div class="t">${esc(t("inv_from",nm(i.from)))} <b>${esc(x.title)}</b><div class="meta">${esc(longDate(x.date))} · ${esc(areaName(x.area))} · ${s.full?esc(t("booked")):esc(t("free_n",s.cap-s.conf.length,s.cap))}</div></div>
  <div class="row"><button class="btn b-soft" data-act="open" data-id="${esc(x.id)}">${esc(t("inv_view"))}</button><button class="btn b-rose" data-act="acc" data-id="${esc(i.id)}" ${readOnly||s.mine?"disabled":""}>${esc(t(s.mine?"inv_already":s.full?"req_btn_full":"inv_acc"))}</button><button class="btn b-ghost" data-act="dec" data-id="${esc(i.id)}" ${readOnly?"disabled":""}>${esc(t("inv_dec"))}</button></div></div>`}).join(""):"");
 if(openId)renderModal();renderPreview();
 const ids=[];all.forEach(x=>{ids.push(x.host);members(x).forEach(m=>ids.push(m.uid))});Object.values(S.invites).forEach(i=>ids.push(i.from,i.to));names(ids)}

/* ---------- Einladungslink & Kalender ---------- */
const b64e=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const b64d=s=>decodeURIComponent(escape(atob(s.replace(/-/g,"+").replace(/_/g,"/"))));
const SAFE=["kind","title","area","route","date","time","meet","level","cap","hm","note","host","hostName"];
function inviteLink(x){if(FB)return location.origin+location.pathname+"#t-"+x.id;if(mode==="db")return ARTIFACT_URL+"#t-"+x.id;
 const o={id:x.id};SAFE.forEach(k=>{if(x[k]!==undefined&&x[k]!=="")o[k]=x[k]});o.hostName=x.host===ME?(lsGet("otto-me-name")||""):(NAMES[x.host]||"");
 return location.origin+location.pathname+"#j-"+b64e(JSON.stringify(o))}
function shareText(x){return t("share_text",x.title,longDate(x.date)+(x.time?", "+x.time:""),areaName(x.area),x.meet?(t("m_meet")+": "+x.meet):"",inviteLink(x)).replace(/\n\n/g,"\n")}
const RQF=["tour","uid","name","phone","email","skill","gear","msg","at"];
function reqLink(m){const o={};RQF.forEach(k=>{if(m[k]!==undefined&&m[k]!=="")o[k]=m[k]});return location.origin+location.pathname+"#r-"+b64e(JSON.stringify(o))}
function importRequest(h){try{const o=JSON.parse(b64d(h.slice(3)));const x=o&&S.tours[o.tour];if(!x||x.host!==ME){toast(t("t_req_foreign"));return null}
 if(typeof o.uid!=="string"||!/^[A-Za-z0-9_-]{1,40}$/.test(o.uid))return null;const id=x.id+"__"+o.uid;
 if(!S.signups[id]){const r={id,tour:x.id,uid:o.uid,status:"pending",at:+o.at||Date.now()};["name","phone","email","skill","msg"].forEach(k=>{if(o[k])r[k]=String(o[k]).slice(0,300)});r.gear=!!o.gear;S.signups[id]=r;save()}
 toast(t("t_req_in",S.signups[id].name||"?"));return x.id}catch(e){return null}}
function importFromHash(){const h=location.hash;if(!h.startsWith("#j-"))return null;
 try{const o=JSON.parse(b64d(h.slice(3)));if(!o||typeof o.id!=="string"||!/^[A-Za-z0-9_-]{1,40}$/.test(o.id))return null;
  if(!S.tours[o.id]){const c={id:o.id,imported:true,at:Date.now()};SAFE.forEach(k=>{if(o[k]!==undefined)c[k]=typeof o[k]==="number"?o[k]:String(o[k]).slice(0,500)});
   if(!["ski","tour"].includes(c.kind))c.kind="ski";c.cap=Math.min(8,Math.max(2,+c.cap||8));if(o.hostName&&c.host&&!NAMES[c.host])NAMES[c.host]=String(o.hostName).slice(0,40);
   S.tours[o.id]=c;if(c.host&&c.host!==ME)S.signups[o.id+"__"+c.host]={id:o.id+"__"+c.host,tour:o.id,uid:c.host,name:c.hostName||o.hostName||"",status:"accepted",at:0};save()}
  return o.id}catch(e){return null}}
function romeUTC(date,time){const[y,m,d]=date.split("-").map(Number),[hh,mm]=(time||"08:00").split(":").map(Number);let g=Date.UTC(y,m-1,d,hh,mm);
 try{const p=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Rome",hour12:false,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(new Date(g)).reduce((a,x)=>(a[x.type]=x.value,a),{});
  const asRome=Date.UTC(+p.year,+p.month-1,+p.day,+p.hour%24,+p.minute);g-=asRome-g}catch(e){g-=3600e3}return new Date(g)}
const icsDate=d=>d.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
function calInfo(x){const start=romeUTC(x.date,x.time),end=new Date(start.getTime()+(x.kind==="tour"?6:8)*3600e3);
 const title="⛷ "+x.title,loc=[x.meet,areaName(x.area)].filter(Boolean).join(", "),desc=[x.route,x.note,"OTTO · "+inviteLink(x)].filter(Boolean).join("\n");return{start,end,title,loc,desc}}
function googleCal(x){const c=calInfo(x);return "https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(c.title)+"&dates="+icsDate(c.start)+"/"+icsDate(c.end)+"&details="+encodeURIComponent(c.desc)+"&location="+encodeURIComponent(c.loc)}
function icsFile(x){const c=calInfo(x),e=s=>String(s).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n");
 return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//OTTO Dolomiti Ski Crew//DE","CALSCALE:GREGORIAN","METHOD:PUBLISH","BEGIN:VEVENT","UID:"+x.id+"@otto-dolomiti","DTSTAMP:"+icsDate(new Date()),"DTSTART:"+icsDate(c.start),"DTEND:"+icsDate(c.end),"SUMMARY:"+e(c.title),"LOCATION:"+e(c.loc),"DESCRIPTION:"+e(c.desc),"BEGIN:VALARM","TRIGGER:-PT12H","ACTION:DISPLAY","DESCRIPTION:"+e(c.title),"END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n")}
async function saveIcs(x){const data=icsFile(x),filename=("otto-"+x.title).replace(/[^\w\-äöüÄÖÜß]+/g,"-").slice(0,50)+".ics";
 if(downloads){try{await downloads.save({filename,data});toast(t("cal_saved"))}catch(e){toast(t("cal_fail"))}return}
 if(window.claude){toast(t("cal_fail"));return}
 try{const url=URL.createObjectURL(new Blob([data],{type:"text/calendar"}));const a=document.createElement("a");a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000)}catch(e){toast(t("cal_fail"))}}

/* ---------- Modal ---------- */
function renderModal(){const x=S.tours[openId];if(!x){closeModal();return}
 const keep={msg:$("#msgin")?.value,focus:document.activeElement?.id,q:$("#q")?.value,g:$("#gname")?.value};
 const s=seats(x),host=x.host===ME||admin;
 $("#modal").innerHTML=`<div class="mhead">${scene(hash(x.area+x.id),palOf(x),800,220,true)}<button class="x" data-act="close" aria-label="${esc(t("close"))}">×</button><h2 id="mt">${esc(x.title)}</h2>${s.full?'<span class="stamp" style="bottom:auto;top:66px;right:16px">SOLD OUT</span>':""}</div>
 <div class="mtabs" role="tablist">${["info","chat","photos"].map(k=>`<button role="tab" data-act="mtab" data-k="${k}" aria-selected="${mtab===k}">${esc(t("tab_"+k))}${k==="chat"&&canChat(x)?` · ${msgs(x.id).length}`:""}</button>`).join("")}</div>
 <div class="mbody">${signupFor===x.id?signupHTML(x):mtab==="chat"?chatHTML(x):mtab==="photos"?photosHTML(x):infoHTML(x,s,host)}</div>`;
 if(mtab==="chat"){paintChat(true);const mi=$("#msgin");if(mi&&keep.msg)mi.value=keep.msg}
 if($("#q")&&keep.q)$("#q").value=keep.q;if($("#gname")&&keep.g)$("#gname").value=keep.g;
 if(keep.focus&&document.getElementById(keep.focus))document.getElementById(keep.focus).focus();
 bindModal(x);ensureChat(x);if(mtab==="info")loadConditions(x);
 const sf=$("#sform");if(sf){sf.oninput=sf.onchange=e=>{const k=e.target.dataset.s;if(k)SF[k]=e.target.type==="checkbox"?e.target.checked:e.target.value};sf.onsubmit=e=>{e.preventDefault();submitSignup(x)}}}
function infoHTML(x,s,host){
 const seatH=Array.from({length:s.cap},(_,i)=>{const m=s.conf[i];if(!m)return `<div class="seat"><span class="meta">${esc(t("m_free",i+1))}</span></div>`;const n=dn(m);
  return `<div class="seat on${m.uid===ME?" me":""}"><span class="av">${esc(n.slice(0,1).toUpperCase())}</span><span title="${esc(n)}">${esc(n)}${m.uid===x.host?`<small class="org">★ ${esc(t("org"))}</small>`:""}</span>${host&&m.uid!==x.host&&!readOnly?`<button class="rm" data-act="rm" data-id="${esc(m.id)}" aria-label="×">×</button>`:""}</div>`}).join("");
 const invited=Object.values(S.invites).filter(i=>i.tour===x.id),link=inviteLink(x),canShare=!window.claude&&navigator.share;
 return `<div class="facts"><div><small>${esc(t("m_when"))}</small><b>${esc(longDate(x.date))}</b>${x.time?` · ${esc(x.time)}`:""}</div><div><small>${esc(t(x.kind==="tour"?"m_area_tour":"m_area_ski"))}</small><b>${esc(areaName(x.area))}</b>${x.route?`<br>${esc(x.route)}`:""}</div>
  <div><small>${esc(t("m_meet"))}</small><b>${esc(x.meet||t("m_meet_tbd"))}</b></div><div><small>${esc(t("org"))}</small><b>${esc(orgName(x))}</b></div><div><small>${esc(t("m_level"))}</small><span class="lvl"><i style="background:${LVCOL[x.level]||LVCOL.blue}"></i>${esc(lvlLabel(x.kind,x.level))}</span>${x.hm?`<br>↑ ${esc(x.hm)} m`:""}</div></div>
  ${x.note?`<p style="margin:0;white-space:pre-line">${esc(x.note)}</p>`:""}
  ${x.kind==="tour"?`<div class="warn">${esc(t("warn_tour"))} <a href="https://lawinen.report" target="_blank" rel="noopener">lawinen.report</a></div>`:""}
  ${wxHTML(x)}
  <div><div class="row" style="justify-content:space-between;margin-bottom:8px"><h3>${esc(t("m_gondola"))} · ${s.conf.length}/${s.cap}</h3><span class="meta">${x.demo?esc(t("demo")):""}</span></div><div class="big8">${seatH}</div>
  </div>${statusHTML(x,s)}${isAdmin(x)?adminHTML(x,s):""}
  <div class="row">
   ${host&&!readOnly?`<button class="btn b-ghost" data-act="del" style="margin-left:auto">${esc(t("del_group"))}</button>`:""}</div>
  <div class="row" id="delask" hidden><span>${esc(t("del_q"))}</span><button class="btn b-rose" data-act="delyes">${esc(t("del_yes"))}</button><button class="btn b-soft" data-act="delno">${esc(t("cancel"))}</button></div>
  <div class="box"><h3>${esc(t("cal_t"))}</h3><div class="row"><button class="btn b-soft" data-act="ics">📅 ${esc(t("cal_ics"))}</button><a class="btn b-soft" href="${esc(googleCal(x))}" target="_blank" rel="noopener">${esc(t("cal_google"))}</a></div></div>
  <div class="box"><h3>${esc(t("invite_t"))}</h3>
   <label>${esc(t("invite_link"))}<div class="linkbox"><input id="linkin" readonly value="${esc(link)}"><button class="btn b-ink" data-act="copylink">${esc(t("copy_link"))}</button></div></label>
   <div class="row"><a class="btn b-wa" href="https://wa.me/?text=${esc(encodeURIComponent(shareText(x)))}" target="_blank" rel="noopener">${esc(t("whatsapp"))}</a>${canShare?`<button class="btn b-soft" data-act="share">${esc(t("share"))}</button>`:""}</div>
   <p class="meta" style="margin:0">${esc(t(FB?"link_note_fb":mode==="db"?"link_note_db":"link_note_local"))}</p>
   ${(mode==="db"&&!FB)||(mode==="local"&&!persist)?`<div class="row"><input id="q" placeholder="${esc(t("search_ph"))}" style="flex:1 1 200px" autocomplete="off"><span class="meta">${invited.length?esc(t("invited"))+" "+invited.map(i=>esc(nm(i.to))).join(", "):""}</span></div><div class="hits" id="hits"></div>`:""}
   ${host&&!readOnly?`<form id="gform" class="row" style="gap:8px"><input id="gname" maxlength="40" placeholder="${esc(t("guest_ph"))}" style="flex:1 1 200px"><button class="btn b-soft" ${s.full?"disabled":""}>${esc(t("guest_btn"))}</button></form>`:""}</div>`}
function statusHTML(x,s){const m=s.mine;
 if(x.host===ME)return `<div class="row"><span class="pill" style="margin:0;padding:0 10px;height:28px;background:var(--ice);color:var(--bg)">Admin</span><b>${esc(t("st_admin"))}</b></div>`;
 if(!m)return `<div class="row"><button class="btn b-rose" data-act="join" ${readOnly?"disabled":""}>${esc(t(s.full?"req_btn_full":"req_btn"))}</button></div>`;
 if(m.status==="pending")return `<div class="warn row" style="justify-content:space-between"><span>⏳ ${esc(t("st_pending",hostLabel(x)))}</span><button class="btn b-soft" data-act="leave" ${readOnly?"disabled":""}>${esc(t("withdraw"))}</button></div>`+(mode==="local"?`<div class="box"><b>${esc(t("req_send_host"))}</b><div class="row"><a class="btn b-wa" href="https://wa.me/?text=${esc(encodeURIComponent(t("req_wa",x.title,reqLink(m))))}" target="_blank" rel="noopener">WhatsApp</a><button class="btn b-soft" data-act="copyreq">${esc(t("copy_link"))}</button></div></div>`:"");
 if(m.status==="declined")return `<div class="warn row" style="justify-content:space-between"><span>${esc(t("st_declined"))}</span><button class="btn b-soft" data-act="leave">${esc(t("remove"))}</button></div>`;
 return `<div class="row" style="justify-content:space-between"><b>✅ ${esc(t("st_in"))}</b><button class="btn b-ink" data-act="leave" ${readOnly?"disabled":""}>${esc(t("leave"))}</button></div>`}
const SKL={beg:"sk_beg",int:"sk_int",adv:"sk_adv"};
const msgOf=r=>(CONTACTS[r.id]||{}).msg||r.msg||"";
function reqLine(r,x){r={...r,...(CONTACTS[r.id]||{})};return [r.skill&&SKL[r.skill]?t(SKL[r.skill]):"",x.kind==="tour"?(r.gear?"LVS ✓":"LVS ✗"):"",r.phone||"",r.email||""].filter(Boolean).map(esc).join(" · ")}
function adminHTML(x,s){const acc=s.conf.filter(m=>!m.guest&&m.uid!==x.host);
 return `<div class="box" style="border-color:var(--ice)"><h3>${esc(t("adm_t"))} · ${s.pend.length}</h3>
 ${s.pend.length?s.pend.map(r=>`<div class="invc" style="padding:12px"><div class="t"><b>${esc(dn(r))}</b><div class="meta">${reqLine(r,x)}</div>${msgOf(r)?`<div style="margin-top:4px;white-space:pre-line">„${esc(msgOf(r))}“</div>`:""}</div>
  <div class="row"><button class="btn b-rose" data-act="accept" data-id="${esc(r.id)}" ${s.full||readOnly?"disabled":""} title="${s.full?esc(t("adm_full")):""}">${esc(t("accept"))}</button><button class="btn b-ghost" data-act="decline" data-id="${esc(r.id)}" ${readOnly?"disabled":""}>${esc(t("decline"))}</button></div></div>`).join("")+(s.full?`<p class="meta" style="margin:0">${esc(t("adm_full"))}</p>`:""):`<p class="meta" style="margin:0">${esc(t("adm_none"))}</p>`}
 ${acc.length?`<details><summary style="cursor:pointer;font-weight:700;min-height:32px">${esc(t("adm_list"))} · ${acc.length}</summary><div style="display:grid;gap:6px;margin-top:8px">${acc.map(m=>`<div><b>${esc(dn(m))}</b> <span class="meta">${reqLine(m,x)}</span></div>`).join("")}</div></details>`:""}</div>`}
let signupFor=null,invitedFlag=false;const SF={name:lsGet("otto-me-name")||"",phone:lsGet("otto-me-phone")||"",email:lsGet("otto-me-email")||"",skill:"int",gear:false,msg:""};
function signupHTML(x){const s=seats(x);
 return `<div class="box" style="border:2px solid var(--rose)"><h3>${esc(t(invitedFlag?"req_invited":"req_title"))}</h3><p class="meta" style="margin:0">${esc(t("req_p",hostLabel(x)))}</p>
 ${s.full?`<p class="warn" style="margin:0">${esc(t("booked"))} · ${esc(t("req_btn_full"))}</p>`:""}
 <form id="sform" novalidate style="gap:12px">
  <label>${esc(t("l_name"))}<input id="sf-name" data-s="name" maxlength="40" autocomplete="name" value="${esc(SF.name)}"></label>
  <div class="two"><label>${esc(t("l_phone"))}<input data-s="phone" type="tel" maxlength="30" autocomplete="tel" value="${esc(SF.phone)}"></label><label>${esc(t("l_email"))}<input data-s="email" type="email" maxlength="60" autocomplete="email" value="${esc(SF.email)}"></label></div>
  <label>${esc(t("l_skill"))}<select data-s="skill">${Object.keys(SKL).map(k=>`<option value="${k}" ${SF.skill===k?"selected":""}>${esc(t(SKL[k]))}</option>`).join("")}</select></label>
  ${x.kind==="tour"?`<label style="display:flex;gap:10px;align-items:center;font-weight:600"><input type="checkbox" data-s="gear" style="width:22px;min-height:22px" ${SF.gear?"checked":""}>${esc(t("l_gear"))}</label>`:""}
  <label>${esc(t("l_msg"))}<textarea data-s="msg" maxlength="300">${esc(SF.msg)}</textarea></label>
  <p class="meta" style="margin:0">${esc(t("req_vis"))}</p>
  <div class="row"><button class="btn b-rose" type="submit">${esc(t("req_send"))}</button><button class="btn b-soft" type="button" data-act="sback">${esc(t("back"))}</button><span class="meta" id="serr"></span></div>
 </form></div>`}
async function submitSignup(x){const name=SF.name.trim().slice(0,40);
 if(!name){$("#serr").textContent=t("err_name");$("#sf-name").focus();return}
 if(x.kind==="tour"&&!SF.gear){$("#serr").textContent=t("err_gear");return}
 if(readOnly){toast(t("t_ro"));return}
 lsSet("otto-me-name",name);lsSet("otto-me-phone",SF.phone);lsSet("otto-me-email",SF.email);
 const priv={phone:SF.phone.trim().slice(0,30),email:SF.email.trim().slice(0,60),msg:SF.msg.trim().slice(0,300)},sid=x.id+"__"+ME;
 const pub={tour:x.id,uid:ME,guest:null,name,skill:SF.skill,gear:!!SF.gear,status:x.host===ME?"accepted":"pending",by:ME,at:Date.now()};
 const ok=await put("signups",sid,FB?pub:{...pub,...priv});
 if(ok!==false&&FB&&(priv.phone||priv.email||priv.msg)){try{await db.collection("contacts").doc(sid).set({...priv,tour:x.id,uid:ME,host:x.host})}catch(e){}}
 if(ok===false)return;const inv=S.invites[x.id+"__"+ME];if(inv)await del("invites",inv.id);
 SF.msg="";signupFor=null;invitedFlag=false;mtab="info";renderModal();toast(t("t_requested"))}
async function decide(id,status){const sg=S.signups[id],x=sg&&S.tours[sg.tour];if(!sg||!x||!isAdmin(x))return;
 if(status==="accepted"&&seats(x).full){toast(t("adm_full"));return}
 const{id:_,...b}=sg;await put("signups",id,{...b,status,decidedAt:Date.now()});toast(t(status==="accepted"?"t_accepted":"t_declined_req",dn(sg)))}
function chatHTML(x){if(!canChat(x)){const s=seats(x);return `<div class="locked"><p style="margin:0 0 14px">${esc(t(!s.mine?"chat_locked":s.mine.status==="declined"?"st_declined":"chat_wait"))}</p>${s.mine?"":`<button class="btn b-rose" data-act="join" ${readOnly?"disabled":""}>${esc(t(s.full?"req_btn_full":"req_btn"))}</button>`}</div>`}
 return `<div class="chat"><div class="msgs" id="msgs" aria-live="polite"></div><div class="compose"><button class="iconbtn" data-act="pick" aria-label="${esc(t("photo"))}" title="${esc(t("photo"))}">📷</button><textarea id="msgin" rows="1" maxlength="1000" placeholder="${esc(t("chat_ph"))}"></textarea><button class="btn b-rose" data-act="send">${esc(t("send"))}</button></div></div>`}
function photosHTML(x){if(!canChat(x))return chatHTML(x);const ph=msgs(x.id).filter(m=>imgSrc(m));
 return `<div class="row" style="justify-content:space-between"><h3>${esc(t("tab_photos"))} · ${ph.length}</h3><button class="btn b-rose" data-act="pick">📷 ${esc(t("photo_up"))}</button></div>
 ${ph.length?`<div class="photos">${ph.slice().reverse().map(m=>`<button data-act="zoom" data-src="${esc(imgSrc(m))}"><img loading="lazy" src="${esc(imgSrc(m))}" alt=""></button>`).join("")}</div>`:`<div class="locked">${esc(t("photos_empty"))}</div>`}`}
function bindModal(x){
 const gf=$("#gform");if(gf)gf.onsubmit=async e=>{e.preventDefault();const n=$("#gname").value.trim();if(!n)return;$("#gname").value="";await put("signups",x.id+"__g"+uid(),{tour:x.id,uid:null,guest:n,status:"accepted",by:ME,at:Date.now()});toast(t("t_guest",n))};
 const q=$("#q");if(q){let tm;q.onfocus=()=>search(x,q.value.trim());q.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>search(x,q.value.trim()),250)}}
 const mi=$("#msgin");if(mi)mi.onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();sendMsg(x)}};
}
function openModal(id){if(!S.tours[id]){toast(t("t_notfound"));return}openId=id;mtab="info";$("#ov").classList.add("open");document.body.style.overflow="hidden";renderModal();
 if(/^[A-Za-z0-9-]+$/.test(id))try{history.replaceState(null,"","#t-"+id)}catch(e){}}
function closeModal(){openId=null;signupFor=null;invitedFlag=false;$("#ov").classList.remove("open");document.body.style.overflow="";stopChat();try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}}
async function search(x,qs){const box=$("#hits");if(!box)return;let hits=[];
 if(mode==="db"&&user){try{const r=await user.search(qs);hits=(Array.isArray(r)?r:(r?.results||r?.hits||[])).map(h=>({id:h.id,name:h.name||""}))}catch(e){}}
 else hits=Object.entries(NAMES).filter(([i,n])=>i!==ME&&i!=="__self"&&n.toLowerCase().includes(qs.toLowerCase())).map(([id,name])=>({id,name}));
 hits.forEach(h=>{if(h.name)NAMES[h.id]=h.name});hits=hits.filter(h=>h.id&&h.id!==ME).slice(0,6);
 box.innerHTML=hits.length?hits.map(h=>{const inG=members(x).some(m=>m.uid===h.id),inv=S.invites[x.id+"__"+h.id];
  return `<div class="hit"><span class="av">${esc((h.name||"?").slice(0,1).toUpperCase())}</span><span>${esc(h.name||nm(h.id))}</span><button class="btn b-soft" data-act="invite" data-id="${esc(h.id)}" ${inG||inv||readOnly?"disabled":""}>${esc(t(inG?"in_group":inv?"inv_sent":"invite_btn"))}</button></div>`}).join(""):`<p class="meta" style="margin:0">${esc(t(mode==="db"?"nobody_db":"nobody"))}</p>`}

/* ---------- Chat ---------- */
const CPATH=id=>"chats/"+id+"/msgs";
function msgs(id){const m=mode==="db"?(CHAT[id]||{}):(S.chats[id]||{});return Object.values(m).sort((a,b)=>(a.at||0)-(b.at||0))}
function imgSrc(m){if(typeof m.img==="string"&&/^[A-Za-z0-9_-]{8,64}$/.test(m.img))return "/_blob/"+m.img;if(typeof m.data==="string"&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(m.data))return m.data;return ""}
function ensureChat(x){if(mode!=="db"||!canChat(x)||chatSubId===x.id)return;stopChat();chatSubId=x.id;
 chatSub=db.collection(CPATH(x.id)).orderBy("at").limit(300).onSnapshot(snap=>{const m={};snap.docs.forEach(d=>{m[d.id]={...d.data(),id:d.id}});CHAT[x.id]=m;
  if(openId===x.id){if(mtab==="chat")paintChat();else if(mtab==="photos")renderModal();const tb=document.querySelector('[data-act=mtab][data-k=chat]');if(tb)tb.textContent=t("tab_chat")+" · "+Object.keys(m).length}},()=>{})}
function stopChat(){if(chatSub){try{chatSub()}catch(e){}}chatSub=null;chatSubId=null}
const nameIn=(x,u)=>{const sg=S.signups[x.id+"__"+u];if(sg&&sg.name)return sg.name;if(u===x.host&&x.hostName)return x.hostName;return nm(u)};
function paintChat(force){const box=$("#msgs"),x=S.tours[openId];if(!box||!x)return;const nearBottom=force||box.scrollHeight-box.scrollTop-box.clientHeight<80;
 const list=msgs(x.id),host=x.host===ME||admin;let day="";
 box.innerHTML=list.length?list.map(m=>{const d=new Date(m.at||0),ds=d.toISOString().slice(0,10);let sep="";if(ds!==day){day=ds;sep=`<div class="daysep">${esc(ds===today?t("today"):d.toLocaleDateString(LOCALE[lang],{weekday:"short",day:"numeric",month:"short"}))}</div>`}
  const mine=m.uid===ME,src=imgSrc(m),time=d.toLocaleTimeString(LOCALE[lang],{hour:"2-digit",minute:"2-digit"});
  return sep+`<div class="msg${mine?" mine":""}">${mine?"":`<span class="who">${esc(nameIn(x,m.uid))}</span>`}<div class="bub">${src?`<img src="${esc(src)}" alt="" data-act="zoom" data-src="${esc(src)}">`:""}${m.text?esc(m.text):""}</div><span class="who">${esc(time)}${(mine||host)&&!readOnly?` <button class="del" data-act="delmsg" data-id="${esc(m.id)}">${esc(t("del_msg"))}</button>`:""}</span></div>`}).join(""):`<p class="meta" style="text-align:center;margin:auto">${esc(t("chat_empty"))}</p>`;
 if(nearBottom)box.scrollTop=box.scrollHeight;names(list.map(m=>m.uid))}
async function addMsg(x,body){const m={uid:ME,at:Date.now(),...body};
 if(mode==="db"){try{await db.collection(CPATH(x.id)).add(m);return true}catch(e){console.warn(e);if(String(e?.code||"").includes("permission"))toast(t("photo_perm"));else fail(e);return false}}
 (S.chats[x.id]=S.chats[x.id]||{});const id="m"+uid();S.chats[x.id][id]={id,...m};
 if(!save()){delete S.chats[x.id][id];toast(t("photo_full"));return false}paintChat(true);if(mtab==="photos")renderModal();return true}
async function sendMsg(x){const mi=$("#msgin");const text=(mi?.value||"").trim().slice(0,1000);if(!text||readOnly)return;mi.value="";const ok=await addMsg(x,{text});if(!ok)mi.value=text;mi.focus()}
async function shrink(file,max){
 if(window.createImageBitmap){try{const bm=await createImageBitmap(file,{imageOrientation:"from-image"});const k=Math.min(1,max/Math.max(bm.width,bm.height)),c=document.createElement("canvas");c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext("2d").drawImage(bm,0,0,c.width,c.height);bm.close&&bm.close();return c}catch(e){}}
 return shrinkImg(file,max)}
function shrinkImg(file,max){return new Promise((res,rej)=>{const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{const k=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c)};img.onerror=()=>{URL.revokeObjectURL(url);rej()};img.src=url})}
async function sendPhoto(x,file){if(readOnly){toast(t("t_ro"));return}if(file.type&&!/^image\//.test(file.type)){toast(t("photo_fail"));return}toast(t("uploading"));
 let c;try{c=await shrink(file,mode==="db"&&assets?1800:1000)}catch(e){toast(t("photo_fmt"));return}
 try{let ok;
  let up=null;if(mode==="db"&&assets){try{const blob=await new Promise(r=>c.toBlob(r,"image/jpeg",.85));up=await assets.upload(blob,{type:"image/jpeg"})}catch(e){console.warn("assets upload failed, using inline photo",e);up=null}}
  if(up&&up.id){ok=await addMsg(x,{img:up.id,text:""})}
  else{if(c.width>1000||c.height>1000){const k=1000/Math.max(c.width,c.height),c3=document.createElement("canvas");c3.width=Math.round(c.width*k);c3.height=Math.round(c.height*k);c3.getContext("2d").drawImage(c,0,0,c3.width,c3.height);c=c3}
   let q=.75,data=c.toDataURL("image/jpeg",q);while(data.length>180000&&q>.35){q-=.1;data=c.toDataURL("image/jpeg",q)}
   if(data.length>240000){const c2=document.createElement("canvas"),k=700/Math.max(c.width,c.height);c2.width=Math.round(c.width*k);c2.height=Math.round(c.height*k);c2.getContext("2d").drawImage(c,0,0,c2.width,c2.height);data=c2.toDataURL("image/jpeg",.6)}
   ok=await addMsg(x,{data,text:""})}
  if(ok)toast(t("photo_ok"))}catch(e){console.warn(e);toast(e?.code==="quota_or_state"||e?.code==="quota_exceeded"?t("photo_full"):String(e?.code||"").includes("permission")?t("photo_perm"):t("photo_fail")+(e?.code?" ("+e.code+")":e?.message?" ("+String(e.message).slice(0,60)+")":""))}}

/* ---------- Schreiben ---------- */
async function put(col,id,obj){if(mode!=="db"){S[col][id]={id,...obj};save();render();return true}
 try{await db.collection(col).doc(id).set(obj);return true}catch(e){fail(e);return false}}
async function del(col,id){if(mode!=="db"){delete S[col][id];save();render();return}
 try{await db.collection(col).doc(id).delete()}catch(e){fail(e)}}
async function delMsg(x,id){if(mode==="db"){try{await db.collection(CPATH(x.id)).doc(id).delete()}catch(e){fail(e)}}else{delete (S.chats[x.id]||{})[id];save();paintChat();if(mtab==="photos")renderModal()}}
function fail(e){if(FB){toast(t("t_fail"));console.warn(e);return}if(e?.code==="invalid_argument"){readOnly=true;toast(t("t_ro"));render()}else if(e?.code==="quota_exceeded")toast(t("t_quota"));else toast(t("t_fail"))}
function join(id){const x=S.tours[id];if(!x||seats(x).mine)return;if(!SF.name&&mode==="db"&&NAMES["__self"])SF.name=NAMES["__self"];if(openId!==id)openModal(id);signupFor=id;renderModal();setTimeout(()=>$("#sf-name")?.focus(),50)}
let tt;function toast(m){const e=$("#toast");e.textContent=m;e.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("show"),2800)}
async function copy(text,okMsg){try{await navigator.clipboard.writeText(text);toast(okMsg)}catch(e){const i=$("#linkin");if(i){i.focus();i.select()}toast(t("t_copyfail"))}}

/* ---------- Navigation & Ereignisse ---------- */
function show(v){if(v==="slides"){$("#v-slides").scrollIntoView({behavior:"smooth"});return}view=v;["list","plan","inv"].forEach(k=>$("#v-"+k).hidden=k!==v);
 $$(".nav button").forEach(b=>b.setAttribute("aria-current",b.dataset.v===v));$("#v-"+v).scrollIntoView({behavior:"smooth",block:"start"})}
document.addEventListener("click",e=>{const el=e.target.closest("[data-act]");if(!el)return;const a=el.dataset.act,x=S.tours[openId];
 switch(a){
 case"nav":show(el.dataset.v);break;
 case"goplan":if(el.dataset.k){F.kind=el.dataset.k;renderPlan()}show("plan");break;
 case"filter":filter=el.dataset.f;$$("[data-act=filter]").forEach(b=>b.setAttribute("aria-pressed",b===el));render();break;
 case"open":openModal(el.dataset.id);break;
 case"acc":{const i=S.invites[el.dataset.id];if(i)join(i.tour);break}
 case"dec":del("invites",el.dataset.id).then(()=>toast(t("t_declined")));break;
 case"slide":prefill(SLIDES[+el.dataset.i]);break;
 case"design":design=el.dataset.d;lsSet("otto-design",design);renderShell();break;
 case"kind":F.kind=el.dataset.k;if(F.kind==="ski")F.hm="";renderPlan();break;
 case"cap":F.cap=+el.dataset.n;$$("[data-act=cap]").forEach(b=>b.setAttribute("aria-pressed",b===el));renderPreview();break;
 case"prev":case"next":{const sc=$("#scroller"),w=sc.querySelector(".slide").getBoundingClientRect().width+18;sc.scrollTo({left:sc.scrollLeft+(a==="next"?w:-w),behavior:"smooth"});break}
 case"reset":try{localStorage.removeItem(LS_KEY)}catch(_){}S.tours={};S.signups={};S.invites={};S.chats={};demo();save();render();toast(t("t_reset"));break;
 case"close":closeModal();break;
 case"mtab":mtab=el.dataset.k;signupFor=null;renderModal();break;
 case"sback":signupFor=null;invitedFlag=false;renderModal();break;
 case"accept":decide(el.dataset.id,"accepted");break;
 case"decline":decide(el.dataset.id,"declined");break;
 case"join":if(x)join(x.id);break;
 case"leave":if(x){const m=seats(x).mine;if(m)del("signups",m.id).then(()=>toast(t("t_left")))}break;
 case"del":$("#delask").hidden=false;break;
 case"delno":$("#delask").hidden=true;break;
 case"delyes":if(x){(async()=>{const id=x.id,ms=members(x),iv=Object.values(S.invites).filter(i=>i.tour===id);closeModal();for(const s of ms)await del("signups",s.id);for(const i of iv)await del("invites",i.id);
   if(FB){try{const cs=await db.collection("contacts").where("tour","==",id).where("host","==",ME).get();for(const d of cs.docs)await db.collection("contacts").doc(d.id).delete()}catch(_){}}
   if(mode==="db"){try{const snap=await db.collection(CPATH(id)).get();for(const d of snap.docs)await db.collection(CPATH(id)).doc(d.id).delete()}catch(_){}}else delete S.chats[id];
   await del("tours",id);toast(t("t_deleted"))})()}break;
 case"rm":del("signups",el.dataset.id);break;
 case"invite":if(x){el.disabled=true;put("invites",x.id+"__"+el.dataset.id,{tour:x.id,to:el.dataset.id,from:ME,at:Date.now()}).then(()=>{toast(t("t_invited"));search(x,$("#q")?.value.trim()||"")})}break;
 case"copyreq":if(x){const m=seats(x).mine;if(m)copy(reqLink(m),t("t_copied"))}break;
 case"copylink":if(x)copy(inviteLink(x),t("t_copied"));break;
 case"share":if(x&&navigator.share)navigator.share({title:x.title,text:shareText(x)}).catch(()=>{});break;
 case"ics":if(x)saveIcs(x);break;
 case"send":if(x)sendMsg(x);break;
 case"pick":if(x){pickFor=x.id;PF.value="";PF.click()}break;
 case"delmsg":if(x)delMsg(x,el.dataset.id);break;
 case"zoom":$("#lbimg").src=el.dataset.src;$("#lb").classList.add("open");break}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if($("#lb").classList.contains("open"))$("#lb").classList.remove("open");else if(openId)closeModal()}
 if(e.key==="Enter"&&e.target.matches?.(".card[data-act=open]"))openModal(e.target.dataset.id);
 if(e.target.id==="scroller"){if(e.key==="ArrowRight")$('[data-act=next]').click();if(e.key==="ArrowLeft")$('[data-act=prev]').click()}});
$("#ov").addEventListener("click",e=>{if(e.target.id==="ov")closeModal()});
$("#lb").addEventListener("click",e=>{if(e.target.tagName!=="IMG")$("#lb").classList.remove("open")});
function invitePrompt(id){const x=S.tours[id];if(!x)return;openModal(id);if(x.host!==ME&&!seats(x).mine){invitedFlag=true;join(id)}}
function routeHash(){if(pendingHash.startsWith("#r-")){const id=importRequest(pendingHash);pendingHash="";if(id){render();openModal(id)}return}
 if(pendingHash.startsWith("#j-")){const id=importFromHash();pendingHash="";if(id){render();invitePrompt(id)}return}
 const m=pendingHash.match(/^#t-([A-Za-z0-9-]+)/);if(m&&S.tours[m[1]]){pendingHash="";invitePrompt(m[1])}}

addEventListener("hashchange",()=>{const h=location.hash;if(/^#(j|r|t)-/.test(h)&&!(openId&&h==="#t-"+openId)){pendingHash=h;routeHash()}});
let pickFor=null;const PF=document.createElement("input");PF.type="file";PF.accept="image/*";PF.id="pfile";
PF.setAttribute("aria-hidden","true");PF.tabIndex=-1;PF.style.cssText="position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0";document.body.appendChild(PF);
PF.addEventListener("change",()=>{const f=PF.files&&PF.files[0],x=S.tours[pickFor];if(f&&x)sendPhoto(x,f);PF.value=""});
/* ---------- Start ---------- */
renderShell();
function startLocal(){let did=lsGet("otto-device-id");if(!did){did="u"+uid();lsSet("otto-device-id",did)}ME=did;NAMES[ME]="Du";let saved=null;try{let raw=lsGet(LS_KEY);if(raw&&raw.includes('"me"'))raw=raw.split('"me"').join(JSON.stringify(did)).split('__me"').join("__"+did+'"');saved=JSON.parse(raw||"null")}catch(e){}
 if(saved&&saved.tours){S.tours=saved.tours||{};S.signups=saved.signups||{};S.invites=saved.invites||{};S.chats=saved.chats||{}}else demo();
 persist=true;mode="local";modeKey="mode_local";render();routeHash()}
function loadScript(src){return new Promise((ok,no)=>{const el=document.createElement("script");el.src=src;el.onload=ok;el.onerror=no;document.head.appendChild(el)})}
async function startFirebase(cfg){const V="10.14.1",B="https://www.gstatic.com/firebasejs/"+V+"/";
 try{await loadScript(B+"firebase-app-compat.js");await Promise.all([loadScript(B+"firebase-auth-compat.js"),loadScript(B+"firebase-firestore-compat.js")]);
  firebase.initializeApp(cfg);const auth=firebase.auth();
  const u=await new Promise((ok,no)=>{const off=auth.onAuthStateChanged(async us=>{if(us){off();ok(us)}else{try{await auth.signInAnonymously()}catch(e){off();no(e)}}})});
  ME=u.uid;NAMES[ME]="Du";db=firebase.firestore();FB=true;mode="db";persist=false;modeKey="mode_fb";render();
  const timer=setTimeout(()=>{modeKey="mode_slow";render()},10000);const got={};
  for(const col of ["tours","signups"])db.collection(col).onSnapshot(snap=>{const m={};snap.docs.forEach(d=>{m[d.id]={...d.data(),id:d.id}});S[col]=m;
    if(!snap.metadata.fromCache){got[col]=1;if(got.tours&&got.signups){clearTimeout(timer);modeKey="mode_fb"}}render();if(col==="tours")routeHash()},e=>{clearTimeout(timer);console.warn(e);modeKey="mode_err";render()});
  db.collection("contacts").where("host","==",ME).onSnapshot(snap=>{for(const k in CONTACTS)delete CONTACTS[k];snap.docs.forEach(d=>{CONTACTS[d.id]=d.data()});render()},e=>console.warn(e));
 }catch(e){console.warn(e);toast(t("fb_err"));startLocal()}}
const FBCFG=window.OTTO_FIREBASE;
if(!window.claude&&FBCFG&&FBCFG.apiKey&&FBCFG.projectId){startFirebase(FBCFG);
 if("serviceWorker" in navigator&&location.protocol==="https:")addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}))}
else if(!window.claude){startLocal();
 if("serviceWorker" in navigator&&location.protocol==="https:")addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}))}
else (async()=>{try{[db,user]=await Promise.all([claude.use("db"),claude.use("user")])}catch(e){db=null}
 if(!db){startLocal();persist=false;modeKey="mode_local";render();return}
 try{[assets,downloads]=await Promise.all([claude.use("assets"),claude.use("downloads")])}catch(e){}
 mode="db";try{ME=(await user?.id())||"anon";admin=!!(await user?.canEdit())||!!(await user?.isOwner());if((await user?.can?.("data.write"))===false)readOnly=true}catch(e){}
 try{const ps=await user.profiles([ME]);const n=ps?.[ME]?.name;if(n){NAMES.__self=n;if(!SF.name)SF.name=n;if(!F.hostName){F.hostName=n;renderPlan()}}}catch(e){}
 modeKey="mode_live";render();
 const timer=setTimeout(()=>{modeKey="mode_slow";render()},10000);const got={};
 for(const col of ["tours","signups","invites"])db.collection(col).onSnapshot(snap=>{const m={};snap.docs.forEach(d=>{m[d.id]={...d.data(),id:d.id}});S[col]=m;
   if(!snap.metadata.fromCache){got[col]=1;if(got.tours&&got.signups&&got.invites){clearTimeout(timer);if(modeKey==="mode_slow")modeKey="mode_live"}}render();if(col==="tours")routeHash()},
  ()=>{clearTimeout(timer);modeKey="mode_err";render()})})();
}
