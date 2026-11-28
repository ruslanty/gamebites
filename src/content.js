/* Translated semantic fragments, not prebuilt questions. Each scene owns its grammar. */
(function (root) {
  'use strict';
  const t = (en, lv, ru) => ({ en, lv, ru });
  const role = (a, b, tail) => ({ actions: [a, b], tail });
  const scene = (id, openings, twists, reactions, params = {}) => ({ id, openings, twists, reactions, params });
  const roles = {
    ghost: { icon: '👻', name: t('The Chat Ghost', 'Čata spoks', 'Призрак чата'), line: t('Online in spirit. Invisible in the chat.', 'Domās esi klāt. Čatā tevi nemana.', 'Мысленно с вами. В чате — невидимка.'), description: t('You know what is going on without making much noise. You appear when it matters, and sometimes even that is optional.', 'Tu zini, kas notiek, bet lieki nerunā. Parādies, kad tas ir svarīgi. Un reizēm arī tad ne.', 'Ты в курсе всего, но не шумишь. Появляешься, когда это действительно важно. А иногда даже тогда нет.') },
    detective: { icon: '🔎', name: t('The Chat Detective', 'Čata detektīvs', 'Детектив чата'), line: t('Nothing gets past you. Not even an edited message.', 'Tev nekas nepaslīd garām. Pat labota ziņa ne.', 'От тебя ничего не скроешь. Даже отредактированное сообщение.'), description: t('You want the full story, the context and preferably a screenshot. When everyone else is confused, you have already connected the dots.', 'Tev vajag visu stāstu, kontekstu un vēlams arī ekrānuzņēmumu. Kamēr citi ir apjukuši, tu jau esi visu salicis pa plauktiņiem.', 'Тебе нужны полная история, контекст и желательно скриншот. Пока остальные в недоумении, ты уже сопоставил все детали.') },
    meme: { icon: '🫠', name: t('The Meme Minister', 'Mēmu ministrs', 'Министр мемов'), line: t('There is a reaction image for everything.', 'Katrai situācijai ir sava mēme.', 'На любую ситуацию у тебя есть мем.'), description: t('You turn awkward silence and unnecessary drama into a good joke. The chat would be considerably less fun without your timing.', 'Neērts klusums un lieka drāma tavās rokās pārtop labā jokā. Bez tavas humora izjūtas čats būtu krietni garlaicīgāks.', 'Неловкую тишину и лишнюю драму ты превращаешь в хороший прикол. Без твоего чувства юмора в чате было бы гораздо скучнее.') },
    chaos: { icon: '🔥', name: t('The Chaos Agent', 'Haosa aģents', 'Агент хаоса'), line: t('One message. Three new arguments.', 'Viena ziņa. Trīs jauni strīdi.', 'Одно сообщение. Три новых спора.'), description: t('You make things happen, usually by asking the question nobody was expecting. A quiet evening is merely an opportunity.', 'Tu iekustini sarunu, parasti ar jautājumu, kuru neviens negaidīja. Kluss vakars tev ir tikai iespēja.', 'Ты умеешь оживить разговор вопросом, которого никто не ждал. Тихий вечер для тебя — всего лишь возможность.') }
  };
  const scenes = [
    scene('backlog', [
      t('You check the chat after a short break. There are {count} unread messages.', 'Pēc nelielas pauzes atver čatu. Tur tevi gaida {count} nelasītas ziņas.', 'Открываешь чат после небольшого перерыва. Там {count} непрочитанных сообщений.'),
      t('Your phone has been silent for an hour. You open the chat: {count} new messages.', 'Telefons stundu klusējis. Atver čatu — {count} jaunas ziņas.', 'Телефон молчал целый час. Открываешь чат: {count} новых сообщений.'),
      t('You look at your phone during lunch: {count} unread messages in the group.', 'Pusdienu pārtraukumā paskaties telefonā: grupā {count} nelasītas ziņas.', 'Смотришь в телефон за обедом: в группе {count} непрочитанных сообщений.')
    ], [
      t('The latest one just says “well, that escalated”.', 'Pēdējā ziņā rakstīts tikai: «Nu gan aizgāja par tālu.»', 'В последнем сообщении только: «Ну это уже перебор».'),
      t('Two people are apologising and nobody says why.', 'Divi cilvēki atvainojas, bet neviens nesaka, par ko.', 'Двое извиняются, но никто не объясняет за что.'),
      t('The conversation has already moved on to something else.', 'Saruna jau pārgājusi pie citas tēmas.', 'Разговор уже перешёл на совершенно другую тему.')
    ], {
      ghost: role(t('Mark everything as read and close the chat.', 'Atzīmēju visas ziņas kā izlasītas un aizveru čatu.', 'Отмечаю всё прочитанным и закрываю чат.'), t('Read the last few messages and move on.', 'Izlasu pēdējās dažas ziņas un eju tālāk.', 'Читаю последние несколько сообщений и иду дальше.'), t('If it matters, someone will tag me.', 'Ja tas būs svarīgi, mani pieminēs.', 'Если важно — меня отметят.')),
      detective: role(t('Scroll all the way to the first unread message.', 'Aizritinu līdz pirmajai nelasītajai ziņai.', 'Листаю до самого первого непрочитанного сообщения.'), t('Search for the moment the conversation went wrong.', 'Meklēju brīdi, kurā saruna nogāja greizi.', 'Ищу момент, когда разговор пошёл не по плану.'), t('I need the full timeline.', 'Man vajag pilnu notikumu secību.', 'Мне нужна полная хронология.')),
      meme: role(t('Send a GIF of someone walking into a disaster.', 'Iemetu GIF ar cilvēku, kurš ieiet pašā haosa vidū.', 'Кидаю гифку с человеком, который зашёл в самый разгар катастрофы.'), t('Send a “previously on…” meme.', 'Nosūtu mēmi par seriāla iepriekšējām sērijām.', 'Отправляю мем «В предыдущих сериях…».'), t('No context necessary.', 'Konteksts nav nepieciešams.', 'Контекст необязателен.')),
      chaos: role(t('Ask “So who won?” without reading anything.', 'Neizlasot neko, jautāju: «Nu, kurš uzvarēja?»', 'Не читая ничего, спрашиваю: «Ну и кто победил?»'), t('Write “I have a theory” and wait for replies.', 'Uzrakstu «Man ir teorija» un gaidu atbildes.', 'Пишу «У меня есть теория» и жду ответов.'), t('A new round begins.', 'Sākas jauns raunds.', 'Начинается новый раунд.'))
    }, { count: [87, 146, 238, 347, 512] }),
    scene('plans', [
      t('The group is trying to organise a weekend meetup.', 'Grupa mēģina sarunāt tikšanos nedēļas nogalē.', 'В чате пытаются договориться о встрече на выходных.'),
      t('Someone suggests going out together on Friday.', 'Kāds ierosina piektdien visiem kaut kur aiziet.', 'Кто-то предлагает всем вместе куда-нибудь сходить в пятницу.'),
      t('A friend asks who is free for dinner this week.', 'Draugs jautā, kurš šonedēļ var tikt uz vakariņām.', 'Друг спрашивает, кто свободен на ужин на этой неделе.')
    ], [
      t('Ten messages later, there is still no time or place.', 'Pēc desmit ziņām joprojām nav ne laika, ne vietas.', 'Десять сообщений спустя всё ещё нет ни времени, ни места.'),
      t('Everyone says “I’m flexible”, but nobody decides.', 'Visi saka «man der jebkas», bet neviens neizlemj.', 'Все пишут «мне всё равно», но никто ничего не решает.'),
      t('The chat has split into three different suggestions.', 'Čatā jau izskanējuši trīs atšķirīgi piedāvājumi.', 'В чате уже три разных предложения.')
    ], {
      ghost: role(t('Wait until somebody posts the final plan.', 'Gaidu, kamēr kāds ieliks galīgo plānu.', 'Жду, пока кто-нибудь напишет окончательный план.'), t('React to the message and check back later.', 'Uzlieku reakciju un ieskatos vēlāk.', 'Ставлю реакцию и заглядываю позже.'), t('I might actually show up.', 'Varbūt tiešām atnākšu.', 'Возможно, даже приду.')),
      detective: role(t('Collect everyone’s availability into one list.', 'Apkopoju vienā sarakstā, kad katram ir laiks.', 'Собираю в один список, кому когда удобно.'), t('Ask for a vote with clear time and place options.', 'Piedāvāju balsojumu ar konkrētiem laikiem un vietām.', 'Предлагаю голосование с конкретным временем и местом.'), t('Finally, something we can decide.', 'Beidzot varam kaut ko izlemt.', 'Наконец-то можно что-то решить.')),
      meme: role(t('Send a meme about meetings that should have been emails.', 'Iemetu mēmi par sapulcēm, kuras varēja aizstāt ar e-pastu.', 'Кидаю мем про совещания, которые могли быть письмом.'), t('Send a picture of a calendar from the year 2050.', 'Nosūtu 2050. gada kalendāra attēlu.', 'Отправляю картинку календаря на 2050 год.'), t('This planning process deserves a meme.', 'Šis plānošanas process ir pelnījis mēmi.', 'Такое планирование заслуживает мема.')),
      chaos: role(t('Suggest a completely different activity.', 'Piedāvāju pavisam citu nodarbi.', 'Предлагаю совершенно другое занятие.'), t('Ask if a spontaneous road trip is an option.', 'Jautāju, vai spontāns izbrauciens arī der.', 'Спрашиваю, считается ли спонтанная поездка за город вариантом.'), t('Let’s make the decision even harder.', 'Padarīsim izvēli vēl grūtāku.', 'Усложним выбор ещё немного.'))
    }),
    scene('deleted', [
      t('A friend sends a message and deletes it almost immediately.', 'Draugs nosūta ziņu un gandrīz uzreiz to izdzēš.', 'Друг отправляет сообщение и почти сразу его удаляет.'),
      t('You open the chat just in time to see a message disappear.', 'Atver čatu tieši brīdī, kad pazūd ziņa.', 'Открываешь чат ровно в тот момент, когда исчезает сообщение.'),
      t('A notification pops up, but the message is gone when you tap it.', 'Parādās paziņojums, bet, to atverot, ziņas vairs nav.', 'Приходит уведомление, но открываешь чат — сообщения уже нет.')
    ], [
      t('The sender says “wrong chat”.', 'Sūtītājs saka: «Nepareizais čats.»', 'Автор пишет: «Не в тот чат».'),
      t('Someone replies “I saw that”.', 'Kāds atbild: «Es to redzēju.»', 'Кто-то отвечает: «Я всё видел».'),
      t('Nobody mentions it again.', 'Neviens par to vairs nerunā.', 'Больше никто об этом не говорит.')
    ], {
      ghost: role(t('Pretend I never noticed.', 'Izliekos, ka neko nepamanīju.', 'Делаю вид, что ничего не произошло.'), t('Keep scrolling without asking.', 'Turpinu ritināt, neko nejautājot.', 'Листаю дальше, ничего не спрашивая.'), t('Not every mystery is my business.', 'Ne katrs noslēpums ir mana darīšana.', 'Не каждая тайна — моё дело.')),
      detective: role(t('Check whether the notification preview is still there.', 'Pārbaudu, vai paziņojumā vēl redzams ziņas fragments.', 'Проверяю, остался ли текст в уведомлении.'), t('Ask what the deleted message was about.', 'Pajautāju, par ko bija izdzēstā ziņa.', 'Спрашиваю, о чём было удалённое сообщение.'), t('An unfinished story bothers me.', 'Nepabeigts stāsts mani neliek mierā.', 'Незаконченная история не даёт мне покоя.')),
      meme: role(t('Send a GIF of someone peeking through blinds.', 'Nosūtu GIF ar cilvēku, kurš lūr caur žalūzijām.', 'Отправляю гифку с человеком, подглядывающим через жалюзи.'), t('Post a dramatic “classified information” meme.', 'Ielieku dramatisku mēmi par slepenu informāciju.', 'Кидаю драматичный мем «Совершенно секретно».'), t('The less I know, the funnier it is.', 'Jo mazāk zinu, jo smieklīgāk.', 'Чем меньше знаю, тем смешнее.')),
      chaos: role(t('Write “I’m choosing to believe the worst”.', 'Uzrakstu: «Izvēlos ticēt sliktākajam.»', 'Пишу: «Будем считать, что там было самое страшное».'), t('Ask the group to guess what it was.', 'Piedāvāju visiem minēt, kas tur bija.', 'Предлагаю всем угадать, что там было.'), t('The investigation is now public.', 'Izmeklēšana tagad ir publiska.', 'Расследование теперь публичное.'))
    }),
    scene('voice', [
      t('Someone drops a {duration}-minute voice message into the chat.', 'Kāds čatā iemet balss ziņu ({duration} min.).', 'Кто-то отправляет в чат голосовое на {duration} мин.'),
      t('A simple question gets a {duration}-minute voice message in reply.', 'Uz vienkāršu jautājumu kāds atbild ar balss ziņu ({duration} min.).', 'На простой вопрос приходит голосовое на {duration} мин.'),
      t('Your phone lights up: a {duration}-minute voice message from the group.', 'Telefons iedegas: grupā jauna balss ziņa ({duration} min.).', 'На экране телефона уведомление: в группе голосовое на {duration} мин.')
    ], [
      t('There is no accompanying text.', 'Nekāda teksta klāt nav.', 'Никаких пояснений текстом.'),
      t('The sender adds “quick explanation”.', 'Sūtītājs piebilst: «Īss paskaidrojums.»', 'Автор добавляет: «Тут коротко объяснил».'),
      t('Someone has already asked for a summary.', 'Kāds jau palūdzis īsu kopsavilkumu.', 'Кто-то уже попросил краткий пересказ.')
    ], {
      ghost: role(t('Save it for later and probably forget.', 'Atstāju uz vēlāku laiku un droši vien aizmirstu.', 'Откладываю на потом и, скорее всего, забываю.'), t('Wait for someone to explain it in text.', 'Gaidu, kad kāds to paskaidros tekstā.', 'Жду, когда кто-нибудь объяснит текстом.'), t('My headphones can stay in the drawer.', 'Austiņas var palikt atvilktnē.', 'Наушники могут остаться в ящике.')),
      detective: role(t('Listen at double speed and catch the important bits.', 'Klausos dubultā ātrumā un cenšos uztvert svarīgāko.', 'Слушаю на двойной скорости и ловлю главное.'), t('Listen carefully and write a short summary.', 'Uzmanīgi noklausos un uzrakstu īsu kopsavilkumu.', 'Внимательно слушаю и пишу краткий пересказ.'), t('Someone has to do it.', 'Kādam tas ir jādara.', 'Кто-то же должен.')),
      meme: role(t('Reply with a podcast cover meme.', 'Atbildu ar podkāsta vāka mēmi.', 'Отвечаю мемом с обложкой подкаста.'), t('Ask where to subscribe to the next episode.', 'Jautāju, kur abonēt nākamo sēriju.', 'Спрашиваю, где подписаться на следующий выпуск.'), t('This is clearly a production.', 'Te jau top vesels raidījums.', 'Это явно целое шоу.')),
      chaos: role(t('Send my own voice message before listening.', 'Nosūtu savu balss ziņu, pirms noklausos saņemto.', 'Отправляю своё голосовое, даже не прослушав полученное.'), t('Start a new discussion in the middle of the audio saga.', 'Balss ziņu sāgas vidū sāku jaunu diskusiju.', 'Посреди этой аудиосаги начинаю новую дискуссию.'), t('Why have one conversation when you can have two?', 'Kāpēc viena saruna, ja var būt divas?', 'Зачем один разговор, если можно два?'))
    }, { duration: [3, 5, 7, 9] }),
    scene('debate', [
      t('Someone asks whether pineapple belongs on pizza.', 'Kāds pajautā, vai ananasam ir vieta uz picas.', 'Кто-то спрашивает, уместен ли ананас на пицце.'),
      t('A friend calls a beloved film boring.', 'Draugs kādu daudzu iemīļotu filmu nosauc par garlaicīgu.', 'Друг называет всеми любимый фильм скучным.'),
      t('Two friends disagree about the best way to make coffee.', 'Divi draugi strīdas par labāko kafijas pagatavošanas veidu.', 'Двое друзей не согласны, как лучше готовить кофе.')
    ], [
      t('The replies are getting longer and longer.', 'Atbildes kļūst arvien garākas.', 'Ответы становятся всё длиннее.'),
      t('Someone starts quoting messages from earlier in the day.', 'Kāds sāk citēt ziņas, kas rakstītas agrāk tajā pašā dienā.', 'Кто-то начинает цитировать более ранние сообщения.'),
      t('The group is suddenly taking sides.', 'Grupa pēkšņi sadalās divās nometnēs.', 'Группа внезапно делится на два лагеря.')
    ], {
      ghost: role(t('Mute the chat until everyone calms down.', 'Izslēdzu čata paziņojumus, līdz visi nomierinās.', 'Отключаю уведомления, пока все не успокоятся.'), t('Read a little and resist the urge to reply.', 'Mazliet palasu un atturos no atbildes.', 'Немного читаю и удерживаюсь от ответа.'), t('Peace is underrated.', 'Miers tiek novērtēts par zemu.', 'Спокойствие недооценено.')),
      detective: role(t('Read both sides before forming an opinion.', 'Izlasu abu pušu argumentus, pirms izdaru secinājumus.', 'Читаю аргументы обеих сторон, прежде чем составить мнение.'), t('Find the point where everyone started talking past each other.', 'Atrodu brīdi, kad visi sāka runāt garām cits citam.', 'Ищу момент, когда все перестали понимать друг друга.'), t('At least let’s argue about the same thing.', 'Vismaz strīdēsimies par vienu un to pašu.', 'Хотя бы спорить будем об одном и том же.')),
      meme: role(t('Send a GIF of someone eating popcorn.', 'Nosūtu GIF ar cilvēku, kurš ēd popkornu.', 'Кидаю гифку с человеком, который ест попкорн.'), t('Turn the two sides into a silly meme.', 'Pārvēršu abas nometnes smieklīgā mēmē.', 'Превращаю оба лагеря в шуточный мем.'), t('The entertainment is free.', 'Izklaide par brīvu.', 'Развлечение бесплатное.')),
      chaos: role(t('Offer a third, deliberately unpopular opinion.', 'Izsaku trešo, apzināti nepopulāru viedokli.', 'Высказываю третье, заведомо непопулярное мнение.'), t('Ask the quietest person to settle the argument.', 'Lūdzu klusākajam cilvēkam izšķirt strīdu.', 'Прошу самого молчаливого человека разрешить спор.'), t('Surely that will help.', 'Tas noteikti palīdzēs.', 'Уж это-то точно поможет.'))
    }),
    scene('silence', [
      t('The chat has been quiet all afternoon.', 'Čats visu pēcpusdienu klusē.', 'Чат молчит уже полдня.'),
      t('For once, the group has nothing to say.', 'Vienreiz grupā nevienam nav ko teikt.', 'Впервые за долгое время группе нечего сказать.'),
      t('You open the group and realise nobody has posted for hours.', 'Atver grupu un saproti, ka jau stundām neviens neko nav rakstījis.', 'Открываешь группу и понимаешь, что уже несколько часов никто ничего не писал.')
    ], [
      t('Everyone seems to be online anyway.', 'Tomēr šķiet, ka visi ir tiešsaistē.', 'При этом все вроде бы онлайн.'),
      t('The last message was a completely ordinary “okay”.', 'Pēdējā ziņa bija pavisam parasts «labi».', 'Последнее сообщение — обычное «окей».'),
      t('There is no obvious reason for the silence.', 'Klusumam nav redzama iemesla.', 'Никакой очевидной причины тишины нет.')
    ], {
      ghost: role(t('Enjoy the silence.', 'Izbaudu klusumu.', 'Наслаждаюсь тишиной.'), t('Close the chat again.', 'Atkal aizveru čatu.', 'Снова закрываю чат.'), t('Nothing needs fixing.', 'Nekas nav jālabo.', 'Ничего исправлять не надо.')),
      detective: role(t('Check what everyone was talking about before it went quiet.', 'Paskatos, par ko visi runāja pirms klusuma.', 'Проверяю, о чём все говорили перед тишиной.'), t('Ask if everyone is busy today.', 'Pajautāju, vai visi šodien ir aizņemti.', 'Спрашиваю, все ли сегодня заняты.'), t('There must be a reasonable explanation.', 'Tam jābūt saprotamam iemeslam.', 'Должно быть разумное объяснение.')),
      meme: role(t('Send a picture of an abandoned town.', 'Nosūtu pamestas pilsētas attēlu.', 'Кидаю картинку заброшенного города.'), t('Post a GIF of tumbleweed rolling by.', 'Ielieku GIF ar vēja dzītu sausu zāļu kamolu.', 'Отправляю гифку с перекати-полем.'), t('Silence, but make it cinematic.', 'Klusums, bet kā filmā.', 'Тишина, зато как в кино.')),
      chaos: role(t('Ask a completely random question.', 'Uzdodu pilnīgi nejaušu jautājumu.', 'Задаю абсолютно случайный вопрос.'), t('Start a poll about something nobody cares about.', 'Sāku aptauju par kaut ko, kas nevienu neinteresē.', 'Запускаю опрос о том, что никого не волнует.'), t('We cannot let this stand.', 'Tā to atstāt nevar.', 'Так оставлять нельзя.'))
    }),
    scene('photo', [
      t('A friend posts an old group photo.', 'Draugs ieliek vecu grupas foto.', 'Друг выкладывает старую общую фотографию.'),
      t('Someone finds a picture from a night out years ago.', 'Kāds atrod foto no kopīga vakara pirms vairākiem gadiem.', 'Кто-то находит фотографию с тусовки многолетней давности.'),
      t('An old photo of the group resurfaces in the chat.', 'Čatā atkal uzpeld sens grupas foto.', 'В чате всплывает давняя общая фотография.')
    ], [
      t('The fashion choices have not aged well.', 'Toreizējā apģērba izvēle laika pārbaudi nav izturējusi.', 'Выбор одежды не выдержал проверку временем.'),
      t('Nobody remembers exactly when it was taken.', 'Neviens īsti neatceras, kad tā uzņemta.', 'Никто точно не помнит, когда она была сделана.'),
      t('People are already laughing at themselves.', 'Visi jau smejas paši par sevi.', 'Все уже смеются над собой.')
    ], {
      ghost: role(t('Leave a laughing reaction and nothing else.', 'Atstāju smejošu reakciju un neko vairāk.', 'Ставлю смеющуюся реакцию и больше ничего.'), t('Smile at the photo without replying.', 'Pasmaidu par foto un neatbildu.', 'Улыбаюсь фотографии и ничего не пишу.'), t('A quiet laugh still counts.', 'Arī klusi smiekli skaitās.', 'Тихий смех тоже считается.')),
      detective: role(t('Try to work out the year from the background.', 'Mēģinu pēc fona noteikt gadu.', 'Пытаюсь определить год по тому, что на заднем плане.'), t('Look for other photos from the same day.', 'Meklēju citus foto no tās pašas dienas.', 'Ищу другие фотографии с того же дня.'), t('The archive must be complete.', 'Arhīvam jābūt pilnīgam.', 'Архив должен быть полным.')),
      meme: role(t('Write a ridiculous caption for the photo.', 'Izdomāju foto smieklīgu parakstu.', 'Придумываю нелепую подпись к фотографии.'), t('Reply with a meme about questionable fashion.', 'Atbildu ar mēmi par apšaubāmu modi.', 'Отвечаю мемом про сомнительную моду.'), t('Some pictures caption themselves.', 'Daži foto paši prasās pēc paraksta.', 'Некоторые фото сами просятся в мемы.')),
      chaos: role(t('Suggest recreating the photo this weekend.', 'Piedāvāju šajā nedēļas nogalē atkārtot foto.', 'Предлагаю в эти выходные воссоздать фотографию.'), t('Challenge everyone to find an even older picture of themselves.', 'Izaicinu visus atrast vēl senāku savu foto.', 'Предлагаю всем найти ещё более старую фотографию себя.'), t('No one is getting out of this.', 'Neviens no tā neizspruks.', 'Никто не отвертится.'))
    }),
    scene('typo', [
      t('A friend tries to write “I’ll bring snacks”, but sends “I’ll bring snakes”.', 'Draugs grib uzrakstīt «Paņem sāli», bet nosūta «Paņem zāli».', 'Друг хочет написать «Приду с тортом», но отправляет «Приду с трактором».'),
      t('Autocorrect turns “see you in a sec” into “see you in a sock”.', 'Autokorekcija pārvērš «Būšu pēc brīža» par «Būšu pēc brieža».', 'Автозамена превращает «Зайду за хлебом» в «Зайду за хлевом».'),
      t('A friend writes “I am running a bit latte” instead of “late”.', 'Draugs «Es kavēšu» vietā uzraksta «Es kafēšu».', 'Друг вместо «Я немного опоздаю» пишет «Я немного опознаю».')
    ], [
      t('The sender immediately corrects it.', 'Sūtītājs uzreiz to izlabo.', 'Автор сразу исправляется.'),
      t('Someone replies with a single laughing emoji.', 'Kāds atbild ar vienu smejošu emocijzīmi.', 'Кто-то отвечает одним смеющимся эмодзи.'),
      t('The actual meaning is still fairly obvious.', 'Īstā doma joprojām ir diezgan skaidra.', 'Настоящий смысл всё равно довольно очевиден.')
    ], {
      ghost: role(t('Read it, laugh quietly, carry on.', 'Izlasu, klusi pasmejos un turpinu savas gaitas.', 'Читаю, тихо смеюсь и занимаюсь своими делами.'), t('Leave the poor person alone.', 'Lieku nabaga cilvēku mierā.', 'Оставляю беднягу в покое.'), t('It could happen to anyone.', 'Tā var gadīties ikvienam.', 'С кем не бывает.')),
      detective: role(t('Work out what they meant and answer normally.', 'Noskaidroju domu un atbildu kā parasti.', 'Разбираюсь, что имелось в виду, и отвечаю как обычно.'), t('Ask for clarification only if the meaning is unclear.', 'Prasu precizējumu tikai tad, ja doma nav skaidra.', 'Уточняю только в том случае, если смысл непонятен.'), t('The original point still matters.', 'Sākotnējā doma joprojām ir svarīga.', 'Первоначальная мысль всё ещё важна.')),
      meme: role(t('Turn the accidental phrase into a reaction caption.', 'Pārvēršu nejaušo frāzi mēmes parakstā.', 'Делаю из этой фразы мем.'), t('Reply with the perfect matching GIF.', 'Atbildu ar perfekti piemērotu GIF.', 'Отвечаю идеально подходящей гифкой.'), t('The material wrote itself.', 'Materiāls radās pats no sevis.', 'Материал написал себя сам.')),
      chaos: role(t('Declare the new word official group vocabulary.', 'Pasludinu jauno vārdu par oficiālu grupas leksiku.', 'Объявляю новое слово официальной лексикой группы.'), t('Use the typo in a completely unrelated sentence.', 'Lietoju kļūdaino vārdu pilnīgi nesaistītā teikumā.', 'Начинаю использовать это слово в других разговорах.'), t('A tradition is born.', 'Dzimst jauna tradīcija.', 'Рождается новая традиция.'))
    }),
    scene('night', [
      t('A message arrives at {time} in the group chat.', 'Pulksten {time} grupas čatā pienāk ziņa.', 'В {time} в общий чат приходит сообщение.'),
      t('You are about to put your phone away at {time}. The group wakes up.', 'Pulksten {time} grasies nolikt telefonu. Grupa pēkšņi atdzīvojas.', 'В {time} собираешься отложить телефон. Чат внезапно оживает.'),
      t('It is {time} and the group suddenly becomes active.', 'Ir pulksten {time}, un grupa pēkšņi kļūst aktīva.', 'На часах {time}, а группа внезапно становится активной.')
    ], [
      t('The new topic is not even remotely urgent.', 'Jaunā tēma nepavisam nav steidzama.', 'Новая тема вообще не срочная.'),
      t('At least two people are still awake.', 'Vismaz divi cilvēki vēl ir nomodā.', 'Как минимум двое ещё не спят.'),
      t('Someone says “one last question”.', 'Kāds raksta: «Vēl viens pēdējais jautājums.»', 'Кто-то пишет: «Последний вопрос и всё».')
    ], {
      ghost: role(t('Put the phone away and read it tomorrow.', 'Nolieku telefonu un izlasīšu rīt.', 'Откладываю телефон и прочитаю завтра.'), t('Switch on Do Not Disturb.', 'Ieslēdzu režīmu «Netraucēt».', 'Включаю режим «Не беспокоить».'), t('Sleep wins.', 'Miegs uzvar.', 'Сон побеждает.')),
      detective: role(t('Check whether anything actually needs an answer tonight.', 'Pārbaudu, vai kaut kam tiešām jāatbild jau šonakt.', 'Проверяю, требует ли хоть что-то ответа этой ночью.'), t('Read back far enough to understand the new topic.', 'Palasu iepriekšējās ziņas, lai saprastu jauno tēmu.', 'Читаю предыдущие сообщения, чтобы понять новую тему.'), t('Then I can finally switch off.', 'Tad beidzot varēšu atslēgties.', 'Тогда наконец смогу отключиться.')),
      meme: role(t('Send a sleepy cat GIF.', 'Nosūtu GIF ar miegainu kaķi.', 'Кидаю гифку с сонным котом.'), t('Reply with a meme about having a normal sleep schedule.', 'Atbildu ar mēmi par normālu miega režīmu.', 'Отвечаю мемом про нормальный режим сна.'), t('Tomorrow’s me will suffer.', 'Rīt par to nāksies maksāt.', 'Завтра за это придётся расплачиваться.')),
      chaos: role(t('Bring up an entirely new topic.', 'Pieminu pavisam jaunu tēmu.', 'Поднимаю совершенно новую тему.'), t('Ask everyone what they are still doing awake.', 'Pajautāju visiem, kāpēc viņi vēl neguļ.', 'Спрашиваю всех, почему они до сих пор не спят.'), t('Apparently we are not sleeping tonight.', 'Acīmredzot šonakt neguļam.', 'Похоже, сегодня не спим.'))
    }, { time: ['00:47', '01:26', '02:13', '03:08'] }),
    scene('link', [
      t('Someone sends the group a mysterious link.', 'Kāds grupā iemet noslēpumainu saiti.', 'Кто-то кидает в группу загадочную ссылку.'),
      t('A friend drops a link into the middle of the conversation.', 'Draugs sarunas vidū iemet saiti.', 'Друг посреди разговора присылает ссылку.'),
      t('A new link appears in the chat with no preview.', 'Čatā parādās jauna saite bez priekšskatījuma.', 'В чате появляется новая ссылка без предпросмотра.')
    ], [
      t('The only description is “you need to see this”.', 'Vienīgais paskaidrojums: «Tev tas jāredz.»', 'Единственное описание: «Ты должен это увидеть».'),
      t('The sender gives no explanation.', 'Sūtītājs neko nepaskaidro.', 'Автор ничего не объясняет.'),
      t('Another friend has already reacted with a question mark.', 'Cits draugs jau noreaģējis ar jautājuma zīmi.', 'Кто-то уже ответил вопросительным знаком.')
    ], {
      ghost: role(t('Ignore it until someone explains why it matters.', 'Ignorēju, līdz kāds paskaidro, kāpēc tas svarīgi.', 'Игнорирую, пока кто-нибудь не объяснит, зачем это нужно.'), t('Leave the link unopened and go back to my day.', 'Saiti neatveru un atgriežos pie savām lietām.', 'Не открываю ссылку и возвращаюсь к своим делам.'), t('Curiosity can wait.', 'Ziņkārība var pagaidīt.', 'Любопытство подождёт.')),
      detective: role(t('Check the domain and ask what the link contains.', 'Pārbaudu domēnu un pajautāju, kas ir saitē.', 'Проверяю домен и спрашиваю, что по ссылке.'), t('Ask for the title or a screenshot before opening it.', 'Pirms atvēršanas palūdzu nosaukumu vai ekrānuzņēmumu.', 'Перед открытием прошу название или скриншот.'), t('Context first, clicks second.', 'Vispirms konteksts, tad klikšķi.', 'Сначала контекст, потом клики.')),
      meme: role(t('Reply with a suspicious side-eye GIF.', 'Atbildu ar GIF, kurā kāds aizdomīgi skatās.', 'Отвечаю гифкой с подозрительным взглядом.'), t('Send a meme about refusing to open mysterious links.', 'Nosūtu mēmi par atteikšanos atvērt noslēpumainas saites.', 'Кидаю мем про отказ открывать загадочные ссылки.'), t('Emotional support, not detective work.', 'Emocionāls atbalsts, nevis izmeklēšana.', 'За поддержку отвечаю, за расследование — нет.')),
      chaos: role(t('Ask the group to guess what is behind the link.', 'Piedāvāju grupai minēt, kas slēpjas aiz saites.', 'Предлагаю группе угадать, что скрывается за ссылкой.'), t('Suggest the most ridiculous possible explanation.', 'Piedāvāju pašu absurdāko skaidrojumu.', 'Предлагаю самое абсурдное возможное объяснение.'), t('No clicks, just theories.', 'Nekādu klikšķu, tikai teorijas.', 'Никаких кликов, только теории.'))
    }),
    scene('birthday', [
      t('It is someone’s birthday and the group chat remembers.', 'Kādam ir dzimšanas diena, un grupa to atceras.', 'У кого-то день рождения, и группа об этом вспомнила.'),
      t('A wave of birthday wishes arrives in the group.', 'Grupā sākas dzimšanas dienas apsveikumu vilnis.', 'В группе начинается волна поздравлений с днём рождения.'),
      t('One friend reminds everyone about another friend’s birthday.', 'Viens draugs atgādina visiem par cita drauga dzimšanas dienu.', 'Один друг напоминает всем о дне рождения другого.')
    ], [
      t('The chat fills with almost identical congratulations.', 'Čatu piepilda gandrīz vienādi apsveikumi.', 'Чат заполняется почти одинаковыми поздравлениями.'),
      t('Someone has already sent an enormous cake sticker.', 'Kāds jau nosūtījis milzīgu tortes uzlīmi.', 'Кто-то уже отправил огромный стикер с тортом.'),
      t('Everyone is trying to outdo the previous message.', 'Katrs cenšas pārspēt iepriekšējo ziņu.', 'Каждый пытается переплюнуть предыдущее сообщение.')
    ], {
      ghost: role(t('Send a short private birthday wish.', 'Nosūtu īsu apsveikumu privāti.', 'Отправляю короткое поздравление лично.'), t('Add a heart reaction and send a simple wish.', 'Uzlieku sirsniņas reakciju un īsi apsveicu.', 'Ставлю сердечко и коротко поздравляю.'), t('No speech required.', 'Runa nav nepieciešama.', 'Торжественная речь необязательна.')),
      detective: role(t('Find a nice shared memory to include in my wish.', 'Atrodu jauku kopīgu atmiņu, ko pieminēt apsveikumā.', 'Вспоминаю хороший общий момент для поздравления.'), t('Write a personal message instead of copying the others.', 'Uzrakstu personisku ziņu, nevis kopēju pārējos.', 'Пишу личное поздравление, а не копирую остальных.'), t('The details make the difference.', 'Nozīme ir detaļām.', 'Всё решают детали.')),
      meme: role(t('Find the most appropriate absurd birthday GIF.', 'Atrodu absurdi piemērotu dzimšanas dienas GIF.', 'Ищу самый подходящий абсурдный праздничный GIF.'), t('Make a birthday joke the friend will actually get.', 'Izdomāju dzimšanas dienas joku, ko draugs tiešām sapratīs.', 'Придумываю шутку на день рождения, которую друг точно поймёт.'), t('A little comedy is part of the gift.', 'Mazliet humora ir daļa no dāvanas.', 'Немного юмора — часть подарка.')),
      chaos: role(t('Suggest an impromptu birthday party in the chat.', 'Piedāvāju čatā sarīkot spontānu ballīti.', 'Предлагаю устроить спонтанную вечеринку прямо в чате.'), t('Ask everyone to send their most dramatic birthday wish.', 'Lūdzu visiem nosūtīt visdramatiskāko apsveikumu.', 'Прошу всех отправить самое драматичное поздравление.'), t('This calls for a full event.', 'Te vajadzīgs vesels pasākums.', 'Тут нужно целое мероприятие.'))
    }),
    scene('sticker', [
      t('A conversation suddenly turns into a sticker exchange.', 'Saruna pēkšņi pārvēršas uzlīmju apmaiņā.', 'Разговор внезапно превращается в обмен стикерами.'),
      t('A friend answers a normal message with a very strange sticker.', 'Draugs uz parastu ziņu atbild ar ļoti dīvainu uzlīmi.', 'Друг отвечает на обычное сообщение очень странным стикером.'),
      t('The group discovers a new sticker pack.', 'Grupa atklāj jaunu uzlīmju komplektu.', 'Группа обнаруживает новый набор стикеров.')
    ], [
      t('Nobody is using words anymore.', 'Neviens vairs nelieto vārdus.', 'Никто больше не использует слова.'),
      t('Someone has sent the same sticker three times.', 'Kāds trīs reizes nosūtījis vienu un to pašu uzlīmi.', 'Кто-то отправил один стикер три раза.'),
      t('The original topic is long forgotten.', 'Sākotnējā tēma jau sen aizmirsta.', 'Первоначальная тема давно забыта.')
    ], {
      ghost: role(t('Watch quietly without joining in.', 'Klusi vēroju un nepiedalos.', 'Молча наблюдаю, не вступая.'), t('Close the chat until actual words return.', 'Aizveru čatu, līdz atgriezīsies īsti vārdi.', 'Закрываю чат до возвращения нормальных слов.'), t('Not every conversation needs me.', 'Ne katrā sarunā man jāpiedalās.', 'Не каждому разговору нужно моё участие.')),
      detective: role(t('Ask where the strangest sticker came from.', 'Pajautāju, no kurienes radusies dīvainākā uzlīme.', 'Спрашиваю, откуда взялся самый странный стикер.'), t('Find the sticker pack and check the rest of it.', 'Atrodu uzlīmju komplektu un apskatu pārējās.', 'Нахожу набор стикеров и смотрю остальные.'), t('I need to know the source.', 'Man jāzina avots.', 'Мне нужно знать источник.')),
      meme: role(t('Find the perfect sticker response.', 'Atrodu ideālo uzlīmi atbildei.', 'Нахожу идеальный стикер в ответ.'), t('Send a sticker that makes the previous one even funnier.', 'Nosūtu uzlīmi, kas iepriekšējo padara vēl smieklīgāku.', 'Отправляю стикер, который делает предыдущий ещё смешнее.'), t('This is my native language.', 'Šī ir mana dzimtā valoda.', 'Это мой родной язык.')),
      chaos: role(t('Announce that only stickers are allowed for the next hour.', 'Paziņoju, ka nākamo stundu drīkst sūtīt tikai uzlīmes.', 'Объявляю, что следующий час разрешены только стикеры.'), t('Start an unofficial competition for the weirdest sticker.', 'Sāku neoficiālas sacensības par dīvaināko uzlīmi.', 'Запускаю неофициальный конкурс на самый странный стикер.'), t('New rules, no consultation.', 'Jauni noteikumi, bez apspriešanas.', 'Новые правила, без обсуждения.'))
    })
  ];
  const ui = {
    brand: t('GameBites', 'GameBites', 'GameBites'),
    title: t('Who are you in the group chat?', 'Kas tu esi grupas čatā?', 'Кто ты в общем чате?'),
    subtitle: t("Seven familiar chat moments. Which character are you?", "Septiņas pazīstamas čata situācijas. Kurš tēls esi tu?", "Семь знакомых ситуаций. Кто ты среди друзей в чате?"),
    tag: t('THE GROUP CHAT TEST', 'GRUPAS ČATA TESTS', 'ТЕСТ ПРО ОБЩИЙ ЧАТ'),
    meta: t('7 situations', '7 situācijas', '7 ситуаций'),
    start: t('Find my chat persona', 'Noskaidrot savu čata tēlu', 'Узнать свой типаж'),
    introTitle: t('Every group chat has one of each.', 'Katrā grupas čatā ir šādi tēli.', 'В каждом чате есть свои персонажи.'),
    introText: t("Choose how you would react in each situation.", "Izvēlies, kā tu reaģētu katrā situācijā.", "Выбирай, как поступаешь в каждой ситуации."),
    friend: t('Your friend got:', 'Tava drauga rezultāts:', 'Результат твоего друга:'),
    question: t('What do you do?', 'Ko tu dari?', 'Что ты делаешь?'),
    situation: t('Situation', 'Situācija', 'Ситуация'),
    back: t('Back', 'Atpakaļ', 'Назад'),
    round: t("Your friend gets the same questions.", "Draugs saņems tos pašus jautājumus.", "Друг получит те же вопросы."),
    resultLabel: t('YOUR CHAT PERSONA', 'TAVS ČATA TĒLS', 'ТВОЙ ТИПАЖ'),
    tied: t("Also tied for first:", "Tikpat daudz punktu:", "Столько же баллов:"),
    share: t('Share my result', 'Dalīties ar rezultātu', 'Поделиться результатом'),
    challenge: t('Copy challenge link', 'Kopēt izaicinājuma saiti', 'Скопировать ссылку для друга'),
    retry: t('Replay this round', 'Atkārtot šo raundu', 'Пройти этот раунд снова'),
    newRound: t('New round', 'Jauns raunds', 'Новый раунд'),
    copied: t('Copied!', 'Nokopēts!', 'Скопировано!'),
    localShare: t("Open the game online to share a link.", "Lai nosūtītu saiti, atver spēli tiešsaistē.", "Чтобы отправить ссылку, открой игру онлайн."),
    shareText: t('I got {name}. Who are you in the group chat?', 'Mans rezultāts: {name}. Kas tu esi grupas čatā?', 'Мой результат: {name}. А кто ты в общем чате?'),
    shareFallback: t('Copy the text below to share it.', 'Nokopē tekstu zemāk, lai ar to dalītos.', 'Скопируй текст ниже, чтобы поделиться.'),
    close: t('Close', 'Aizvērt', 'Закрыть'),
    download: t('Save result image', 'Saglabāt rezultāta attēlu', 'Сохранить картинку'),
    imageError: t('Could not save the image in this browser.', 'Šajā pārlūkā neizdevās saglabāt attēlu.', 'Не удалось сохранить картинку в этом браузере.'),
    language: t('Language', 'Valoda', 'Язык'),
    from: t('Play the same round and compare your result.', 'Izspēlē to pašu raundu un salīdzini rezultātus.', 'Пройди тот же раунд и сравни результаты.')
  };
  const data = { roles, scenes, ui, languages: ['en','lv','ru'] };
  if (typeof module === 'object' && module.exports) module.exports = data;
  else root.ChatContent = data;
})(typeof globalThis !== 'undefined' ? globalThis : this);
