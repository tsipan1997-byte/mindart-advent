// Topic tests. TESTS[level].g follows the grammar list of that level in core.js, .t follows its topics.
// Each question: [sentence, right answer, wrong, wrong, why]. Per topic: the first half is variant 1, the second half variant 2.
// Results store positions, so never reorder or delete questions that were already used; edit wording only.
MA.TESTS={1:{g:[
{r:'Минула дія, яка завершилась. Правильні дієслова + -ed, неправильні вчимо напамʼять. У питаннях і запереченнях did, а дієслово повертається в початкову форму.',q:[
['We ___ to Lviv last weekend.','went','go','goed','Go неправильне: go, went. Форми goed немає.'],
['___ you see Anna yesterday?','Did','Were','Do','Питання про минуле з дієсловом see будуємо з did.'],
['I ___ a new phone two days ago.','bought','buyed','buy','Buy неправильне: buy, bought.'],
['She didn’t ___ my message.','read','reads','to read','Після didn’t дієслово в початковій формі, без -s і без to.']]},
{r:'was / were + дієслово з -ing: що тривало в певний момент у минулому.',q:[
['I ___ TV when you called.','was watching','am watching','were watching','Дія тривала, коли подзвонили. З I вживаємо was.'],
['What ___ at 8 p.m. yesterday?','were you doing','are you doing','you were doing','У питанні were стоїть перед you.'],
['They ___ football when it started to rain.','were playing','was playing','are playing','З they вживаємо were, а дія тривала в минулому.'],
['She ___ when I came home, so I was very quiet.','was sleeping','is sleeping','were sleeping','З she вживаємо was + -ing.']]},
{r:'am / is / are + -ing: домовлена зустріч чи план, коли вже відомий час або місце.',q:[
['We ___ Tom for lunch tomorrow. He booked a table.','are meeting','meeting','met','План на завтра вже домовлений. Без are речення неповне.'],
['What ___ this evening?','are you doing','you are doing','did you do','У питанні are стоїть перед you.'],
['I ___ to Warsaw on Friday. I have a ticket.','am flying','flying','flew','Квиток уже є, тому am flying. Без am речення неповне.'],
['Olha ___ to the party on Saturday. She is busy.','isn’t coming','not coming','didn’t come','Заперечення: isn’t + -ing.']]},
{r:'am / is / are + going to + початкова форма: намір або те, що ось-ось станеться.',q:[
['I’m going to ___ a new job next year.','find','finding','found','Після going to дієслово в початковій формі.'],
['Look at those clouds! It ___ rain.','is going to','going to','is going','Потрібні всі частини: is + going to.'],
['She ___ study medicine. She decided last month.','is going to','goes to','is going','Рішення вже є: is going to + дієслово.'],
['___ you going to sell your car?','Are','Do','Will','У конструкції going to питання починаємо з are.']]},
{r:'will + початкова форма: рішення в момент розмови, обіцянка, прогноз.',q:[
['The phone is ringing. OK, I ___ it.','’ll answer','answered','’ll to answer','Рішення щойно зʼявилось. Після will немає to.'],
['I promise I ___ tell anyone.','won’t','don’t will','not will','Заперечення до will: won’t.'],
['Don’t worry, everything ___ fine.','will be','will','will is','Після will потрібна початкова форма, тут be.'],
['I’m cold. I ___ the window.','’ll close','’ll closing','’ll to close','Після will дієслово без to і без -ing.']]},
{r:'Короткі слова: -er, the -est. Довгі: more, the most. Винятки: good, better, the best; bad, worse, the worst.',q:[
['This bag is ___ than that one.','cheaper','more cheap','the cheapest','Cheap коротке слово, тому + -er.'],
['It was ___ day of my life!','the best','the better','the most good','Good, better, the best: найкращий з усіх.'],
['English is ___ than I thought.','more interesting','interestinger','the most interesting','Interesting довге слово, тому more.'],
['My cold is ___ today than yesterday.','worse','badder','more bad','Bad, worse, the worst.']]},
{r:'too стоїть перед прикметником (занадто), enough після прикметника (достатньо), але перед іменником.',q:[
['I can’t drink this tea. It’s ___.','too hot','hot enough','enough hot','Занадто гарячий: too + прикметник.'],
['He isn’t ___ to drive. He’s only fifteen.','old enough','enough old','too old','Enough стоїть після прикметника.'],
['We don’t have ___ for a taxi.','enough money','money too','too money','З іменником enough стоїть попереду.'],
['The jacket is ___. I need a bigger one.','too small','small enough','too much small','Занадто мала: too + прикметник, без much.']]},
{r:'many і a few для того, що рахуємо. much і a little для того, що не рахуємо. a lot of підходить до всього.',q:[
['How ___ water do you drink every day?','much','many','few','Water не рахуємо, тому much.'],
['I have ___ friends in London, maybe three or four.','a few','a little','much','Друзів рахуємо, тому a few.'],
['There aren’t ___ people here today.','many','much','a little','Людей рахуємо, тому many.'],
['Can I have ___ milk in my coffee, please?','a little','a few','many','Молоко не рахуємо, тому a little.']]},
{r:'some- у ствердженнях, any- у запереченнях і питаннях, no- вже містить «ні», тому друге not не потрібне.',q:[
['There’s ___ at the door. Can you open it?','somebody','anybody','something','Ствердження про людину: somebody.'],
['I didn’t buy ___ yesterday.','anything','nothing','something','Після didn’t вживаємо any-. Двох заперечень не буває.'],
['I can’t find my keys ___.','anywhere','nowhere','somewhere','Після can’t вживаємо any-, а про місце кажемо -where.'],
['___ came to the lesson. I was alone.','Nobody','Anybody','Somebody','Нікого не було: nobody, а дієслово без not.']]},
{r:'have / has + третя форма: досвід або результат зараз. ever у питаннях, never «ніколи», already «вже», just «щойно», yet у кінці питань і заперечень.',q:[
['Have you ever ___ sushi?','eaten','ate','eat','Потрібна третя форма: eat, ate, eaten.'],
['I haven’t finished my homework ___.','yet','already','ever','Ще не: yet у кінці заперечення.'],
['She has ___ been to Paris. It’s her dream.','never','ever','yet','Ще жодного разу не була: never.'],
['Do you want to see the film? No, thanks. I ___ it.','’ve already seen','’ve already saw','already have see','Have + already + третя форма: seen.']]},
{r:'must і have to: треба. don’t have to: не обовʼязково. mustn’t: заборонено. should: порада.',q:[
['You look tired. You ___ go to bed early.','should','should to','are should','Порада: should + дієслово без to.'],
['Tomorrow is Sunday, so I ___ get up early.','don’t have to','mustn’t','haven’t to','Не обовʼязково: don’t have to. Mustn’t означало б заборону.'],
['You ___ smoke here. It’s a hospital.','mustn’t','don’t have to','must','Заборона: mustn’t.'],
['My sister ___ wear a uniform at work.','has to','have to','must to','З she вживаємо has to. Після must немає to.']]},
{r:'could + початкова форма: ввічливе прохання або вміння в минулому. would like to: ввічливе «хочу».',q:[
['___ you help me with this bag, please?','Could','Are','Did','Ввічливе прохання: Could you…?'],
['I ___ swim when I was five.','could','can','could to','Уміння в минулому: could, без to.'],
['I’d like ___ a table for two, please.','to book','booking','book','Після would like дієслово з to.'],
['When she was three, she ___ read.','couldn’t','can’t','didn’t could','Не вміла в минулому: couldn’t.']]},
{r:'If + теперішній час, а в другій частині will. Після if не ставимо will.',q:[
['If it ___ tomorrow, we’ll stay at home.','rains','will rain','rain','Після if теперішній час, з it додаємо -s.'],
['If you study every day, you ___ the exam.','’ll pass','passed','passing','У другій частині результат: will + дієслово.'],
['I’ll call you if I ___ late.','am','will be','was','Після if теперішній час: am.'],
['If she ___ hurry, she’ll miss the train.','doesn’t','won’t','don’t','Після if теперішній час, з she вживаємо doesn’t.']]},
{r:'Як відбувається дія: прикметник + -ly. Винятки: good → well, fast → fast, hard → hard.',q:[
['She speaks English very ___.','well','good','goodly','Говорить як? Добре: well. Good описує предмет або людину.'],
['Please drive ___. The road is wet.','carefully','careful','carefuly','Їхати як? Careful + ly = carefully, з двома l.'],
['He runs very ___.','fast','fastly','quick','Fast не змінюється, форми fastly немає.'],
['The children played ___ in their room.','quietly','quiet','more quiet','Грали як? Quiet + ly.']]},
{r:'to після want, need, decide, hope, plan. -ing після enjoy, finish, mind, keep.',q:[
['I want ___ English fluently.','to speak','speaking','speak','Після want дієслово з to.'],
['Do you enjoy ___?','cooking','to cook','cook','Після enjoy дієслово з -ing.'],
['We decided ___ at home.','to stay','staying','stay','Після decide дієслово з to.'],
['Have you finished ___ that book?','reading','to read','read','Після finish дієслово з -ing.']]},
{r:'who про людей, which про речі, that підходить і до людей, і до речей.',q:[
['The woman ___ lives next door is a doctor.','who','which','she','Йдеться про людину: who.'],
['This is the phone ___ I bought last week.','that','who','what','Йдеться про річ: that або which. What тут не вживаємо.'],
['I have a friend ___ works in a bank.','who','which','he','Йдеться про людину: who.'],
['It’s a film ___ makes you happy.','which','who','what','Йдеться про річ: which або that.']]},
{r:'Дієслово + маленьке слово = нове значення. Вчимо разом, як одне слово.',q:[
['I usually ___ at seven and have a shower.','get up','get on','get off','Get up: вставати з ліжка.'],
['Can you help me? I’m ___ my glasses.','looking for','looking after','looking up','Look for: шукати. Look after: доглядати.'],
['It’s dark. Can you ___ the light, please?','turn on','turn off','turn down','Turn on: увімкнути.'],
['It’s warm in here. ___ your coat.','Take off','Take out','Put on','Take off: зняти одяг.']]}
],t:[
[['We stayed at a hotel near the ___ and swam every day.','beach','bridge','library','beach: пляж'],['I had a quiet weekend. I just ___ at home.','relaxed','travelled','arrived','relax: відпочивати']],
[['We need to show our ___ at the airport.','passports','plates','receipts','passport: паспорт'],['The train leaves from ___ 5.','platform','luggage','seat','platform: платформа']],
[['It’s too expensive. Is there a ___?','discount','queue','wallet','discount: знижка'],['Can I ___ by card?','pay','cost','spend','pay by card: платити карткою']],
[['Excuse me, can we have the ___, please? We’d like to pay.','bill','recipe','menu','bill: рахунок'],['For ___ I’d like ice cream.','dessert','starter','main course','dessert: десерт']],
[['I have a ___. I need some water and a quiet room.','headache','prescription','bandage','headache: головний біль'],['The doctor gave me a ___ for some medicine.','prescription','temperature','cough','prescription: рецепт від лікаря']],
[['She works in an office with ten ___.','colleagues','salaries','degrees','colleague: колега'],['He has a job ___ on Monday. He wants to work there.','interview','meal','homework','job interview: співбесіда']],
[['We ___ my mum’s birthday in a restaurant.','celebrated','congratulated','invited','celebrate: святкувати'],['Thank you for the ___! I love these earrings.','present','guest','candle','present: подарунок']],
[['He never says hello first. He’s quite ___.','shy','tall','generous','shy: сором’язливий'],['She always gives money to people who need it. She’s ___.','generous','lazy','slim','generous: щедрий']],
[['Our ___ upstairs play loud music at night.','neighbours','furniture','stairs','neighbour: сусід'],['We’re ___ to a new flat next month.','moving','renting','cleaning','move: переїжджати']],
[['Our team ___ the match 3–1. We were so happy!','won','lost','missed','win, won: перемогти'],['I go to the ___ three times a week to keep fit.','gym','cinema','bakery','gym: спортзал']],
[['Take an umbrella. It’s ___.','raining','sunny','dry','rain: дощ, іти (про дощ)'],['It’s minus ten and the lake is ___.','frozen','boiling','warm','frozen: замерзлий']],
[['My phone is dead. I need to ___ it.','charge','download','delete','charge: заряджати'],['I forgot my ___, so I can’t log in.','password','screen','keyboard','password: пароль']],
[['My ___ is to speak English without fear.','goal','habit','past','goal: ціль'],['I ___ to become a doctor one day.','hope','remember','forget','hope: сподіватися']]
],
read:[
{text:'Last month Kate moved from a small village to Manchester because she had a new job there. At first it was difficult. She didn’t know anybody, and her flat was too far from the office, so she spent two hours a day on the bus.\n\nThen her neighbour, Lucy, invited her to a running club in the park. Now Kate runs there every Saturday and has already made three friends. She still doesn’t like the noise in the city, but she isn’t going to go back. Next week she’s moving to a flat near her office.',q:[
['Why did Kate move to Manchester? ___','For work','To be near her friends','To join a running club','У тексті: because she had a new job there.'],
['How did Kate meet new people? ___','At a sports club','On the bus','At the office','Сусідка запросила її в біговий клуб: a running club.'],
['What is Kate going to do next week? ___','Change her flat','Go back to the village','Start a new job','Next week she’s moving to a flat near her office: переїжджає ближче до роботи.']]},
{text:'Dan is a cook in a busy restaurant in Bristol. He starts work at two in the afternoon and usually finishes at eleven, so he can’t see his friends in the evenings. Two years ago he was a taxi driver, but he didn’t enjoy sitting in a car all day.\n\nHe learned to cook from videos on the internet and then did a short course. The money in the restaurant isn’t better, but Dan is much happier now. He hopes to open a small café with his sister one day. If they find a good place, they’ll open it next summer.',q:[
['Why did Dan stop driving a taxi? ___','He didn’t like sitting all day','He wanted more money','He worked in the evenings','У тексті: he didn’t enjoy sitting in a car all day.'],
['How did Dan first learn to cook? ___','He watched videos','His sister taught him','He worked in a café','Спочатку відео в інтернеті, а вже потім короткий курс.'],
['What does Dan want to do in the future? ___','Have his own café','Move to another city','Become a taxi driver again','He hopes to open a small café with his sister.']]}],
listen:[
{src:'a2-1',text:'Hi Mark! How was your holiday?\nIt was great, thanks. We went to Spain for a week. We wanted to stay near the beach, but the hotels were too expensive, so we rented a small flat in the old town.\nNice! And how was the weather?\nNot very good, actually. It rained for three days! But we visited some museums and ate a lot of fish.\nAre you going to go back next year?\nNo, I think we’ll go to Italy. My wife has never been there.',q:[
['Where did Mark stay? ___','In a flat in the old town','In a hotel near the beach','In a flat near the beach','Готелі були задорогі: we rented a small flat in the old town.'],
['What was the weather like? ___','It rained for some days','It was sunny all week','It was too hot','It rained for three days.'],
['Why does Mark want to go to Italy? ___','His wife hasn’t been there','It’s cheaper than Spain','The food is better there','My wife has never been there: дружина там ще не була.']]},
{src:'a2-2',text:'Good morning, Green Street Health Centre.\nHello. I’d like to see Doctor Brown, please. I’ve had a bad cough since Sunday.\nI’m sorry, Doctor Brown isn’t working today. She can see you on Thursday at quarter past ten.\nHmm, I’m working on Thursday morning. Is there anything in the afternoon?\nYes, at twenty to four.\nThat’s perfect. Do I have to bring anything?\nJust your health card. And you should drink a lot of warm water.',q:[
['What is the woman’s problem? ___','She has a cough','She has a headache','She has a temperature','I’ve had a bad cough: сильний кашель.'],
['What time will she see the doctor? ___','3:40','10:15','4:20','Twenty to four це за двадцять четверта, 3:40.'],
['What does she have to bring? ___','Her health card','Some warm water','Money','Just your health card: тільки медичну картку.']]}],
// the same task every time, so the student can compare the recordings
voice:{task:['Tell me about your last weekend or holiday: where were you and what did you do?','What are your plans for the next month?'],
crit:['Говорить близько хвилини, паузи не заважають','Минуле і плани переважно в правильних часах','Вистачає слів, щоб розповісти свою історію','Вимову легко зрозуміти']}
}};
