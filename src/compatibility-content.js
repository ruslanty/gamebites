/* v1: keep category/family ordering and answer semantics stable. */
(function(root){
  'use strict';
  const languages=['en','lv','ru'];
  const t=(en,lv,ru)=>({en,lv,ru});
  const categories={leisure:t('Free time','Brīvais laiks','Отдых'),social:t('Social life','Saskarsme','Общение'),plans:t('Plans','Plāni','Планы'),habits:t('Everyday life','Ikdiena','Привычки')};
  const family=(id,category,contexts,a,b)=>({id,category,contexts,sides:[a,b]});
  const families=[
    family('free-day','leisure',[
      t('An entire Saturday is yours.','Visa sestdiena ir tavā rīcībā.','Вся суббота в твоём распоряжении.'),
      t('Your Sunday plans just got canceled.','Tavi svētdienas plāni tikko atcelti.','Планы на воскресенье внезапно отменились.'),
      t('You have a day off with nothing on the calendar.','Tev ir brīvdiena bez neviena ieraksta kalendārā.','У тебя выходной, на который ничего не запланировано.')],
      [t('Stay in and recharge.','Palikt mājās un atpūsties.','Остаться дома и восстановить силы.'),t('Make it a cozy day at home.','Pavadīt omulīgu dienu mājās.','Устроить уютный день дома.')],
      [t('Get out and find something new to do.','Doties ārā un atrast ko jaunu, ar ko nodarboties.','Выбраться из дома и найти новое занятие.'),t('Go somewhere I haven’t been before.','Aizbraukt uz vietu, kur vēl neesmu bijis.','Отправиться туда, где ещё не бывал.')]),
    family('holiday','leisure',[
      t('You have a week away from work.','Tev ir nedēļa brīva no darba.','Впереди неделя отпуска.'),t('You are choosing a summer vacation.','Tu izvēlies, kā pavadīt vasaras atvaļinājumu.','Ты выбираешь, как провести летний отпуск.'),t('You can spend a long weekend anywhere.','Tu vari pavadīt garās brīvdienas jebkur.','Можно провести длинные выходные где угодно.')],
      [t('A slow trip with time to relax.','Mierīgs ceļojums ar laiku atpūtai.','Спокойная поездка без спешки.'),t('One comfortable base and unhurried days.','Viena ērta apmešanās vieta un nesteidzīgas dienas.','Одно уютное место и неспешные дни.')],
      [t('A trip packed with new sights.','Ceļojums ar daudzām jaunām apskates vietām.','Насыщенная поездка с новыми местами.'),t('A new adventure every day.','Katru dienu jauns piedzīvojums.','Каждый день — новое приключение.')]),
    family('evening','leisure',[
      t('It is Friday evening, and tomorrow is free.','Ir piektdienas vakars, un rīt nav nekādu pienākumu.','Пятница, вечер, а завтра никуда не надо.'),t('Dinner is over and the evening is free.','Vakariņas beigušās, un vakars ir brīvs.','Ужин позади, весь вечер свободен.'),t('You finally have a free evening.','Tev beidzot ir brīvs vakars.','Наконец-то выдался свободный вечер.')],
      [t('A film or a series on the sofa.','Filma vai seriāls uz dīvāna.','Фильм или сериал на диване.'),t('A familiar film and a blanket.','Iecienīta filma un sega.','Любимый фильм и плед.')],
      [t('A concert, a show or a night out.','Koncerts, izrāde vai vakars ārpus mājām.','Концерт, шоу или прогулка по городу.'),t('Find a live event and go.','Atrast kādu pasākumu un doties turp.','Найти интересное мероприятие и сходить туда.')]),
    family('hobby','leisure',[
      t('There is time to pick up a new hobby.','Ir laiks izmēģināt jaunu hobiju.','Появилось время для нового хобби.'),t('You can try one free workshop this weekend.','Šajās brīvdienās vari apmeklēt vienu bezmaksas darbnīcu.','На выходных можно сходить на бесплатный мастер-класс.'),t('Someone offers you a month of hobby classes.','Tev piedāvā mēnesi nodarbību pēc izvēles.','Тебе предлагают месяц занятий на выбор.')],
      [t('Something calm and creative.','Kaut ko mierīgu un radošu.','Что-нибудь спокойное и творческое.'),t('Drawing, crafts or music at my own pace.','Zīmēt, darboties ar rokām vai muzicēt savā tempā.','Рисовать, мастерить или играть музыку в своём темпе.')],
      [t('Something active that gets me moving.','Kaut ko aktīvu, kas liek kustēties.','Что-нибудь активное, где надо двигаться.'),t('Dancing, climbing or a new sport.','Dejas, kāpšana vai jauns sporta veids.','Танцы, скалолазание или новый спорт.')]),
    family('party','social',[
      t('You are invited to a party where you know almost nobody.','Tevi uzaicina uz ballīti, kur gandrīz nevienu nepazīsti.','Тебя позвали на вечеринку, где ты почти никого не знаешь.'),t('At a gathering, you recognize only the host.','Pasākumā tu pazīsti tikai saimnieku.','На встрече ты знаешь только организатора.'),t('You join a table full of new faces.','Tu apsēdies pie galda, kur visi ir nepazīstami.','Ты садишься за стол с незнакомыми людьми.')],
      [t('Find one or two people to talk to.','Atrast vienu vai divus sarunu biedrus.','Найти одного-двух собеседников.'),t('Let the conversations come to me.','Ļaut sarunām veidoties dabiski.','Подождать, пока разговор завяжется сам.')],
      [t('Introduce myself and meet everyone.','Iepazīstināt ar sevi un iepazīties ar visiem.','Представиться и познакомиться со всеми.'),t('Jump into the conversations and meet new people.','Iesaistīties sarunās un iepazīt jaunus cilvēkus.','Включиться в разговоры и познакомиться с новыми людьми.')]),
    family('catch-up','social',[
      t('You have news to share with a friend.','Tev ir jaunumi, ko pastāstīt draugam.','У тебя новость, которой хочется поделиться с другом.'),t('You have not spoken to a friend in a while.','Tu kādu laiku neesi runājis ar draugu.','Вы давно не общались с другом.'),t('You want to tell someone how your day went.','Tu vēlies kādam pastāstīt, kā pagāja diena.','Хочется кому-нибудь рассказать, как прошёл день.')],
      [t('Send a few messages.','Nosūtīt dažas ziņas.','Написать несколько сообщений.'),t('Write it out in the chat.','Uzrakstīt visu čatā.','Рассказать всё в переписке.')],
      [t('Call and talk it through.','Piezvanīt un izrunāties.','Позвонить и поговорить.'),t('Have a proper voice conversation.','Aprunāties pa telefonu.','Поговорить голосом.')]),
    family('guest-list','social',[
      t('You are organizing a birthday celebration.','Tu rīko dzimšanas dienas svinības.','Ты организуешь день рождения.'),t('You are hosting a small celebration.','Tu rīko nelielas svinības.','Ты устраиваешь небольшой праздник.'),t('It is time to invite people for a get-together.','Ir laiks aicināt cilvēkus uz kopīgu pasēdēšanu.','Пора звать людей на посиделки.')],
      [t('A small table with my closest friends.','Neliels galds ar tuvākajiem draugiem.','Небольшой стол для самых близких.'),t('Keep the guest list short and familiar.','Aicināt nelielu, labi pazīstamu cilvēku loku.','Позвать только узкий круг знакомых.')],
      [t('Invite a big crowd and mix friend groups.','Aicināt daudz cilvēku no dažādiem draugu lokiem.','Позвать большую компанию из разных кругов.'),t('The more people and new connections, the better.','Jo vairāk cilvēku un jaunu pazīšanos, jo labāk.','Чем больше людей и новых знакомств, тем лучше.')]),
    family('disagreement','social',[
      t('A small misunderstanding with a friend is bothering you.','Tevi satrauc neliels pārpratums ar draugu.','Тебя беспокоит небольшое недопонимание с другом.'),t('A conversation went a little wrong.','Saruna aizgāja mazliet greizi.','Разговор пошёл немного не так.'),t('You and a friend see a situation differently.','Jūs ar draugu situāciju redzat atšķirīgi.','Вы с другом по-разному видите ситуацию.')],
      [t('Take a little time to think before talking.','Pirms sarunas atvēlēt sev laiku pārdomām.','Сначала немного подумать, а потом поговорить.'),t('Cool off and return to the topic later.','Nomierināties un pie tēmas atgriezties vēlāk.','Остыть и вернуться к теме позже.')],
      [t('Talk about it right away.','Uzreiz par to parunāt.','Обсудить всё сразу.'),t('Clear the air before doing anything else.','Vispirms noskaidrot pārpratumu.','Сначала прояснить недопонимание.')]),
    family('weekend','plans',[
      t('You and a friend want to spend next weekend together.','Jūs ar draugu vēlaties nākamās brīvdienas pavadīt kopā.','Вы с другом хотите вместе провести следующие выходные.'),t('Your group is discussing plans for Saturday.','Jūsu kompānija apspriež sestdienas plānus.','Компания обсуждает планы на субботу.'),t('Two free days are coming up.','Tuvojas divas brīvas dienas.','Впереди два свободных дня.')],
      [t('Decide the time and place in advance.','Iepriekš vienoties par laiku un vietu.','Заранее договориться о времени и месте.'),t('Put a clear plan on the calendar.','Ierakstīt konkrētu plānu kalendārā.','Записать конкретный план в календарь.')],
      [t('See what we feel like doing on the day.','Tajā dienā izlemt, ko gribas darīt.','Решить на месте, чего захочется.'),t('Leave the day open for spontaneous plans.','Atstāt dienu brīvu spontāniem plāniem.','Оставить день для спонтанных планов.')]),
    family('city','plans',[
      t('You arrive in an unfamiliar city.','Tu ierodies nepazīstamā pilsētā.','Ты приезжаешь в незнакомый город.'),t('You have a day to explore a new city.','Tev ir viena diena jaunas pilsētas iepazīšanai.','У тебя один день на знакомство с новым городом.'),t('The train arrives, and the city is waiting.','Vilciens pienāk, un pilsēta gaida.','Поезд прибыл, впереди новый город.')],
      [t('Follow a route with the places I picked.','Sekot iepriekš izvēlētam maršrutam.','Пройти по заранее намеченному маршруту.'),t('Have a map and a list of stops.','Sagatavot karti un pieturvietu sarakstu.','Подготовить карту и список мест.')],
      [t('Wander and see where I end up.','Pastaigāties un skatīties, kur nokļūšu.','Гулять без маршрута и смотреть, куда приведёт.'),t('Choose the next street as I go.','Izvēlēties nākamo ielu pastaigas laikā.','Выбирать следующую улицу по ходу прогулки.')]),
    family('dinner','plans',[
      t('You are arranging dinner for two.','Tu plāno vakariņas diviem.','Ты организуешь ужин на двоих.'),t('It is time to choose where to eat tonight.','Jāizvēlas, kur šovakar paēst.','Пора выбрать, где поужинать сегодня.'),t('Your friend asks where to go for dinner.','Draugs jautā, kur doties vakariņās.','Друг спрашивает, куда пойти поужинать.')],
      [t('Pick a place, check the menu and book a table.','Izvēlēties vietu, apskatīt ēdienkarti un rezervēt galdiņu.','Выбрать место, посмотреть меню и забронировать столик.'),t('Know exactly where we are going.','Precīzi zināt, kurp dosimies.','Точно знать, куда мы идём.')],
      [t('Walk around and choose whatever looks good.','Pastaigāties un izvēlēties vietu, kas iepatīkas.','Прогуляться и выбрать то, что понравится.'),t('Decide when we get hungry.','Izlemt, kad gribēsies ēst.','Решить, когда проголодаемся.')]),
    family('free-hour','plans',[
      t('A meeting is moved, leaving a free hour.','Tikšanās tiek pārcelta, un rodas brīva stunda.','Встречу перенесли, освободился целый час.'),t('You finish your tasks earlier than expected.','Tu pabeidz darbus agrāk, nekā gaidīts.','Ты закончил дела раньше, чем ожидал.'),t('An appointment is canceled at the last minute.','Tikšanās tiek atcelta pēdējā brīdī.','Встречу отменили в последний момент.')],
      [t('Use the gap to get another task done.','Izmantot brīvo laiku citam darbam.','Использовать время для ещё одного дела.'),t('Rearrange the rest of the day.','Pārplānot atlikušo dienu.','Перестроить планы на оставшийся день.')],
      [t('Enjoy the unexpected break.','Izbaudīt negaidīto pauzi.','Насладиться неожиданным перерывом.'),t('Leave the hour completely unplanned.','Atstāt šo stundu bez plāniem.','Оставить этот час совершенно свободным.')]),
    family('morning','habits',[
      t('Tomorrow you can wake up whenever you want.','Rīt tu vari celties, kad vien vēlies.','Завтра можно проснуться в любое время.'),t('There is no alarm set for the weekend.','Brīvdienām modinātājs nav iestatīts.','На выходные будильник не заведён.'),t('You have a morning without obligations.','Tev ir rīts bez pienākumiem.','У тебя утро без обязательств.')],
      [t('Wake up early and enjoy the morning.','Celties agri un izbaudīt rītu.','Встать пораньше и насладиться утром.'),t('Start the day while it is still quiet.','Sākt dienu, kamēr viss vēl ir kluss.','Начать день, пока вокруг ещё тихо.')],
      [t('Sleep in for as long as I can.','Gulēt tik ilgi, cik vien varu.','Спать столько, сколько получится.'),t('Take my time and get up late.','Nesteigties un celties vēlu.','Никуда не спешить и встать попозже.')]),
    family('food','habits',[
      t('A restaurant has both familiar favorites and unusual dishes.','Restorānā ir gan iecienīti, gan neparasti ēdieni.','В ресторане есть и знакомые любимые блюда, и необычные.'),t('You are looking at a menu with a few unexpected options.','Tu skaties ēdienkarti ar dažiem negaidītiem piedāvājumiem.','Ты смотришь меню с несколькими неожиданными блюдами.'),t('You are ordering lunch at a new place.','Tu pasūti pusdienas jaunā vietā.','Ты заказываешь обед в новом месте.')],
      [t('Order something I already know I like.','Pasūtīt kaut ko, kas man jau garšo.','Заказать то, что мне точно нравится.'),t('Choose a reliable favorite.','Izvēlēties pārbaudītu iecienīto ēdienu.','Выбрать проверенное любимое блюдо.')],
      [t('Try the most interesting unfamiliar dish.','Izmēģināt interesantāko nepazīstamo ēdienu.','Попробовать самое интересное незнакомое блюдо.'),t('Order something I have never tasted.','Pasūtīt kaut ko, ko vēl nekad neesmu garšojis.','Заказать то, чего ещё никогда не пробовал.')]),
    family('tidy','habits',[
      t('The day is over and there are a few things to tidy up.','Diena beigusies, un vēl jānovāc dažas lietas.','День закончился, осталось кое-что прибрать.'),t('A few chores have piled up at home.','Mājās sakrājušies daži mājas darbi.','Дома накопилось несколько бытовых дел.'),t('The kitchen needs a little attention after dinner.','Pēc vakariņām virtuvē nedaudz jāsakārto.','После ужина на кухне нужно немного прибраться.')],
      [t('Finish the chores before relaxing.','Pabeigt darbus pirms atpūtas.','Закончить дела, прежде чем отдыхать.'),t('Get everything back in order now.','Uzreiz visu sakārtot.','Привести всё в порядок прямо сейчас.')],
      [t('Relax first and take care of it later.','Vispirms atpūsties, darbus atstāt vēlākam.','Сначала отдохнуть, а потом заняться делами.'),t('Leave the nonurgent chores for another time.','Nesteidzamos darbus atlikt uz citu reizi.','Отложить несрочные дела на потом.')]),
    family('treat','habits',[
      t('You have a little extra money this month.','Šomēnes tev ir nedaudz papildu naudas.','В этом месяце осталось немного лишних денег.'),t('You receive a small unexpected bonus.','Tu saņem nelielu negaidītu piemaksu.','Тебе неожиданно пришла небольшая премия.'),t('You come in under your planned budget.','Tu iztērē mazāk, nekā biji ieplānojis.','Ты потратил меньше, чем планировал.')],
      [t('Put the extra money aside.','Atlikt papildu naudu uzkrājumam.','Отложить лишние деньги.'),t('Save it for a future goal.','Iekrāt to nākotnes mērķim.','Копить на конкретную цель.')],
      [t('Treat myself to something enjoyable.','Iepriecināt sevi ar kaut ko patīkamu.','Порадовать себя чем-нибудь приятным.'),t('Spend it on a good experience.','Iztērēt to kādam patīkamam piedzīvojumam.','Потратить их на приятные впечатления.')])
  ];
  const ui={
    title:t('How compatible are you?','Cik labi jūs saderat?','Насколько вы совместимы?'),
    subtitle:t('Eight everyday situations. Compare your preferences.','Astoņas ikdienas situācijas. Salīdziniet savas izvēles.','Восемь жизненных ситуаций. Сравните свои предпочтения.'),
    intro:t('On the same wavelength?','Uz viena viļņa?','На одной волне?'),
    introDesc:t('Choose where you stand between A and B. Then invite a friend to answer the same questions.','Izvēlies, kur starp A un B ir tava atbilde. Tad aicini draugu atbildēt uz tiem pašiem jautājumiem.','Выбирай, какой вариант тебе ближе — от A до B. Затем предложи другу ответить на те же вопросы.'),
    invited:t('Your turn!','Tava kārta!','Твоя очередь!'),
    invitedDesc:t('Answer for yourself. You will see both sets of answers at the end.','Atbildi par sevi. Beigās redzēsi abu spēlētāju atbildes.','Отвечай за себя. В конце увидишь ответы обоих игроков.'),
    start:t('Start','Sākt','Начать'), question:t('Question','Jautājums','Вопрос'), choose:t('Which feels more like you?','Kas tev ir tuvāks?','Что тебе ближе?'),
    scale0:t('Only A','Noteikti A','Точно A'),scale1:t('Mostly A','Drīzāk A','Скорее A'),scale2:t('50/50','50/50','50/50'),scale3:t('Mostly B','Drīzāk B','Скорее B'),scale4:t('Only B','Noteikti B','Точно B'),
    back:t('Back','Atpakaļ','Назад'),ready:t('Your answers are ready!','Tavas atbildes ir gatavas!','Твои ответы готовы!'),readyDesc:t('Invite someone to take the same round.','Aicini kādu izspēlēt to pašu kārtu.','Пригласи друга пройти этот же раунд.'),
    invite:t('Invite a friend','Uzaicināt draugu','Пригласить друга'),copyInvite:t('Copy invitation link','Kopēt uzaicinājuma saiti','Скопировать ссылку-приглашение'),local:t('Play on this device','Spēlēt šajā ierīcē','Сыграть на этом устройстве'),
    similarity:t('Preference match','Izvēļu līdzība','Близость предпочтений'),scoreDesc:t('The closer your choices on the A–B scale, the higher your score.','Jo tuvākas jūsu izvēles A–B skalā, jo augstāks rezultāts.','Чем ближе ваши ответы по шкале A–B, тем выше результат.'),exact:t('{n} of 8 answers match exactly.','Precīzi sakrīt {n} no 8 atbildēm.','Точно совпали {n} из 8 ответов.'),
    high:t('On the same wavelength!','Uz viena viļņa!','На одной волне!'),mid:t('Plenty in common!','Daudz kopīga!','Много общего!'),low:t('Different points of view!','Atšķirīgi skatījumi!','Разные взгляды!'),
    breakdown:t('By category','Pa kategorijām','По категориям'),review:t('Compare your answers','Salīdziniet savas atbildes','Сравнение ответов'),player1:t('Player 1','1. spēlētājs','Игрок 1'),player2:t('Player 2','2. spēlētājs','Игрок 2'),
    sendResult:t('Send comparison','Nosūtīt salīdzinājumu','Отправить сравнение'),copyResult:t('Copy comparison link','Kopēt salīdzinājuma saiti','Скопировать ссылку на сравнение'),download:t('Save image','Saglabāt attēlu','Сохранить картинку'),fresh:t('New round','Jauna kārta','Новый раунд'),
    privacy:t('Anyone with the invitation or comparison link can read the answers it contains.','Ikviens, kam ir uzaicinājuma vai salīdzinājuma saite, var izlasīt tajā ietvertās atbildes.','Ответы доступны всем, у кого есть ссылка-приглашение или ссылка на сравнение.'),
    invalid:t('This link is incomplete. Start a new round.','Saite ir nepilnīga. Sāc jaunu kārtu.','Ссылка неполная. Начни новый раунд.'),
    shareText:t('Our preference match: {n}%. How about yours?','Mūsu izvēļu līdzība: {n}%. Kā ir jums?','Близость наших предпочтений — {n}%. А у вас?'),inviteText:t('Let’s compare our preferences!','Salīdzināsim mūsu izvēles!','Давай сравним наши предпочтения!'),
    copied:t('Copied!','Nokopēts!','Скопировано!'),manual:t('Copy the text','Kopēt tekstu','Скопировать текст'),close:t('Close','Aizvērt','Закрыть'),imageError:t('Could not save the image. Try again.','Attēlu neizdevās saglabāt. Mēģini vēlreiz.','Не удалось сохранить картинку. Попробуй ещё раз.'),
    allGames:t('All games','Visas spēles','Все игры'),language:t('Language','Valoda','Язык')
  };
  const api={languages,categories,families,ui};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.CompatibilityContent=api;
})(globalThis);
