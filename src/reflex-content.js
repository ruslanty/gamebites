(function(root){
  'use strict';
  const t=(en,lv,ru)=>({en,lv,ru});
  root.ReflexContent={
    title:t('Reflex Rush','Reakcijas sprints','Спринт реакции'),subtitle:t('Wait for green. Beat the clock, not the signal.','Sagaidi zaļo signālu un reaģē pēc iespējas ātrāk.','Дождись зелёного сигнала и нажми как можно быстрее.'),
    intro:t('Ready for green?','Gatavs zaļajam signālam?','Готов к зелёному?'),rules:t('Five attempts. Tap only on green. Yellow is a trap.','Pieci mēģinājumi. Spied tikai pie zaļā signāla. Dzeltenais ir slazds.','Пять попыток. Нажимай только на зелёный. Жёлтый — ловушка.'),
    red:t('WAIT','GAIDI','ЖДИ'),yellow:t('HOLD','GAIDI','НЕ ЖМИ'),green:t('TAP!','SPIED!','ЖМИ!'),
    redHint:t('Not yet','Vēl ne','Ещё рано'),yellowHint:t('Not green','Vēl nav zaļš','Это не зелёный'),greenHint:t('Tap now','Spied tagad','Нажимай сейчас'),
    start:t('Start','Sākt','Начать'),next:t('Next attempt','Nākamais mēģinājums','Следующая попытка'),attempt:t('Attempt','Mēģinājums','Попытка'),
    hit:t('Nice reaction!','Laba reakcija!','Отличная реакция!'),early:t('Too early!','Par agru!','Слишком рано!'),trap:t('Caught by the trap!','Iekriti slazdā!','Попался на ловушку!'),timeout:t('Too late!','Par vēlu!','Слишком поздно!'),interrupted:t('Attempt interrupted','Mēģinājums pārtraukts','Попытка прервана'),
    result:t('Your reaction','Tava reakcija','Твоя реакция'),average:t('Average reaction','Vidējā reakcija','Среднее время'),best:t('Best reaction','Labākā reakcija','Лучшее время'),hits:t('Successful attempts','Veiksmīgi mēģinājumi','Успешные попытки'),errors:t('Missed attempts','Neveiksmīgi mēģinājumi','Неудачные попытки'),
    perfect:t('Five out of five!','Pieci no pieciem!','Пять из пяти!'),noHits:t('No successful attempts','Nav veiksmīgu mēģinājumu','Нет успешных попыток'),detail:t('Average and best use successful attempts only.','Vidējo un labāko laiku aprēķina no veiksmīgajiem mēģinājumiem.','Среднее и лучшее время учитывают только успешные попытки.'),
    review:t('Your attempts','Tavi mēģinājumi','Твои попытки'),download:t('Save image','Saglabāt attēlu','Сохранить картинку'),fresh:t('New round','Jauna kārta','Новый раунд'),again:t('Replay this round','Spēlēt šo kārtu vēlreiz','Пройти этот раунд снова'),copy:t('Copy challenge link','Kopēt izaicinājuma saiti','Скопировать ссылку для друга'),
    shareText:t('Reflex Rush: {avg}, {hits}/5 successful attempts. Can you beat me?','Reakcijas sprints: {avg}, {hits}/5 veiksmīgi mēģinājumi. Vai vari mani pārspēt?','Спринт реакции: {avg}, успешных попыток {hits}/5. Сможешь быстрее?'),shareNone:t('Reflex Rush: 0/5 successful attempts. Try this round!','Reakcijas sprints: 0/5 veiksmīgi mēģinājumi. Izmēģini šo kārtu!','Спринт реакции: 0/5 успешных попыток. Попробуй этот раунд!'),
    ms:t('ms','ms','мс'),allGames:t('All games','Visas spēles','Все игры'),language:t('Language','Valoda','Язык'),close:t('Close','Aizvērt','Закрыть'),imageError:t('Could not save the image. Try again.','Attēlu neizdevās saglabāt. Mēģini vēlreiz.','Не удалось сохранить картинку. Попробуй снова.'),invalid:t('This round link is invalid. A new round is ready.','Kārtas saite nav derīga. Jauna kārta ir gatava.','Ссылка на раунд недействительна. Готов новый раунд.')
  };
})(globalThis);
