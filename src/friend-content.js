/* Each family combines compatible context, question and one variant of each choice.
   The same generated choice IDs and variants are used in every locale. */
(function (root) {
  'use strict';
  const t = (en, lv, ru) => ({en,lv,ru});
  const family = (id, setups, prompts, choices, params = {}) => ({id,setups,prompts,choices,params});
  const families = [
    family('free-day', [
      t('Saturday plans fall through. The whole day is free.', 'Sestdienas plāni izjūk. Visa diena brīva.', 'Планы на субботу отменились. Весь день свободен.'),
      t('For once, there is absolutely nothing on the weekend calendar.', 'Šoreiz nedēļas nogales kalendārs ir pavisam tukšs.', 'В кои-то веки на выходные вообще ничего не запланировано.')
    ], [t('What sounds like the perfect day?', 'Kā izskatītos ideāla diena?', 'Как выглядит идеальный день?'), t('How should the day be spent?', 'Kā vislabāk pavadīt dienu?', 'Как лучше провести день?')], [
      [t('Stay home in pyjamas and watch a series.', 'Palikt mājās pidžamā un skatīties seriālu.', 'Остаться дома в пижаме и смотреть сериал.'), t('Sleep in, order food, ignore the clock.', 'Ilgi gulēt, pasūtīt ēdienu un neskatīties pulkstenī.', 'Выспаться, заказать еду и не смотреть на часы.')],
      [t('Message friends and meet up somewhere.', 'Uzrakstīt draugiem un kaut kur satikties.', 'Написать друзьям и где-нибудь встретиться.'), t('Get everyone together for an improvised evening.', 'Sarīkot spontānu vakaru kopā ar draugiem.', 'Спонтанно собрать друзей на вечер.')],
      [t('Go somewhere new without a plan.', 'Doties uz jaunu vietu bez plāna.', 'Поехать в новое место без плана.'), t('Find a new place to explore outside the city.', 'Atrast jaunu vietu, ko izpētīt ārpus pilsētas.', 'Найти новое место за городом.')],
      [t('Finally finish that personal project.', 'Beidzot pabeigt savu iesākto projektu.', 'Наконец доделать личный проект.'), t('Catch up on things that have been put off.', 'Izdarīt lietas, kas jau sen atliktas.', 'Разобраться с делами, которые давно откладывались.')]
    ]),
    family('windfall', [
      t('An unexpected bonus of €{amount} arrives.', 'Pēkšņi saņem {amount} € prēmiju.', 'Неожиданно получаешь премию — {amount} €.'),
      t('A forgotten refund of €{amount} lands in the account.', 'Kontā ienāk aizmirsta {amount} € atmaksa.', 'На счёт возвращаются {amount} €, о которых уже забыли.')
    ], [t('What happens to the money?', 'Kur paliek nauda?', 'Куда пойдут деньги?'), t('What is the first instinct?', 'Kāda ir pirmā doma?', 'Какая первая мысль?')], [
      [t('Save it for later.', 'Atlikt vēlākam laikam.', 'Отложить на будущее.'), t('Put it straight into savings.', 'Uzreiz ieskaitīt uzkrājumos.', 'Сразу отправить в накопления.')],
      [t('Buy something from the wishlist.', 'Nopirkt kaut ko no vēlmju saraksta.', 'Купить что-нибудь из списка желаний.'), t('Treat yourself to a long-awaited purchase.', 'Iepriecināt sevi ar sen kārotu pirkumu.', 'Порадовать себя давно желанной покупкой.')],
      [t('Spend it on a fun experience.', 'Iztērēt kādam aizraujošam piedzīvojumam.', 'Потратить на новые впечатления.'), t('Put it towards a little trip.', 'Atvēlēt nelielam ceļojumam.', 'Пустить на небольшое путешествие.')],
      [t('Treat someone close to a surprise.', 'Sarūpēt pārsteigumu kādam tuvam cilvēkam.', 'Устроить сюрприз близкому человеку.'), t('Take friends out for a treat.', 'Uzcienāt draugus ar kaut ko gardu.', 'Угостить друзей чем-нибудь вкусным.')]
    ], {amount:[30,50,80,100]}),
    family('restaurant', [
      t('There is a new restaurant nearby.', 'Tepat netālu atvērts jauns restorāns.', 'Неподалёку открылся новый ресторан.'), t('Everyone is ordering dinner from a place nobody has tried.', 'Visi pasūta vakariņas no vēl neizmēģinātas vietas.', 'Все заказывают ужин из нового ресторана.')
    ], [t('How is the food chosen?', 'Kā izvēlēties ēdienu?', 'Как выбрать еду?'),t('What is most likely to end up on the plate?', 'Kas, visticamāk, nonāks uz šķīvja?', 'Что, скорее всего, окажется на тарелке?')], [
      [t('The safest familiar dish.', 'Visdrošākais pazīstamais ēdiens.', 'Самое привычное и проверенное блюдо.'), t('Something similar to a usual favourite.', 'Kaut kas līdzīgs ierastajam mīļākajam ēdienam.', 'Что-то похожее на любимое блюдо.')],
      [t('The strangest thing on the menu.', 'Visneparastākais ēdiens ēdienkartē.', 'Самое странное блюдо в меню.'), t('Something never tasted before.', 'Kaut kas vēl nekad negaršots.', 'Что-нибудь, чего никогда не пробовал.')],
      [t('Whatever has the best reviews.', 'Tas, kam ir labākās atsauksmes.', 'То, у чего лучшие отзывы.'), t('The most popular item on the menu.', 'Populārākais ēdiens ēdienkartē.', 'Самое популярное блюдо в меню.')],
      [t('A little of everything to share.', 'Pa drusciņai no visa, lai dalītos.', 'Всего понемногу, чтобы поделиться.'), t('Let someone else pick and split the dishes.', 'Ļaut kādam citam izvēlēties un dalīties ar ēdieniem.', 'Пусть кто-нибудь другой выберет, а блюда поделим.')]
    ]),
    family('late-friend', [
      t('A friend texts: “Running {minutes} minutes late.”', 'Draugs raksta: «Kavēšu {minutes} minūtes.»', 'Друг пишет: «Опоздаю на {minutes} мин.»'), t('The meeting time arrives, followed by a message: “Another {minutes} minutes!”', 'Pienāk tikšanās laiks un ziņa: «Vēl {minutes} minūtes!»', 'Наступает время встречи, а следом приходит сообщение: «Ещё {minutes} мин!»')
    ], [t('What is the reaction?', 'Kāda ir reakcija?', 'Какая реакция?'),t('What happens next?', 'Kas notiek tālāk?', 'Что дальше?')], [
      [t('No problem. There is time for a coffee.', 'Nekādu problēmu. Ir laiks kafijai.', 'Ничего страшного. Есть время на кофе.'), t('Find a seat and relax while waiting.', 'Atrast vietu, kur apsēsties un mierīgi pagaidīt.', 'Найти, где присесть, и спокойно подождать.')],
      [t('Send a dramatic “I have aged ten years” meme.', 'Nosūtīt dramatisku mēmi: «Esmu novecojis par desmit gadiem.»', 'Отправить мем «Я постарел на десять лет».'), t('Start joking about charging a late fee.', 'Pajokot par kavējuma naudu.', 'Начать шутить про штраф за опоздание.')],
      [t('Ask for an honest arrival time.', 'Pajautāt, cikos tiešām būs klāt.', 'Уточнить, во сколько друг реально приедет.'), t('Check whether the plan needs to change.', 'Noskaidrot, vai jāmaina plāns.', 'Проверить, не придётся ли менять планы.')],
      [t('Go do something else and meet later.', 'Doties savās darīšanās un satikties vēlāk.', 'Заняться своими делами и встретиться позже.'), t('Suggest rescheduling if waiting is inconvenient.', 'Ierosināt pārcelt tikšanos, ja gaidīt nav ērti.', 'Предложить перенести встречу, если ждать неудобно.')]
    ], {minutes:[15,20,30,45]}),
    family('travel', [
      t('A three-day holiday is suddenly possible.', 'Pēkšņi rodas iespēja trīs dienas atpūsties.', 'Вдруг появляется возможность отдохнуть три дня.'), t('The group has a free weekend and wants to get away.', 'Draugiem ir brīva nedēļas nogale, un gribas kaut kur aizbraukt.', 'У всех свободные выходные, и хочется куда-нибудь уехать.')
    ], [t('Which getaway wins?', 'Kurš atpūtas variants uzvar?', 'Какой вариант отдыха выбрать?'),t('What would be the ideal destination?', 'Kāds būtu ideāls galamērķis?', 'Куда лучше отправиться?')], [
      [t('A quiet cabin in nature.', 'Klusa mājiņa dabā.', 'Тихий домик на природе.'), t('Somewhere by a lake, far from crowds.', 'Kaut kur pie ezera, prom no pūļiem.', 'Куда-нибудь к озеру, подальше от толпы.')],
      [t('A city full of cafés and museums.', 'Pilsēta ar kafejnīcām un muzejiem.', 'Город с кафе и музеями.'), t('Explore the streets of an unfamiliar city.', 'Izstaigāt nepazīstamas pilsētas ielas.', 'Исследовать улицы незнакомого города.')],
      [t('A beach and absolutely no schedule.', 'Pludmale un nekādu plānu.', 'Пляж и никакого расписания.'), t('A comfortable hotel with nothing to do.', 'Ērta viesnīca, kur nekas nav jādara.', 'Уютный отель, где ничего не надо делать.')],
      [t('A road trip with spontaneous stops.', 'Izbrauciens ar neplānotām pieturām.', 'Поездка на машине со спонтанными остановками.'), t('An active trip with a new adventure every day.', 'Aktīvs ceļojums ar jaunu piedzīvojumu katru dienu.', 'Активная поездка с новым приключением каждый день.')]
    ]),
    family('gift', [
      t('Your birthday is coming up, and a friend wants to buy you a gift.', 'Tuvojas tava dzimšanas diena, un draugs grib tev nopirkt dāvanu.', 'Скоро твой день рождения, и друг хочет купить тебе подарок.'),t('A friend wants to pick a surprise gift.', 'Draugs vēlas sarūpēt pārsteiguma dāvanu.', 'Друг хочет выбрать подарок-сюрприз.')
    ], [t('Which gift would be most welcome?', 'Kura dāvana visvairāk iepriecinātu?', 'Какой подарок больше всего порадует?'),t('What is the best kind of surprise?', 'Kāds pārsteigums būtu vislabākais?', 'Какой сюрприз будет лучшим?')], [
      [t('Something practical to use every day.', 'Kaut kas praktisks ikdienai.', 'Что-нибудь практичное для повседневной жизни.'), t('An upgrade to something already used often.', 'Labāka versija kādai bieži lietotai lietai.', 'Улучшенная версия вещи, которой часто пользуешься.')],
      [t('A personal gift with an inside joke.', 'Personiska dāvana ar tikai savējiem saprotamu joku.', 'Личный подарок с шуткой для своих.'), t('Something handmade with a story behind it.', 'Pašdarināta lieta ar savu stāstu.', 'Что-то сделанное своими руками и со своей историей.')],
      [t('Tickets to an experience together.', 'Biļetes uz kopīgu pasākumu.', 'Билеты на мероприятие, куда можно сходить вместе.'), t('A surprise day out together.', 'Kopīgs pārsteiguma izbrauciens.', 'Неожиданное совместное приключение.')],
      [t('A gift card to choose something later.', 'Dāvanu karte, lai vēlāk izvēlētos pašam.', 'Подарочная карта, чтобы выбрать что-нибудь потом.'), t('Something from a wishlist, no guessing needed.', 'Kaut kas no vēlmju saraksta, bez minēšanas.', 'Что-нибудь из списка желаний, без угадываний.')]
    ]),
    family('phone', [
      t('The phone will be unavailable for {hours} hours.', 'Telefons nebūs pieejams {hours} stundas.', 'Телефон будет недоступен на {hours} ч.'),t('There is no internet for the next {hours} hours.', 'Nākamās {hours} stundas nebūs interneta.', 'Ближайшие {hours} ч. не будет интернета.')
    ], [t('What would be missed the most?', 'Kā pietrūktu visvairāk?', 'Чего будет не хватать больше всего?'),t('What is the biggest inconvenience?', 'Kas būtu visneērtākais?', 'В чём главное неудобство?')], [
      [t('Messaging friends and checking the chat.', 'Sarakste ar draugiem un čata pārbaudīšana.', 'Переписка с друзьями и проверка чата.'), t('Sending random things to friends.', 'Iespēja nosūtīt draugiem dažādus niekus.', 'Возможность отправлять друзьям всякую ерунду.')],
      [t('Music, videos and entertainment.', 'Mūzika, video un izklaide.', 'Музыка, видео и развлечения.'), t('Having a quick source of entertainment.', 'Iespēja ātri atrast kādu izklaidi.', 'Возможность быстро себя развлечь.')],
      [t('Maps, searches and handy apps.', 'Kartes, meklēšana un noderīgas lietotnes.', 'Карты, поиск и полезные приложения.'), t('Looking something up whenever needed.', 'Iespēja uzreiz atrast vajadzīgo informāciju.', 'Возможность в любой момент что-нибудь узнать.')],
      [t('Nothing much. Enjoy the break.', 'Nekā īpaša. Izbaudīt atpūtu.', 'Особо ничего. Можно отдохнуть.'), t('Honestly, the peace would be welcome.', 'Patiesībā klusums būtu patīkams.', 'Вообще-то тишина будет только в радость.')]
    ], {hours:[3,6,12]}),
    family('movie', [
      t('It is movie night, and everyone is too indecisive to pick.', 'Filmu vakars, bet neviens nespēj izvēlēties filmu.', 'Вечер кино, но никто не может определиться с фильмом.'), t('A free evening and a streaming service full of choices.', 'Brīvs vakars un straumēšanas platformā simtiem filmu.', 'Свободный вечер и сотни фильмов в онлайн-кинотеатре.')
    ], [t('Which film would win?', 'Kura filma uzvarētu?', 'Какой фильм победит?'), t('What is the go-to genre?', 'Kuram žanram dot priekšroku?', 'Какой жанр выбрать?')], [
      [t('A comedy, preferably an old favourite.', 'Komēdija, vēlams kāda sena mīļākā filma.', 'Комедия, желательно старая любимая.'), t('Something silly that guarantees a laugh.', 'Kaut kas muļķīgs, par ko kārtīgi izsmieties.', 'Что-нибудь глупое, но гарантированно смешное.')],
      [t('A thriller with a clever twist.', 'Trilleris ar negaidītu sižeta pavērsienu.', 'Триллер с неожиданным поворотом.'), t('A mystery that keeps everyone guessing.', 'Detektīvfilma, kur jāmin, kas notiks tālāk.', 'Детектив, где до конца неясно, кто виноват.')],
      [t('A fantasy or science-fiction adventure.', 'Fantāzijas vai zinātniskās fantastikas piedzīvojums.', 'Фэнтези или научная фантастика.'), t('A big action film with an imaginary world.', 'Spraiga piedzīvojumu filma izdomātā pasaulē.', 'Зрелищное приключение в вымышленном мире.')],
      [t('A thoughtful drama with real feelings.', 'Pārdomu pilna drāma ar īstām emocijām.', 'Душевная драма с настоящими эмоциями.'), t('Something moving that stays in the mind.', 'Kaut kas aizkustinošs, ko ilgi atcerēties.', 'Что-то трогательное, о чём потом долго думаешь.')]
    ]),
    family('bad-day', [
      t('Nothing has gone to plan today.', 'Šodien nekas nav izdevies pēc plāna.', 'Сегодня всё пошло не по плану.'),t('It has been a long, exhausting day.', 'Aizvadīta gara, nogurdinoša diena.', 'Выдался долгий, выматывающий день.')
    ], [t('What helps most?', 'Kas palīdz visvairāk?', 'Что помогает больше всего?'),t('What is the best way to recharge?', 'Kā vislabāk atgūt spēkus?', 'Как лучше всего восстановить силы?')], [
      [t('Talk it through with someone close.', 'Izrunāties ar kādu tuvu cilvēku.', 'Выговориться близкому человеку.'), t('Call a friend who always understands.', 'Piezvanīt draugam, kurš vienmēr saprot.', 'Позвонить другу, который всегда понимает.')],
      [t('Be alone somewhere quiet.', 'Pabūt vienatnē klusā vietā.', 'Побыть в одиночестве и тишине.'), t('Turn off notifications and get some rest.', 'Izslēgt paziņojumus un atpūsties.', 'Выключить уведомления и отдохнуть.')],
      [t('Go for a walk and clear the head.', 'Iziet pastaigā, lai izvēdinātu galvu.', 'Прогуляться и проветрить голову.'), t('Move around or do a workout.', 'Izkustēties vai patrenēties.', 'Подвигаться или потренироваться.')],
      [t('Comfort food and something funny to watch.', 'Mīļākais ēdiens un kaut kas smieklīgs, ko skatīties.', 'Любимая еда и смешное видео.'), t('Make a favourite snack and watch silly videos.', 'Pagatavot mīļāko uzkodu un skatīties jautrus video.', 'Приготовить любимую закуску и смотреть смешные видео.')]
    ]),
    family('party', [
      t('A friend brings everyone to a party full of strangers.', 'Draugs aizved uz ballīti, kur gandrīz neviens nav pazīstams.', 'Друг приводит на вечеринку, где почти все незнакомые.'),t('At a birthday party, most of the guests have never met.', 'Dzimšanas dienas ballītē lielākā daļa viesu vēl nav pazīstami.', 'На дне рождения большинство гостей незнакомы друг с другом.')
    ], [t('What happens in the first half hour?', 'Kas notiek pirmajā pusstundā?', 'Что происходит в первые полчаса?'),t('What is the natural move?', 'Kā rīkoties visdabiskāk?', 'Какое поведение самое естественное?')], [
      [t('Stick with the person who invited everyone.', 'Turēties pie cilvēka, kurš uzaicināja.', 'Держаться рядом с тем, кто пригласил.'), t('Find a familiar face and stay nearby.', 'Atrast pazīstamu seju un palikt tuvumā.', 'Найти знакомого и держаться рядом.')],
      [t('Introduce yourself and meet new people.', 'Iepazīstināt ar sevi un iepazīt jaunus cilvēkus.', 'Представиться и знакомиться с новыми людьми.'), t('Start a conversation with whoever is nearby.', 'Uzsākt sarunu ar kādu blakus.', 'Завязать разговор с тем, кто рядом.')],
      [t('Find one interesting person for a long chat.', 'Atrast vienu interesantu sarunbiedru ilgai sarunai.', 'Найти одного интересного собеседника надолго.'), t('Find a small group having an interesting conversation.', 'Atrast nelielu kompāniju ar interesantu sarunu.', 'Найти небольшую компанию с интересной беседой.')],
      [t('Look for the snacks and wait for the mood to warm up.', 'Atrast uzkodas un pagaidīt, līdz gaisotne kļūst brīvāka.', 'Найти закуски и подождать, пока атмосфера станет душевнее.'), t('Explore the place and quietly observe the scene.', 'Apskatīt vietu un mierīgi pavērot notiekošo.', 'Осмотреться и спокойно понаблюдать за происходящим.')]
    ]),
    family('morning', [
      t('There is an extra {minutes} minutes before the day starts.', 'Pirms dienas sākuma ir vēl {minutes} brīvas minūtes.', 'С утра есть ещё {minutes} минут свободного времени.'),t('The alarm is off, and the morning is not rushed for once.', 'Modinātājs izslēgts, un šorīt nekur nav jāsteidzas.', 'Будильник выключен, и сегодня утром некуда спешить.')
    ], [t('How does the morning begin?', 'Kā sākas rīts?', 'Как начинается утро?'),t('What is the most tempting thing to do?', 'Ko visvairāk gribas darīt?', 'Что хочется сделать больше всего?')], [
      [t('Stay in bed a little longer.', 'Vēl mazliet palikt gultā.', 'Ещё немного поваляться в кровати.'), t('Go right back to sleep.', 'Atkal aizmigt.', 'Снова уснуть.')],
      [t('Make a good breakfast and coffee or tea.', 'Pagatavot labas brokastis un kafiju vai tēju.', 'Приготовить вкусный завтрак и кофе или чай.'), t('Enjoy a slow breakfast without a phone.', 'Nesteidzīgi pabrokastot bez telefona.', 'Неспешно позавтракать без телефона.')],
      [t('Check messages and scroll a little.', 'Pārbaudīt ziņas un mazliet paritināt plūsmu.', 'Проверить сообщения и полистать ленту.'), t('See what is new online.', 'Apskatīt, kas jauns internetā.', 'Посмотреть, что нового в интернете.')],
      [t('Get up and do something productive.', 'Celties un izdarīt ko lietderīgu.', 'Встать и сделать что-нибудь полезное.'), t('Make a start on the day’s tasks.', 'Ķerties pie dienas darbiem.', 'Заняться делами заранее.')]
    ], {minutes:[20,30,45]}),
    family('photo', [
      t('Someone takes an unexpectedly funny photo at a meetup.', 'Tikšanās laikā kāds uzņem negaidīti smieklīgu fotogrāfiju.', 'На встрече кто-то делает неожиданно смешную фотографию.'),t('A group photo turns out rather chaotic.', 'Kopbilde sanāk diezgan haotiska.', 'Общая фотография получается довольно хаотичной.')
    ], [t('What should happen to the picture?', 'Ko darīt ar fotogrāfiju?', 'Что делать с фотографией?'),t('What is the first reaction?', 'Kāda ir pirmā reakcija?', 'Какая первая реакция?')], [
      [t('Keep it as a private memory.', 'Saglabāt to kā privātu atmiņu.', 'Сохранить её на память для себя.'), t('Save it to the photo album and move on.', 'Saglabāt fotoalbumā un turpināt iesākto.', 'Сохранить в фотоальбом и забыть.')],
      [t('Ask the others and share it in the group.', 'Pajautāt pārējiem un ielikt grupas čatā.', 'Спросить остальных и отправить в общий чат.'), t('Send it to everyone who was there, with their approval.', 'Ar pārējo piekrišanu nosūtīt visiem, kas tur bija.', 'С согласия остальных отправить всем, кто был там.')],
      [t('Suggest taking another, better photo.', 'Ierosināt uzņemt vēl vienu, labāku bildi.', 'Предложить сделать ещё один, более удачный кадр.'), t('Try a different pose and take a new picture.', 'Izmēģināt citu pozu un uzņemt jaunu bildi.', 'Попробовать другую позу и сделать новый снимок.')],
      [t('Suggest turning it into a sticker, if everyone agrees.', 'Ierosināt izveidot uzlīmi, ja visi piekrīt.', 'Предложить сделать стикер, если все согласны.'), t('Think of a ridiculous caption for it.', 'Izdomāt bildei smieklīgu parakstu.', 'Придумать для неё нелепую подпись.')]
    ]),
    family('hobby', [
      t('There is time to try a new hobby for a month.', 'Ir laiks mēnesi izmēģināt jaunu vaļasprieku.', 'Появился свободный месяц, чтобы попробовать новое хобби.'),t('A friend suggests learning something new together.', 'Draugs iesaka kopā apgūt kaut ko jaunu.', 'Друг предлагает вместе научиться чему-нибудь новому.')
    ], [t('What sounds most interesting?', 'Kas šķiet visinteresantākais?', 'Что звучит интереснее всего?'),t('Which activity would be the first pick?', 'Kuru nodarbi izvēlēties vispirms?', 'Что попробовать в первую очередь?')], [
      [t('Something creative: drawing or pottery.', 'Kaut ko radošu: zīmēšanu vai keramiku.', 'Что-то творческое: рисование или керамику.'), t('Photography or making something by hand.', 'Fotografēšanu vai rokdarbus.', 'Фотографию или рукоделие.')],
      [t('A new sport or dance style.', 'Jaunu sporta veidu vai deju stilu.', 'Новый вид спорта или танцев.'), t('An activity involving movement and a challenge.', 'Nodarbi ar kustībām un izaicinājumu.', 'Что-нибудь активное, чтобы испытать себя.')],
      [t('A language or a technical skill.', 'Valodu vai tehniskas prasmes.', 'Язык или технический навык.'), t('Learn a useful skill from scratch.', 'No nulles apgūt noderīgu prasmi.', 'С нуля освоить полезный навык.')],
      [t('Cooking something new every week.', 'Katru nedēļu gatavot ko jaunu.', 'Каждую неделю готовить что-нибудь новое.'), t('Learn to make really good desserts.', 'Iemācīties gatavot tiešām labus desertus.', 'Научиться готовить действительно классные десерты.')]
    ]),
    family('rain', [
      t('Outdoor plans are cancelled because of heavy rain.', 'Stipra lietus dēļ āra plāni atcelti.', 'Планы на улице отменились из-за сильного дождя.'), t('The weather ruins a planned afternoon outside.', 'Laikapstākļi izjauc plānoto pēcpusdienu ārā.', 'Погода сорвала планы на свежем воздухе.')
    ], [t('What is the backup plan?', 'Kāds ir rezerves plāns?', 'Какой план Б?'),t('How should the afternoon be rescued?', 'Kā izglābt pēcpusdienu?', 'Как спасти день?')], [
      [t('Go home and enjoy the rain from indoors.', 'Doties mājās un baudīt lietu no siltas istabas.', 'Поехать домой и наслаждаться дождём из окна.'), t('Make it a cosy afternoon at home.', 'Sarīkot mājīgu pēcpusdienu mājās.', 'Устроить уютный день дома.')],
      [t('Find a nearby café and chat for hours.', 'Atrast tuvāko kafejnīcu un stundām sarunāties.', 'Найти кафе поблизости и болтать часами.'), t('Turn it into a long lunch with friends.', 'Pārvērst to garās pusdienās ar draugiem.', 'Устроить долгий обед с друзьями.')],
      [t('Find a museum, cinema or indoor activity.', 'Atrast muzeju, kinoteātri vai kādu nodarbi telpās.', 'Найти музей, кинотеатр или занятие под крышей.'), t('Look up an interesting indoor alternative.', 'Sameklēt interesantu izklaidi telpās.', 'Найти, чем заняться в помещении.')],
      [t('Grab an umbrella and go anyway, if it is safe.', 'Paņemt lietussargu un tomēr doties ārā, ja tas ir droši.', 'Взять зонт и всё-таки пойти, если это безопасно.'), t('Wait for the worst of the rain to pass, then head out.', 'Pagaidīt, līdz stiprākais lietus pāriet, un tad doties ārā.', 'Переждать самый сильный дождь и всё-таки выйти.')]
    ])
  ];
  const ui = {
    title:t('How well do your friends know you?','Cik labi draugi tevi pazīst?','Насколько хорошо тебя знают друзья?'),
    tag:t('FRIEND CHALLENGE','IZAICINĀJUMS DRAUGAM','ВЫЗОВ ДРУГУ'),
    subtitle:t('Seven questions about you. Can your friends guess all seven?','Septiņi jautājumi par tevi. Vai draugi uzminēs visas atbildes?','Семь вопросов о тебе. Кто из друзей угадает все семь?'),
    steps1:t('Answer seven questions about yourself.','Atbildi uz septiņiem jautājumiem par sevi.','Ответь на семь вопросов о себе.'),
    steps2: t("Send the link to a friend.", "Nosūti saiti draugam.", "Отправь ссылку другу."),
    steps3: t("Your friend guesses your answers and sends back their result.", "Draugs min tavas atbildes un atsūta rezultātu.", "Друг угадывает твои ответы и присылает результат."),
    create: t("Create my quiz", "Izveidot savu testu", "Создать свой тест"),
    inviteTitle: t("Can you guess their answers?", "Vai vari uzminēt drauga atbildes?", "Угадаешь ответы друга?"),
    inviteDesc: t("Your friend has answered seven questions. See how many you can guess.", "Draugs jau atbildējis uz septiņiem jautājumiem. Uzmini pēc iespējas vairāk atbilžu.", "Друг уже ответил на семь вопросов. Попробуй угадать все семь."),
    guess:t('Start guessing','Sākt minēt','Начать угадывать'),
    ownMode:t('About you','Par tevi','О тебе'), guessMode:t('About your friend','Par draugu','О друге'),
    ownPrompt: t("Choose your answer.", "Izvēlies savu atbildi.", "Выбери свой ответ."),
    guessPrompt: t("What would your friend choose?", "Ko izvēlētos tavs draugs?", "Что выбрал бы твой друг?"),
    back:t('Back','Atpakaļ','Назад'), sameRound:t('Your friend gets the same questions.','Draugs saņems tos pašus jautājumus.','Друг получит те же вопросы.'), privateHint:t('Answers stay hidden in the game until the end.','Spēlē atbildes atklāj tikai beigās.','В игре ответы откроются только в конце.'),
    ready:t('Your challenge is ready!','Tavs izaicinājums ir gatavs!','Твой тест готов!'),
    readyDesc: t("Send the link and see how many answers your friend guesses.", "Nosūti saiti un uzzini, cik atbilžu draugs uzminēs.", "Отправь ссылку другу и узнай, сколько ответов он угадает."),
    send: t("Send to a friend", "Nosūtīt draugam", "Отправить другу"),
    copy:t('Copy link','Kopēt saiti','Скопировать ссылку'),
    localTest: t("Play as a friend on this device", "Spēlēt kā draugam šajā ierīcē", "Сыграть за друга на этом устройстве"),
    localNote: t("To send a link, open the game online.", "Lai nosūtītu saiti, atver spēli tiešsaistē.", "Чтобы отправить ссылку, открой игру онлайн."),
    privacy: t("Anyone with the link can read the answers.", "Atbildes var izlasīt ikviens, kam ir saite.", "Ответы доступны всем, у кого есть ссылка."),
    copied:t('Link copied.','Saite nokopēta.','Ссылка скопирована.'),
    manual:t('Copy this link','Nokopē šo saiti','Скопируй эту ссылку'),close:t('Close','Aizvērt','Закрыть'),
    localShare:t('Open the hosted site to share links.','Atver publicēto vietni, lai dalītos ar saitēm.','Открой опубликованный сайт, чтобы делиться ссылками.'),
    resultLabel: t("Quiz result", "Testa rezultāts", "Результат теста"),
    correct:t('answers matched','sakrita atbildes','совпадений'),
    lowTitle:t('Plot twist!','Negaidīts pavērsiens!','Вот это поворот!'), lowDesc: t("Time to compare notes!", "Laiks salīdzināt atbildes!", "Самое время обсудить ответы!"),
    midTitle:t('Pretty close!','Gandrīz!','Почти телепатия!'),midDesc: t("Some matches, some surprises.", "Dažas sakritības, daži pārsteigumi.", "Есть совпадения, есть сюрпризы."),
    highTitle: t("On the same wavelength!", "Uz viena viļņa!", "На одной волне!"),highDesc: t("You guessed most of the answers!", "Tu uzminēji lielāko daļu atbilžu!", "Большинство ответов угадано!"),
    review:t('All seven answers','Visas septiņas atbildes','Все семь ответов'),actual: t("Original answer", "Testa autora atbilde", "Ответ автора"),prediction:t('Guess','Minējums','Догадка'),
    sendResult:t('Send the result back','Nosūtīt rezultātu atpakaļ','Отправить результат другу'),download:t('Save result image','Saglabāt rezultāta attēlu','Сохранить картинку'),
    imageError:t('Could not save the image.','Attēlu neizdevās saglabāt.','Не удалось сохранить картинку.'),
    returned: t("Completed quiz", "Pabeigts tests", "Пройденный тест"),
    newChallenge: t("Create my own quiz", "Izveidot savu testu", "Создать свой тест"),
    edit:t('Edit my answers','Labot savas atbildes','Изменить свои ответы'),
    invalid: t("This link does not open a quiz. Ask for a new link or create your own quiz.", "Šī saite neatver testu. Palūdz jaunu saiti vai izveido savu testu.", "Тест по этой ссылке не открывается. Попроси новую ссылку или создай свой тест."),
    same:t('Matched','Sakrita','Совпало'),different:t('Different','Atšķīrās','Не совпало'),
    language:t('Language','Valoda','Язык')
  };
  const api={families,ui,languages:['en','lv','ru']};
  if(typeof module==='object'&&module.exports) module.exports=api; else root.FriendContent=api;
})(typeof globalThis!=='undefined'?globalThis:this);
