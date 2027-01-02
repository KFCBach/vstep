// Classroom lessons, in teaching order for each skill. All texts and questions are written for this site: never paste in real exam material.
// A question is [question, right answer, wrong, wrong, wrong]; each answer is "text | why it is right or wrong".
// The right answer always comes first here; the page shuffles the answers. [A] to [D] answers keep their order.
// Lessons whose id starts with l- are Listening: each text is the script of audio/<id>-<n>.mp3, where 0 is the example. Change a text, and its recording must be made again.
// Lessons whose id starts with r- are Reading, w- (letters) and e- (essays) are Writing, s- are Speaking, and g- are Grammar.
// A Writing lesson has a question and a model answer as its example, then a task and a checklist. With a taskLabel the task is a short exercise that is not handed in.
// A Speaking lesson has the same layout as a Writing lesson. It always has a taskLabel, with the time to prepare and speak, because recordings cannot be handed in.
// Learners' progress is stored by id: never change or reuse an id. **Two stars** make bold text.
window.LESSONS = [
{id: 'r-format', band: 'B1', title: 'How the Reading paper works',
seen: `The format comes from the published exam specification. The routine is study advice.`,
learn: `The VSTEP.3-5 Reading paper has **4 passages** and **40 questions**, 10 for each passage. You have **60 minutes**, and that includes the time to transfer your answers. The four passages have about 1,900 to 2,050 words in total.

Every question has four options and one right answer. There are no True/False/Not Given questions and no gaps to fill.

The passages usually get harder: the first is around B1 and the last is around C1. The same paper is used for everyone, so a learner who needs B1 does not have to answer every C1 question.`,
steps: [`Look through the passage for about a minute to see what it is about.`, `Answer the questions that point to one place first: detail, word meaning and reference.`, `Leave whole-passage questions, such as main idea, until you know the text.`, `If a question takes more than two minutes, choose your best answer, mark it and move on.`, `Never leave a blank. Keep a list of your mistakes: the question type, and why the wrong option looked right.`],
traps: [`Reading every word slowly before looking at a question.`, `Spending five minutes on one hard question and losing three easy ones later.`, `Forgetting that answer transfer is inside the 60 minutes on a paper test.`],
example: {text: `Minh has 9 minutes left. He has finished passages 1 to 3. In passage 4 he has answered three questions. The next one asks what the writer suggests in a long, difficult paragraph. After it come two questions about word meaning.`,
q: [`What should Minh do next?`, `Choose a best answer, mark it, and do the two word questions | He protects two easier marks and can come back.`, `Stay on the hard question until he is sure | It may cost him all the marks that follow.`, `Go back to passage 1 and check everything he has done | He still has new questions to answer.`, `Leave all the difficult questions blank | A guess can be right; a blank cannot.`],
think: `There are seven questions left and nine minutes. Each question is worth the same, so the quick ones come first.`},
practice: [
{text: `Three students talk about the test.

**An:** I read each passage twice before I look at the questions.

**Bao:** I look through the passage quickly, then find the place for each question.

**Chi:** I do passage 4 first because it is the hardest and I want to finish it while I am fresh. I need B1.`, qs: [
[`Whose method uses the time best?`, `Bao’s | A quick look, then a search for each answer, avoids reading everything twice.`, `An’s | Reading about 2,000 words twice leaves too little time for 40 questions.`, `Chi’s | A B1 learner should collect the easier marks first.`, `An’s and Chi’s | Both spend time where it brings few marks.`],
[`Why is Chi’s plan a problem for a B1 target?`, `The easier marks may be lost if time runs out | Passages 1 and 2 hold most of the marks a B1 learner can win.`, `Passage 4 is worth fewer marks | Every question is worth the same.`, `The passages must be done in order | You may choose your own order.`, `Passage 4 has more questions than the others | Each passage has 10 questions.`],
[`How many questions are there in the whole paper?`, `40 | Four passages with 10 questions each.`, `35 | That is the Listening paper.`, `60 | That is the number of minutes.`, `10 | That is the number for one passage.`]]},
{text: `**Notes from a study group**

On a paper test, answers go on a separate answer sheet. Lan wrote her answers in the question book and planned to copy them at the end. When the 60 minutes finished, she had copied only 22.

Next time she copied her answers after each passage. She also marked four questions she was not sure about and guessed them, instead of leaving them empty.`, qs: [
[`What did Lan forget the first time?`, `Copying answers is part of the 60 minutes | The time ended while she was still copying.`, `She could not write in the question book | The notes do not say this was the problem.`, `She needed 22 right answers to pass | 22 is the number she had copied.`, `There were extra minutes at the end | There were none, and that is why she lost answers.`],
[`Which change saved most of her marks?`, `Copying after each passage | Her finished answers were now safely on the sheet.`, `Reading more slowly | The notes do not mention it.`, `Answering fewer questions | She answered more, because she guessed four.`, `Starting with the last passage | Nothing is said about order.`],
[`Why did she guess the four hard questions?`, `A guess may win a mark, but an empty answer cannot | With four options, a guess still has a chance.`, `Hard questions give more marks than the easy ones do | All questions count the same.`, `She had to finish early | The notes do not say so.`, `She knew the answers | She was not sure about them.`]]}]},

{id: 'r-skim', band: 'B1', title: 'Skimming: get the big idea fast',
seen: `A skill you need for main idea, title and purpose questions.`,
learn: `**Skimming** means reading quickly to find the topic and the general point. You do not read every sentence.

Writers usually put the most important information in the same places: the title, the first paragraph, the **first sentence of each paragraph**, and the ending. In a paragraph, check the **last sentence** too. Words that repeat through the text also show the topic, and they help when neither sentence gives the main point.

Skim for one or two minutes. Then say in one short sentence: “This text is about … and it says that …”`,
steps: [`Read the title and the first two sentences.`, `Read the first sentence of each other paragraph.`, `Read the last sentence.`, `Notice which nouns come again and again.`, `Say the topic and the point in one sentence.`],
traps: [`Stopping at a word you do not know.`, `Thinking the first example is the topic.`, `Reading at normal speed and calling it skimming.`],
example: {text: `**Small shops, new customers**

Many small shops in the town are changing the way they sell. Ten years ago, almost all their customers walked in from the street.

Today, a large part of their business comes from phone messages. Mrs Hoa, for example, sells noodles to offices three kilometres away.

The change is not free, however. Shop owners now pay for delivery and spend hours answering messages.`,
q: [`What is the text about?`, `How small shops now sell in a new way | The title, both openings and the ending all talk about this change.`, `How Mrs Hoa makes noodles | She is only an example in one paragraph.`, `Why offices order lunch | Offices appear once.`, `How shops can save money on delivery | The text only says delivery costs money.`],
think: `First sentences: “shops are changing the way they sell”, “today, business comes from messages”, “the change is not free”. The repeated ideas are shops, sell and change.`},
practice: [
{text: `**A library without silence**

For most of its history, the city library had one rule: be quiet. Visitors who spoke were asked to leave.

Now the ground floor is full of noise. Children listen to stories, students work in groups, and once a month a local band plays.

The librarians say the new rooms have brought back people who had not visited for years. Readers who want silence can still find it on the third floor.`, qs: [
[`What is the text mainly about?`, `A library that has become more open and lively | The old rule, the new noise and the result all belong to this change.`, `A band that plays in a library | The band is one small example.`, `The history of reading in the city | Only the first line looks back, and it is about one rule.`, `Rules for students who want to work in groups | No rules for groups are given.`],
[`Which sentence helps you most when you skim?`, `Now the ground floor is full of noise. | It opens a paragraph and shows the change.`, `Children listen to stories. | This is one detail.`, `Visitors who spoke were asked to leave. | This only explains the old rule.`, `Once a month a local band plays. | This is another detail.`],
[`What general point does the ending make?`, `The change has worked, and quiet readers still have a place | Both last sentences together say this.`, `The library should be silent again | Nobody says this.`, `The third floor is now closed because of the noise below | It is open for quiet reading.`, `Few people use the new rooms | The new rooms brought people back.`]]},
{text: `**Walking to school**

In Long Hai, more parents are letting their children walk to school again. The village has built a path beside the main road.

The path has done more than improve safety. Teachers say that pupils arrive more awake, and the traffic outside the gate has almost disappeared.

Some families still prefer motorbikes on rainy days. Even so, the village plans to build a second path next year.`, qs: [
[`What is the topic of the text?`, `A path that helps children walk to school | The path is in every paragraph.`, `Accidents on the main road to the school | Safety is mentioned, but no accident is described.`, `Motorbikes in the rainy season | This is one detail near the end.`, `How teachers wake up tired pupils | Pupils are more awake because they walk.`],
[`What is the writer’s general point?`, `The path has brought several good results | Safety, awake pupils and less traffic are all results.`, `The path cost too much | Cost is never mentioned.`, `Children should walk only on dry days | Some families choose this, but it is not the point.`, `The village has too many roads | The text does not say so.`],
[`Which word group shows the topic best?`, `path, walk, school | These come back through the whole text.`, `rainy, motorbikes, families | They appear only in the last paragraph.`, `teachers, gate, awake | They belong to one paragraph.`, `year, village, second | They do not show what the text is about.`]]}]},

{id: 'r-scan', band: 'B1', title: 'Scanning: find the place fast',
seen: `A skill you need for detail, NOT/EXCEPT and word questions.`,
learn: `**Scanning** means moving your eyes quickly over the text to find one thing. You already do it when you look for your name on a list.

First decide **what you are looking for**. Names, numbers, dates and words with capital letters are easy to see. If the question has none of these, choose its most unusual word, and remember that the text may use a different word with the same meaning.

When you find the place, stop scanning. **Read that sentence and the ones before and after it** carefully.`,
steps: [`Underline one or two key words in the question.`, `Think of other words the text might use.`, `Move your eyes down the text. Do not read.`, `Stop at a match and read two or three sentences around it.`, `If it does not answer the question, keep scanning: the same word may come again.`],
traps: [`Choosing the first number or name you see.`, `Looking only for the exact word in the question.`, `Finding the right place but not reading the next sentence.`],
example: {text: `The museum opened in 1994 in a former post office. It moved to its present building in 2008, after a fire damaged the old one. In 2015 it added a garden, and since 2019 entry has been free for children.`,
q: [`When did the museum move?`, `2008 | “It moved to its present building in 2008.”`, `1994 | This is when it opened.`, `2015 | This is when it added a garden.`, `2019 | This is when entry became free for children.`],
think: `Key word: move. There are four dates, so the date alone is not enough. Find “moved” and read the date beside it.`},
practice: [
{text: `**Community sports centre**

The centre is open from 6 a.m. to 9 p.m. on weekdays and from 7 a.m. to 6 p.m. at weekends. The swimming pool closes one hour earlier than the rest of the building.

Adults pay 40,000 dong for a visit. Students pay 25,000 dong if they show a card, and children under six go in free.

Lessons must be booked at least two days before. To cancel, call the front desk; messages sent by email are read only on Mondays.`, qs: [
[`What time does the pool close on Saturday?`, `5 p.m. | The building closes at 6 p.m. at weekends, and the pool one hour earlier.`, `6 p.m. | This is when the building closes.`, `8 p.m. | This is the pool on a weekday.`, `9 p.m. | This is the building on a weekday.`],
[`How much does a student without a card pay?`, `40,000 dong | The lower price is only for students who show a card.`, `25,000 dong | This price needs a card.`, `Nothing | Only children under six go in free.`, `65,000 dong | This adds two prices together.`],
[`How should you cancel a lesson on Thursday?`, `Call the front desk | The text says “To cancel, call the front desk”.`, `Send an email | Emails are read only on Mondays.`, `Go to the pool | The pool is not connected with cancelling.`, `Wait two days | Two days is the time for booking.`]]},
{text: `**Four people, four journeys**

Tuan cycles to the hospital, where he works nights as a nurse. The ride takes him 15 minutes.

Ngoc takes two buses to her office. She leaves at 6.40 and uses the 50 minutes to read.

Phuc used to drive, but since he moved nearer to his restaurant in May he has walked.

Diem teaches at home three days a week. On the other two, a colleague gives her a lift.`, qs: [
[`Who travels on foot?`, `Phuc | “Since he moved … he has walked” means he goes on foot.`, `Tuan | He goes by bicycle.`, `Ngoc | She takes two buses.`, `Diem | She travels in a colleague’s vehicle.`],
[`How long is Ngoc’s journey?`, `50 minutes | She “uses the 50 minutes to read” on the buses.`, `15 minutes | This is Tuan’s ride.`, `40 minutes | 6.40 is the time she leaves.`, `Two hours | Two is the number of buses.`],
[`How often does Diem travel to work?`, `Two days a week | She teaches at home on three days and travels “on the other two”.`, `Three days a week | On these days she teaches at home.`, `Every day | She works at home on some days.`, `Every night | Tuan works nights.`]]}]},

{id: 'r-paraphrase', band: 'B1', title: 'Spot the same meaning in other words',
seen: `A skill you need for almost every question type.`,
learn: `The right option rarely repeats the words of the passage. It says the same thing **in other words**. This is called a paraphrase.

Writers paraphrase in a few common ways: a **synonym** (buy → purchase), an **opposite with “not”** (cheap → not expensive), a **general word** (bus and train → public transport), a **different form of the word** (she sings beautifully → she is a beautiful singer), an **active or passive** verb (a storm damaged the roof → the roof was damaged by a storm), or a **turned-round link** (the road was closed because it flooded → the road flooded, so it was closed). Hard questions use two or three of these together.

So do not match words. Match **meaning**. An option that copies many words from the passage may be wrong.`,
steps: [`Read the sentence in the passage.`, `Say it again in your own simple words.`, `Look for the option with the same idea.`, `Check every part: who, what, when, how much.`],
traps: [`Same words, different meaning.`, `Nearly the same, but one part has changed: “some” has become “all”.`, `Rejecting the right option because its words look new.`],
example: {text: `**The clinic no longer accepts patients without an appointment.**`,
q: [`Which option has the same meaning?`, `Patients now have to book before they come | “No longer … without an appointment” means that now you must book.`, `The clinic no longer accepts patients | It does accept them, if they have an appointment.`, `Patients can come at any time | This was the old rule.`, `The clinic has never needed appointments | “No longer” shows that the rule has changed.`],
think: `In simple words: before, you could just walk in; now you must book. The second option copies the most words, but it leaves out the important part.`},
practice: [
{text: `**1.** Few of the visitors stayed until the end of the concert.

**2.** The river is too dirty to swim in.

**3.** Had it not been for her aunt’s help, Vy would have left school at fifteen.`, qs: [
[`Sentence 1 means that …`, `most visitors left before the concert finished | “Few stayed” means that most did not stay.`, `a few visitors came to the concert | It is about how many stayed, not how many came.`, `all the visitors left before the end | “Few” is a small number, not zero.`, `the concert ended early | The visitors left early, not the music.`],
[`Sentence 2 means that …`, `the water is not clean enough for swimming | “Too dirty to” is the same as “not clean enough for”.`, `people swim in the dirty river | “Too … to” says that you cannot.`, `the river is becoming dirtier | No change is described.`, `swimming in the river has made it dirty | This turns the idea around.`],
[`Sentence 3 means that …`, `Vy stayed at school because her aunt helped her | The help was real, so leaving did not happen.`, `Vy left school at fifteen to help her aunt | “Would have left” shows it did not happen.`, `Vy’s aunt did not help her | “Had it not been for” means the help did exist.`, `Vy helped her aunt at school | The help came from the aunt.`]]},
{text: `Mr Dung’s bakery sells out by nine every morning. He could bake more, but he prefers to keep the business small. “If I grew, I would have to hire strangers,” he says. His two sons do most of the heavy work now, although Mr Dung still tastes every new recipe himself.`, qs: [
[`“Sells out by nine” means that by nine o’clock …`, `there is no bread left | To sell out is to sell everything.`, `the bakery opens | The bread is already sold by then.`, `he sells bread outside | “Out” here means finished.`, `he sells nine kinds of bread | Nine is a time.`],
[`What does the text say about the size of the business?`, `He does not want it to get bigger | “Prefers to keep the business small” has the same meaning.`, `He cannot make it bigger | He could bake more.`, `He has hired strangers so that it can grow | He does not want strangers.`, `It is smaller than it used to be | No change in size is mentioned.`],
[`What does Mr Dung still do?`, `He tries each new recipe | “Tastes every new recipe himself” has the same meaning.`, `Most of the heavy work | His sons do this now.`, `He writes recipes for his sons | The text says only that he tastes them.`, `He tastes the bread every morning | He tastes new recipes; every morning is about selling out.`]]}]},

{id: 'r-detail', band: 'B1', title: 'Detail questions',
seen: `Named in the exam specification, and the most common type in the sample paper on Dong Thap University’s site.`,
learn: `A detail question asks for one fact: who, what, where, when, why or how. The answer is **written in the passage**, usually in other words.

Typical questions: “According to paragraph 2, …”, “Why did …?”, “What is true of …?”, “It is stated in paragraph 3 that …”

Read the question **before** you look for the answer. The fact is usually in one small part of the text, so you do not need to read everything again.

If the question names a paragraph, stay in that paragraph. If it does not, scan for a name, a number or an unusual word. The questions often follow the order of the text, so look after the place where you found the last answer.`,
steps: [`Underline the key words and the question word.`, `Find the place.`, `Read the sentence, and one before and one after.`, `Answer in your own words.`, `Choose the option with that meaning.`],
traps: [`Same words, wrong meaning.`, `A true fact about the **wrong person, time or reason**.`, `Something extra that the text never says.`],
example: {text: `Hanh joined the cooking course because her sister had already paid for it and then fell ill. At first she found the lessons dull. After a month, however, she was practising every evening.`,
q: [`Why did Hanh join the course?`, `Her sister could not take the place she had paid for | The sister paid, then fell ill, so the place was free.`, `She wanted to learn to cook for her sick sister | The illness is true, but this reason is not in the text.`, `She practised every evening | This came later, and it is not a reason.`, `She thought cooking was dull | This was how she felt about the first lessons.`],
think: `The question word is “why”. Find “because”. The reason has two parts: paid, and fell ill. The other options use real words from the text, but not to answer “why”.`},
practice: [
{text: `When the old bridge at Tan Phu was closed for repairs, Khoa started a small ferry. He borrowed a boat from his uncle and charged each passenger 3,000 dong. In the first week he carried only schoolchildren, whose parents worried about the long road around the lake.

By the end of the month, farmers were using the ferry too. They found that vegetables arrived fresher because the trip took ten minutes instead of an hour. When the bridge opened again, Khoa expected to stop. The farmers asked him to continue, and he now runs two boats.`, qs: [
[`Where did Khoa get his first boat?`, `From a member of his family | He borrowed it from his uncle.`, `From the farmers | They were customers.`, `From a school | Schoolchildren were passengers.`, `He bought it with 3,000 dong | That was the price of one trip.`],
[`Why did the farmers like the ferry?`, `Their goods reached the market in better condition | Vegetables arrived fresher after a shorter trip.`, `It was cheaper than driving across the bridge | The text does not compare prices.`, `They were worried about their children | Worried parents of schoolchildren were the first customers.`, `It ran for an hour | An hour was the length of the road trip.`],
[`What happened after the bridge opened again?`, `The ferry service grew | He continued, and now has two boats.`, `Khoa stopped his service | He expected to stop, but did not.`, `The farmers bought a boat | They only asked him to continue.`, `Only schoolchildren used the ferry | This was true in the first week.`]]},
{text: `The night market in Phuoc An began with six food stalls beside the bus station. The owners wanted to sell to travellers who arrived late, when the restaurants had closed. Local people came as well, mostly to meet friends.

Two years later the town moved the market to the riverside. There was more space, and noise no longer disturbed the families who lived near the station. Some stall owners complained that fewer travellers found them. In answer, the town put up signs and lights along the road from the station.`, qs: [
[`Who did the first stall owners want as customers?`, `People who reached the town late | They wanted travellers who arrived late.`, `Restaurant owners | The restaurants were closed at that time.`, `Families who lived near the station | Those families were disturbed by the noise.`, `Local groups of friends | They came too, but they were not the plan.`],
[`What was one reason for moving the market?`, `People living nearby were disturbed | Noise had disturbed families near the station.`, `The bus station closed | The station is still there; the signs start from it.`, `Travellers asked for a river view | Nobody asked for this.`, `The stalls had become too expensive | Cost is not mentioned.`],
[`What did the town do about the stall owners’ complaint?`, `It made the way to the market easier to find | Signs and lights guide people from the station.`, `It moved the market back | The market stayed by the river.`, `It gave the owners more space | More space came with the move, before the complaint.`, `It asked the buses to stop at the river | Nothing is said about bus stops.`]]}]},

{id: 'r-not', band: 'B1', title: 'NOT and EXCEPT questions',
seen: `Seen in the sample paper on Dong Thap University’s site. It is a kind of detail question.`,
learn: `These questions turn the task around. **Three options are true**, and you choose the one that is false or not in the text.

Typical questions: “All of the following are true EXCEPT …”, “Which of these is NOT mentioned?” A rarer form uses LEAST: “Which is LEAST likely?” There, choose the option the text supports least.

You are checking four facts, so this type takes longer. The four facts may be in different sentences or paragraphs. Do not trust your memory: **find each one**.`,
steps: [`Circle NOT, EXCEPT or LEAST.`, `Take the first option and look for it in the text.`, `If the text says it, put a tick beside it.`, `Do the same for the others.`, `Choose the option without a tick.`],
traps: [`Forgetting NOT, and choosing the first true option.`, `Choosing something you know is true in real life but the text does not say.`, `Missing a small change, such as “some” in the text and “all” in the option.`],
example: {text: `The guest house has eight rooms, all with a fan. Breakfast is included, and bicycles can be rented at the desk. Guests may use the kitchen after 5 p.m.`,
q: [`All of the following are true of the guest house EXCEPT that`, `guests can use bicycles for free | Bicycles are rented, so guests pay.`, `every room has a fan | “All with a fan.”`, `the price includes breakfast | “Breakfast is included.”`, `guests can cook in the evening | They may use the kitchen after 5 p.m.`],
think: `Tick fan, tick breakfast, tick kitchen in the evening. Bicycles are mentioned, but “rented” is not “free”. No tick, so this is the answer.`},
practice: [
{text: `Every spring, volunteers count the birds in Tram Lake park. They work in pairs, starting before sunrise, because birds are most active then. Each pair walks a fixed path and writes down every bird it sees or hears.

No special training is needed, but new volunteers walk with someone experienced. The park lends them binoculars and gives everyone breakfast. The results are sent to a university, where scientists compare them with earlier years.`, qs: [
[`Which of the following is NOT true of the volunteers?`, `They need training before they can join | “No special training is needed.”`, `They work with a partner | They work in pairs.`, `They begin very early | They start before sunrise.`, `They record birds that they only hear | They write down every bird they see or hear.`],
[`All of the following are provided by the park EXCEPT`, `transport to the lake | The text says nothing about transport.`, `binoculars | The park lends them.`, `a morning meal | It gives everyone breakfast.`, `an experienced partner for beginners | New volunteers walk with someone experienced.`],
[`What is NOT mentioned about the count?`, `How many birds were seen last year | Earlier years are compared, but no number is given.`, `When it takes place | It is every spring.`, `Who uses the results of the count | Scientists at a university use them.`, `Why it starts early | Birds are most active then.`]]},
{text: `Bamboo has been used in building for thousands of years. It grows quickly: some kinds can be cut after three to five years, while many trees need several decades. It is light, so workers can carry it without machines, and it bends in strong wind without breaking.

It also has weak points. Untreated bamboo is damaged by insects and by water, and its round shape makes joints difficult. Builders today often treat it and use metal parts at the joints. As a result, modern bamboo houses can last for many years.`, qs: [
[`All of the following are given as advantages of bamboo EXCEPT that it`, `costs less than wood | Price is not mentioned. It may be true in real life, but the text does not say it.`, `is ready to use sooner than many trees | Some kinds are ready in three to five years.`, `can be moved by hand | Workers can carry it without machines.`, `survives strong wind | It bends without breaking.`],
[`Which is NOT described as a problem with bamboo?`, `It is too heavy for workers | It is light, so this is the opposite of the text.`, `Insects can harm it | Untreated bamboo is damaged by insects.`, `Pieces are hard to join | Its round shape makes joints difficult.`, `Water can spoil it | Untreated bamboo is damaged by water.`],
[`According to the text, modern builders do all of the following EXCEPT`, `use only the youngest bamboo | The age is about when it can be cut; this is not stated.`, `treat the bamboo | They often treat it.`, `use metal at the joints | They use metal parts there.`, `build houses that last | Modern bamboo houses can last for many years.`]]}]},

{id: 'r-context', band: 'B1', title: 'Word meaning in context',
seen: `Named in the exam specification, and the second most common type in the sample paper on Dong Thap University’s site.`,
learn: `The question marks a word and asks which option is **closest in meaning**, or which could **best replace** it. You do not need to know the word. The sentences around it give clues.

Look for six kinds of clue: a **definition** (“is called”, “means”, “which is”), **punctuation** (an explanation after a comma or dash, or in brackets), an **example** (“such as”), the **same idea again** in other words, a **contrast** (“but”, “while”, “unlike”), and a **result** (“so”, “as a result”). Start with the sentence itself, then try the one or two sentences on each side.

Word parts help too: un- and in- often mean “not”, re- often means “again”, -less means “without”. Be careful with common words. In the exam they often have their **less common meaning**, for example “a **novel** idea” means a new idea.`,
steps: [`Cover the options.`, `Read the whole sentence, and the ones before and after.`, `Is the word a noun, verb or adjective? Is it positive or negative?`, `Say your own word for the space.`, `Try each option in the sentence and choose the closest.`],
traps: [`The most common dictionary meaning, when it does not fit here.`, `A word that looks or sounds similar.`, `A word on the same topic with a different meaning.`],
example: {text: `The first model was **bulky**, but the new one fits easily in a shirt pocket.`,
q: [`The word “bulky” is closest in meaning to`, `large | “But” shows a contrast with something that fits in a pocket.`, `expensive | Price is not in the sentence.`, `broken | A broken model is not the opposite of a small one.`, `modern | The first model is older, not modern.`],
think: `“But” shows a contrast. The new one is small, so the old one was big. My own word: big. The closest option is “large”.`},
practice: [
{text: `The village school had **scarce** resources: one computer for two hundred pupils and only a few books. Even so, Ms Thao was **determined** to teach science. She collected bottles, wires and old batteries, and turned them into equipment for simple experiments. Visitors were surprised that such **modest** tools could hold the children’s attention for hours.`, qs: [
[`The word “scarce” is closest in meaning to`, `limited | One computer for two hundred pupils is very little.`, `modern | The equipment was old and simple.`, `scary | It looks similar but has a different meaning.`, `free | Cost is not mentioned.`],
[`The word “determined” is closest in meaning to`, `not willing to give up | “Even so” shows that she continued in spite of the problems.`, `asked | Nobody asked her.`, `afraid | She acted with energy.`, `able to choose | “Determine” can mean “decide”, but here it describes a strong wish.`],
[`The word “modest” is closest in meaning to`, `simple | The tools were bottles, wires and old batteries.`, `shy | This is the common meaning for a person, but tools are not shy.`, `dangerous | No danger is mentioned.`, `modern | It looks similar, but the tools were old things.`]]},
{text: `When the factory closed, many people predicted that the town would **decline**. Some families did leave. Others, however, saw an opportunity. Empty buildings were cheap, so artists **converted** them into studios and cafés. Within five years, visitors were coming at weekends, and the town had **recovered** much of its former energy.`, qs: [
[`The word “decline” is closest in meaning to`, `become weaker | People expected a bad result after the closing.`, `say no | This is another meaning of “decline”, but a town cannot refuse here.`, `grow | This is the opposite of what people expected.`, `move away | Families moved, not the town.`],
[`The word “converted” is closest in meaning to`, `changed | Empty buildings became studios and cafés.`, `sold | The artists used the buildings themselves.`, `covered | It looks similar but does not fit “into studios”.`, `returned | Nothing was given back.`],
[`The word “recovered” is closest in meaning to`, `got back | The town had energy before, lost it, and has it again.`, `hidden | “Covered” may suggest this, but “re-” gives the idea of “again”.`, `lost | This is the opposite.`, `saved money | The sentence is about energy.`]]}]},

{id: 'r-reference', band: 'B1', title: 'Reference: it, they, this, these',
seen: `Seen in the sample paper on Dong Thap University’s site, and in the fuller specification reported by researchers.`,
learn: `Writers use short words so they do not have to repeat themselves: **it, they, them, his, who, one, this, these changes**. The question asks what the word points to.

Usually the answer is **before** the word, in the same sentence or the one before. Check two things: does the **number** match (it = one, they = more than one), and does the **meaning** work?

“This” alone often points to a **whole idea**, not one noun: “The road flooded. **This** delayed the buses.” Here “this” is the flooding.`,
steps: [`Singular or plural? Person, thing or idea?`, `Look back one or two sentences and list the possible nouns.`, `Put each one in place of the word.`, `Read the sentence again. Which one makes sense?`],
traps: [`Choosing the **nearest** noun without checking the meaning.`, `Choosing a noun with the right number but the wrong sense.`, `Choosing one noun when “this” means the whole idea.`],
example: {text: `The farmers gave the students some seeds and showed **them** how to plant a garden.`,
q: [`The word “them” refers to`, `the students | The farmers showed the students how to plant.`, `the farmers | They did the showing.`, `the seeds | You cannot show seeds how to plant.`, `the gardens | The word comes later, and there is only one garden.`],
think: `“Them” is plural. Possible nouns: farmers, students, seeds. The nearest is “seeds”, but “showed the seeds how to plant” makes no sense.`},
practice: [
{text: `Honey bees tell each other where to find food by dancing. When a bee returns to the hive, **it** moves in a pattern that shows the direction of the flowers. Other bees follow the dancer closely and then fly out to look for **them**. In bad weather, fewer bees leave the hive, and **this** can reduce the amount of honey.`, qs: [
[`The word “it” refers to`, `the bee that has come back | A returning bee moves in a pattern.`, `the hive | It is the nearest noun, but a hive does not dance.`, `the food | Food does not move in a pattern.`, `the pattern in the hive | The pattern is what “it” makes.`],
[`The word “them” refers to`, `the flowers | The bees fly out to find the flowers.`, `the other bees | They are the ones who look.`, `the dancers | The bees leave the dancer and fly out.`, `the hives | They fly out of the hive.`],
[`The word “this” refers to the fact that`, `fewer bees go out | This whole idea leads to less honey.`, `honey is reduced | This is the result, not the cause.`, `bees dance in the hive | This was described earlier and does not reduce honey.`, `the flowers are far away | The text does not say so.`]]},
{text: `My grandmother kept two notebooks. In the first she wrote recipes, and in **the other** she wrote what guests had said about each dish. When relatives asked for her secrets, she gave them the recipes freely but hid the second book. My mother found it only after the house was sold. **She** read it in one night. Some of the comments were unkind, and **these** were the pages my grandmother had marked most often.`, qs: [
[`“The other” refers to`, `the notebook with guests’ comments | One notebook had recipes; the second had what guests said.`, `the notebook with recipes | This was the first.`, `another dish | The sentence counts notebooks.`, `the notebook that a guest had written | The guests spoke; nobody wrote in a guest.`],
[`The word “She” refers to`, `the writer’s mother | She found the book and then read it.`, `the grandmother | She wrote the book; the reading came after it was found.`, `a relative who asked for recipes | Relatives appear earlier and are plural.`, `a guest | No guest found the book.`],
[`The word “these” refers to the pages with`, `unkind comments | “Some of the comments were unkind, and these …”`, `recipes | The recipes were in the first book.`, `family secrets | The relatives asked for cooking secrets, but this is not what was marked.`, `kind comments | The sentence before says “unkind”.`]]}]},

{id: 'r-main', band: 'B1', title: 'Main idea and best title',
seen: `Main idea is named in the exam specification and appears in the sample paper on Dong Thap University’s site. “Best title” was seen on practice sites and in a published B1 course book.`,
learn: `This question usually asks about the **whole passage**. “What is the passage mainly about?” and “Which title is best?” need the same skill.

It can also ask about **one paragraph**: “What is the main point of paragraph 2?” Then read that paragraph’s first and last sentences, and choose the option that covers all of that paragraph, not the whole text.

The main idea is **topic + point**. The topic is “school uniforms”; the point is “they save families money but limit choice”.

For the whole passage, a good answer covers **every paragraph**. A wrong answer is often true, but it covers only one part. Answer this question **last**, because the other questions help you understand the text.`,
steps: [`Write two or three words for each paragraph.`, `Ask what joins them.`, `Say topic + point in one sentence.`, `Test each option: is it too small, too big, or not in the text?`],
traps: [`**Too narrow:** a true detail from one paragraph.`, `**Too broad:** a huge subject for a short text.`, `A title that sounds attractive but is not supported.`],
example: {text: `Tea was once drunk mainly at home in the town. Then young people began opening tea shops with music and free internet.

Older residents complained at first. Now many of them meet there every morning, and three generations can often be seen at one table.`,
q: [`Which is the best title?`, `How tea shops brought a town together | It covers the new shops and the result for all ages.`, `The history of tea | Too broad: the text is about one town.`, `Why older people complained about music | Too narrow: this is one sentence.`, `Free internet for everyone | Too narrow, and it is not the point.`],
think: `Paragraph 1: new tea shops. Paragraph 2: older people now come too. What joins them: the shops changed how people meet.`},
practice: [
{text: `Most people think of deserts as empty. In fact, they are full of life that is easy to miss. Many animals spend the day underground, where it is cooler, and come out only at night.

Plants have their own methods. Some have long roots that reach deep water. Others live as seeds for years and grow within days of rain.

These solutions interest engineers. Buildings that stay cool without electricity have been designed by copying the underground homes of desert animals.`, qs: [
[`What is the passage mainly about?`, `How living things survive in deserts, and what we can learn | It covers animals, plants and engineers.`, `Why desert animals come out at night | Too narrow: only part of the first paragraph.`, `The weather in different parts of the world | Too broad, and not in the text.`, `How to build cool houses for people who live in the desert | The text says buildings copy ideas from deserts, and only at the end.`],
[`Which title is best?`, `The hidden skills of desert life | “Hidden” fits “easy to miss”, and “skills” covers plants, animals and copied ideas.`, `Empty lands | The text says the opposite.`, `Plants with long roots | Too narrow.`, `Electricity in modern buildings | One small detail at the end.`],
[`What does the second paragraph add?`, `It shows that plants also have ways to survive | It begins “Plants have their own methods”.`, `It explains why rain is rare | It says only that seeds grow after rain.`, `It gives a reason to visit deserts | No visit is suggested.`, `It says that plants are more important than animals | No comparison is made.`]]},
{text: `When Ha moved abroad, she planned to forget her old job as a tailor. She studied accounting and found work in an office.

One winter a neighbour asked her to repair a coat. Then another came, and another. In the evenings, her kitchen filled with clothes and conversation. Her English, which had stayed weak at the office, improved quickly.

Two years ago she left accounting and opened a shop. She earns slightly less, she says, but she knows the name of everyone on the street.`, qs: [
[`What is the main idea of the story?`, `An old skill gave Ha friends and a new life | Repairing clothes joins every paragraph after the first.`, `Accounting is a poor choice of job | She left it, but the text does not judge the job.`, `Ha’s English was weak at the office | True, but too narrow.`, `Life abroad is difficult for everyone | Too broad: this is one person’s story.`],
[`Which title is best?`, `The tailor who found her street | It joins her old skill and the people she came to know.`, `How to repair a winter coat | The text gives no instructions.`, `Earning more money abroad | She earns slightly less.`, `Learning English in an office | Her English improved at home, not at the office.`],
[`Which sentence is closest to the main point?`, `She earns slightly less, but she knows the name of everyone on the street. | It shows what she gained and what it cost.`, `She studied accounting and found work in an office. | This is only the start of the story.`, `One winter a neighbour asked her to repair a coat, then another came, and another. | This is one event that starts the change.`, `She planned to forget her old job as a tailor. | The story shows the opposite happening.`]]}]},

{id: 'r-notices', band: 'B1', title: `Notices, leaflets and timetables`,
seen: `Finding facts in everyday texts is part of the B1 level description in a published course book. The two sample papers we studied use longer passages; this is a first step for detail questions.`,
learn: `You do not read a notice from the first word to the last. You **look for one thing**: a time, a price, a rule or a place.

Look at the **layout** first. Headings, bold words, numbers and lines tell you where each kind of information is.

Then find the **small words that change the rule**: “only”, “except”, “unless”, “until”, “at least”, “from”.

Notices leave words out. “Closed Mondays” means “We are closed on Mondays”.`,
steps: [`Read the question and decide what you need: a time, a price, a rule.`, `Jump to the right heading or line.`, `Read that line slowly, with its small words.`, `Check the rest for an exception.`],
traps: [`Stopping before the line that says “except”.`, `Using the adult price for a child, or the weekday time for Sunday.`, `Mixing up “until” and “from”.`],
example: {text: `**RIVERSIDE POOL**

**Open:** Monday to Friday 6.30–21.00, weekends 8.00–18.00

**Tickets:** adults £5, under 16s £3, under 4s free

Children under 8 must swim with an adult. Tuesday evenings from 19.00: adults only.`,
q: [`Can a 14-year-old swim alone at 19.30 on a Tuesday?`, `No, because only adults may swim then | “Tuesday evenings from 19.00: adults only.”`, `No, because the pool is closed | On Tuesdays it is open until 21.00.`, `Yes, if he pays £3 | The price is right, but not the time.`, `Yes, because he is over 8 | This rule is right, but there is another one for Tuesdays.`],
think: `Three lines are useful: the opening hours, the rule about age 8, and the exception on Tuesday. The last line decides.`},
practice: [
{text: `**HILLTOP CYCLE HIRE**

**Prices:** half a day £12, full day £18, helmet included. Child seat £4 extra.

**You need:** a passport or driving licence, and a phone number. Bring a bank card, as we do not take cash.

**Returning your bike:** by 17.30. For every half hour after that, you pay £5.

**Going further?** Ask us for a free map. Please do not take the bikes onto the beach, because salt water damages them.

Closed from November to February.`, qs: [
[`How much does a full day with a child seat cost?`, `£22 | £18 and £4 extra.`, `£18 | This leaves out the child seat.`, `£16 | This is half a day with a child seat.`, `£23 | This adds a late charge, not a seat.`],
[`How can customers pay?`, `By card only | “Bring a bank card, as we do not take cash.”`, `In cash only | They do not take cash.`, `By card or in cash | Cash is not possible.`, `By phone | They only need the number.`],
[`What happens if you return the bike at 18.30?`, `You pay £10 more | 18.30 is two half hours after 17.30.`, `You pay £5 more | This is for one half hour.`, `You pay for a full day | The notice does not say this.`, `You lose your passport | The passport is only shown.`]]},
{text: `**GREENFIELD COLLEGE: OPEN DAY, SATURDAY 14 MAY**

**10.00** Welcome talk, main hall (repeated at 12.00)

**10.30–13.00** Visit the classrooms and talk to teachers

**11.00** Tour of the sports centre. Places are limited, so sign up at the front desk.

**12.30** Student concert, garden (music room if wet)

There is no parking at the college. A free bus leaves the station every 20 minutes from 9.30. Lunch is not provided, but the café is open all day.`, qs: [
[`What must you do to see the sports centre?`, `Put your name down | “Sign up at the front desk.”`, `Come at 10.00 | The tour is at 11.00.`, `Buy a ticket | No ticket is mentioned.`, `Hear the talk first | The notice does not ask for this.`],
[`Where will the concert be if it rains?`, `In the music room | “Music room if wet.”`, `In the garden | This is for dry weather.`, `In the main hall | The talks are there.`, `In the café | The café is for food.`],
[`What is true of the open day?`, `You can hear the welcome talk twice | “Repeated at 12.00.”`, `You can park at the college | “There is no parking.”`, `You will get a free lunch | “Lunch is not provided.” The bus is free.`, `You can talk to teachers all day | This ends at 13.00.`]]}]},

{id: 'r-letters', band: 'B1', title: `Personal letters and instructions`,
seen: `Reading letters and simple instructions is part of the B1 level description in a published course book. We did not see either in the sample papers. The letters also help you with Writing Task 1.`,
learn: `In a **personal letter**, look for three things: **what happened**, **how the writer feels**, and **what the writer wants from you**.

Feelings may be said directly (“I was so disappointed”) or shown (“I read your card three times”).

Wishes and requests: “I’d love to …”, “I wish …”, “Could you …?”, “Let me know if …”. When you reply to a letter, you must answer **every one** of them.

In **instructions**, each verb is one action. Check the order (“before”, “until”, “once”) and the warnings (“never”, “do not”, “make sure”).`,
steps: [`Letter: mark each event, each feeling and each question.`, `Count the things that need an answer.`, `Instructions: number the actions in the order you do them.`, `Read each warning twice.`],
traps: [`Missing a question in the middle of a paragraph.`, `Taking a wish (“I wish I could come”) for a fact.`, `Doing the steps in the order you read them when “before” changes it.`],
example: {text: `Dear Lan,

Thank you for the photos of your new flat. I wish I could have been at the party, but Grandma was ill, and I didn’t want to leave her. She’s much better now and is already telling everyone what to do! I’d love to visit you in July. Would the first week suit you?

Love, Mai`,
q: [`Why did Mai miss the party?`, `She stayed with her grandmother | “Grandma was ill, and I didn’t want to leave her.”`, `She was ill herself | Her grandmother was ill.`, `She was not invited | “I wish I could have been” shows she wanted to come.`, `She was travelling in July | July is for a future visit.`],
think: `“I wish I could have been at the party” means she was not there. The reason comes after “but”.`},
practice: [
{text: `Dear Tom,

I’m sorry I haven’t written for so long. The new job takes all my time. The people are kind, but I’m the youngest by twenty years, and at lunch they talk about their grandchildren. I miss our Friday football more than I expected.

Anyway, I’ve got some news. I’ve bought my uncle’s old boat! It needs a lot of work, and Dad thinks I’m mad. You’re good with engines, so could you come and look at it one weekend? I can’t pay you, but I can cook.

By the way, did you ever hear back from the college? I’ve been hoping to see good news from you. And do you still have my blue sleeping bag? I’ll need it on the boat.

Write soon,
Jack`, qs: [
[`How does Jack feel at work?`, `A little lonely | He is much younger than the others and misses his friends.`, `Angry with the people there | “The people are kind.”`, `Bored because there is little to do | The job takes all his time.`, `Proud to be the youngest | He gives this as a problem.`],
[`What help does Jack want with the boat?`, `Someone to check its engine | “You’re good with engines, so could you come and look at it?”`, `Money to pay for the repairs | He talks about paying Tom, not about getting money.`, `Someone to cook on it | Jack will do the cooking.`, `Advice from his uncle | The boat was his uncle’s.`],
[`Which question does Tom NOT need to answer?`, `Has he bought a boat? | Jack bought the boat and asks nothing about this.`, `Can he visit one weekend? | “Could you come … one weekend?”`, `Has he heard from the college? | “Did you ever hear back from the college?”`, `Does he have the sleeping bag? | “Do you still have my blue sleeping bag?”`]]},
{text: `**YOUR NEW COFFEE MACHINE**

**Before first use:** wash the glass jug and run the machine once with water only.

**1.** Fill the tank with cold water. Never go above the MAX line.

**2.** Put a paper filter in the holder and add coffee: one spoon for each cup.

**3.** Close the lid and press ON. The light turns red. When it turns green, your coffee is ready.

**4.** Do not remove the jug until the light is green, or hot water may run out.

**Cleaning:** switch the machine off and let it cool for 30 minutes before you wash the holder. Do not put the machine itself in water.

**If the red light flashes,** the tank is empty.`, qs: [
[`What should you do before you make your first coffee?`, `Run the machine with only water in it | This is under “Before first use”.`, `Wash the whole machine in water | “Do not put the machine itself in water.”`, `Let it cool for 30 minutes | This is before cleaning.`, `Fill the tank above the MAX line | “Never go above the MAX line.”`],
[`What does a flashing red light mean?`, `The machine needs water | “The tank is empty.”`, `The coffee is ready | This is a green light.`, `The machine is too hot | The text does not say this.`, `The lid is open | The lid is closed in step 3.`],
[`When can you take the jug out?`, `When the light is green | “Do not remove the jug until the light is green.”`, `As soon as you press ON | The light is red then.`, `After 30 minutes | This time is for cleaning.`, `When hot water runs out | This is what may go wrong.`]]}]},

{id: 'r-compare', band: 'B1', title: `Compare two short texts`,
seen: `Comparing information from several sources is part of the B1 level description in a published course book. We did not see two-text questions in the sample papers. It trains restating, which many question types need.`,
learn: `Two people write about the same thing. You need to see what they **share**, where they **differ**, and what **only one** of them says.

Make a small table in your head or on paper: one line for each point, such as price, place and opinion, and one column for each text.

The two texts use **different words** for the same point. “It cost a lot” and “not cheap” belong in the same line.

To **restate** a text, keep the meaning and the strength, and change the words. “Most people liked it” is not “Everybody loved it”.`,
steps: [`Read text A and list its points.`, `Read text B and put each point beside the same point in A.`, `Mark each line: same, different, or only one text.`, `For “both”, find proof in A and in B.`],
traps: [`An option that is true for only one text.`, `Thinking that silence means disagreement. If B says nothing about the price, you do not know.`, `A restatement that is stronger than the text.`],
example: {text: `**A.** We stayed at the Sea View for three nights. Our room was tiny, but it was spotless, and the owner drove us to the station himself.

**B.** Don’t expect much space at the Sea View. Everything was very clean, though. Breakfast finished at eight, which is far too early for a holiday.`,
q: [`What do both writers say about the hotel?`, `The rooms are small but clean | “Tiny … spotless” in A; “don’t expect much space … very clean” in B.`, `The owner is helpful | Only A says this.`, `Breakfast ends too early | Only B says this.`, `It is close to the station | A needed a lift, and B does not mention the station.`],
think: `Line 1, size: tiny, not much space: same. Line 2, clean: spotless, very clean: same. The owner is only in A, and breakfast only in B.`},
practice: [
{text: `**A. Hoa, 19**

I moved into a shared flat in September. I was nervous about living with strangers, and the first month was noisy. But we made some rules, and now it works well. The best thing is the money: I pay half of what a room of my own would cost. The worst thing is the kitchen, because nobody likes washing up.

**B. Duc, 21**

After a year in a shared flat, I’ve rented a small room by myself. It’s more expensive, and I have to work on Saturdays to pay for it. I still think it was the right choice. In the flat I could never study in the evenings, and somebody always left dirty plates in the sink. I do miss having someone to talk to, though, so I go back there for dinner most Sundays.`, qs: [
[`What problem do both writers mention about sharing a flat?`, `Dirty dishes | “Nobody likes washing up” in A; “dirty plates in the sink” in B.`, `Living with strangers | Only Hoa was nervous about this.`, `Working at weekends | Duc works to pay for his own room.`, `The high price | Both say that sharing is cheaper.`],
[`What do the writers agree about?`, `Living alone costs more | Hoa pays half; Duc’s room is “more expensive”.`, `Rules can solve the noise problem | Only Hoa says this.`, `Living alone is the best choice | Only Duc chose this.`, `Shared flats are too noisy to live in | Hoa’s flat works well now.`],
[`Which sentence best restates Duc’s opinion?`, `He is glad he moved, but he misses the company | “The right choice”, but “I do miss having someone to talk to”.`, `He is sorry he moved and wants to go back | He goes back only for dinner.`, `He is completely happy and never sees his old flatmates | He goes back most Sundays.`, `He moved mainly because he wanted to save money | His new room costs more.`]]},
{text: `**A. From a town newspaper**

The council plans to close Bridge Street to cars from May. “Children will be able to walk to school safely, and the air will be cleaner,” says council member Rose Hill. Delivery vans may enter before nine in the morning.

**B. A letter to the editor**

I own a shoe shop in Bridge Street. I have nothing against clean air, and I walk to work myself. But most of my customers come from the villages, where there is no bus. If they can’t park near the shop, they will drive to the shopping centre instead. Before closing the street, the council should build a car park near it.

Martin Cole`, qs: [
[`What do both texts show about Rose Hill and Martin Cole?`, `Both see cleaner air as a good thing | She gives it as a reason; he has “nothing against clean air”.`, `Both want the street closed in May | He wants a car park first.`, `Both own shops in Bridge Street | Only Martin has a shop there.`, `Both are worried about village buses | Only Martin mentions the villages.`],
[`What information is only in text B?`, `How customers travel to the shop | A says nothing about customers.`, `When the street will close | This is in text A.`, `Who may drive in the morning | This is in text A.`, `Why the council likes the plan | This is in text A.`],
[`Which sentence best restates Martin’s view?`, `The plan could work if drivers had somewhere to park | He wants a car park “before closing the street”.`, `The street must never be closed to cars | Too strong: he asks for a car park first.`, `The shopping centre should be closed instead | He fears it; he does not ask for this.`, `People from the villages should walk | He walks himself, but he does not ask others to.`]]}]},

{id: 'r-linkers', band: 'B2', title: 'Linking words and text structure',
seen: `A skill you need for inference, sentence insertion, purpose and organisation questions.`,
learn: `Linking words are signs on the road. They tell you what is coming **before** you read it.

**More of the same:** moreover, in addition, similarly. **Change of direction:** however, yet, although, whereas, despite. **Cause and result:** because, due to, therefore, as a result. **Example:** for instance, such as. **Time or order:** first, then, meanwhile, eventually.

After a change of direction, the **second part is usually the writer’s real point**: “The plan was cheap. **However**, it failed.” Questions are often placed at these turns.`,
steps: [`Mark every linking word as you read.`, `Ask: same direction, new direction, cause, result or example?`, `At “however”, “but” or “yet”, slow down and read carefully.`, `Give each paragraph a job: problem, cause, example, solution, result.`],
traps: [`Reading only the first half of an “although” sentence.`, `Mixing up a cause and a result.`, `Thinking “while” always means time. It often means “whereas”.`],
example: {text: `**Although** the new trains are faster, most travellers in the survey still choose the bus, **since** it stops closer to their homes.`,
q: [`Why do most travellers choose the bus?`, `Its stops are nearer | “Since” means “because” here.`, `It is faster | The trains are faster.`, `It has been in use for longer | Here “since” does not show time.`, `The trains are full | This is not mentioned.`],
think: `“Although” gives the weaker fact first: trains are faster. The main point comes second. “Since” brings the reason.`},
practice: [
{text: `Working from home was expected to make people lonely. For some it did. Yet a study of one large company found a more mixed picture. Staff who lived alone reported feeling isolated, whereas those with young children said they felt closer to their families. Consequently, the company did not choose one rule for everybody. Instead, it let each team decide, provided that everyone came in on the first Monday of the month.`, qs: [
[`The word “whereas” is used to show`, `a difference between two groups | It compares staff living alone with parents.`, `the time of the study | No time is given.`, `the reason why people felt isolated | It joins two opposite results.`, `an example of a family | The families are a second group, not an example of the first.`],
[`The company let teams decide because`, `staff had different experiences | “Consequently” joins the mixed results to this decision.`, `everyone felt lonely | Only some did.`, `it wanted staff to come in every day | It asked for only one fixed day a month.`, `the study failed | The study gave a mixed picture, not a failure.`],
[`The words “provided that” introduce`, `a condition | Teams may decide only if everyone comes in on the first Monday.`, `a gift from the company | “Provided” can mean “gave”, but not here.`, `an opposite opinion | Nobody disagrees here.`, `a result | It limits the choice; it does not follow from it.`]]},
{text: `The lake had been losing fish for a decade. Fishermen blamed the new hotel. Scientists, however, traced the problem to farms upstream: rain was washing fertiliser into the water, which led to a rapid growth of tiny plants. As these died, they used up the oxygen that fish need.

The farmers were not careless; they simply had no other place to put the extra fertiliser. Therefore the province paid for storage tanks. Fish numbers have since begun to rise, although it will be years before they return to their old level.`, qs: [
[`What did the scientists think of the fishermen’s explanation?`, `They found a different cause | “However” marks the change from the hotel to the farms.`, `They agreed with it | “However” shows a contrast.`, `They thought it was partly right | The text gives the hotel no part in the cause.`, `They had no opinion | They traced the problem to the farms.`],
[`Which is the correct order of events?`, `Fertiliser in the water, plants grow, plants die, oxygen falls | This follows “which led to” and “as these died”.`, `Plants die, fertiliser enters, oxygen falls, plants grow | The plants must grow before they die.`, `Oxygen falls, fish die, plants grow, fertiliser enters | Fertiliser comes first.`, `Plants grow, fertiliser enters the lake, oxygen rises, fish die | The plants grow because of the fertiliser, and oxygen falls.`],
[`What is the job of the second paragraph?`, `To give a solution and its result so far | Tanks were paid for, and fish numbers have begun to rise.`, `To blame the farmers | It says they were not careless.`, `To show that the lake has fully recovered | “Although it will be years” says it has not.`, `To compare two lakes | There is only one lake.`]]}]},

{id: 'r-complex', band: 'B2', title: 'Break up long sentences',
seen: `A skill you need for sentence-meaning questions and for the hardest passages.`,
learn: `A long sentence is a short sentence with **extra parts** added. Find the short one first: **who + does + what**.

Extra parts often sit between commas, or begin with who, which, that, where, when, although, if, -ing or -ed. Put them in brackets, read the main sentence, then add them back one at a time.

“The bridge [which had been built by hand] collapsed [during a storm that nobody had predicted].” The main sentence is only three words: **The bridge collapsed.**`,
steps: [`Find the main verb. It is not the verb after who, which or that.`, `Ask who or what does it. That is the subject.`, `Put the extra parts in brackets.`, `Read the main sentence alone.`, `Add the extra parts back and ask what each one describes.`],
traps: [`Taking the noun beside the verb as the subject: “The price of the houses **has** risen”.`, `Losing “not”, “without” or “unless” in the middle.`, `Joining an extra part to the wrong noun.`],
example: {text: `The decision of the two directors to close the school, announced only days before the holiday, angered parents who had already paid for the next year.`,
q: [`What angered the parents?`, `The decision to close the school | Main sentence: “The decision … angered parents.”`, `The two directors’ holiday | The holiday only shows when the news came.`, `Having paid for the next year | This describes the parents; it is not the subject of “angered”.`, `An announcement about prices | The announcement was about closing.`],
think: `Main verb: angered. Who or what angered? “The decision [of the two directors] [to close the school], [announced …]”. The last part tells us which parents.`},
practice: [
{text: `**1.** The painting, which experts had believed to be a copy until a student noticed the signature, was sold last week for a record price.

**2.** Unless the council changes its plan, the trees that shade the playground will be cut down before the summer.

**3.** What surprised the researchers was not that the children lied, but how early they learned to do it well.`, qs: [
[`What is the main sentence in 1?`, `The painting was sold. | “Which … signature” is an extra part.`, `Experts believed the copy. | This is inside the extra part.`, `A student noticed the signature. | This is also inside the extra part.`, `The signature was sold. | The painting was sold.`],
[`According to 2, the trees will be cut down`, `if the plan stays the same | “Unless it changes” means “if it does not change”.`, `if the plan is changed | “Unless” makes this the opposite.`, `after the summer | The text says before the summer.`, `because the playground is shaded | The shade only describes the trees.`],
[`According to 3, the researchers were surprised by`, `the age at which children become good liars | “How early they learned to do it well.”`, `the fact that children lie | “Not that the children lied.”`, `how often the children lied to other people | The sentence is about how early, not how often.`, `the children’s honesty | The children lied.`]]},
{text: `Coffee farmers in the highlands, many of whom inherited their land from parents who grew rice, are now being encouraged by buyers to plant taller trees among the coffee bushes. The shade, though it lowers the harvest slightly in good years, protects the plants during droughts, which are becoming more frequent. Farmers who tried the method without cutting back the lower branches, however, found that too little light reached the ground.`, qs: [
[`Who used to grow rice?`, `The parents of many farmers | “Parents who grew rice” describes the parents.`, `The buyers | They encourage the farmers.`, `The coffee farmers themselves | They grow coffee on land they inherited.`, `Farmers in other regions | The text speaks only of the highlands.`],
[`What do we learn about the shade?`, `It helps in dry periods but costs a little in good ones | Main sentence: “The shade protects the plants”. The part with “though” adds the small cost.`, `It increases the harvest every year | It lowers the harvest slightly in good years.`, `It causes droughts | It protects plants during droughts.`, `It is becoming more frequent as the weather gets drier | “Which are becoming more frequent” describes the droughts.`],
[`For which farmers did the method work badly?`, `Those who left the lower branches on the trees | “Without cutting back” means they did not cut them.`, `Those who cut the lower branches | “Without” makes this the opposite.`, `Those who planted no trees | They did not try the method.`, `Those whose bushes received too much sunlight | Too little light was the problem.`]]}]},

{id: 'r-strength', band: 'B2', title: 'How strong is the claim?',
seen: `A skill you need for inference, attitude and NOT/EXCEPT questions.`,
learn: `Careful writers rarely say “always” or “everyone”. They use **softer words**: may, might, can, tends to, often, some, many, is likely to, suggests.

Wrong options are often made by **changing the strength**. The text says “may help some patients”; the option says “cures patients”. The topic is right, but the claim is too strong.

Think of a scale: **none – few – some – many – most – all**, and **might – may – probably – certainly**. The right option sits at the same point on the scale as the text.`,
steps: [`Find the strength word in the text: may, some, most, often.`, `Find the strength word in each option.`, `Compare them. Remove options that are stronger than the text.`, `Be careful with all, every, never, only, must and prove. They are right only if the text is equally strong.`],
traps: [`“Is linked to” changed into “causes”.`, `“Some experts” changed into “experts”.`, `Rejecting a strong option when the text really is strong.`],
example: {text: `Several small studies suggest that short walks **may** improve memory in **some** older adults.`,
q: [`Which statement matches the text?`, `Walking might help certain older people to remember things | “May” = might; “some” = certain.`, `Walking improves older people’s memory | “May” and “some” have disappeared.`, `Studies have proved that walking improves memory in old age | “Suggest” is weaker than “prove”.`, `Only walking can improve memory | The text never says “only”.`],
think: `Strength words: suggest, may, some. Three soft words. Only one option is just as careful.`},
practice: [
{text: `Many schools now begin lessons later in the morning. Teachers in most of them report that pupils are less sleepy, and in some, exam results have improved slightly. Researchers warn that other changes made at the same time could explain the better results. They are more confident about sleep: in every school they studied, teenagers slept longer after the change.`, qs: [
[`What does the text say about exam results?`, `They rose a little in some of the schools | “In some, exam results have improved slightly.”`, `They rose in every school | Longer sleep was found in every school, not better results.`, `They rose sharply because of the later start | “Slightly”, and the cause is not certain.`, `They did not change at all | They improved in some schools.`],
[`How sure are the researchers that the later start improved results?`, `Not sure, because there may be another cause | Other changes “could explain” the results.`, `Completely sure, because results rose in most schools | They warn against this.`, `Sure that it did not | They say only that something else could be the cause.`, `The text does not discuss it | The third sentence discusses it.`],
[`Which statement about sleep is supported?`, `Teenagers slept more in all the schools studied | “In every school” is a strong claim, so “all” is right here.`, `Teenagers probably slept more in a few schools | This is too weak for “every school”.`, `Teachers slept longer too | Only teenagers are mentioned.`, `All teenagers now sleep enough | “Longer” does not mean “enough”.`]]},
{text: `Is it better to take notes by hand? One well-known experiment found that students who wrote by hand tended to understand lectures better than those who typed. Later attempts to repeat it have not always given the same result. What seems to matter is not the pen itself but whether students choose what to write. Typing is often so fast that they copy every word without thinking.`, qs: [
[`What did the well-known experiment find?`, `Handwriters generally understood more | “Tended to” means generally, not always.`, `Handwriters always understood more | “Tended to” is weaker than “always”.`, `Typing makes understanding impossible | The text never says this.`, `Both groups understood equally well | One group tended to do better.`],
[`What do we know about later experiments?`, `Some of them had different results | “Not always the same” means sometimes different.`, `None of them found the same result | “Not always” does not mean “never”.`, `They all agreed with the first | This is the opposite of “not always”.`, `They proved that the first was dishonest | Nothing is said about honesty.`],
[`Which statement would the writer accept?`, `Choosing what to write probably helps more than the tool you use | “Seems to matter” is matched by “probably”.`, `Students must never type notes | The writer says typing is “often” too fast, and gives no rule.`, `A pen is the only cause of good learning | “Not the pen itself.”`, `Students who type fast understand nothing of the lectures they hear | This is far too strong.`]]}]},

{id: 'r-restate', band: 'B2', title: 'Same sentence, new words',
seen: `Seen in the sample paper on Dong Thap University’s site.`,
learn: `The passage marks one sentence. You choose the option that gives its **essential information** in other words.

Two things must survive: **both main parts**, and the **link** between them (cause, contrast, condition, comparison, time). Small details may disappear.

Wrong options do one of three things: they **change the meaning**, they **leave out something essential**, or they **add information** from another part of the passage that is not in the marked sentence. An option can be true and still be wrong, because it gives only half of the sentence.`,
steps: [`Break the sentence into its main parts.`, `Name the link: because, although, if, more than, before.`, `Say it in simple words.`, `Reject options with a different link.`, `Reject options with a part missing, or with a part added.`],
traps: [`Cause and effect changed places.`, `A condition (“only if”) has disappeared.`, `“Not as … as” turned around.`],
example: {text: `**The company survived the crisis not because it sold more, but because it had saved money in better years.**`,
q: [`Which option best gives the meaning of the sentence?`, `Money put aside earlier, rather than higher sales, kept the company alive | Both parts and the contrast are there.`, `The company sold more in better years and so survived | The sentence says sales were not the reason.`, `The company saved so much money during the crisis that it did not need to sell | It saved in better years, before the crisis.`, `The company survived the crisis | True, but the reason is missing.`],
think: `Part 1: it survived. Part 2: the reason is savings, not sales. The link is “not because … but because”. The last option is true but gives only half.`},
practice: [
{text: `**1.** Only when the last customer had left did the waiter tell the owner what had happened.

**2.** The medicine is far less effective if it is taken after a meal.

**3.** Although the new law was popular with voters, few police officers believed it could be enforced.`, qs: [
[`Which option best gives the meaning of sentence 1?`, `The waiter waited until all the customers were gone before telling the owner | “Only when” means not before that time.`, `The waiter told the owner while the last customer was leaving | The customer had already left.`, `The last customer told the owner what had happened | The waiter told the owner.`, `The owner told the waiter what had happened after all the customers had left | The roles are changed.`],
[`Which option best gives the meaning of sentence 2?`, `Taking the medicine before eating works much better | If it works far less well after a meal, it works better before one.`, `The medicine has no effect after a meal | “Less effective” is not “no effect”.`, `The medicine should be taken after eating | The sentence says the opposite.`, `Eating less makes the medicine more effective | “Less” describes the effect, not the food.`],
[`Which option best gives the meaning of sentence 3?`, `Voters liked the law, but most police officers doubted that it would work in practice | Both parts and the contrast are kept.`, `Voters liked the law because the police could enforce it | “Although” has become “because”.`, `The police disliked the new law because it had been chosen by voters and not by them | They doubted it could be enforced; this is not dislike.`, `The new law was popular with voters | True, but the second half is missing.`]]},
{text: `City gardens do more than please the eye. **By soaking up rain that would otherwise run straight into the drains, they reduce the risk of flooding in streets below them.** They also cool the air. **So long as they are watered, trees can lower the temperature of a street by several degrees**, but dry trees offer little more than shade. **Planners once treated such green spaces as decoration; today they are more likely to see them as part of a city’s basic equipment, like pipes and roads.**`, qs: [
[`Which option best gives the meaning of the first marked sentence?`, `Gardens hold rainwater, so lower streets are less likely to flood | The cause and the result are both there.`, `Gardens cause flooding because water runs into the drains | This turns the effect around.`, `Rain runs into the drains and waters the gardens | The gardens take the water before it reaches the drains.`, `Gardens absorb rain that would otherwise run into the drains | True, but the effect on flooding is missing.`],
[`Which option best gives the meaning of the second marked part?`, `Trees cool a street noticeably, on condition that they get water | “So long as” gives a condition.`, `Trees cool a street for a long time after they are watered | “So long as” is not about length of time here.`, `Trees need more water when the temperature of the street is high | The sentence does not say this.`, `Trees lower the temperature of every street | The condition has disappeared.`],
[`Which option best gives the meaning of the third marked sentence?`, `Planners’ view of gardens has changed from pretty extras to necessary services | It keeps “once” against “today”.`, `Planners now decorate pipes and roads with gardens | Pipes and roads are only a comparison.`, `Planners have always thought gardens were necessary | “Once” shows a different view in the past.`, `Planners think that gardens are now more important to a city than its pipes and roads | The sentence says “like”, not “more than”.`]]}]},

{id: 'r-inference', band: 'B2', title: 'Inference: what must be true?',
seen: `Named in the exam specification, and seen in the sample paper on Dong Thap University’s site.`,
learn: `An inference is something the text **does not say directly**, but which **must be true** if the text is true.

Typical questions: “It can be inferred that …”, “What does the writer imply about …?”

Take **one small step**, not a jump. “The shop now opens on Sundays **too**” → it opened on other days before, and not on Sundays. It does **not** tell you that the shop is successful.

You should be able to put your finger on the line that proves your answer.`,
steps: [`Find the place.`, `List what the text really says.`, `Ask: if this is true, what else must be true?`, `Check each option and look for the line that proves it.`, `Reject anything that needs information from outside the text.`],
traps: [`True in real life, but not supported here.`, `Possible, but not certain.`, `Too strong: all, never, best.`, `A sentence that only repeats a stated detail.`],
example: {text: `For the first time in his career, Dr Lam arrived late. Nobody in the waiting room believed the nurse when she explained.`,
q: [`What can be inferred about Dr Lam?`, `He is known for being on time | It was the first time, and nobody could believe it.`, `He had an accident on the way | Possible, but nothing proves it.`, `His patients dislike him | Not believing the nurse does not show dislike.`, `He arrived late | This is stated, so it is not an inference.`],
think: `“For the first time” + “nobody believed” → people expect him to be on time. One small step, with two pieces of proof.`},
practice: [
{text: `The letter had been opened and closed again, though not carefully enough. Mai turned it over twice, then looked across the table at her brother, who had suddenly become very interested in his soup. “It’s from the university,” she said. “But I suppose you know that.” He said nothing. She put the letter in her bag without reading it. “I’ll open it tonight,” she said, “for the first time.”`, qs: [
[`What does Mai believe?`, `Her brother has read the letter | The letter was opened, he avoids her eyes, and she says “you know that”.`, `Her brother wrote the letter | It is from the university.`, `The university opened the letter by mistake | She looks at her brother, not at the sender.`, `The letter contains bad news | She has not read it.`],
[`Why has her brother “become very interested in his soup”?`, `He does not want to meet her eyes | “Suddenly”, just as she looks at him, suggests guilt.`, `He is very hungry | “Suddenly” connects it to her look.`, `The soup tastes unusual | Nothing is said about its taste.`, `He has not noticed the letter | His behaviour shows that he has.`],
[`What does Mai suggest with the words “for the first time”?`, `She knows that she is not the first to open it | She stresses the words because someone has already opened it.`, `She has never had a letter before | The text does not support this.`, `She will read it many times | This is not what she is pointing to.`, `She believes the letter is still closed | She has seen that it was opened.`]]},
{text: `When the island’s only school lost its last teacher, the ministry offered double pay to anyone willing to go. Eleven people applied. After hearing that the boat came once a month, nine changed their minds. Of the two who went, one left on the second boat. The other, Ms Yen, is now teaching the children of her first pupils.`, qs: [
[`What can be inferred about most of the applicants?`, `They had not known how hard it was to reach the island | They changed their minds after hearing about the boat.`, `They did not have the qualifications to teach children | Qualifications are never mentioned.`, `They wanted even more money | It was the boat that changed their minds.`, `They had lived on the island before | Then they would have known about the boat.`],
[`How long did the teacher who left stay?`, `About two months or less | The boat comes once a month, and they left on the second one.`, `One school year | The second boat came far sooner.`, `Two years | “Second” counts boats, not years.`, `It is impossible to say anything about it | The boats give a clear limit.`],
[`What can be inferred about Ms Yen?`, `She has been on the island for many years | Her first pupils have grown up and have children at the school.`, `She was born on the island | She went there for the job.`, `She teaches her own children | They are the children of her pupils.`, `She stayed because of the double pay | Her reason is not given.`]]}]},

{id: 'r-attitude', band: 'B2', title: 'Attitude, feeling and tone',
seen: `Opinion and attitude are named in the exam specification. The sample paper on Dong Thap University’s site asks about characters’ feelings; questions on the author’s own tone were seen only on practice sites.`,
learn: `These questions ask **how somebody feels** or what they think. First decide **whose** feeling: the writer’s, or a person in the text?

Look for judging words (**impressive, so-called, unfortunately, merely**), for actions that show feeling, and for “but”. After “but”, you usually find the real opinion.

Then decide **how strong** it is. Most exam texts are careful, so the answer is often a middle word: **doubtful, concerned, cautiously hopeful, amused**. Very strong words such as “furious” need strong proof.`,
steps: [`Whose attitude is it?`, `Collect the judging words and the actions.`, `Positive, negative or mixed?`, `Choose the option with the right strength.`],
traps: [`Another person’s feeling.`, `The right direction, but too strong.`, `A feeling from a different moment in the story.`],
example: {text: `The report is attractive and full of colour. It would have been more useful with fewer photographs and a single reliable figure.`,
q: [`What is the writer’s attitude to the report?`, `Critical | It looks good, but “more useful with … a single reliable figure” means it has none.`, `Admiring | The praise is only for its colour.`, `Furious | The criticism is calm.`, `Neutral | The second sentence judges the report.`],
think: `Positive: attractive, full of colour. Then the real point: it lacks reliable facts. Negative, but polite. “Critical” fits; “furious” is too strong.`},
practice: [
{text: `Supporters of the “smart” rubbish bin say it will transform our cities. It has a screen, a voice and an internet connection. It can tell the council when it is full. This last ability is genuinely helpful, and early tests show that lorries make fewer trips. One wonders, though, who asked for a bin that says good morning. If the money for the screens were spent on ordinary bins, the streets would probably be cleaner.`, qs: [
[`What is the writer’s general attitude to the smart bin?`, `Doubtful, with one point of approval | One ability is “genuinely helpful”, but the rest is questioned.`, `Full of enthusiasm | This is the supporters’ attitude.`, `Completely against every part of it | The writer praises one ability.`, `Uninterested | The writer gives clear opinions.`],
[`What does the writer feel about the talking feature?`, `It is unnecessary | “One wonders who asked for” it.`, `It is the most useful feature | The message to the council is the helpful one.`, `It is frightening | No fear is shown.`, `It is too quiet | The volume is not mentioned.`],
[`How do the supporters feel?`, `Very hopeful | They say it “will transform our cities”.`, `Worried about the cost | The writer raises the cost.`, `Surprised by the tests | The text does not say this.`, `Doubtful | This is the writer.`]]},
{text: `Old Mr Sang had complained about the young musicians every week since they moved in upstairs. On the evening they told him they were leaving, he only nodded and closed his door. The next morning they found a box outside their own. Inside were three new guitar strings and a note: “You still play the second song too fast.” They laughed all the way to the station, and then, for some reason, nobody could speak.`, qs: [
[`How does Mr Sang really feel about the musicians?`, `Fonder of them than he shows | He gives a present, and he has listened closely enough to know the songs.`, `Glad that they are leaving | The gift suggests something else.`, `Angry about the noise that morning | The complaint in the note is gentle and comes with a gift.`, `Afraid of them | Nothing shows fear.`],
[`How do the musicians feel at the end?`, `Touched and a little sad | They laugh, and then nobody can speak.`, `Insulted by the note | They laughed at it.`, `Bored by the journey | The silence comes after strong feeling.`, `Relieved to leave the old man | Their silence suggests the opposite.`],
[`The tone of the story is best described as`, `warm and gently humorous | A grumpy note with a kind gift is both funny and warm.`, `bitter | The ending is kind.`, `formal and scientific | It is a personal story.`, `frightening | There is no danger.`]]}]},

{id: 'r-mention', band: 'B2', title: 'Why does the writer mention this?',
seen: `Seen in the sample paper on Dong Thap University’s site. Researchers report “purpose” in the fuller specification.`,
learn: `“Why does the writer mention the bicycle in paragraph 2?” does not ask about bicycles. It asks what **job** the bicycle does in the argument. “The author discusses the bicycle **in order to** …” asks the same thing.

Common jobs: to **give an example**, to **show a contrast**, to **give evidence**, to **explain a cause**, to **define** something, to **warn** or **criticise**, to **make an idea easier** through comparison.

A related question asks **how**: “How does the author explain this idea?” The answer names the method, such as giving an example or comparing two things.

The point usually comes **just before** the example. So read the sentence **before** the detail, and ask: “Which idea does this help?”`,
steps: [`Find the detail.`, `Read the sentence before it. Read the one after it too.`, `Say: “The writer says X. The detail helps because …”`, `Choose the job and the idea that match.`],
traps: [`An option that says **what** the thing is, not **why** it is there.`, `The right job with the wrong idea.`, `“To criticise” or “to prove” when it is only an example.`],
example: {text: `Good ideas often come from the wrong place. **The man who improved our kitchen knives was a dentist**, and the first person to sell our bread in slices repaired clocks.`,
q: [`Why does the writer mention a dentist?`, `To give an example of someone inventing outside their own field | The sentence before says ideas come from “the wrong place”.`, `To explain how dentists use knives | The dentist improved kitchen knives.`, `To show that dentists are more creative than people in other jobs | The clock repairer is an equal example.`, `To describe the history of knives | Knives are only part of the example.`],
think: `The point: good ideas come from unexpected people. Dentist → knives is one example. The clock repairer is another.`},
practice: [
{text: `Small habits can have large results. A traveller who walks one degree off the right direction will hardly notice it in the first hour; after a week, the town will be nowhere in sight. Saving works in a similar way. **A person who puts aside the price of one coffee each day** will not feel richer in January, but may pay for a holiday in December. The difficulty is that we judge our habits in January. **Doctors see this every year**, when patients give up exercise after two weeks because the scales have not moved.`, qs: [
[`Why does the writer mention a traveller?`, `To make the idea of slow, growing effects easier to picture | It follows “small habits can have large results”.`, `To advise people to carry a map | No travel advice is given.`, `To show that walking is healthier for people than driving | Health is not the point here.`, `To introduce a story about a lost man | It is a comparison, not a story.`],
[`Why does the writer mention the price of a coffee?`, `To show that a very small amount can add up | Small daily savings pay for a holiday.`, `To criticise people who drink coffee | Coffee is only a measure of a small amount.`, `To compare prices in January and December | The months show time passing.`, `To suggest that holidays are expensive | The point is saving, not the cost of holidays.`],
[`Why does the writer mention doctors?`, `To give evidence that people judge too early | “This” refers to judging our habits too soon.`, `To prove that exercise does not work | Patients stop before it can work.`, `To recommend visiting a doctor in January | No such advice is given.`, `To explain how doctors save money | Saving is an earlier example.`]]},
{text: `It is easy to laugh at old predictions. **In one 1950s magazine, families of the future ate dinner in the form of pills.** Yet the writers were not foolish. They looked at the trend of their time, faster and simpler cooking, and followed it in a straight line. What they missed was that dinner is not only fuel. **Nobody has invented a pill for sitting around a table.** We should remember them when we hear that screens will replace classrooms.`, qs: [
[`Why does the writer mention the magazine?`, `To give an example of a prediction that went wrong | It follows “It is easy to laugh at old predictions”.`, `To recommend old magazines | No recommendation is made.`, `To show how healthy pills are | Health is not discussed.`, `To prove that people in the 1950s cooked badly | The text speaks of a trend to simpler cooking, not bad cooking.`],
[`Why does the writer say that nobody has invented a pill for sitting around a table?`, `To show that a meal also has a social side | It explains “dinner is not only fuel”.`, `To suggest an idea for a new invention | The sentence is not serious advice.`, `To complain that science is too slow | The point is what science cannot replace.`, `To explain why families eat less now | Amounts of food are not mentioned.`],
[`Why does the writer mention classrooms at the end?`, `To warn that a modern prediction may make the same mistake | “We should remember them when we hear …”`, `To argue that screens teach better than teachers | The writer doubts this.`, `To describe what schools looked like in the 1950s, when the magazine appeared | The sentence is about what we hear now.`, `To change to a completely new subject | It applies the same lesson to today.`]]}]},

{id: 'r-purpose', band: 'B2', title: 'The writer’s overall purpose',
seen: `“Purpose” is in the fuller specification reported by researchers. The usual wording was seen on practice sites and in a published B1 course book.`,
learn: `“What is the main purpose of the passage?” asks **why the writer wrote it**. Each option starts with a verb, and the verb matters as much as the topic.

**Inform, describe, explain:** facts, no side taken. **Argue, persuade, recommend:** the writer wants you to agree or act: should, must, we need to. **Compare:** two things all the way through. **Warn:** a danger. **Tell, entertain:** a story.

Main idea = **what** the text says. Purpose = **what the text is trying to do**.`,
steps: [`Look at the start and the end again.`, `Does the writer take a side? Look for should, must, better.`, `Choose a verb before you read the options.`, `Check the verb, then the topic. **Both** must be right.`],
traps: [`The right topic with the wrong verb.`, `The purpose of one paragraph only.`, `Choosing “to argue” because the topic is controversial, when the text only reports both sides.`],
example: {text: `Two kinds of rice cooker are common. The basic kind heats until the water has gone and then switches off. The other measures temperature and adjusts itself, which costs more but suits different kinds of rice.`,
q: [`What is the main purpose of the text?`, `To explain how two kinds of cooker differ | Facts about both kinds, with no side taken.`, `To persuade readers to buy the expensive kind | The writer does not recommend either.`, `To warn about the dangers of cookers | No danger is mentioned.`, `To describe different kinds of rice | Rice is mentioned only at the end.`],
think: `No “should”, no story, no danger. Two things side by side. My verb: explain or compare.`},
practice: [
{text: `Every year the city spends more on widening roads, and every year the queues return. The reason is simple: new space attracts new cars. Cities that have done better have made buses quicker than driving, by giving them their own lanes. We already have the buses. What we lack is the courage to take one lane from the car. The council votes in May; it should vote yes.`, qs: [
[`What is the main purpose of this text?`, `To persuade the council to approve bus lanes | “It should vote yes.”`, `To report how the council voted | The vote is still to come.`, `To explain how roads are widened | Widening is only the failed idea.`, `To compare the prices of buses and cars | Prices are not given.`],
[`Which words show the purpose most clearly?`, `“it should vote yes” | “Should” asks for action.`, `“the queues return” | This describes the problem.`, `“We already have the buses” | This is a supporting fact.`, `“votes in May” | This only gives the time.`],
[`What is the purpose of the sentence about new cars?`, `To explain why wider roads have not worked | It follows “The reason is simple”.`, `To encourage people to buy cars | The writer wants fewer cars on the road.`, `To describe the city’s car industry | Making cars is not mentioned.`, `To show that the city is becoming richer | Money for cars is not discussed.`]]},
{text: `People have measured time with water, sand and candles. Water clocks, among the oldest, let water run slowly from one container to another. They worked at night, unlike sundials, but in cold places the water could freeze. Sand did not freeze, yet it could measure only short periods. Candles marked with lines were cheap, though a draught made them burn unevenly. Each method answered the weakness of another, and none was perfect.`, qs: [
[`What is the main purpose of this text?`, `To describe early ways of measuring time and their limits | Each method gets a good point and a weak point.`, `To argue that water clocks were the best | “None was perfect.”`, `To teach readers how to make a candle clock | There are no instructions.`, `To tell the story of the person who invented the clock | No inventor is mentioned.`],
[`Why is “to persuade” wrong for this text?`, `The writer does not ask readers to agree or act | It gives facts without should or must.`, `The text is too short | Short texts can persuade.`, `The text is about the past | A text about the past can persuade too.`, `The writer mentions the weak points of each method | A persuading text can do this as well.`],
[`What is the purpose of mentioning sundials?`, `To show an advantage of water clocks | Water clocks worked at night, “unlike sundials”.`, `To begin a description of sundials | They are not described further.`, `To show that sundials could freeze | The water could freeze.`, `To explain how sand was used | Sand comes later and is separate.`]]}]},

{id: 'r-stories', band: 'B2', title: 'Reading stories',
seen: `Two of the four passages in the sample paper on Dong Thap University’s site are stories.`,
learn: `Not every passage gives information. Some are **stories**, and they work differently: there is no topic sentence, and feelings are **shown**, not named.

Follow four things: **who** is there, **what each person wants**, **what changes**, and **how we know**. A person who “puts the phone face down” may be hiding something. Actions are your evidence.

Pronouns matter more in stories. Keep checking who “he” or “she” is, especially when people speak.`,
steps: [`List the people as they appear.`, `Write what each one wants.`, `Mark the turning point: suddenly, but, then, until.`, `Compare the feelings at the start and at the end.`, `For “What do we learn about …?”, look for an action that proves it.`],
traps: [`Giving one person’s feeling to another.`, `Choosing the feeling from the beginning when the question asks about the end.`, `Believing everything a character says. People in stories hide things.`],
example: {text: `“I’m not worried,” said Thu. She checked the clock again and moved the plates, which were already straight.`,
q: [`How does Thu feel?`, `Nervous | Her actions show it: checking the clock again, moving straight plates.`, `Calm | This is what she says, but her actions disagree.`, `Hungry | The plates are only something for her hands to do.`, `Angry | Nothing shows anger.`],
think: `Her words say one thing, her actions another. In stories, trust the actions.`},
practice: [
{text: `The taxi was the last one at the airport, and both of them reached it at the same moment. “Please,” said the woman, already opening the door for him. Quang saw that she had a small child asleep on her shoulder.

“Where are you going?” he asked.

“Bien Hoa. But you were first.”

He had not been first, and they both knew it. “So am I,” he said, though his hotel was ten minutes away in the other direction. He sat in front and asked the driver, quietly, to turn off the radio.

In Bien Hoa he carried her suitcase to the gate. An old man came out and looked at Quang with great suspicion, then at the child, and his face changed completely. Nobody thought to ask the stranger’s name.

“Now,” said the driver when he got back in, “where do you really want to go?”`, qs: [
[`Why does the woman say “But you were first”?`, `She is being polite | “They both knew” it was not true.`, `She saw Quang arrive before her | They arrived at the same moment.`, `She does not want to share with a stranger | She opens the door for him.`, `She is angry with Quang | Her words and actions are kind.`],
[`Why does Quang say he is going to Bien Hoa?`, `So that the woman will accept the taxi | She would refuse if she knew his hotel was the other way.`, `His hotel is there | It is in the other direction.`, `He wants to visit the old man | They are strangers.`, `He has misunderstood the driver | He is speaking to the woman.`],
[`Why does he ask for the radio to be turned off?`, `The child is asleep | He noticed the sleeping child, and he asks “quietly”.`, `He dislikes the music | Nothing is said about the music.`, `He wants to talk to the driver | No talk follows.`, `He wants to sleep | Only the child is sleeping.`],
[`How do the old man’s feelings change?`, `From suspicion to joy | He looks at Quang with suspicion, then sees the child and “his face changed completely”.`, `From joy to anger | The suspicion comes first.`, `From fear to suspicion | The suspicion disappears.`, `They do not change | “His face changed completely.”`],
[`What do we learn about the driver at the end?`, `He has understood that Quang was not telling the truth | “Where do you **really** want to go?”`, `He is lost | He asks about Quang’s wish, not the road.`, `He is annoyed because the trip took so much of his evening | His question shows understanding, not anger.`, `He knows the old man | Nothing suggests it.`],
[`Which word best describes Quang?`, `considerate | He gives up his time, protects the child’s sleep and carries the suitcase.`, `dishonest | He tells one lie, but only to help.`, `careless | He notices every small thing.`, `proud | He leaves without even giving his name.`]]}]},

{id: 'r-insert', band: 'C1', title: 'Where does the sentence fit?',
seen: `Seen in the sample paper on Dong Thap University’s site, where the places are marked with squares. A published B1 course book says it comes mainly in passage 4 and is among the hardest types.`,
learn: `You get one extra sentence and four places, [A] to [D]. Only one place keeps the text **connected on both sides**.

The extra sentence has hooks. A **pronoun** (it, they, this problem) needs its noun just before. A **linking word** (however, for example, as a result) needs the right kind of idea before it. An **adding word** (also, too, another way) needs a first idea of the same kind before it. “**A** dog” usually comes before “**the** dog”.

Sometimes the hook is in the passage, not in the extra sentence. So also check what comes **after** the place. If your sentence separates a noun from the “it” that follows, the place is wrong.`,
steps: [`Study the extra sentence first. Underline pronouns, linkers and “the/this/such + noun”.`, `Say what must come before it.`, `Test each place: read the sentence before, the new one, and the sentence after.`, `Check that you have not broken an existing link.`],
traps: [`The same topic word is near, but the logic is wrong.`, `It fits what comes before, but breaks what comes after.`, `Putting an example before the idea it explains.`],
example: {text: `[A] Octopuses are excellent at escaping. [B] One in a New Zealand aquarium is said to have reached the sea through a drain pipe. [C] Its keepers found only a wet trail on the floor. [D]

**Extra sentence:** They can squeeze through any gap larger than their beak.`,
q: [`Where does the extra sentence fit best?`, `[B] | “They” = octopuses. It explains why they escape well, and the example follows.`, `[A] | “They” would have no noun before it.`, `[C] | It would separate “One …” from “Its keepers”.`, `[D] | The text has moved to one animal, so “they” would seem to mean the keepers.`],
think: `Hook: “They” needs a plural noun just before. General idea first, then the reason, then one example.`},
practice: [
{text: `[A] Long before anyone knew its cause, sailors had noticed that fresh fruit seemed to prevent scurvy, a disease that killed many of them on long voyages. [B] In the 1740s a ship’s doctor, James Lind, compared several treatments on twelve sick sailors. [C] Those given oranges and lemons recovered far faster than the rest. [D] Even so, the navy took more than forty years to act on his results.`, qs: [
[`Where does this sentence fit best? **What they did not know was why, or which foods worked best.**`, `[B] | “They” = the sailors. What they did know comes before, and Lind’s test follows as an answer.`, `[A] | “They” would have nothing to refer to.`, `[C] | It would separate the treatments from “Those given oranges”.`, `[D] | By then the test has shown which foods worked.`],
[`Where does this sentence fit best? **He gave each pair something different, from vinegar to sea water.**`, `[C] | “He” = Lind, and the sentence explains “several treatments” before the result.`, `[A] | Nobody has been named yet.`, `[B] | Lind has not been introduced, so “He” has no meaning.`, `[D] | The result has already been given, so the method comes too late.`]]},
{text: `[A] When a language loses its last speaker, more than words disappear. [B] Names for plants often record what they can cure or when they can be eaten. [C] Such knowledge is rarely written down. [D] Recording the last speakers is therefore urgent, even where the language itself cannot be saved.`, qs: [
[`Where does this sentence fit best? **A whole way of understanding a place may go with them.**`, `[B] | “Them” = words. It explains “more than words”, and the plant names are the example.`, `[A] | “Them” has no noun yet.`, `[C] | It would separate the plant names from “Such knowledge”.`, `[D] | “Therefore” needs the idea that knowledge is not written down just before it.`],
[`Where does this sentence fit best? **It lives in conversation, songs and jokes, and dies with the people who share them.**`, `[D] | “It” = such knowledge, which is not written down. This leads to “therefore urgent”.`, `[A] | “It” has no noun.`, `[B] | “It” would mean the language, and the plant names would not follow as an example.`, `[C] | “It” is singular, but “names” is plural, and “Such knowledge” would then follow the wrong idea.`]]},
{text: `[A] Open-plan offices were meant to make people talk. [B] When two companies removed their walls, researchers measured face-to-face conversation before and after. [C] It fell by around seventy per cent. [D] With no walls to hide behind, workers put on headphones and wrote messages instead.`, qs: [
[`Where does this sentence fit best? **The evidence, however, points the other way.**`, `[B] | “However” contrasts with “meant to make people talk”, and the evidence follows.`, `[A] | There is nothing to contrast with yet.`, `[C] | “It fell” must follow the conversation that was measured.`, `[D] | The evidence has already been given, and the last sentence explains it.`],
[`Where does this sentence fit best? **The explanation is not hard to find.**`, `[D] | The fall comes before, and the explanation (nowhere to hide) comes after.`, `[A] | Nothing needs an explanation yet.`, `[B] | The next sentence describes a study, not an explanation.`, `[C] | It would separate “conversation” from “It fell”.`]]}]},

{id: 'r-organise', band: 'C1', title: 'How is the passage organised?',
seen: `In the fuller specification reported by researchers. The question wording was seen only on practice sites, so expect it rarely.`,
learn: `“Which best describes the organisation of the passage?” asks about the **plan**, not the content.

Common plans: **problem → causes → solution**; **claim → evidence → conclusion**; **old view → new evidence → new view**; **two things compared**; **events in time order**; **a general idea → several examples**.

The options are written in general words: “a theory is described and then questioned”. Turn each part of the option into a paragraph number. If one part has no paragraph, the option is wrong.`,
steps: [`Give each paragraph a label of two or three words: its job, not its topic.`, `Write the labels in order.`, `Match every part of the option to a label.`, `Check the **order**.`],
traps: [`A description of only one paragraph.`, `The right parts in the wrong order.`, `One false part inside a long, attractive option.`],
example: {text: `People have long believed that goldfish remember nothing for more than a few seconds.

In one experiment, however, goldfish learned to press a lever at the same hour every day.

It seems that their reputation says more about us than about them.`,
q: [`How is the text organised?`, `A belief is described, evidence against it is given, and a conclusion follows | Paragraph 1, 2 and 3 in that order.`, `A problem is described and two solutions are compared | There is no solution.`, `Evidence is given first, and then a belief is supported | The order is wrong, and the belief is not supported.`, `Several kinds of fish are described in turn, and the most intelligent one is chosen | Only goldfish appear.`],
think: `Labels: common belief → evidence against → conclusion.`},
practice: [
{text: `**(1)** In the 1990s, frogs began to vanish from mountain streams that seemed perfectly clean. No factory or road was near.

**(2)** Pollution was suggested first, then climate. Neither could explain why some streams were affected while others close by were not.

**(3)** The answer came from the frogs’ skin. Biologists found a fungus that blocks the way frogs take in water and salts.

**(4)** Zoos now keep small groups of the most threatened kinds, in the hope of returning them when the streams are safe.`, qs: [
[`Which best describes the organisation of the passage?`, `A mystery, explanations that failed, the real cause, and a response | One part for each paragraph, in order.`, `A solution, its problems, and a better solution | The passage starts with a mystery.`, `Two theories compared in detail, with no conclusion about the cause | A cause is found in paragraph 3.`, `The life of a frog in time order | A frog’s life is not described.`],
[`What is the job of paragraph 2?`, `To reject the first explanations | “Neither could explain …”`, `To prove that pollution was the cause | It says pollution could not explain the pattern.`, `To describe the frogs’ skin | This comes in paragraph 3.`, `To offer a solution | The response comes in paragraph 4.`],
[`Paragraph 4 mainly gives`, `an action taken because of the discovery | Zoos keep small groups to return them later.`, `more evidence about the fungus | The fungus is not discussed there.`, `a reason to doubt paragraph 3 | It depends on paragraph 3.`, `a summary of the first three paragraphs | It adds something new.`]]},
{text: `**(1)** Tourists are said to destroy the places they love. In crowded old towns, this is easy to believe.

**(2)** Yet visitors’ money has also saved places. The terraces of one mountain valley would have been abandoned had travellers not paid to walk through them.

**(3)** The difference lies in who controls the money. Where residents own the guest houses, buildings are repaired; where outside companies do, profits leave and rents rise.

**(4)** The useful question, then, is not how many tourists come but who they pay.`, qs: [
[`Which best describes the organisation of the passage?`, `A common view, a case against it, an explanation of the difference, and a new question | One part for each paragraph.`, `A problem, its history over many centuries, a list of possible solutions, and a warning | There is no history and no list.`, `A personal story followed by general advice | There is no personal story.`, `Two valleys compared in detail | Only one valley is mentioned.`],
[`What is the job of paragraph 3?`, `To explain why results differ from place to place | “The difference lies in …”`, `To repeat the common view | It goes further than both views.`, `To describe the history of one crowded old town | It speaks in general.`, `To give the writer’s travel advice | It explains; it does not advise travellers.`],
[`Which option has the right parts in the wrong order?`, `A counter-example, a common view, a new question, an explanation | All four parts exist, but the common view is first and the question is last.`, `A common view, a counter-example, an explanation, a new question | This order is correct.`, `A list of prices, a complaint, a letter, a reply | These parts are not in the passage.`, `An experiment, its results, and a warning | There is no experiment.`]]}]},

{id: 'r-traps', band: 'C1', title: 'Trap clinic: why wrong options look right',
seen: `The traps come from the sample paper on Dong Thap University’s site, published practice advice and our own analysis.`,
learn: `Wrong options are not random. They are built in a few ways. If you can **name the trap**, you can avoid it.

**Same words:** it copies the passage but changes the meaning. **Too strong:** some → all, may → will. **Too narrow:** a true detail offered as the main idea. **Wrong person or time:** the fact belongs to somebody else. **Reversed:** cause and effect, or more and less, change places. **Not in the text:** sensible, but never stated.

When you check a practice test, write the trap’s name beside each mistake. After two or three tests you will see **your** trap.`,
steps: [`Two options left? Do not ask “Which looks better?”. Ask “What is wrong with this one?”`, `Compare strength words.`, `Check who, when and why.`, `Look for a line that proves it. No line, no answer.`],
traps: [`Changing a good answer only because you feel nervous.`, `Choosing the longest or most difficult option.`, `Using what you know instead of what the text says.`],
example: {text: `Some of the older houses in the street were damaged by the storm, but the school, which is newer, was not.

**Wrong option:** “All the older houses were damaged.”`,
q: [`Which trap is this?`, `Too strong | “Some” has become “all”.`, `Wrong person or thing | The option is still about the older houses.`, `Reversed | Nothing has changed places.`, `Not in the text | The damage is in the text; only the amount is changed.`],
think: `Put the two side by side: “some of the older houses” and “all the older houses”. One word has changed.`},
practice: [
{text: `Researchers followed two groups of new teachers. Those who met an experienced colleague every week were less likely to leave the job than those who did not. The meetings cost little. Head teachers, however, often cancelled them when the school was busy, which was exactly when new teachers needed them most.`, qs: [
[`Wrong option: “Every teacher who had weekly meetings stayed in the job.” Which trap is this?`, `Too strong | “Less likely to leave” does not mean that everyone stayed.`, `Wrong person | It is about the right group.`, `Too narrow | The option is false, not just small.`, `Reversed | The direction is right: meetings helped.`],
[`Wrong option: “New teachers often cancelled the meetings.” Which trap is this?`, `Wrong person | The head teachers cancelled them.`, `Too strong | “Often” is the same in the text.`, `Not in the text | The cancelling is in the text, but someone else did it.`, `Too narrow | The option is false.`],
[`Wrong option: “The meetings improved pupils’ exam results.” Which trap is this?`, `Not in the text | It sounds sensible, but results are never mentioned.`, `Reversed | There is no such pair of ideas to turn around.`, `Same words | “Exam results” does not come from the text.`, `Wrong time | No time is involved.`]]},
{text: `Many readers assume that the novelist Edmund Vale was paid by the word. In fact he was paid by the instalment, and each had to fill a fixed number of pages. His early novels grew longer because they were popular, not the other way round. By the end of his life he had learned to plan each part so that readers would be waiting for the next.`, qs: [
[`Wrong option: “His novels became popular because they were long.” Which trap is this?`, `Reversed | They grew longer because they were popular.`, `Not in the text | Both ideas are in the text, but they have changed places.`, `Too strong | The strength is the same.`, `Wrong person | It is about the right writer.`],
[`Wrong option: “Vale was paid by the word.” Which trap is this?`, `Same words | The words are in the text, but the writer says they are false.`, `Too narrow | The option is false, not just a detail.`, `Reversed | No cause or comparison has been turned around.`, `Too strong | No strength word has changed.`],
[`Main idea question. Wrong option: “Each instalment had a fixed number of pages.” Which trap is this?`, `Too narrow | It is true, but only one detail.`, `Not in the text | It is stated in the second sentence.`, `Too strong | The text says the same thing.`, `Wrong time | It is true of the right time.`]]}]},

{id: 'r-timing', band: 'C1', title: 'Four passages in 60 minutes',
seen: `The total time is official. No official plan for each passage was found, so these minutes are our suggestion.`,
learn: `Passages get harder, so do not give each one 15 minutes. A plan that saves time for checking is **11 + 13 + 15 + 17 minutes**, with **4 minutes** left to transfer and check. On a computer test there is nothing to copy, so use the 4 minutes for marked questions.

That gives you roughly **one and a half minutes per question**, including reading. You can read 2,000 words once. You cannot read them twice.

Change the plan for your target. If you need **B1**, spend longer on passages 1 and 2. If you need **C1**, finish them faster to win time for passage 4.`,
steps: [`Write your finishing times at the top: with a 60-minute clock, 11, 24, 39, 56.`, `Look at the clock only at the end of each passage.`, `If you are late, guess the marked questions and move on.`, `In the last minutes: fill every blank, then return to marked questions.`, `After practice, write down the time for each passage and adjust the plan.`],
traps: [`Trying to finish passage 1 perfectly.`, `Moving late from passage 3 and leaving 8 minutes for passage 4.`, `Changing many answers at the end without a reason from the text.`],
example: {text: `**Plan:** finish passage 1 at minute 11, passage 2 at 24, passage 3 at 39 and passage 4 at 56.

**Hung’s clock:** he finishes passage 2 at minute 31, with two questions marked.`,
q: [`What should Hung do?`, `Keep his guesses for the two questions and start passage 3 now | He is 7 minutes late, and 20 new questions are waiting.`, `Work on the two questions until he is sure | He would lose even more time.`, `Miss out passage 3 | It may hold several marks that he can win.`, `Read passage 2 again from the start to check all ten answers | He cannot pay for a second reading.`],
think: `Planned: 24. Real: 31. Two uncertain marks are worth less than 20 questions he has not seen.`},
practice: [
{text: `Three learners took the same practice test. The first four numbers are the minutes they spent on each passage, in order.

**Nhi** (needs B1): 13, 16, 16, 11. She got 8, 7, 4 and 2 right.

**Son** (needs C1): 16, 16, 15, 9. He got 9, 9, 8 and 3 right.

**Trang** (needs B2): 11, 13, 15, 17, and 4 to check. She got 8, 7, 6 and 4 right.`, qs: [
[`What is the best change for Son?`, `Do passages 1 and 2 faster to win time for passage 4 | He is strong early and has only 9 minutes for the hardest text.`, `Spend longer on passage 1 | He already gets 9 there.`, `Miss out passage 4 | He needs C1, so he needs marks from it.`, `Read every passage twice so that no detail is missed | He is already short of time.`],
[`Why is Nhi’s plan sensible for her target?`, `She gives good time to the passages where she can win marks | Most of her marks come from passages 1 and 2.`, `She spends the most time on passage 4 | She spends the least there.`, `She finishes with 20 minutes left to check all her answers | Her minutes add up to 56.`, `She uses equal time for each passage | Her times are different.`],
[`Who followed the plan in this lesson exactly?`, `Trang | 11, 13, 15, 17, and 4 to check.`, `Nhi | She used 13 and 16 for the first two.`, `Son | He used 16 for passage 1.`, `Nobody | Trang’s minutes match.`]]},
{text: `It is minute 57. Binh has answered 36 questions on a paper test and copied 30 of them. Four questions are empty. He is also unsure about question 12: he chose B, and now he “has a feeling” that it is C, but he has found no line in the text for either.`, qs: [
[`What should Binh do first?`, `Copy the six answers that are not on the sheet | Finished answers are worth nothing until they are on the sheet.`, `Think about question 12 again | One uncertain mark can wait.`, `Read passage 4 again to be sure of it | There are only three minutes left.`, `Check the 30 copied answers | They are already safe.`],
[`What should he do with the four empty questions?`, `Guess all of them | A guess may win a mark; a blank cannot.`, `Leave them empty | This gives no chance of a mark.`, `Answer only one of them carefully | The other three would stay blank.`, `Write two answers for each | Every question has one right answer.`],
[`What should he do about question 12?`, `Keep B unless he finds a line that supports C | A feeling is not a reason to change.`, `Change to C at once | He has no proof for C.`, `Leave it blank | He would lose his chance of a mark.`, `Choose D instead, because B and C are both uncertain | He has no reason to choose D.`]]}]},

// ---------- Listening ----------
{id: 'l-format', band: 'B1', title: `How the Listening paper works`,
seen: `The three parts and 35 questions come from the published exam format. “Played once” comes from the instructions in two universities’ sample papers.`,
learn: `The Listening paper has **3 parts** and **35 questions**, and takes about 40 minutes. Every question has four options and one right answer.

**Part 1** has 8 short announcements or messages, with 1 question each. **Part 2** has 3 conversations, with 4 questions each. **Part 3** has 3 talks, with 5 questions each.

You hear each recording **once**. So the work starts before the sound does: read the questions first, and know what you are waiting for.

In these lessons, play each recording once and answer. After you submit, the script opens. Then listen again with the script and find what you missed.`,
steps: [`Read the question and underline its key words.`, `Look quickly at the four options. What is different between them?`, `Listen for the meaning, not only for the words in the options.`, `Choose an answer as soon as the recording ends.`, `Not sure? Guess, then look at the next question at once.`],
traps: [`Reading the options for the first time while the recording plays.`, `Thinking about the last question while the next answer goes past.`, `Leaving a blank. A guess can be right.`],
example: {text: `Good morning, everyone. The library will close at five o’clock today, not at eight, because of a staff meeting. If you want to borrow books, please take them to the front desk before a quarter to five. The study rooms upstairs are already closed. Thank you.`,
q: [`What time will the library close today?`, `At 5:00 | “Will close at five o’clock today” answers the question.`, `At 4:45 | This is the last time to borrow books.`, `At 8:00 | This is the usual time. The speaker says “not at eight”.`, `At 8:45 | This time is never said.`],
think: `The key words are “close” and “today”. Three times are in the recording or near it, but only one goes with closing today.`},
practice: [
{text: `Attention, passengers. The nine thirty train to Lincoln will now leave from platform six, not platform two. The train is on time. Please have your tickets ready, because staff will check them before you go onto the platform.`, qs: [
[`What has changed?`, `The platform | It is “platform six, not platform two”.`, `The departure time | “The train is on time.”`, `The ticket price | Tickets are checked; prices are not mentioned.`, `The destination | The train still goes to Lincoln.`]]},
{text: `**Woman:** Hi, Ben. Are you coming to the swimming pool after class?

**Man:** I’d love to, but I’ve got a dentist’s appointment at four. How long will you be there?

**Woman:** Until about six. Then we’re all going to have noodles at the place next to the station.

**Man:** Oh, I can make that. I’ll meet you at the restaurant.

**Woman:** Great. I’ll save you a seat.`, qs: [
[`Why can’t Ben go swimming?`, `He has to see a dentist | He has “a dentist’s appointment at four”.`, `He has a class at four | The class ends before that; four is the appointment.`, `He has to catch a train | The station only shows where the restaurant is.`, `He does not like swimming | He says “I’d love to”.`],
[`Where will Ben meet the others?`, `At a restaurant | “I’ll meet you at the restaurant.”`, `At the pool | He cannot get there in time.`, `At the station | The restaurant is next to it.`, `At the dentist’s | He goes there alone.`]]},
{text: `Welcome to the first meeting of the gardening club. My name is Laura, and I started this club three years ago with only four neighbours. Today we have more than forty members. We meet here every Saturday morning, and we grow vegetables for the kitchen at the local primary school. You don’t need any experience. We’ll lend you gloves and tools, and older members will show you what to do. The only thing I ask is that you wear strong shoes, because the ground can be very wet. This morning we’re going to plant tomatoes, so let’s go outside.`, qs: [
[`What does the club do with its vegetables?`, `It gives them to a school kitchen | They grow vegetables “for the kitchen at the local primary school”.`, `It sells them on Saturdays | Saturday is the day they meet.`, `It shares them between neighbours | Neighbours started the club with her.`, `It cooks them for its members | The kitchen belongs to the school.`],
[`What should new members bring or wear?`, `Strong shoes | This is “the only thing I ask”.`, `Gloves | The club lends gloves.`, `Garden tools | The club lends tools.`, `Tomato plants | They will plant tomatoes today, but nobody is asked to bring any.`],
[`How many people belong to the club now?`, `More than forty | “Today we have more than forty members.”`, `Four | This was the number of neighbours at the start.`, `Three | The club is three years old.`, `Fourteen | This only sounds like “forty”.`]]}]},

{id: 'l-words', band: 'B1', title: `Hear the words you already know`,
seen: `A skill you need for every part of the Listening paper.`,
learn: `You may know a word on paper and still miss it by ear. In real speech, words join together and small words almost disappear.

**Linking:** a final consonant joins the next vowel. “Turn it off” sounds like “tur-ni-toff”.

**Weak words:** “to”, “of”, “can”, “have” and “them” are short and quiet. The strong words carry the message. In “I can meet you at two”, you hear MEET and TWO.

**Can or can’t?** “Can” is short and weak. “Can’t” is long and strong. If you are not sure, listen to the next sentence: it usually shows which one is right.

**Endings:** a small “-s” or “-ed” can change the answer: “ticket” or “tickets”, “I work there” or “I worked there”.`,
steps: [`Listen for the strong words first.`, `Put them together into a message.`, `Use grammar and the next sentence to check the small words.`, `After you submit, listen again and read the script aloud with the speaker.`],
traps: [`Stopping at one unknown sound and losing the rest of the sentence.`, `Hearing “can” when the speaker says “can’t”.`, `Missing “used to”, which means the fact is no longer true.`],
example: {text: `Hi, Sam, it’s Nina. I’ve picked up your parcel, but I can’t drop it off tonight, because my car’s still at the garage. Can you come and get it? I’ll be in all evening.`,
q: [`What does Nina want Sam to do?`, `Collect the parcel | “Come and get it” means collect it.`, `Send her a parcel | Nina already has Sam’s parcel.`, `Wait at home tonight | Nina will be in all evening, not Sam.`, `Take her car to the garage | The car is already there.`],
think: `The words run together: “picked up”, “drop it off”, “come and get it”. The reason after “can’t” helps: with no car, Nina cannot bring it.`},
practice: [
{text: `I’m sorry, but you can’t leave your bikes in front of the main entrance. You can leave them behind the building, next to the café. It’s free, and there’s a camera there.`, qs: [
[`Where can people leave their bikes?`, `Behind the building | “You can leave them behind the building.”`, `In front of the entrance | The speaker says “you can’t” about this place.`, `Inside the café | The place is next to the café.`, `Nowhere near here | There is a free place behind the building.`]]},
{text: `My sister used to work at the airport, but she got tired of the night shifts. She’s a receptionist at a hotel in the old town now, and she walks to work.`, qs: [
[`Where does the speaker’s sister work now?`, `At a hotel | She is “a receptionist at a hotel … now”.`, `At an airport | “Used to” means this is no longer true.`, `At a town museum | The hotel is in the old town; no museum is mentioned.`, `At a hospital | The night shifts were at the airport.`]]},
{text: `Before you leave the room, please turn off the lights, but leave the computers on. They need to update tonight. And don’t forget to shut the windows, as it’s going to rain.`, qs: [
[`What should people NOT turn off?`, `The computers | “Leave the computers on.”`, `The lights | These must be turned off.`, `The fans | Fans are not mentioned.`, `The heating | Heating is not mentioned.`]]},
{text: `**Man:** Did you manage to get the tickets for the match?

**Woman:** I got one. There was only one left, so I’ve given it to my brother. He’s a bigger fan than I am.

**Man:** That’s kind of you. We could watch it at my place, then.

**Woman:** I’d like that. I’ll bring some snacks.`, qs: [
[`How many tickets did the woman buy?`, `One | “I got one. There was only one left.”`, `None | She got the last one.`, `Two | There was only one left.`, `Three | No number like this is said.`],
[`Who will use the ticket?`, `The woman’s brother | “I’ve given it to my brother.”`, `The woman | She will watch at the man’s place.`, `The man | He will watch the match at home.`, `The man’s friend | No friend is mentioned.`]]},
{text: `I should have taken an umbrella this morning. The forecast said it would stay dry all day, so I left it at home. Look at me now!`, qs: [
[`What do we learn about the speaker?`, `He got wet | “I should have taken an umbrella” means he did not, and now he regrets it.`, `He lost his umbrella | He left it at home on purpose.`, `He used an umbrella | “Should have” means it did not happen.`, `He missed the forecast | He heard it, but it was wrong.`]]}]},

{id: 'l-predict', band: 'B1', title: `Use the question before you listen`,
seen: `A skill you need for every part of the Listening paper.`,
learn: `You hear the recording once, but you can read the question before it starts. Those seconds tell you **what to wait for**.

Look at the **question word**. “Where” needs a place, “why” needs a reason, “how much” needs a price.

Look for a **limit**: “today”, “first”, “this year”, “the woman”. It tells you which fact to keep. The other facts are there to confuse you.

Look at the options. Four prices? Get ready for more than one number. Four verbs? Listen for an action.`,
steps: [`Find the question word and the limit.`, `Say in your head what you need: “a place, for tomorrow”.`, `Think of other words for the options.`, `While you listen, keep the fact that fits the limit.`],
traps: [`Deciding on the answer from common sense before you listen.`, `Forgetting the limit and choosing the usual time instead of today’s time.`, `Trying to learn all the options by heart.`],
example: {text: `Hello, this is a message for Mrs Lane from Green Street Garage. Your car is ready. We’re open until six on weekdays, but tomorrow is Saturday, so we’ll close at noon. The repair cost eighty pounds, and you can pay by card when you come.`,
q: [`When does the garage close tomorrow?`, `At 12:00 | Tomorrow is Saturday, and it closes “at noon”.`, `At 6:00 | This is the weekday time.`, `At 8:00 | Eighty is the price.`, `It is closed all day | It is open in the morning.`],
think: `Before listening: “when” and “tomorrow”, so wait for a time that belongs to tomorrow. “Until six” comes first, but it is for weekdays.`},
practice: [
{text: `Welcome to Bell’s Bakery. All our bread is half price after five o’clock today. Cakes are not in the sale, but if you buy two, you’ll get a free coffee.`, qs: [
[`What can customers get for half price today?`, `Bread | “All our bread is half price after five.”`, `Cakes | “Cakes are not in the sale.”`, `Coffee | Coffee is free with two cakes.`, `Sandwiches | Sandwiches are not mentioned.`]]},
{text: `Good evening, and welcome to the City Theatre. Tonight’s play starts at seven thirty and lasts for two and a half hours, with a break of twenty minutes. Food and drinks are not allowed in the hall, but the bar on the first floor is open now and during the break.`, qs: [
[`How long is the break?`, `20 minutes | “With a break of twenty minutes.”`, `12 minutes | This only sounds a little like “twenty”.`, `30 minutes | Thirty is part of the starting time.`, `150 minutes | This is the length of the play.`],
[`Where can people eat and drink?`, `On the first floor | The bar there is open.`, `In the hall | Food and drinks are not allowed there.`, `Outside the theatre | Nothing is said about this.`, `On the ground floor | The bar is on another floor.`]]},
{text: `**Woman:** How was the job interview?

**Man:** The questions were fine, but I got there ten minutes late.

**Woman:** Oh no. Was it the traffic?

**Man:** No, the roads were empty. I went to their old office, and they’d moved to the next street.

**Woman:** Did they mind?

**Man:** They were very nice about it. They’re going to phone me on Thursday.`, qs: [
[`Why was the man late?`, `He went to the wrong place | He went to the old office.`, `He was stuck in traffic | “No, the roads were empty.”`, `He got up too late | He does not say this.`, `He had the wrong day | It was the right day.`],
[`What will happen on Thursday?`, `The company will call him | “They’re going to phone me on Thursday.”`, `He will have another interview | No second interview is mentioned.`, `He will start work | He does not have the job yet.`, `The office will move | It has already moved.`]]},
{text: `Students, a quick word about the trip to the science museum. We usually go by train, but this year we’ve hired a coach. It leaves from the school gate at eight. Bring a packed lunch, because the museum café is being repaired.`, qs: [
[`How will the students travel this year?`, `By coach | “This year we’ve hired a coach.”`, `By train | “Usually” means other years.`, `By car | Cars are not mentioned.`, `On foot | They only meet at the school gate.`]]}]},

{id: 'l-numbers', band: 'B1', title: `Numbers, times, dates and prices`,
seen: `Detail is named in the exam format. Times, dates and amounts come up in the sample papers of two universities.`,
learn: `A recording often has **two or three numbers**, and the options use all of them. Hearing a number is not enough. You must know what it belongs to.

**-teen or -ty?** In “thirTEEN” the end is strong and long. In “THIRty” the beginning is strong and the end is short.

**Times:** “half past six” is 6:30, “a quarter to six” is 5:45, and “ten past six” is 6:10. With “to”, the hour has not come yet.

**Small sums:** sometimes you must add or take away. “It starts at nine and lasts ninety minutes” means it ends at 10:30.`,
steps: [`Check what the question needs: a start, an end, a price for one, or a total.`, `Write each number with a one-word label: “9 open, 5 close”.`, `Listen for a change: “not … but …”, “now”, “instead”.`, `Do the sum if you need one, then choose.`],
traps: [`Choosing the first number you hear.`, `Mixing up 13 and 30, or 15 and 50.`, `Hearing “a quarter to six” as a quarter past six.`],
example: {text: `This week only, winter coats are down from ninety pounds to sixty. And if you’re a student, show us your card and we’ll take another ten pounds off.`,
q: [`How much will a student pay for a coat this week?`, `£50 | Sixty pounds, less ten for students.`, `£60 | This is the price for other customers.`, `£80 | This takes ten from the old price.`, `£90 | This is the old price.`],
think: `Notes: 90 old, 60 now, minus 10 student. The question says “a student”, so one more step is needed.`},
practice: [
{text: `The next guided tour of the castle begins at a quarter to three. Tours take forty minutes. Please wait by the large clock, and don’t be late, because we can’t let people join after the start.`, qs: [
[`What time does the next tour start?`, `2:45 | “A quarter to three” is fifteen minutes before three.`, `3:15 | This is a quarter past three.`, `3:00 | The tour starts before three.`, `2:40 | Forty minutes is how long the tour takes.`]]},
{text: `Hi, it’s Dan from the sports centre. You asked about the yoga class. It’s on Tuesdays, and there are thirteen people in the group at the moment, so there’s room for two more. It costs thirty pounds a month.`, qs: [
[`How many people are in the yoga class now?`, `13 | “Thirteen people in the group at the moment.”`, `30 | This is the price in pounds.`, `15 | This would be the full class, after two more join.`, `2 | This is the number of free places.`]]},
{text: `**Woman:** Two adults and three children, please.

**Man:** That’s twelve pounds for each adult. Children under five are free. How old are yours?

**Woman:** Three, eight and ten.

**Man:** Then it’s six pounds each for the two older ones. That’s thirty-six altogether.

**Woman:** Here you are. Is the last entry at half past four?

**Man:** It was in winter. From April it’s half past five, and we close an hour later.`, qs: [
[`How much does the woman pay?`, `£36 | “That’s thirty-six altogether.”`, `£24 | This is only the two adults.`, `£42 | This counts the youngest child, who is free.`, `£30 | This is not the total.`],
[`How many of the children need a ticket?`, `Two | The three-year-old is free.`, `Three | Children under five do not pay.`, `One | Both older children pay.`, `None | Only children under five are free.`],
[`What time does the place close now?`, `6:30 | The last entry is 5:30, and it closes “an hour later”.`, `5:30 | This is the last entry now.`, `4:30 | This was the last entry in winter.`, `7:30 | It closes one hour after the last entry, not two.`]]},
{text: `Our first shop opened in 1995 with a staff of three. Ten years later we moved to this street, and last year we opened our twentieth shop.`, qs: [
[`When did the shop move to this street?`, `In 2005 | Ten years after 1995.`, `In 1995 | This is when the first shop opened.`, `In 1998 | Three is the number of staff.`, `Last year | This is when the twentieth shop opened.`]]}]},

{id: 'l-alike', band: 'B1', title: `Words that sound alike`,
seen: `A published B1 course book teaches these distracting words. We did not confirm an example in a sample paper.`,
learn: `Some wrong options are made from **sounds**, not from meaning. You hear a word, see a similar one, and choose too fast.

**Similar sounds:** walk and work, coast and cost, live and leave, coffee and copy.

**Same sound, different word:** weather and whether, wait and weight, meet and meat.

**Same word, different meaning:** a “match” can be a game or a small stick for fire. You can “book” a table and read a book.

**Opposites:** the speaker says “not cheap”, and an option says “cheap”. One small “not” changes everything.`,
steps: [`Do not trust an option only because you heard the word.`, `Ask: what was the topic of the sentence?`, `Check that the option fits the topic, not only the sound.`, `Listen for “not”, “no”, “never” and “hardly”.`],
traps: [`An option with the same word but another meaning.`, `An option with a word that only sounds the same.`, `An option that says the opposite.`],
example: {text: `I’ve booked a table for six people at the Italian restaurant. It isn’t cheap, but the food is excellent, and it’s only a short walk from my office.`,
q: [`What has the speaker done?`, `Arranged a meal | Booking a table means arranging to eat there.`, `Bought a book | “Booked” here means reserved.`, `Started work at a restaurant | “A short walk”, not “work”.`, `Found somewhere cheap | “It isn’t cheap.”`],
think: `Each wrong option uses a sound or a word from the recording: booked and book, walk and work, isn’t cheap and cheap. The topic is a meal.`},
practice: [
{text: `I don’t mind the early start, and the people are friendly. But I live an hour away, so I walk to the station in the dark every morning. I’d like to find something closer.`, qs: [
[`What is the speaker unhappy about?`, `The journey | The place is an hour away, and they want “something closer”.`, `The other workers | “The people are friendly.”`, `The early start | “I don’t mind the early start.”`, `The dark office | It is dark on the way to the station.`]]},
{text: `**Man:** Do you know whether the museum is open on Mondays?

**Woman:** It isn’t. It’s open every other day of the week, though.

**Man:** Then let’s go on Tuesday. Shall we meet at the bank?

**Woman:** Which bank? There are three in that street.

**Man:** Sorry, I mean the river bank, by the old bridge.

**Woman:** Oh, I see. That’s a lovely place to wait.`, qs: [
[`What does the man ask about first?`, `Opening days | “Whether the museum is open on Mondays.”`, `The weather | He says “whether”, which means “if”.`, `Ticket prices | Prices are not mentioned.`, `The way to the museum | He asks about days, not directions.`],
[`Where will they meet?`, `Beside a river | “The river bank, by the old bridge.”`, `Outside a bank with money machines | He means the other kind of bank.`, `In front of the museum | They will go to the museum later.`, `At the woman’s house | No house is mentioned.`]]},
{text: `Passengers are asked not to leave their bags on the seats. The bus is full today, and some people are standing. There’s space for large bags at the back.`, qs: [
[`What does the speaker want passengers to do?`, `Move their bags | Bags should not be on the seats; there is space at the back.`, `Leave the bus | “Leave” here means put or keep.`, `Stand at the back | The bags go to the back.`, `Show their tickets | Tickets are not mentioned.`]]},
{text: `The hotel was hardly noisy at all, which surprised me, because it’s right on the coast road. The only problem was the cost. We paid far more than we’d planned.`, qs: [
[`What was the problem with the hotel?`, `The price | “The only problem was the cost.”`, `The noise | “Hardly noisy at all” means it was quiet.`, `The position on the coast | “Coast” only sounds like “cost”.`, `The plan of the rooms | “Planned” is about money.`]]},
{text: `The match has been put off until Saturday, because the ground is under water after the storm. Tickets for today can still be used then.`, qs: [
[`What has happened?`, `A game has been moved to another day | “Put off until Saturday” means it will be played later.`, `A fire has been put out with water | “Put off” is not “put out”, and this match is a game.`, `A storm is expected on Saturday | The storm has already happened.`, `Fans must now buy new tickets for the game | Today’s tickets “can still be used”.`]]}]},

{id: 'l-paraphrase', band: 'B1', title: `Same idea, different words`,
seen: `A skill you need for every part. A 2015 training guide tells question writers to use different words from the recording.`,
learn: `The right option usually says the same thing in **simpler or different words**. The recording says “It’s been cancelled”. The option says “It will not take place”.

Wrong options often **repeat words** from the recording. So a familiar word is a reason to check, not a reason to choose.

Three common changes: a **general word** (“bus” becomes “transport”), an **opposite with not** (“far” becomes “not near”), and a **phrasal verb** (“put off” becomes “delay”).`,
steps: [`Read the options and think of another way to say each one.`, `Listen to the whole sentence, not to one word.`, `Say the message in your own simple words.`, `Choose the option that matches your words.`],
traps: [`Choosing an option because it repeats three words from the recording.`, `Rejecting the right option because you did not hear its words.`],
example: {text: `I’m afraid Doctor Reed is off sick today. We can offer you a time with one of her colleagues this afternoon, or you can see her next Monday.`,
q: [`What is the caller told?`, `The doctor is not at work | “Off sick” means ill and not at work.`, `The doctor is off to see a sick person | It repeats “off” and “sick”, but the doctor is the one who is ill.`, `There are no times this afternoon | Another doctor is free this afternoon.`, `The doctor starts work at the clinic on Monday | She already works there.`],
think: `The right option shares almost no words with the recording. The second option shares two, and it is wrong.`},
practice: [
{text: `I’m sorry, but we’ve run out of the vegetable soup. The tomato soup is just as good, and it doesn’t have any meat in it either.`, qs: [
[`What does the waiter say about the vegetable soup?`, `There is none left | “We’ve run out of” it.`, `It has meat in it | “Either” shows that both soups have no meat.`, `It is better than the tomato soup | The tomato soup is “just as good”.`, `It takes a long time to cook | Cooking time is not mentioned.`]]},
{text: `Hi, Mum. I’ve landed safely. My bag hasn’t turned up yet, but the airline thinks it’s on the next flight. I’ll ring you from the hotel.`, qs: [
[`What is the speaker’s problem?`, `His luggage has not arrived | “My bag hasn’t turned up yet.”`, `His flight was late | He has landed; the next flight has the bag.`, `He cannot find his hotel | He will call from the hotel later.`, `He turned the wrong way | “Turned up” means arrived.`]]},
{text: `**Woman:** What did you think of the course?

**Man:** It was worth every penny. The teacher explained things so clearly.

**Woman:** I thought about signing up, but I’m snowed under at work until June.

**Man:** They’re running it again in September.

**Woman:** Oh, that would suit me much better.`, qs: [
[`What does the man think of the course?`, `It was good value | “Worth every penny” means the money was well spent.`, `It was too expensive | “Worth every penny” is praise.`, `It cost only a penny | The phrase is not about a real penny.`, `It was difficult to follow | The teacher was very clear.`],
[`Why hasn’t the woman joined the course?`, `She is too busy | “Snowed under at work” means having too much work.`, `The weather is bad | “Snowed under” is not about snow here.`, `She has not signed the form | “Signing up” means joining.`, `The course is full | Nobody says this.`],
[`When could the woman take the course?`, `In the autumn | It runs again in September, which suits her.`, `In June | June is when her busy time ends.`, `In the spring | No spring course is mentioned.`, `Next week | She is busy until June.`]]},
{text: `The new sports hall won’t be ready in time for the start of term. Until it is, all indoor games will be cancelled. Outdoor activities will go ahead as usual.`, qs: [
[`What are students told?`, `The hall will be finished late | It “won’t be ready in time”.`, `The hall is ready to use | It says the opposite.`, `All sport has been stopped | Outdoor activities continue.`, `The term will start later | Only the hall is late.`]]}]},

{id: 'l-detail', band: 'B1', title: `Detail: people, things and actions`,
seen: `Detail is named in the exam format. It was the most common type in the two sample papers we studied: 38 of 70 questions.`,
learn: `A detail question asks for one fact that the speaker **says**: who, what, which, where or how.

Typical questions: “What does the woman need?”, “Who will drive?”, “Which bag does he buy?”

Most or all of the options may be **in the recording**. The skill is to tie each one to the right person, time or action.

The questions usually follow the order of the recording. When you hear the answer to question 2, question 1 has gone.`,
steps: [`Underline who and what the question is about.`, `Listen for each option and put a small mark: yes, no, or other person.`, `Keep the option that matches the question exactly.`],
traps: [`A true fact about the wrong person.`, `A plan that somebody rejects.`, `Something that happened before, when the question asks about now.`],
example: {text: `**Man:** Have you got everything for the picnic?

**Woman:** Nearly. I’ve made the sandwiches, and Tom’s bringing fruit. We still need something to drink.

**Man:** I’ll get some juice on the way.

**Woman:** Perfect. My sister was going to bake a cake, but she hasn’t had time.`,
q: [`What will the man bring?`, `Drinks | “I’ll get some juice on the way.”`, `Fruit | Tom is bringing this.`, `Sandwiches | The woman has made these.`, `A cake | Nobody is bringing a cake.`],
think: `All four things are in the recording. Tie each one to a person: sandwiches and the woman, fruit and Tom, juice and the man, cake and nobody.`},
practice: [
{text: `Hello, this is Rosa from flat twelve. I’m going away on Friday for a week. Could you feed my cat? My neighbour usually does it, but he’s in hospital. You don’t need to water the plants, as my mother will come in for those.`, qs: [
[`What does Rosa ask the listener to do?`, `Look after a pet | “Could you feed my cat?”`, `Water some plants | Her mother will do this.`, `Visit a neighbour | He is in hospital, but she does not ask for a visit.`, `Meet her mother | Her mother will come by herself.`]]},
{text: `**Woman:** I’m looking for a rucksack for walking. This red one’s nice.

**Man:** It is, but it isn’t waterproof. The grey one is, and it has more pockets.

**Woman:** It looks heavy, though.

**Man:** Try the green one, then. It’s waterproof too, and it’s the lightest we have.

**Woman:** Oh, yes. That’s much better. I’ll take it.

**Man:** Would you like a water bottle with it? They’re free this week.

**Woman:** I’ve got one at home, thanks.`, qs: [
[`Which rucksack does the woman buy?`, `The green one | “That’s much better. I’ll take it.”`, `The red one | It is not waterproof.`, `The grey one | She thinks it is heavy.`, `None of them | She says “I’ll take it”.`],
[`Why does she choose it?`, `It is light | “It’s the lightest we have.”`, `It has more pockets | This is the grey one.`, `It is cheaper | Prices are not discussed.`, `It is her favourite colour | She first liked the red one.`],
[`What does she say about the water bottle?`, `She does not need it | “I’ve got one at home, thanks.”`, `She will pay for it | The bottles are free.`, `She will come back for it | She says nothing about coming back.`, `She wants a bigger one | Size is not mentioned.`]]},
{text: `Our school cook, Mr Price, is leaving after twenty years. The students have made him a card, and the teachers have collected money for a present. On Friday, his wife will bring a cake, and the school band will play in the dining room at one o’clock.`, qs: [
[`What have the students done?`, `Made a card | “The students have made him a card.”`, `Collected money | The teachers did this.`, `Baked a cake | His wife will bring a cake.`, `Bought a present | The money for it is from the teachers.`],
[`Where will the band play?`, `In the dining room | “In the dining room at one o’clock.”`, `In the playground | This place is not mentioned.`, `In the school kitchen | He works there, but the band will not play there.`, `At Mr Price’s home | The party is at school.`]]}]},

{id: 'l-place', band: 'B1', title: `Where are they, and who is speaking?`,
seen: `A published B1 course book teaches questions on place, speaker and activity. We did not find them in the two sample papers we studied.`,
learn: `Some questions ask **where** the speakers are, **who** they are, or **what they are doing**. The speaker does not usually say it directly. You collect clues.

Typical questions: “Where does this conversation take place?”, “Who is probably speaking?”, “What are they doing?”

Good clues are **job words** (“Open wide, please”), **things in the place** (“platform”, “menu”, “X-ray”) and **how polite** the speakers are.

Find **two clues**. A place that is only mentioned, such as “I’ve just come from the airport”, is not where they are now.`,
steps: [`Read the four places or jobs and think of words for each one.`, `Write down two clue words while you listen.`, `Choose the option that fits both clues.`],
traps: [`Choosing a place because its name is in the recording.`, `Using only one clue. A “ticket” can be for a train, a cinema or a parking fine.`],
example: {text: `**Woman:** Have you taken anything like this before?

**Man:** Only for headaches.

**Woman:** Then take one of these after meals, twice a day. If you still feel bad on Friday, go back to your doctor.

**Man:** Thank you. How much is that?`,
q: [`Where are the speakers?`, `In a chemist’s | She explains the medicine, and he asks the price.`, `In a doctor’s room | “Go back to your doctor” shows she is not the doctor.`, `In a restaurant | “Meals” only tells him when to take the medicine.`, `In a hospital bed | He is buying something and leaving.`],
think: `Clue 1: “take one … twice a day” means medicine. Clue 2: “How much is that?” means a shop. Together they give a chemist’s.`},
practice: [
{text: `**Man:** Window or aisle?

**Woman:** Window, please. And can I take this bag with me?

**Man:** Let me see. Yes, that’s small enough. The big one goes on the belt. Boarding is at gate fourteen, from ten past six.`, qs: [
[`Where does this conversation take place?`, `At an airport | Bags, a gate and boarding are all airport clues.`, `At a train station | Trains have platforms, not gates and boarding.`, `In a bag shop | She is travelling with the bags.`, `On a plane | They have not boarded yet.`],
[`What is the man’s job?`, `Checking in passengers | He gives seats and takes bags.`, `Flying planes | A pilot does not do this.`, `Cleaning windows | “Window” means a window seat.`, `Selling bags | He only looks at the size.`]]},
{text: `Right, everybody, books closed, please. You’ve got forty minutes. Write your name at the top of the first page, and don’t start until I tell you. If you need more paper, put your hand up.`, qs: [
[`Who is probably speaking?`, `A teacher | Books closed, forty minutes and hands up point to a test in class.`, `A writer | The students write, not the speaker.`, `A librarian | A librarian does not give a test.`, `A shop assistant | Paper is for the test, not for sale.`]]},
{text: `**Woman:** Can you pass me the smaller brush? I want to do the edges.

**Man:** Here. Shall I start on the second wall?

**Woman:** Wait until this one’s dry. And move the sofa a bit, or we’ll get blue all over it.`, qs: [
[`What are the speakers doing?`, `Painting a room | A brush, a wall, waiting for it to dry, and the colour blue.`, `Cleaning a sofa | They are moving it to keep it clean.`, `Building a wall | The wall is already there.`, `Brushing their hair | The brush is for the edges of the wall.`]]},
{text: `**Man:** It’s the third time this month. The screen goes black after ten minutes.

**Woman:** I see. Have you got the receipt with you?

**Man:** Yes, here. I only bought it in May.

**Woman:** Then it’s still under guarantee. We’ll send it away, and you should have it back in a week.`, qs: [
[`What is the relationship between the speakers?`, `Customer and shop assistant | A receipt, a guarantee and a repair.`, `Patient and doctor | The problem is with a machine.`, `Student and teacher | Nothing is about a school.`, `Husband and wife | They speak politely, like strangers at work.`],
[`What are they talking about?`, `A computer with a fault | “The screen goes black after ten minutes.”`, `A film with a bad ending | “Screen” is part of the machine.`, `A lost receipt | He has the receipt with him.`, `A late delivery | He has had it since May.`]]}]},

{id: 'l-topic', band: 'B1', title: `Topic and purpose of a short message`,
seen: `Main idea and speaker’s purpose are named in the exam format, and Part 1 of the sample papers has questions like these.`,
learn: `**Topic** is what the message is about. **Purpose** is what the speaker wants to do with it: tell, warn, invite, thank, remind, advertise, complain or apologise.

Typical questions: “What is the woman talking about?”, “What is the purpose of the message?”, “Why is the man calling?”

Phrases that show purpose: “I’m calling to …”, “This is to let you know …”, “Don’t forget …”, “Would you like to …?”, “I’m sorry about …”

The answer must fit the **whole** message. One detail is too small.`,
steps: [`Listen carefully to the first sentence.`, `Notice words that come back again and again. They give the topic.`, `Ask: what should the listener know, feel or do after this?`, `Choose the option that covers the whole message.`],
traps: [`Choosing one detail as the topic.`, `Missing a purpose that comes at the end, after a long greeting.`],
example: {text: `Hi, Lucy, it’s Mark. I had a great time at your party on Saturday. The food was wonderful, and your friends were so nice. Anyway, I think I left my grey jacket on a chair in the kitchen. Could you have a look for me?`,
q: [`Why is Mark calling?`, `To ask about something he lost | The request comes at the end: “Could you have a look for me?”`, `To thank Lucy’s friends for the food | He praises both, but this is only the beginning.`, `To invite Lucy to a party | The party has already happened.`, `To say sorry for leaving early | He left a jacket, not the party early.`],
think: `“Anyway” shows that the real reason is coming. Everything before it is polite talk.`},
practice: [
{text: `Do you sit at a desk all day? Does your back hurt in the evening? Come to Fit and Well in Mill Road. Our trainers will make a plan just for you, and your first visit is free. Call us today.`, qs: [
[`What is the purpose of this message?`, `To advertise a gym | It gives a problem, an offer and “Call us today”.`, `To describe an office job | The desk is only an example.`, `To give medical results | It speaks to everyone, not to one patient.`, `To warn people about a road | Mill Road is the address.`]]},
{text: `This is a message for all residents. The lift will be out of order again tomorrow while engineers look at it. We know this has been difficult, especially for older people, and we’re very sorry. If you need help with shopping, please call the office.`, qs: [
[`What is the message mainly about?`, `A lift that is not working | The lift, the engineers and the apology all belong to this topic.`, `Help with shopping | This is one detail at the end.`, `Jobs for engineers | The engineers are coming to repair it.`, `A new office for older people | The office is only the place to call.`]]},
{text: `Hello, Mr Dean, it’s Karen from the bookshop. The history book you wanted has come in. We’ll keep it for you behind the desk until the end of the month. We’re open every day except Sunday.`, qs: [
[`Why is Karen calling?`, `To say that an order has arrived | “The history book you wanted has come in.”`, `To ask for a book back | A shop sells books; this is not a library.`, `To say the shop will close | It is open every day except Sunday.`, `To suggest a different book | It is the book he wanted.`]]},
{text: `Before we land, I’d like to tell you about the airport. It’s very large, and the walk to passport control takes about fifteen minutes. If you’re changing planes, follow the yellow signs, not the blue ones. Staff in green jackets can answer your questions.`, qs: [
[`What is the speaker’s purpose?`, `To help passengers find their way | Walk, signs and staff all help people in the airport.`, `To describe what the staff wear | The jackets are one detail.`, `To warn passengers about a delay | No delay is mentioned.`, `To explain how to land a plane | “Before we land” gives the time.`]]},
{text: `Thank you for staying at the Lakeside Hotel. We hope you enjoyed it. In your room you’ll find a short form with five questions. Please take two minutes to fill it in, because your ideas really help us. You can leave it at the front desk with your key.`, qs: [
[`What does the speaker want?`, `Opinions from guests | The form and “your ideas really help us” show this.`, `Payment for the room | Money is not mentioned.`, `A longer stay | The guests are leaving.`, `A lost key | They give the key back as usual.`]]},
{text: `Don’t forget, everyone, that the photo competition ends this Friday. We’ve had some lovely pictures already, but there’s still time to send yours. The subject is “my street”, and you can send up to three.`, qs: [
[`What is the speaker doing?`, `Reminding people about a date | “Don’t forget … ends this Friday.”`, `Giving a prize to a winner | The competition is still open.`, `Complaining about some pictures | The pictures are “lovely”.`, `Teaching people how to take photos | There is no advice about taking photos.`]]}]},

{id: 'l-request', band: 'B1', title: `Requests, suggestions and instructions`,
seen: `Questions about what a speaker wants are in the sample papers. Instructions are one of the text types in the exam format.`,
learn: `These questions ask what somebody **should do**: “What does the teacher want the students to do?”, “What does the man suggest?”, “What should you do first?”

**Requests:** “Could you …?”, “I’d like you to …”, “Please make sure …”, “Would you mind …?”

**Suggestions:** “Why don’t we …?”, “How about …?”, “You could …”, “If I were you, …”

**Instructions:** a verb at the start (“Press the green button”). Listen for the order: “first”, “then”, “before”, “after”, “once”. The order you hear is not always the order you do. In “Before you open the box, wash your hands”, washing comes first.`,
steps: [`Check who should do the action: the listener, the speaker or another person.`, `Listen for a request, suggestion or instruction phrase.`, `For steps, number them in the order you do them.`, `Watch for “don’t”, “instead” and “unless”.`],
traps: [`Choosing an action that the speaker will do.`, `Choosing an action that the speaker says not to do.`, `Following the order of the words instead of “before” and “after”.`],
example: {text: `To use the washing machine, put your clothes in and close the door. Before you press start, choose the right programme on the left. The powder goes in the small drawer at the top, and please don’t use more than one spoon.`,
q: [`What must you do before you press start?`, `Choose a programme | “Before you press start, choose the right programme.”`, `Open the door | You close the door at the beginning.`, `Take out the drawer | The powder goes in the drawer; it stays in the machine.`, `Use two spoons of powder | “Don’t use more than one spoon.”`],
think: `“Before” turns the order round: the programme comes first, then start.`},
practice: [
{text: `Please listen carefully. Your essays are due on Wednesday, but I won’t be here on that day. Don’t email them to me. Leave them in the box outside my office, and I’ll collect them on Thursday.`, qs: [
[`What does the teacher want the students to do?`, `Put their essays in a box | “Leave them in the box outside my office.”`, `Send their essays by email | “Don’t email them to me.”`, `Meet her on Wednesday | She will not be there.`, `Finish their essays on Thursday | On Thursday she collects them.`]]},
{text: `**Woman:** My phone’s so slow these days. I think I need a new one.

**Man:** Have you tried deleting some of your photos? You’ve got thousands.

**Woman:** But I want to keep them.

**Man:** Then copy them onto your computer first. That’s what I did, and mine’s like new.

**Woman:** All right, I’ll do that tonight. If it doesn’t work, will you come to the shop with me?

**Man:** Of course.`, qs: [
[`What does the man suggest?`, `Moving the photos to a computer | “Copy them onto your computer first.”`, `Buying a faster phone | This was the woman’s idea.`, `Taking fewer photos | He talks about photos she already has.`, `Going to the shop tonight | The shop is only if the plan does not work.`],
[`What will the woman do tonight?`, `Follow the man’s advice | “All right, I’ll do that tonight.”`, `Look for a new phone | She will try his idea first.`, `Borrow his computer | She has her own computer.`, `Print her photos | Printing is not mentioned.`]]},
{text: `This is how to make our quick bread. Mix the flour, salt and warm water in a large bowl. Cover the bowl with a cloth and leave it for an hour. While you’re waiting, heat the oven. Once the bread has grown to twice its size, shape it with your hands and bake it for half an hour. Don’t cut it until it’s cool.`, qs: [
[`What should you do while the bread is under the cloth?`, `Heat the oven | “While you’re waiting, heat the oven.”`, `Shape the bread | You do this after it has grown.`, `Add warm water | This is part of the first step.`, `Wash the bowl | Washing is not mentioned.`],
[`When can you cut the bread?`, `After it cools | “Don’t cut it until it’s cool.”`, `Before it is baked | It is shaped, not cut, before baking.`, `As soon as it leaves the oven | It is still hot then.`, `When it is twice its size | At this point you shape it.`]]},
{text: `If you’re walking to the lake, go past the church and take the second path on the left. Don’t take the first one, because it goes through a farm, and the farmer doesn’t like visitors. When you reach the bridge, don’t cross it. The lake is on your right.`, qs: [
[`What should walkers do at the bridge?`, `Stay on the same side | “Don’t cross it. The lake is on your right.”`, `Cross it and turn right | They must not cross it.`, `Take the second path | This is after the church.`, `Ask the farmer the way | He does not like visitors.`]]}]},

{id: 'l-reason', band: 'B1', title: `Reasons and causes`,
seen: `Seen in both sample papers we studied: 8 of 70 questions.`,
learn: `A reason question asks **why** something happened or why somebody did it: “Why is the girl excited?”, “What caused the delay?”

The speaker may not say “because”. Listen for “so”, “that’s why”, “as”, “since”, “due to”, “the thing is …”, or a short question: “How come?”

Sometimes the speaker **rejects** a reason first: “It’s not the money. It’s the hours.” The real reason comes after.`,
steps: [`Turn the question into a sentence: “She left early because …”`, `Listen just before and just after that event.`, `Cross out any reason that the speaker rejects.`, `Test your answer: does this really cause the event?`],
traps: [`A true fact that is not the reason.`, `The result instead of the cause.`, `A reason that the other person guesses, and that is wrong.`],
example: {text: `**Man:** You’re giving up your flat? Is the rent too high?

**Woman:** The rent’s fine, and I love the area. The thing is, my company’s moving to the coast, and I don’t want to drive two hours a day.

**Man:** I can understand that.`,
q: [`Why is the woman leaving her flat?`, `Her job is moving | “The thing is, my company’s moving to the coast.”`, `Her rent is too high | This is the man’s guess. She says “The rent’s fine”.`, `She wants to live by the sea | The coast is where her company is going.`, `She dislikes the area | “I love the area.”`],
think: `The man offers one reason, and the woman rejects it. “The thing is” brings the real one.`},
practice: [
{text: `Ladies and gentlemen, we’re sorry that this train has stopped. There’s nothing wrong with the train itself. A tree has fallen across the line in front of us after last night’s wind, and workers are moving it now. We should be on our way in about twenty minutes.`, qs: [
[`Why has the train stopped?`, `Something is on the line | “A tree has fallen across the line.”`, `The train has a fault | “There’s nothing wrong with the train itself.”`, `The wind is too strong now | The wind was last night.`, `The workers are on strike | They are moving the tree.`]]},
{text: `**Woman:** You look pleased. Did you pass your driving test?

**Man:** That’s next week. No, I’ve just heard from the photo magazine. They’re going to use one of my pictures on the cover.

**Woman:** That’s amazing! Which one?

**Man:** The old fisherman mending his net. I nearly didn’t send it, because the light was so poor.

**Woman:** So why did you?

**Man:** My sister said his face told a whole story. She was right.

**Woman:** Will they pay you?

**Man:** Not much, but that’s not why I did it. I just wanted people to see it.`, qs: [
[`Why is the man happy?`, `His photo will be on a magazine cover | “They’re going to use one of my pictures on the cover.”`, `He has passed his driving test | The test is next week.`, `He has got a job at a magazine | They are using one picture; it is not a job.`, `He has been paid a lot of money for a picture | The pay is “not much”.`],
[`Why did he almost not send the picture?`, `The light was bad | “Because the light was so poor.”`, `The fisherman said no | The fisherman’s opinion is not mentioned.`, `His sister did not like it | She liked it.`, `It was too old | The fisherman is old, not the picture.`],
[`Why did he send the picture to the magazine?`, `He hoped people would see it | “I just wanted people to see it.”`, `He needed the money | “That’s not why I did it.”`, `The magazine asked for it | He decided to send it.`, `The woman told him to | His sister encouraged him.`]]},
{text: `People often ask why we don’t open the garden in July. They think it’s too hot for the flowers, but the flowers are fine. July is when the birds on the lake have their young, and they need quiet. So we close for four weeks, and we use the time to paint the visitor centre.`, qs: [
[`Why does the garden close in July?`, `To protect the birds | The birds have their young and “need quiet”.`, `To save the flowers from the heat | People think so, but “the flowers are fine”.`, `To paint the visitor centre | They use the time for this; it is not the reason.`, `To give the staff a holiday | The staff paint during that time.`]]},
{text: `I’ve stopped taking the bus to work. It isn’t slow, and it’s cheap enough. But since they changed the timetable, the first one gets me there at ten past eight, and I start at eight. So now I cycle, and I’ve lost two kilos.`, qs: [
[`Why did the speaker stop taking the bus?`, `It arrives too late | It gets there at 8:10, and work starts at 8:00.`, `It costs too much | “It’s cheap enough.”`, `It takes too long | “It isn’t slow.”`, `She wanted to lose weight | Losing weight is a result of cycling.`]]}]},

{id: 'l-part1', band: 'B1', title: `Part 1: eight short messages`,
seen: `Eight recordings with one question each is the official format. The routine is study advice.`,
learn: `Part 1 has eight recordings that have **nothing to do with each other**. Each one has a new speaker, a new place and one question.

In the two sample papers we studied, 10 of the 16 questions in Part 1 asked for a **detail**. The others asked about purpose, a request, the topic or an inference.

The marks here are the easiest to win, so do not carry one bad answer into the next recording. **Finish, guess, forget, look at the next question.**`,
steps: [`Use the instruction time to read as many of the eight questions as you can.`, `Mark each question: detail, purpose, request or topic.`, `Listen, choose, and move your eyes down at once.`, `If you missed it, guess. Do not try to remember the recording.`],
traps: [`Still thinking about question 3 when recording 4 begins.`, `Waiting for the topic of the last message to continue.`],
example: {text: `Good afternoon. This is a call for the owner of a silver Toyota, parked by the side door. You’re not in trouble, but your lights are on, and your battery will soon be flat. Please go back to your car.`,
q: [`Why should the driver go back to the car?`, `The lights are on | “Your lights are on, and your battery will soon be flat.”`, `The car is blocking a door | It is by the side door; nobody complains.`, `The driver must pay a fine | “You’re not in trouble.”`, `A tyre is flat | The battery will be flat.`],
think: `A reason question in one short message. “But” brings the important part.`},
practice: [
{text: `You have reached Dr Moore’s surgery. We are closed for lunch and will open again at two. For repeat medicine, press one. To change an appointment, please call back after two. If this is an emergency, hang up and dial 115.`, qs: [
[`What should you do to change an appointment?`, `Phone again later | “Please call back after two.”`, `Press one | This is for repeat medicine.`, `Dial 115 | This is for an emergency.`, `Leave a message | This is not offered.`]]},
{text: `Hi, everyone, it’s Joe, your guide. Tomorrow’s boat trip is off, I’m afraid, because the sea will be rough. We’ve arranged a bus tour of the old villages instead. You’ll still get your lunch, and we’ll meet at the same time, by the hotel pool.`, qs: [
[`What will be different tomorrow?`, `The activity | A bus tour “instead” of the boat trip.`, `The meeting time | “At the same time.”`, `The guide | Joe is still the guide.`, `The lunch | “You’ll still get your lunch.”`]]},
{text: `Shoppers, please note that the car park closes at nine tonight, one hour before the shops. If your car is still inside after nine, you won’t be able to get it until seven tomorrow morning.`, qs: [
[`When do the shops close tonight?`, `At 10:00 | The car park closes at nine, “one hour before the shops”.`, `At 9:00 | This is the car park.`, `At 8:00 | The shops close after the car park, not before it.`, `At 7:00 | This is when the car park opens again.`]]},
{text: `Mum, it’s me. I know I said I’d cook tonight, but I’ve got to stay at work. There’s some soup in the fridge, so you only need to warm it up. Oh, and could you let the dog out? She’s been in all day.`, qs: [
[`What has the speaker already prepared?`, `Some soup | “There’s some soup in the fridge.”`, `A walk for the dog | The speaker asks Mum to let the dog out.`, `Tonight’s hot meal | Mum has to warm the soup up.`, `Some work for Mum | The speaker is the one who is working.`]]},
{text: `Welcome to the photography room. You may take pictures of everything here except the three glass plates in the middle. They’re over a hundred and fifty years old, and strong light could damage them. For the same reason, please don’t open the curtains.`, qs: [
[`Why can’t visitors open the curtains?`, `Light may harm old objects | “For the same reason” goes back to “strong light could damage them”.`, `The curtains are very old | The glass plates are old.`, `Photos look better in the dark | This is not said.`, `The windows are broken | The glass here means the plates.`]]},
{text: `Good evening. I’m calling about the flat in Hill Street. I saw the photos online, and it looks perfect for us. I’m not worried about the price, but the advert doesn’t say if children are welcome. We have two. Could you ring me back this evening?`, qs: [
[`What does the caller want to know?`, `Whether children can live there | “The advert doesn’t say if children are welcome.”`, `How much the flat costs | “I’m not worried about the price.”`, `Whether there are any photos | He has seen them online.`, `Where the flat is | He knows it is in Hill Street.`]]}]},

{id: 'l-changes', band: 'B2', title: `Changes of mind and corrections`,
seen: `A trap you can meet in any detail question. It is described on practice sites; we could not hear the sample recordings.`,
learn: `Speakers change their minds, correct themselves and reject ideas. The recording gives the first idea clearly, and then **replaces** it.

**Corrections:** “sorry, I mean …”, “no, wait”, “actually”, “or rather”.

**Changes of plan:** “I was going to …, but …”, “We’d planned to …”, “in the end”, “instead”.

**Polite rejection:** “That’s a nice idea, but …”, “I’d rather …”, “I’m not sure about that”. It sounds friendly, but it means no.`,
steps: [`Write the first value, but do not choose yet.`, `When you hear a change signal, cross it out and write the new one.`, `Check that both speakers agree.`, `Choose the last idea that nobody rejects.`],
traps: [`Choosing as soon as you hear the first answer.`, `Taking “That’s a nice idea, but …” as a yes.`],
example: {text: `**Woman:** Shall we say half past seven for dinner?

**Man:** Fine. Oh, wait, my train doesn’t get in until twenty to eight. Can we make it eight?

**Woman:** The kitchen closes early on Mondays. How about a quarter to?

**Man:** If you order for me, that’ll work.

**Woman:** Done. I’ll be there from half past.`,
q: [`What time will the man arrive for dinner?`, `At about 7:45 | “How about a quarter to?” “That’ll work.” This is the last time they agree on.`, `At about 7:30 | This is when the woman will be there.`, `At about 7:40 | This is when his train gets in.`, `At about 8:00 | The woman says no: the kitchen closes early.`],
think: `Four times, one agreement. Notes: 7:30 no, 7:40 train, 8:00 no, 7:45 yes.`},
practice: [
{text: `**Man:** I’ve decided on a present for Dad. I’m getting him a watch.

**Woman:** He never wears the one he’s got.

**Man:** That’s true. What about a book, then? No, he’s got piles he hasn’t read.

**Woman:** He was looking at walking boots online last week.

**Man:** Boots! But I don’t know his size.

**Woman:** Give him a gift card for the outdoor shop. Then he can choose them himself.

**Man:** I’d rather hand him a real present. I’ll ring Mum and ask what size he takes.

**Woman:** Even better.`, qs: [
[`What will the man probably buy?`, `Boots | He will ask Mum for the size, so he has chosen the boots.`, `A gift card | “I’d rather hand him a real present.”`, `A watch | Dad never wears his watch.`, `A book | Dad has too many books already.`],
[`Why will he call his mother?`, `To find out a size | “Ask what size he takes.”`, `To share the cost | Money is not mentioned.`, `To ask what Dad would like | His sister has told him that.`, `To choose a gift card | He does not want a card.`]]},
{text: `The meeting about the new park is on the fourteenth. Sorry, I’m reading last month’s notice. It’s the twenty-first, in the primary school. We’d hoped to use the town hall, but it’s being painted. Tea will be ready at six thirty, and we’ll begin at seven.`, qs: [
[`When is the meeting?`, `On the 21st | The speaker corrects the date: “Sorry … It’s the twenty-first.”`, `On the 14th | This was last month’s date.`, `On the 7th | Seven is the starting time.`, `On the 30th | Thirty is part of the time for tea.`],
[`Where will it be held?`, `In a school | “In the primary school.”`, `In the town hall | They had hoped to use it, but it is being painted.`, `In the new park | The park is the topic.`, `In a tea room | Tea is served at the meeting.`]]},
{text: `**Woman:** So you’re studying law, like your father?

**Man:** I started law, but I left after a year. I was going to change to history, and I’d even filled in the forms.

**Woman:** What happened?

**Man:** I got a summer job in a kitchen, and I loved it. Everybody thought I’d go back to university in the autumn. In the end, I signed up for cooking school instead.

**Woman:** What did your father say?

**Man:** He was angry for about a week. Then he tasted my fish soup.`, qs: [
[`What is the man studying now?`, `Cooking | “In the end, I signed up for cooking school instead.”`, `Law | He left law after a year.`, `History | “I was going to change to history”, but he did not.`, `Nothing | He signed up for a school.`],
[`How does his father probably feel now?`, `Happy enough with the choice | He was angry only “for about a week”, until he tasted the soup.`, `Still angry about it | The anger lasted about a week.`, `Sorry that he taught law | The father studied law; teaching is not mentioned.`, `Worried about his own health | Nothing is said about his health.`]]}]},

{id: 'l-part2', band: 'B2', title: `Part 2: who says what?`,
seen: `Three conversations with four questions each is the official format. The method is study advice.`,
learn: `In Part 2 the hard thing is often not the words but the **person**. A question about the woman has a wrong option that belongs to the man.

**Take notes in two columns**, W and M. Put one or two words in the right column each time somebody gives a fact or an opinion.

**Agreeing:** “Exactly”, “So do I”, “Neither do I”, “Tell me about it”. The second speaker now has the same opinion.

**Disagreeing politely:** “I see what you mean, but …”, “Do you think so?”, “I’m not so sure”.`,
steps: [`Read all four questions. Circle “the man”, “the woman” or a name.`, `Predict the story from the questions.`, `Keep two columns while you listen, and move down with the questions.`, `For “both” or “agree”, look for the same idea in the two columns.`],
traps: [`The other speaker’s opinion or plan.`, `Thinking that a question from one speaker is that speaker’s opinion.`],
example: {text: `**Man:** I can’t believe they want to close the library on Sundays. It’s the only day I can go.

**Woman:** Really? I always find it empty on Sundays. I see why they want to save the money.

**Man:** They could close on a weekday morning instead.

**Woman:** Now that would make sense. Hardly anyone is there before eleven.`,
q: [`What do both speakers agree about?`, `Closing on a weekday morning would be better | The man suggests it, and the woman says “that would make sense”.`, `The library is the only place to go on Sundays | Sunday is the only day the man can go.`, `The library is too empty to stay open at all | The woman says only that Sundays are quiet.`, `Closing on Sundays is a good way to save some money | Only the woman sees the reason for this.`],
think: `They disagree about Sunday. Then one idea goes into both columns: a weekday morning.`},
practice: [
{text: `**Woman:** So, how’s life in the country? Do you miss the city?

**Man:** I miss the cinema, and I spend more on petrol. But I sleep so well. It’s completely quiet.

**Woman:** I couldn’t live without my neighbours. I’d be lonely.

**Man:** That’s the funny thing. I know more people now than I did in ten years in the city. Everybody stops to talk.

**Woman:** And the children?

**Man:** They complained for a month. Now they’re never indoors. Their school’s tiny, though, so they’ll have to change when they’re eleven.

**Woman:** That’s a pity. My daughter’s school has twelve hundred students, and she loves it.

**Man:** You should bring her here for a weekend.

**Woman:** I’d love to, once her exams are over.`, qs: [
[`What does the man like about his new home?`, `It is peaceful at night | “I sleep so well. It’s completely quiet.”`, `It is cheaper | He spends more on petrol.`, `It is near a cinema | He misses the cinema.`, `It has a big school | The school is tiny.`],
[`Who thinks that country life would be lonely?`, `The woman | “I couldn’t live without my neighbours. I’d be lonely.”`, `The man | He knows more people now.`, `The man’s children | They are always outdoors.`, `The woman’s daughter | Her opinion of the country is not given.`],
[`What will the man’s children do when they are eleven?`, `Go to another school | “They’ll have to change when they’re eleven.”`, `Move back to the city | Only the school will change.`, `Take their exams | The woman’s daughter has exams.`, `Join a school of 1,200 students | This is the woman’s daughter’s school.`]]},
{text: `**Man:** Did you like the film?

**Woman:** The story was a bit thin, but the acting was superb.

**Man:** Superb? I didn’t believe in the father for a second. It looked beautiful, though.

**Woman:** Oh, didn’t it? Those mountains! I want to go there now.

**Man:** So do I. Where was it filmed?

**Woman:** Norway, I think. But the book is set in Canada.

**Man:** You’ve read it?

**Woman:** Twice. It’s far better, because you know what the girl is thinking.

**Man:** Can I borrow it?

**Woman:** I’ve lent it to my cousin, but you can have it after her.`, qs: [
[`What do both speakers like about the film?`, `The scenery | “It looked beautiful.” “Didn’t it? Those mountains!”`, `The acting | Only the woman likes it.`, `The story | The woman says it was “a bit thin”.`, `The music | Music is not mentioned.`],
[`Why does the woman prefer the book?`, `It shows the girl’s thoughts | “You know what the girl is thinking.”`, `It is set in Norway | The film was made there.`, `It is shorter | Length is not mentioned.`, `It has a better father | Only the man speaks about the father.`],
[`Who has the book now?`, `The woman’s cousin | “I’ve lent it to my cousin.”`, `The woman | She has lent it to someone.`, `The man | He will get it later.`, `The library | It is her own book.`]]}]},

{id: 'l-next', band: 'B2', title: `What will happen next?`,
seen: `Seen in Dong Thap University’s sample paper, in Part 2.`,
learn: `These questions ask about the **end** of a conversation: “Where will the woman go next?”, “What will the man probably do?”, “How does the conversation end?”

The answer is usually in the **last two or three turns**. Listen for “I’d better …”, “Let me …”, “I’ll …”, “OK, then”, “On second thoughts …”

The conversation often names several actions. Put them in time order: **already done**, **next**, **later**.`,
steps: [`Mark the word “next”, “first” or “end”, and the person.`, `Collect the actions, but wait for the end.`, `Notice words of order: “before that”, “on the way”, “as soon as”.`, `Choose the first action after the conversation.`],
traps: [`An idea that somebody rejects.`, `An action that comes later, not next.`, `Something that the other person will do.`],
example: {text: `**Woman:** I’m off to the post office. Do you need stamps?

**Man:** Yes, please. But it’s ten to one. They shut for lunch at one.

**Woman:** Oh, I’ll never make it. I’ll have my sandwich first, then, and go at two.

**Man:** Eat with me. I’ll put the kettle on.`,
q: [`What will the woman do next?`, `Have lunch | “I’ll have my sandwich first, then, and go at two.”`, `Go to the post office | This is later, at two.`, `Buy some stamps | She can only do this at the post office.`, `Make some tea | The man will do this.`],
think: `Next: sandwich. Later: post office and stamps. Other person: tea.`},
practice: [
{text: `**Man:** I’ve looked everywhere for my passport. I’ve been through every drawer.

**Woman:** Did you use it when you opened your bank account?

**Man:** Yes, on Monday. Oh! I might have left it on the copy machine.

**Woman:** The bank’s still open. You could be there in ten minutes.

**Man:** I’d better phone them first. If they’ve got it, I’ll go straight over.

**Woman:** And if they haven’t?

**Man:** Then I’ll have to tell the police, and I really don’t want to do that.`, qs: [
[`What will the man do next?`, `Call the bank | “I’d better phone them first.”`, `Drive to the bank | He will go only if they have it.`, `Report it to the police | This is only if the bank does not have it.`, `Look through the drawers | He has already done this.`],
[`Where does he think his passport may be?`, `On a copy machine | “I might have left it on the copy machine.”`, `In a drawer | He has checked every drawer.`, `At the police station | He has not spoken to the police.`, `In the woman’s car | The car is not mentioned.`]]},
{text: `**Woman:** The guests will be here at seven, and we’ve still got no bread.

**Man:** I’ll go. The baker’s is just around the corner.

**Woman:** Actually, could you finish the salad? I need some air, so I’ll get the bread.

**Man:** All right. Are you going to change first?

**Woman:** When I get back. It’s only five minutes. Oh, and don’t touch the cake. It has to cool before I put the cream on.

**Man:** I wouldn’t dream of it.`, qs: [
[`What will the woman do first?`, `Go to the baker’s | “I’ll get the bread”, and she will change after that.`, `Change her clothes | “When I get back.”`, `Put cream on the cake | The cake must cool first.`, `Finish the salad | The man will do this.`],
[`What will the man do while she is out?`, `Prepare some food | “Could you finish the salad?” “All right.”`, `Welcome the guests | They come at seven, after she is back.`, `Taste the cake | She tells him not to touch it.`, `Buy the bread | He offered, but she will do it.`]]},
{text: `**Man:** So your interview’s at three? You’ve got plenty of time.

**Woman:** I know, but I hate being late. I’ve printed my certificates, and I’ve planned my route.

**Man:** Then relax. Let’s go for a walk.

**Woman:** In these shoes? No, I think I’ll go through my answers once more. Would you ask me some questions?

**Man:** Of course. And afterwards I’ll drive you there.

**Woman:** That’s kind, but the bus stops right outside.`, qs: [
[`What will the speakers do now?`, `Practise for an interview | “Would you ask me some questions?” “Of course.”`, `Go for a walk | She says no because of her shoes.`, `Print some certificates | She has done this already.`, `Drive to the interview | This would be later, and she prefers the bus.`],
[`How will the woman get to the interview?`, `By bus | “That’s kind, but the bus stops right outside.”`, `By car | “That’s kind, but” is a polite no.`, `On foot | The walk was only an idea for now.`, `By taxi | Nobody mentions a taxi.`]]}]},

{id: 'l-attitude', band: 'B2', title: `Opinion, feeling and attitude`,
seen: `Speakers’ opinions are named in the exam format, and both sample papers we studied have such questions: 5 of 70.`,
learn: `These questions ask what a speaker **thinks or feels**: “How does the man feel about the plan?”, “What is the speaker’s opinion of …?”

Mark each comment with **+**, **–** or **?**. Then listen for “but”, “still” and “to be honest”. What comes **after** them is usually the real opinion.

People often soften bad news: “It wasn’t the best meal I’ve had” means it was not good. “I’m not completely sure” means doubt.

Check the **strength**. “A little worried” is not “terrified”. “Quite useful” is not “perfect”.`,
steps: [`Mark whose opinion you need.`, `Put the options in order from bad to good.`, `Write +, – or ? for each comment by that person.`, `Remove the options that are too strong, then choose.`],
traps: [`The opinion of the wrong person.`, `An option that is too strong.`, `Stopping at the polite part, before “but”.`],
example: {text: `**Woman:** What did you think of the new timetable?

**Man:** Well, I can see they’ve worked hard on it, and the shorter lunch doesn’t bother me. But six lessons without a real break? I give it a month.`,
q: [`How does the man feel about the timetable?`, `Doubtful that it will work | “I give it a month” means he thinks it will not last.`, `Pleased with the hard work behind it | This is the polite part before “but”.`, `Angry about the shorter lunch | “The shorter lunch doesn’t bother me.”`, `Excited about having more lessons | He sees six lessons as a problem.`],
think: `Notes: + hard work, ? lunch, but – no break. The last comment decides.`},
practice: [
{text: `**Man:** You’ve been learning the violin for a year now. How’s it going?

**Woman:** My teacher says I’m doing well. Honestly, though, I sound like a cat in a storm.

**Man:** I heard you last night, and I thought it was lovely.

**Woman:** That was the radio.

**Man:** Oh. Well, will you give it up?

**Woman:** Not a chance. It’s the best half hour of my day, even if nobody else thinks so.`, qs: [
[`How does the woman feel about her playing?`, `She thinks it is poor, but she enjoys it | “Like a cat in a storm”, but “the best half hour of my day”.`, `She is proud of how well she plays | The teacher says she is doing well; she does not agree.`, `She is bored and wants to stop the lessons | “Not a chance.”`, `She is afraid of what her teacher thinks | The teacher is happy with her.`],
[`Why is the man embarrassed?`, `He praised the wrong music | “That was the radio.”`, `He played the violin badly | He does not play.`, `He broke the radio | The radio was only playing.`, `He forgot her lesson | Nothing like this is said.`]]},
{text: `Every year somebody tells me that paper books are dead. I don’t agree. I’m not against screens. I read the news on my phone like everyone else, and electronic books are wonderful for travelling. But when I want to remember something, I need a page, a pencil and a corner to fold. Our bookshops may get smaller. They won’t disappear.`, qs: [
[`What is the speaker’s opinion of electronic books?`, `They are useful in some situations | They are “wonderful for travelling”, but not for remembering.`, `They are better than paper in every way | He needs paper to remember things.`, `They should be stopped | “I’m not against screens.”`, `They are only good for reading the news | News on the phone is a different example.`],
[`What does he think will happen to bookshops?`, `They will survive | “They won’t disappear.”`, `They will soon close | He says they may get smaller, not close.`, `They will grow | “May get smaller” is the opposite.`, `They will sell phones | This is not mentioned.`]]},
{text: `**Woman:** Have you heard that the company wants us to work from home two days a week?

**Man:** I have, and I can’t wait. No traffic, no noise, and lunch in my own kitchen.

**Woman:** I suppose so. I’ll save on fares. It’s just that I share a flat with two other people, and there’s one small table.

**Man:** I hadn’t thought of that. Can’t you use the library?

**Woman:** I could. I’m not saying it’s a bad plan. I’d just like to be asked first.`, qs: [
[`How does the woman feel about the plan?`, `She has some worries about it | She sees a good side, but space is a problem and she was not asked.`, `She is strongly against it | “I’m not saying it’s a bad plan.”`, `She can’t wait for it to begin | This is the man.`, `She does not care about it | She talks about real problems.`],
[`What would the woman like the company to do?`, `Ask the staff for their views | “I’d just like to be asked first.”`, `Pay for her travel | She will save on fares.`, `Give her a bigger table | The small table is at home; she does not ask for one.`, `Find her a new flat | She only describes her flat.`]]}]},

{id: 'l-main', band: 'B2', title: `The main idea of a longer talk`,
seen: `Main idea is named in the exam format, and both sample papers we studied ask what a recording is mainly about.`,
learn: `The main idea is what the **whole** talk is about, not the most interesting part.

Speakers often say it twice: near the **start** (“Today I’d like to look at …”) and near the **end** (“So what I hope you’ll remember is …”). But the first story or example may only be a way in.

Use the other questions. In Part 3, five questions about one talk already tell you a lot about its topic.

Test each option: is it **too narrow** (one detail), **too wide** (a huge subject), or **just right**?`,
steps: [`Read the other questions for clues to the topic.`, `Write three or four topic words while you listen.`, `Listen hard to the first and the last sentences.`, `Answer this question last if you are not sure.`],
traps: [`Too narrow: a detail you remember well.`, `Too wide: “the history of transport” for a talk about one bridge.`, `The opening story, which is only an introduction.`],
example: {text: `When I was ten, my grandmother gave me a box of buttons. I thought it was a strange present. But every button came from somebody’s coat or dress, and she could tell me the story of each one. That’s what our small museum does. We don’t collect gold or famous paintings. We collect ordinary things, such as school bags, spoons and bus tickets, because they show how people really lived. So please, before you throw something old away, think of us.`,
q: [`What is the talk mainly about?`, `A museum of everyday objects | “Ordinary things” and how people lived run through the talk.`, `The speaker’s grandmother and her many old buttons | This story is only the introduction.`, `How to throw things away | This is one sentence at the end.`, `Famous paintings | The museum does not collect these.`],
think: `Topic words: museum, ordinary things, how people lived. The buttons lead us to the museum.`},
practice: [
{text: `Most of us think that we get our best ideas when we work hard at a desk. But ask people where they had their last good idea, and you’ll hear about showers, buses and long walks. So what’s going on? When we concentrate, the brain follows a few well-known paths. When we do something easy that we’ve done many times, such as washing up, the mind begins to wander. It joins thoughts that don’t usually meet. That doesn’t mean you can skip the hard work. The mind needs material first, so read, make notes, try and fail. Then stop. Put on your shoes and leave your phone at home, because a phone fills the empty space that ideas need. One group of designers I work with now has its meetings on foot. They come back with muddy boots, but also with answers. So next time you’re stuck, don’t sit there longer. Take a break, and let your mind do its work.`, qs: [
[`What is the talk mainly about?`, `How breaks help us to have ideas | Every part leads to “Take a break, and let your mind do its work”.`, `Why we should walk to work | Walking is one kind of break.`, `How the human brain grows | This is much wider than the talk.`, `The dangers of using phones | The phone is one detail.`],
[`According to the speaker, what must come before the break?`, `Hard work on the problem | “The mind needs material first.”`, `A long sleep | Sleep is not mentioned.`, `A meeting with designers | The designers are an example.`, `A cup of coffee | Coffee is not mentioned.`],
[`Why should you leave your phone at home?`, `It gives your mind no empty space | “A phone fills the empty space that ideas need.”`, `It may get wet in the shower | The shower is a place where people have ideas.`, `Your boss may call you | This is not said.`, `It makes you walk more slowly | Speed is not mentioned.`]]},
{text: `If you visited this valley sixty years ago, you’d have heard bells all day long. Every family kept goats, and every goat wore a bell. My uncle could name each animal from its sound. Then the road came. Young people found jobs in the city, and the goats were sold. By nineteen ninety there were only two herds left. Nobody planned what happened next. Without the goats, the bushes grew tall, and in the dry summers they burned. After three terrible fires, the council had an idea that made some people laugh. It paid families to bring the goats back. The goats eat the bushes, the ground stays clear, and we haven’t had a serious fire for eight years. There’s cheese to sell, too, and a few young people have come home. So the bells are back. They’re not there for the tourists. They’re the sound of the valley looking after itself.`, qs: [
[`What is the main idea of the talk?`, `Bringing goats back has helped a valley | Loss, fire, return and good results all lead here.`, `Tourists enjoy hearing bells in the valley | The bells are “not there for the tourists”.`, `Young people leave for the city | This is one step in the story.`, `Making cheese is good business | Cheese is a small extra result.`],
[`What happened after the goats were sold?`, `There were more fires | The bushes grew tall and burned in dry summers.`, `The road was closed | The road came before that.`, `The council built houses | This is not mentioned.`, `More tourists came to visit | Nothing is said about this.`],
[`How did the council bring the goats back?`, `It paid families | “It paid families to bring the goats back.”`, `It bought two herds | Two herds were left in 1990.`, `It opened a farm school | No school is mentioned.`, `It moved the road | The road did not move.`]]}]},

{id: 'l-signposts', band: 'B2', title: `Signposts and short notes`,
seen: `A skill you need for the talks in Part 3. Questions on the order of a talk were seen only on practice sites.`,
learn: `Good speakers tell you **where they are going**. These words are signposts.

**Order:** “first of all”, “then”, “moving on to”, “finally”. **One more:** “another reason”, “what’s more”. **Contrast:** “however”, “on the other hand”. **Example:** “for instance”, “take …”. **End:** “to sum up”, “so”.

Important points often come **after a contrast word**, and questions often ask about them.

**Keep notes short.** Start a new line at each signpost. Write one to three words, not sentences. Use signs: ↑ more, ↓ less, → leads to, ✗ not, eg for an example.`,
steps: [`Listen for how many parts the talk has: “three things”, “two reasons”.`, `Start a new line at each signpost.`, `Under it, write only the key word and any number.`, `Use the lines to find the answers to the questions.`],
traps: [`Writing so much that you stop listening.`, `Taking an example for a main point.`, `Missing the next part because you are still writing about the last one.`],
example: {text: `There are two things to think about when you choose a house plant. First, light. Most plants die because they stand in a dark corner. Secondly, water. You might think that too little water is the problem, but in fact people usually give too much. Take the cactus on my desk. I water it once a month, and it’s twelve years old.`,
q: [`Why does the speaker talk about his cactus?`, `As an example of giving little water | “Take the cactus” is an example signpost, and it follows the water point.`, `As a third thing to think about | He said there are two things.`, `As an example of a plant in a dark place | Light was the first point, and it is finished.`, `As a warning not to buy a cactus | The cactus is healthy after twelve years.`],
think: `Notes: 1 light, dark ✗. 2 water, too much ✗, eg cactus 1/month. The example belongs to point 2.`},
practice: [
{text: `I’d like to tell you about three ways to remember people’s names. The first is to use the name at once. When somebody says, “I’m Peter”, answer, “Nice to meet you, Peter.” The second way is to make a picture. If you meet Mrs Baker, imagine her with a tray of hot bread. It sounds silly, but silly pictures stay with us longest. However, both of these fail if you don’t do the last thing, and that’s to listen. Most of us don’t forget names. We never heard them, because we were busy thinking about what to say next. So slow down, look at the person, and if you miss the name, ask again. Nobody minds.`, qs: [
[`What is the speaker’s third way to remember a name?`, `Listening carefully | “The last thing, and that’s to listen.”`, `Making a picture | This is the second way.`, `Saying the name at once | This is the first way.`, `Writing it down | He does not mention writing.`],
[`What does he say about silly pictures?`, `We remember them well | “Silly pictures stay with us longest.”`, `They make people angry | “Nobody minds” is about asking again.`, `They work only for bakers | Mrs Baker is an example.`, `They take too long to make | Time is not mentioned.`],
[`According to the speaker, why do most people “forget” names?`, `They never really heard them | They were thinking about what to say.`, `They meet too many people | Numbers of people are not mentioned.`, `They are too shy to ask | He says it is fine to ask; he does not give shyness as the reason.`, `They have a poor memory | He says it is not really forgetting.`]]},
{text: `Good morning. Today I’m going to describe how our city became so green. Let me begin with the problem. In the nineteen eighties, summers here were getting hotter, and the streets had almost no shade. The first answer was simple: plant trees. The city planted ten thousand in five years. Unfortunately, more than half of them died, because nobody looked after them. That brings me to the second stage. Instead of planting more, the city gave each new tree to a family or a school. They watered it, and their name was put beside it. Deaths fell to one in ten. Finally, let’s look at today. The trees are tall now, and on a hot day the streets are four degrees cooler than they used to be. On the other hand, the roots are breaking some pavements, and repairs aren’t cheap. Still, when people were asked last year if they wanted fewer trees, only three in a hundred said yes.`, qs: [
[`In what order does the speaker present the information?`, `The problem, two stages, the situation today | “Let me begin with the problem”, “the first answer”, “the second stage”, “finally … today”.`, `The situation today, the problem, two stages | Today comes last.`, `Two stages, the problem, the situation today | The problem comes first.`, `The problem, the situation today, two stages | The stages come before today.`],
[`What changed in the second stage?`, `People took care of the trees | Each tree was given to a family or a school.`, `The city planted more trees | “Instead of planting more.”`, `The city chose stronger trees | The kind of tree is not mentioned.`, `The city repaired the pavements | This belongs to the last part.`],
[`What problem do the trees cause today?`, `Damage to pavements | “On the other hand, the roots are breaking some pavements.”`, `Hotter streets | The streets are four degrees cooler.`, `Complaints from most people | Only three in a hundred want fewer trees.`, `Too many deaths | The deaths were in the first stage.`]]}]},

{id: 'l-inference', band: 'B2', title: `Inference: what the speaker does not say`,
seen: `Inference is named in the exam format, and both sample papers we studied have it: 4 of 70 questions.`,
learn: `An inference question asks for something that is **true but not said**: “What can be known about the woman?”, “What does the man imply?”

Join **two clues** and take **one small step**. “I’ll need to borrow a tie” and “the interview’s at nine” tell you that he does not own a tie. They do not tell you that he is poor.

Ask: “**Which words prove this?**” If you cannot point to any, the option is a guess from real life.`,
steps: [`Read each option as a claim that needs proof.`, `While you listen, note facts, not conclusions.`, `Match the facts to the options.`, `Choose the option with proof, even if it sounds less interesting.`],
traps: [`Something that is likely in real life but has no proof here.`, `A step that is too big.`, `An option that repeats a word but changes the fact.`],
example: {text: `**Man:** Excuse me, is this seat free?

**Woman:** Yes, of course. Let me move my books. It’s busier than usual, isn’t it?

**Man:** Is it? I’ve only just moved here. I’m still learning which bus goes where.

**Woman:** Well, this one always fills up at the hospital.`,
q: [`What can be known about the woman?`, `She often takes this bus | “Busier than usual” and “always fills up” show that she knows this bus well.`, `She works at the hospital | The bus stops there; her job is not mentioned.`, `She is new in the area | This is the man.`, `She is a student | Books are not enough proof.`],
think: `Two clues, one small step: she knows what is usual and what always happens, so she rides here often.`},
practice: [
{text: `**Woman:** You’re up early.

**Man:** I haven’t been to bed. The baby had other ideas.

**Woman:** Oh dear. Isn’t it your big presentation today?

**Man:** At ten. If I start talking about milk and nappies, please stop me.

**Woman:** I’ll sit in the front row and cough. Have you eaten?

**Man:** There’s cold coffee in the car.

**Woman:** That’s not breakfast. Come on, the canteen’s open. My treat.`, qs: [
[`What can be known about the man?`, `He is very tired | “I haven’t been to bed.”`, `He got up early to prepare | He did not sleep at all, because of the baby.`, `He works with children | The baby is his own.`, `He forgot his presentation | He knows it is at ten.`],
[`What does the woman mean by “My treat”?`, `She will pay | A “treat” here is something you buy for someone.`, `She will cook | They are going to the canteen.`, `She has some sweets | Sweets are not mentioned.`, `She will give the talk | He will give it at ten.`],
[`How are the speakers probably connected?`, `They work together | She will be at his presentation, and they share a canteen.`, `They are married | She does not know about his night.`, `They have just met | She knows about his big day.`, `They are a doctor and a patient | She cares, but nothing is medical.`]]},
{text: `My first restaurant had six tables. In the first week I cooked for eleven people, and four of those were my family. I remember my father quietly leaving money under his plate, as if he were any other customer. Two years later you had to book a month ahead. People ask me for the secret. I tell them it was the soup, but really it was a woman from a newspaper who came in to get out of the rain.`, qs: [
[`What does the speaker suggest about his first week?`, `Business was bad | Eleven people in a week, four of them family.`, `The food was bad | Few people came; nobody complained.`, `His father was angry | His father helped him quietly.`, `The restaurant was too small | Six tables were enough for eleven people.`],
[`What can we understand about the woman from the newspaper?`, `She wrote something good about the restaurant | She came by chance, and then it became busy.`, `She was a friend of his family | She came in only because of the rain.`, `She gave him the secret of the soup | The soup is his own answer.`, `She booked a month ahead | This is what people did later.`],
[`Why did the father leave money under his plate?`, `To help his son without saying so | He did it “quietly”, “as if he were any other customer”.`, `Because he had forgotten to pay | He did it on purpose.`, `Because the meal was too expensive | The price is not mentioned.`, `To thank the waiter | No waiter is mentioned.`]]}]},

{id: 'l-not', band: 'B2', title: `What is NOT mentioned?`,
seen: `Seen in Dong Thap University’s sample paper: 2 questions, both in Part 3.`,
learn: `In a NOT question, three options are in the recording and **one is not**. You are looking for the one you did not hear.

Typical questions: “What is NOT mentioned about …?”, “Which of these is NOT a reason?”

You cannot keep four options in your head. **Tick them off** on paper as you hear them.

The three true options are often said in **other words**, sometimes all together in a list, sometimes far apart.`,
steps: [`Circle NOT before the recording starts.`, `Think of other words for each option.`, `Tick an option when you hear its idea.`, `The one without a tick is the answer.`],
traps: [`Choosing something that you did hear, because you forgot the NOT.`, `Missing a tick because the speaker used other words.`, `Choosing something the speaker says “no” to. For “not mentioned”, it was still mentioned.`],
example: {text: `Our evening classes are popular for several reasons. They don’t cost much, and the teachers are professionals who still do the job during the day. Most students also tell us they’ve made new friends here. And if you miss a lesson, you can watch it later on our website.`,
q: [`What is NOT mentioned about the evening classes?`, `They give a certificate | Nothing is said about a certificate.`, `They are cheap | “They don’t cost much.”`, `The teachers have real experience | “Professionals who still do the job.”`, `The lessons are recorded | “You can watch it later on our website.”`],
think: `Tick cheap, tick experience, tick recorded. No tick for a certificate.`},
practice: [
{text: `People sometimes ask why I moved my whole company to this little town. Well, the rent is a third of what I paid in the capital. My staff can cycle to work, so they arrive in a good mood. The young people here leave school with excellent computer skills. And I must admit that I like looking out at the hills. I was afraid that the internet would be slow, but it’s faster than before. The one thing I miss is a direct train to the airport.`, qs: [
[`What is NOT given as a reason for moving?`, `Lower taxes | Taxes are not mentioned.`, `Cheaper rent | “The rent is a third of what I paid.”`, `Skilled young people | They have “excellent computer skills”.`, `A pleasant view | “I like looking out at the hills.”`],
[`What does the speaker miss?`, `Easy travel to the airport | “A direct train to the airport.”`, `Fast internet | It is faster than before.`, `Cycling to work | The staff can cycle now.`, `His old staff | He moved the whole company.`]]},
{text: `This is the oldest swimming pool in the country that is still open. When it was built in 1903, most houses in this street had no bathroom, so people came here to wash. They paid two pennies, and got soap and a towel. Later, schools brought children here for lessons, and in the nineteen thirties there were even concerts, with a floor laid over the water. During the war it became a hospital for a short time. Swimmers came back in 1946. Ten years ago the city wanted to knock the building down, but eight thousand people signed a letter to save it. Now it has been repaired, with solar panels on the roof, and it’s open every day of the year, except New Year’s Day.`, qs: [
[`What was the building NOT used for?`, `A market | A market is not mentioned.`, `A hospital | “During the war it became a hospital.”`, `Concerts | “There were even concerts.”`, `Washing | “People came here to wash.”`],
[`What did people get for two pennies?`, `Soap and a towel | “They paid two pennies, and got soap and a towel.”`, `A swimming lesson | Schools had lessons later.`, `A concert ticket | The concerts came in the 1930s.`, `A bathroom at home | They came because they had none.`],
[`Why is the building still there?`, `Local people fought for it | “Eight thousand people signed a letter to save it.”`, `The city wanted to keep it | The city wanted to knock it down.`, `It was a famous hospital | It was a hospital only for a short time.`, `A school bought it | Schools only used the pool.`],
[`What is NOT mentioned about the pool today?`, `The price of a ticket | Today’s price is not given.`, `Its source of energy | “Solar panels on the roof.”`, `The day it closes | It closes on New Year’s Day.`, `The recent repairs | “Now it has been repaired.”`]]}]},

{id: 'l-news', band: 'B2', title: `News reports and interviews`,
seen: `Following radio and TV is part of the B1 level description in a published course book. The exam has no separate news part; this practice helps with Part 3.`,
learn: `A news report puts the **most important fact first**. The first sentence usually tells you who, what and where. The details come after.

Listen for the **five Ws**: who, what, where, when, why.

Notice **where the information comes from**: “Police say …”, “According to the mayor, …”, “Some residents believe …”. A fact and an opinion are not the same.

In an interview, the question tells you what the next answer is about. Listen to the interviewer too.`,
steps: [`Catch the first sentence of each story.`, `Write one word for each W.`, `Mark opinions with the name of the person.`, `At the end, say the story in one sentence.`],
traps: [`Missing the first sentence and trying to guess the topic from a detail.`, `Taking one person’s opinion as a fact.`, `Mixing up what has happened and what may happen.`],
example: {text: `Here is the local news. The bridge over the River Tane will stay closed until March, the council said this morning. Engineers found cracks in it last week. Shop owners on the east side say they’re already losing customers, and some believe that the work could be finished much sooner.`,
q: [`What is the main news?`, `A bridge will be closed for some time | The first sentence gives the main fact.`, `Some shops have closed | They are losing customers; they have not closed.`, `A bridge has fallen into the river | It has cracks, but it is standing.`, `The work will finish sooner than planned | This is the opinion of some shop owners.`],
think: `What: bridge closed. Where: River Tane. When: until March. Why: cracks. The rest is opinion.`},
practice: [
{text: `A thirteen-year-old girl from Hartley has become the youngest person to swim across Lake Orr. Maya Collins finished the fourteen-kilometre swim on Sunday in just under five hours. Her coach followed her in a small boat. Maya said the cold was harder than the distance. She has raised four thousand pounds for a children’s hospital, where her brother was a patient last year.`, qs: [
[`Why is Maya in the news?`, `She has set a record | She is “the youngest person to swim across Lake Orr”.`, `She has saved her brother’s life | Her brother was in hospital last year.`, `She has crossed a lake in a boat | Her coach was in the boat.`, `She has won a race | Nobody was racing against her.`],
[`What was the most difficult thing for her?`, `The temperature | “The cold was harder than the distance.”`, `The distance | The cold was harder.`, `The five hours without her coach | Her coach followed her all the way.`, `Raising the money | She does not say this was hard.`]]},
{text: `**Woman:** Welcome back. With me in the studio is Oliver Grant, who has spent a year living without buying anything new. Oliver, why did you do it?

**Man:** Everyone thinks it was for the planet. It wasn’t, at first. I’d lost my job, and I had to be careful. The planet came later.

**Woman:** What was the hardest part?

**Man:** Not clothes. I could mend those. It was other people’s birthdays. I felt terrible with nothing to give.

**Woman:** And what did you do?

**Man:** I started giving my time. I painted a friend’s fence. I taught my niece to ride a bike. She still talks about it.

**Woman:** The year ended last month. What’s the first thing you bought?

**Man:** A toothbrush. And then nothing for two weeks. The shops felt so loud.

**Woman:** Some people say that if we all lived like you, shops would close and workers would lose their jobs.

**Man:** They may be right. I’m not telling anyone to copy me. I’m only saying, wait a day before you pay.`, qs: [
[`Why did Oliver begin the year?`, `He had little money | “I’d lost my job, and I had to be careful.”`, `He wanted to protect the planet | “It wasn’t, at first.”`, `A radio station asked him to | The interview came after the year.`, `He disliked noisy shops | He noticed the noise at the end.`],
[`What was hardest for him?`, `Having no presents for people | “Other people’s birthdays … with nothing to give.”`, `Having no new clothes to wear at parties | He could mend his clothes.`, `Teaching his niece | This was a gift that worked well.`, `Living without a toothbrush | A toothbrush was only the first thing he bought.`],
[`What does Oliver say about the effect on shops and jobs?`, `The critics could be right | “They may be right.”`, `The critics are wrong | He does not say this.`, `The effect would be good | He does not call it good.`, `The shops should close | He does not want to tell people what to do.`],
[`What advice does he give?`, `Think before you buy | “Wait a day before you pay.”`, `Buy nothing for a year | “I’m not telling anyone to copy me.”`, `Give up birthdays | He gives his time instead.`, `Shop only once a month | No such rule is given.`]]}]},

{id: 'l-function', band: 'C1', title: `Why does the speaker say this?`,
seen: `Seen in Dong Thap University’s sample paper, in Part 3: 3 questions.`,
learn: `These questions ask about the **job** of a sentence or an example: “Why does the professor mention …?”, “Why does the speaker say this?”

The words are easy to hear. The answer is in the sentence **before** or **after**, because that is the point the example supports.

Common jobs: to **give an example**, to **show a contrast**, to **correct a wrong idea**, to **introduce a topic**, to **get attention**, to **make a joke**, to **show how large something is**.

Some questions are not real questions. “Does that mean we should all stop driving? Of course not.” The speaker asks it to stop a wrong conclusion.`,
steps: [`Read the question and notice the line or the name.`, `When it comes, listen to the sentences on both sides.`, `Finish this sentence: “The speaker says this **to** …”`, `Choose the option with that job, not a fact about the example.`],
traps: [`A true fact about the example that does not explain why it is there.`, `Taking a joke or an idiom word for word.`],
example: {text: `Honey bees get all the attention. But there are more than twenty thousand kinds of bee, and most of them live alone, without a queen or any honey. Think of your street. If you only knew the people at number one, would you say you knew your neighbours? The bees we should worry about most are the ones we’ve never noticed.`,
q: [`Why does the speaker talk about a street?`, `To show how little we know about bees | Knowing one house is like knowing one kind of bee.`, `To explain where bees live | The street is a comparison, not a place for bees.`, `To say that people are bad neighbours | This is not about real neighbours.`, `To describe a dangerous kind of bee | No bee is called dangerous.`],
think: `Before: thousands of kinds. After: the ones we have never noticed. So the street makes that point clear.`},
practice: [
{text: `When the first elevators appeared, people were afraid of them. A strong rope can break, after all. So in 1854 Elisha Otis did something rather dramatic. He stood on a platform high above a crowd in New York and had the rope cut. The platform dropped a few centimetres and stopped. His safety brake had worked. Now, Otis didn’t invent the elevator. Lifting machines are as old as the pyramids. What he invented was trust. And trust changed the shape of our cities. Before elevators, the top floor was the cheapest, because nobody wanted to climb the stairs. Suddenly, it was the most expensive. Ask anyone who’s tried to rent a flat with a view. I tell this story to my engineering students every year. They’d like to talk about motors. I’d like them to remember the crowd.`, qs: [
[`Why does the speaker mention the pyramids?`, `To show that lifting machines are very old | “Otis didn’t invent the elevator. Lifting machines are as old as the pyramids.”`, `To explain how the pyramids were built by engineers | This is not her subject.`, `To compare them with New York | They are not compared with a city.`, `To give an example of a tall building with lifts | The pyramids are used only for their age.`],
[`Why does she say, “Ask anyone who’s tried to rent a flat with a view”?`, `To remind us that top floors are expensive today | It follows “Suddenly, it was the most expensive”.`, `To advise students to rent a flat | It is not real advice.`, `To complain about her own flat | She does not mention her own flat.`, `To show that people still fear lifts | The fear ended after 1854.`],
[`What does she mean by “I’d like them to remember the crowd”?`, `Engineers must think about how people feel | The crowd’s fear and trust mattered as much as the motor.`, `Engineers should learn to speak in public | The crowd is not about public speaking.`, `Students should study the history of New York | New York is only the place of the story.`, `Too many people use elevators | Numbers of users are not mentioned.`]]},
{text: `Let me ask you something. What did you have for lunch on the third of last month? Don’t worry, I can’t remember either. Now, what were you doing when you heard that you’d passed your most important exam? You see the difference. Our memory isn’t a camera. It’s more like an editor, who keeps the exciting pages and throws away the rest. And like some editors, it adds a little of its own. In one study, people were shown a film of a car accident. Those who were asked how fast the cars “smashed” into each other gave higher speeds than those who heard the word “hit”. A week later, some of them even remembered broken glass. There was no broken glass. So does that mean that we should never trust a witness? No. It means we should be careful how we ask.`, qs: [
[`Why does the speaker ask about lunch?`, `To show that we forget ordinary days | Nobody can remember it; the exam is different.`, `To find out what the listeners eat | He does not want an answer.`, `To say that lunch is important before exams | The two questions are not connected like this.`, `To test one listener’s memory | He speaks to everyone and says it is normal.`],
[`Why does he compare memory to an editor?`, `It chooses some things and changes others | It “keeps the exciting pages” and “adds a little of its own”.`, `It works slowly and makes many mistakes | Speed is not mentioned.`, `It records everything exactly | This would be a camera.`, `It is important for writers | Writing is not the topic.`],
[`Why does he ask, “Does that mean that we should never trust a witness?”`, `To stop listeners from going too far | He answers “No” and gives a smaller conclusion.`, `To suggest that witnesses usually lie | They were not lying; the question changed their memory.`, `To admit that the study was wrong | He uses the study as proof.`, `To introduce a new study on witnesses | He is finishing, not beginning.`]]}]},

{id: 'l-phrase', band: 'C1', title: `Phrases and idioms in context`,
seen: `Seen once in Can Tho University’s sample paper, in Part 3. A 2015 training guide for question writers also names vocabulary.`,
learn: `The question quotes a phrase: “What does the speaker mean by …?” The phrase is often an **idiom**, so the words alone do not give the meaning.

You do not need to know it already. The speaker usually **helps you** just before or after: an example, a contrast, or the same idea in plain words.

Listen to the **feeling**, too. Is the speaker pleased, worried or joking? It removes one or two options.`,
steps: [`Read the phrase and guess: good or bad?`, `Listen to the sentence before it and the sentence after it.`, `Put each option in place of the phrase.`, `Choose the one that keeps the story the same.`],
traps: [`The word-for-word meaning.`, `An option that repeats one word from the idiom.`],
example: {text: `**Woman:** How’s the new boss?

**Man:** He seems strict, but his bark is worse than his bite. Last week he shouted at me about a late report. Ten minutes later he brought me a coffee and said not to worry.`,
q: [`What does the man mean by “his bark is worse than his bite”?`, `The boss is kinder than he sounds | He shouted, then brought a coffee.`, `The boss has a noisy dog | “Bark” and “bite” come from dogs, but this is about a person.`, `The boss is worse than the last one | They do not talk about the last boss.`, `The boss punishes people who are late | He told the man not to worry.`],
think: `The example after the idiom explains it: loud first, kind ten minutes later.`},
practice: [
{text: `**Man:** Did you ask your parents about the trip?

**Woman:** I did. Mum’s fine with it, but Dad’s sitting on the fence. One minute he says I’m old enough, and the next he’s reading me stories about lost passports.

**Man:** Show him the plan. Mine came round once they’d seen the hotel booking.

**Woman:** Came round to your house?

**Man:** No! I mean they changed their minds and said yes.`, qs: [
[`What does “sitting on the fence” mean here?`, `Not deciding | “One minute … and the next …” shows that he cannot decide.`, `Working in the garden | This is the word-for-word meaning.`, `Refusing to talk | He talks about it a lot.`, `Being very angry | He is worried, not angry.`],
[`What did the man’s parents do?`, `They agreed after some time | “They changed their minds and said yes.”`, `They visited the woman’s house | She misunderstands “came round”.`, `They booked the hotel for him | They saw the booking.`, `They went on the trip with him | This is not said.`]]},
{text: `When I opened my bakery, I bit off more than I could chew. I was baking all night, serving all day and doing the accounts on Sundays. After six months I fell asleep in a customer’s birthday cake. My sister said, “Something has to give.” She was right. I closed on Mondays, hired a student, and stopped making forty kinds of bread. Now we make nine. I thought people would complain, but sales went through the roof. We had to order a second oven. If you’re starting a business, my advice is simple. Don’t try to run before you can walk. Do a few things well, and let the rest wait.`, qs: [
[`What does “I bit off more than I could chew” mean here?`, `She took on too much work | All night, all day and Sundays: it was too much.`, `She ate too much of her bread | It sounds like eating, but it is about work.`, `She paid too much for the shop | The price of the shop is not mentioned.`, `She made cakes that were hard to eat | The cakes were not the problem.`],
[`What happened when “sales went through the roof”?`, `The bakery sold much more | They needed a second oven.`, `The building was damaged | The roof is not a real one here.`, `Customers complained about prices | She expected complaints, but they did not come.`, `The bakery sold less bread | A second oven shows the opposite.`],
[`What did her sister mean by “Something has to give”?`, `Something must change | After this, she closed on Mondays and hired help.`, `She should give bread away | “Give” here is not about presents.`, `Customers should pay more | Prices are not mentioned.`, `Someone should give her a cake | The cake was only a funny moment.`],
[`What does “Don’t try to run before you can walk” advise people to do?`, `Start with simple things | “Do a few things well, and let the rest wait.”`, `Take more exercise | It is not about sport.`, `Open a shop near home | The place is not mentioned.`, `Work faster than others | It says the opposite: go slowly.`]]}]},

{id: 'l-traps', band: 'C1', title: `Trap clinic: why wrong options sound right`,
seen: `The traps come from published practice advice, a 2015 training guide for question writers and our own analysis.`,
learn: `You now know the question types. This lesson trains the last step: **finding out why a wrong option is wrong**.

**About the facts:** the old fact before a correction; the right kind of fact about the wrong thing or person; a true fact that does not answer the question.

**About the words:** the same word with another meaning; “not”, “hardly” or “no longer” that you missed; the opposite of what was said.

**About the size:** one detail offered as the main idea; an option that is too strong, with “always”, “everyone” or “completely”.`,
steps: [`Choose your answer as usual.`, `Give each other option the name of its trap: old fact, wrong person, word match, too strong.`, `If you cannot name the trap, think again about that option.`, `Keep a list of the traps that catch you most often.`],
traps: [`Changing a good answer only because another option repeats words from the recording.`, `Using all your time on one question while the recording goes on.`],
example: {text: `**Man:** Is the science course as hard as people say?

**Woman:** The reading isn’t, and I don’t mind the exams. It’s the laboratory reports. You need one every week, and they take me the whole of Sunday.

**Man:** I thought you had football on Sundays.

**Woman:** I used to.`,
q: [`What does the woman find difficult about the course?`, `The weekly reports | “It’s the laboratory reports.”`, `The exams | Rejected: “I don’t mind the exams.”`, `Everything about it | Too strong: the reading is not hard.`, `Playing football at the same time | Old fact: “I used to.”`],
think: `Each wrong option has a trap with a name: rejected idea, too strong, old fact.`},
practice: [
{text: `**Woman:** I hear you’ve sold your car.

**Man:** Nearly. Somebody offered me four thousand, but he wanted me to fix the brakes first. That’s six hundred. So I’ve said yes to a woman who’ll take it as it is for three and a half.

**Woman:** Won’t you miss it?

**Man:** Hardly. I’ve used it twice since the metro opened. My daughter’s the one who’s upset. She learned to drive in it.`, qs: [
[`How much will the man get for his car?`, `3,500 | He has said yes to the woman who will pay “three and a half”.`, `4,000 | Trap: the offer he did not take.`, `600 | Trap: the cost of the brakes.`, `3,400 | Trap: four thousand less the repair, but he did not choose this.`],
[`How does the man feel about losing the car?`, `He does not really mind | “Hardly” means almost not at all.`, `He is upset | Trap: wrong person. His daughter is upset.`, `He is extremely happy | Trap: too strong.`, `He is worried about driving the metro | Trap: word match. He only travels by metro.`]]},
{text: `You may have read that the city’s young people no longer go to the theatre. The numbers say something different. It’s true that sales of full-price tickets to people under twenty-five have fallen by half since 2015. But in that time we’ve started ten-dollar Tuesdays, and on Tuesdays almost two thirds of the audience are students. If you add everything together, more young people come now than ever before. What has really changed is how they choose. They used to book weeks ahead. Now they decide on the same afternoon, often because of a message from a friend. For a theatre, that’s frightening. At noon we may have forty people, and by seven the house is full. My older colleagues would like the old days back. I wouldn’t. An audience that chooses you at the last minute really wants to be there. What I do worry about is the actors’ pay, because ten dollars doesn’t go far.`, qs: [
[`What is the speaker’s main point about young people?`, `Their way of going to the theatre has changed | “What has really changed is how they choose.”`, `They have stopped going to the theatre | Trap: the wrong idea that he corrects.`, `They go only on Tuesdays | Trap: too strong. Tuesdays are popular, but “only” is not said.`, `They buy fewer full-price tickets | Trap: a true detail, but too narrow.`],
[`What is true of full-price sales to under-25s since 2015?`, `They have fallen by half | “Have fallen by half since 2015.”`, `They have fallen by two thirds | Trap: wrong thing. Two thirds is the share of students on Tuesdays.`, `They have reached their highest level | Trap: this is all young visitors, not full-price sales.`, `They have not changed | Trap: the opposite.`],
[`Who would like to go back to the old days?`, `Some people who work with the speaker | “My older colleagues would like the old days back.”`, `The speaker | Trap: wrong person. “I wouldn’t.”`, `The students | Trap: wrong person again.`, `Everyone at the theatre | Trap: too strong. The speaker does not agree.`],
[`What is the speaker worried about?`, `What the actors earn | “What I do worry about is the actors’ pay.”`, `Empty seats at seven o’clock | Trap: the opposite. By seven it is full.`, `Messages between friends | Trap: these help the theatre.`, `The quality of the plays | Trap: not mentioned at all.`]]}]},

{id: 'l-part3', band: 'C1', title: `Part 3: following a full talk`,
seen: `Three talks with five questions each is the official format. The method is study advice.`,
learn: `Part 3 has 15 of the 35 questions, so it is worth the most. One speaker talks for a few minutes, and nobody interrupts to help you.

**Use the five questions as a map.** They usually follow the talk: question 1 near the start, question 5 near the end. A question about the whole talk can be anywhere.

**If you get lost, wait for the next signpost** and find the question it belongs to. Losing one answer is normal. Losing three because you looked for one is the real danger.

For B1, take the detail and reason questions first. For B2 and C1, you also need attitude, inference and the job of an example.`,
steps: [`Read the five questions and write the type beside each: detail, reason, function, attitude, main idea.`, `Underline one key word in each. It tells you when to listen hard.`, `Keep your eyes on two questions: this one and the next.`, `Answer while you listen, and leave the main idea for last.`],
traps: [`Waiting for an answer that has already gone.`, `Trying to understand every word of a difficult subject.`, `Using what you already know instead of what the speaker says.`],
example: {text: `So why do some songs stay in our heads all day? One idea is that they’re simple. That’s partly true. But plenty of simple songs disappear in a minute. The songs that stay tend to have one small surprise, such as a jump or a silence where we don’t expect it. The brain goes back to it again and again, rather like a tongue to a broken tooth.`,
q: [`Why does the speaker mention a broken tooth?`, `To show how the brain returns to a surprise | “Goes back to it again and again, rather like a tongue …”`, `To say that some songs are painful | It is a comparison about returning, not about pain.`, `To introduce a talk about health | The topic is songs.`, `To prove that simple songs are best | He says that being simple is not enough.`],
think: `A function question: look at the words just before the example. They say what it is for.`},
practice: [
{text: `Good afternoon. I’m a sound engineer, but I’d like to talk to you today about silence. A few years ago I was asked to record the quietest place in the country. I drove for nine hours to a forest in the north, put up my microphones and waited. In twenty-four hours, the longest time without any human noise was eleven minutes. There was always a plane, a distant road or a machine.

Does it matter? Birds certainly think so. In noisy cities, some of them now sing at a higher note so that they can be heard. Others sing at night, when the traffic stops. That may sound charming, but a bird that sings all night is a tired bird. And then there are the whales, which can call to each other across hundreds of kilometres, or could, before the ships came.

What about us? We say that we get used to noise. We stop noticing it, that’s true, but the body doesn’t. In one study near an airport, people who said the planes no longer woke them still had faster hearts each time one passed.

Now, I don’t want to go back to a world without engines. I like my car, and I love aeroplanes. But noise isn’t like other pollution. If you stop a factory from putting poison into a river, the river needs years to recover. If you switch off a noise, it’s gone at once. That’s why I’m hopeful. Quiet roads, better engines, a few hours each night without flights: we already know what to do.

So here’s a small task for you. This evening, sit outside for ten minutes and write down everything that you hear. Most people fill a page. Then ask yourself which of those sounds you would miss.`, qs: [
[`What did the speaker find in the forest?`, `It was never quiet for long | The longest time without human noise was eleven minutes.`, `It was completely silent for a day | He recorded for twenty-four hours, but there was noise.`, `It was full of birds that sang at night | The birds he describes are in cities.`, `It was too far from any road to record | He could hear a distant road.`],
[`Why do some city birds sing at night?`, `There is less traffic then | They sing at night “when the traffic stops”.`, `They have more energy then | They become tired.`, `They are afraid of people | Fear is not mentioned.`, `The street lights wake them | Lights are not mentioned.`],
[`Why does the speaker mention the study near an airport?`, `To show that noise affects us even if we do not notice it | “We stop noticing it … but the body doesn’t.”`, `To show that people can learn to sleep well with noise around them | The people thought so, but their hearts were faster.`, `To complain about the price of flying | Prices are not mentioned.`, `To explain why he dislikes aeroplanes | “I love aeroplanes.”`],
[`Why does he compare noise with poison in a river?`, `To show that noise can be removed quickly | The river needs years; noise is “gone at once”.`, `To show that noise kills fish | He does not say this.`, `To say that factories are too loud | The factory in the example makes poison.`, `To prove that noise is the worst kind of pollution | He does not say which is worst.`],
[`How does the speaker feel about the future?`, `Hopeful | “That’s why I’m hopeful … we already know what to do.”`, `Angry | He suggests answers calmly.`, `Uninterested | He gives the listeners a task.`, `Certain that engines must go | “I don’t want to go back to a world without engines.”`],
[`What is the talk mainly about?`, `How human noise affects life, and what can be done | It covers animals, people and answers.`, `How to record sounds in a forest | Trap: only the opening story.`, `Why birds have changed their songs in noisy cities | Trap: one example, so too narrow.`, `The history of pollution all over the world | Trap: much too wide.`]]}]},

{id: 'g-sentence', band: 'B1', title: `Build a correct sentence`,
seen: `VSTEP has no separate grammar paper, but grammar is one of the things marked in Writing and Speaking. This lesson covers the slips that are easiest to remove.`,
learn: `An English sentence needs a **subject** and a **verb**: “My sister works in Hue.” Keep the order **subject + verb + object + place + time**: “We had lunch at home yesterday.”

**Never leave out “be” or “it”.** Vietnamese can say “Trời nóng”, but English needs “**It is** hot.”

**Agreement:** with he, she, it or one person or thing, the present simple verb takes **-s**: “The class starts at 7.” Be careful when other words stand between them: “The **books** on the table **are** new.”

**Plurals:** after two, many, some or a few, countable nouns need the plural: “three friends”, “many children”. Words such as information, advice, homework and furniture have no plural.

**Articles:** use **a/an** for one thing mentioned for the first time, and **the** when the reader knows which one: “I bought **a** bag. **The** bag is blue.” Use no article for things in general: “Children need sleep.”`,
steps: [`Find the main verb in each sentence.`, `Find its subject. Is it one or more than one?`, `Check the ending: -s on the verb or on the noun.`, `Look at each single countable noun. Does it have a, an, the, my or this?`],
traps: [`Two verbs for one subject: “I am agree.” Say “I agree.”`, `“There have many people.” Say “There are many people.”`, `Putting “very much” between the verb and its object: “I like very much music.” Say “I like music very much.”`],
example: {text: `A learner writes in an email:

“The rooms in this hotel **is** clean.”`,
q: [`How should the learner correct the word in bold?`, `are | The subject is “rooms”, which is plural.`, `be | “Be” must change its form after a subject here.`, `has | “Clean” is an adjective, so it needs a form of “be”.`, `no change | “Hotel” is close to the verb, but it is not the subject.`],
think: `Ask: what is clean? The rooms, not the hotel. “Rooms” is plural, so the verb is “are”.`},
practice: [
{text: `**From an email to a friend**

My new town is small but friendly. There (1) ____ two parks near my flat. My neighbour, who has three dogs, (2) ____ there every morning. She gave me some useful (3) ____ about the shops.`, qs: [
[`Which word fits gap 1?`, `are | “Two parks” is plural, and English uses “there are”.`, `have | “Có” is “there is/are”, not “there have”.`, `is | “Is” would need one park.`, `has | “There has” cannot be used like this.`],
[`Which word fits gap 2?`, `walks | The subject is “my neighbour”: one person, so add -s.`, `walk | “Three dogs” is not the subject.`, `walking | A verb in -ing cannot stand alone here.`, `are walking | The subject is one person, and “every morning” shows a habit.`],
[`Which word fits gap 3?`, `advice | It is uncountable, so it has no plural.`, `advices | “Advice” never takes -s.`, `advise | This is the verb.`, `an advice | “Some” is already there, and “advice” cannot follow “an”.`]]},
{text: `**From a short essay**

(4) ____ very hot in the city in summer, so many people stay indoors. My family bought (5) ____ air conditioner last year. (6) ____`, qs: [
[`Which words fit gap 4?`, `It is | English needs “it” and “be” to talk about the weather.`, `Is | The subject is missing.`, `The weather | The verb “be” is missing.`, `It has | “Hot” is an adjective and needs “be”.`],
[`Which word fits gap 5?`, `an | It is one machine, mentioned for the first time, and “air” starts with a vowel sound.`, `a | Use “an” before a vowel sound.`, `some | “Some” would need a plural: “air conditioners”.`, `no word | A single countable noun cannot stand alone.`],
[`Which sentence can go in gap 6?`, `We use it every evening in July. | Subject, verb, object, then time.`, `We every evening in July use it. | The time should not come between subject and verb here.`, `We use every evening it in July. | The object must follow the verb directly.`, `Use we it every evening in July. | The subject comes before the verb.`]]}]},

{id: 'g-punctuation', band: 'B1', title: `Capitals, apostrophes and full stops`,
seen: `You need this in both Writing tasks. Clear sentence ends make a letter or essay easier to read.`,
learn: `Use a **capital letter** to start a sentence, for the word **I**, and for names of people, places, languages, nationalities, days and months: “On Monday Lan and I speak English.” Seasons and school subjects such as summer and history need none.

An **apostrophe** shows missing letters: “it is” becomes “it’s”, “do not” becomes “don’t”. Short forms are fine in a letter to a friend. In an essay or a formal letter, write the full form.

An apostrophe also shows who owns something. One owner: “my brother**’s** room”. Plural owner with -s: “my parent**s’** room”. Plural without -s: “the children**’s** room”.

**Its** and **it’s** are different. “The dog ate **its** food” means the food belongs to the dog. “**It’s** late” means “it is late”.

Two full sentences cannot be joined by only a comma. Use a **full stop** or a **joining word**: “I was tired. I went home.” or “I was tired, **so** I went home.”`,
steps: [`Read your text once only for full stops and capitals.`, `At each comma, ask: is there a full sentence on both sides with no joining word?`, `At each “it’s”, read “it is”. If it sounds wrong, write “its”.`, `In an essay, change short forms to full forms.`],
traps: [`An apostrophe in a normal plural: “two bus’s”. Write “two buses”.`, `A small “i” for yourself.`, `One sentence that goes on for five lines with only commas.`],
example: {text: `A learner writes in an essay:

“The city is growing fast, **its** roads are full.”`,
q: [`What is wrong with this sentence?`, `Only a comma joins two sentences | “The city is growing fast” and “its roads are full” can both stand alone.`, `“Its” needs an apostrophe | The roads belong to the city, so “its” is right.`, `“City” needs a capital letter | It is not the name of a city.`, `Nothing is wrong, because both parts talk about the same city | The same topic is not enough: a joining word or a full stop is needed.`],
think: `Cover each half in turn. Both halves are full sentences, so write “The city is growing fast, **and** its roads are full.”`},
practice: [
{text: `**From a letter to a friend**

Guess what! My (1) ____ new restaurant opened (2) ____. I have only one sister, and she is so happy. The restaurant is near the river, and (3) ____ always full.`, qs: [
[`Which word fits gap 1?`, `sister’s | One sister, so the apostrophe comes before -s.`, `sisters’ | This means more than one sister.`, `sisters | There is no sign of who owns the restaurant.`, `sister | “Restaurant” needs to show its owner.`],
[`Which words fit gap 2?`, `on Friday | Days of the week take a capital letter.`, `on friday | The day needs a capital letter.`, `On Friday | “On” is in the middle of the sentence.`, `on Friday’s | Nothing belongs to Friday here.`],
[`Which word fits gap 3?`, `it’s | “It is always full.”`, `its | This would mean that something belongs to the restaurant.`, `its’ | This form does not exist.`, `it | The verb “is” is missing.`]]},
{text: `**From an essay**

Many students work part time. (4) ____ Some of them learn to manage money. (5) ____ parents are often proud of this. However, a job (6) ____ always a good idea before an exam.`, qs: [
[`Which one can go in gap 4?`, `They need money, and they want experience. | “And” joins the two sentences correctly.`, `They need money, they want experience. | Only a comma joins two full sentences.`, `They need money they want experience. | There is nothing between the two sentences.`, `They need money. they want experience. | The second sentence needs a capital letter.`],
[`Which words fit gap 5?`, `The students’ | The parents of many students: -s, then the apostrophe.`, `The student’s | This means one student, but the text speaks of many.`, `The students | The apostrophe is missing.`, `the students’ | It starts a sentence, so it needs a capital letter.`],
[`Which form fits gap 6 best in an essay?`, `is not | Use the full form in an essay.`, `isn’t | The grammar is right, but short forms are too informal for an essay.`, `is’nt | The apostrophe takes the place of the missing “o”.`, `isnt | The apostrophe is missing.`]]}]},

{id: 'g-present', band: 'B1', title: `Present simple and present continuous`,
seen: `You need this to talk about yourself in Speaking and to give your news in a letter.`,
learn: `Use the **present simple** for habits, facts and things that stay the same: “I **live** in Da Nang.” “She **doesn’t eat** meat.” “**Do** you **play** sport?”

Use the **present continuous** (am/is/are + -ing) for now, for a temporary time around now, and for change: “I’**m staying** with my aunt this month.” “Prices **are rising**.”

Time words help. Simple: always, usually, often, every day, on Mondays. Continuous: now, at the moment, this week, these days.

Some verbs describe a **state**, not an action, and normally stay simple: know, believe, want, need, like, prefer, understand, belong, own. Say “I **need** help now”, not “I am needing”.

**Have** and **think** can do both. “I **have** a car” (own) but “I’**m having** lunch” (action). “I **think** it’s good” (opinion) but “I’**m thinking** about my plans” (action in your head).`,
steps: [`Ask: is this usual, or only for now?`, `Look for a time word.`, `Check if the verb is a state verb.`, `Build the whole form: do/does for the simple, am/is/are for the continuous.`],
traps: [`Mixing the two forms: “I am live in Hue.”`, `Leaving out “be”: “She working now.”`, `Adding -s twice: “Does he works?” Say “Does he work?”`],
example: {text: `**Examiner:** What do you do?

**Learner:** I’m a teacher, but this month I ____ in my uncle’s shop, because he is ill.`,
q: [`Which form is best?`, `am helping | It is temporary: “this month”.`, `help | This suggests a normal habit, but he usually teaches.`, `helping | “Am” is missing.`, `am help | After “am”, the verb needs -ing.`],
think: `The usual job is in the simple: “I’m a teacher”. The special situation has an end, so it takes the continuous.`},
practice: [
{text: `**From an email**

Hi Ben,

I (1) ____ this email on the train. I usually (2) ____ to work by motorbike, but it’s at the garage this week. The mechanic says it (3) ____ a new engine.`, qs: [
[`Which words fit gap 1?`, `am writing | It is happening at this moment.`, `write | The present simple does not show “right now”.`, `writing | The verb “am” is missing.`, `am write | The verb needs -ing after “am”.`],
[`Which word or words fit gap 2?`, `go | “Usually” shows a habit.`, `am going | This week is different, but the sentence is about the usual way.`, `goes | The subject is “I”, so there is no -s.`, `am go | Do not mix “am” with the simple form.`],
[`Which word or words fit gap 3?`, `needs | “Need” is a state verb, and “it” takes -s.`, `is needing | “Need” is a state verb, so use the simple form.`, `need | The -s is missing after “it”.`, `is need | Do not mix “is” with the simple form.`]]},
{text: `**From a Speaking practice**

**Examiner:** (4) ____ your city?

**Learner:** Yes, a lot. But it (5) ____ quickly these days. My parents (6) ____ a small house near the market, and now there are tall buildings all around it.`, qs: [
[`Which words fit gap 4?`, `Do you like | “Like” is a state verb, and questions in the simple need “do”.`, `Are you liking | “Like” normally stays in the simple form.`, `Are you like | This asks if the learner is similar to the city.`, `Does you like | “You” goes with “do”.`],
[`Which words fit gap 5?`, `is changing | It is a change in progress: “these days”.`, `change | After “it” the simple form would need -s, and the continuous is better for a change in progress.`, `are changing | “It” goes with “is”.`, `changing | The verb “is” is missing.`],
[`Which word or words fit gap 6?`, `own | “Own” is a state verb, and “parents” is plural.`, `are owning | “Own” is not used in the continuous.`, `owns | “Parents” is plural, so there is no -s.`, `are own | Do not mix “are” with the simple form.`]]}]},

{id: 'g-past', band: 'B1', title: `Past simple, past continuous and present perfect`,
seen: `You need this to tell a story in Speaking, to give news in a letter, and to follow the order of events in Listening and Reading.`,
learn: `**Past simple** (worked, went): a finished action at a finished time. “I **visited** Hoi An **in 2024**.” The question and the negative use **did** + the base verb: “I **didn’t go**.”

**Past continuous** (was/were + -ing): an action in progress at a past moment. It often gives the background, and the past simple gives the event: “I **was cooking** when the lights **went** out.”

**Present perfect** (have/has + past participle): the past connected with now. Use it for life experience, for news, and for something that started in the past and continues: “I **have lived** here **since 2020**.”

**Since** + a starting point (since Monday). **For** + a length of time (for three days).

**Just** = a moment ago. **Already** = earlier than expected. **Yet** = until now, in questions and negatives, at the end. **Still** = the situation continues: “I’ve **just** eaten.” “She’s **already** left.” “Have you finished **yet**?” “I **still** haven’t heard from him.”`,
steps: [`Look for a finished time: yesterday, last week, in 2024, ago. Then use the past simple.`, `No finished time, and it matters now? Use the present perfect.`, `Was it in the middle of happening? Use the past continuous.`, `Check the verb form: go, went, gone.`],
traps: [`Present perfect with a finished time: “I have seen him yesterday.”`, `Past tense after did: “I didn’t went.”`, `Present simple for something that started in the past: “I live here since 2020.”`],
example: {text: `“I ____ my leg three weeks ago, so I can’t play football now.”`,
q: [`Which form is right?`, `broke | “Three weeks ago” is a finished time.`, `have broken | This cannot go with “ago”.`, `was breaking | It happened in one moment; it was not in progress.`, `break | The present simple cannot tell a past event here.`],
think: `The result is now, but the sentence says when it happened. A finished time always wins: use the past simple.`},
practice: [
{text: `**From a letter to a friend**

You won’t believe my weekend! On Saturday I (1) ____ home when it suddenly started to rain. I (2) ____ an umbrella, so I ran into a small café. Guess who was there? Our old teacher! We talked for an hour. I (3) ____ her since then, but she has already sent me two funny messages.`, qs: [
[`Which words fit gap 1?`, `was walking | It was in progress when the rain started.`, `have walked | “On Saturday” is a finished time.`, `am walking | The story is in the past.`, `were walking | “I” goes with “was”.`],
[`Which words fit gap 2?`, `didn’t have | Did + the base verb “have”.`, `didn’t had | After “didn’t” use the base verb.`, `haven’t had | The story is at a finished time.`, `don’t have | The story is in the past.`],
[`Which words fit gap 3?`, `haven’t seen | “Since then” goes from that day until now.`, `don’t see | “Since then” starts in the past, so the present simple does not fit.`, `didn’t saw | After “didn’t” use the base verb.`, `haven’t saw | The past participle of “see” is “seen”.`]]},
{text: `**From a Speaking practice**

**Examiner:** Have you ever travelled by plane?

**Learner:** Yes, I (4) ____ to Ha Noi twice. The last time (5) ____ in March.

**Examiner:** And have you been to another country?

**Learner:** No, not (6) ____, but I hope to go to Korea.`, qs: [
[`Which words fit gap 4?`, `have flown | Life experience with no date.`, `have flew | The past participle of “fly” is “flown”.`, `am flying | It is an experience, not something happening now.`, `fly | The present simple does not show experience until now.`],
[`Which word or words fit gap 5?`, `was | “The last time” in March is a finished time.`, `has been | A finished time needs the past simple.`, `were | “The last time” is singular.`, `is being | The trip is over.`],
[`Which word fits gap 6?`, `yet | “Not yet” means “not until now”.`, `already | “Already” means it has happened.`, `just | “Just” means a moment ago.`, `since | “Since” needs a starting point after it.`]]}]},

{id: 'g-future', band: 'B1', title: `Talking about the future`,
seen: `You need this for plans in a letter, for predictions in Speaking, and for plans that change in Listening.`,
learn: `**Be going to** + verb: a plan you already have, or a result you can see coming. “We’**re going to paint** the kitchen.” “Look at those clouds. It’**s going to rain**.”

**Present continuous:** an arrangement, usually with a time and another person. “I’**m meeting** Hoa at six.”

**Will** + verb: a decision made while speaking, an offer, a promise, or what you think about the future. “The phone’s ringing. I’**ll get** it.” “I think people **will work** less.”

**Present simple** for timetables: “The bus **leaves** at 8.15.”

After **when, if, before, after, until** and **as soon as**, use the present, not will: “I’ll call you **when I arrive**.”`,
steps: [`Ask: is it decided already, or are you deciding now?`, `If there is a time and a person, think of the present continuous.`, `For an opinion about the future, use “I think … will”.`, `Look for when, if, before, after and until, and use the present after them.`],
traps: [`Using two forms together: “I will going to study.”`, `Leaving out “be”: “I going to study.”`, `Will after when: “when I will finish”. Say “when I finish”.`],
example: {text: `**Mai:** These bags are so heavy!

**Nam:** Wait, I ____ you.`,
q: [`What does Nam say?`, `’ll help | He decides now and makes an offer.`, `’m helping | This sounds like something arranged before.`, `help | The present simple does not make an offer here.`, `going to help | “Am” is missing, and he did not plan this.`],
think: `Nam did not know about the bags before. A new decision or an offer takes “will”.`},
practice: [
{text: `**From an email**

Hi Linh,

Great news: I’ve got the tickets! We (1) ____ to Da Lat on 5 May. The train (2) ____ at 7.30, so don’t be late. I’ll send you the seat numbers as soon as I (3) ____ them.`, qs: [
[`Which words fit gap 1?`, `are going | The tickets are bought, so it is an arrangement.`, `going | The verb “are” is missing.`, `will going | “Will” takes the base verb: “will go”.`, `went | 5 May is in the future.`],
[`Which word or words fit gap 2?`, `leaves | It is a timetable.`, `leave | “The train” is singular, so add -s.`, `is leave | Do not mix “is” with the base verb.`, `has left | The trip is still to come.`],
[`Which word or words fit gap 3?`, `get | After “as soon as” use the present.`, `will get | No “will” after “as soon as”.`, `am going to get | No future form after “as soon as”.`, `got | The numbers have not come yet.`]]},
{text: `**Two friends are talking.**

**Ha:** Are you free on Sunday?

**Duc:** Sorry, no. (4) ____ We booked the table last week.

**Ha:** Oh dear, I’ve left my wallet at home.

**Duc:** Don’t worry. (5) ____

**Ha:** Thanks! Do you think shops (6) ____ cash in twenty years?

**Duc:** Probably not.`, qs: [
[`Which answer fits gap 4?`, `I’m having lunch with my cousins. | It is an arrangement with other people.`, `I have lunch with my cousins every day. | This is a habit and does not answer about Sunday.`, `I’ll have lunch with my cousins, I think. | This sounds undecided, but the table is booked.`, `I going to have lunch with my cousins. | The verb “am” is missing.`],
[`Which answer fits gap 5?`, `I’ll pay for you. | He offers at this moment.`, `I pay for you. | The present simple does not make an offer.`, `I’m paying for you since today. | “Since” does not go with this form.`, `I will to pay for you. | There is no “to” after “will”.`],
[`Which words fit gap 6?`, `will accept | It is a prediction after “do you think”.`, `are accept | “Are” cannot go before a base verb.`, `accepted | “In twenty years” is in the future.`, `will accepting | “Will” takes the base verb.`]]}]},

{id: 'g-modals', band: 'B1', title: `Can, must, have to, should`,
seen: `You need this for rules and notices in Reading and Listening, and for advice in a letter or in Speaking.`,
learn: `After can, could, must, should and may, use the **base verb**, with no “to” and no -s: “She **can swim**.” “You **should see** a doctor.”

**Permission:** “You **can** park here.” “**May** I come in?” is more formal. **Not allowed:** “You **can’t** park here.” “You **mustn’t** smoke.”

**Necessary:** must and have to. Use **have to** for rules made by others: “I **have to** wear a uniform.” In the past, both become **had to**.

Very different in the negative: **mustn’t** = it is not allowed. **Don’t have to** = it is not necessary, but you can. “You **don’t have to** pay” means it is free.

**Past ability:** **could** for a general ability (“I **could** read at four”). For one successful action, use **was/were able to**: “The door was locked, but we **were able to** get in.” In the negative, **couldn’t** works for both.`,
steps: [`Decide the meaning: allowed, not allowed, necessary, not necessary, advice or ability.`, `Check the time: now or past?`, `Write the base verb after the modal.`],
traps: [`Adding “to”: “You should to rest.”`, `Reading “don’t have to” as “must not”.`, `“Must” for the past: “Yesterday I must work.” Say “I had to work.”`],
example: {text: `**Library notice**

Visitors do not have to show a card to read here. They need one to borrow books.`,
q: [`What does the notice say?`, `You can read here without a card. | “Do not have to” means it is not necessary.`, `You must not show a card. | That would be “must not”.`, `You need a card to come in and read. | The notice says the opposite.`, `You cannot borrow books here. | You can, if you have a card.`],
think: `“Do not have to” takes away a duty. It does not forbid anything.`},
practice: [
{text: `**Swimming pool rules**

All swimmers must shower before they enter the water. You mustn’t run near the pool. You don’t have to bring a towel, because we lend them for free. Children under 10 can swim only with an adult.`, qs: [
[`What is not allowed?`, `Running near the pool | “You mustn’t run.”`, `Bringing your own towel | You do not have to, but you can.`, `Having a shower before swimming | This is necessary.`, `Borrowing a towel | The pool lends towels for free.`],
[`What does the text say about towels?`, `It is not necessary to bring one. | “Don’t have to” means no duty.`, `You must bring one. | The text says you don’t have to.`, `You are not allowed to bring one. | That would be “mustn’t”.`, `You should buy one at the pool. | They are free to borrow.`],
[`Which sentence is true for a child of eight?`, `He can swim if his father is with him. | “Only with an adult.”`, `He can swims alone. | After “can” there is no -s, and he needs an adult.`, `He doesn’t have to shower. | “All swimmers must shower.”`, `He must to stay at home. | There is no “to” after “must”, and he may swim with an adult.`]]},
{text: `**From an email**

I’m sorry I missed your party. I (4) ____ late because two people were ill. I (5) ____ you because my phone had no battery. You look tired in the photos, by the way. You (6) ____ a holiday!`, qs: [
[`Which words fit gap 4?`, `had to work | A past duty.`, `must work | “Must” does not talk about a past duty here.`, `have to worked | “Have to” takes the base verb, and the past is “had to”.`, `had work | “To” is missing.`],
[`Which words fit gap 5?`, `couldn’t call | It was not possible in the past.`, `can’t call | The party is over, so use the past.`, `couldn’t to call | There is no “to” after “could”.`, `mustn’t call | This means it is not allowed.`],
[`Which words fit gap 6?`, `should take | Friendly advice: should + base verb.`, `should to take | There is no “to” after “should”.`, `should taking | Use the base verb, not -ing.`, `should takes | There is no -s after a modal verb.`]]}]},

{id: 'g-usedto', band: 'B1', title: `Used to, would and past habits`,
seen: `You need this to compare past and present in Speaking and essays, and to follow memories in Reading and Listening.`,
learn: `**Used to** + base verb: a past habit or situation that is different now. “I **used to live** in a village.” It tells the reader that you do not live there now.

In questions and negatives with did, write **use to**: “**Did** you **use to** play here?” “We **didn’t use to** have a car.”

**Would** + base verb can also tell a repeated past action: “Every summer we **would swim** in the river.” Do not use it for states such as be, have, live or like: say “I **used to have** long hair”.

For something that happened once, or for a fixed number of times, use the **past simple**: “I **broke** my arm in 2019.” “We **went** there three times.”

Do not mix it up with **be used to** + noun or -ing, which means something is normal for you: “I **am used to getting** up early.”`,
steps: [`Ask: did it happen many times, or just once?`, `Once: past simple. Many times: used to.`, `If it is an action, you may change to would after the first sentence.`, `After did or didn’t, write “use to”.`],
traps: [`Used to for the present: “I use to get up at six.” Say “I usually get up at six.”`, `“I am used to live here” when you mean a past home.`, `Used to with a single event: “I used to buy this phone last week.”`],
example: {text: `“My father used to smoke.”`,
q: [`What do we understand?`, `He smoked in the past, but he does not now. | “Used to” shows a change.`, `He smokes every day. | That would be “he smokes”.`, `He is comfortable with the smell of smoke. | That would be “he is used to smoke”.`, `He smoked only once. | “Used to” is for habits.`],
think: `“Used to” gives two facts at once: it was true before, and it is not true now.`},
practice: [
{text: `**My grandmother’s street**

My grandmother’s street (1) ____ very quiet. Every evening the neighbours would sit outside and tell stories. They didn’t (2) ____ televisions, so talking was their entertainment. In 2015 the city (3) ____ a wide road there, and now nobody sits outside.`, qs: [
[`Which words fit gap 1?`, `used to be | A past state that is different now.`, `would be | “Would” does not describe a past state such as “be quiet”.`, `is used to be | After “is used to” comes a noun or -ing.`, `use to be | Without “did”, the form is “used to”.`],
[`Which words fit gap 2?`, `use to have | After “didn’t” there is no -d.`, `used to have | “Didn’t” already shows the past.`, `use to having | Use the base verb after “use to” here.`, `had | After “didn’t” use the base verb.`],
[`Which word or words fit gap 3?`, `built | One event with a date.`, `used to build | It happened once, so it is not a habit.`, `would build | “Would” is for repeated actions.`, `has built | “In 2015” is a finished time.`]]},
{text: `**From a Speaking practice**

**Examiner:** What did you do in your free time as a child?

**Learner:** I (4) ____ with my cousins by the lake nearly every day. We (5) ____ little boats from paper and race them.

**Examiner:** And now?

**Learner:** Now I (6) ____ online games after dinner. I miss the lake!`, qs: [
[`Which words fit gap 4?`, `used to play | A past habit that has ended.`, `use to play | In a positive sentence, write “used”.`, `am used to play | After “am used to” comes a noun or -ing, and the meaning is different.`, `have played | The habit ended in childhood.`],
[`Which words fit gap 5?`, `would make | A repeated past action, in the same form as “race”: would make and race.`, `made | “Race” is a base verb, so “made … and race” does not match.`, `would made | “Would” takes the base verb.`, `were making | “Were making … and race” does not match.`],
[`Which words fit gap 6?`, `usually play | A habit now: usually + present simple.`, `use to play | “Used to” has no present form.`, `used to play | “Now” shows the present.`, `would play | “Would” here speaks of past habits.`]]}]},

{id: 'g-conditionals', band: 'B1', title: `If sentences: zero, first and second`,
seen: `You need this to give advice in a letter, to explain results in an essay, and to answer “What would you do if …?” in Speaking.`,
learn: `**Zero** (always true): if + present, present. “If you **heat** ice, it **melts**.”

**First** (possible in the future): if + present, **will** + verb. “If it **rains**, we **will stay** at home.” You can also use can, should or an order in the second part: “If you’re tired, **go** to bed.”

**Second** (imagined, or not likely): if + **past simple**, **would** + verb. “If I **had** more time, I **would learn** French.” The verb is past, but the meaning is now or the future.

For advice, use “**If I were you, I would** …”. “Were” is used for all persons in this phrase.

**Unless** = if not: “You won’t pass **unless** you practise.” Put a comma after the if part when it comes first.`,
steps: [`Ask: always true, possible, or imagined?`, `Choose the verb in the if part: present or past.`, `Put will or would only in the other part.`, `Check the comma.`],
traps: [`Will or would after if: “If I will have time …”`, `Mixing the types: “If I had money, I will travel.”`, `Two negatives with unless: “unless you don’t hurry”. Say “unless you hurry”.`],
example: {text: `**Examiner:** What would you do if you won a lot of money?

**Learner:** If I ____ a lot of money, I would build a school in my village.`,
q: [`Which word or words are right?`, `won | The second type needs the past simple after “if”.`, `win | “Would build” shows that it is imagined.`, `would win | “Would” stays out of the if part.`, `will win | “Will” stays out of the if part.`],
think: `The examiner asks about an imagined situation. Repeat the grammar of the question: if + won, I would …`},
practice: [
{text: `**From a letter of advice**

Dear Tom,

If you (1) ____ to Viet Nam in December, you will need a jacket in the north. If I (2) ____ you, I would start in Ha Noi and travel south. You won’t get cheap train tickets (3) ____ you book early.`, qs: [
[`Which word or words fit gap 1?`, `come | First type: present after “if”.`, `will come | No “will” after “if” here.`, `came | “You will need” shows a real possibility, so use the present.`, `comes | “You” takes no -s.`],
[`Which word fits gap 2?`, `were | “If I were you” is the phrase for advice.`, `am | The writer cannot be Tom, so it is imagined.`, `be | The verb must be in the past form here.`, `will be | “Will” stays out of the if part.`],
[`Which word fits gap 3?`, `unless | “If you don’t book early.”`, `if | This gives the opposite meaning.`, `because | Booking early is not the reason for failing.`, `so | “So” brings in a result.`]]},
{text: `**From an essay about cities**

When a city has few trees, it gets hotter. If people (4) ____ cars for every short trip, the air becomes dirty. I live in a city with no metro. If we had one, many people (5) ____ their motorbikes at home. The council is discussing a plan now. If it (6) ____ the plan this year, work will begin in spring.`, qs: [
[`Which word or words fit gap 4?`, `use | Zero type, a general truth: present in both parts.`, `used | “Becomes” is present, so the if part is present too.`, `would use | “Would” stays out of the if part.`, `uses | “People” is plural.`],
[`Which words fit gap 5?`, `would leave | There is no metro, so it is imagined: if + past, would.`, `will leave | “If we had” does not go with “will”.`, `left | The result part needs “would”.`, `would left | “Would” takes the base verb.`],
[`Which word or words fit gap 6?`, `accepts | A real possibility: “work will begin”.`, `accepted | “Will begin” shows the first type.`, `will accept | No “will” after “if” here.`, `accept | “It” needs -s.`]]}]},

{id: 'g-comparison', band: 'B1', title: `Comparing things`,
seen: `You need this in Speaking Part 2, where you compare choices, and in essays about two sides.`,
learn: `**Two things:** short adjectives take **-er than** (cheap**er than**); long ones take **more … than** (**more** expensive **than**). Two syllables with -y change to **-ier** (easy, eas**ier**).

**Three or more:** **the** cheap**est**, **the most** expensive. Irregular: good, better, the best; bad, worse, the worst; far, further, the furthest.

**The same or not:** “The train is **as fast as** the bus.” “The bus is **not as comfortable as** the train” means the train is more comfortable.

**Enough** comes after an adjective but before a noun: “warm **enough**”, “**enough** money”. **Too** means more than is good: “too cold to swim”.

**So** + adjective, **such** + (a/an) + adjective + noun: “It was **so** good.” “It was **such a** good film.” **Like** + noun means similar to (“a house **like** ours”); **as** gives a job or use (“She works **as** a nurse”).`,
steps: [`Count the things: two, or three and more?`, `Count the syllables of the adjective.`, `Use than after a comparative, and the before a superlative.`, `Say why: “The park is better than the cinema because it is free.”`],
traps: [`Comparing twice: “more cheaper”.`, `“Then” for “than”.`, `“Enough warm” for “warm enough”.`],
example: {text: `“Your class can have a picnic, see a film or visit a museum. Which is the best choice?”

“I think the picnic is best, because it is ____ the other two.”`,
q: [`Which words are right?`, `cheaper than | “Cheap” is short, so add -er, then “than”.`, `more cheaper than | “More” and -er cannot go together.`, `cheapest than | “Than” goes with the comparative.`, `more cheap then | The form and the word “then” are both wrong.`],
think: `The picnic is on one side and “the other two” on the other side. That makes two sides, so use the comparative.`},
practice: [
{text: `**From a Speaking practice**

There are three ways to get to the beach. The bus is (1) ____ of the three, at only 20,000 dong. A taxi is not (2) ____ the bus, because it costs ten times more. Hiring a bicycle costs 50,000 dong, but the beach is far and I’m not (3) ____.`, qs: [
[`Which words fit gap 1?`, `the cheapest | It compares three things, so use “the” and -est.`, `cheaper | For three things use the superlative.`, `the most cheapest | “Most” and -est cannot go together.`, `cheapest than | “Than” does not go with a superlative.`],
[`Which words fit gap 2?`, `as cheap as | “Not as … as” means the taxi costs more.`, `as cheaper as | Use the normal adjective between “as” and “as”.`, `so cheap than | “So” does not go with “than”.`, `as cheap than | The second word must be “as”.`],
[`Which words fit gap 3?`, `fit enough | “Enough” comes after an adjective.`, `enough fit | The order is wrong.`, `fitter than | Nothing follows “than” to compare with.`, `the fit | “The” does not go with a normal adjective here.`]]},
{text: `**From an email**

The new flat is great. It’s much (4) ____ our old one, so we finally have space for guests. It was (5) ____ lucky find! My brother works (6) ____ a driver, and he moved all our things in one morning.`, qs: [
[`Which words fit gap 4?`, `bigger than | Short adjective: double the g, add -er, then “than”.`, `more big than | “Big” is short, so it takes -er.`, `biggest than | Two flats are compared, so use -er.`, `bigger then | “Then” is about time.`],
[`Which words fit gap 5?`, `such a | “Such a” + adjective + noun.`, `so | “So” goes before an adjective without a noun.`, `so a | This order is not possible.`, `such | “Find” is a single countable noun here, so it needs “a”.`],
[`Which word fits gap 6?`, `as | It is his job.`, `like | This means he is similar to a driver but is not one.`, `than | There is no comparative here.`, `so | “So” does not introduce a job.`]]}]},

{id: 'g-relative', band: 'B1', title: `Who, which, that, where`,
seen: `You need this to join ideas in Writing, and to understand long sentences in Reading.`,
learn: `A **relative clause** tells us which person, thing or place we mean: “The woman **who lives next door** is a doctor.” Without it, we ask “Which woman?”

Use **who** or **that** for people, **which** or **that** for things, **where** for places, and **whose** for “his, her, their”: “the boy **whose** bike was stolen”.

The relative word **replaces** the pronoun. Do not say both: “the book that I bought **it**”. Say “the book that I bought”.

You can leave out who, which or that when another **subject** follows: “the film (that) **we** saw”. You cannot leave it out when the verb follows: “the film **that made** us cry”.

Use **where** when the clause already has its own subject and object: “the town **where I was born**”. If something is missing after the verb, use which or that: “the town **that I visited**”.`,
steps: [`Find the noun you want to explain.`, `Put the clause directly after that noun.`, `Choose the word: person, thing, place or owner.`, `Remove the extra it, he, she or them.`],
traps: [`“Who” for things: “the car who I bought”.`, `“What” as a relative word: “the thing what I need”. Say “the thing that I need”.`, `Forgetting the main verb: “The man who lives here very kind.” Say “is very kind”.`],
example: {text: `A learner wants to join two sentences:

“I have a friend. She speaks four languages.”`,
q: [`Which sentence joins them correctly?`, `I have a friend who speaks four languages. | “Who” takes the place of “she”.`, `I have a friend who she speaks four languages. | “Who” and “she” do the same job, so use only one.`, `I have a friend which speaks four languages. | “Which” is for things.`, `I have a friend speaks four languages. | The verb follows, so “who” cannot be left out.`],
think: `The same person is in both sentences: a friend, she. Replace “she” with “who” and put it directly after “friend”.`},
practice: [
{text: `**From a letter**

The hotel (1) ____ we stayed was near the old market. The woman (2) ____ runs it makes the best soup in town. I still dream about the soup that she (3) ____ on our last night!`, qs: [
[`Which word fits gap 1?`, `where | “We stayed” is complete: we stayed there.`, `which | It would need “in”: “which we stayed in”.`, `who | “Who” is for people.`, `what | “What” cannot follow the noun “hotel”.`],
[`Which word fits gap 2?`, `who | It is a person, and the subject of “runs”.`, `which | “Which” is for things.`, `whose | “Whose” needs a noun after it.`, `she | Two sentences need a relative word to join them.`],
[`Which word or words fit gap 3?`, `cooked | “That” already stands for the soup.`, `cooked it | “It” repeats “that”.`, `cooked them | “Soup” is not plural, and “that” is enough.`, `who cooked | “She” is already the subject.`]]},
{text: `**From an essay**

Students (4) ____ work at night often feel tired in class. A job can also teach skills (5) ____ school does not teach. However, a student (6) ____ marks are falling should stop working for a while.`, qs: [
[`Which word or words fit gap 4?`, `who | It is the subject of “work”, and it is about people.`, `they | “They work at night often feel” has two verbs with no link.`, `which | “Which” is for things.`, `no word | “Work” follows directly, so the relative word must stay.`],
[`Which word fits gap 5?`, `that | “Skills that school does not teach”: “that” is the object.`, `who | Skills are not people.`, `where | “Teach” still needs an object here.`, `what | “What” cannot follow the noun “skills”.`],
[`Which word fits gap 6?`, `whose | The marks belong to the student.`, `who | “Who marks are” is not possible.`, `who’s | This means “who is”.`, `their | It cannot join the two parts of the sentence.`]]}]},

{id: 'g-passive', band: 'B1', title: `The passive`,
seen: `You meet the passive often in Reading passages and notices. In an essay it helps you write about facts without “people” in every sentence.`,
learn: `**Active:** the subject does the action. “Workers **clean** the streets.” **Passive:** the subject receives it. “The streets **are cleaned**.”

Form: **be + past participle**. The form of “be” shows the time. Now: “Rice **is grown** here.” Past: “The bridge **was built** in 1998.” Future: “You **will be told** tomorrow.” After a modal: “Phones **must be turned** off.”

Use it when the person is unknown or not important, or when the thing matters more: “My bike **was stolen**.” Add **by** only if the person is useful to know: “The song was written **by** her father.”

Verbs without an object have no passive: happen, arrive, die, appear. Say “The accident **happened** at night”, not “was happened”.

Vietnamese often has no passive word: “Cầu xây năm 1998.” In English, ask “Did the bridge build something?” No, so it needs the passive.`,
steps: [`Ask: does the subject do the action or receive it?`, `If it receives it, choose be in the right time.`, `Add the past participle: made, written, sold.`, `Keep by only if the reader needs it.`],
traps: [`Leaving out “be”: “English spoken here every day by all staff.”`, `Using the base verb: “It was build in 1998.”`, `Using the passive in every sentence. Most of your sentences should stay active.`],
example: {text: `**Notice**

Lost items ____ at the front desk for 30 days.`,
q: [`Which words are right?`, `are kept | The items do not keep anything; someone keeps them.`, `keep | Lost items cannot do this action.`, `are keep | Use the past participle “kept”.`, `is kept | “Items” is plural.`],
think: `Who keeps the items? The staff, but the notice does not need to say so. The items receive the action: are + kept.`},
practice: [
{text: `**How fish sauce is made**

Fish sauce (1) ____ from two things only: small fish and salt. First, the fish are mixed with salt and put in large wooden barrels. The barrels (2) ____ for about a year. Then the liquid is taken out and bottled. Last year, millions of bottles (3) ____ to other countries.`, qs: [
[`Which words fit gap 1?`, `is made | Present passive: the sauce does not make itself.`, `makes | The sauce does not make anything.`, `is make | Use the past participle “made”.`, `are made | “Fish sauce” is singular.`],
[`Which words fit gap 2?`, `are left closed | Plural and present, like the other steps.`, `leave closed | Someone leaves them closed; the barrels do not act.`, `is left closed | “Barrels” is plural.`, `are leaving closed | This is active, but the barrels receive the action.`],
[`Which words fit gap 3?`, `were sold | “Last year”: past passive.`, `are sold | “Last year” needs the past.`, `sold | Bottles do not sell things to countries.`, `were selling | This is active, and someone else sold the bottles.`]]},
{text: `**News in brief**

An accident (4) ____ at the central market last night when a gas cooker caught fire. Nobody (5) ____, and the fire was put out in twenty minutes. The market must (6) ____ before it can open again, a city official said.`, qs: [
[`Which word or words fit gap 4?`, `happened | “Happen” has no object, so it has no passive.`, `was happened | “Happen” cannot be passive.`, `happens | “Last night” needs the past.`, `is happened | “Happen” cannot be passive, and the time is past.`],
[`Which words fit gap 5?`, `was hurt | The people would receive the action; “nobody” takes “was”.`, `were hurt | “Nobody” is followed by a singular verb.`, `was hurted | The past participle of “hurt” is “hurt”.`, `is hurting | This means a person feels pain or causes it now.`],
[`Which words fit gap 6?`, `be cleaned | After a modal: be + past participle.`, `cleaned | “Be” is missing after “must”.`, `is cleaned | After “must” use “be”, not “is”.`, `be clean it | “It” has no place in this passive, and the verb form is wrong.`]]}]},

{id: 'g-patterns', band: 'B1', title: `Verb + to do or doing`,
seen: `These small forms appear in almost every sentence you write or say, so they are worth learning with the verb.`,
learn: `**Verb + to do:** want, hope, decide, plan, agree, offer, promise, need, learn, would like. “I **hope to see** you soon.”

**Verb + doing:** enjoy, finish, avoid, mind, suggest, practise, keep, give up, can’t help. “She **enjoys cooking**.” Like, love, hate, start and begin can take both with almost the same meaning.

**Verb + person + to do:** ask, tell, want, invite, advise, allow, help. “My teacher **advised me to read** more.” But **let** and **make** take the base verb: “My parents **let me go**.”

**After a preposition, use -ing:** good **at drawing**, interested **in learning**, thank you **for helping**, instead **of driving**. In “I’m **looking forward to hearing** from you”, “to” is a preposition too.

**To do** also answers “why?”: “I went to the shop **to buy** milk”, not “for buy milk”.`,
steps: [`Look at the word before the gap: a verb, a person or a preposition?`, `Preposition: use -ing.`, `Verb: remember which form it takes.`, `Write new verbs in your notebook with their pattern: “avoid doing”.`],
traps: [`“I suggest you to go.” Say “I suggest going” or “I suggest that you go”.`, `“I look forward to hear from you” at the end of a letter.`, `“Want” + that: “I want that you come.” Say “I want you to come.”`],
example: {text: `The end of a letter:

“Thank you for ____ me to your wedding.”`,
q: [`Which form is right?`, `inviting | “For” is a preposition, so use -ing.`, `invite | A base verb cannot follow “for”.`, `to invite | Do not put “to” after “for”.`, `invited | A past form cannot follow “for” here.`],
think: `The word before the gap is “for”. All prepositions follow the same rule, so you do not need to remember the main verb.`},
practice: [
{text: `**From a letter to a friend**

Dear Anna,

I’ve decided (1) ____ a cooking course! My sister suggested (2) ____ together, so we start next Monday. My boss lets me (3) ____ work early on Mondays, so I won’t be late.`, qs: [
[`Which words fit gap 1?`, `to take | “Decide” + to do.`, `taking | “Decide” does not take -ing.`, `take | “To” is missing.`, `for take | “For” cannot go before a base verb.`],
[`Which word or words fit gap 2?`, `learning | “Suggest” + doing.`, `to learn | “Suggest” does not take “to do”.`, `us to learn | “Suggest” does not take person + to do.`, `learn | A base verb cannot follow “suggested” directly.`],
[`Which word or words fit gap 3?`, `leave | “Let” + person + base verb.`, `to leave | “Let” does not take “to”. “Allow” does.`, `leaving | “Let” does not take -ing.`, `left | After “let me” use the base verb.`]]},
{text: `**From a request letter**

Dear Sir or Madam,

I am interested in (4) ____ your evening class. I am writing (5) ____ about the price and the start date. I look forward to (6) ____ from you.`, qs: [
[`Which word or words fit gap 4?`, `joining | “In” is a preposition, so use -ing.`, `join | A base verb cannot follow “in”.`, `to join | Do not put “to” after “in”.`, `joined | A past form cannot follow “in” here.`],
[`Which words fit gap 5?`, `to ask | It gives the reason for writing.`, `for ask | “For” cannot go before a base verb.`, `ask | “To” is needed to show the purpose.`, `for to ask | Use only “to”.`],
[`Which word fits gap 6?`, `hearing | In “look forward to”, “to” is a preposition.`, `hear | This common mistake treats “to” as part of the verb.`, `heard | A past form cannot follow “to” here.`, `be heard | This means other people listen to you.`]]}]},

{id: 'g-questions', band: 'B1', title: `Questions, direct and polite`,
seen: `You need this in Writing Task 1, where letters often ask for information, and to understand the questions in Speaking.`,
learn: `**Direct questions** put a helping verb before the subject: “Where **do you** live?” “**Is she** ready?” “What **did they** say?”

If **who** or **what** is the subject, there is no do or did: “**Who called** you?” Compare “Who **did you call**?”

**Polite questions** begin with a phrase such as “Could you tell me …”, “I would like to know …” or “Do you know …”. After the phrase, use the **normal sentence order**: “Could you tell me where **the office is**?”

In the second part, **do, does and did disappear**: “What time **does** it **open**?” becomes “Could you tell me what time it **opens**?”

If the answer is yes or no, use **if** or **whether**: “I would like to know **if** breakfast is included.” After “I would like to know”, end with a full stop, not a question mark.`,
steps: [`Write the direct question first.`, `Choose a polite opening for a formal letter.`, `Put the subject before the verb and remove do, does or did.`, `Use if for a yes or no question.`],
traps: [`Question order after the polite phrase: “Could you tell me where is the office?”`, `“I want to know …” in a formal letter. It sounds like an order.`, `No helping verb: “Where you live?”`],
example: {text: `A learner is writing to a language centre and wants to ask: “When does the course start?”`,
q: [`Which polite question is right?`, `Could you tell me when the course starts? | Normal order, and “does” is gone.`, `Could you tell me when does the course start? | This keeps the order of a direct question.`, `Could you tell me when the course start? | “The course” needs “starts”.`, `Could you tell me when starts the course? | The subject must come before the verb.`],
think: `Start from “the course starts”. Put “Could you tell me when” in front of it. Nothing else changes.`},
practice: [
{text: `**From a letter to a hotel**

Dear Sir or Madam,

I would like to stay at your hotel for two nights in June. Could you tell me how much (1) ____? I would also like to know (2) ____ there is a swimming pool. Finally, do you know which bus (3) ____ to the hotel from the airport?`, qs: [
[`Which words fit gap 1?`, `a double room costs | Normal order after “Could you tell me”.`, `does a double room cost | Remove “does” after the polite phrase.`, `costs a double room | The subject must come before the verb.`, `a double room cost | “A double room” needs “costs”.`],
[`Which word fits gap 2?`, `if | The answer is yes or no.`, `that | It asks for information, so “that” does not fit.`, `what | “There is a swimming pool” is complete, so “what” has no job.`, `do | No “do” after “I would like to know”.`],
[`Which word or words fit gap 3?`, `goes | “Which bus” is the subject, so no helping verb.`, `does go | Remove “does” here.`, `go | “Which bus” is singular.`, `is go | Do not mix “is” with the base verb.`]]},
{text: `**From a letter to a friend**

Hi Mark,

Congratulations on the new job! Who (4) ____ you about it? And what (5) ____ every day? Tell me everything! By the way, do you remember where (6) ____ that lovely lamp? I want one too.`, qs: [
[`Which word or words fit gap 4?`, `told | “Who” is the subject, so there is no “did”.`, `did tell | “Who” is the subject, so “did” is not needed.`, `did you tell | “You” is already after the gap.`, `tell | The verb needs the past form here.`],
[`Which words fit gap 5?`, `do you do | A direct question: do + subject + verb.`, `you do | The helping verb is missing.`, `are you do | “Are” cannot go with a base verb.`, `do you | The main verb is missing.`],
[`Which words fit gap 6?`, `you bought | Normal order after “do you remember where”.`, `did you buy | Remove “did” in the second part.`, `bought you | The subject comes before the verb.`, `you did bought | “Did” is not needed, and it takes a base verb.`]]}]},

{id: 'g-linkers', band: 'B1', title: `Because, so, although, however`,
seen: `Linking your ideas is part of the marking in both Writing tasks, and it helps a listener follow you in Speaking.`,
learn: `**Reason:** because + subject + verb; because of + noun. “We stayed in **because it rained**.” “We stayed in **because of the rain**.”

**Result:** so joins two parts of one sentence: “It rained, **so** we stayed in.” Therefore starts a new sentence: “It rained. **Therefore**, we stayed in.”

**Contrast:** but and although join two parts of one sentence: “**Although** it rained, we went out.” However starts a new sentence and takes a comma: “It rained. **However**, we went out.”

**One link is enough.** Vietnamese uses pairs: “Vì … nên …”, “Tuy … nhưng …”. English uses only one: “**Because** I was ill, I stayed at home.” Not “Because … so …” or “Although … but …”.

**Adding and giving examples:** also, in addition, for example, such as. “For example” can start a sentence. “Such as” goes before nouns inside a sentence: “fruits **such as** mangoes”.`,
steps: [`Say how the two ideas are connected: reason, result, contrast or example.`, `Choose one linking word.`, `Check what follows it: a full sentence or only a noun?`, `Check the full stop and the comma.`],
traps: [`Two links for one idea: “Although he is old, but he is strong.”`, `Half a sentence: “Because it was cheap.” Join it to the main idea.`, `Starting every sentence with a linking word.`],
example: {text: `A learner writes:

“Although the phone was expensive, ____”`,
q: [`Which ending is right?`, `I bought it. | “Although” already shows the contrast.`, `but I bought it. | “Although” and “but” do the same job.`, `however I bought it. | This is a second contrast word, and it is not needed.`, `so I didn’t buy it. | “So” brings in a result, but “although” promises a surprise.`],
think: `In Vietnamese you would say “Tuy … nhưng …”. In English, delete one of the two words.`},
practice: [
{text: `**From a letter to a friend**

I’m sorry I didn’t write last week. I was busy (1) ____ my exams. They were hard, (2) ____ I think I passed. Because I have no classes this month, (3) ____ visit you. What do you think?`, qs: [
[`Which word or words fit gap 1?`, `because of | “My exams” is only a noun.`, `because | “Because” needs a subject and a verb after it.`, `so | “So” brings in a result, not a reason.`, `although | “Although” needs a full sentence part, and there is no contrast.`],
[`Which word fits gap 2?`, `but | It joins two parts of one sentence with a contrast.`, `because | Passing is not the reason that they were hard.`, `however | “However” needs a new sentence.`, `so | Passing is a surprise after hard exams, not a result.`],
[`Which words fit gap 3?`, `I can | “Because” is already there, so no second link.`, `so I can | This copies “Vì … nên …”.`, `therefore I can | One link is enough.`, `and I can | “And” is a second link and breaks the sentence.`]]},
{text: `**From an essay**

Online lessons save time. (4) ____, they can be lonely. Some students lose interest quickly (5) ____ nobody checks their work. Schools can help in simple ways, (6) ____ weekly calls and small study groups.`, qs: [
[`Which word fits gap 4?`, `However | It starts a new sentence and shows a contrast.`, `Although | “Although” cannot stand before a comma alone.`, `Therefore | Being lonely is not a result of saving time.`, `For example | It is not an example of saving time.`],
[`Which word or words fit gap 5?`, `because | A reason with subject and verb: “nobody checks”.`, `because of | “Because of” takes only a noun.`, `so | The checks come first as the reason, not as the result.`, `however | It cannot join two parts of one sentence like this.`],
[`Which words fit gap 6?`, `such as | It introduces nouns as examples inside the sentence.`, `so as | This is part of “so as to”, which shows purpose.`, `because of | Calls are an example, not a reason.`, `in addition | This adds a new idea; it does not give examples.`]]}]},

{id: 'g-perfect', band: 'B2', title: `Present perfect continuous and past perfect`,
seen: `These tenses help you tell a story in the right order and follow the order of events in a Reading passage.`,
learn: `**Present perfect simple** looks at the **result**: “I **have written** three emails.” **Present perfect continuous** looks at the **activity** and how long it lasts: “I **have been writing** all morning.”

A number of finished things needs the simple form: “She **has read** four books”, not “has been reading four books”. State verbs (know, own, believe) also stay simple: “I **have known** him for years.”

**Past perfect** (had + past participle) is the past **before another past**: “When we arrived, the film **had started**.” If you tell events in order, you do not need it: “The film started, and then we arrived.”`,
steps: [`Ask: is it connected to now, or to a moment in the past?`, `Now and a result or a number: have done.`, `Now and an activity that lasts: have been doing.`, `Earlier than another past event: had done.`],
traps: [`“I am learning English for six years.” “For” up to now needs the present perfect.`, `Using “had” for every verb in a story.`, `“I have been knowing her since 2015.”`],
example: {text: `**From an email**

Sorry about my hands. They are covered in paint because I ____ the kitchen since eight o’clock.`,
q: [`Which words are right?`, `have been painting | The activity began at eight and explains the paint now.`, `am painting | “Since eight o’clock” needs a perfect form.`, `had painted | There is no other past event to come before.`, `painted | “Since” connects the past to now, so the past simple does not fit.`],
think: `“Since eight o’clock” goes up to now, and the paint shows that the activity matters, not a finished number. So: have been + -ing.`},
practice: [
{text: `**A message from a writer**

I (1) ____ on this book for two years. So far I (2) ____ nine chapters, and only one is left. I (3) ____ my editor since university, so she is very patient with me.`, qs: [
[`Which words fit gap 1?`, `have been working | It is a long activity that is still going on.`, `am working | “For two years” up to now needs a perfect form.`, `had been working | The book is not finished now, so the time reaches the present.`, `was working | This puts the whole activity in the past.`],
[`Which words fit gap 2?`, `have finished | “Nine chapters” is a number of finished things.`, `have been finishing | A finished number does not take the continuous form.`, `had finished | “So far” means up to now.`, `am finishing | “So far” needs the present perfect.`],
[`Which words fit gap 3?`, `have known | “Know” is a state, so it stays simple.`, `have been knowing | “Know” is not used in the continuous form.`, `know | “Since” needs the present perfect.`, `knew | “Since university” continues to now.`]]},
{text: `**A bad morning**

When Lan got to the station, she found that the train (4) ____. She opened her bag and realised that she (5) ____ her phone at home. She sat down, bought a coffee and (6) ____ for the next train.`, qs: [
[`Which words fit gap 4?`, `had left | The train left before she got there.`, `has left | The story is in the past.`, `was leaving | Then she could still see it and perhaps catch it.`, `leaves | The story is in the past.`],
[`Which words fit gap 5?`, `had left | She left it before she opened the bag.`, `has left | “Realised” is past, so go one step further back.`, `was leaving | Leaving the phone is not in progress at the station.`, `had been leaving | It happened once; it was not a long activity.`],
[`Which word fits gap 6?`, `waited | The events come in order: sat, bought, waited.`, `had waited | This is not earlier than the coffee.`, `has waited | The story is in the past.`, `waits | The other verbs are in the past.`]]}]},

{id: 'g-future2', band: 'B2', title: `Will be doing, will have done`,
seen: `Useful in essays about the future and in Speaking Part 3, where you talk about what may change.`,
learn: `**Will be + -ing** is an action in progress at a future moment: “This time tomorrow, I **will be flying** to Da Nang.”

**Will have + past participle** is finished **before** a future moment, often with “by”: “**By 2040**, many shops **will have closed**.”

Show how sure you are. Very sure: **is bound to, will certainly**. Fairly sure: **is likely to, will probably**. Not sure: **may, might**. Doubtful: **is unlikely to, probably won’t**.`,
steps: [`Find the future moment in the sentence.`, `In the middle of the action at that moment: will be doing.`, `Finished before it: will have done.`, `For an opinion, choose the word that shows how sure you are.`],
traps: [`“By 2030, they will finish”: “by” usually needs “will have finished”.`, `“It is likely rain”: say “it is likely to rain”.`, `Putting “probably” after “won’t”: say “probably won’t”.`],
example: {text: `**From an essay**

By the time today’s children are forty, scientists ____ cures for many diseases.`,
q: [`Which words are right?`, `will have found | The cures come before the children are forty.`, `will be finding | This is an action in progress, but “by the time” asks for a finished one.`, `have found | This speaks about now, not the future.`, `are finding | The moment is in the future.`],
think: `“By the time … are forty” is a future point, and the cures are ready before it. So: will have + past participle.`},
practice: [
{text: `**Plans for a new bridge**

Work starts in March. This time next year, two hundred people (1) ____ on the site. By the end of 2030, the company (2) ____ the whole bridge, and the first cars will cross it in January 2031. Ferry owners are worried: most of them (3) ____ lose their customers.`, qs: [
[`Which words fit gap 1?`, `will be working | At that moment the work is in progress.`, `will have worked | The work is not finished then.`, `are working | The work has not started yet.`, `have been working | The moment is in the future.`],
[`Which words fit gap 2?`, `will have completed | It is finished before the end of 2030.`, `will be completing | “By” and the January opening show that it is finished.`, `has completed | This speaks about now.`, `completes | “By the end of 2030” needs a future perfect here.`],
[`Which words fit gap 3?`, `are likely to | “Likely” takes “be” and “to”.`, `likely will to | “Will” is followed by the base verb, with no “to”.`, `are likely | “To” is missing before “lose”.`, `will be likely | “To” is missing before “lose”.`]]},
{text: `**Two students talk about the future**

**An:** Don’t call me at eight tonight. I (4) ____ my exam online then.

**Binh:** All right. Do you think teachers will disappear one day?

**An:** No. Children need people, so schools (5) ____ replace them completely. But in twenty years, the job (6) ____ a great deal.`, qs: [
[`Which words fit gap 4?`, `will be taking | At eight the exam is in progress.`, `will have taken | The exam is not finished at eight.`, `take | A present simple does not show an action in progress at eight.`, `have been taking | The time is in the future.`],
[`Which words fit gap 5?`, `are unlikely to | An has doubts, as “No” shows.`, `are bound to | This means that it is certain to happen.`, `will certainly | This is the opposite of An’s view.`, `won’t probably to | The order is “probably won’t”, with no “to”.`],
[`Which words fit gap 6?`, `will have changed | The change is complete before that point.`, `will have change | Use the past participle “changed”.`, `will been changed | “Will” cannot be followed by “been”.`, `has changed | “In twenty years” is in the future here.`]]}]},

{id: 'g-deduction', band: 'B2', title: `Must be, can’t have been: making a guess`,
seen: `The same kind of thinking is needed for inference questions in Reading and Listening.`,
learn: `Modal verbs show how sure you are. **Must**: almost certain that it is true. **Might, may, could**: possible. **Can’t**: almost certain that it is not true.

**About now:** modal + base verb, or modal + be + -ing. “The lights are on. They **must be** at home.” “She **might be working**.”

**About the past:** modal + **have** + past participle. “The ground is wet. It **must have rained**.” “He **can’t have finished** already.” The opposite of “must have” here is “can’t have”, not “mustn’t have”.`,
steps: [`Look at the evidence.`, `Decide how sure you are: must, might or can’t.`, `Now: add the base verb. Past: add have + past participle.`],
traps: [`“It must rained”: “have” is missing.`, `“Must of been”: you hear “must’ve”, but you write “must have”.`, `Using “must” when there is no evidence.`],
example: {text: `**At the office**

Tuan’s computer is on and his coffee is still hot. He ____ far away.`,
q: [`Which words are right?`, `can’t be | Hot coffee shows that he is almost certainly near.`, `must be | This means that he is far away, against the evidence.`, `mustn’t be | “Mustn’t” is for rules, not for guesses like this.`, `can’t have | The verb “be” is missing.`],
think: `The evidence says that “far away” is almost impossible. For something you are sure is not true, use can’t + base verb.`},
practice: [
{text: `**A photo from 1950**

Look at this old photo of our street. Everyone is wearing a thick coat, so it (1) ____ winter. The man on the left looks like my father, but it (2) ____ him, because he was born in 1962. It (3) ____ my grandfather. I’m not sure; I’ll ask my aunt.`, qs: [
[`Which words fit gap 1?`, `must have been | The coats are strong evidence about the past.`, `must be | The photo shows the past.`, `can’t have been | The coats suggest the opposite.`, `must been | “Have” is missing.`],
[`Which words fit gap 2?`, `can’t be | It is impossible, because he was born later.`, `must be | His year of birth makes it impossible.`, `mustn’t be | Use “can’t” for an impossible guess.`, `might be | It is impossible, not uncertain.`],
[`Which words fit gap 3?`, `might be | “I’m not sure” shows that it is only possible.`, `must be | The writer is not that sure.`, `can’t be | The writer thinks that it is possible.`, `might to be | “Might” is not followed by “to”.`]]},
{text: `**Who ate the cake?**

**Mai:** The cake is gone! Someone (4) ____ it while we were out.

**Khanh:** It can’t have been Nam. He’s at work.

**Mai:** What about the dog? He (5) ____ the plate. It’s on a very high shelf.

**Khanh:** Listen! There’s music upstairs. Your sister (6) ____ her friends about our cake right now.`, qs: [
[`Which words fit gap 4?`, `must have eaten | The empty plate is clear evidence.`, `must eat | This is about now or a rule, not the past.`, `must have ate | The past participle of “eat” is “eaten”.`, `can’t have eaten | The cake is gone, so somebody did.`],
[`Which words fit gap 5?`, `can’t have reached | The high shelf makes it almost impossible.`, `must have reached | The shelf is too high for a dog.`, `can’t reached | “Have” is missing.`, `mustn’t have reached | Use “can’t have” for an impossible guess about the past.`],
[`Which words fit gap 6?`, `could be telling | It is a possible action in progress now.`, `could have told | “Right now” is not in the past.`, `could telling | “Be” is missing.`, `can’t be telling | Khanh thinks that she is, as the music suggests.`]]}]},

{id: 'g-extra', band: 'B2', title: `Extra information with which and who`,
seen: `Common in Reading passages, and a safe way to write longer sentences in an essay.`,
learn: `Some clauses tell us **which one**: “The woman **who lives next door** is a nurse.” No commas. Others only **add** something: “Mrs Ha, **who lives next door**, is a nurse.” Put commas on both sides.

In an extra clause you **cannot use “that”**, and you **cannot leave out** the relative word.

**, which** can also comment on the **whole sentence**: “He passed, **which surprised everyone**.” For part of a group, use **some of whom, most of which**: “I have two brothers, **both of whom** live abroad.”`,
steps: [`Take the clause out. Do we still know who or what it is?`, `Yes: use commas with who, which, whose or where.`, `No: no commas, and “that” is possible.`, `After a preposition or “some of”, use whom for people and which for things.`],
traps: [`“Hanoi, that is the capital, …”: use “which”.`, `One comma only: “My father, who is 60 still works.”`, `“…, most of them are students” after a comma joins two sentences wrongly.`],
example: {text: `**From a travel article**

The old post office, ____ was built in 1891, still sells stamps.`,
q: [`Which word is right?`, `which | It adds a detail about a thing, between commas.`, `that | “That” is not used after a comma here.`, `it | Two sentences would be joined with only commas.`, `who | The post office is not a person.`],
think: `We already know which building it is. The date is extra, so there are two commas and the word is “which”.`},
practice: [
{text: `**A local hero**

Dr Minh, (1) ____ parents were farmers, was the first person in his village to study medicine. He now runs a free clinic, (2) ____ has made him famous in the region. He has trained twelve young doctors, (3) ____ have stayed to work in the countryside.`, qs: [
[`Which word fits gap 1?`, `whose | The parents belong to Dr Minh.`, `who | “Who parents” does not show possession.`, `his | This would join two sentences with a comma.`, `which | It cannot show that the parents are his.`],
[`Which word fits gap 2?`, `which | It comments on the clinic, after a comma.`, `that | “That” does not follow a comma here.`, `what | “What” means “the thing that” and cannot point back.`, `it | Two sentences would be joined by a comma.`],
[`Which words fit gap 3?`, `most of whom | It means most of the doctors, and it joins the clauses.`, `most of them | It cannot join the clauses after a comma.`, `most of which | “Which” is for things.`, `most of who | After “of”, use “whom”.`]]},
{text: `**Two sentences about brothers**

**A:** My brother who lives in Hue is a chef.

**B:** My brother, who lives in Hue, is a chef.

**From a learner’s essay**

“Many students work at night, (5) ____ makes them tired. The jobs (6) ____ they do are often badly paid.”`, qs: [
[`What does sentence A suggest?`, `The writer has more than one brother | The clause tells us which one.`, `The writer has only one brother | Sentence B suggests this.`, `The brother used to live in Hue | “Lives” is present.`, `Every chef lives in Hue | The sentence is about one person.`],
[`Which word fits gap 5?`, `which | It comments on the whole idea before the comma.`, `this | It would join two sentences with a comma.`, `who | The clause is about the situation, not the students.`, `that | “That” is not used after a comma here.`],
[`Which word fits gap 6?`, `that | The clause tells us which jobs, with no comma.`, `who | Jobs are not people.`, `where | “Do” needs an object, and “where” cannot be one.`, `whose | Nothing belongs to the jobs here.`]]}]},

{id: 'g-passive2', band: 'B2', title: `The passive in every tense, and “it is believed that”`,
seen: `Reading passages on science and history use these forms often. In an essay they help you report what people think.`,
learn: `The passive is always **be + past participle**; only “be” changes. In progress: “The road **is being repaired**.” Perfect: “Two schools **have been built**.” Past perfect: “The letter **had been opened**.”

To report an opinion without saying whose it is: “**It is believed that** the temple is 900 years old”, or “The temple **is believed to be** 900 years old”. For the past: “He **is said to have lived** here.”

**Have something done** means that someone else does it for you: “I **had my hair cut**.”`,
steps: [`Decide the time and whether the action is in progress or finished.`, `Put “be” in that form: is being, has been, had been.`, `Add the past participle.`, `For a general opinion, use “It is … that” or “… is … to”.`],
traps: [`“The road is repairing”: a road cannot repair anything.`, `“It is believed the temple to be old”: mixing the two patterns.`, `“I cut my hair” when the hairdresser did it.`],
example: {text: `**Sign at a hotel**

Please use the stairs. The lift ____ at the moment.`,
q: [`Which words are right?`, `is being repaired | Someone is repairing it now.`, `is repairing | The lift cannot repair anything.`, `is been repaired | “Been” follows “has” or “had”, not “is”.`, `has repaired | This is active and finished.`],
think: `“At the moment” shows an action in progress, and the lift receives it: is + being + repaired.`},
practice: [
{text: `**An old city under the sea**

Since 2015, more than three hundred objects (1) ____ from the sea near the island. It (2) ____ that a storm destroyed the city in the eighth century. The people are thought (3) ____ silk with merchants from distant countries.`, qs: [
[`Which words fit gap 1?`, `have been taken | “Since 2015” needs the perfect, and the objects receive the action.`, `have taken | The objects did not take anything.`, `were taken | “Since 2015” connects to now.`, `are being taken | “Since 2015” and a total number need the perfect.`],
[`Which words fit gap 2?`, `is believed | “It is believed that” reports a general opinion.`, `believes | “It” cannot believe anything.`, `is believing | This is active, and “believe” is a state verb.`, `has believed | This is active.`],
[`Which words fit gap 3?`, `to have traded | The trade was long ago, so use “to have” + past participle.`, `to trade | This means that they trade now.`, `that they traded | “That” goes with “It is thought”, not with “The people are thought”.`, `having traded | “Are thought” is followed by “to”.`]]},
{text: `**An email to a neighbour**

Sorry about the noise. We (4) ____ our roof repaired this week. The work should (5) ____ last month, but it rained every day. When we came home yesterday, half of the old tiles (6) ____ already.`, qs: [
[`Which words fit gap 4?`, `are having | Workers do it for us: have + object + past participle.`, `are | “We are our roof” has no meaning.`, `have been | The pattern needs “have our roof repaired”.`, `are being | We do not receive the repair; the roof does.`],
[`Which words fit gap 5?`, `have been done | After “should”, for the past: have been + past participle.`, `be done | “Last month” is in the past.`, `have done | The work does not do anything.`, `been done | “Have” is missing.`],
[`Which words fit gap 6?`, `had been removed | It happened before we came home.`, `had removed | The tiles did not remove anything.`, `have been removed | “Came … yesterday” is past, so go one step back.`, `were removing | This is active.`]]}]},

{id: 'g-reported', band: 'B2', title: `Reporting what people say`,
seen: `You need this in letters, when you tell someone’s news, and in Reading, to see who said what.`,
learn: `When the reporting verb is past, move the tense **one step back**: “I **am** tired” becomes “She said she **was** tired”. “I **will** call” becomes “He said he **would** call”. Change I, here and tomorrow too.

Reported questions use **normal word order**, with no “do”: “Where **do you live**?” becomes “She asked where I **lived**”. For yes/no questions, use **if** or **whether**.

One exact verb says more than “said”. **Verb + to do:** offer, refuse, promise. **Verb + person + to do:** warn, remind, encourage. **Verb + -ing:** suggest, admit, deny. **Preposition:** apologise **for**, insist **on**, accuse someone **of**.`,
steps: [`Choose the reporting verb that fits the speaker’s purpose.`, `Check what follows it: to do, doing, or a person first.`, `Move the tense back after a past verb.`, `Change the person, place and time words.`],
traps: [`“She asked me where did I live.”`, `“He said me that …”: say “told me” or “said that”.`, `“She suggested me to go”: say “suggested going” or “suggested that I go”.`],
example: {text: `**What was said:** “Did you lock the door?” my mother asked me.

**In a letter:** My mother asked me ____ the door.`,
q: [`Which words are right?`, `if I had locked | A yes/no question takes “if”, and “did lock” moves back to “had locked”.`, `did I lock | A reported question has normal word order and no “did”.`, `if had I locked | The subject comes before the verb.`, `that I had locked | “Asked” with a yes/no question needs “if”.`],
think: `It is a yes/no question, so start with “if”. Put the subject first and move the past one step back.`},
practice: [
{text: `**From a letter to a friend**

I met Khoa yesterday. He (1) ____ me that he was moving to Singapore. I asked him when (2) ____, and he said next month. He promised (3) ____ us before then.`, qs: [
[`Which word fits gap 1?`, `told | “Tell” is followed by the person.`, `said | “Say” needs “to” before a person.`, `explained | “Explain” also needs “to me”.`, `suggested | “Suggest” does not take a person as its object.`],
[`Which words fit gap 2?`, `he was leaving | Normal word order, one step back.`, `was he leaving | This is the order of a direct question.`, `did he leave | A reported question has no “did”.`, `is he leaving | The order and the tense are wrong.`],
[`Which words fit gap 3?`, `to visit | “Promise” is followed by “to do”.`, `visiting | “Promise” does not take -ing.`, `us to visit | The one who promises makes the visit, so no person is needed.`, `for visiting | “Promise” is not followed by “for”.`]]},
{text: `**News report**

The manager (4) ____ breaking any rules. “We followed the law,” she said. However, a former worker accused the company (5) ____ dirty water into the river. The mayor has (6) ____ residents not to swim there.`, qs: [
[`Which word fits gap 4?`, `denied | She says that she did not do it, and -ing follows.`, `admitted | Her words say the opposite.`, `refused | “Refuse” is followed by “to do”.`, `told | “Tell” needs a person.`],
[`Which words fit gap 5?`, `of pumping | The pattern is “accuse someone of doing”.`, `to pump | “Accuse” does not take “to do”.`, `for pumping | “Blame” takes “for”; “accuse” takes “of”.`, `that it pumped | “Accuse” is not followed by “that”.`],
[`Which word fits gap 6?`, `warned | “Warn someone not to do” gives a danger.`, `suggested | “Suggest” cannot be followed by a person and “to”.`, `said | “Said” cannot take a person directly.`, `insisted | The pattern is “insist on” or “insist that”.`]]}]},

{id: 'g-conditionals2', band: 'B2', title: `If I had known: imagining a different past`,
seen: `Useful for regrets in a letter, and for imagined situations in Speaking.`,
learn: `**Third conditional:** the past did not happen like this. **If + had done, would have done.** “If I **had left** earlier, I **would have caught** the bus.” (I left late and missed it.)

**Mixed conditional:** a past cause with a **result now**. “If I **had studied** medicine, I **would be** a doctor today.”

**Wish** and **if only** also step back. About now: “I wish I **had** more time.” About the past: “I wish I **had listened**.” To complain about another person’s habit: “I wish he **would stop** shouting.”`,
steps: [`Say what really happened.`, `Is the cause in the past? Use “if + had done”.`, `Is the result in the past or now? Use “would have done” or “would do”.`],
traps: [`“If I would have known”: no “would” in the if-part here.`, `“I wish I know”: step back to “knew”.`, `Using the second conditional for a finished event.`],
example: {text: `**What happened:** We didn’t book a table, so we waited for an hour.

**In an email:** If we ____ a table, we wouldn’t have waited for an hour.`,
q: [`Which words are right?`, `had booked | The cause is in the past and did not happen.`, `booked | This form is about now or the future.`, `would have booked | “Would” does not go in the if-part.`, `have booked | An unreal past needs “had”.`],
think: `Both the cause and the result are finished. So: if + had booked, wouldn’t have waited.`},
practice: [
{text: `**From a diary**

I forgot to charge my phone, so nobody could reach me. If it (1) ____ charged, my sister (2) ____ me about the change of time. I missed the whole wedding. I wish I (3) ____ the time again that morning.`, qs: [
[`Which words fit gap 1?`, `had been | The phone was not charged in the past.`, `was | This is not far enough back for an unreal past.`, `would have been | “Would” does not go in the if-part.`, `has been | An unreal past needs “had”.`],
[`Which words fit gap 2?`, `could have told | The result is also in the past.`, `could tell | This would be about now.`, `had told | The result part needs “would”, “could” or “might”.`, `can have told | An imagined past needs “could have”.`],
[`Which words fit gap 3?`, `had checked | It is a regret about the past.`, `checked | After “wish”, this is about now.`, `would check | You cannot use “I wish I would”.`, `have checked | A regret about the past needs “had”.`]]},
{text: `**An interview with a singer**

“My teacher heard me sing at a school party. If she (4) ____ that night, I (5) ____ in a bank today! I love my job, but the photographers are difficult. I wish they (6) ____ outside my house all the time.”`, qs: [
[`Which words fit gap 4?`, `hadn’t come | She did come, so this imagines a different past.`, `didn’t come | The party is finished, so step back to “hadn’t”.`, `wouldn’t have come | “Would” does not go in the if-part.`, `had come | She really came, so there is nothing to imagine.`],
[`Which words fit gap 5?`, `would be working | “Today” shows a result now.`, `would have worked | “Today” is not in the past here.`, `will be working | The situation is imagined, so use “would”.`, `had been working | The result part needs “would”.`],
[`Which words fit gap 6?`, `wouldn’t wait | It complains about other people’s habit.`, `don’t wait | “Wish” needs a step back.`, `won’t wait | After “wish”, use “would”, not “will”.`, `hadn’t waited | The habit continues now.`]]}]},

{id: 'g-contrast', band: 'B2', title: `Although, despite, whereas`,
seen: `Essays about two views need clear contrast, and so does comparing options in Speaking Part 2.`,
learn: `**Although, even though** + subject + verb: “Although it **was raining**, we went out.” **Despite, in spite of** + noun or -ing: “Despite **the rain**, we went out.”

**Whereas** and **while** put two different facts side by side, with no surprise: “Lan likes tea, **whereas** her brother drinks coffee.”

**However** and **nevertheless** start a new sentence: “It was raining. **However,** we went out.” A comma before “however” cannot join two sentences.

In Vietnamese we say “tuy … nhưng …”. In English, one word is enough: **although** or **but**, never both.`,
steps: [`Look at what follows the gap: a full clause, a noun, or a new sentence.`, `Clause: although or whereas. Noun or -ing: despite. New sentence: however.`, `Ask whether the second fact is a surprise. If not, whereas is better.`],
traps: [`“Despite of the rain.”`, `“Although he was ill, but he worked.”`, `“Despite he was ill”: add “the fact that”, or write “despite being ill”.`],
example: {text: `**From an essay**

____ having little money, many students travel every summer.`,
q: [`Which word is right?`, `Despite | It is followed by the -ing form “having”.`, `Although | It needs a subject and a full verb: “Although they have”.`, `However | It needs a full sentence and a comma.`, `Whereas | It needs a subject and a full verb.`],
think: `After the gap there is no subject, only “having”. Only “despite” can stand before -ing here.`},
practice: [
{text: `**Two cities**

Da Lat is cool all year, (1) ____ Phan Thiet is hot and dry. (2) ____ its cold nights, Da Lat attracts more campers. The roads to the town are narrow. (3) ____, buses arrive there every hour.`, qs: [
[`Which word fits gap 1?`, `whereas | It puts two different facts side by side.`, `despite | It cannot be followed by a full clause.`, `however | It cannot join two clauses after a comma.`, `because | The heat there is not a reason for the cool weather here.`],
[`Which words fit gap 2?`, `In spite of | It is followed by the noun phrase “its cold nights”.`, `Even though | It needs a subject and a verb.`, `Despite of | “Despite” takes no “of”.`, `Because of | Cold nights are not a reason to camp there.`],
[`Which word fits gap 3?`, `Nevertheless | It starts a new sentence with a surprise.`, `Although | It cannot stand alone before a comma.`, `Despite | It needs a noun after it.`, `Therefore | Narrow roads are not a reason for more buses.`]]},
{text: `**From learners’ essays**

(4) Although the exam was hard, ____ everyone passed.

(5) Despite ____ tired, she finished the race.

(6) The school is small. ____ fact that it has no garden, children love it.`, qs: [
[`What goes in gap 4?`, `nothing | “Although” already shows the contrast.`, `but | “Although” and “but” do the same job.`, `however | “Although” already shows the contrast.`, `so | Passing is a surprise here, not a result.`],
[`Which word fits gap 5?`, `being | After “despite”, use -ing.`, `she was | “Despite” cannot take a full clause.`, `be | After “despite”, the verb needs -ing.`, `of being | “Despite” takes no “of”.`],
[`Which words fit gap 6?`, `Despite the | “Despite the fact that” can be followed by a clause.`, `Although the | “Although” is followed straight away by the clause.`, `Whereas the | “Whereas the fact that” is not used like this.`, `Because of the | No garden is not a reason to love the school.`]]}]},

{id: 'g-cause', band: 'B2', title: `Cause, result and purpose`,
seen: `Essays on causes, effects and solutions depend on these links.`,
learn: `**Cause:** because, since, as + clause; **because of, due to, owing to** + noun. “The match was cancelled **due to** heavy rain.”

**Result:** **so** joins two clauses; **therefore, as a result, consequently** start a new sentence. Verbs: A **leads to / results in** B, but B **results from** A. Also: “**so** hot **that** we stopped”, “**such** a hot day **that** we stopped”.

**Purpose:** **to, in order to, so as not to** + verb; **so that** + subject + can, could, will or would. “Speak slowly **so that** everyone **can** follow.”`,
steps: [`Name the relation: cause, result or purpose.`, `Check what follows: a clause, a noun or a verb.`, `With a verb such as “lead to”, check which side is the cause.`],
traps: [`“Due to it rained”: use “because it rained”.`, `“Pollution results from illness”: cause and result are the wrong way round.`, `“For to learn” or “for learn” to show purpose: use “to learn”.`],
example: {text: `**Airport notice**

Flight 27 is delayed ____ thick fog.`,
q: [`Which words are right?`, `owing to | It is followed by a noun and gives the cause.`, `because | It needs a clause: “because there is thick fog”.`, `as a result | It introduces a result, not a cause.`, `so that | It shows a purpose and needs a clause.`],
think: `The fog is the cause, and “thick fog” is only a noun phrase. So: owing to, due to or because of.`},
practice: [
{text: `**Why the river changed**

Ten years ago, factories used the river as a drain. This (1) ____ the death of thousands of fish. The water had (2) ____ a bad smell that families moved away. In 2019 the city built a cleaning station. (3) ____, the fish are slowly coming back.`, qs: [
[`Which words fit gap 1?`, `resulted in | The cause comes first and the result after.`, `resulted from | This would make the dead fish the cause.`, `was due to | This also turns the relation round.`, `resulted | “Result” needs “in” before its object.`],
[`Which word fits gap 2?`, `such | It goes before “a” + adjective + noun.`, `so | It goes before an adjective alone.`, `too | It does not go with “that”.`, `very | It does not introduce a result.`],
[`Which words fit gap 3?`, `As a result | It starts a new sentence with a result.`, `In order to | It is followed by a verb and shows purpose.`, `Because | It cannot stand alone before a comma.`, `Due to | It needs a noun after it.`]]},
{text: `**Advice for new students**

Arrive early (4) ____ you can choose a good seat. Write your notes by hand, (5) ____ this helps you to remember. Turn off your phone (6) ____ disturb other people.`, qs: [
[`Which words fit gap 4?`, `so that | It gives a purpose and is followed by “you can”.`, `in order to | It is followed by a verb, not by “you can”.`, `due to | It needs a noun.`, `therefore | It does not join two clauses.`],
[`Which word fits gap 5?`, `as | Here it means “because” and takes a clause.`, `because of | It needs a noun, but “this helps” is a clause.`, `so that | Helping is a reason here, not a purpose with “can”.`, `consequently | It cannot join the clauses with a comma.`],
[`Which words fit gap 6?`, `so as not to | It shows a negative purpose.`, `to not that | This word order does not exist.`, `so that not | After “so that” you need a subject and a verb.`, `for not | “For not” cannot be followed by the base verb “disturb”.`]]}]},

{id: 'g-degrees', band: 'B2', title: `Far more, slightly less: comparing with detail`,
seen: `In Speaking Part 2 you compare three options. Exact comparisons also make an essay stronger.`,
learn: `Say **how big** the difference is. Big: **much, far, a lot, considerably** + comparative. Small: **a bit, a little, slightly** + comparative. “The train is **far cheaper** but **slightly slower**.” Never “very cheaper”.

With **as … as**: **just as** good as (the same), **almost as** good as, **not nearly as** good as (a big difference), **twice as** expensive as.

With the top of a group: **by far** the best, **one of the** best ideas (plural noun), the **second** largest city.

Count or not? “**Many more** cars”, “**much more** traffic”, “**fewer** cars”, “**less** traffic”.`,
steps: [`Decide the size of the difference: none, small or big.`, `Choose the word that shows it.`, `Check the form: comparative, as … as, or the + superlative.`, `For nouns, ask whether you can count them.`],
traps: [`“Very better”, “more cheaper”.`, `“One of the best idea”: the noun must be plural.`, `“Twice more expensive than”: the usual form is “twice as expensive as”.`],
example: {text: `**Two phones**

Phone A costs 5 million dong. Phone B costs 4.9 million dong. Phone B is ____ cheaper.`,
q: [`Which word is right?`, `slightly | The difference is small.`, `far | This is for a big difference.`, `very | “Very” does not go with a comparative.`, `more | “Cheaper” is already a comparative.`],
think: `The prices are almost the same, and “cheaper” is a comparative. “Slightly” fits both the meaning and the grammar.`},
practice: [
{text: `**How should the class travel?**

The bus costs 50,000 dong each, and the plane costs 1,000,000, so the bus is (1) ____ cheaper. The train costs 100,000: it is (2) ____ expensive as the bus, but students can sleep on it. For a tired class, the train is (3) ____ the best choice; nothing else comes close.`, qs: [
[`Which word fits gap 1?`, `considerably | The difference is very big.`, `slightly | This is for a small difference.`, `very | “Very” does not go with “cheaper”.`, `as | “As” does not go with a comparative.`],
[`Which words fit gap 2?`, `twice as | 100,000 is two times 50,000.`, `two times more | This needs “than”, but the text has “as”.`, `just as | The prices are not the same.`, `twice more | This does not go with “as the bus”.`],
[`Which words fit gap 3?`, `by far | It makes “the best” stronger.`, `much more | “The best” is already the top form.`, `one of | The noun would have to be plural: “choices”.`, `slightly | It goes with a comparative, and nothing else comes close.`]]},
{text: `**From a survey of 1,000 people**

In 2010, 700 people read a newspaper every day. Today, only 90 do. Newspapers are (4) ____ popular as they were. People now spend (5) ____ time on short videos. It is one of the biggest (6) ____ in daily life in our time.`, qs: [
[`Which words fit gap 4?`, `not nearly as | 90 is very far from 700.`, `just as | The numbers are very different.`, `almost as | The difference is big.`, `not much less | This needs “than”, and the meaning is wrong.`],
[`Which words fit gap 5?`, `much more | “Time” is uncountable here.`, `many more | This goes with plural nouns.`, `very more | “Very” does not go with “more”.`, `far fewer | It goes with plural nouns, and the meaning is the opposite.`],
[`Which word fits gap 6?`, `changes | “One of the” needs a plural noun.`, `change | The noun must be plural.`, `changing | A noun is needed here.`, `changed | This is a verb form, not a noun.`]]}]},

{id: 'g-reference', band: 'B2', title: `This trend, such habits, the former`,
seen: `Reference questions appear in Reading, and these words help you avoid repeating yourself in an essay.`,
learn: `**This / these + noun** names the idea you have just given: “Prices rose by 20%. **This increase** hurt poor families.” The noun makes it clear what “this” means.

**Such** means “of this kind”: **such a** decision, **such** habits, **such** behaviour.

**One / ones** replace a countable noun: “a red pen and two blue **ones**”. **That of / those of** replace a noun in a comparison: “Our climate is hotter than **that of** France.”

With two things: **the former** is the first and **the latter** is the second.`,
steps: [`Ask what the word points back to.`, `If “this” could mean two things, add a noun.`, `Check singular or plural: this, these; that of, those of.`, `Read the sentence with the full noun to check.`],
traps: [`“Our roads are wider than Hanoi”: compare roads with roads, “than those of Hanoi”.`, `“Such problem”: say “such a problem” or “such problems”.`, `“The latter” with three things.`],
example: {text: `**From an essay**

More and more families have only one child. ____ has changed the way parents think about school.`,
q: [`Which words are right?`, `This trend | It names the whole idea of the first sentence.`, `These trend | “Trend” is singular.`, `The latter | There are no two things to choose from.`, `Such trend | A singular countable noun needs “such a”.`],
think: `“More and more” describes a change over time, so the best name for it is “trend”. One trend: this.`},
practice: [
{text: `**City and country**

The air in a village is usually cleaner than (1) ____ a city. However, village hospitals are often smaller than (2) ____ big towns. People have to choose between clean air and good doctors, and for older people, (3) ____ may matter more, because they need treatment often.`, qs: [
[`Which words fit gap 1?`, `that of | It replaces “the air of”.`, `those of | “Air” is not plural.`, `it of | “It” cannot be followed by “of” here.`, `the one of | “Air” is uncountable, so “one” cannot replace it.`],
[`Which words fit gap 2?`, `those of | It replaces “the hospitals of”.`, `that of | “Hospitals” is plural.`, `them of | “Them” cannot be followed by “of” here.`, `these | “Of” is missing, and “these” does not fit a comparison.`],
[`Which words fit gap 3?`, `the latter | The second thing is “good doctors”.`, `the former | The first thing is clean air, but the reason is about treatment.`, `the last | For two things, use “the latter”.`, `such | It needs a noun after it here.`]]},
{text: `**From learners’ essays**

(4) “Some drivers use their phones at the wheel. ____ behaviour costs lives.”

(5) “I lost my old umbrella, so I need a new ____.”

(6) “The company cut wages and closed the canteen. ____ made workers angry.”`, qs: [
[`Which word fits gap 4?`, `Such | “Behaviour” is uncountable, so there is no “a”.`, `Such a | “Behaviour” cannot take “a” here.`, `These | “Behaviour” is not plural.`, `So | “So” goes before an adjective.`],
[`Which word fits gap 5?`, `one | It replaces “umbrella”.`, `it | “A new it” is not possible.`, `ones | Only one umbrella is needed.`, `that | It cannot follow “a new”.`],
[`Which words are clearest in gap 6?`, `These decisions | They name both actions.`, `It | The reader cannot tell which action is meant.`, `This canteen | The closing made them angry, not the canteen.`, `The latter company | There is only one company.`]]}]},

{id: 'g-phrasal', band: 'B2', title: `Phrasal verbs, and remember doing or to do`,
seen: `Phrasal verbs are common in Listening conversations and in letters to friends.`,
learn: `A phrasal verb is a verb + a small word with a **new meaning**: **put off** (delay), **turn down** (refuse), **carry on** (continue), **run out of** (have no more), **look into** (examine). Learn each one in a sentence.

Some can be separated: “turn down the offer” or “turn the offer down”. A **pronoun must go in the middle**: “turn **it** down”, never “turn down it”. Others stay together: “look **after them**”.

Some verbs change meaning. **Remember / forget to do:** a duty. **Remember / forget doing:** a memory. **Stop to do:** in order to do. **Stop doing:** end it. **Try to do:** make an effort. **Try doing:** test it.`,
steps: [`Guess the phrasal verb from the whole sentence, not from the small word.`, `With “it” or “them”, check where the pronoun goes.`, `With remember, forget, stop or try, ask which action comes first.`],
traps: [`“I turned down it.”`, `“I stopped to smoke” when you mean that you no longer smoke.`, `Very informal phrasal verbs in an essay: “examine” may fit better than “look into”.`],
example: {text: `**On the phone**

I don’t remember ____ this form, but that is my signature, so I suppose I did.`,
q: [`Which word or words are right?`, `signing | It is a memory of a past action.`, `to sign | This would be a duty to do, not a memory.`, `sign | “Remember” is followed by -ing or “to”.`, `signed | “Remember” is not followed by a past form.`],
think: `The signature is already there, so the action came first and the memory second: remember + -ing.`},
practice: [
{text: `**A message to a friend**

Good news! The company offered me a job in Hanoi, but I (1) ____ because the pay was low. They called again today with a better offer, so I’m starting in June. I have to (2) ____ our trip until July, I’m afraid. Please remember (3) ____ the hotel tomorrow to change the dates.`, qs: [
[`Which words fit gap 1?`, `turned it down | The pronoun goes in the middle.`, `turned down it | A pronoun cannot go after “down”.`, `turned it off | “Turn off” is for a machine or a light.`, `turned it up | “Turn up” makes sound louder.`],
[`Which words fit gap 2?`, `put off | It means delay to a later time.`, `put on | This is for clothes.`, `put up with | It means accept something unpleasant.`, `put out | This is for a fire.`],
[`Which words fit gap 3?`, `to call | It is a duty for tomorrow.`, `calling | This would be a memory of a past call.`, `call | “To” is missing.`, `have called | “To” is missing, and the action is in the future.`]]},
{text: `**In the car**

**A:** We’ve (4) ____ petrol! The car won’t move.

**B:** I told you that we should have stopped (5) ____ some at the last town.

**A:** Let’s (6) ____ walking. There’s a village over there.

**B:** Good idea. I was afraid you would want to wait here all night.`, qs: [
[`Which words fit gap 4?`, `run out of | It means that there is no more.`, `run into | It means meet by chance or hit.`, `run away from | It means escape.`, `run over | It means hit with a car.`],
[`Which words fit gap 5?`, `to buy | They needed to stop in order to buy it.`, `buying | This means that they should end an activity.`, `buy | “To” is missing.`, `for buy | Purpose takes “to”, not “for”.`],
[`Which word fits gap 6?`, `try | “Try walking” means do it and see whether it helps.`, `remember | They have not walked yet, so it is not a memory.`, `stop | They want to begin, not to end.`, `avoid | B agrees with the idea of leaving the car.`]]}]},

{id: 'g-tensechoice', band: 'C1', title: `The same event, a different tense`,
seen: `At this level both forms may be correct, but they say different things. Close reading depends on seeing the difference.`,
learn: `A tense shows time, but also how the speaker **sees** the event. “I **lived** in Hue for ten years” is over. “I **have lived** in Hue for ten years” is still true.

The **continuous** can make something temporary or show annoyance: “He **is being** difficult” (today), “He **is** difficult” (always), “She **is always losing** her keys” (it annoys me).

The **past** can create distance, not time: “I **was wondering** if you could help” is softer than “I wonder”. Also “It’s time we **left**” means now.

The future seen from the past: “She **was going to** call, but she forgot.” “Nobody knew that he **would become** famous.”`,
steps: [`Ask whether the situation is over, still true or temporary.`, `Ask why the writer did not use the simpler tense.`, `Look for feeling: politeness, annoyance or distance.`, `Keep one main tense in a paragraph, and change it only for a reason.`],
traps: [`Reading “It’s time we left” as a past event.`, `Changing tense in an essay with no reason.`, `“I am thinking that you are right” for an opinion: say “I think”.`],
example: {text: `**Two colleagues**

“Mark is usually so helpful. I don’t know why he ____ so rude this morning.”`,
q: [`Which words are right?`, `is being | It is behaviour for a short time, not his character.`, `is | This describes his character, but he is usually helpful.`, `has | “Has so rude” is not possible.`, `be | The sentence needs a verb form with a time.`],
think: `“Usually so helpful” tells us that rudeness is not normal for him. The continuous shows something temporary.`},
practice: [
{text: `**Three pairs**

**1a** My uncle worked for the railway for thirty years. **1b** My uncle has worked for the railway for thirty years.

**2a** He always forgets my name. **2b** He’s always forgetting my name!

**3a** I want to ask you a favour. **3b** I was wanting to ask you a favour.`, qs: [
[`What do we learn from 1b but not from 1a?`, `The uncle still works there | The present perfect continues to now.`, `The uncle liked his work | Neither sentence says this.`, `The uncle is retired | 1a suggests this.`, `The uncle worked for thirty years | Both sentences say this.`],
[`What does 2b add to 2a?`, `The speaker is annoyed | “Always” with the continuous often complains.`, `It is happening for the first time | “Always” shows that it happens often.`, `The speaker is not sure of the facts | Nothing shows doubt.`, `It happened in the past only | The form is present.`],
[`Why might someone choose 3b?`, `To sound less direct | The past creates polite distance.`, `To say that the favour is no longer needed | The speaker still wants it.`, `To say when the idea began | The time is not the point here.`, `To give an order | It is softer than an order.`]]},
{text: `**From a life story**

In 1987 she took a job in a small laboratory. She (4) ____ there for only a few months, but one result changed her plans. Nobody imagined that this quiet young woman (5) ____ a national prize twenty years later. Today she is eighty, and her students say that it’s time someone (6) ____ a book about her.`, qs: [
[`Which words fit gap 4?`, `was going to stay | It was the plan at that time, and the plan changed.`, `has stayed | The story is finished and in the past.`, `will stay | The future is seen from 1987, so use a past form.`, `is staying | The story is in the past.`],
[`Which words fit gap 5?`, `would win | This is the future seen from the past.`, `will win | “Imagined” is past, so “will” steps back.`, `has won | The prize came after the imagining.`, `had won | This would put the prize before that time.`],
[`Which word fits gap 6?`, `wrote | “It’s time” + past form means that it should happen now.`, `writes | After “it’s time someone”, use the past form.`, `will write | “Will” does not follow “it’s time”.`, `has written | Nobody has done it yet.`]]}]},

{id: 'g-nominal', band: 'C1', title: `Long noun phrases`,
seen: `The hardest Reading passages pack much of their information into noun phrases. Used with care, they also make essays concise.`,
learn: `Formal English often turns a verb or an adjective into a **noun**: “The city **expanded** quickly, and this …” becomes “The **rapid expansion** of the city …”. The adverb becomes an adjective.

To read a long phrase, find the **head noun** first, then see what comes before and after: “the gradual **decline** in the number of small farms”. What declined? The number.

Each noun has its own preposition: an increase **in**, the cause **of**, a solution **to**, an effect **on**, a demand **for**.

Do not overdo it. “People complained” is often better than “There was the making of complaints by people”.`,
steps: [`Find the verb or adjective that carries the idea.`, `Change it into a noun: decide, decision; able, ability.`, `Change the adverb into an adjective.`, `Add the right preposition, then finish with a strong verb.`],
traps: [`“The rapidly growth”: a noun takes an adjective.`, `Matching the verb to the nearest noun instead of the head noun.`, `Four nouns in a row: “city traffic noise reduction plan”.`],
example: {text: `**Simple version:** Scientists discovered the cave unexpectedly, and it attracted many visitors.

**Formal version:** ____ of the cave attracted many visitors.`,
q: [`Which words are right?`, `The unexpected discovery | The verb becomes a noun and the adverb an adjective.`, `The unexpectedly discovery | A noun needs the adjective “unexpected”.`, `The unexpected discover | “Discover” is a verb.`, `Unexpectedly discovered | There is no noun for the sentence to stand on.`],
think: `Discover becomes discovery, and unexpectedly becomes unexpected. “Of the cave” follows the noun.`},
practice: [
{text: `**From a report**

The steady (1) ____ in the number of night buses has changed the city. It has had a positive effect (2) ____ restaurants and theatres. The willingness of drivers to work late (3) ____ been essential to this success.`, qs: [
[`Which word fits gap 1?`, `growth | It is the noun from “grow”, after “steady”.`, `grow | This is a verb.`, `growingly | This is an adverb, and a noun is needed.`, `grown | This is a past participle.`],
[`Which word fits gap 2?`, `on | We say “an effect on something”.`, `to | “Effect” does not take “to”.`, `of | “The effect of” introduces the cause, but restaurants feel the effect.`, `for | “Effect” does not take “for” in this meaning.`],
[`Which word fits gap 3?`, `has | The head noun is “willingness”, which is singular.`, `have | “Drivers” is near the verb, but it is not the subject.`, `having | The sentence needs a full verb.`, `are | “Are been” is not possible.`]]},
{text: `**From a difficult passage**

“The widespread assumption among parents that early reading guarantees later success has little support in recent studies.”`, qs: [
[`What is the head noun of the subject?`, `assumption | Everything before “has” describes it.`, `parents | They are the people who hold the assumption.`, `reading | It is part of what parents assume.`, `success | It is part of what parents assume.`],
[`Which sentence has the same meaning?`, `Many parents assume that early reading leads to success, but studies hardly support this. | It unpacks the noun phrase correctly.`, `Studies show that early reading makes children successful, as many parents have always believed. | The studies give little support.`, `Few parents believe that early reading helps. | “Widespread” means that many believe it.`, `Parents who read to their children early give them little support later. | The words are mixed in a wrong order.`],
[`Which version is the best style for an essay?`, `The closure of the school angered residents. | It is short, with a strong verb.`, `The occurrence of the closure of the school caused the existence of anger. | There are too many empty nouns.`, `They closed the school and it was like, people were angry. | It is too informal.`, `The school closed angered residents. | The grammar is not complete.`]]}]},

{id: 'g-participle', band: 'C1', title: `Having considered both sides: participle clauses`,
seen: `Frequent in stories and formal texts in Reading. One or two in an essay add variety.`,
learn: `A participle clause replaces a full clause when **the subject is the same**. “Because she **felt** tired, she went home” becomes “**Feeling** tired, she went home”.

**-ing** is active: “**Walking** home, I met Tom.” **Past participle** is passive: “**Built** in 1900, the house is still strong.” **Having + past participle** shows that one action came first: “**Having finished** the report, he left.”

Negative: **not** comes first. “**Not knowing** the answer, I said nothing.”

At the end of a sentence, **-ing** can show a result: “The bridge fell, **leaving** the village without a road.”`,
steps: [`Check that both parts have the same subject.`, `Ask whether the subject does the action or receives it.`, `If one action is clearly earlier, use “having …”.`, `Read the main clause: its subject must be the person or thing you mean.`],
traps: [`“Walking home, the rain started”: the rain was not walking.`, `“Having finish”: use the past participle, “finished”.`, `Using this form in every sentence.`],
example: {text: `**From a story**

____ by the noise, the birds rose from the trees all at once.`,
q: [`Which word or words are right?`, `Frightened | The birds receive the action, so use the past participle.`, `Frightening | This would mean that the birds frighten something.`, `Having frightened | This is active.`, `They were frightened | Two sentences would be joined by a comma.`],
think: `The subject is “the birds”. Did they frighten or were they frightened? They were frightened, and “by the noise” confirms the passive.`},
practice: [
{text: `**An explorer’s last journey**

(1) ____ all his money on the boat, Hall could not pay a full crew. He sailed with only four men. (2) ____ how to read the local maps, they lost their way twice. In May a storm broke the mast, (3) ____ them to land on an unknown island.`, qs: [
[`Which words fit gap 1?`, `Having spent | The spending came first and explains the small crew.`, `Spent | This is passive, but Hall did the spending.`, `Having spend | The past participle is “spent”.`, `He had spent | Two sentences would be joined by a comma.`],
[`Which words fit gap 2?`, `Not knowing | “Not” goes before the -ing form.`, `Knowing not | The word order is wrong.`, `Not known | This is passive, but the men are the ones who do not know.`, `Don’t knowing | “Don’t” does not go with -ing.`],
[`Which word fits gap 3?`, `forcing | It shows the result of the broken mast.`, `forced | After the comma, this verb would need “and”.`, `to force | The storm had no purpose.`, `force | The sentence already has a main verb, “broke”.`]]},
{text: `**From learners’ essays**

(4) Having read the letter, ____.

(5) ____ from space, the city looks like a net of light.

(6) “While waiting for the bus, my phone rang.”`, qs: [
[`Which ending is right for sentence 4?`, `Anna began to cry | Anna is the one who read it.`, `tears came to Anna’s eyes | Tears did not read the letter.`, `it made Anna cry | “It” did not read the letter.`, `Anna’s eyes filled with tears | The subject is “eyes”, not Anna.`],
[`Which word fits sentence 5?`, `Seen | The city is seen, so the meaning is passive.`, `Seeing | The city does not see anything.`, `Having seen | This is active.`, `To see | Nothing here shows a purpose.`],
[`What is the best correction of sentence 6?`, `While I was waiting for the bus, my phone rang. | Now the person waiting is named.`, `Waiting for the bus, my phone rang. | The phone is still waiting.`, `While waited for the bus, my phone rang. | “While waited” is not possible.`, `My phone, waiting for the bus, rang. | This makes the mistake even clearer.`]]}]},

{id: 'g-hedging', band: 'C1', title: `Careful claims: tend to, arguably, may well`,
seen: `Attitude and “how sure is the writer?” questions in Reading turn on these words. Essays need them too.`,
learn: `Academic writers rarely say that something is always true. **Verbs:** tend to, appear to, seem to. **Adverbs:** arguably, presumably, largely. **Phrases:** in most cases, to some extent, there is some evidence that.

Modal verbs have fine shades. “It **may well** rain” means that it is quite likely. “You **might as well** go” means that there is no reason not to. “He **needn’t have** come” means that he came, but it was not necessary.

“She **should have** called” criticises. “That **would be** my brother” is a guess from habit or logic.

One careful word for each claim is enough.`,
steps: [`Find the word that limits the claim.`, `Ask: how many, how often, how sure?`, `In your own essay, match the strength to your evidence.`],
traps: [`“Arguably” does not mean that the idea is wrong. The writer leans towards it.`, `“He tends to be always late”: “tends to” and “always” pull against each other.`, `“Didn’t need to” and “needn’t have” are not the same.`],
example: {text: `**From a history book**

“The discovery of the canal is **arguably** the most important event in the town’s history.”`,
q: [`What does the writer mean?`, `There are good reasons to call it the most important | The writer supports the view but knows that others may not.`, `It is certainly the most important event, and nobody could ever disagree | “Arguably” leaves room for other views.`, `It is not really an important event | The writer thinks that it is.`, `People in the town had an argument about the canal | “Arguably” is not about a quarrel.`],
think: `“Arguably” means “you can argue that it is true”. It is weaker than “clearly” but stronger than “perhaps”.`},
practice: [
{text: `**From an article on sleep**

“People who sleep badly (1) ____ to eat more the next day. The reason is not fully understood, but tiredness (2) ____ well affect the part of the brain that controls hunger. Claims that one bad night ruins your health are, (3) ____, exaggerated.”`, qs: [
[`Which word fits gap 1?`, `tend | It means “often, but not always”.`, `must | “Must” is not followed by “to”.`, `may | “May” is not followed by “to”.`, `probably | This is an adverb, and a verb is needed.`],
[`Which word fits gap 2?`, `may | “May well” means that it is quite likely.`, `must | “Must well” is not used.`, `does | “Does well affect” does not show how likely it is.`, `need | “Need well” is not used.`],
[`Which words fit gap 3?`, `to a large extent | It limits the claim and stands between commas.`, `tend to | It needs a verb after it.`, `might | It cannot stand alone here.`, `there is evidence | It would break the sentence into two.`]]},
{text: `**Three short conversations**

(4) “You needn’t have brought food. There’s plenty here.”

(5) “The next bus is in an hour.” “Then we might as well walk.”

(6) “They should have told us that the road was closed.”`, qs: [
[`What happened in 4?`, `The guest brought food | It was done, but it was not necessary.`, `The guest brought no food | “Needn’t have” is about something that was done.`, `The guest was told to bring food | Nobody says this.`, `The guest ate too much | Nothing suggests this.`],
[`What does the second speaker in 5 mean?`, `There is no better choice than walking | Waiting brings nothing, so walking is fine.`, `Walking is the most exciting thing that they could possibly do | The phrase shows little enthusiasm.`, `They are not allowed to walk | “Might as well” is not about rules.`, `They walked yesterday too | The phrase is about what to do now.`],
[`What is the speaker doing in 6?`, `Criticising | It was right to tell us, but they did not.`, `Making a guess about the past | “They must have told” would be a guess.`, `Giving permission | The sentence is about a past failure.`, `Thanking | The information was never given.`]]}]},

{id: 'g-inversion', band: 'C1', title: `Not only does it … : inversion`,
seen: `You meet inversion in formal Reading passages. Once in an essay is enough to give weight to a point.`,
learn: `When a **negative or limiting** phrase starts the sentence, the order changes to that of a question: “**Never have I seen** such a crowd.” “**Not only does it** save time, **but it also** saves money.”

Common openers: **never, rarely, seldom, hardly … when, no sooner … than, only then, only when, under no circumstances, not until**.

With **only when** and **not until**, the change comes in the **main clause**: “Only when he **left** **did I understand**.”

Formal conditionals drop “if”: “**Had I known**, …” (If I had known), “**Were it** possible, …”, “**Should you** need help, …”.`,
steps: [`Check that the opener is negative or limiting.`, `Make a question: “does it save”, “have I seen”.`, `Put it after the opener, with no question mark.`, `With “only when” or “not until”, invert the second part.`],
traps: [`“Never I have seen”: the helping verb comes first.`, `“No sooner … when”: say “no sooner … than”, but “hardly … when”.`, `Using inversion in a friendly letter.`],
example: {text: `**From a speech**

Rarely ____ so much support from ordinary people.`,
q: [`Which words are right?`, `have we received | “Rarely” starts the sentence, so the helping verb comes first.`, `we have received | This is the normal order, without inversion.`, `received we | The past simple needs “did”: “did we receive”.`, `have received we | Only the helping verb moves before the subject.`],
think: `The normal sentence is “We have rarely received …”. Move “rarely” to the front, then change “we have” to “have we”.`},
practice: [
{text: `**From a magazine article**

Not only (1) ____ cheaper than a hotel, but it also lets guests meet local families. Only when I arrived (2) ____ how small the house was. No sooner had I put down my bag (3) ____ three children ran in to ask me questions.`, qs: [
[`Which words fit gap 1?`, `is a homestay | “Be” moves before the subject.`, `a homestay is | There is no inversion.`, `does a homestay be | “Be” does not take “does” here.`, `is it a homestay | There are two subjects.`],
[`Which words fit gap 2?`, `did I realise | The main clause has the inversion.`, `I realised | “Only when …” at the front needs inversion.`, `did I realised | After “did”, use the base verb.`, `realised I | The past simple needs “did”.`],
[`Which word fits gap 3?`, `than | “No sooner” goes with “than”.`, `when | This goes with “hardly”.`, `then | This means “after that” and does not join the parts.`, `as | “No sooner … as” is not used.`]]},
{text: `**Formal letters and notices**

(4) ____ any questions, please contact our office.

(5) ____ about the strike, we would have changed our flight.

(6) Under no circumstances ____ this door open.`, qs: [
[`Which words fit gap 4?`, `Should you have | This is a formal “If you have”.`, `You should have | This gives advice, not a condition.`, `Should have you | The subject comes straight after “should”.`, `If should you have | “If” disappears when the order changes.`],
[`Which words fit gap 5?`, `Had we known | It means “If we had known”.`, `Have we known | An unreal past needs “had”.`, `Had we knew | “Had” takes the past participle “known”.`, `If had we known | Do not use “if” with the changed order.`],
[`Which words fit gap 6?`, `should you leave | The phrase is negative, so the order changes.`, `you should leave | The helping verb must come first.`, `shouldn’t you leave | The phrase is already negative.`, `leave you | “Leave” needs a helping verb before the subject.`]]}]},

{id: 'g-emphasis', band: 'C1', title: `What matters most is … : adding focus`,
seen: `Speakers use these patterns to show their main point, so they also help you in Listening Part 3.`,
learn: `**What-clauses** keep the listener waiting for the key word: “I need time” becomes “**What I need is** time”.

**It is … that** picks out one part and often corrects someone: “**It was Lan that** found the key, not me.” “**It was not until** May **that** they paid.”

**Do, does, did** stress a fact in reply to a doubt: “I **did** lock the door!” **The reason (why) … is that …** and **All … is …** also add focus: “**All I want is** some sleep.”`,
steps: [`Choose the one word or phrase that matters most.`, `To build up to it: What … is + key idea.`, `To correct or contrast: It is + key idea + that.`, `In Listening, expect the main point after “is”.`],
traps: [`“What I need it is time”: no “it” is needed.`, `“The reason is because”: say “the reason is that”.`, `“It was in May when they paid”: use “that”.`],
example: {text: `**From a talk**

“People think that success comes from talent. In my experience, ____ makes the difference is patience.”`,
q: [`Which word is right?`, `what | It means “the thing that” and begins the clause.`, `that | “That” cannot mean “the thing that”.`, `it | The sentence would have two main verbs.`, `which | “Which” needs a noun before it.`],
think: `The speaker holds back the key word, “patience”, to the very end. “What makes the difference” is the subject of “is”.`},
practice: [
{text: `**From a radio interview**

**Host:** So you left the company because of the money?

**Guest:** Not at all. (1) ____ the travelling that I couldn’t stand. What I missed most (2) ____ dinner with my children. The reason I stayed so long is (3) ____ I was afraid of change.`, qs: [
[`Which words fit gap 1?`, `It was | “It was … that” corrects the host.`, `What was | The sentence would not be complete.`, `There was | “There was” does not pick out and correct one idea.`, `That was | The pattern needs “it”.`],
[`Which word fits gap 2?`, `was | “What I missed most” is the subject.`, `it was | “It” repeats the subject.`, `that was | “That” is not needed.`, `were | The idea is one thing, “dinner”.`],
[`Which word fits gap 3?`, `that | Formal English says “the reason is that”.`, `because of | It needs a noun, and “reason” already says “because”.`, `what | “What” would need to replace a thing here.`, `why | “Why” goes after “the reason”, not after “is” here.`]]},
{text: `**Which version fits?**

(4) A friend says: “You never check your work!” You do not agree.

(5) A teacher wants to stress the date: the school opened in 1975, not earlier.

(6) A speaker says: “All that this plan does is move the problem somewhere else.”`, qs: [
[`What is the strongest natural answer in 4?`, `I do check it! | “Do” stresses the fact against the friend’s words.`, `I am check it! | “Am” does not go with the base verb.`, `I check do it! | “Do” goes before the verb.`, `What I check is it! | It does not answer the criticism.`],
[`Which sentence fits 5?`, `It was not until 1975 that the school opened. | It puts the focus on the date.`, `It was not until 1975 when did the school open. | Use “that” and the normal order.`, `What the school opened was 1975. | A school does not open a year.`, `The school did open. | This stresses the opening, not the date.`],
[`What does the speaker in 6 think of the plan?`, `It does not solve anything | “All it does is” shows that the effect is small.`, `It does everything that is needed | “All” here means “the only thing”.`, `It should be used in more places | The speaker is not praising it.`, `It is too expensive | Cost is not mentioned.`]]}]},

{id: 'g-subjunctive', band: 'C1', title: `Recommend that he be: the subjunctive`,
seen: `A small point for formal letters and reports. You will mostly need to recognise it.`,
learn: `After verbs of **advice, demand and request** (recommend, suggest, insist, demand, request), formal English uses **that + subject + base verb**, for every person and time: “I recommend that she **see** a doctor.” “They insisted that he **be** present.”

The same form follows **it is essential / vital / important that**: “It is essential that every form **be signed**.” Negative: “that he **not be** told”.

**Should** is a common and safe choice in British English: “I recommend that she **should see** a doctor.”

**Were** is used for all persons in formal unreal situations: “If I **were** you”, “as if he **were** the owner”.`,
steps: [`Find a verb or adjective of advice, demand or importance + that.`, `Use the base verb with no -s and no past form.`, `For “be”, write “be”, not “is” or “was”.`, `If it feels strange, add “should”.`],
traps: [`“I recommend you to go”: say “recommend that you go”.`, `Using the base verb when “suggest” means “show”: “The results suggest that he **is** right.”`, `“Insist” for a fact keeps the normal tense: “He insists that he **saw** her.”`],
example: {text: `**From a formal letter**

We request that the meeting ____ until all members can attend.`,
q: [`Which words are right?`, `be postponed | After “request that”, use the base form “be”.`, `is postponed | A request takes “be”, not “is”, in formal English.`, `to be postponed | “That” is followed by a subject and a verb without “to”.`, `being postponed | The clause needs a full verb.`],
think: `“Request that” asks for an action. The meeting receives it, so the passive base form is “be postponed”.`},
practice: [
{text: `**From a safety report**

The committee recommends that each driver (1) ____ an eye test every two years. It is vital that tired drivers (2) ____ allowed on the road. The figures also suggest that most accidents (3) ____ before sunrise.`, qs: [
[`Which word fits gap 1?`, `have | Formal advice uses the base verb, even after “each driver”.`, `having | The clause needs a full verb.`, `to have | “That each driver” cannot be followed by “to”.`, `had | Formal advice does not use the past form.`],
[`Which words fit gap 2?`, `not be | The negative is “not” + base verb.`, `don’t be | “Don’t” is not used in this pattern.`, `be not to | The word order is wrong.`, `to not be | “That” is not followed by “to”.`],
[`Which word fits gap 3?`, `happen | Here “suggest” means “show”, so the normal present is used.`, `be happened | “Happen” has no passive.`, `to happen | “That most accidents” needs a full verb.`, `happens | “Accidents” is plural.`]]},
{text: `**Three sentences**

(4) The guard insisted that I ____ my bag, so I opened it.

(5) He spoke to us as if he ____ the king of the island.

(6) My doctor suggested that my father ____ less salt.`, qs: [
[`Which words fit gap 4?`, `open | He demanded an action: base verb.`, `to open | “That I” cannot be followed by “to”.`, `had opened | This would be a claim about a past fact.`, `opening | The clause needs a full verb.`],
[`Which word fits gap 5?`, `were | He is not the king, so the situation is unreal.`, `be | “As if” does not take the base verb.`, `been | “Been” needs “had” before it.`, `being | The clause needs a full verb.`],
[`Which words fit gap 6?`, `should eat | “Suggest that” with “should” is a safe choice.`, `to eat | “That my father” cannot be followed by “to”.`, `eating | “Suggest” takes -ing only when there is no “that” clause.`, `would rather to eat | “Would rather” is not followed by “to”.`]]}]},

{id: 'g-themore', band: 'C1', title: `The more …, the more … : advanced comparing`,
seen: `Useful when you explain how one change brings another in Speaking Part 3 or an essay.`,
learn: `**The + comparative …, the + comparative …** links two changes: “**The more** you read, **the faster** you become.” Keep the normal word order after each part.

Put the adjective or noun next to “the more”: “the more **expensive** the phone is”, not “the more the phone is expensive”.

Other patterns. **Not so much A as B:** “It was **not so much** a talk **as** a show.” **No more than / no less than**, **if anything**: “Prices have not fallen; **if anything**, they have risen.”

**As + adjective + a + noun:** “It is **as good a** reason **as** any.”`,
steps: [`Find the two things that change together.`, `Start each part with “the” + comparative.`, `Move the adjective or noun to the front with it.`, `Put a comma between the two parts.`],
traps: [`“More you practise, better you get”: both parts need “the”.`, `“The more cheaper”: only one comparative form.`, `“Not so much a talk than a show”: use “as”.`],
example: {text: `**From an essay on cities**

The wider the roads become, ____ people use them.`,
q: [`Which words are right?`, `the more | It links the two changes, and “people” can be counted.`, `more | “The” is missing.`, `the most | This pattern uses the comparative.`, `so many | It does not match “the wider”.`],
think: `The first part is “the wider”, so the second also needs “the” + comparative: the more people.`},
practice: [
{text: `**From a talk about choice**

“We think that the more options we have, (1) ____ we will be. In fact, the longer people spend choosing, (2) ____ satisfied they feel. Too much choice is not so much a freedom (3) ____ a burden.”`, qs: [
[`Which words fit gap 1?`, `the happier | “The” + comparative matches the first part.`, `happier | “The” is missing.`, `the more happy than | There is nothing to compare with after “than”.`, `the happiest | The pattern needs the comparative.`],
[`Which words fit gap 2?`, `the less | “In fact” shows that the result is the opposite.`, `the more | This would agree with the first idea, but “in fact” turns against it.`, `less | “The” is missing.`, `the fewer | “Fewer” goes with plural nouns, not adjectives.`],
[`Which word fits gap 3?`, `as | The pattern is “not so much A as B”.`, `than | “So much” does not go with “than”.`, `but | The pattern uses “as”.`, `that | It would need a full clause.`]]},
{text: `**From learners’ essays**

(4) “____ a job is, the more people apply for it.”

(5) “The new road did not reduce traffic. ____, it made things worse.”

(6) “This is ____ place to start as any.”`, qs: [
[`Which words fit gap 4?`, `The better paid | The adjective phrase moves to the front with “the”.`, `The more well paid than | “Than” has no place in this pattern.`, `Better paid | “The” is missing.`, `The best paid | The pattern needs the comparative.`],
[`Which words fit gap 5?`, `If anything | It says that the opposite may be true.`, `As a result | Worse traffic is not a result of no reduction.`, `For instance | It is not an example.`, `In the same way | The second idea goes further; it is not a similar case.`],
[`Which words fit gap 6?`, `as good a | The order is as + adjective + a + noun.`, `a so good | The word order is wrong.`, `as a good | “A” goes after the adjective here.`, `such good a | “Such” does not go with “as any” like this.`]]}]},

{id: 'g-agreement', band: 'C1', title: `Long subjects, and the right preposition`,
seen: `At the top of the published marking guide, most sentences have no errors. These two points cause many of the small slips that remain.`,
learn: `Match the verb to the **head** of the subject, not to the nearest noun: “The **quality** of the photographs **is** poor.”

Learn the special cases. **Each, every, everyone, one of** + singular verb. **A number of** + plural, but **the number of** + singular. **Either A or B**: match B. **As well as, together with** do not make the subject plural. An **-ing** subject is singular.

Prepositions belong to the word before them: **responsible for, capable of, consist of, aware of, in favour of, an alternative to, lack of** (noun), but “**lack** something” (verb, no preposition).`,
steps: [`Put brackets around everything after the head noun.`, `Read the head noun and the verb together.`, `Underline each preposition in your essay and check the word before it.`, `Keep a list of the ones you get wrong.`],
traps: [`“One of my friends live here.”`, `“Discuss about”, “emphasise on”, “lack of” as a verb: no preposition.`, `“The number of students are rising.”`],
example: {text: `**From a report**

The cost of the repairs, as well as the long delays, ____ angered passengers.`,
q: [`Which word is right?`, `has | The head noun is “cost”, and “as well as” adds nothing to the number.`, `have | “Repairs” and “delays” are not the head of the subject.`, `are | “Are angered passengers” is not possible.`, `having | The sentence needs a full verb.`],
think: `Put brackets round “of the repairs” and “as well as the long delays”. What is left? “The cost has angered passengers.”`},
practice: [
{text: `**From an essay on cycling**

The number of cyclists in our cities (1) ____ rising every year. A number of streets (2) ____ now closed to cars on Sundays. Building separate paths, which many residents want, (3) ____ money and patience.`, qs: [
[`Which word fits gap 1?`, `is | “The number” is singular.`, `are | “Cyclists” and “cities” are not the head noun.`, `have | “Have rising” is not possible.`, `being | The sentence needs a full verb.`],
[`Which word fits gap 2?`, `are | “A number of” means “several”.`, `is | This would be right after “The number of”.`, `has | “Has closed to cars” would need a different meaning and number.`, `be | The sentence needs a verb form with a time.`],
[`Which word fits gap 3?`, `requires | The subject is “Building”, one activity.`, `require | “Paths” and “residents” are not the subject.`, `requiring | The sentence would have no main verb.`, `are requiring | The subject is singular, and a fact takes the simple form.`]]},
{text: `**From learners’ essays**

(4) “Many villages still ____ clean water.”

(5) “The state should be responsible ____ rural schools.”

(6) “Online lessons are a useful alternative ____ evening classes.”`, qs: [
[`Which word or words fit gap 4?`, `lack | As a verb, “lack” takes no preposition.`, `lack of | “Of” goes with the noun: “a lack of water”.`, `are lack of | “Lack” is not an adjective.`, `lack in the | “Lack” takes its object directly.`],
[`Which word fits gap 5?`, `for | We say “responsible for something”.`, `of | “Capable” takes “of”, but “responsible” does not.`, `about | “Responsible” does not take “about”.`, `with | “Responsible” does not take “with”.`],
[`Which word fits gap 6?`, `to | We say “an alternative to something”.`, `of | The usual preposition is “to”.`, `from | This goes with “different”, not with “alternative”.`, `than | “Alternative” is not a comparative.`]]}]},

{id: 'g-ellipsis', band: 'C1', title: `Leave out or replace repeated words`,
seen: `In Listening and Reading you have to fill in what was left out. In writing, it makes sentences shorter and smoother.`,
learn: `After a helping verb, you can stop: “I thought I **could finish** today, but I **can’t**.” “She hasn’t paid, but she **will**.”

After “to”, leave out the verb: “I wanted to go, but I wasn’t allowed **to**.”

**So** and **not** replace a clause: “I think **so**”, “I hope **not**”, “If **so**, call me”. **Do so** replaces an action in formal English: “Anyone who wishes to speak may **do so** now.”

Formal linking words often carry the rest: **nevertheless, consequently, given that, by the same token**.`,
steps: [`Find the words that you would say twice.`, `Stop after the helping verb or after “to”.`, `Use so, not, one or do so for the rest.`, `When you read, say the missing words in your head.`],
traps: [`“I think yes”, “I hope no”: say “I think so”, “I hope not”.`, `“I like it, and my sister is too”: the helping verb must match, “does too”.`, `Leaving out so much that the meaning is lost.`],
example: {text: `**Two friends**

**A:** Will the shop still be open?

**B:** I ____. We need bread for breakfast.`,
q: [`Which words are right?`, `hope so | “So” replaces “the shop will still be open”.`, `hope yes | “Hope” is followed by “so” here.`, `hope it | “Hope” does not take “it” as an object.`, `hope not | B needs bread, so B wants it to be open.`],
think: `The full answer is “I hope the shop will still be open”. “So” replaces everything after “hope”.`},
practice: [
{text: `**From a news interview**

**Reporter:** Did the minister visit the flooded villages?

**Mayor:** She promised (1) ____, but she hasn’t yet. My own team went on Monday, and (2) ____ the army. We asked people to leave their homes, and most (3) ____ at once.`, qs: [
[`Which word or words fit gap 1?`, `to | It is short for “to visit the villages”.`, `it | “Promised it” does not replace “to visit”.`, `so | “Promise so” is not used here.`, `visiting | “Promise” takes “to”, not -ing.`],
[`Which words fit gap 2?`, `so did | “Went” is past simple, so the helping verb is “did”.`, `so was | “Was” does not match “went”.`, `so has | “On Monday” is past simple, not perfect.`, `neither did | The first part is positive.`],
[`Which words fit gap 3?`, `did so | It replaces “left their homes”.`, `were so | “Were” does not replace an action.`, `so left it | “So” cannot stand here, and “it” does not fit “homes”.`, `asked so | They did not ask; they left.`]]},
{text: `**From an article**

“Some critics say that the film is too long. It may (4) ____, but no scene is wasted. (5) ____ its small budget, the result is remarkable. Will it win a prize? Its director thinks (6) ____: ‘We made it for our town, not for judges.’”`, qs: [
[`Which word fits gap 4?`, `be | It is short for “be too long”.`, `do | The first verb is “is”, so “be” must match it.`, `have | “Have” does not match “is”.`, `so | After “may” a verb is needed.`],
[`Which word fits gap 5?`, `Given | It means “when we consider” and takes a noun.`, `Nevertheless | It stands alone before a comma.`, `Consequently | It is not followed by a noun.`, `Although | It needs a full clause.`],
[`Which word fits gap 6?`, `not | The quotation shows that he expects no prize.`, `so | This would mean that he expects a prize.`, `no | After “think”, use “not”.`, `it | “Thinks it” does not replace the clause.`]]}]},

{id: 'w-layout', band: 'B1', title: `The parts of a letter`,
seen: `Letters and emails are Task 1 in the published exam specification. The layout is general English practice, not a VSTEP rule.`,
learn: `Task 1 asks for a letter or email of **at least 120 words** in about **20 minutes**. It is worth one third of your Writing score.

A clear letter has five parts: a **greeting**, an **opening** that says why you are writing, a **body** with one paragraph for each main point, a **closing line** and a **sign-off**.

Follow the instructions about names. A sample paper tells candidates not to use their own name, so do not sign with your real one if the paper says this.`,
steps: [`Write the greeting on its own line: “Dear Emma,”.`, `Say why you are writing in one or two sentences.`, `Start a new paragraph for each main point.`, `Close with one line about what happens next: “I hope to hear from you soon.”`, `Put the sign-off on its own line: “Best wishes,”.`],
traps: [`Writing one long block with no paragraphs.`, `Starting the body without saying why you are writing.`, `Signing your real name when the paper tells you not to.`],
example: {label: `Model letter`, prompt: `Your friend Emma has invited you to stay with her family next month. Write a letter to thank her, say when you will arrive, and ask what you should bring.`,
text: `Dear Emma,

Thank you so much for inviting me to stay with your family next month. I was very happy to read your letter.

I have checked the trains, and the best day for me is Friday the 12th. I will arrive at the central station at about four in the afternoon. I can stay until Monday morning, because I have a class at two o’clock that day. Is that all right with your parents?

I also have a question about packing. You said that we might go walking in the hills. Should I bring boots and a warm jacket, or are normal shoes enough? I would like to bring a small present for your parents too. Do they like green tea?

I can’t wait to see you all. Please write back soon.

Best wishes,`,
think: `Paragraph 1 thanks her and shows the purpose. Paragraph 2 gives the arrival day and time. Paragraph 3 asks what to bring. Each point in the task has its own place, so nothing is missed.`},
practice: [
{text: `**A learner’s letter, with the parts mixed up**

(1) Please write back and tell me what you think.

(2) Dear Tom,

(3) The market opens at six in the morning. You can buy fruit, clothes and hot food there.

(4) Best wishes,

(5) Thanks for your letter. I am writing to tell you about the market near my house.`, qs: [
[`What is the right order?`, `2, 5, 3, 1, 4 | Greeting, purpose, body, closing line, sign-off.`, `2, 3, 5, 1, 4 | The details about the market come before the reader knows why you are writing.`, `5, 2, 3, 4, 1 | The greeting must come first.`, `2, 5, 1, 3, 4 | The closing line cannot come before the body.`],
[`What does part 5 do?`, `It says why the writer is writing | “I am writing to tell you about…” gives the purpose.`, `It ends the letter in a friendly way | Part 1 does this.`, `It gives details about the topic | Part 3 does this.`, `It asks the reader for something | Part 1 asks for a reply.`],
[`Which line would fit best after part 3?`, `There is also a small café where my family has breakfast. | It adds another detail about the market.`, `I am writing to ask about your holiday. | This is a new purpose in the wrong place.`, `Dear Tom, how are you? | The greeting is already there.`, `Yours faithfully, | This is a sign-off, and it is too formal for Tom.`]]},
{text: `**The end of three letters**

**A:** Hope to see you soon. Best wishes,

**B:** That is all. Goodbye.

**C:** I hope to hear from you soon. Yours sincerely,`, qs: [
[`Which ending is best for a letter to a close friend?`, `A | It is warm and short.`, `B | It sounds cold, and it has no real sign-off.`, `C | “Yours sincerely” is for formal letters.`, `B and C | Neither of them sounds like a friend.`],
[`What is wrong with ending B?`, `It sounds abrupt | “That is all” does not leave a friendly feeling.`, `It is too long | It is only four words.`, `It is too formal | It is not formal; it is just cold.`, `It asks for a reply | It does not ask for anything.`],
[`The paper says “Do not write your name.” What should you do?`, `Stop after the sign-off | “Best wishes,” is enough, and you follow the instruction.`, `Sign your real name in small letters | This still breaks the instruction.`, `Leave out the sign-off too | The letter would then have no ending.`, `Write your student number after the sign-off instead | The task does not ask for this.`]]}],
task: `Your friend Ben has invited you to his birthday party next Saturday. Write a letter to thank him, say what time you can come, and ask two questions about the party.`,
check: [`Five parts: greeting, opening, body, closing line, sign-off`, `One paragraph for each main point`, `At least 120 words`]},

{id: 'w-tone', band: 'B1', title: `Friendly or formal?`,
seen: `The two sample papers we found both ask for a letter to a friend. We found no formal letter in them, but one could still appear.`,
learn: `Before you write, ask: **who is reading this?** The reader decides your greeting, your words and your sign-off.

To a **friend**, use short forms (I’m, can’t), everyday words and friendly questions. To a **manager, an office or a company**, use full forms (I am, cannot), polite requests and complete sentences.

Match the ending to the greeting. After **“Dear Sir or Madam,”** write **“Yours faithfully,”**. After a name, such as **“Dear Ms Brown,”**, write **“Yours sincerely,”**. For a friend, **“Best wishes,”** works well.`,
steps: [`Find the reader in the task and decide: friend or formal.`, `Choose the greeting and the sign-off together.`, `Use short forms for a friend and full forms for a formal reader.`, `Turn orders into polite requests: “Send me…” becomes “Could you please send me…?”`, `Read it once more and change any sentence that sounds like the other style.`],
traps: [`Starting formally and ending with “See you!”.`, `Writing “I want you to…” to an office.`, `Making a letter to a friend sound like a business letter.`],
example: {label: `Model letter`, prompt: `You left your jacket at a hotel last weekend. Write an email to the hotel manager. Say when you stayed, describe the jacket, and ask the manager to help you get it back.`,
text: `Dear Sir or Madam,

I am writing about a jacket that I left at your hotel last weekend. I stayed in room 214 from Friday the 3rd to Sunday the 5th of May.

The jacket is dark blue and has a grey hood. It is a medium size, and there is a small white star on the left pocket. I believe I left it in the wardrobe, because I did not wear it on Sunday. There may also be a bus ticket in the pocket.

Could you please ask your staff to look for it? If you find it, I would be grateful if you could post it to me. I am happy to pay for the delivery. I can also collect it on Saturday if that is easier for you.

Thank you for your help. I look forward to hearing from you.

Yours faithfully,`,
think: `The reader is a manager with no name given, so the letter starts with “Dear Sir or Madam,” and ends with “Yours faithfully,”. There are no short forms, and the request starts with “Could you please”.`},
practice: [
{text: `**From an email to a language centre**

Dear Sir or Madam,

I’m writing about your evening course. I want the timetable. Send me the price too. Can’t wait!

See you,`, qs: [
[`Which sentence is the best way to ask for the timetable?`, `Could you please send me the timetable? | It is a polite request in a full sentence.`, `I want the timetable now, please. | “Want” and “now” sound like an order.`, `Give me the timetable. | This is an order.`, `Timetable, please! | This is too short for a formal email.`],
[`Which sign-off fits this email?`, `Yours faithfully, | It goes with “Dear Sir or Madam,”.`, `Yours sincerely, | This goes with a named person.`, `Lots of love, | This is for family and close friends.`, `See you, | This is for friends.`],
[`Which phrase should be removed completely?`, `Can’t wait! | It is a friendly phrase with no use in this email.`, `Dear Sir or Madam, | The greeting is right.`, `about your evening course | The reader needs to know the topic.`, `the price too | The information is needed; only the way of asking is wrong.`]]},
{text: `**From a letter to a friend**

Dear Linh,

I am writing to inform you that I have received your letter. I would be grateful if you could provide information about your new school.

Yours faithfully,`, qs: [
[`What is the main problem?`, `It is too formal for a friend | “Inform you” and “provide information” belong in business letters.`, `It has no greeting | “Dear Linh,” is the greeting.`, `It is rude | It is polite, but cold.`, `It does not give a reason for writing to her | The reason is there; the style is wrong.`],
[`Which sentence should replace the first one?`, `Thanks for your letter! | It is short and warm.`, `Your letter was received. | This is even colder.`, `I hereby thank you for your letter. | “Hereby” is legal language.`, `I acknowledge the letter that you sent to me. | This is office language.`],
[`Which question sounds right for Linh?`, `What’s your new school like? | A natural question between friends.`, `Could you please provide details of the school? | This is for an office.`, `I request information about your school. | This is a formal request.`, `Would you be so kind as to describe the school? | This is much too polite for a friend.`]]}],
task: `You bought a phone case online, but the wrong colour arrived. Write an email to the shop. Say what you ordered, explain the problem, and say what you would like them to do.`,
check: [`The greeting and the sign-off match`, `No short forms`, `The request is polite and clear`, `At least 120 words`]},

{id: 'w-reply', band: 'B1', title: `Reply to a friend and answer every question`,
seen: `Both sample papers we found ask for a reply to a friend’s letter. The exam specification also names this kind of letter.`,
learn: `In this task you read part of a letter from a friend and write back. The friend asks several questions, and **each one needs an answer**. Missing one is the easiest way to lose marks for the task.

Count the questions first. Some are hidden: “I’d love to know about the food” is a question too, even without a question mark.

Give each answer **one extra detail**. “Yes, it is hot” is an answer. “Yes, it is hot, so bring a hat and drink a lot of water” is a useful answer.`,
steps: [`Underline every question and hidden question.`, `Number them and note one answer and one detail for each.`, `Thank your friend in the opening.`, `Answer the questions in order, and group the ones that belong together.`, `Ask your friend one question back before you close.`],
traps: [`Answering two questions and forgetting the third.`, `Copying whole sentences from your friend’s letter.`, `Writing about something your friend did not ask.`],
example: {label: `Model letter`, prompt: `Read part of a letter from your friend Oliver: “I’m coming to your country in July! What will the weather be like? How should I travel from the airport? I’d also love to know which local dish I should try first.” Write a reply to Oliver.`,
text: `Dear Oliver,

It was great to get your letter. I’m so happy that you are coming in July!

You asked about the weather. July is hot and it often rains in the afternoon, so bring light clothes and a small umbrella. The mornings are usually sunny, and that’s the best time to walk around.

As for the airport, I think you should take the bus. It’s cheap, it leaves every half an hour and it stops near my street. A taxi is faster, but it costs much more. If you arrive late at night, tell me and my brother can pick you up.

The first dish you should try is beef noodle soup. People here eat it for breakfast, and there’s a very good place next to my house.

How long are you going to stay? Write back soon!

Best wishes,`,
think: `Oliver asks two direct questions and one hidden one (“I’d also love to know”). Each gets its own paragraph with extra details. The letter ends with one question back.`},
practice: [
{text: `**From your friend Kate’s letter**

“I’ve just heard that you moved house. What is your new home like? I wonder if you miss your old neighbours. By the way, I passed my driving test! When can I come and visit?”`, qs: [
[`How many things does Kate want to know?`, `Three | The home, the old neighbours and the visit.`, `Two | There is a hidden question: “I wonder if you miss your old neighbours.”`, `Four | The driving test is news, not a question.`, `One | She asks about more than the home.`],
[`Which is a hidden question?`, `I wonder if you miss your old neighbours. | It has no question mark, but she wants an answer.`, `When can I come and visit? | This is a direct question.`, `I passed my driving test! | This is her own news.`, `I’ve just heard that you moved house. | This is what she already knows.`],
[`What is the best way to use her driving test news?`, `Congratulate her in one sentence | A friend would react, and it stays short.`, `Write a whole paragraph about driving | She did not ask about driving.`, `Say nothing about it | It is not a mistake in the task, but it sounds cold.`, `Ask her to explain the rules of the test to you | This takes the letter away from her questions.`]]},
{text: `**Two answers to “What is your new home like?”**

**A:** “My new home is nice. I like it. It is good.”

**B:** “It’s a small flat on the fifth floor, with a balcony where I grow herbs.”`, qs: [
[`Why is B better?`, `It gives details Kate can picture | Size, floor, balcony and herbs.`, `It is more formal | B is friendly, not formal.`, `It has no short forms | It uses “It’s”.`, `It answers all of Kate’s questions in one line | It answers only the one about the home.`],
[`Which sentence would improve A most?`, `It has two bright rooms and it is near a park. | It adds real facts.`, `It is very, very nice. | This repeats the same idea.`, `I like it so much. | This is still a general feeling.`, `My home is new. | Kate knows this already.`],
[`Which line best answers “When can I come and visit?”`, `Come any weekend in June, because I don’t work then. | It gives a time and a reason.`, `You can come and visit. | It does not say when.`, `Visiting is a good idea. | This does not answer the question.`, `When can you come and visit me in my new home? | This only repeats her question.`]]}],
task: `Read part of a letter from your friend Mia: “I’d like to start learning a sport. Which sport do you do? How often do you practise? I’m also curious about how much it costs.” Write a reply to Mia.`,
check: [`All three questions are answered`, `Each answer has at least one detail`, `One question back to Mia`, `At least 120 words`]},

{id: 'w-experience', band: 'B1', title: `Share an experience`,
seen: `The exam specification names a letter that describes an experience. This task wording is new practice.`,
learn: `Here you tell the reader about something that happened to you: a trip, a visit, a first day. The reader wants to know **what happened** and **how you felt**.

Use the **past simple** for the main events (“we arrived”, “it started”) and the **past continuous** for what was in progress (“we were eating when it started to rain”). Time words such as **first, then, after that, in the end** keep the story in order.

Give the **reason** for each feeling. “I was nervous” is weak. “I was nervous because I did not know anyone” tells a story.`,
steps: [`Choose one event, not a whole month.`, `Note four things: when and where, the best part, one problem, how it ended.`, `Write the events in the order they happened.`, `Add at least two feelings, each with a reason.`, `End with a plan or a question for the reader.`],
traps: [`Changing from past to present in the middle of the story.`, `Listing places with no feelings or details.`, `Spending all your words on the start and forgetting a point in the task.`],
example: {label: `Model letter`, prompt: `You recently went on a short trip. Write a letter to your friend Daniel. Tell him where you went, what you enjoyed most, and about a problem you had.`,
text: `Dear Daniel,

How are you? I want to tell you about my trip to the coast last weekend.

I went with two cousins, and we stayed in a small guesthouse near the beach. On Saturday morning we got up at five to watch the fishing boats come in. That was the best part for me, because the sea was calm and the sky was pink. A fisherman even let us hold a huge crab!

We had one problem. While we were cycling back on Sunday, my front tyre went flat, and there was no repair shop on the road. At first I was worried that we would miss our bus. Then a woman from a fruit stall stopped and lent us her pump. We were so grateful that we bought two bags of mangoes from her.

Next time you must come with us. Are you free in August?

Best wishes,`,
think: `All the story verbs are in the past. Two feelings have reasons: worried (they could miss the bus) and grateful (the woman helped). Every point in the task has an answer.`},
practice: [
{text: `**From a learner’s letter**

“Last month I visited my uncle’s farm. In the morning we **fed** the chickens. After lunch we **pick** oranges. While we **were working**, it suddenly **started** to rain, so we **ran** inside.”`, qs: [
[`Which verb is wrong?`, `pick | The story is in the past, so it must be “picked”.`, `fed | This is the past of “feed”.`, `were working | This shows an action in progress.`, `started | This is a correct past form.`],
[`Why does the writer use “were working”?`, `The work was in progress when the rain started | A long action is cut by a short one.`, `The work happened every day | This is about one day only.`, `The work was finished before the rain | They were still working.`, `The work will happen again in the future | The story is about the past.`],
[`Which sentence adds a feeling with a reason?`, `I was proud because I filled three baskets. | It gives a feeling and why.`, `The farm was big and had many trees. | This is a fact.`, `I was very happy and very excited. | There are two feelings but no reason.`, `We went home at six o’clock. | This is only an event.`]]},
{text: `**Notes for a letter about a first day at work**

1. arrived early, nobody there

2. manager showed me the kitchen

3. dropped a tray of glasses

4. everyone laughed and helped me clean`, qs: [
[`Which feeling fits note 3 best?`, `embarrassed | People feel this when they make a mistake in front of others.`, `bored | Dropping glasses is not boring.`, `proud | This is for something you did well.`, `relaxed | An accident does not relax you.`],
[`Which words best link notes 3 and 4?`, `I felt terrible, but then… | The mood changes from bad to good.`, `For example, | Note 4 is not an example of note 3.`, `Every day, | This happened once.`, `In the same way as before, | Note 4 is different, not the same.`],
[`Which ending is best?`, `After that, I knew I would like working there. | It closes the story with a result.`, `The glasses cost five dollars each. | This is a small detail, not an ending.`, `I arrive early every day. | This changes to the present and starts a new topic.`, `My manager is from the north and has two children. | This has no link to the story.`]]}],
task: `You recently tried something for the first time. Write a letter to your friend Sara. Tell her what you tried, how you felt before and after, and if you would do it again.`,
check: [`Main events in the past`, `Two feelings with reasons`, `Every point in the task is covered`, `At least 120 words`]},

{id: 'w-describe', band: 'B1', title: `Describe a person, a place or a custom`,
seen: `One sample paper asks you to tell a friend about another friend. Letters about places and customs are practice types.`,
learn: `A good description does not list adjectives. It gives **facts that show** what you mean. “Kind and funny” is a list. “She brings soup to our neighbour every Sunday” shows that she is kind.

Order your details. For a **person**: who they are, what they are like, what they do, why they matter to you. For a **place**: where it is, what you see, what people do there. For a **custom**: when it happens, what people do, why.

Use **relative clauses** to join facts: “My aunt, **who** lives next door, …”, “It is a day **when** families meet.” Describe things that are true now in the **present simple**.`,
steps: [`Say who or what you are describing in the first line of the body.`, `Choose three details, not ten.`, `Prove each adjective with an example.`, `Join short facts with who, which, where or when.`, `Finish with why this person, place or custom is important to you.`],
traps: [`A long list: “She is kind, nice, friendly, good and beautiful.”`, `Forgetting the -s: “She live near me.”`, `Describing only appearance when the task asks for more.`],
example: {label: `Model letter`, prompt: `Your friend Lucy asks about someone who is important in your life. Write a letter to describe this person. Say how you know them, what they are like, and why they are important to you.`,
text: `Dear Lucy,

Thanks for your letter. You asked about someone important in my life, so I’d like to tell you about my neighbour, Mr Phong.

I have known him since I was six, when my family moved to this street. He is a retired bus driver who repairs bicycles in front of his house. He is tall and thin, and he always wears the same old green cap.

What I like most is his patience. When I was ten, he spent a whole week teaching me to ride a bike, and he never got angry. He is also very funny. He gives every bicycle a name, and he talks to them while he works!

He is important to me because he listens. If I have a problem at school, I sit with him for ten minutes and I feel better.

Is there someone like this in your life?

Best wishes,`,
think: `The letter uses two main qualities, patience and humour, and proves each one with an example. “He is important to me because…” answers the last point directly.`},
practice: [
{text: `**Two descriptions of a teacher**

**A:** “My teacher is good, nice, kind, friendly and clever.”

**B:** “My teacher stays after class every Friday to help anyone who is lost.”`, qs: [
[`Why is B stronger?`, `It proves a quality with an action | We can see that the teacher is helpful.`, `It has more adjectives | It has almost none.`, `It is more polite | Politeness is not the difference.`, `It describes how the teacher looks | It describes what the teacher does.`],
[`Which adjective does B show?`, `helpful | Staying late to help shows this.`, `strict | Nothing shows strict rules.`, `shy | Nothing suggests this.`, `lazy | Staying after class shows the opposite.`],
[`Which sentence best proves that someone is generous?`, `He gives half his lunch to a classmate. | This action shows it.`, `He is a very generous person. | This says it but does not prove it.`, `He has a lot of money. | Rich people are not always generous.`, `Everybody in my class says that he is really nice. | This is an opinion with no example.`]]},
{text: `**About a custom**

“On the last evening of the year, my family cooks together. It is a time ___ everyone comes home. My grandmother, ___ is eighty, makes the sticky rice cakes. She ___ the leaves the day before.”`, qs: [
[`Which word fits the first gap?`, `when | It joins a time to what happens then.`, `who | This is for people.`, `which | You would need “in which” here.`, `what | This does not join a noun to a clause.`],
[`Which word fits the second gap?`, `who | It gives more information about a person.`, `which | This is for things.`, `when | This is for times.`, `she | Then the sentence would have two subjects and no link.`],
[`Which form fits the last gap?`, `washes | It is a yearly custom and the subject is “she”.`, `wash | “She” needs -es.`, `washing | This is not a complete verb.`, `is wash | This form does not exist.`]]}],
task: `Your friend Jack wants to know about your favourite place in your town. Write a letter to describe it. Say where it is, what people do there, and why you like it.`,
check: [`Three details, each with an example`, `At least two sentences with who, which, where or when`, `You say why it matters to you`, `At least 120 words`]},

{id: 'w-recommend', band: 'B1', title: `Recommend something`,
seen: `One sample paper asks you to recommend a hotel to a friend and give facts about it.`,
learn: `A friend asks you to suggest a hotel, a restaurant, a course or a book. They need two things: **your choice** and **the facts to decide**.

Name one choice early. Then give the facts they asked for: price, place, time, food. Do not hide them inside general praise. “It’s amazing” does not help anyone plan.

Always link your choice to **this reader**: “It’s perfect for your parents, because there are no stairs.” Useful phrases: **I’d recommend…, It’s worth visiting…, You should try…, If you like…, you’ll love…**

If you do not know a fact, invent a sensible one. The examiner marks your English, not the real price of a hotel.`,
steps: [`List the facts the reader asks for.`, `Choose one thing and name it in the first line of the body.`, `Give each fact with a number or a detail.`, `Say why it suits this reader.`, `Add one small tip or one honest warning.`],
traps: [`Praise with no facts.`, `Recommending three things and choosing none.`, `Grammar slip: “I recommend you to go.” Say “I recommend going” or “I recommend that you go”.`],
example: {label: `Model letter`, prompt: `Your friend Hannah is coming to your town with her two small children. She asks you to recommend a restaurant. Tell her where it is, what food it has, and how much it costs.`,
text: `Dear Hannah,

I’m so glad that you and the children are coming! You asked about a place to eat, and I know just the one.

I’d recommend a family restaurant called The Garden Table. It’s on River Street, only five minutes on foot from your hotel, so the children won’t get tired.

The menu is simple. There are grilled chicken, fried rice, fresh spring rolls and several dishes without meat. If the children don’t like spicy food, just tell the waiter and the cook will make something mild. A meal for the three of you costs about fifteen dollars, and drinks are cheap.

It’s perfect for your family because there’s a small garden where children can play while they wait. It gets very busy at weekends, though, so it’s worth booking a table.

Shall I book one for you?

Best wishes,`,
think: `Place, food and price each have a clear fact. The garden and the mild food are chosen for small children, so the advice fits Hannah. “It gets very busy” is an honest warning with a tip.`},
practice: [
{text: `**A friend asks**

“Can you recommend a gym near you? I finish work at eight in the evening, and I don’t want to spend too much.”`, qs: [
[`Which fact matters most to this friend?`, `It is open until eleven. | The friend finishes work at eight.`, `It has blue walls. | The colour does not help the friend decide.`, `It opens at five in the morning. | The friend needs the evening.`, `It was built ten years ago by a famous sports company. | This does not answer any need.`],
[`Which sentence is the most useful?`, `It costs ten dollars a month, with no joining fee. | It gives a clear price.`, `It’s really cheap. | “Cheap” is different for everyone.`, `The price is OK. | This gives no fact.`, `You won’t believe how good the price is. | This is praise, not information.`],
[`Which sentence is correct?`, `I recommend going on weekdays. | “Recommend” is followed by -ing.`, `I recommend you to go on weekdays. | “Recommend” does not take “you to go”.`, `I recommend to go on weekdays. | “Recommend” does not take “to go”.`, `I recommend for going on weekdays. | “For” is not needed.`]]},
{text: `**From a learner’s reply about a book**

“You should read *The Long River*. It is great. It is really great and everybody loves it. There is another good book too, and a film. You can choose.”`, qs: [
[`What is the biggest problem?`, `It gives praise but no reasons | We learn nothing about the book.`, `It is too formal | The style is friendly.`, `It does not name a book | It names one in the first sentence.`, `It gives too many facts about the story | It gives none.`],
[`Which sentence should be added?`, `It’s about two brothers who build a boat. | Now the reader knows something about it.`, `I really, really like it. | This is more praise.`, `Books are good for everyone. | This is too general.`, `There are many books in the shop near my house. | This is not about the book.`],
[`Which line links the book to the reader?`, `You love adventure stories, so you’ll enjoy it. | It uses what you know about the reader.`, `My sister enjoyed it last year. | This is about another person.`, `It has 300 pages. | This is a fact, but not a link to the reader.`, `It is the best book in the world. | This is praise with no reason.`]]}],
task: `Your friend Peter wants to learn your language and asks you to recommend a way to learn it. Name one course, app or book. Tell him how it works, how much it costs, and why it is good for him.`,
check: [`One clear choice`, `A fact for every point Peter asks about`, `A reason that fits Peter`, `At least 120 words`]},

{id: 'w-enquiry', band: 'B1', title: `Ask for information`,
seen: `The exam specification names a letter that asks for information. We did not see one in the two sample papers we found.`,
learn: `You write to a school, a club or a company because you need to know something. The reader is usually a stranger, so be **polite, clear and exact**.

**Indirect questions** are the key tool. Start with “Could you tell me…” or “I would like to know…”, then use **normal word order**: “Could you tell me when the course **starts**?”, not “when does the course start”. Use **if** or **whether** for yes/no questions: “I would like to know whether there is a discount.”

Give a little background first. A school can only help if it knows your level, your free time or your dates.`,
steps: [`Say what you saw or heard, and why you are writing.`, `Give one or two facts about yourself that the reader needs.`, `Ask three or four clear questions.`, `Mix direct and indirect questions so that they do not all start the same way.`, `Thank the reader and ask for a reply.`],
traps: [`Wrong word order: “Could you tell me what is the price?”`, `Asking “Please give me information” with no exact question.`, `Forgetting to say which course, room or date you mean.`],
example: {label: `Model letter`, prompt: `You saw an advertisement for a weekend cooking course. Write an email to the organiser, Ms Carter. Say why you are interested, and ask about the timetable, the price and what you need to bring.`,
text: `Dear Ms Carter,

I am writing about the weekend cooking course that I saw on your website. I have just moved into my own flat and I would like to learn how to cook simple, healthy meals. I am a complete beginner.

Before I join, I have a few questions. First, could you tell me what time the classes start and finish? I work on Saturday mornings, so I can only come in the afternoon. I would also like to know how much the course costs, and whether students pay less.

Finally, do I need to bring my own knives and ingredients, or are they included in the price? I should also say that I cannot eat nuts. Is this a problem?

Thank you for your help. I look forward to hearing from you.

Yours sincerely,`,
think: `The reader has a name, so the sign-off is “Yours sincerely,”. The background (beginner, works on Saturday mornings) helps Ms Carter to answer. Timetable, price and equipment are all covered.`},
practice: [
{text: `**From a learner’s email to a swimming club**

“Could you tell me **what time does the pool open**? I would like to know **if there are lessons for adults**. Please give me information.”`, qs: [
[`How should the first question end?`, `what time the pool opens | An indirect question has normal word order.`, `what time does open the pool | The order is still wrong.`, `what time is the pool open it | There are two subjects here.`, `the pool opens what time | The question words must come first.`],
[`What is right about the second sentence?`, `It uses “if” with normal word order | This is the pattern for yes/no questions.`, `It needs a question mark | “I would like to know” is a statement.`, `It is too direct | “I would like to know” is polite.`, `It should say “are there lessons” | That is the order for a direct question.`],
[`Why is the last sentence weak?`, `The club cannot tell what to answer | It does not say which information.`, `It is not polite | It has “please”.`, `It is too long | It is only four words.`, `It asks about three different things in one sentence | It asks about nothing exact.`]]},
{text: `**An advertisement**

“Rooms for students. Quiet street, near the university. Email Mr Hall for details.”`, qs: [
[`Which question can the advertisement already answer?`, `Is it near the university? | It says so.`, `How much is the rent? | The price is not given.`, `Can I move in this month? | No date is given.`, `Is the internet included in the monthly price? | Nothing is said about this.`],
[`Which background fact helps Mr Hall most?`, `I need a room from September to June. | He can check if a room is free.`, `I like quiet music. | This does not help him answer.`, `My brother is a student too. | He is not the one who needs the room.`, `I saw many other advertisements before I found yours. | This does not help him answer.`],
[`Which question is correct?`, `Could you tell me whether pets are allowed? | “Whether” is followed by normal word order.`, `Could you tell me are pets allowed? | It needs “if” or “whether”.`, `Could you tell me whether are pets allowed? | After “whether”, the order must be “pets are”.`, `Could you tell me that pets are allowed? | This does not ask a question.`]]}],
task: `You saw a poster for a volunteer project at an animal centre. Write an email to the manager, Mr Evans. Say why you want to help, and ask about the working hours, the kind of work and any training.`,
check: [`Background: who you are and why you are writing`, `At least two indirect questions with the right word order`, `All three topics are asked about`, `Greeting and sign-off match`, `At least 120 words`]},

{id: 'e-plan', band: 'B1', title: `Read the question and plan`,
seen: `The task, time and length come from the published exam specification. The plan is study advice.`,
learn: `Task 2 asks for an essay of **at least 250 words** in about **40 minutes**. It counts for **two thirds** of your Writing score, so protect this time.

Every question has two parts: a **topic** and an **instruction**. The instruction tells you what to do: discuss advantages and disadvantages, discuss effects, give your opinion, discuss both views, or suggest solutions. An essay on the right topic that ignores the instruction loses marks.

Do not learn a whole essay by heart. In the published marking guide, a memorised text scores **0**, and an answer that only rewrites the question or is off the topic scores **1**.`,
steps: [`Underline the topic and circle the instruction.`, `Spend about 5 minutes on a plan: two main ideas, with one reason and one example for each.`, `Write for about 30 minutes: introduction, two body paragraphs, conclusion.`, `Keep about 5 minutes to check your work.`, `Cross out any idea that does not answer the instruction.`],
traps: [`Writing everything you know about the topic.`, `Starting without a plan and changing your mind halfway.`, `Spending 35 minutes on the letter and 25 on the essay.`],
example: {label: `Model plan`, prompt: `Many teenagers now have part-time jobs. Discuss the advantages and disadvantages of this.`,
text: `**Topic:** teenagers with part-time jobs. **Instruction:** advantages and disadvantages.

**Introduction:** more teenagers work; there are good and bad sides.

**Body 1, advantages:** they learn to manage money. Example: saving for a phone.

**Body 2, disadvantages:** they have less time to study and sleep. Example: working until ten on a school night.

**Conclusion:** a few hours at weekends is fine; long hours are not.`,
think: `The plan has only two main ideas, but each has an example. It answers both halves of the instruction, and it took about five minutes.`},
practice: [
{text: `**Three exam-style questions**

**A:** “More people are moving to big cities. Discuss the effects of this on the people who live there.”

**B:** “Some people think children should learn to cook at school. To what extent do you agree?”

**C:** “Many students feel stressed before exams. What problems does this cause, and what can be done?”`, qs: [
[`Which question asks for your opinion?`, `B | “To what extent do you agree?” asks for your position.`, `A | It asks for effects.`, `C | It asks for problems and solutions.`, `A and C | Neither of them asks what you think.`],
[`Which idea does not belong in an answer to A?`, `Why village life is healthy | The question is about effects on people in the city.`, `Higher rents | This is an effect on city residents.`, `More traffic | This is an effect on city residents.`, `A wider choice of jobs and services | This is an effect too, and a positive one.`],
[`What must an answer to C include?`, `Both problems and solutions | The question has two parts.`, `Problems only | The second part, “what can be done”, is missing.`, `Your own exam results | The question does not ask for them.`, `Advantages and disadvantages of exams | This is a different instruction.`]]},
{text: `**Two students talk**

**Hung:** I learned a very good essay about the environment. I’ll write it whatever the question is.

**Thao:** I learn useful phrases and practise making plans for different questions.`, qs: [
[`What is the danger in Hung’s method?`, `A memorised text can score 0 | The published marking guide says this.`, `His essay may be too short | We do not know its length.`, `The environment is never a topic | It is a possible topic.`, `He will finish too early and have to leave the room | Time is not the problem.`],
[`Why is Thao’s method better?`, `She can answer any instruction | Plans and phrases can be used for many questions.`, `She will not need to practise | She practises a lot.`, `Phrases score extra marks by themselves | They help only when they fit.`, `She will not need to read the question | She must still read it with care.`],
[`You have 40 minutes for Task 2. Which plan is best?`, `5 to plan, 30 to write, 5 to check | There is time for each stage.`, `40 to write | There is no plan and no check.`, `20 to plan, 20 to write | Too little time is left for 250 words.`, `2 to plan, 10 to write, 28 to check the grammar | The essay would be too short.`]]}],
taskLabel: `Plan only`, task: `Write a plan, not an essay: “Many families now eat out instead of cooking at home. Discuss the advantages and disadvantages of this.”`,
check: [`Topic and instruction are marked`, `Two main ideas that answer the instruction`, `One reason and one example for each idea`]},

{id: 'e-intro', band: 'B1', title: `Write the introduction`,
seen: `Essay teaching advice. The exam specification does not fix a structure.`,
learn: `A good introduction is short: **two or three sentences**. It does two jobs.

First, **say the topic again in your own words**. Change some words (“teenagers” to “young people”), change the form (“is popular” to “more and more people like”) or change the order. Keep key words that have no good synonym.

Second, **tell the reader what comes next**. If the question asks for your opinion, give it now: “I agree because…”. If it does not, say what you will discuss: “This essay will look at the main effects.”`,
steps: [`Find the key words in the question.`, `Change two or three of them, or change the sentence form.`, `Check that the meaning is still the same.`, `Add one sentence with your opinion or your plan.`, `Stop after three sentences and start the body.`],
traps: [`Copying the question word for word.`, `Starting with a sentence about all of history: “Since the beginning of time…”.`, `Hiding your opinion until the last line when the question asks for it.`],
example: {label: `Model introduction`, prompt: `Some people think that children should not have mobile phones. To what extent do you agree?`,
text: `Nowadays, many children get their first phone when they are still at primary school. Some parents believe that this is a mistake. I partly agree, because young children do not need their own phone, but older ones can use it to stay safe.`,
think: `The first sentence gives the topic in new words. The second shows the view in the question. The third gives a clear position and the two ideas for the body.`},
practice: [
{text: `**Question:** “Online shopping is becoming more popular. Discuss the advantages and disadvantages.”

**Introduction 1:** “Online shopping is becoming more popular. I will discuss the advantages and disadvantages.”

**Introduction 2:** “More and more people buy things on the internet instead of going to shops. This is convenient, but it also has some problems.”`, qs: [
[`Why is introduction 2 better?`, `It uses the writer’s own words | The topic is the same, but the words are new.`, `It is longer than the question | Length is not the point.`, `It gives a strong opinion | The question does not ask for one.`, `It lists all the advantages and explains each of them | It only says there are some.`],
[`Which words in introduction 2 replace “online shopping”?`, `buy things on the internet | This has the same meaning.`, `more and more people | This replaces “more popular”.`, `going to shops | This is the opposite.`, `some problems | This replaces “disadvantages”.`],
[`Which sentence tells the reader the plan?`, `This is convenient, but it also has some problems. | It shows that both sides will follow.`, `Online shopping is becoming more popular. | This is only the topic.`, `More and more people buy things on the internet. | This is the topic again.`, `None of the sentences in introduction 2 does this | The second sentence does.`]]},
{text: `**Question:** “Teenagers should do sport every day at school. To what extent do you agree?”`, qs: [
[`Which sentence keeps the meaning of the topic?`, `Some people say students need daily exercise at school. | “Daily exercise” means sport every day.`, `Some people say students like sport. | “Like” is not “should do”.`, `Some people say schools need more teachers. | This is another topic.`, `Some people say sport should be stopped. | This is the opposite.`],
[`Which sentence gives a clear position?`, `I agree, because exercise helps students to concentrate. | It gives a position and a reason.`, `There are many opinions about sport. | It does not give the writer’s own view.`, `Sport is an interesting topic for many people. | This says nothing useful.`, `I will write about sport in this essay. | This is a plan with no position.`],
[`Which opening should you avoid?`, `Since the beginning of time, people have loved sport. | It is too general and does not help the answer.`, `Many schools have only one sports lesson a week. | This leads into the topic.`, `Students today spend many hours sitting down. | This leads into the topic.`, `Some people believe that students should be more active during the school day. | This is the topic in new words.`]]}],
taskLabel: `Introduction only`, task: `Write only the introduction (two or three sentences): “Some people think that students should wear a school uniform. To what extent do you agree?”`,
check: [`The topic is in your own words`, `Your position is clear`, `No more than three sentences`]},

{id: 'e-body', band: 'B1', title: `Build a body paragraph`,
seen: `Developing ideas is part of “task fulfilment” in the published marking guide. The pattern is study advice.`,
learn: `Each body paragraph has **one main idea**. Build it in four moves: **point, reason, example, result**.

The **point** is the topic sentence: it tells the reader what the paragraph is about. The **reason** explains why it is true. The **example** makes it real: a person, a place or a situation. The **result** links the idea back to the question.

Two ideas that are explained are better than five ideas in a list. A list with no support tells the reader very little.`,
steps: [`Write the point in one clear sentence.`, `Ask “Why?” and write the answer.`, `Ask “For example?” and write one real situation.`, `Ask “So what?” and link back to the question.`, `Start a new paragraph for a new idea.`],
traps: [`Three new ideas in one paragraph.`, `An example that does not match the point.`, `Invented numbers such as “95% of people”. A simple example is enough.`],
example: {label: `Model paragraph`, prompt: `One advantage of learning to cook at school`,
text: `The main advantage of cooking lessons is that students learn to eat better. When young people can prepare simple meals, they do not depend on fast food, which often has too much salt and sugar. For example, a student who can make soup or fried vegetables in twenty minutes is less likely to buy a burger after school. As a result, cooking lessons can help young people to stay healthy for many years.`,
think: `Point: students learn to eat better. Reason: they do not depend on fast food. Example: the student who makes soup. Result: they stay healthy. Every sentence supports the same idea.`},
practice: [
{text: `**A paragraph with its sentences mixed up**

(1) For example, my cousin talks to her colleagues in Japan every morning without leaving her flat.

(2) The biggest benefit of video calls is that they save time.

(3) As a result, people can finish work earlier and be with their families.

(4) This is because nobody has to travel to a meeting.`, qs: [
[`What is the best order?`, `2, 4, 1, 3 | Point, reason, example, result.`, `2, 1, 3, 4 | “This is because” must follow the point that it explains.`, `1, 2, 4, 3 | An example cannot come before the point.`, `4, 2, 1, 3 | “This” has nothing to refer to at the start.`],
[`Which sentence is the topic sentence?`, `2 | It gives the main idea of the paragraph.`, `1 | This is the example.`, `3 | This is the result.`, `4 | This is the reason.`],
[`Which sentence does not belong in this paragraph?`, `Video calls can also be bad for your eyes. | It is a new idea, and a disadvantage.`, `A two-hour trip becomes a two-minute click. | It supports the idea of saving time.`, `Travelling across a city can take all morning. | It supports the reason.`, `Meetings can start as soon as everyone is at their desk. | It supports the idea of saving time.`]]},
{text: `**From a learner’s essay**

“Living in the city is good. There are many shops. There are many jobs. There are many schools. There are hospitals. It is fun.”`, qs: [
[`What is the main weakness?`, `It lists points but explains none | There is no reason or example.`, `It has no topic sentence | The first sentence is a weak one.`, `It uses the wrong tense | The present simple is correct here.`, `It has too many difficult words | The words are simple.`],
[`Which sentence best develops “There are many jobs”?`, `A nurse, for example, can choose between several hospitals. | It gives a real situation.`, `There are really a lot of jobs. | This repeats the point.`, `Jobs are important for everyone. | This is too general.`, `There are also many parks, and the parks are beautiful. | This is a new point.`],
[`How should the learner improve the paragraph?`, `Keep one or two ideas and explain them | Support is worth more than a long list.`, `Add five more advantages | The list would only get longer.`, `Put every sentence in its own paragraph | The ideas would still have no support.`, `Change “many” to “a lot of” in each sentence | This changes one word, not the problem.`]]}],
taskLabel: `One paragraph`, task: `Write one body paragraph (60 to 80 words) on this point: “One advantage of living with grandparents is that children learn a lot from them.”`,
check: [`Point, reason, example, result`, `Only one main idea`, `60 to 80 words`]},

{id: 'e-link', band: 'B1', title: `Link your ideas`,
seen: `Organisation is one of the four criteria in the published marking guide, which mentions linking words used too little or too much.`,
learn: `Linking words show how ideas connect. Learn a few well.

**Add:** also, in addition. **Contrast:** but, however, although. **Cause:** because, since. **Result:** so, as a result, therefore. **Example:** for example, such as.

Watch the grammar. **Although** and **because** join two parts of one sentence: “Although it is cheap, it is slow.” **However** and **therefore** start a new sentence and need a comma: “It is cheap. However, it is slow.”

You can also link with **this, these, they** and **such**: “Many people drive to work. **This** makes the air dirty.” Do not put a linker at the start of every sentence.`,
steps: [`Decide the relation: adding, contrast, cause, result or example.`, `Choose one linker for it.`, `Check the grammar: one sentence or two?`, `Use “this” or “these” for some links.`, `Read the paragraph aloud and remove any linker you do not need.`],
traps: [`“Although it is cheap, but it is slow.” Use only one of them.`, `“Because it was raining.” This is not a complete sentence.`, `Starting each sentence with Firstly, Moreover, Furthermore, In addition.`],
example: {label: `Model paragraph`, prompt: `One disadvantage of working from home`,
text: `Working from home can also make people lonely. In an office, workers chat at lunch and help each other with small problems. At home, however, they may not speak to anyone all day. This can be especially hard for new staff, because they have not made friends in the company yet. Although video calls help, they are usually about work, so they do not replace a real conversation.`,
think: `The linkers are also, however, because, although and so. “This” links a sentence to the whole idea before it. No sentence has two linkers for the same job.`},
practice: [
{text: `**Complete the sentences**

(1) “___ buses are cheap, many people prefer to drive.”

(2) “The course was expensive. ___, it helped me find a job.”

(3) “The park was closed ___ the heavy rain.”`, qs: [
[`Which word fits gap 1?`, `Although | It joins two contrasting parts in one sentence.`, `However | It cannot join two parts like this.`, `But | It goes between the two parts, not at the start.`, `Because | Cheap buses are not a reason to drive.`],
[`Which word fits gap 2?`, `However | It starts a new sentence, takes a comma and shows contrast.`, `Although | It cannot stand alone before a comma here.`, `Because | The next part is not a cause.`, `Such as | This introduces examples.`],
[`Which words fit gap 3?`, `because of | A noun phrase follows: “the heavy rain”.`, `because | This needs a subject and a verb after it.`, `so | This introduces a result.`, `although | This needs a subject and a verb, and the meaning is wrong.`]]},
{text: `**From a learner’s essay**

“Firstly, trains are fast. Moreover, trains are comfortable. Furthermore, trains are safe. In addition, trains are clean. Although trains are good, but tickets are expensive.”`, qs: [
[`What is the problem with the first four sentences?`, `There are too many linkers and no support | Every sentence starts the same way and explains nothing.`, `The linkers have the wrong meaning | They add points, which is correct here.`, `There are no linkers | There are four.`, `The sentences are too long | They are very short.`],
[`How do you correct the last sentence?`, `Take out “but” | “Although” already shows the contrast.`, `Take out “expensive” | The sentence would not be complete.`, `Change “Although” to “Because” | The meaning would be wrong.`, `Add “however” after “but” | There would be three contrast words.`],
[`Which version links the ideas best?`, `Trains are fast, so passengers arrive less tired. | The second part follows from the first.`, `Trains are fast. Moreover, fast. | This repeats the idea.`, `Trains are fast because passengers arrive less tired. | The cause and the result are in the wrong places.`, `Trains are fast. For example, tickets are expensive. | The price is not an example of speed.`]]}],
taskLabel: `One paragraph`, task: `Write one paragraph (60 to 80 words) about one disadvantage of living in a big city. Use three different linking words and “this” or “these” once.`,
check: [`Three different linkers, each with the right meaning`, `No “although… but”`, `“This” or “these” refers to something clear`]},

{id: 'e-end', band: 'B1', title: `Finish and check`,
seen: `The published marking guide mentions missing, unclear and repeated conclusions. The checklist is study advice.`,
learn: `A conclusion is **two or three sentences**. Give your main answer again in **new words**, then add one short final thought, such as advice or a look at the future. Do **not** add a new argument.

Then check your essay. Do not look for everything at once. Read it **once for each kind of mistake**, starting with the ones you make most often.

In one study of Vietnamese first-year students, the most common mistakes were **articles** (a, the), **sentence structure**, **plurals** (many problem**s**) and **agreement** (he work**s**). That makes a good first checklist.`,
steps: [`Read your introduction again and answer the question in new words.`, `Add one final thought. Then stop.`, `Check 1: does every verb agree with its subject?`, `Check 2: plurals and articles.`, `Check 3: does every sentence have a subject and a verb, and end with a full stop?`],
traps: [`Copying the introduction.`, `Adding a new reason in the last line.`, `Leaving no time to check.`],
example: {label: `Model conclusion`, prompt: `Some people think that children should not have mobile phones. To what extent do you agree?`,
text: `In conclusion, I think that phones are not necessary for young children, but they can be useful for teenagers who travel alone. Parents should decide when their child is ready, and they should agree on clear rules together.`,
think: `The first sentence answers the question again in new words. The second gives advice, not a new argument.`},
practice: [
{text: `**Three conclusions to an essay about the advantages and disadvantages of online classes**

**A:** “In conclusion, online classes save time, but they can be lonely. A mix of online and normal classes may be the best choice.”

**B:** “In conclusion, online classes are also bad for your back because students sit all day.”

**C:** “In conclusion, there are advantages and disadvantages.”`, qs: [
[`Which conclusion is best?`, `A | It sums up both sides and adds a final thought.`, `B | It adds a new argument.`, `C | It says nothing about what the advantages and disadvantages are.`, `B and C | Both have a clear problem.`],
[`What is wrong with B?`, `It gives a new idea | The point about sitting should be in the body.`, `It is too short | Length is not the main problem.`, `It has no linking phrase | It starts with “In conclusion”.`, `It is too friendly for an essay about education | The tone is fine.`],
[`How can C be improved?`, `Name the main advantage and disadvantage | Then the reader gets a real answer.`, `Remove “In conclusion” | The sentence would still be empty.`, `Add three new advantages | New ideas do not belong here.`, `Copy the first sentence of the introduction | A conclusion should use new words.`]]},
{text: `**Check this paragraph**

“Many **student** live far from school. They spend two hours on the bus every day. My brother **get** up at five o’clock. **Because the bus leaves early.** He is always tired in **class**.”`, qs: [
[`What is the correct form of “many student”?`, `many students | “Many” needs a plural noun.`, `many a students | “A” cannot go with a plural.`, `much students | “Much” is for things you cannot count.`, `many the student | The article is wrong, and the noun is still singular.`],
[`What is the correct form of “My brother get up”?`, `My brother gets up | The subject is “he”, so the verb takes -s.`, `My brother getting up | This is not a complete verb.`, `My brother are getting up | “Are” does not agree with “brother”.`, `My brother is get up | This mixes two forms.`],
[`How do you correct “Because the bus leaves early.”?`, `Join it to the sentence before | “My brother gets up at five o’clock because the bus leaves early.”`, `Add “so” at the end | It would still not be a sentence.`, `Change “leaves” to “leave” | This adds an agreement mistake.`, `Put a question mark at the end of it | It is not a question.`]]}],
taskLabel: `Conclusion and check`, task: `Write a conclusion (two or three sentences) for this essay question: “Many families now eat out instead of cooking at home. Discuss the advantages and disadvantages of this.” Then check it three times, once for each item in the list.`,
check: [`Main answer in new words, with no new argument`, `Verbs agree with their subjects`, `Plurals and articles are right`, `Every sentence is complete`]},

{id: 'e-advantages', band: 'B1', title: `Essay: advantages and disadvantages`,
seen: `One sample paper we found asks for this, with the words “strengths and weaknesses”.`,
learn: `You discuss **both sides**: one body paragraph for advantages and one for disadvantages. Keep them about the same length.

Read the instruction closely. “**Discuss** the advantages and disadvantages” does not ask which side wins, so a short, balanced conclusion is enough. “Do the advantages **outweigh** the disadvantages?” asks for a judgement, so you must say which side is stronger.

Useful phrases: **One clear advantage is that…, Another benefit is…, On the other hand, the main drawback is…, This can be a problem for…**`,
steps: [`Write one or two advantages and one or two disadvantages.`, `Keep those you can support with an example.`, `Body 1: advantages. Body 2: disadvantages, starting with “On the other hand,”.`, `Explain each one with a reason and an example.`, `Sum up both sides. Give your opinion if the question asks for it.`],
traps: [`Three long advantages and one short disadvantage.`, `A disadvantage that is only the opposite of your advantage.`, `Giving no judgement when the question says “outweigh”.`],
example: {label: `Model essay`, prompt: `Many young people leave their home town to study in a big city. Discuss the advantages and disadvantages of this.`,
text: `Every year, thousands of students move from small towns to large cities to go to university. This choice can open many doors, but it is not always easy.

One clear advantage is that big cities offer more opportunities. They usually have more universities, so students can choose a course that really suits them. It is also easier to find part-time work or training with a company. For example, a student of tourism in a large city can work in a hotel at weekends and learn skills that are difficult to practise in a small town. Another benefit is that young people become independent. They have to cook, clean and manage their own money, and these habits will help them for the rest of their lives.

On the other hand, the main drawback is the cost. Rent and food are much more expensive in a city, and many families have to work very hard to pay for them. Some students take so many jobs that they have little time to study. Living far from home can also be lonely. In the first months, new students often miss their parents and friends, and they may have nobody to talk to when they are ill or worried. This can affect both their health and their results.

In conclusion, moving to a big city gives students better choices and teaches them to look after themselves, but it can be expensive and lonely. Students who plan their budget and keep in touch with their families will find the change much easier.`,
think: `The two body paragraphs have two points each and are about the same length. “On the other hand” shows the turn. The question only says “discuss”, so the conclusion sums up both sides and adds advice.`},
practice: [
{text: `**Notes for an essay: the advantages and disadvantages of cycling to work**

(1) It is free after you buy the bike.

(2) It keeps you fit.

(3) It is dangerous on busy roads.

(4) You get wet when it rains.

(5) My bike is red.`, qs: [
[`Which notes belong in the second body paragraph?`, `3 and 4 | These are the disadvantages.`, `1 and 2 | These are the advantages.`, `2 and 3 | One is an advantage and one is a disadvantage.`, `4 and 5 | Note 5 is not a disadvantage.`],
[`Which note should be removed?`, `5 | The colour is not an advantage or a disadvantage.`, `1 | The cost is a useful point.`, `3 | Safety is a useful point.`, `4 | The weather is a useful point.`],
[`Which sentence develops note 1 best?`, `A rider spends nothing on petrol or parking. | It explains why cycling is cheap.`, `It is very, very cheap. | This repeats the point.`, `Bikes were invented a long time ago. | This does not support the point.`, `It is free, but it can also be quite dangerous. | This changes to another point.`]]},
{text: `**Two questions**

**A:** “Discuss the advantages and disadvantages of cashless payment.”

**B:** “Do the advantages of cashless payment outweigh the disadvantages?”`, qs: [
[`What does B need that A does not?`, `A judgement about which side is stronger | “Outweigh” asks you to compare them.`, `Both sides of the topic | Both questions need this.`, `An introduction | Every essay needs one.`, `Examples from your own life | They can help in both, but B does not ask for them.`],
[`Which conclusion fits B?`, `Overall, the benefits are greater, because paying is faster and safer. | It gives a judgement and a reason.`, `There are advantages and disadvantages. | There is no judgement.`, `Cashless payment is popular in many countries. | This does not answer the question.`, `Everybody has a different opinion about this topic, and that is normal. | This avoids the question.`],
[`Which phrase best starts the disadvantages paragraph?`, `On the other hand, | It tells the reader that the other side is coming.`, `For example, | This introduces an example.`, `As a result, | This introduces a result.`, `In the same way, | This says that the next idea is similar.`]]}],
task: `More and more people work from home. Discuss the advantages and disadvantages of this.`,
check: [`Both sides have about the same length`, `Each point has a reason or an example`, `The conclusion sums up both sides`, `At least 250 words`]},

{id: 'e-effects', band: 'B1', title: `Essay: effects`,
seen: `One sample paper we found asks for the effects of something on a community.`,
learn: `You explain **what happens because of** something. Do not explain why it started: that is causes, a different question.

Put the effects into **two groups**, one for each body paragraph. You can group them as **good and bad**, or by area: **people and money**, **health and study**, **the environment and daily life**.

Show the link between cause and effect: **As a result, … / This leads to… / This means that… / …, which makes it harder to…** Use **can** or **may** when something does not always happen: “This **can** cause stress.”

**Affect** is usually a verb (“Noise affects sleep”). **Effect** is usually a noun (“Noise has an effect on sleep”).`,
steps: [`Write down four or five effects quickly.`, `Put them into two groups and give each group a name.`, `Start each paragraph with the name of the group.`, `Explain the chain: what happens first, and what happens next.`, `End with the overall effect.`],
traps: [`Writing about causes.`, `A list of effects with no explanation.`, `Mixing up “affect” and “effect”.`],
example: {label: `Model essay`, prompt: `Social media is now part of daily life for most teenagers. Discuss the effects of social media on young people.`,
text: `Most teenagers today check social media many times a day. These websites and apps have changed how young people communicate, and they affect both their relationships and their health.

The first group of effects is on friendships. Social media makes it easy to stay in contact with people who live far away. For example, when my best friend moved to another province, we continued to share photos and messages every evening. Teenagers can also find groups that share their hobbies, such as drawing or chess, which is helpful for those who are shy at school. However, some young people spend so much time online that they talk less to the people around them. It is common to see a family at dinner where nobody is speaking because everyone is looking at a screen.

Social media also has an effect on health and study. Many teenagers use their phones late at night, so they do not sleep enough. This means that they feel tired in class and find it harder to concentrate. In addition, they often compare themselves with the perfect pictures that other people post. This can make them feel sad or worried about how they look, although those pictures do not show real life.

In conclusion, social media helps young people to make and keep friends, but it can harm their sleep, their studies and the way they see themselves. If teenagers set a time limit and put their phones away at night, they can enjoy the good effects and avoid many of the bad ones.`,
think: `The effects are in two groups: friendships, then health and study. “So”, “This means that” and “This can make them” show the chain from cause to effect. There is nothing about why social media became popular.`},
practice: [
{text: `**Ideas for the question “Discuss the effects of tourism on a small beach town”**

(1) Local people find jobs in hotels.

(2) Cheap flights bring more visitors.

(3) The beach gets dirty.

(4) Shops earn more money.

(5) There is more noise at night.`, qs: [
[`Which idea is a cause, not an effect?`, `2 | Cheap flights are a reason why tourists come.`, `1 | The jobs come because of tourism.`, `3 | The dirt comes because of tourism.`, `5 | The noise comes because of tourism.`],
[`Which two ideas make a good paragraph about money?`, `1 and 4 | Jobs and shop income are both about money.`, `3 and 5 | These are about the environment and daily life.`, `1 and 3 | One is about money and the other is about dirt.`, `4 and 5 | Noise is not about money.`],
[`Which sentence shows a chain of effects?`, `Shops earn more, so owners can hire more staff. | One effect leads to the next.`, `Shops earn more money and the beach is dirty. | These are two separate effects.`, `There are many shops in the town. | This is a fact with no effect.`, `Shops are good, and hotels are good, and tourists are good. | This is a list with no links.`]]},
{text: `**Complete the sentences**

(1) “Air pollution ___ children more than adults.”

(2) “Lack of sleep has a bad ___ on memory.”

(3) “Long working hours ___ lead to health problems.” (This is not true for everyone.)`, qs: [
[`Which word fits gap 1?`, `affects | You need a verb that agrees with “pollution”.`, `effects | This is a noun here.`, `affect | The subject is singular, so the verb needs -s.`, `effective | This is an adjective.`],
[`Which word fits gap 2?`, `effect | You need a noun after “a bad”.`, `affect | This is usually a verb.`, `affects | This is a verb.`, `effects | “A” cannot go with a plural noun.`],
[`Which word fits gap 3?`, `can | It shows that this is possible, not certain.`, `must | This is too strong.`, `never | This is the opposite.`, `are | This does not fit before “lead”.`]]}],
task: `In many towns, traditional markets are closing and supermarkets are opening. Discuss the effects of this on local people.`,
check: [`Effects, not causes`, `Two clear groups of effects`, `Each effect is explained`, `At least 250 words`]},

{id: 'e-opinion', band: 'B1', title: `Essay: your opinion`,
seen: `A university guide to the exam names the opinion essay. We did not see one in the two sample papers we found.`,
learn: `The question gives a statement and asks: “**To what extent do you agree or disagree?**” or “**What is your opinion?**”

Choose **one position** and keep it from the first paragraph to the last. You can agree, disagree or partly agree, but you must be clear. There is no right answer: the examiner marks your English and your reasons, not your opinion.

Give **two strong reasons**, one in each body paragraph. To sound fair, you can mention the other side in one sentence and answer it: “**Some people say that… However, …**”

Useful phrases: **I strongly agree that…, I partly agree because…, The main reason is…, For these reasons, I believe…**`,
steps: [`Write two reasons for each side, then choose the side with the better examples.`, `Give your position in the introduction.`, `Body 1: first reason and example. Body 2: second reason and example.`, `Mention the other side in one sentence, if it helps.`, `Repeat your position in new words at the end.`],
traps: [`Agreeing in the introduction and disagreeing in the conclusion.`, `“I agree and I disagree” with no explanation.`, `Writing “I think” in every sentence.`],
example: {label: `Model essay`, prompt: `Some people think that all students should do some volunteer work in their community. To what extent do you agree?`,
text: `In some schools, students must spend part of the year helping other people without being paid. I strongly agree with this idea, because volunteer work teaches useful skills and brings the community closer together.

The main reason is that volunteering teaches things that are hard to learn from books. When students help in a library or plant trees in a park, they have to work in a team, follow a plan and solve small problems. For example, a group from my school collected old clothes for families in the mountains last winter. We had to make posters, speak to shop owners and count hundreds of boxes. At first I was too shy to talk to strangers, but after two weeks I could do it easily. Skills like these are important in any job, and employers often ask about them in interviews.

Another reason is that volunteer work connects people of different ages. Many old people live alone, and a short visit from a student can change their day. The student also benefits, because older people have interesting stories and good advice. Some people say that students are too busy with exams to do this. However, two or three hours a month is a small amount of time, and a break from studying can help them to relax before they open their books again.

For these reasons, I believe that every student should do some volunteer work. Schools can make it easier by offering several choices, so that each student finds an activity that he or she enjoys.`,
think: `The position is in the introduction and again in the conclusion, in different words. Each body paragraph has one reason. The other side gets one sentence and is answered at once with “However”.`},
practice: [
{text: `**Question:** “Homework should be stopped in primary schools. To what extent do you agree?”

**A learner’s introduction:** “I agree that young children should not have homework, because they need time to play and rest.”`, qs: [
[`Which reason fits this position?`, `Children are tired after a full day at school. | It supports stopping homework.`, `Homework helps children to remember lessons. | This supports the other side.`, `Parents can see what children learn. | This supports the other side.`, `Secondary school students have a lot of exams each year. | The question is about primary schools.`],
[`Which conclusion fits this introduction?`, `For these reasons, I believe homework can wait until children are older. | It keeps the same position.`, `In conclusion, homework is necessary for everyone. | This changes the position.`, `In conclusion, I do not know. | There is no position.`, `In conclusion, schools are very important for children. | This does not answer the question.`],
[`Which sentence deals with the other side well?`, `Some parents worry about results. However, rested children learn faster. | It names the other view and answers it.`, `Some people disagree. They are wrong. | There is no reason.`, `Homework is good and it is also bad. | This is not clear.`, `Some parents say that homework is useful, and I think they are right. | This supports the other side.`]]},
{text: `**Three positions on the statement “Cars should not be allowed in city centres”**

**A:** “I partly agree: private cars should be stopped, but buses and ambulances must be allowed.”

**B:** “I agree and disagree.”

**C:** “Cars were invented more than a hundred years ago.”`, qs: [
[`Which position is clear?`, `A | It says what the writer accepts and what the writer does not.`, `B | It gives no explanation.`, `C | This is a fact, not a position.`, `B and C | Neither of them tells us what the writer thinks.`],
[`How can B be improved?`, `Say which part you agree with and why | “Partly agree” needs an explanation.`, `Write it twice | This does not make it clearer.`, `Add “strongly” | “I strongly agree and disagree” is still unclear.`, `Move it to the conclusion and leave the introduction empty | The reader needs the position early.`],
[`Which is the best second sentence after A?`, `This would make the air cleaner and still keep people safe. | It gives the reasons for the position.`, `I like cars very much. | This does not support the position.`, `Many cities are big. | This is a general fact.`, `However, I think that all vehicles should be allowed in the centre. | This changes the position.`]]}],
task: `Some people think that students should not use mobile phones at school. To what extent do you agree?`,
check: [`One position from start to finish`, `Two reasons, each with an example`, `The conclusion uses new words`, `At least 250 words`]},

{id: 'e-both', band: 'B1', title: `Essay: both views and your opinion`,
seen: `A university guide to the exam names the discussion essay. It was the most common type in the practice questions we counted.`,
learn: `The question gives **two views** and asks: “**Discuss both views and give your own opinion.**” That is **three jobs**: view A, view B and your opinion. Many learners forget the third.

Report the views as other people’s ideas: **Some people believe that…, They argue that…, Others think that…, In their view, …** Explain **why** each group thinks so, even if you do not agree.

Then make your own view stand out: **In my opinion, … / Personally, I agree with the second view because…** Say it in the introduction and again in the conclusion.`,
steps: [`Write the two views, with one reason and one example for each.`, `Choose the view you support.`, `Introduction: the topic, both views, your opinion.`, `Body 1: the view you do not support. Body 2: the view you support, and why.`, `Conclusion: both views in one sentence, then your opinion.`],
traps: [`Giving no opinion of your own.`, `Discussing only the view you like.`, `Writing “I think” for a view that is not yours.`],
example: {label: `Model essay`, prompt: `Some people prefer to read printed books. Others think that reading on a screen is better. Discuss both views and give your own opinion.`,
text: `People today can read the same story on paper or on a phone. Some readers love printed books, while others find screens more practical. In my opinion, both are useful, but printed books are better for reading with real attention.

Those who prefer screens often talk about convenience. They argue that one small device can hold hundreds of books, so it is perfect for people who travel or live in a small room. Electronic books are also often cheaper, and readers can make the letters bigger or look up a new word quickly. For example, my grandfather has weak eyes, and he started to read novels again only when my sister gave him a tablet.

On the other hand, many people still choose printed books. In their view, a book has no messages or games to interrupt the reader, which makes it easier to follow a long story. I agree with this view. When I read on my phone, I usually stop after a few minutes to answer a message, but I can read a paper book for an hour. Printed books are also easier to share. I often lend mine to friends, and we talk about them later over a cup of coffee. Finally, paper does not need electricity and does not tire the eyes as much before bedtime.

In conclusion, screens are light and convenient, and printed books help readers to concentrate. Personally, I use my phone for short articles, but for a good novel that I want to remember, I will always choose paper.`,
think: `Each view has its own paragraph with reasons and an example. “They argue that” and “In their view” show that these are other people’s ideas. The writer’s own opinion is in the introduction, in the second body paragraph and in the conclusion.`},
practice: [
{text: `**Question:** “Some parents give their children money for doing housework. Others think children should help for free. Discuss both views and give your own opinion.”

**A learner’s plan:** introduction; reasons for paying; reasons for helping for free; conclusion: “Both views have good points.”`, qs: [
[`What is missing from this plan?`, `The writer’s own opinion | The question asks for it.`, `The first view | “Reasons for paying” covers it.`, `The second view | “Reasons for helping for free” covers it.`, `A paragraph on the history of housework | The question does not ask for this.`],
[`Which sentence reports a view without agreeing with it?`, `Some parents believe that money teaches responsibility. | “Some parents believe” shows whose idea it is.`, `I think that money teaches responsibility. | This is the writer’s own view.`, `Money always teaches responsibility. | This sounds like a fact that the writer accepts.`, `It is clear to me that money teaches responsibility. | This is the writer’s own view.`],
[`Which sentence gives a clear opinion?`, `Personally, I think children should help for free because they live there too. | It gives a position and a reason.`, `Every family is different. | This avoids the question.`, `Some people pay and some people do not. | This only repeats the topic.`, `There are two views on this topic and both are very interesting to discuss. | There is no opinion here.`]]},
{text: `**From a learner’s essay**

“I think children should be paid. They learn to save. I think children should not be paid. Housework is a duty for everyone.”`, qs: [
[`What is confusing?`, `The writer seems to hold two opposite views | “I think” is used for both.`, `There are no reasons | Saving and duty are reasons.`, `The topic is not clear | The topic is clear.`, `The sentences are too long for the reader to follow | They are short.`],
[`How should the first sentence start?`, `Some people say that | Now it is another person’s view.`, `I am sure that | This is even more personal.`, `For example, | This sentence is not an example.`, `In conclusion, | This is not the end.`],
[`Which words best start the second view?`, `Others, however, believe that | It shows a new group and a contrast.`, `In addition, I think that | This adds an idea; it does not show contrast.`, `As a result, children | This shows a result.`, `In the same way, other people also believe that | This says that the views are similar.`]]}],
task: `Some people like to spend their holidays at home. Others think it is better to travel. Discuss both views and give your own opinion.`,
check: [`View A, view B and your own opinion`, `Each view has a reason`, `It is clear whose idea each one is`, `At least 250 words`]},

{id: 'e-solutions', band: 'B1', title: `Essay: problems, causes and solutions`,
seen: `A university guide to the exam names the problem-solution essay. We did not see one in the two sample papers we found.`,
learn: `Check which words the question uses. It may ask for **causes and solutions**, or for **problems and solutions**. A cause is why something happens. A problem is the harm that it does.

Body 1 explains two causes (or problems). Body 2 gives **one solution for each**, in the same order. A solution that matches nothing in body 1 looks like a new topic.

Make solutions practical: say **who** should do **what**, and **what will change**. “People should be better” is not a solution. “Schools could open their sports grounds in the evening” is.

Useful phrases: **One cause of this is…, To solve this, schools could…, If the city built…, more people would…**`,
steps: [`Circle “causes” or “problems” in the question.`, `Draw two columns and match each cause or problem with one solution.`, `Body 1: both causes or problems, explained.`, `Body 2: the solutions in the same order, with who, what and result.`, `End with the solution that you think matters most.`],
traps: [`Solutions that do not match the causes.`, `“The government should solve this problem”, with no action.`, `Spending the whole essay on causes and one line on solutions.`],
example: {label: `Model essay`, prompt: `Many children today do not get enough exercise. What are the causes of this, and what can be done?`,
text: `In many cities, children spend most of their day sitting down, first at school and then at home. This essay will look at two causes of this problem and suggest what schools, cities and parents can do.

One cause is that children have little free time and few safe places to play. After a full day of lessons, many of them go to extra classes in the evening. Even when they are free, the streets are full of traffic, and there may be no park near their home. Another cause is technology. Video games and short films are always available, and they feel easier than going outside. In my neighbourhood, for example, the small football field is often empty, because most of the boys are playing football on a screen instead.

There are practical ways to change this. To give children more space and time, schools could open their sports grounds after class, and cities could close a few quiet streets to cars on Sunday mornings. If children had a safe place close to home, many of them would use it. To reduce screen time, parents need to set clear limits, such as one hour of games a day. They should also join in. A child who cycles or swims with the family every weekend is more likely to enjoy sport than a child who is simply told to go outside.

In conclusion, children are less active because they lack time and space and because screens are so attractive. Everyone can help, but I believe that parents matter most, since children copy what they see at home.`,
think: `Cause 1 (time and space) matches solution 1 (sports grounds and closed streets). Cause 2 (technology) matches solution 2 (limits and family sport). Each solution says who should act and what will change.`},
practice: [
{text: `**Notes for the question “Many people throw away a lot of food. What are the causes, and what can be done?”**

**Causes:** (1) people buy too much at once; (2) they do not know how to keep food fresh.

**Solutions:** (a) write a shopping list; (b) build more roads; (c) print storage advice on packets.`, qs: [
[`Which solution matches cause 1?`, `a | With a list, people buy only what they need.`, `b | Roads have no link to buying too much.`, `c | This matches cause 2.`, `b and c | One does not fit at all, and the other matches cause 2.`],
[`Which solution should be removed?`, `b | It matches neither cause.`, `a | It matches cause 1.`, `c | It matches cause 2.`, `None of them | One solution does not fit the topic.`],
[`Which sentence makes solution c practical?`, `Food companies could print “keep in the fridge” in large letters. | It says who does what.`, `People should know more. | It does not say how.`, `Something must be done quickly. | There is no action here.`, `The government should solve this problem as soon as it can. | It does not say what the government should do.`]]},
{text: `**From a learner’s essay**

“One cause of traffic jams is that there are not enough buses. If the city ___ more buses, fewer people ___ by car.”`, qs: [
[`Which pair completes the sentence?`, `bought / would travel | The second conditional suggests an idea that is not real yet.`, `buys / would travelled | “Would travelled” is not a correct form.`, `would buy / travelled | “Would” goes in the other part of the sentence.`, `buying / travel | “Buying” is not a complete verb.`],
[`Which sentence best shows what would change?`, `The roads would be quieter at eight in the morning. | It gives a clear result of the solution.`, `Buses are large and often green. | This does not show a change.`, `The city has many problems. | This is too general.`, `There are not enough buses in the city at the moment. | This repeats the cause.`],
[`The question asks for problems, not causes. Which idea fits?`, `People arrive late for work. | This is harm that traffic jams do.`, `There are too many cars. | This is a cause.`, `The roads are narrow. | This is a cause.`, `Many families can now afford to buy a second car. | This is a cause.`]]}],
task: `Many rivers and beaches are full of rubbish. What are the causes of this, and what can be done?`,
check: [`Causes or problems, as the question asks`, `One solution for each cause`, `Each solution says who should do what`, `At least 250 words`]},

{id: 'w-complain', band: 'B2', title: `A firm but polite complaint`,
seen: `The B2 level description names formal letters that complain. The two sample papers we found ask only for letters to a friend.`,
learn: `A good complaint makes the reader **want to help you**. Give the facts, explain the harm, and say exactly what you would like to happen.

Be firm about the **problem** and polite to the **person**. “The room had not been cleaned” is a fact. “Your staff are lazy” is an attack, and it weakens your letter.

Keep one tone from start to end. Useful phrases: **I am writing to express my disappointment with…, This meant that…, I would therefore appreciate…, I trust that…**`,
steps: [`Opening: what you bought or used, when, and that you are not satisfied.`, `Body 1: the facts, in the order they happened.`, `Body 2: how the problem affected you.`, `Body 3: the exact result you want, and by when.`, `Closing: a polite line that expects an answer.`],
traps: [`Insults, capital letters and exclamation marks.`, `Describing the problem but never saying what you want.`, `Starting formally, then becoming angry and informal in the middle.`],
example: {label: `Model letter`, prompt: `You booked a weekend tour, but it was very different from the advertisement. Write a letter to the manager of the tour company. Describe what went wrong, explain how it affected you, and say what you would like the company to do.`,
text: `Dear Sir or Madam,

I am writing to express my disappointment with the two-day lake tour that I took with your company on 14 and 15 June.

Your advertisement promised a group of no more than twelve people and an English-speaking guide. In fact, there were twenty-six of us in one small bus, and the guide, although friendly, could not answer our questions in English. In addition, the boat trip on the second day was cancelled without any explanation.

This meant that my parents, who were visiting me from abroad, understood very little and missed the part of the tour that they had been looking forward to most.

I appreciate that plans sometimes have to change. However, we paid the full price for services that we did not receive. I would therefore be grateful if you could refund the cost of the boat trip and half of the remaining price by the end of this month.

I trust that you will look into this matter, and I look forward to your reply.

Yours faithfully,`,
think: `Each claim is a fact the company can check: twelve people against twenty-six, and a cancelled trip. “Although friendly” and “I appreciate that” keep the letter fair, while the refund request is exact and has a date.`},
practice: [
{text: `**From a complaint to a gym**

(1) I joined your gym in March because your website promised free classes every evening. (2) Since April, there have been only two classes a week. (3) Your manager obviously doesn’t care about anyone. (4) As I work during the day, I can no longer attend any of them. (5) Please do something about it.`, qs: [
[`Which sentence should be removed?`, `Sentence 3 | It attacks a person and gives no fact.`, `Sentence 1 | It shows what was promised.`, `Sentence 2 | This is the main fact.`, `Sentence 4 | It explains how the problem affects the writer.`],
[`Which sentence is the best replacement for sentence 5?`, `I would like a refund for April and May. | The reader knows exactly what to do.`, `I hope that things will get better at some time in the future. | It asks for nothing clear.`, `You must pay me back right now or you will be sorry. | A threat makes the reader less willing to help.`, `I am very, very unhappy about everything. | It gives a feeling, not a result.`],
[`What does sentence 4 add?`, `The effect on the writer | It shows why the change matters.`, `A new complaint about a different service | It is still about the same classes.`, `A polite way to end the letter | The letter has not ended yet.`, `The result the writer wants | Sentence 5 should do this.`]]},
{text: `**Four ways to say the same thing**

**A:** Your delivery was a joke.

**B:** The parcel arrived nine days later than the date you had confirmed.

**C:** The parcel was maybe a bit late, but it’s OK.

**D:** I demand to know why you people can never deliver anything on time.`, qs: [
[`Which sentence is firm and polite?`, `B | It gives an exact fact and attacks nobody.`, `A | It is an insult and gives no detail.`, `C | It is so weak that the company need not act.`, `D | “You people” and “never” are rude and not exact.`],
[`Which sentence could follow B?`, `As a result, I had no gift to give on the day. | It explains the harm in the same calm tone.`, `So thanks a lot for ruining everything! | The tone changes completely.`, `Nine days is more than one week, as everyone knows. | It adds no useful information.`, `Anyway, how are you and your family these days? | This belongs in a letter to a friend.`],
[`Which closing line fits this letter?`, `I look forward to hearing how you will resolve this. | It is polite and expects an answer.`, `Sorry to bother you with my small problem. | It makes the complaint look unimportant.`, `Write back soon, and don’t forget to send me some photos! | This is for a friend.`, `This is your last chance. | It is a threat.`]]}],
task: `You took a six-week online English course, but the lessons were often cancelled and the teacher changed three times. Write a letter to the director of the school. Describe the problems, explain how they affected your study, and say what you would like the school to do.`,
check: [`Facts, effect and the result you want`, `No attack on a person`, `The same formal tone from start to end`, `At least 120 words`]},

{id: 'w-apply', band: 'B2', title: `Apply for a job or a place`,
seen: `The B2 level description names formal letters that apply for something. We found none in the two sample papers.`,
learn: `An application answers one question in the reader’s mind: **why should we choose you?** Every paragraph should help the reader say yes.

Do not only list your qualities. Anyone can write “I am hard-working”. Give **proof**: what you did, for how long, and what came of it. Then **connect it to the job**.

Useful phrases: **I am writing to apply for…, For the past two years, I have been…, This experience has taught me to…, I would welcome the opportunity to…**`,
steps: [`Opening: what you are applying for and where you saw it.`, `Body 1: your experience, with proof.`, `Body 2: why this job or place interests you.`, `Say when you are free for an interview, then close politely.`],
traps: [`A list of adjectives with no example.`, `Writing only about what you will get from the job.`, `Starting every sentence with “I”.`],
example: {label: `Model letter`, prompt: `A local museum is looking for weekend guides for foreign visitors. Write a letter to the manager, Ms Carter, to apply for the job. Describe your experience, explain why you are interested, and say when you could start.`,
text: `Dear Ms Carter,

I am writing to apply for the position of weekend guide, which I saw advertised on your website last week.

I am a second-year history student, and for the past eighteen months I have been leading free walking tours for a student club. Our groups come from many countries, so I have learnt to speak clearly, to adapt my stories to different ages, and to stay calm when plans change. After one rainy tour, which I moved indoors at five minutes’ notice, two visitors wrote to thank the club.

What attracts me most to your museum is its collection of everyday objects. Visitors often tell me that they want to know how ordinary people lived, and I would love to help them discover this through the things that families really used.

I am free every Saturday and Sunday and could start from the first week of October. I would welcome the opportunity to discuss the position with you in person.

Yours sincerely,`,
think: `The writer never says “I am calm and friendly”. The rainy tour proves it. The third paragraph is about this museum and its visitors, so the letter could not be sent unchanged to another employer.`},
practice: [
{text: `**Two candidates for a job in a children’s library**

**A:** I am patient, creative, responsible and friendly. I am also good with people and I love children very much.

**B:** Last summer I read stories to groups of fifteen children twice a week. When they became restless, I let them act out the next scene, and most of them came back every time.`, qs: [
[`Why is B stronger?`, `It proves the qualities with an event | The reader can see that the writer is patient and creative.`, `It uses more adjectives to describe the writer than A does | A has more adjectives.`, `It is more formal than A | Both have a neutral style.`, `It says that the writer loves children | A says this.`],
[`Which sentence best connects B to the job?`, `I would like to bring this approach to your Saturday story hour. | It links the experience to the reader’s needs.`, `It was a very hot summer, and the room had no air conditioning. | It does not help the reader to choose.`, `I hope the salary is good. | It is only about what the writer will get.`, `Children are the future of every country in the world. | It is a general idea about children, not about this job.`],
[`How could A improve?`, `Keep one quality and add proof | One example is worth more than six adjectives.`, `Add “very” before each adjective in the list | The list would still prove nothing.`, `Add four more qualities to show a wider range | The reader wants proof, not more words.`, `Remove the word “also” | This changes almost nothing.`]]},
{text: `**From an application for a summer course**

“I saw your course on the internet. I want to join it because it is free. I ___ English for six years, and last year I ___ a small reading club at my school.”`, qs: [
[`Which pair of verbs is right?`, `have been studying / started | The first action continues now; the second is finished, with “last year”.`, `am studying / have started | “For six years” needs the present perfect, and “last year” needs the past simple.`, `studied / have started | “Last year” cannot go with “have started”.`, `have been studying / was starting | The club was started once; the action was not in progress.`],
[`Which reason should replace “because it is free”?`, `because its writing classes match my plan to study abroad | It shows a serious reason that fits this course.`, `because my mother told me to apply for it before the end of the month | It suggests that the writer is not interested.`, `because I have nothing else to do in the summer holidays this year | It makes the course sound unimportant.`, `because it is cheap | The problem is the same.`],
[`Which opening is best for this letter?`, `I am writing to apply for a place on your summer writing course. | The purpose is clear at once.`, `Hi! Is the course still open? I really hope so! | This is a message to a friend.`, `My name is a secret, but I am a student who likes courses. | It wastes the first line.`, `Courses are very important for young people in modern life today. | This is how an essay starts, not a letter.`]]}],
task: `An international charity is looking for volunteers to teach computer skills to older people for one month. Write a letter to Mr Evans, the organiser, to apply. Describe your skills and experience, explain why you want to take part, and ask one question about the work.`,
check: [`Each quality has proof`, `One reason that fits this job or place only`, `Not every sentence starts with “I”`, `At least 120 words`]},

{id: 'w-respond', band: 'B2', title: `Respond to someone’s news and views`,
seen: `The B2 level description asks you to respond to other people’s views. A letter to a friend is the type in both sample papers we found.`,
learn: `At B1 you answer the questions in the letter. At B2 you also **react to what the other person thinks or feels**. This makes your letter a real reply, not a list of answers.

Show that you read their message: name one thing they said, then give your view. If you do not agree, **agree with a part first**: “I see what you mean about the cost, but…”

Useful phrases: **I was sorry to hear that…, You’re right that…, though I’m not so sure about…, Have you thought about…?, If I were in your shoes, I’d…**`,
steps: [`Underline every question, view and feeling in the message.`, `Start with a reaction to the news.`, `Answer each question in its own place.`, `Choose one view and respond to it: agree, or agree in part and say why.`],
traps: [`Ignoring bad news and going straight to the answers.`, `“I disagree with you.” with nothing to soften it.`, `Copying whole sentences from the message.`],
example: {label: `Model letter`, prompt: `Read part of an email from your friend Daniel. “I’ve been offered a better-paid job in another city, but I’d have to leave my band. My sister says money matters more at our age. What do you think? And would you visit me if I moved?” Write a reply to Daniel.`,
text: `Hi Daniel,

Congratulations on the job offer! I know how long you’ve been looking for something better, so it must feel great to be wanted. I can also imagine how hard it would be to say goodbye to the band.

Your sister has a point about money. A good salary now would help you to save, and you wouldn’t have to borrow your brother’s car every weekend. I’m not so sure that it matters more than everything else, though. You’ve told me many times that playing on Friday nights is what keeps you going.

Have you thought about asking the company whether you could work from home on Fridays? That way, you could take the train back and still play twice a month. If they said no, I’d probably accept the job anyway and look for musicians in the new city.

And of course I’d visit you! Just make sure you have a comfortable sofa.

Let me know what you decide.

Take care,`,
think: `The reply reacts to good news and to the sad part. It agrees with the sister in part (“has a point”), then gives another view with a reason from Daniel’s own life. Both questions are answered, and nothing is copied.`},
practice: [
{text: `**From a friend’s email**

“I failed my driving test again yesterday. I think I’m just too old to learn. Should I give up? By the way, do you still have that book about gardening?”

**A reply:** “Hi Sam, yes, I still have the book. You shouldn’t give up. See you!”`, qs: [
[`What does the reply miss?`, `A reaction to how Sam feels | Sam is disappointed, and the reply says nothing about it.`, `An answer to the question about the gardening book | “I still have the book” answers it.`, `An answer to “Should I give up?” | “You shouldn’t give up” answers it.`, `A formal sign-off | Sam is a friend, so none is needed.`],
[`Which sentence responds best to “I’m just too old to learn”?`, `I know it feels that way, but my aunt passed at sixty. | It accepts the feeling, then gives a reason to think again.`, `That is wrong. | It is too direct for a sad friend.`, `Yes, people do become slower at learning as they get older, and nothing can be done. | It makes the friend feel worse.`, `How old are you exactly, and when did you start? | It does not respond to the view.`],
[`Where should the answer about the book go?`, `Near the end, after the driving test | The more important and emotional news comes first.`, `In the very first line, before anything else in the reply | It would look as if the writer did not care about the test.`, `In the middle of the advice | It would break the advice into two parts.`, `Nowhere | Sam asked a question, so it needs an answer.`]]},
{text: `**Four replies to “Everyone should stop eating meat, don’t you agree?”**

**A:** No, I don’t.

**B:** You’re right that we eat too much of it, though I think eating less would be a more realistic goal.

**C:** Everyone should stop eating meat, yes, everyone should stop eating meat.

**D:** Interesting! Anyway, what are you doing on Sunday?`, qs: [
[`Which reply agrees in part and gives a view?`, `B | It accepts one idea, then adds a different one.`, `A | It disagrees with no reason.`, `C | It only repeats the friend’s words.`, `D | It avoids the question.`],
[`Which sentence could come after B?`, `I’ve started with two days a week, and it’s easier than I expected. | It supports the view with experience.`, `I therefore request that you consider this matter at your earliest convenience. | It is far too formal for a friend.`, `Meat is food from animals. | It adds nothing that the friend does not know.`, `So you are wrong, and I am right about this. | It destroys the friendly tone.`],
[`Which words soften a disagreement best?`, `I see your point, but… | They show respect before the other view.`, `You are completely mistaken, because… | They attack the other person’s idea.`, `As everybody already knows, … | They make the friend look foolish.`, `In conclusion, … | They end an essay.`]]}],
task: `Read part of an email from your friend Maya. “I’m thinking of leaving university to open a small café with my cousin. My parents are really upset about it. Do you think I’m making a mistake? And is there anything you’d never give up for a dream?” Write a reply to Maya.`,
check: [`Both questions are answered`, `You react to one feeling and one view`, `No sentence is copied from the message`, `At least 120 words`]},

{id: 'w-review', band: 'B2', title: `Describe and judge: a review in an email`,
seen: `The B2 level description asks for reviews of a film, a book or a play. We found no review in the sample papers, so this lesson puts one inside an email.`,
learn: `A review is not a summary. The reader wants to know **whether it is worth their time**, so give a clear judgement and support it.

Tell only enough of the story to understand your opinion, in the **present simple**: “The film follows two brothers who…”. Do not give away the ending.

Judge **two features**, such as the acting, the story or the music, and give one detail as evidence for each. A weak point makes your praise easier to believe.`,
steps: [`Say what it is and give your judgement early.`, `Give the story in two sentences, without the ending.`, `Judge two features, with one detail for each.`, `Name one weak point.`, `Say who would enjoy it.`],
traps: [`Telling the whole story from beginning to end.`, `“It is very interesting and very good.” with no detail.`, `Mixing past and present when you tell the story.`],
example: {label: `Model letter`, prompt: `Your friend Lucy wants to see something good this weekend. Write an email to her about a film or a play you have seen. Describe it, give your opinion, and say whether she should see it.`,
text: `Hi Lucy,

You asked for something good for the weekend, and I think I’ve found it. Last night I saw a play called “The Last Ferry”, and it is easily the best thing I’ve seen this year.

It tells the story of a boatman whose job will disappear when a new bridge opens. On his final night he takes only four passengers across the river, and each of them has a reason for not wanting to arrive.

What makes it special is the acting. The old boatman hardly speaks for the first ten minutes, yet you understand everything from the way he touches the boat. The stage design is just as clever: there is no water at all, only blue light that moves slowly over the floor.

My one complaint is that the second half is a little long, and one of the songs could easily be cut.

Still, if you like quiet stories about real people, don’t miss it. Shall I book you a ticket?

Love,`,
think: `The judgement comes in the first paragraph. The story takes two sentences and hides the ending. Acting and stage design each have one detail you can picture, and the small complaint makes the praise sound honest.`},
practice: [
{text: `**From a learner’s review**

(1) The book is about a girl who finds an old radio. (2) She turned it on and hears a voice from 1950. (3) The book is very good and very interesting. (4) In the end, she discovers that the voice is her grandmother.`, qs: [
[`What is wrong in sentence 2?`, `The tenses are mixed | “Turned” is past and “hears” is present.`, `The sentence is too short for a review at this level | Its length is fine.`, `The year should be written in words | Numbers are fine for years.`, `“A voice” should be “the voice” | This is the first mention, so “a” is right.`],
[`Which sentence should the writer take out?`, `Sentence 4 | It gives away the ending.`, `Sentence 1 | It tells the reader what the book is about.`, `Sentence 2 | It is useful after the tense is corrected.`, `Sentences 1 and 2 | The reader would then know nothing about the story.`],
[`Which sentence is the best replacement for sentence 3?`, `The short radio messages kept me reading past midnight. | It names a feature and shows its effect.`, `The book is extremely good and really very interesting indeed. | It is longer but still has no detail.`, `Everyone in the world will certainly love this book. | Nobody can promise this.`, `The book has 212 pages and a blue cover. | These are facts, not a judgement.`]]},
{text: `**From an email about a restaurant**

“The food at Green Table is excellent. The grilled fish, ___ with lemon leaves, was the best I have ever tasted. The service, ___, is slow: we waited forty minutes for our drinks.”`, qs: [
[`Which word fits the first gap?`, `served | It is a short form of “which was served”.`, `serving | The fish does not serve anything.`, `serves | The sentence already has a main verb, “was”.`, `was served | The sentence would then have two main verbs.`],
[`Which word fits the second gap?`, `however | The praise turns into a weak point.`, `therefore | Slow service is not a result of good food.`, `moreover | The next idea is a contrast, not a further advantage.`, `for example | Service is not an example of food.`],
[`Which sentence ends the review best?`, `Go when you are hungry for good fish but not in a hurry. | It tells the reader who would enjoy the place.`, `In conclusion, restaurants have both advantages and disadvantages for society. | This belongs in an essay.`, `I had fish, and my friend had soup. | It gives no judgement.`, `The restaurant is in a street near a school and a bank. | The address does not finish a review.`]]}],
task: `Your friend Oliver is looking for a good book or film for a long journey. Write an email to him about one that you have enjoyed. Say what it is about, judge two features of it, and say whether you think he would like it.`,
check: [`A clear judgement near the start`, `Two features, each with a detail`, `The ending stays secret`, `At least 120 words`]},

{id: 'e-develop', band: 'B2', title: `Develop every point`,
seen: `The published marking guide gives more credit when every point is developed. The four-step paragraph is study advice.`,
learn: `Many essays stop at B1 because they **list** ideas. A B2 paragraph takes **one** idea and goes deeper: **point, reason, example, result**.

After each sentence, ask “**Why?**”, “**Such as?**” or “**So what?**” Your next sentence should answer one of these.

Use two kinds of support in a paragraph, for example a reason and a real case. Two examples that show the same thing count as one.`,
steps: [`Write the point in one sentence.`, `Explain why it is true.`, `Give one specific example: a person, a place, a situation.`, `Say what follows from it, and link it to the question.`],
traps: [`Firstly, secondly, thirdly: three points in three lines.`, `An example that repeats the point in other words.`, `Ending the paragraph on the example, with no link to the question.`],
example: {label: `Model paragraph`, prompt: `Write one body paragraph for this question: “Should secondary schools teach students how to manage money?”`,
text: `Lessons about money would protect young people from expensive mistakes. At eighteen, many of them receive their first salary or bank card, yet nobody has explained to them how interest works or why a small monthly payment can hide a high price. My cousin, for instance, bought a phone on a two-year plan because each payment looked tiny, and only later did she realise that she had paid almost twice its value. A few lessons on comparing prices and reading a contract would have saved her a month’s wages. Schools that teach these skills therefore give students something they will use every week of their adult lives.`,
think: `Sentence 1 is the point. Sentence 2 gives the reason. Sentence 3 is a real case. Sentences 4 and 5 show the result and go back to the question about schools. There is only one idea, but it fills the paragraph.`},
practice: [
{text: `**Two paragraphs on “Should cities build more parks?”**

**A:** Firstly, parks are beautiful. Secondly, parks are good for health. Thirdly, parks are fun for children. Finally, parks have trees.

**B:** Parks help people who live in small flats. With no garden of their own, they need somewhere to sit, walk and meet others. In my district, the only park is full of older people every morning, and many say it is the one time of day they talk to anyone.`, qs: [
[`What is the main weakness of A?`, `It lists points without developing any | Each idea gets one short line.`, `It has no linking words at all between its sentences | It has four: firstly, secondly, thirdly and finally.`, `It is off the topic | All the points are about parks.`, `It has too many long and difficult sentences for the reader | The sentences are very short.`],
[`Which two kinds of support does B use?`, `A reason and a real case | “With no garden” is the reason; the district park is the case.`, `Two numbers from an official report | There are no numbers.`, `A quotation and a definition | There is no definition.`, `Three separate examples from three different cities | There is only one place.`],
[`Which sentence would finish B best?`, `New parks would therefore reduce loneliness as well as improve health. | It shows the result and answers the question.`, `Another advantage of parks is that they attract tourists. | It starts a new point.`, `The park opens at five o’clock in the morning. | It is a detail that leads nowhere.`, `For example, some people in my district live in small flats. | It repeats the first sentence.`]]},
{text: `**A point to develop:** “Learning to cook makes students more independent.”`, qs: [
[`Which sentence answers “Why?”`, `They no longer depend on others for a basic daily need. | It explains the point.`, `Cooking is independent, and independence is cooking. | The words go round in a circle.`, `Many famous cooks have their own programmes on television. | It does not explain independence.`, `Some students cannot cook. | It is a fact, not a reason.`],
[`Which sentence answers “Such as?” best?`, `My brother cooked through his first year away and never had to ask for money. | It is one specific person and situation.`, `For example, students who can cook are more independent than others. | It repeats the point.`, `For example, rice. | It names a food but shows nothing.`, `For example, there are many different kinds of food in many different countries. | It is too general and off the point.`],
[`Which sentence answers “So what?”`, `This confidence often spreads to other parts of life. | It shows what follows from the point.`, `Cooking can be difficult at first for some young people. | It goes back to a problem, not forward to a result.`, `Secondly, cooking is cheap. | It is a new point.`, `That is why I have written about cooking in this paragraph. | It talks about the essay, not the idea.`]]}],
taskLabel: `A short exercise: one paragraph`, task: `Write one body paragraph of about 100 words for this question: “Should young people do volunteer work before they start their first job?” Use one point only.`,
check: [`One point only`, `A reason and a specific example`, `The last sentence goes back to the question`]},

{id: 'e-counter', band: 'B2', title: `Essay: answer the other side`,
seen: `The B2 level description asks for reasons for and against a view. A university guide to the exam names the opinion essay.`,
learn: `An opinion essay is stronger when you **face the best argument against you**. First state it fairly, then reply to it.

You can reply in two ways. Show that the argument is **not always true**, or accept it and show that something else **matters more**.

Useful phrases: **Critics argue that…, It is true that…, However, this overlooks…, Even so, …, While this may be the case for…, …**`,
steps: [`Decide your position and write it in one sentence.`, `Find two reasons for it.`, `Write down the best argument against you.`, `Body 1: your reasons. Body 2: the other side, then your reply.`, `Conclusion: your position again, in new words.`],
traps: [`Choosing a silly argument because it is easy to answer.`, `Stating the other side so well that you seem to change your mind.`, `Forgetting to reply after “Critics argue that…”.`],
example: {label: `Model essay`, prompt: `Some people say that university students should be free to choose whether they go to lectures. To what extent do you agree?`,
text: `In many universities, teachers still check who is present at every lecture. Although this practice has good intentions, I largely agree that adult students should decide for themselves, as long as practical classes remain compulsory.

The main reason is that students learn in different ways. Some understand a subject best by listening, while others need to read slowly and take notes. If a lecture simply repeats the textbook, two quiet hours in the library may be more useful than two hours in a crowded hall. Freedom also prepares students for work. An employee is judged by results, not by sitting in a chair, and a student who has learnt to plan a week without being watched will find this change much easier.

Critics argue that without rules, many first-year students would stay in bed and fail. It is true that some would make poor choices at the beginning. However, this overlooks what really brings people to class. When a lecturer uses discussion, real cases and questions, the room is full whether names are checked or not. Forcing students to attend hides the problem of dull teaching instead of solving it. Students who fall behind can also be noticed in other ways, for example through a short test every month.

Practical classes are a different matter. Nobody can learn to use laboratory equipment from a friend’s notes, and group work suffers when members are missing.

In short, universities should treat lectures as an opportunity and not as a duty. A few students may misuse this freedom, but most will gain a habit of responsibility that no attendance list can teach.`,
think: `The position appears in the introduction and never changes. “Critics argue that” states a serious objection, “It is true that” accepts part of it, and “However, this overlooks” replies. The limit about practical classes makes “largely agree” exact.`},
practice: [
{text: `**Position:** “Shops should stop giving free plastic bags.”

**A:** Some people simply hate the environment.

**B:** Critics argue that poorer families would have to pay more.

**C:** Some people like the colour of plastic bags.

**D:** Plastic bags stay in the sea for many years.`, qs: [
[`Which sentence is the best argument to answer?`, `B | It is serious, and many readers may think it.`, `A | It is an attack, not an argument.`, `C | It is too weak to be worth answering.`, `D | It supports the writer’s position.`],
[`Which reply to B accepts it but shows that something else matters more?`, `The cost is real, but a strong bag lasts for years and is cheaper in the end. | It agrees first, then gives a bigger benefit.`, `That is not true. | It gives no reason.`, `Poorer families are right, so bags should stay free. | The writer has changed sides.`, `Poorer families should try to earn more money if they want to shop. | It is unkind and avoids the argument.`],
[`Which phrase best starts the reply?`, `Even so, | It accepts the last idea and turns against it.`, `In addition, | It would add to the critics’ side.`, `For instance, | A reply is not an example.`, `As a consequence, | A reply is not a result.`]]},
{text: `**From a learner’s essay**

“I completely agree that homework should be banned. … Opponents claim that homework builds good habits. This is a very important point, and children without homework will become lazy and fail. In conclusion, homework should be banned.”`, qs: [
[`What is the problem?`, `The writer supports the other side and never replies | The reader no longer knows what the writer thinks.`, `There is no conclusion at the end of the essay | “In conclusion” is there.`, `The other side is not mentioned | “Opponents claim” mentions it.`, `The writer does not give a position in the first sentence | “I completely agree” is a position.`],
[`Which sentence should replace “This is a very important point…”?`, `Habits, however, can also be built through sport and music. | It shows that the argument is not always true.`, `They are absolutely right about this, and nobody can deny it. | It gives up the writer’s position.`, `Homework is work that is done at home. | It only defines the word.`, `Opponents always claim things like this, and they are always wrong. | It attacks people and gives no reason.`],
[`The writer thinks small children should have no homework, but older ones may have some. Which opening is exact?`, `I agree to some extent, but only for younger children. | The limit matches the writer’s view.`, `I completely agree that homework should be banned in every school. | “Completely” and “every” are too strong.`, `I have no opinion on homework. | The writer does have one.`, `I strongly disagree that homework should ever be banned. | The writer does want a ban for small children.`]]}],
task: `Some people believe that children should not have a smartphone before the age of sixteen. To what extent do you agree?`,
check: [`The same position in the introduction and the conclusion`, `The other side’s best argument, then your reply`, `Every point has a reason or an example`, `At least 250 words`]},

{id: 'e-weigh', band: 'B2', title: `Essay: weigh different solutions`,
seen: `The B2 level description asks you to weigh different solutions to a problem. A university guide to the exam names the problem-solution essay.`,
learn: `At B1 you match each cause with a solution. At B2 you also **compare** the solutions: which works better, faster, or for more people?

For each solution, give **one strength and one limit**. Judge them all with the same measure, such as cost, time or fairness. Then choose, and say why.

Useful phrases: **The most obvious answer is to…, While this would…, it does little to…, A more effective approach would be to…, far more…than…, In the long term, …**`,
steps: [`State the problem and why it matters.`, `Choose two possible solutions.`, `Give each one a strength and a limit.`, `Compare them by the same measure.`, `Choose one, or say how they work together.`],
traps: [`Five solutions in one paragraph, none of them judged.`, `Comparing one by cost and the other by speed.`, `Writing that both are good, and choosing nothing.`],
example: {label: `Model essay`, prompt: `In many cities, the air is becoming dangerous to breathe. What measures could be taken, and which would be the most effective?`,
text: `On many mornings, the buildings at the end of my street disappear behind grey air. Traffic is one of the main causes in large cities, so most proposals try to reduce it. Two of them deserve attention: limiting private vehicles and improving public transport.

The most obvious answer is to keep older cars and motorbikes out of the city centre. A rule like this can start within months, and the difference on the worst days might be felt quickly. Its weakness is that it is unfair. People who drive old vehicles are often those who cannot afford new ones, and many of them need a motorbike to earn a living. If they have no other way to travel, they will either lose income or break the rule.

Better public transport works more slowly, and it costs far more. New bus lanes and train lines need years of planning, and passengers will not trust them until they are frequent and clean. Nevertheless, this approach deals with the reason why people drive in the first place. Once a bus becomes faster than a motorbike in heavy traffic, many people will change without being forced. It also helps those who have the least money, while a ban hurts them most.

If I had to choose one measure, it would therefore be public transport, because its effects last and are shared fairly. A ban on older vehicles should not be forgotten, but it should come second, after people have been given a real alternative.

In conclusion, strict rules can bring quick relief, whereas good transport can bring lasting change. Cities that want clean air should build the alternative first and introduce the limits later.`,
think: `Both solutions are judged by the same measures: speed, cost and fairness. Each has a strength and a limit. “Therefore” leads to a clear choice, and the last paragraph puts the two in order instead of repeating the essay.`},
practice: [
{text: `**Problem:** Students sleep too little before exams.

**Solution 1:** Schools start one hour later. It helps everyone at once, but parents’ working hours make it difficult.

**Solution 2:** Schools teach students to plan their revision. It is cheap and easy to organise, but it depends on each student.`, qs: [
[`Which sentence compares the two by the same measure?`, `A later start would reach more students than planning lessons would. | Both are judged by how many students they help.`, `A later start is difficult, and planning lessons are cheap. | One is judged by difficulty and the other by cost.`, `Students need sleep, and both solutions are about students and their sleep. | It does not compare anything.`, `Planning is useful. | Only one solution is mentioned.`],
[`Which sentence gives the limit of solution 2?`, `It does little for students who never follow a plan. | It shows where the solution stops working.`, `It can be taught in one week with no extra money. | This is a strength.`, `Many students sleep fewer than six hours before an exam. | This is the problem, not a limit of the solution.`, `It is a solution for schools. | It says nothing about the limit.`],
[`Which conclusion weighs the solutions?`, `Planning lessons should come first, as they can begin tomorrow. | It chooses and gives the reason.`, `Both solutions are good, and schools can do many things. | It makes no choice.`, `There are many problems in schools today, and sleep is one of them. | It goes back to the problem.`, `A third idea would be to give students free beds and coffee at school. | It adds a new idea at the end.`]]},
{text: `**From a learner’s essay**

“Higher prices would reduce water use quickly. ___ this would affect rich families very little, it would be a serious problem for poor ones. Repairing old pipes is ___ expensive, but it saves water without hurting anyone.”`, qs: [
[`Which word fits the first gap?`, `While | It joins two contrasting facts in one sentence.`, `Despite | “Despite” needs a noun or -ing, not a full clause.`, `However | “However” cannot join two clauses with only a comma.`, `Because | The first fact is not the reason for the second.`],
[`Which words fit the second gap?`, `far more | They make a strong comparison with a long adjective.`, `very more | “Very” does not go with “more”.`, `much expensive | This leaves out “more”.`, `the most | “The most” needs a group of three or more.`],
[`By which measure does the writer compare the solutions most clearly?`, `Fairness | One hurts poor families, and the other hurts nobody.`, `Popularity with voters | Nothing is said about what people like.`, `The number of workers that each one needs | Workers are not mentioned.`, `Beauty | It has nothing to do with the text.`]]}],
task: `Many young people who leave school cannot find a job. What could be done to help them, and which measure would be the most effective?`,
check: [`Two solutions, each with a strength and a limit`, `Both are judged by the same measure`, `A clear choice, with a reason`, `At least 250 words`]},

{id: 'e-vary', band: 'B2', title: `Say it another way`,
seen: `The published marking guide looks at the range and accuracy of your vocabulary. The methods here are study advice.`,
learn: `Repeating one key word makes an essay sound simple, but a **wrong synonym is worse** than a repeated word. You have three safe ways to vary your language.

**Change the form:** pollute, pollution, polluted. **Use “this” with a general noun:** this problem, this trend, such habits. **Change the structure:** “Prices rose sharply” becomes “There was a sharp rise in prices”.

Learn words in **pairs**, not alone: raise awareness, take responsibility, have an effect on, a heavy workload. A right pair shows more skill than a rare word.`,
steps: [`Circle a key word that you use more than three times.`, `Try another form of the same word first.`, `Use “this” or “such” with a general noun.`, `Use a synonym only if you know which words go with it.`],
traps: [`Choosing the longest word from a list of synonyms.`, `“Do a mistake”, “make homework”: the wrong verb in a pair.`, `Changing a technical word that has no real synonym.`],
example: {label: `The improved paragraph`, prompt: `Improve this paragraph. Do not repeat “tourists” and “problem” so often: “Tourists bring money, but tourists also bring problems. One problem is rubbish. Tourists leave rubbish on beaches. This problem is a big problem for local people.”`,
text: `Tourism brings money, but it also puts pressure on small communities. One clear example is rubbish. Visitors leave bottles and food boxes on the beaches, and local people have to clean them up at their own expense. Such habits cause lasting damage, because much of this waste ends up in the sea.`,
think: `“Tourists” becomes “tourism”, “visitors” and “their”. “Problem” becomes “pressure”, “habits” and “damage”. The pairs “put pressure on”, “at their own expense” and “cause damage” are all common, so the paragraph sounds natural.`},
practice: [
{text: `**From a learner’s essay**

“Many teenagers spend five hours a day on social media. Spending five hours a day on social media makes teenagers tired. Schools should do students’ awareness of social media.”`, qs: [
[`Which words could replace “Spending five hours a day on social media”?`, `This habit | “This” with a general noun points back to the whole idea.`, `This media | It points only to the media, not to the hours.`, `These teenagers on their social media every day | It repeats most of the same words.`, `It is | The sentence would not be complete.`],
[`Which pair is right for the last sentence?`, `raise students’ awareness of | “Raise awareness” is the usual pair.`, `grow students’ awareness about | “Awareness” goes with “raise” and “of”.`, `make students’ awareness of | “Make” does not go with “awareness”.`, `lift up students’ awareness in | This is not a usual pair.`],
[`Which version changes the structure of “makes teenagers tired”?`, `leaves teenagers with little energy | The idea is the same, but the structure is new.`, `makes teenagers very tired | Only one word is added.`, `makes teenagers fatigue | “Fatigue” is used as a noun here, so the grammar is wrong.`, `does teenagers to become tired and exhausted | “Does … to become” is not correct.`]]},
{text: `**Sentence 1:** “The number of cars has increased rapidly.”

**Sentence 2:** “Doctors say that stress has a bad effect on sleep.”`, qs: [
[`Which sentence means the same as sentence 1?`, `There has been a rapid increase in the number of cars. | The verb becomes a noun, and the adverb becomes an adjective.`, `There has been a rapidly increase in the number of cars. | A noun needs the adjective “rapid”.`, `The number of cars has raised in a rapid way. | “Raise” needs an object; “rise” does not.`, `Rapid cars have increased. | Now the cars are fast.`],
[`Which word can replace “bad” in sentence 2?`, `harmful | “A harmful effect on” is a natural pair.`, `evil | “Evil” is about people and actions, not sleep.`, `naughty | This is for children who behave badly.`, `rotten | This is for food.`],
[`A learner writes “climate change” four times. What is the best advice?`, `Keep it, and use “it” or “this issue” sometimes | It is a fixed term with no exact synonym.`, `Write “weather transformation” in two of the four places | Nobody uses this phrase.`, `Write “hot sky” instead | This has a different meaning.`, `Take out every sentence after the first that mentions climate change | Useful ideas would be lost.`]]}],
taskLabel: `A short exercise: rewrite a paragraph`, task: `Rewrite this paragraph so that “students” and “important” appear only once each: “Part-time work is important for students. Students learn important skills when students work. It is important that students do not work too much, because study is also important for students.”`,
check: [`The meaning stays the same`, `At least one change of structure`, `Every word pair is one you have seen before`]},

{id: 'e-complex', band: 'B2', title: `Complex sentences you can control`,
seen: `The published marking guide looks at simple and complex sentences and at how errors affect the reader. The choice of four patterns is study advice.`,
learn: `A complex sentence shows **how two ideas are related**: contrast, reason, condition or extra detail. Long is not the same as complex.

Four safe patterns: **although + clause**, **despite + noun or -ing**, **…, which + verb** for a comment on the whole idea, and **if + past perfect, would have** for an unreal past.

Mix them with short sentences. A short one after a long one gives your reader a rest and makes a point strongly.`,
steps: [`Find two short sentences that belong together.`, `Name the relation: contrast, reason, condition or detail.`, `Choose one pattern for it.`, `Check the subject, the verb and the comma.`],
traps: [`Joining two full sentences with only a comma.`, `“Although …, but …”: one of the two words is enough.`, `Making every sentence long.`],
example: {label: `Model paragraph`, prompt: `Join these ideas in one paragraph: The town built a new library. It cost a lot. Few people used it at first. The staff started evening classes. Now it is always busy.`,
text: `Although the new library had cost the town a great deal of money, few people used it during the first year. Despite being beautiful, it felt empty. The staff then started free evening classes, which changed everything. Parents who came to learn computing brought their children, and the children discovered the reading room. If the staff had simply waited, the building would probably have closed. Today it is hard to find a seat.`,
think: `Each pattern has a job. “Although” shows contrast, “which changed everything” comments on the classes, and “If the staff had simply waited” imagines a different past. The short last sentence makes the change clear.`},
practice: [
{text: `**From learners’ essays**

(1) Despite the rain was heavy, the match continued.

(2) Many shops closed early, this made tourists angry.

(3) If the city planned better, the flood would not have happened last year.`, qs: [
[`How should sentence 1 start?`, `Despite the heavy rain, | “Despite” is followed by a noun.`, `Despite of the heavy rain, | “Of” goes with “in spite”, not with “despite”.`, `Although the heavy rain, | “Although” needs a verb after the subject.`, `Despite it rained heavily, | “Despite” cannot take a full clause.`],
[`Which change corrects sentence 2?`, `early, which made | “Which” joins the comment to the first clause.`, `early this made | There is still nothing to join the two clauses.`, `early, that made | “That” cannot follow a comma here.`, `early, and which it made | “It” and “which” do the same job.`],
[`Which verb form corrects sentence 3?`, `had planned | The sentence imagines a different past.`, `would plan | “Would” does not go in this if-clause.`, `has planned | This form speaks about the present result of a real action.`, `would have planned | “Would have” belongs in the other half.`]]},
{text: `**Two versions of the same idea**

**A:** The school bought forty new computers. Nobody had asked the teachers. Most of the machines are still in their boxes.

**B:** The school bought forty new computers, and it was without asking the teachers, and most of the machines are in boxes, and they are still there, and it is a pity.`, qs: [
[`Why is B not better than A?`, `It is long but does not show how the ideas relate | “And” only adds one idea to the next.`, `It has fewer words than A, so it looks easier | It has more words.`, `It contains a spelling mistake | The spelling is correct.`, `It leaves out the information about the teachers | The teachers are mentioned.`],
[`Which sentence joins the ideas best?`, `As nobody had asked the teachers, most of the computers are still in their boxes. | “As” shows the reason.`, `Nobody had asked the teachers, although most of the computers are still in their boxes. | The ideas are cause and result, not contrast.`, `If nobody asks the teachers, the boxes. | The second part has no verb.`, `Most of the computers, they are still in their boxes, nobody had asked the teachers about them. | Two sentences are joined by a comma, and “they” is not needed.`],
[`Which short sentence would end the paragraph strongly?`, `The money was wasted. | It is short and makes the point.`, `Wasted money. | It is not a complete sentence.`, `It was a situation in which money that had been spent was, in a way, wasted. | It hides the point in extra words.`, `The boxes are brown. | It is not important.`]]}],
taskLabel: `A short exercise: one paragraph`, task: `Write a paragraph of about 80 words about a plan that failed or nearly failed. Use “although”, “despite”, “which” for a comment, and one “if” sentence about the past. Finish with a short sentence.`,
check: [`All four patterns are used`, `No two full sentences are joined by only a comma`, `At least one short sentence`]},

{id: 'w-delicate', band: 'C1', title: `Delicate letters: refuse, apologise, give bad news`,
seen: `The C1 level description names formal letters such as complaints, applications and condolences. We found none of these in the two sample papers.`,
learn: `Some letters carry a message that the reader does not want. Your task is to be **clear about the message and careful with the person**.

A tactful refusal has four moves: **value the offer, refuse clearly, give one honest reason, leave a door open**. If you hide the refusal, the reader may think you said yes.

Distance makes language softer: the past form (**I was wondering**), a noun in place of a verb (**my decision**), and careful adverbs (**unfortunately, regrettably**). Too much distance sounds cold, so add one sentence that is meant for this reader only.`,
steps: [`Decide the one sentence that carries the hard message.`, `Put something true and kind before it.`, `Give one reason. Two or three begin to sound like excuses.`, `Offer something you can really do.`, `Read it as the receiver would.`],
traps: [`Hiding the refusal so well that it is missed.`, `Apologising in every paragraph.`, `A promise you do not mean, such as “another time, definitely!”`],
example: {label: `Model letter`, prompt: `Your former teacher, Mrs Hall, has asked you to give the main speech at the school’s anniversary. You cannot accept. Write a letter to refuse the invitation, explain why, and suggest what you could do instead.`,
text: `Dear Mrs Hall,

Thank you for your letter and for thinking of me. To be asked to speak in the hall where you once persuaded me, with some difficulty, to read a poem aloud is an honour I had not expected.

It is therefore with real regret that I must decline. My mother is to have an operation in the same week, and although the doctors are confident, I would not wish to be far from her, nor to accept an invitation I might have to cancel at the last moment. An evening as important to the school as this one deserves a speaker you can count on.

I would nevertheless like to be part of it in some way. Were it helpful, I could record a short message for the students, or write a page for the anniversary book about the year we built the garden. Should you still be looking for a speaker, you might also consider Nadia Brooks, who tells that story far better than I do.

Please give my warmest wishes to everyone who remembers me. I shall be thinking of you all that evening.

Yours sincerely,`,
think: `“I must decline” cannot be misread, yet it stands between a shared memory and one honest reason. The offers are small and real. Details such as the poem and the garden mean that this letter could only be written to Mrs Hall.`},
practice: [
{text: `**Four ways to refuse a colleague’s request to review a long report this weekend**

**A:** I’m not sure, maybe I could possibly try, but it might perhaps be a little difficult.

**B:** No. My weekends are my own.

**C:** I can see how much depends on this report, but I won’t be able to review it this weekend. I could look at the summary on Monday morning.

**D:** I’m so, so sorry! I’m terrible! I have a wedding, and my car is broken, and I also feel a bit ill.`, qs: [
[`What is the danger of A?`, `The reader may take it as a yes | The refusal is never stated.`, `It is much too direct and will probably offend the colleague | It is not direct enough.`, `It gives too many reasons at the same time | It gives no reason.`, `It offers too much help | The offer is not clear at all.`],
[`Why does D sound less honest than C?`, `Several reasons together look like excuses | One reason would be easier to believe.`, `It is not grammatically correct at any point in the message | The grammar is fine.`, `A wedding is never a good reason to refuse work | It could be a good reason if it stood alone.`, `It does not apologise | It apologises too much.`],
[`What does C do that B does not?`, `It recognises the other person’s need | “I can see how much depends on this” shows understanding.`, `It refuses the request in a clear way | Both refuse clearly.`, `It hides the refusal behind a long list of reasons | There is no list of reasons.`, `It accepts the work for the weekend | “I won’t be able to” is a refusal.`]]},
{text: `**From a letter to a neighbour whose husband has died**

“I was deeply sorry to hear of David’s death. (1) ___ I still remember the winter he cleared the snow from every door in our street before anyone was awake. (2) ___ Please do not feel you have to reply.”`, qs: [
[`Why does the writer mention the snow?`, `It shows who David was to this writer | A personal memory comforts more than a general phrase.`, `It gives the reader practical information about the weather | The weather is not the point.`, `It explains the cause of David’s death to the reader | Nothing suggests this.`, `It makes the letter longer | The detail has a real purpose.`],
[`Which sentence fits gap 2?`, `I will bring supper on Thursday and leave it by the door. | It is a real offer that asks nothing of her.`, `If there is anything at all that I can do, just let me know at any time. | It is kind, but it leaves the work of asking to her.`, `At least he had a long life, so you should try to be happy now. | It tells her how to feel.`, `By the way, could I borrow his ladder next week? | It is thoughtless at such a moment.`],
[`What is the effect of the last sentence?`, `It removes a duty from the reader | She can read the letter without having to answer.`, `It shows that the writer does not want to hear from her again | The tone is caring, not cold.`, `It asks for a quick answer | It says the opposite.`, `It apologises for the length of the whole letter | It says nothing about length.`]]}],
task: `A close friend has asked you to invest money in a new business and to become a partner. You do not want to do this. Write a letter to your friend. Refuse the offer, explain your reason without hurting your friend, and suggest another way in which you could help.`,
check: [`The refusal is one clear sentence`, `One honest reason and one real offer`, `A detail that only this reader would understand`, `At least 120 words`]},

{id: 'w-voice', band: 'C1', title: `One event, two readers`,
seen: `The C1 level description asks you to adapt to the reader, and to show feeling, hints or humour in personal letters.`,
learn: `At C1, tone is more than “friendly” or “formal”. Ask what this reader **already knows, cares about and expects**. The same event then becomes two different letters.

In a personal letter you can **suggest** instead of saying everything: “Let’s just say the cake did not survive.” Light humour is usually about **yourself**, not about the reader.

In a formal letter the same event becomes facts, effect and request. Keep feeling out of the words and let the facts carry it.`,
steps: [`Write down what this reader knows, cares about and expects.`, `Choose which facts they need, and leave the rest out.`, `Choose your distance: short forms and hints, or full forms and facts.`, `Check every sentence: could it be sent to the other reader unchanged? If so, sharpen it.`],
traps: [`Jokes in a formal letter.`, `Explaining a joke or a hint.`, `One idiom in every line.`],
example: {label: `Model letter`, prompt: `You looked after a friend’s flat for a week, and something went wrong. Write a letter to your friend, Helen. Tell her what happened, say what you have done about it, and apologise.`,
text: `Dear Helen,

Let me begin with the good news: the cat is well, and possibly happier than either of us.

The rest of the story concerns your kitchen. You did warn me that the tap had “a personality”. What you did not mention is that it likes to express it at three in the morning. By the time I had found the light, the towels and my courage, your floor was under two centimetres of water and the cat was watching from the fridge like a captain on a sinking ship.

Nothing precious was lost, I promise. The wooden floor has been dried, a plumber has replaced the tap with one that has no personality whatsoever, and I have paid him, so please don’t even think of arguing. Your grandmother’s rug is at the cleaner’s. They say it will come back as good as new, though I shan’t sleep properly until I have seen it for myself.

I am truly sorry, Helen. You trusted me with your home, and I’d hate you to walk in and find out from a damp wall. Dinner is on me when you get back.

With love, and slightly wet shoes,`,
think: `The humour is about the writer and the tap, never about Helen. It stops when the rug is mentioned, because the reader cares about it. “You trusted me with your home” is serious, so the apology is believed.`},
practice: [
{text: `**The same flood, reported to the building manager**

“Dear Mr Lee, (1) I am writing to report a leak in flat 12 in the early hours of 9 May. (2) The kitchen tap, which had been repaired twice this year, failed completely. (3) It was a night to remember, believe me! (4) The floor has been dried, but water may have reached the flat below. (5) ___”`, qs: [
[`Which sentence does not suit this reader?`, `Sentence 3 | The joke tells the manager nothing he can use.`, `Sentence 1 | It gives the event, the place and the date.`, `Sentence 2 | The earlier repairs matter to the manager.`, `Sentence 4 | The flat below is his responsibility too.`],
[`What does “which had been repaired twice this year” suggest without saying it?`, `The earlier repairs were not good enough | The fact makes the point, and nobody is accused.`, `The writer repaired the tap without asking for permission | Nothing says who repaired it.`, `The tap is now working perfectly well again after the two repairs | It has just failed.`, `The writer is pleased | The opposite is more likely.`],
[`Which sentence fits (5)?`, `I would be grateful if you could have the ceiling of flat 11 checked. | It is a clear request that follows from sentence 4.`, `Anyway, the cat is fine, so please don’t worry about her at all! | The manager does not need this.`, `I hope that you feel ashamed of the quality of your repairs. | It attacks the reader.`, `Dinner is on me when you have a free evening. | This belongs in the letter to Helen.`]]},
{text: `**From a letter to an old friend**

“My new flat is ‘cosy’, as the advertisement put it. I can now cook, answer the door and take a shower without moving my feet.”`, qs: [
[`What is the writer really saying?`, `The flat is extremely small | The joke exaggerates to make the point.`, `The flat is warm and has excellent modern equipment | “Cosy” is in quotation marks because the writer doubts it.`, `The writer has hurt both feet in an accident | This reads the joke as a fact.`, `The writer is angry with the friend | The tone is light.`],
[`Which addition would spoil the effect?`, `I am joking, because the flat is small. | It explains a joke that is already clear.`, `Guests are welcome, one at a time. | It continues the joke.`, `On the bright side, cleaning takes four minutes. | It adds another light detail.`, `You must come and see it, if we both breathe in. | It invites the friend in the same voice.`],
[`How would this become one sentence to the letting agency?`, `The flat is considerably smaller than your advertisement suggested. | It states the fact with no joke.`, `Your so-called “cosy” flat is a total joke, and you know it. | The anger is not suitable in a formal letter.`, `The flat’s a bit tiny, to be honest with you, mate. | It is too informal.`, `I can cook and take a shower without moving my feet in this flat of yours. | The agency may not understand the hint.`]]}],
task: `You agreed to organise a surprise party for a friend, but the friend found out. Write a letter to another friend, Peter, who could not come. Tell him what happened, describe how everyone reacted, and say what you have learnt from it.`,
check: [`At least one hint or light joke, with no explanation`, `The voice stays the same to the end`, `No sentence could go into a formal report unchanged`, `At least 120 words`]},

{id: 'e-thesis', band: 'C1', title: `An exact thesis and careful claims`,
seen: `The C1 level description asks for well-supported views on complex subjects. The thesis test here is study advice.`,
learn: `“This essay will discuss both sides” is a plan, not a thesis. An exact thesis says **what you think, on what condition, and why**, so a reader could disagree with it.

Claims must match your evidence. One story does not prove that “everyone” does something. Use **tend to, in many cases, is likely to, arguably, there is little reason to believe that…**

Do not soften everything. Choose the **one claim you are sure of** and say it plainly, then be careful with the rest.`,
steps: [`Write your view in one sentence.`, `Add a condition or a limit: when, for whom, as long as.`, `Add “because”.`, `Ask who would disagree. If nobody would, it is too general.`, `Check each “all”, “never” and “always” in the essay.`],
traps: [`A thesis that says both sides are important.`, `“It might perhaps be possible that…”: three careful words for one idea.`, `Inventing numbers or studies to sound certain.`],
example: {label: `Model introduction`, prompt: `Write an introduction for this question: “Governments should spend money on railways rather than roads. To what extent do you agree?”`,
text: `Few public decisions shape a country for as long as the choice between tracks and tarmac. Railways are often presented as the modern answer and roads as the mistake of the past, but the comparison is rarely that simple, since a village with no road cannot send its children to the station. I shall argue that new money should go mainly to railways between large cities, where they can realistically replace car journeys, but that rural areas will continue to depend on roads, and that pretending otherwise would leave the poorest communities behind.`,
think: `The thesis has a position (mainly railways), a condition (between large cities), a limit (rural areas) and a reason. “Rarely”, “mainly” and “realistically” are careful, while “cannot send its children” is stated plainly, because it is the writer’s strongest point.`},
practice: [
{text: `**Four theses for “Should museums be free?”**

**A:** Museums are very important for everybody in society.

**B:** This essay will discuss whether museums should be free.

**C:** Museums should be free for residents, whose taxes already pay for them, but visitors from abroad can fairly be charged.

**D:** All museums must always be free because nobody ever goes to museums that charge.`, qs: [
[`Which is an exact thesis?`, `C | It has a position, a limit and a reason.`, `A | Almost nobody would disagree, and it does not answer the question.`, `B | It announces a topic but gives no view.`, `D | It is clear, but the reason is not true.`],
[`How could the reason in D be made acceptable?`, `because entry fees tend to keep poorer families away | The claim is smaller, so it can be defended.`, `because absolutely nobody in the world ever pays to enter a museum | It is even less true.`, `because it might perhaps possibly keep some people away, maybe | It is so careful that it says nothing.`, `because 94% of people say so | The number is invented.`],
[`Who might disagree with C?`, `Someone who thinks that culture belongs to everyone | A good thesis has a serious opponent like this.`, `Nobody, because every reader will share the same view | Then it would be too general.`, `Only someone who has never visited a museum in another country | The disagreement is about fairness, not experience.`, `The writer | The writer holds this view.`]]},
{text: `**From an essay on working from home**

“My aunt works from home and is much happier. Therefore, everyone who works from home is happier. Companies that refuse to allow it will certainly disappear.”`, qs: [
[`What is wrong with the second sentence?`, `One case cannot prove a claim about everyone | The evidence is smaller than the claim.`, `A personal example must never be used in any essay | It can be used to illustrate a point.`, `“Therefore” cannot be used at the start of a sentence | It often is.`, `It is too long | It is short.`],
[`Which version of the second sentence fits the evidence?`, `For some people, working from home can bring real satisfaction. | “Some” and “can” match one example.`, `Most people in most countries are happier when they work at home. | One aunt does not show this.`, `It has been proved by science that working from home makes people happy. | No study has been mentioned.`, `My aunt’s happiness shows that offices should be closed immediately. | It goes even further than before.`],
[`Which version of the last sentence is careful but still says something?`, `Companies that refuse may find it harder to keep skilled staff. | It names a likely and specific result.`, `Companies that refuse might possibly perhaps have some kind of problem one day. | It says almost nothing.`, `Every company that refuses will be closed within ten years from now. | Nobody can know this.`, `Companies are companies. | It has no meaning here.`]]}],
taskLabel: `A short exercise: three introductions`, task: `Write a thesis of one or two sentences for each question. (1) “Should voting be compulsory?” (2) “Is competition good for children?” (3) “Should scientists be free to study anything they like?” Then write a full introduction for the one you like best.`,
check: [`Each thesis has a view, a limit and a reason`, `A serious person could disagree with each one`, `No “all”, “never” or “always” without proof`]},

{id: 'e-flow', band: 'C1', title: `Link ideas without linking words`,
seen: `At the top of the published marking guide, linking is used well and flexibly. The three methods here are study advice.`,
learn: `An essay with “Firstly, Moreover, Furthermore, In addition” in every sentence is easy to follow, but it sounds like a list. Strong writers let the **ideas** do the linking.

**Old before new:** begin a sentence with something the reader has just met, and end it with the new point. The next sentence can then start from there.

**Name the idea:** sum up the last sentence in a phrase, such as **this reluctance, such a policy, the same logic**. **Order by importance:** let each paragraph answer a question that the one before it raised.`,
steps: [`Underline the first words of every sentence in a paragraph.`, `If they are mostly linking words, take out half of them.`, `Repair each gap with “this + noun” or an old-to-new order.`, `Read only the first sentence of each paragraph. They should make a short version of your argument.`],
traps: [`“This” alone, when it could point to three different things.`, `A linking word that names the wrong relation, such as “Moreover” before a contrast.`, `Removing every linking word. The turns in an argument still need them.`],
example: {label: `Model paragraph`, prompt: `Write one body paragraph for this question: “Why do people trust strangers’ reviews on the internet?”`,
text: `Online reviews succeed because they appear to have nothing to sell. An advertisement is written by someone who gains from our decision; a stranger complaining about a noisy hotel room seems to gain nothing at all. That apparent honesty is reinforced by detail. “The lift was broken on Tuesday” sounds like a memory, and memories are hard to doubt. Yet the same detail can be bought. Once sellers realised that small imperfections make praise believable, they began to order reviews with three stars instead of five. What convinces us, in other words, is not proof but style, and style is precisely what a paid writer can supply.`,
think: `Only “Yet” and “in other words” are linking words, and each marks a turn. Everything else is linked by ideas: “that apparent honesty” names the last sentence, “detail” leads to “the same detail”, and “style” ends one idea and opens the next.`},
practice: [
{text: `**From a learner’s essay**

“Firstly, many old buildings are being pulled down. Moreover, people feel sad about it. Furthermore, the council did not ask them. In addition, they lost trust in the council. ___ will be difficult to repair.”`, qs: [
[`What is wrong with the linking words?`, `They add, but the ideas are causes and results | No trust was lost “in addition”; it was lost because nobody was asked.`, `They are spelt wrongly in two of the four sentences | The spelling is correct.`, `They are too informal for an academic essay of this kind | They are formal.`, `There are too few of them | There is one in every sentence.`],
[`Which phrase best fills the gap?`, `This loss of trust | It names the last idea exactly.`, `This | It could mean the buildings, the sadness or the trust.`, `These old buildings that are being pulled down | The last sentence was about trust.`, `Furthermore, it | “It” has no clear meaning here.`],
[`Which version links the first three ideas best?`, `Old buildings are being pulled down without any public discussion, and residents feel betrayed. | The cause leads to the feeling.`, `Old buildings are being pulled down, moreover residents, furthermore the council did not ask them. | The linking words have no clauses to join.`, `Residents feel sad. Buildings are old. The council did not ask anybody about these old buildings. | The relations have disappeared.`, `Although old buildings are being pulled down, residents feel sad about it. | “Although” signals a surprise, but the sadness is expected.`]]},
{text: `**Sentence 1:** “Many small farms now depend on a single buyer.”

**A:** “A supermarket that changes its price by a few pence can close ten of them in one winter.”

**B:** “That dependence gives the buyer enormous power.”

**C:** “Farming began about twelve thousand years ago.”`, qs: [
[`Which sentence should come straight after sentence 1?`, `B | “That dependence” picks up “depend on”.`, `A | It is an example of power, so the power should come first.`, `C | It starts a different subject.`, `None of them | One of the three continues the idea directly.`],
[`Which version follows “old before new” after B?`, `Such power is rarely used gently. | It starts with “power”, which the reader has just met.`, `Gentle use is something that we rarely see when it comes to the matter of power. | The old idea comes last.`, `In addition, moreover, power is used. | Two linking words do not make a link.`, `Supermarkets open at eight o’clock in the morning in most of our towns. | It does not continue the idea.`],
[`These are the first sentences of three paragraphs: “Cheap food has a price.” “Farmers are the first to pay it.” “Shoppers pay it later.” What do they show?`, `The argument can be followed from them alone | Each one answers a question raised by the one before.`, `The essay has no linking words, so it must be difficult to follow | “It” and the order link them.`, `The three paragraphs could be put in any order without a problem | “It” and “later” fix the order.`, `The essay is about shopping hours | “Price” here means the harm done.`]]}],
taskLabel: `A short exercise: one paragraph`, task: `Write a paragraph of about 110 words for this question: “Why do people keep things they never use?” Use no more than two linking words.`,
check: [`No more than two linking words`, `“This” or “such” is followed by an exact noun`, `Most sentences start from an idea the reader already knows`]},

{id: 'e-precise', band: 'C1', title: `The exact word`,
seen: `At the top of the published marking guide, vocabulary is very wide, accurate and used with good control of style.`,
learn: `C1 vocabulary is not about rare words. It is about the **one word that fits**. Check three things: its **strength**, its **feeling** and its **partners**.

**Strength:** concerned, worried, alarmed. **Feeling:** “determined” praises, “stubborn” blames, though the behaviour may be the same. **Partners:** we **pose** a threat, **reach** a compromise and **bear** the cost.

Replace empty words. “A lot of bad things” could be **delays, debts or injuries**: naming the thing is more exact than any adverb.`,
steps: [`Underline “good”, “bad”, “thing”, “very” and “a lot of”.`, `Ask exactly what you mean.`, `Check the strength and the feeling of the new word.`, `Check which verb or preposition goes with it.`, `If you are not sure, keep the simple word.`],
traps: [`A rare word in the middle of a simple paragraph.`, `Idioms about the weather or animals in an essay.`, `Using a word that blames when you want to stay neutral.`],
example: {label: `The improved paragraph`, prompt: `Make this paragraph more exact: “Big companies do a lot of bad things in small towns. They make small shops close. People are very angry. The companies say good things about jobs, but the jobs are bad.”`,
text: `When a large chain arrives in a small town, family shops rarely survive the first two years. Owners who have served the same streets for decades are driven out by prices they cannot match, and many residents feel less anger than grief. The chain usually points to the jobs it has created. What it seldom mentions is that most of them are part-time, poorly paid and easily cut.`,
think: `“Bad things” becomes an event the reader can see. “Driven out” is strong and blames the company, which suits this writer’s view. “Less anger than grief” replaces “very angry” with the real feeling, and “points to” and “seldom mentions” quietly question the company’s claim.`},
practice: [
{text: `**Two reports of the same meeting**

**A:** “The minister **admitted** that the plan had been delayed and **claimed** that it was still affordable.”

**B:** “The minister **explained** that the plan had been delayed and **confirmed** that it was still affordable.”`, qs: [
[`What does “admitted” suggest?`, `The minister would rather not have said it | “Admit” is used for something you do not want to say.`, `The minister was proud of the delay and happy to announce it | “Admit” suggests the opposite.`, `The minister was telling a lie about the delay | We admit things that are true.`, `The minister was asked to leave | This is another meaning of the word family.`],
[`Which report doubts that the plan is affordable?`, `A | “Claimed” shows that the writer has not accepted it.`, `B | “Confirmed” accepts it as true.`, `Both of them | Only one uses a word of doubt.`, `Neither of them | One verb shows distance.`],
[`Which pair of verbs is the most neutral?`, `said / said | The verb adds no opinion.`, `confessed / insisted | Both add a strong colour.`, `boasted / complained | Both judge the speaker.`, `revealed / pretended | “Pretended” says that it is false.`]]},
{text: `**From learners’ essays**

(1) “New technology ___ a serious threat to privacy.”

(2) “After weeks of talks, the two sides ___ a compromise.”

(3) “The young man was **childish**: he looked at the world with fresh eyes and asked wonderful questions.”`, qs: [
[`Which verb fits sentence 1?`, `poses | “Pose a threat” is the usual pair.`, `does | “Do a threat” is not used.`, `puts | “Put a threat” is not used.`, `commits | We commit crimes and mistakes, not threats.`],
[`Which verb fits sentence 2?`, `reached | We reach a compromise, an agreement or a decision.`, `arrived | It would need “at”.`, `touched | This is physical contact.`, `achieved to | “Achieve” is not followed by “to”.`],
[`Which word should replace “childish”?`, `childlike | It praises a child’s good qualities.`, `immature | It blames him, as “childish” does.`, `infantile | It is an even stronger insult.`, `young | It adds nothing, because we know that he is young.`]]}],
taskLabel: `A short exercise: rewrite a paragraph`, task: `Rewrite this paragraph with exact words: “Social media has good things and bad things. People see very nice photos and feel very bad. Some people say a lot of bad things to others. Companies get a lot of things about us.” Then explain three of your choices to your teacher.`,
check: [`No “good”, “bad”, “thing”, “very” or “a lot of”`, `Every new word has the right strength and feeling`, `You can explain three of your choices`]},

{id: 'e-style', band: 'C1', title: `Sentences chosen for effect`,
seen: `At the top of the published marking guide, structures are varied and most sentences have no errors. The choice of four patterns is study advice.`,
learn: `At C1 you can write one idea in several ways. Choose the version that puts the **weight on the right word**, which is usually at the end of the sentence.

Four useful patterns: **What matters most is…** for focus, **Not only does it…, but it also…** for surprise, **Having considered…, we…** to pack two actions, and a **noun phrase** in place of a clause: “the sudden closure of the factory”.

Punctuation guides the reader too. A **colon** promises an explanation: like this one. A **semicolon** joins two full sentences that belong together; neither needs a linking word.`,
steps: [`Find the most important word in the sentence.`, `Write the idea in two different ways.`, `Choose the version that ends on that word.`, `Use each special pattern once in an essay, where it matters.`],
traps: [`“Not only it does…”: the verb must come before the subject.`, `“Having finished the meal, the plates were washed”: plates do not eat.`, `Three special patterns in one paragraph.`],
example: {label: `Model paragraph`, prompt: `Write one body paragraph for this question: “Should cities protect their old markets?”`,
text: `What visitors photograph in an old market is the fruit; what residents value is the conversation. Having bought vegetables from the same woman for twenty years, my grandmother knows which of her neighbours is ill, whose son has found work and who should not be left alone at New Year. No supermarket offers this. Not only does the market feed the district, but it also holds it together, quietly and at no cost to the council. The proposed replacement of these stalls with a car park would therefore remove far more than it provides: it would save drivers five minutes and take from older people the one reason they have to leave the house.`,
think: `Two “what” clauses set up a contrast and end on “fruit” and “conversation”. “Having bought” belongs to “my grandmother”, so it is correct. The shortest sentence makes the strongest claim, and the colon opens the explanation. Each pattern has a reason to be there.`},
practice: [
{text: `**From learners’ essays**

(1) Not only the law protects animals, but it also teaches respect.

(2) Having read the report, the numbers were surprising.

(3) The reason is simple; money.`, qs: [
[`Which opening corrects sentence 1?`, `Not only does the law protect | The helping verb comes before the subject, as in a question.`, `Not only the law does protect | The order has not changed enough.`, `Not only does the law protects | After “does”, the verb has no -s.`, `Not only is the law protect | “Is” cannot go with “protect”.`],
[`Which ending corrects sentence 2?`, `I was surprised by the numbers. | “I” is the person who read the report.`, `the numbers surprised me a great deal. | The numbers did not read the report.`, `it was surprising to see the numbers. | “It” did not read the report.`, `there were many surprising numbers in it. | Nobody here has read the report.`],
[`How should sentence 3 be punctuated?`, `The reason is simple: money. | The colon introduces the explanation.`, `The reason is simple, money. | A comma is too weak here.`, `The reason is: simple money. | This changes the meaning.`, `The reason; is simple money. | It cuts the subject from its verb.`]]},
{text: `**One idea, four sentences**

**A:** People need time more than they need money.

**B:** What people need most is not money but time.

**C:** Time is needed by people more than money is needed by them.

**D:** Having needed time, money is less.`, qs: [
[`Which sentence puts the strongest weight on “time”?`, `B | The word comes at the very end, after a contrast.`, `A | It is correct, but it ends on “money”.`, `C | It is heavy, and it ends on “them”.`, `D | The sentence has no clear meaning.`],
[`Where would A be a better choice than B?`, `In a paragraph that already has a “What …” sentence | A special pattern loses its effect when it is repeated.`, `In the last line of the essay, where the strongest sentence should stand | B would be stronger there.`, `Nowhere, because B is always better than a simple sentence | Simple sentences are often the best choice.`, `In a letter of complaint only | The type of text does not decide this.`],
[`Which noun phrase can replace “The factory closed suddenly, and this …”?`, `The sudden closure of the factory | One phrase now carries the whole event.`, `The suddenly closing factory of the town | This describes a factory, not an event.`, `The closed of the factory | “Closed” is not a noun.`, `The factory’s suddenness when it was closed | This is not natural English.`]]}],
taskLabel: `A short exercise: one paragraph`, task: `Write a paragraph of about 110 words for this question: “Should children be allowed to fail?” Use one sentence with “What …”, one with “Having …”, one colon and one sentence of six words or fewer.`,
check: [`Each pattern is used once`, `“Having …” belongs to the subject that follows`, `You can say why you chose each sentence`]},

{id: 'e-complete', band: 'C1', title: `Essay: a full argument in 40 minutes`,
seen: `The time and the length come from the published exam specification. The plan for the 40 minutes is study advice.`,
learn: `This lesson puts the C1 skills together: an exact thesis, ideas that link themselves, exact words, and sentences with a purpose. Each paragraph must **move the argument forward**.

Test it by asking of every paragraph: “What does the reader know now that they did not know before?” If the answer is “nothing”, cut it.

The conclusion is not a copy of the introduction. Say what follows if you are right: **a consequence, a condition or a question** that remains.`,
steps: [`Minutes 1 to 7: the thesis, the strongest objection and the order of your points.`, `Minutes 8 to 33: write, and leave the best point for last.`, `Minutes 34 to 37: cut what does not help, and check every “this”.`, `Minutes 38 to 40: check your own common errors.`],
traps: [`Spending so long on style that the essay has no end.`, `Answering an easier question than the one on the paper.`, `“In conclusion, there are two sides to everything.”`],
example: {label: `Model essay`, prompt: `Some people believe that failure teaches us more than success. To what extent do you agree?`,
text: `Successful people like to tell us how much they owe to failure. Their stories are comforting, but they are told by those who recovered. I would argue that failure teaches a great deal only when two conditions are met: the person must be able to see what went wrong, and must be able to afford another attempt.

The first condition is less common than it seems. A cook who burns the rice knows at once what to change. A student who receives a low mark with no comment learns only that she is “bad at English”, which is not a lesson but a label. What teaches her is not the failure itself but the explanation that ought to follow it. Without one, she is likely to repeat the same mistake, or simply to stop trying.

Even a clear lesson has little value to someone who cannot use it. The owner of a small shop that closes after a year may understand perfectly why it failed, yet the debt will prevent her from opening a second. For a wealthier competitor, the same loss is an expensive but useful course in business. The advice to “fail often” therefore tends to come from those who can pay for it.

It might be objected that success teaches even less, since winners rarely ask why they won. There is some truth in this. Having succeeded once, people easily mistake luck for skill. But this is an argument for examining success more carefully, not for admiring failure. A team that studies its victories as closely as its defeats learns from both.

If all this is right, the practical question is not whether we should welcome failure but how we can make it cheaper. Schools that allow a second draft, and banks that allow a second chance, do more for learning than any number of inspiring speeches.`,
think: `Paragraphs 2 and 3 each take one condition from the thesis, so the order needs no “Firstly”. Paragraph 4 answers the best objection. The conclusion does not repeat: it uses the thesis to reach a new, practical question. Careful words (“tends to”, “some truth”) stand beside plain ones.`},
practice: [
{text: `**A plan for “Is it better to be a specialist than to know a little about everything?”**

**Thesis:** Specialists are needed in medicine and science, but most careers now reward people who can learn new fields quickly.

(1) Specialists save lives.

(2) Most jobs change within ten years.

(3) Knowledge is important.

(4) Objection: people who know a little of everything are good at nothing.`, qs: [
[`Which point does not move the argument forward?`, `3 | Nobody would disagree, and it supports neither side.`, `1 | It supports the first half of the thesis.`, `2 | It supports the second half of the thesis.`, `4 | A strong objection makes the argument better.`],
[`Which reply to point 4 fits the thesis?`, `Being quick to learn is itself a skill, and a rare one. | It defends the kind of person the thesis supports.`, `That is true, so everyone should become a specialist straight after leaving school. | It gives up the thesis.`, `Some people are good at many things, and some are not good at many things. | It does not answer the objection.`, `Doctors need many years of training before they may treat patients. | It supports the other half of the thesis.`],
[`Which conclusion goes further than the introduction?`, `Schools should therefore test how pupils learn, not only what they know. | It shows what follows if the thesis is right.`, `In conclusion, specialists are needed in medicine, but most careers reward quick learners. | It repeats the thesis.`, `In conclusion, both specialists and other people are important for society today. | It is weaker than the thesis.`, `To sum up, this is a very complicated question with many different answers. | It gives the reader nothing.`]]},
{text: `**A learner’s 40 minutes**

“I planned for two minutes and wrote a beautiful introduction in eighteen. My two body paragraphs took the rest of the time. I had no conclusion, and I later saw that the question asked about ‘small towns’, not about towns in general.”`, qs: [
[`What should the learner change first?`, `Plan for longer and read the question closely | The plan would have caught “small towns”.`, `Write an even longer introduction with more special sentence patterns | The introduction already took too long.`, `Write faster and leave the plan out | The two main problems come from weak planning.`, `Learn a conclusion by heart for every possible question | A memorised text does not answer the question.`],
[`There are four minutes left and no conclusion. What is best?`, `Write two clear sentences that finish the argument | A short ending is far better than none.`, `Rewrite the first sentence to make it more elegant | The essay would still have no end.`, `Count the words in every paragraph twice | This uses time and adds nothing.`, `Begin a third body paragraph with a new idea | There is no time to develop it.`],
[`Which sentence should be cut from an essay on small towns?`, `Towns have existed for thousands of years. | The reader learns nothing that helps the argument.`, `When a small town loses its school, young families follow. | It gives an effect that is special to small towns.`, `A single employer may support half the population of a small town. | It gives a reason why small towns are at risk.`, `Distance from a hospital matters more there than in a city. | It compares small towns with cities.`]]}],
task: `Some people think that modern life gives us too many choices. To what extent do you agree? Write your essay in 40 minutes.`,
check: [`The thesis has a view, a limit and a reason`, `Every paragraph adds something new`, `The conclusion goes further than the introduction`, `At least 250 words`]},

{id: 's-format', band: 'B1', title: `How the Speaking paper works`,
seen: `The parts and times come from a university copy of the published exam specification. What is said about marking is our summary of it, and no person has checked it against the original yet.`,
learn: `The paper takes about **12 minutes** and has **three parts**. Everyone gets the same kind of task, whether they need B1, B2 or C1.

**Part 1** (3 minutes): 3 to 6 questions on two everyday topics, with no preparation. **Part 2** (4 minutes, 1 to prepare): a situation with three options. Choose the best one and say why you do not choose the other two. **Part 3** (5 minutes, 1 to prepare): a talk from a mind map or your own outline, then 1 to 3 questions.

Examiners listen for **grammar, vocabulary, pronunciation, fluency** and how you **develop and link ideas**. An accent is not a problem if you are easy to understand.

Some centres test on a computer, with nobody to answer you. Ask your centre, and practise with a recorder and a clock.`,
steps: [`Learn what each part asks you to do.`, `Use each preparation minute for short notes, not full sentences.`, `Keep speaking after a small mistake.`, `Record one full practice test every week.`],
traps: [`Learning whole answers by heart. They rarely fit the question.`, `Speaking about one option only in Part 2.`, `Stopping when a word is missing.`],
example: {label: `Model answer`, prompt: `Part 1. Let’s talk about your neighbourhood. What do you like about the place where you live?`,
text: `I like my neighbourhood because it’s quiet but not boring. There’s a small market at the end of the street, so I can buy fresh food every morning. My neighbours are friendly too. Last week, for example, one of them fixed my bicycle and didn’t want any money.`,
think: `The first sentence answers the question and gives a reason. Then there are two details and one true example. It takes about 20 seconds, which is enough for one Part 1 question.`},
practice: [
{text: `**Three students after a practice test**

**An:** In Part 2 I talked about the best option for three minutes. I forgot the other two.

**Binh:** In Part 3 I wrote full sentences during the preparation minute. I finished only one.

**Chi:** In Part 1 I made a mistake with a verb. I corrected it quickly and went on.`, qs: [
[`What did An forget to do?`, `Say why the other options are not chosen | Part 2 asks for this as well as your choice.`, `Prepare for three minutes before speaking about the options | There is only one minute to prepare.`, `Choose an option | An did choose one.`, `Draw a mind map | The mind map belongs to Part 3.`],
[`What should Binh write in the preparation minute?`, `A few key words | Short notes leave time to plan the whole talk.`, `The first sentence and the last sentence, word for word | Full sentences take too long.`, `Nothing at all | Notes help you to keep the order.`, `A list of difficult words to impress the examiner | Ideas matter more than rare words.`],
[`What do we learn from Chi?`, `A quick correction is fine | She fixed it and kept speaking.`, `You should start the whole answer again after every mistake | This wastes time and breaks the flow.`, `Mistakes are not noticed in Part 1 | Grammar is one of the things examiners listen for.`, `You should say sorry | There is no need to apologise.`]]},
{text: `**Notes about the paper**

Part 1: 3 minutes, everyday topics

Part 2: 4 minutes, three options

Part 3: 5 minutes, a talk and questions`, qs: [
[`How long do you prepare in Part 1?`, `There is no preparation | You answer straight away.`, `One minute | This is for Part 2 and Part 3.`, `Three minutes | This is the time for the whole of Part 1.`, `As long as you need | The time is fixed.`],
[`In Part 3, you do not like the ideas in the mind map. What can you do?`, `Use your own outline | The task allows it.`, `Ask for a different topic | The topic does not change.`, `Talk about the situation in Part 2 again, because it was easier | The talk must be about the Part 3 topic.`, `Read the words in the map aloud and stop | The map is a help, not a talk.`],
[`Your centre tests on a computer. Which practice helps most?`, `Speaking to a recorder with a clock | It is closest to the real situation.`, `Reading model answers silently many times before bed | You need to speak, not only read.`, `Writing full answers in a notebook | Writing does not train your voice.`, `Watching films without sound | You would not practise speaking or listening.`]]}],
taskLabel: `Record about 1 minute`, task: `Answer these Part 1 questions, one after another, without preparing. (1) Where do you live? (2) What do you like about it? (3) What would you like to change?`,
check: [`Every answer has a reason or a detail`, `You did not stop for more than five seconds`, `You can understand your own recording easily`]},

{id: 's-extend', band: 'B1', title: `Part 1: answer, reason, detail`,
seen: `Part 1 has 3 to 6 questions on two topics. The three-step answer is study advice.`,
learn: `“Yes, I do” is correct English, but it shows very little. Build each answer in three steps: **answer, reason, detail**.

**Answer** the question first. Then say **why**, with “because” or “so”. Then add a **detail**: when, where, who with, or a small example. Three or four sentences are enough.

Use the words of the question, but change the form: “**How often do you cook**?” “**I cook** three or four times a week.”`,
steps: [`Listen for the question word: how often, why, where, what kind.`, `Answer it in your first sentence.`, `Give one reason.`, `Add one detail from your own life.`, `Stop, and wait for the next question.`],
traps: [`One-word answers.`, `A long speech that leaves the question.`, `Answering “why” when the question was “how often”.`],
example: {label: `Model answer`, prompt: `Part 1. Let’s talk about food. How often do you eat out?`,
text: `I eat out about twice a week, usually on Friday and Sunday. On weekdays I’m too tired to go anywhere, so I cook something simple at home. On Sundays my whole family goes to a noodle shop near the river. We’ve been going there since I was a child, and the owner knows what each of us likes.`,
think: `“About twice a week” answers “how often” at once. “So” links the reason. The noodle shop is a detail that only this speaker could give, which makes the answer sound real.`},
practice: [
{text: `**Question:** “What do you usually do in the evening?”

**A:** Watch TV.

**B:** I usually read or watch a film because I need to relax after work. Last night I watched a film about a lost dog.

**C:** Evening is a part of the day. It comes after the afternoon. Many people like evenings in many countries.

**D:** Yesterday I went to school. I have three sisters.`, qs: [
[`Which answer is best?`, `B | It answers, gives a reason and adds a detail.`, `A | It answers, but it shows almost no language.`, `C | It talks about evenings but not about the speaker.`, `D | It does not answer the question.`],
[`Which sentence could make A better?`, `It helps me to relax after a long day. | It adds a reason.`, `TV, TV, and sometimes more TV, every single evening. | It repeats the same idea.`, `Do you watch TV too? | Give your own answer first.`, `I have a red sofa and two lamps. | It does not explain the habit.`],
[`What is the problem with C?`, `It is long but says nothing personal | The question asks about “you”.`, `It is too short to be marked | It has three sentences.`, `It uses the past tense for a habit that is still true today | It uses the present.`, `It gives too many reasons | It gives no reason.`]]},
{text: `**Question:** “How do you usually travel to work?”

“(1) ____. (2) ____ my office is only two kilometres from home. (3) ____.”`, qs: [
[`Which sentence fits (1)?`, `I usually go by bicycle | It answers “how” straight away.`, `I usually leave at seven | It answers “when”.`, `I work in a bank in the centre of a very big city | It answers “where”.`, `Yes, I do | It is not a yes/no question.`],
[`Which words fit (2)?`, `That’s because | It links the reason to the answer.`, `For example, | The distance is a reason, not an example.`, `But | There is no contrast here.`, `So that | This shows a purpose.`],
[`Which sentence is the best detail for (3)?`, `When it rains, my brother gives me a lift | It adds something new about the same topic.`, `I go by bicycle because I go by bicycle every day | It repeats the answer.`, `Bicycles have two wheels | Everybody knows this.`, `My favourite food is fried rice with eggs and vegetables | It is a different topic.`]]}],
taskLabel: `Record about 1 minute`, task: `Answer each question in three or four sentences. (1) How often do you use the internet? (2) What kind of music do you like? (3) Who do you spend the most time with?`,
check: [`The first sentence answers the question`, `One reason and one detail in every answer`, `About 20 seconds for each question`]},

{id: 's-everyday', band: 'B1', title: `Part 1: likes, habits and choices`,
seen: `A university sample asks about favourites, preferences, how you do something and opinions. Other types come from practice sites.`,
learn: `Most Part 1 questions belong to a few types. If you know the type, you know the grammar.

**Likes:** “I’m really into…, I’m not very keen on…” + -ing. **Habits:** present simple with usually, once a week. Say “I **am used to** getting up early” only for something that feels normal to you.

**A or B?** Choose one: “I’d rather **live** in a village **than** in a city”, “I prefer **tea to coffee**”. Then give a reason. **Would you…?** Use “would”: “I’d probably…”`,
steps: [`Name the type: like, habit, choice, opinion or “would”.`, `Begin with the phrase for that type.`, `For a choice, say why it is better for you.`],
traps: [`“I very like music”: say “I really like music”.`, `“I prefer tea than coffee”: say “to coffee”.`, `Answering “both” with no reason.`],
example: {label: `Model answer`, prompt: `Part 1. Let’s talk about shopping. Do you prefer shopping online or in a shop?`,
text: `I’d rather go to a real shop, especially for clothes. When I buy online, the size is often wrong, and sending things back takes a week. In a shop I can try everything on. I do order books online, though, because they’re cheaper and it doesn’t matter what size they are!`,
think: `The choice comes first, with “I’d rather” + base verb. The reason is a real problem. “I do order books online, though” adds a small exception, so the answer is clear and still natural.`},
practice: [
{text: `**From learners’ answers**

(1) “I very like cooking.”

(2) “I prefer football than tennis.”

(3) “I’d rather to stay at home.”`, qs: [
[`How should sentence 1 be corrected?`, `I really like cooking. | “Really” goes before the verb.`, `I like very cooking. | “Very” cannot go before “cooking” here.`, `I am very like cooking. | “Like” is a verb here, so “am” is wrong.`, `I very much cooking like. | The word order is wrong.`],
[`Which word is right in sentence 2?`, `to | We say “prefer A to B”.`, `from | “Prefer” does not take “from”.`, `more | This is not the pattern.`, `over than | These words do not go together.`],
[`How should sentence 3 be corrected?`, `I’d rather stay at home. | After “I’d rather”, use the base verb.`, `I’d rather staying at home. | “Rather” does not take -ing.`, `I rather to stay at home. | “Would” is missing, and “to” is wrong.`, `I’d rather stayed at home. | For yourself, use the base verb.`]]},
{text: `**Four Part 1 questions**

(a) How often do you exercise?

(b) Would you like to live abroad?

(c) Do you prefer mornings or evenings?

(d) What is your favourite room at home?`, qs: [
[`Which answer fits (b)?`, `I’d love to, but only for a year or two. | “Would” in the question, “would” in the answer.`, `I lived abroad every summer with my family. | The question is about an imagined future.`, `I like abroad. | “Abroad” is not an object here.`, `I prefer evenings, because it’s cooler and I can think better. | This answers (c).`],
[`Which answer fits (a)?`, `Three times a week, usually before breakfast. | It gives the frequency.`, `Because it’s good for my health and my mood. | This answers “why”.`, `In the park near my house with two of my friends. | This answers “where” and “who with”.`, `Yes, I am. | The question is not yes/no, and it uses “do”.`],
[`A learner answers (c) with “Both.” What is the best way to improve it?`, `Say when each one is better | Then “both” has a reason.`, `Say “both” again, but louder and more slowly | It adds no information.`, `Change the topic to something easier | The question must be answered.`, `Say nothing more | One word is too little.`]]}],
taskLabel: `Record about 1 minute`, task: `Answer these questions. (1) What is your favourite season, and why? (2) Would you rather have a dog or a cat? (3) How do you usually spend your weekends?`,
check: [`The right phrase for each type of question`, `You made a choice in question 2`, `Present simple for habits`]},

{id: 's-story', band: 'B1', title: `Tell a short story`,
seen: `The B1 level description asks you to tell a story and say how you felt. In the exam, short stories make good examples in Parts 1 and 3.`,
learn: `A good story needs only four things: **when and where, what happened, a problem or surprise, how you felt**.

Stay in the **past**. Past simple for the events: “I **opened** the box.” Past continuous for the background: “It **was raining**.” Vietnamese verbs do not change for time, so check the **endings**: walked, wanted, went.

Use a few order words: **first, then, suddenly, in the end**. Finish with the feeling: “I was so relieved.”`,
steps: [`Say when and where in one sentence.`, `Tell two or three events in order.`, `Give the problem or the surprise.`, `Say how it ended and how you felt.`],
traps: [`Starting in the past and slipping into the present.`, `Too many small details before anything happens.`, `“I was boring” when you mean “I was bored”.`],
example: {label: `Model answer`, prompt: `Part 1. Let’s talk about travel. Tell me about a trip you remember well.`,
text: `Two years ago I went to Sa Pa with three friends. On the second day we were walking in the hills when the fog suddenly came down, and we couldn’t see the path. First we waited, but it got colder. Then we heard a bell. It was a boy with two buffaloes, and he was going home to the next village. He showed us the way, and his mother gave us hot tea. I was frightened at first, but in the end it was the best part of the trip.`,
think: `The time and place come first. “Were walking” sets the scene, and “came down” is the event. The bell is a small surprise. The last sentence gives two feelings and closes the story.`},
practice: [
{text: `**A learner’s story**

(1) Last month I lost my phone on a bus. (2) I was very worry. (3) I go back to the station and ask the driver. (4) He was holding my phone in his hand! (5) ____`, qs: [
[`How should sentence 2 be corrected?`, `I was very worried. | “Worried” is the adjective for a feeling.`, `I was very worrying. | This means that you made others worry.`, `I very worried. | “Was” is missing.`, `I am very worried. | The story is in the past.`],
[`How should sentence 3 be corrected?`, `I went back to the station and asked the driver. | Both events are in the past.`, `I went back to the station and ask the driver. | “Ask” needs the past form too.`, `I was going back to the station and asking the driver. | These are finished events, not background.`, `I have gone back to the station and asked the driver. | “Last month” needs the past simple.`],
[`Which sentence is the best ending?`, `I was so relieved that I bought him a coffee. | It gives the feeling and closes the story.`, `The bus was green and had forty-five seats. | It is a detail with no use here.`, `Phones are very important in modern life today. | It is a general idea, not the end of this story.`, `First, I got on the bus. | This goes back to the beginning.`]]},
{text: `**Put the story in order**

(a) In the end we ate cold rice by candlelight, and we laughed a lot.

(b) Suddenly all the lights went out.

(c) One evening last summer, my family was cooking dinner for my grandmother’s birthday.

(d) We looked for the candles for ten minutes.`, qs: [
[`What is the right order?`, `c, b, d, a | Background, surprise, action, ending.`, `b, c, d, a | The listener needs the time and place before the surprise.`, `c, d, b, a | They needed candles only after the lights went out.`, `a, c, b, d | (a) begins with “In the end”.`],
[`Why does (c) use “was cooking”?`, `It was in progress when the lights went out | It is the background.`, `It happened after the lights went out | The cooking started before.`, `It happens every summer | “One evening” shows one time.`, `It is happening now | “Last summer” is in the past.`],
[`The examiner asks, “When was the last time you helped someone?” How should you use a story?`, `Give two or three sentences about one real event | This answers “when” and gives a detail.`, `Tell your whole life story from the beginning | Part 1 answers are short.`, `Say that helping people is good | The question asks about one time.`, `Tell the story about the lights and the birthday dinner | Nobody helps anyone in particular in it.`]]}],
taskLabel: `Record about 1 minute`, task: `Tell a true story about a day when something went wrong. Say when and where it was, what happened, and how you felt at the end.`,
check: [`Every verb is in the past`, `There is a problem or a surprise`, `The last sentence gives a feeling`]},

{id: 's-plan2', band: 'B1', title: `Part 2: plan in one minute`,
seen: `Part 2 always gives a situation and three options. A university sample asks you to choose a present. The planning table is study advice.`,
learn: `You have **one minute** before you speak. Use it to answer three questions: **Who** needs help? **What** matters to them? **Which** option fits best?

Write the three options in a column. Put a tick beside the one you choose and **two key words** for it. Beside each of the others, write **one weak point**. That is your whole plan.

There is no right option. Choose the one you can **talk about most easily**.`,
steps: [`10 seconds: underline who it is for and what they need.`, `10 seconds: choose.`, `25 seconds: two reasons for your choice.`, `15 seconds: one weak point for each of the others.`],
traps: [`Spending half a minute on the choice.`, `Reasons that fit anybody, not this person.`, `Planning nothing for the two options you reject.`],
example: {label: `Model notes`, prompt: `Part 2. Situation: Your cousin, who is 70, has just moved to your city and feels lonely. You want to help him meet people. Three activities are suggested: a gardening club, an online chess group, and a gym. Which is the best choice?`,
text: `gardening club ✓ – meets same people every week / likes plants, gentle

online chess – at home, still alone

gym – tiring at 70, people don’t talk`,
think: `The notes have fewer than thirty words, but every option has something. The reasons come from the situation: he is 70, and he is lonely. Each note can become two or three spoken sentences.`},
practice: [
{text: `**Situation:** Your class has won a small prize of 2 million dong. Three ways to spend it are suggested: buying books for the class library, having a party, and giving it to a children’s hospital.

**A learner’s notes:** party ✓ – fun! – fun! – everyone likes fun`, qs: [
[`What is missing from these notes?`, `Weak points of the other two options | You must say why you do not choose them.`, `A choice | The party is chosen.`, `Full sentences that can be read aloud word for word | Notes should be short.`, `The name of the class | It is not needed.`],
[`Which note is a better second reason for the party?`, `thanks everyone for working together | It is new, and it fits a class that won a prize.`, `more fun than books | It is the same reason again.`, `parties exist in many countries | It does not help the choice.`, `the hospital is far from the school | This is about another option.`],
[`Which is a fair weak point of the library books?`, `hard to choose titles for everyone | It is a real problem in this situation.`, `books are always boring and nobody reads | It is too general and not fair.`, `good for learning | This is a strong point.`, `I don’t know | It gives no reason.`]]},
{text: `**Situation:** Your friend Mia has a job interview in another city tomorrow at 8 a.m. Three ways to get there are suggested: a night bus, an early flight, and driving with a colleague tonight.`, qs: [
[`What matters most to Mia?`, `Arriving on time and not too tired | An interview at 8 a.m. needs both.`, `Seeing beautiful places on the way | She is not on holiday.`, `Meeting as many new people as possible | The situation does not say this.`, `Carrying a lot of luggage | Nothing suggests this.`],
[`Which note fits this situation best for the early flight?`, `may be late: no second chance | The time of the interview makes this important.`, `planes are big and fast | It says nothing about Mia.`, `I love flying | The choice is for Mia, not for you.`, `airport food is expensive and not very good | It is a small detail here.`],
[`You have twenty seconds left, and you cannot decide between two options. What should you do?`, `Take the one with more to say | There is no right option.`, `Choose both of them and explain that they are equal | The task asks for one.`, `Wait for the examiner to help you to choose | The choice is yours.`, `Choose none | The task asks you to choose.`]]}],
taskLabel: `1 minute of notes, then record 1 minute`, task: `For each situation, write notes for one minute. Then record your choice and your reasons in about one minute. (1) Your grandmother wants to learn to use a smartphone. Options: a class, a video course, help from you. (2) A friend needs to save money. Options: moving to a smaller room, cooking at home, finding a weekend job.`,
check: [`Fewer than thirty words`, `Two reasons for your choice`, `One weak point for each of the others`]},

{id: 's-choose', band: 'B1', title: `Part 2: choose one, reject two`,
seen: `The published exam specification asks you to argue for the best of three options and explain why the other two are not chosen.`,
learn: `Give your answer first, then your reasons: “**I think the best choice is…, for two reasons.**” The listener can then follow you easily.

To reject an option politely, **say something good about it, then give the problem**: “A watch **is useful, but** he already has two.”

Link each reason to the **person in the situation**: “because she…, and she needs…” Useful phrases: **The main reason is that…, Another point is…, As for the…, That’s why I’d go for…**`,
steps: [`Say the situation in one sentence.`, `Give your choice.`, `Explain two reasons, each with a detail.`, `Reject the other two, one at a time.`, `Finish by repeating your choice.`],
traps: [`“More cheaper”, “more better”.`, `Describing all three options and choosing none.`, `Forgetting one of the two you reject.`],
example: {label: `Model answer`, prompt: `Part 2. Situation: Your teacher is leaving the school after twenty years. Your class wants to give her something. Three presents are suggested: a photo album, a dinner, and a plant. Which is the best choice?`,
text: `Our teacher is leaving after twenty years, and we want to give her something special. I think the best choice is a photo album, for two reasons.

The main reason is that it’s personal. Each student can add a picture and write a few words beside it, so nobody else will give her the same present. Another point is that she can keep it. When she misses the school, she can open the album and remember us. It’s also quite cheap, because we can print the photos ourselves.

As for the dinner, it would be a lovely evening, but it’s only one evening. It’s also more expensive, and some students can’t come at night.

The third idea is a plant. Plants look nice, but our teacher travels a lot, so nobody would water it. A plant also doesn’t say anything about our class.

So that’s why I’d go for the photo album. It costs less than a dinner, it lasts longer than a plant, and it really comes from us.`,
think: `The choice is in the second sentence. Each reason has a detail. Both other options get one good point and one problem. The ending compares all three, so the listener is sure of the choice.`},
practice: [
{text: `**From learners’ answers**

(1) “The bus is more cheaper than the taxi.”

(2) “I don’t choose the hotel. It is bad.”

(3) “The tent, the hotel and the flat are all good. Thank you.”`, qs: [
[`How should sentence 1 be corrected?`, `The bus is much cheaper than the taxi. | “Much” can go before a comparative; “more” cannot.`, `The bus is more cheap than the taxi. | “Cheap” is short, so it takes -er.`, `The bus is cheaper as the taxi. | A comparative takes “than”.`, `The bus is very cheaper than the taxi. | “Very” does not go with a comparative.`],
[`Which version of sentence 2 is best?`, `The hotel is comfortable, but it’s too far from the beach. | One good point, then an exact problem.`, `The hotel is bad because it is a bad hotel. | It repeats the same idea.`, `I hate the hotel! | It gives no reason.`, `The hotel is comfortable, clean, quiet and very near the beach. | This is a reason to choose it.`],
[`What is the problem with answer 3?`, `There is no choice | The task asks for the best one.`, `It mentions all three options, which is not allowed | You should mention all three.`, `It ends too politely | “Thank you” is not the problem.`, `It uses the wrong tense | The present is fine.`]]},
{text: `**Situation:** Your younger brother wants to do a sport after school. He is shy and has weak knees. Options: football, swimming, table tennis.

“I think swimming is the best choice. The main reason is that (4) ____. (5) ____ football, it’s a great team sport, but he would have to run a lot. Table tennis is fun, but (6) ____.”`, qs: [
[`Which reason fits gap 4 best?`, `it’s gentle on his knees | It comes from the situation.`, `water is good for plants and animals | It has nothing to do with him.`, `I went swimming last weekend with my friends | It is about you, not about him.`, `swimming is swimming | It gives no information.`],
[`Which words fit gap 5?`, `As for | They move to the next option.`, `Because of | Football is not a cause here.`, `For example | Football is another option, not an example.`, `In the end | The answer is not finished.`],
[`Which words fit gap 6?`, `he would need a partner, and he’s shy | It is a problem for this boy.`, `it’s cheap and easy to learn at any age | This is another good point after “but”.`, `football is more popular in our country | The sentence is about table tennis.`, `table tennis is a sport | Everybody knows this.`]]}],
taskLabel: `1 minute to prepare, up to 3 minutes to speak`, task: `Situation: Your friends want to spend a free Saturday together. Three plans are suggested: a picnic by a lake, a day at a shopping centre, and cooking at your house. Which is the best choice?`,
check: [`Your choice comes in the first two or three sentences`, `Two reasons, each with a detail`, `A clear problem for each of the other two`]},

{id: 's-map', band: 'B1', title: `Part 3: from a mind map to a talk`,
seen: `The published exam specification gives a topic with a mind map and lets you use your own outline. A university sample asks about the benefits of something.`,
learn: `The mind map has a topic in the middle and a few words around it, often with an empty space for **your own idea**. It is a list of points. Your job is to turn points into a talk.

For each point, say three things: **the idea, why it is true, an example**. Two or three points said well are better than five points read aloud.

Your own idea must be **new**. If the map says “health”, “it is good for your body” is not new.`,
steps: [`Number the points in the order you will use them.`, `Write one example word beside each.`, `Add your own idea, if you have one.`, `Say each point as idea, reason, example.`],
traps: [`Reading the words in the map and stopping after thirty seconds.`, `The same reason for every point.`, `Examples with no person, place or time in them.`],
example: {label: `Model answer: one point`, prompt: `Part 3. Topic: Keeping a pet can bring many benefits. Mind map: less stress / exercise / responsibility / (your own idea). Develop the point “responsibility”.`,
text: `The second benefit is responsibility. When you have a pet, another living thing depends on you, so you can’t just forget about it. It needs food, water and clean bedding every day, even when you’re tired. For example, my nephew got a rabbit when he was eight. At first his mother had to remind him every morning. After a month he was getting up early by himself to feed it. Now he’s better at remembering his homework too.`,
think: `One word from the map became five useful sentences. “So you can’t just forget” gives the reason. The nephew is a real example with a beginning and a result, and the last sentence goes back to the benefit.`},
practice: [
{text: `**Topic:** Learning a musical instrument is good for young people.

**Mind map:** relaxation / friendship / memory / (your own idea)

**A learner:** “It is good for relaxation. It is good for friendship. It is good for memory. Thank you.”`, qs: [
[`What is the main problem?`, `The points are listed, not developed | There is no reason and no example.`, `The learner does not use the map | All three points come from it.`, `The learner speaks for too long about one point | Each point gets one short sentence.`, `The grammar is wrong in every sentence | The sentences are correct.`],
[`Which sentence develops “friendship” best?`, `When you join a band, you meet people who love the same music. | It explains how friendship grows.`, `Friendship is important, because friends are very important for us. | It goes round in a circle.`, `My guitar cost 1 million dong. | It is not about friendship.`, `Friendship is the second point on the map. | It only names the point.`],
[`Which is a good “own idea” for this map?`, `It teaches patience | None of the three points says this.`, `It helps you to relax after school | This is already “relaxation”.`, `It helps you to remember things better in class | This is already “memory”.`, `Some instruments are very expensive for young people | This is a problem, but the topic is about what is good.`]]},
{text: `**Topic:** Travelling by bus has several benefits for a city.

**Notes:** 1 cleaner air – fewer cars – my street at 7 a.m. / 2 cheaper – students / 3 own idea: ____`, qs: [
[`How could the learner say point 1?`, `If more people take the bus, there are fewer cars, so the air is cleaner. | It links the notes into an idea with a reason.`, `Cleaner air. Fewer cars. My street at 7 a.m. Number two is cheaper. | It reads the notes aloud.`, `The air is air, and cars are cars. | It gives no information.`, `Cleaner air is because fewer cars is. | The grammar does not work.`],
[`What should come after “so the air is cleaner”?`, `A short example about the street in the morning | The notes have it ready.`, `The closing sentence of the whole talk | Two points are still to come.`, `The same sentence again, more slowly this time | Repeating adds nothing.`, `A question to the examiner about buses | You are giving a talk.`],
[`Which own idea fits best?`, `Older people can travel without help | It is a new benefit for a city.`, `Students pay less | This is point 2.`, `I don’t like buses because they are slow and crowded | The topic is about benefits.`, `There is less smoke in the streets when people take the bus | This is point 1 again.`]]}],
taskLabel: `1 minute to prepare, 2 minutes to speak`, task: `Topic: Reading books brings many benefits. Mind map: new words / relaxation / learning about other people / (your own idea). Choose two points and add your own idea.`,
check: [`Idea, reason and example for each point`, `Your own idea is new`, `You did not read the map aloud`]},

{id: 's-signpost', band: 'B1', title: `Part 3: open, guide and close your talk`,
seen: `The published exam specification asks for a long turn in front of a listener. These phrases are study advice, not a list from the exam.`,
learn: `A listener cannot look back at your words, so **tell them where you are**. This also helps you not to get lost.

**Open** with the topic and your plan: “I’m going to talk about…, and I’d like to mention three points.” **Guide:** “First of all, …”, “Another benefit is…”, “This brings me to my last point.” **Close:** “To sum up, … For me, the most important one is…”

**Pause** for a second after each point. The pause is a signpost too.`,
steps: [`Say the topic in your own words.`, `Say how many points you have.`, `Start each point with a signpost.`, `Keep the last 15 seconds for the ending.`],
traps: [`Promising three points and giving two.`, `“Firstly” before every point.`, `Ending with “That’s all”.`],
example: {label: `Model answer`, prompt: `Part 3. Topic: Learning to cook is useful for young people. Mind map: health / money / family / (your own idea).`,
text: `I’m going to talk about why young people should learn to cook. I’d like to mention three points: health, money and confidence.

First of all, cooking is good for your health. When you make your own food, you know what’s in it, so you can use less salt and sugar. When I lived alone, I ate fast food every day, and I was always tired. After I started cooking, I felt much better.

Another benefit is money. A bowl of noodles near my office costs fifty thousand dong, but I can make it at home for about twenty. If you do that four times a week, you save quite a lot in a month.

This brings me to my last point, which isn’t on the map, and that’s confidence. The first time I cooked for my parents, I was really nervous. They asked for more, and I was so proud! Small successes like this make young people believe in themselves.

To sum up, cooking keeps you healthy, saves money and makes you more confident. For me, the last one is the most important, because you can use it in every part of your life.`,
think: `The opening promises three points, and the talk gives three. Each one begins with a different signpost. “Which isn’t on the map” shows that the idea is the speaker’s own. The ending does not only repeat: it chooses the most important point and says why.`},
practice: [
{text: `**Part of a talk about volunteering**

“(1) ____ why volunteering is good for students. I have two points. (2) ____, you learn new skills. Last year I helped at a book fair, and I learnt to speak to strangers. (3) ____ you make friends. I met my best friend there.”`, qs: [
[`Which words fit gap 1?`, `I’m going to talk about | They open the talk and name the topic.`, `To sum up, | This belongs at the end.`, `As for | This moves to another option in Part 2.`, `For example, | The talk has not begun yet.`],
[`Which words fit gap 2?`, `First of all | They start the first point.`, `Finally | There is another point after this one.`, `However | There is no contrast.`, `In the end | This is for the end of a story.`],
[`Which words fit gap 3?`, `Another good thing is that | They start the second point and join a full clause.`, `First of all, | This has been used for point one.`, `The reason for the book fair is that | It changes the topic.`, `Because of | It cannot be followed by “you make friends”.`]]},
{text: `**Four endings for the same talk**

**A:** That’s all. I finished.

**B:** To sum up, volunteering teaches you skills and brings you friends. I think the friends matter more, because they stay with you.

**C:** To sum up, volunteering is also good for the environment, and I will explain this now.

**D:** So volunteering is volunteering.`, qs: [
[`Which ending is best?`, `B | It sums up and gives a final view.`, `A | It stops, but it does not close the talk.`, `C | It starts a new point.`, `D | It says nothing.`],
[`You are on your second point, and only 20 seconds are left. What is best?`, `Finish the sentence and go to your ending | A short ending is better than none.`, `Speak twice as fast to say the third point | You become hard to understand.`, `Stop speaking and wait for the time to finish | You lose the chance to close.`, `Go back to the opening | The time is almost over.`],
[`Why should you pause after each point?`, `The listener hears that a new point is coming | The pause works like a new paragraph.`, `It fills the time so that you need to say less | The pause is only about a second.`, `It shows that you have forgotten your words | A short, planned pause sounds confident.`, `The rules of the exam say that you must | No rule says this.`]]}],
taskLabel: `1 minute to prepare, 3 minutes to speak`, task: `Topic: Doing housework is good for children. Mind map: helping parents / learning skills / being active / (your own idea).`,
check: [`The opening gives the topic and the number of points`, `A different signpost for each point`, `The ending chooses the most important point`]},

{id: 's-follow', band: 'B1', title: `Part 3: the questions after your talk`,
seen: `Part 3 ends with 1 to 3 questions, and the first is the easiest. A university sample asks for a preference, a choice with a reason, and “would you rather”.`,
learn: `After your talk you get up to three questions on the **same topic**. There is no time to prepare, so keep to a simple plan: **opinion, reason, example**.

Give an opinion: “**In my opinion, … / I think … because …**” Agree or disagree politely: “**I agree, because… / I’m not sure about that, because…**” Imagine: “If I **had** more time, I **would**…”

The questions often become **harder**: first about you, then about people in general, then about society. Answer each one as well as you can, even if it is short.`,
steps: [`Listen: is it about you or about people in general?`, `Give your opinion in the first sentence.`, `Add a reason and an example that was not in your talk.`],
traps: [`Repeating your talk.`, `“I agree with you” when nobody gave an opinion.`, `“If I have a car, I would…”: say “If I had”.`],
example: {label: `Model answer`, prompt: `Part 3. Your talk was about the benefits of sport. Question: Would you rather do sport alone or with other people?`,
text: `I’d rather do sport with other people, because I’m quite lazy on my own. If I had to run alone, I’d stop after five minutes. With friends it’s different. My neighbour and I play badminton on Tuesdays and Thursdays, and when I don’t want to go, she knocks on my door! So for me, a partner is the best way to keep going.`,
think: `The first sentence makes the choice and gives a reason. “If I had to run alone, I’d stop” is an imagined situation with the right verbs. The neighbour is a new example, not one from the talk.`},
practice: [
{text: `**The talk was about learning languages.**

**Question 1:** Which language would you like to learn next?

**Question 2:** Do you think children learn languages better than adults?

**Question 3:** Should every country teach two foreign languages at school?`, qs: [
[`Which answer fits question 1?`, `I’d like to learn Korean, because I love Korean films. | A choice and a reason.`, `I learnt English when I was a child at primary school. | The question is about the future.`, `Languages are useful for everybody in the world. | It names no language.`, `Yes, I would. | It is not a yes/no question.`],
[`How does question 2 differ from question 1?`, `It asks about people in general | “Children” and “adults” are not only you.`, `It asks about your childhood | It does not ask about you.`, `It asks for a story in the past with a clear ending | It asks for an opinion.`, `It does not need an opinion | “Do you think” asks for one.`],
[`Which answer to question 3 is best?`, `I’m not sure, because some schools don’t have enough teachers. | A polite opinion with a reason.`, `I agree with you completely. | The question gave no opinion to agree with.`, `As I said in my talk, learning languages is good for the memory. | It repeats the talk and does not answer.`, `It is a school question. | It gives no opinion.`]]},
{text: `**From learners’ answers**

(4) “If I have a garden, I would grow tomatoes.” (The learner has no garden.)

(5) “In my opinion is that parks are necessary.”

(6) “I think zoos are bad.” (The learner stops here.)`, qs: [
[`How should sentence 4 be corrected?`, `If I had a garden, I would grow tomatoes. | It is imagined, so use the past form after “if”.`, `If I would have a garden, I would grow tomatoes. | “Would” does not go after “if” here.`, `If I have a garden, I grew tomatoes. | The two parts do not match.`, `If I had a garden, I grow tomatoes. | The second part needs “would”.`],
[`How should sentence 5 be corrected?`, `In my opinion, parks are necessary. | After “in my opinion” comes a normal sentence.`, `In my opinion is parks are necessary. | “Is” has no subject.`, `My opinion parks are necessary. | “In” is missing.`, `In my opinion I think that is parks necessary. | The phrase is doubled, and the order is wrong.`],
[`What should the learner in 6 add?`, `A reason and an example | An opinion alone is too short.`, `The same opinion in louder words | It adds no information.`, `A question for the examiner about other animals | You are the one who answers.`, `The name of every animal in the zoo | A list does not support the opinion.`]]}],
taskLabel: `No preparation, about 30 seconds each`, task: `Your talk was about the benefits of travelling. Answer: (1) Where would you like to travel next? (2) Is it better to travel alone or with friends? (3) Why do some people prefer to stay at home?`,
check: [`An opinion in the first sentence`, `A reason and a new example`, `“If I had…, I would…” for imagined ideas`]},

{id: 's-sounds', band: 'B1', title: `Final sounds and word stress`,
seen: `The published marking guide names single sounds, stress and intonation. Final sounds are often lost by Vietnamese speakers, so we start there.`,
learn: `In Vietnamese, the last consonant is short and quiet, and there is no final **s**. In English the **last sound carries meaning**: “rice” and “right”, “I work” and “I worked”, “one book” and “two books”.

**-ed** has three sounds: /t/ in **worked**, /d/ in **played**, and an extra syllable /ɪd/ in **wanted** and **needed**, only after t or d. **-s** has three too: /s/ **books**, /z/ **dogs**, /ɪz/ **watches**.

A long word has one **strong syllable**: ho**TEL**, **COM**fortable, eco**NOM**ic. Say it longer, louder and higher. The wrong syllable can make a word hard to recognise.`,
steps: [`Underline every final s, t, d, k and -ed in your text.`, `Say the last sound a little too strongly when you practise.`, `Highlight a word here and press Translate to hear it.`, `Learn the stress with each new word.`],
traps: [`“Work-id”: “worked” has one syllable.`, `Leaving out the -s in “she works”.`, `Giving every syllable the same strength.`],
example: {label: `Model text to read aloud`, prompt: `Read this aloud. Say every final sound, and make the strong syllables longer.`,
text: `Last week my sister **wanted** to cook for six **guests**. She **looked** at twelve **recipes**, **bought** rice, **eggs** and **vegetables**, and **started** at four o’clock. At seven she **opened** the oven, and the fish was still cold. She **laughed**, **closed** it again and **ordered** noodles from the **hotel** next door.`,
think: `“Wanted” and “started” have an extra syllable, because they end in t before -ed. “Looked” and “laughed” end in /t/. “Opened”, “closed” and “ordered” end in /d/. “Recipes” has three syllables, with the stress on the first.`},
practice: [
{text: `**Words with -ed**

washed – needed – cleaned – visited – stopped – lived`, qs: [
[`Which word has the sound /ɪd/ at the end?`, `visited | The base verb ends in t.`, `washed | It ends in /t/ and has one syllable.`, `cleaned | It ends in /d/, with no extra syllable.`, `lived | It ends in /d/, with no extra syllable.`],
[`How many syllables are there in “stopped”?`, `One | The -ed is only the sound /t/.`, `Two | An extra syllable comes only after t or d, and “stop” ends in p.`, `Three | The word is much shorter.`, `None | Every word has at least one.`],
[`Which pair ends in the same sound?`, `washed, stopped | Both end in /t/.`, `needed, washed | “Needed” ends in /ɪd/, “washed” in /t/.`, `visited, lived | “Lived” has no extra syllable.`, `cleaned, stopped | “Cleaned” ends in /d/, “stopped” in /t/.`]]},
{text: `**What the listener heard**

(4) A learner said, “I have two cat.”

(5) A learner wanted to say “I like rice”, but the listener heard “I like right”.

(6) A learner said “**HO**tel”, and the listener did not understand.`, qs: [
[`What was missing in 4?`, `The final /s/ in “cats” | It shows that there is more than one.`, `The first sound of “cat” | The listener heard “cat” clearly.`, `The word “a” | “Two” does not need “a”.`, `The stress on “have” | The problem is the ending.`],
[`What should the learner in 5 practise?`, `Holding the final /s/ | “Rice” ends in a long, soft hiss; “right” ends in a stop.`, `Speaking faster, so that nobody hears the end | It would be even less clear.`, `Using another food | The same problem would return with other words.`, `The sound /r/ | Both words begin with it.`],
[`Where is the stress in “hotel”?`, `On the second syllable | We say ho-TEL.`, `On the first syllable | This is what the learner said.`, `On both syllables equally | One syllable is always stronger.`, `There is no stress in short words of two syllables | Two-syllable words have stress too.`]]}],
taskLabel: `Record about 1 minute`, task: `Read the model text aloud and record it. Then close the text and tell the story again in your own words. Listen to both recordings.`,
check: [`You can hear every -ed and -s`, `“Wanted” and “started” have two syllables`, `The endings are still there when you speak freely`]},

{id: 's-repair', band: 'B1', title: `When a word is missing`,
seen: `The level description asks you to describe a word you cannot remember and to correct yourself. The phrases are study advice.`,
learn: `Everyone forgets words. A good speaker **keeps going**. Describe the thing by its **type, use or opposite**: “It’s a kind of…”, “You use it to…”, “It’s the opposite of…”

To get a few seconds, use a phrase, not silence: “**That’s a good question. Let me think…**”, “**How can I put this?**” One phrase is enough for each answer.

If you hear your own mistake, **fix it once and continue**: “He go… he **goes** there every day.” If there is an examiner and you did not understand, ask: “Sorry, could you say that again?”`,
steps: [`Do not stop, and do not say the Vietnamese word.`, `Say what type of thing it is.`, `Say what it does, or where you find it.`, `Go back to your idea.`],
traps: [`Saying “um” again and again.`, `Starting the whole sentence again for a small mistake.`, `“What is this in English?” Nobody will tell you in the exam.`],
example: {label: `Model answer`, prompt: `Part 1. Let’s talk about your home. What is the most useful thing in your kitchen?`,
text: `That’s a good question. Let me think… I’d say it’s the… I’ve forgotten the word, but it’s a machine that you use to mix fruit and make juice. I use it every morning. My mother buy… my mother buys fresh mangoes at the market, and in two minutes we have a healthy breakfast. Without it, I’d probably just have coffee.`,
think: `The speaker does not know “blender”, but the listener understands at once: a machine, its use, an example. “Buy… buys” is fixed in one second. The answer still has a reason and details.`},
practice: [
{text: `**Describing missing words**

(1) “It’s a small thing that you use to open a door.”

(2) “It’s the person who repairs the water pipes in your house.”

(3) “It’s, um, the thing, um, you know, the thing.”`, qs: [
[`Which word is the speaker in 1 looking for?`, `key | It is small, and it opens a door.`, `window | You do not use it to open a door.`, `lift | It is not small.`, `handbag | It may hold the thing, but it opens nothing.`],
[`How does the speaker in 2 explain the word?`, `By the job that the person does | “The person who repairs…” gives the use.`, `By giving the opposite | There is no opposite here.`, `By spelling it | No letters are given.`, `By using the Vietnamese word | The explanation is in English.`],
[`What is wrong with 3?`, `It gives no type and no use | The listener cannot guess the word.`, `It is too polite for the exam | Politeness is not the problem.`, `It describes the thing in too much detail | It gives no detail at all.`, `It uses the past tense | There is no past tense here.`]]},
{text: `**Difficult moments**

(4) You do not know what to say to a question about museums.

(5) You say “Yesterday I see a film”, and you notice the mistake.

(6) The live examiner asks a question, and you do not catch it.`, qs: [
[`What is best in 4?`, `“I don’t go to museums often, but let me think…” | It gives you time, and it already says something.`, `Ten seconds of silence, then “no” | You show no language.`, `“Next question, please.” | You should try to answer.`, `A long answer about football, which you know well | It does not answer the question.`],
[`What is best in 5?`, `“I saw a film”, and go on | Fix it once, quickly.`, `“Sorry, sorry, my English is very bad. Can I start again?” | It wastes time and sounds less confident.`, `Stop speaking about the film | The topic is fine.`, `Say “I see a film” again | The mistake stays.`],
[`What is best in 6?`, `“Sorry, could you say that again?” | It is short and polite.`, `“What?” | It sounds rude.`, `Answer a different question that you have prepared well | The examiner will notice.`, `Smile and wait for the next question | You lose the chance to speak.`]]}],
taskLabel: `Record about 1 minute`, task: `Describe these things without saying their names: an umbrella, a dentist, a map. Then play the recording to a friend. Can your friend guess all three?`,
check: [`A type and a use for each thing`, `No Vietnamese words`, `Each mistake is fixed once, then you go on`]},

{id: 's-wider', band: 'B2', title: `Part 1: say more than the basics`,
seen: `Part 1 questions are the same for every level. What changes is how you answer. The three ways to go further are study advice.`,
learn: `At B1 you answer with a reason and a detail. At B2 the same answer should show **range**: a comparison, a change over time, or a general remark.

**Then and now:** “I **used to** cook every day, but since I changed jobs I’**ve hardly had** time.” **It depends:** “On weekdays…, **whereas** at weekends…” **People in general:** “I think that’s **true of most people** my age.”

Choose exact words: not “very good” but **convenient, rewarding, peaceful**. One way to go further is enough. A Part 1 answer still takes about 20 to 30 seconds.`,
steps: [`Answer in the first sentence.`, `Give the reason or detail.`, `Go further once: then and now, it depends, or people in general.`, `Stop on a clear sentence.`],
traps: [`Turning Part 1 into a two-minute talk.`, `“I’m used to cook” when you mean “I used to cook”.`, `Using “whereas” where nothing is compared.`],
example: {label: `Model answer`, prompt: `Part 1. Let’s talk about news. How do you usually get the news?`,
text: `Mostly from my phone, on the way to work. I used to watch the evening news with my parents, and we’d argue about it over dinner, but since I moved out I’ve got into the habit of just reading headlines. It’s convenient, though I do feel I know a little about everything and not much about anything. I suspect that’s true of a lot of people my age.`,
think: `The answer is in the first sentence. “I used to…, but since I moved out…” shows a change. “Though I do feel…” adds a thoughtful limit, and the last sentence moves from the speaker to people in general. All of this takes less than half a minute.`},
practice: [
{text: `**Question:** “Do you enjoy cooking?”

**A:** Yes, I enjoy cooking because it is very good and very fun, and my food is very good.

**B:** I do, although it depends on the day. During the week I just throw something together, whereas on Sundays I’ll happily spend two hours on a soup. It’s the one time I’m not looking at a screen.

**C:** Cooking has a long history. Thousands of years ago, people discovered fire…`, qs: [
[`What makes B stronger than A?`, `It contrasts two situations and uses exact details | “Whereas” is used for a real contrast.`, `It is a yes, but A is a no | Both say yes.`, `It gives a general history of cooking in the family | It talks about the speaker’s week.`, `It has no reason in it | The last sentence gives one.`],
[`What is the problem with C?`, `It does not answer the question | It gives a history lesson.`, `It uses the wrong tense for the past | The past simple is correct.`, `It is too personal | It says nothing about the speaker.`, `It contrasts weekdays and Sundays without giving any reason | That is answer B.`],
[`Which word could replace the first “very good” in A?`, `relaxing | It says in what way cooking is good.`, `nice | It is as empty as “good”.`, `delicious | This describes food, not the activity.`, `well | An adjective is needed here.`]]},
{text: `**Parts of answers**

(4) “I ____ at the same table as my brother and do homework, but now I study alone.”

(5) “In the city you can find a doctor in ten minutes, ____ in my village it takes an hour.”

(6) “I check my messages before I even get out of bed. ____”`, qs: [
[`Which words fit 4?`, `used to sit | A past habit that has changed.`, `am used to sit | “Be used to” takes -ing and means that something feels normal.`, `have used to sit | “Used to” has no perfect form.`, `would be sitting | This is not the form for a past habit.`],
[`Which word fits 5?`, `whereas | It compares two places.`, `because | The village is not the reason.`, `so | There is no result here.`, `unless | This means “if not”.`],
[`Which sentence moves 6 to people in general?`, `I think a lot of us do that without noticing. | “A lot of us” goes beyond the speaker.`, `Then I brush my teeth, have a coffee and take the bus to work. | It continues the routine.`, `My phone is two years old. | It is a detail about the phone.`, `Messages are messages. | It says nothing.`]]}],
taskLabel: `About 30 seconds for each answer`, task: `(1) How has your neighbourhood changed? (2) Do you prefer to plan your free time or to wait and see? (3) Is there a skill you would like to have learnt as a child?`,
check: [`Each answer goes further in one way`, `No “very good” or “very nice”`, `You still stop after about 30 seconds`]},

{id: 's-weigh', band: 'B2', title: `Part 2: weigh the options`,
seen: `The task is the same as at B1: one situation, three options. The B2 level description asks for advantages and disadvantages and a supported view.`,
learn: `At B2, do not only list reasons. **Compare** the options with each other and show that you have thought about the other side.

**Concede, then answer:** “**Admittedly**, it costs more, **but** it’ll last for years.” “**Although** the course is shorter, it doesn’t include any practice.” **Compare strength:** “far more useful than”, “not nearly as flexible as”.

Say what would happen: “If they **chose** the café, they’**d have to** book weeks ahead.” Use “although” **or** “but”, never both in one sentence.`,
steps: [`Say what matters most in this situation.`, `Choose, and give two developed reasons.`, `Admit one weak point of your choice and answer it.`, `Compare each of the other two with your choice.`],
traps: [`“Although it is cheap, but…”`, `Admitting a weakness and not answering it.`, `Treating the two rejected options as completely useless.`],
example: {label: `Model answer`, prompt: `Part 2. Situation: A small company wants its twelve new employees to get to know each other. Three activities are suggested: a weekend camping trip, a cooking class, and a quiz evening in a café. Which is the best choice?`,
text: `What matters most here is that twelve strangers actually talk to each other, so I’d recommend the cooking class.

The main advantage is that people have to work together. If you’re chopping vegetables with someone you’ve never met, you soon start chatting, and it doesn’t feel forced. On top of that, everyone eats the result at the end, which gives them a second chance to talk, this time sitting down. Admittedly, not everybody can cook, but that may even help, because a burnt pancake is a good way to start a conversation.

The camping trip would probably create stronger friendships, since people would spend two whole days together. However, it asks a lot of new staff. Some have children, and others simply wouldn’t feel comfortable sharing a tent with colleagues after one week.

As for the quiz, it’s far easier to organise than the other two. The trouble is that in a quiz, the two people who know the answers do most of the talking, while the rest just listen.

So although the cooking class isn’t the cheapest idea, it’s the one where nobody can hide in a corner. That’s why I’d go for it.`,
think: `The first sentence sets a standard: people must talk. Every option is then judged by it. “Admittedly…, but…” turns a weakness into a strength. The camping trip and the quiz both get a fair advantage before the problem, and the ending goes back to the standard.`},
practice: [
{text: `**From learners’ answers**

(1) “Although the train is slower, but it is safer.”

(2) “Admittedly, the flat is small. Next, I will talk about the house.”

(3) “The online course is not nearly as good than the evening class.”`, qs: [
[`How should sentence 1 be corrected?`, `Although the train is slower, it is safer. | One linking word is enough.`, `Although the train is slower, however it is safer. | This still has two linking words.`, `Despite the train is slower, it is safer. | “Despite” is followed by a noun or -ing.`, `But the train is slower, although is safer. | The second part has no subject.`],
[`What is missing in 2?`, `An answer to the weakness | The listener now thinks the flat is a bad choice.`, `A second weakness of the flat, to be completely fair to everyone | One is enough, if you answer it.`, `An apology | There is no need for one.`, `The word “but” after “admittedly,” in the same place | “Admittedly” starts the concession; “but” comes after it.`],
[`Which word is wrong in 3?`, `than | “Not nearly as good” goes with “as”.`, `nearly | “Not nearly as” is a correct phrase.`, `good | The adjective is correct after “as”.`, `online | The course is online.`]]},
{text: `**Situation:** A village has money for one project: a library, a football pitch, or a bridge that makes the way to school shorter.

“I’d build the bridge. (4) ____. Admittedly, a pitch would bring young people together, (5) ____. As for the library, (6) ____.”`, qs: [
[`Which sentence sets a standard for (4)?`, `What matters most is the project that people need every day | All three can now be judged by it.`, `Bridges are made of wood, stone, steel or concrete | It is a fact, not a standard.`, `I have crossed a lot of bridges in my life | It does not help us to choose.`, `There are three projects | It only repeats the task.`],
[`Which ending fits (5)?`, `but it would be empty during school hours | It answers the concession, using the same standard.`, `and it would also be good for their health and their friendships | This supports the pitch even more.`, `although but it is expensive | Two linking words, and no clear idea.`, `so I’d build the pitch | This changes the choice.`],
[`Which ending fits (6)?`, `if it were built, children would still have a long walk to it | It compares the library with the bridge.`, `nobody reads books today | It is unfair and too general.`, `it is a building with many books that people can borrow for free | It describes the library but does not judge it.`, `I have nothing to say about it | Both other options need a reason.`]]}],
taskLabel: `1 minute to prepare, up to 3 minutes to speak`, task: `Situation: A university wants to help first-year students who feel homesick. Three ideas are suggested: a weekly dinner, a partner from the third year, and a free counselling service. Which is the best choice?`,
check: [`You say what matters most before you choose`, `One weakness is admitted and answered`, `The other two are compared, not only criticised`]},

{id: 's-develop', band: 'B2', title: `Part 3: develop every point`,
seen: `In the marking guide, as we read it, listing ideas belongs to the lower scores, and relevant details and examples belong to the higher ones.`,
learn: `At B1, a point is an idea, a reason and an example. At B2, add the **result or the wider meaning**: “As a result…”, “This means that…”, “That matters because…”

Use **different kinds of support**: a personal example, something many people do, a comparison, or a cause and effect. Three personal stories in a row sound less convincing.

Connect the points to each other: “**Closely linked to this is…**”, “**Quite apart from the cost, …**” The talk then sounds like one argument, not three short answers.`,
steps: [`Put the points in an order that makes sense.`, `Choose a different kind of support for each.`, `After each example, say what it shows.`, `Link the next point to the last one.`],
traps: [`An example with no conclusion.`, `Inventing percentages and studies.`, `One long point, and then no time for the others.`],
example: {label: `Model answer`, prompt: `Part 3. Topic: Working from home has benefits for employees. Mind map: saving time / family / comfort / (your own idea).`,
text: `I’d like to look at why many employees want to work from home, and I’ll concentrate on three benefits: time, family life and, something that isn’t on the map, a wider choice of jobs.

The most obvious benefit is time. In a big city, it’s quite normal to spend an hour on a motorbike in each direction. If you work at home three days a week, you get about six hours back. That’s almost a whole working day, and people can use it to sleep, study or exercise.

Closely linked to this is family life. My sister works for a software company, and since she started working at home, she’s been able to have lunch with her daughter. It sounds like a small thing, but it means that she no longer feels she has to choose between her job and her child.

The last benefit is one that people often forget. When the office doesn’t matter, neither does the address. Someone in a small town can apply for a position that used to be open only to people in the capital. As a result, talented people don’t have to leave home to have a career, and that’s good for their towns as well.

To sum up, working from home gives people time, makes family life easier and opens more doors. It won’t suit every job, of course, but where it’s possible, I think employees gain a great deal.`,
think: `Each point uses a different kind of support: a simple calculation, a personal example, and a cause with its effect. Each ends with what it shows: “almost a whole working day”, “it means that…”, “as a result”. “Closely linked to this” ties points one and two together.`},
practice: [
{text: `**One point from a talk about community gardens**

(1) Community gardens bring neighbours together. (2) In most blocks of flats, people hardly know who lives next door. (3) When they share a garden, they have a reason to meet and something to talk about. (4) In my aunt’s street, for example, two families who had never spoken now look after each other’s children. (5) ____`, qs: [
[`What does sentence 2 do?`, `It gives the background that makes the point matter | We now see the problem that the garden solves.`, `It gives the example | The example is in sentence 4.`, `It introduces a completely different benefit of gardens | It is about the same point.`, `It closes the talk | The point has only just begun.`],
[`Which sentence fits best at (5)?`, `So a few vegetables can turn strangers into friends. | It says what the example shows.`, `My aunt is fifty-two and works in a hospital near the river. | It is a detail with no purpose.`, `Scientists say that 93% of gardens make friends. | Do not invent numbers.`, `In my uncle’s street there is also a garden. | It is a second example with no conclusion.`],
[`The next point is “fresh food”. Which link is best?`, `Quite apart from the friendships, people also eat better. | It closes one point and opens the next.`, `Firstly, fresh food. | This is the second point.`, `However, fresh food is also a benefit. | “However” shows a contrast, and there is none.`, `Number two on the mind map that I have here is fresh food. | It reads the map aloud.`]]},
{text: `**Plan for a talk: “Museums are useful for a city”**

Point 1: tourists – my trip to Hoi An

Point 2: education – my school trip in 2015

Point 3: own idea – my visit last week`, qs: [
[`What is the weakness of this plan?`, `All three points use personal trips as support | Use different kinds of support.`, `It has too few points | Three is enough.`, `There is an own idea in it, which is not allowed in the exam | It is allowed.`, `The topic is missing | It is in the title.`],
[`Which support would be better for point 1?`, `Visitors who stay longer also pay for hotels and meals | It is cause and effect, and it fits a city.`, `I took many beautiful photos when I was there | It is still a personal trip.`, `Tourists are people who travel to other places for pleasure | It is a definition.`, `I like tourists | It does not support the point.`],
[`Which is a real own idea for point 3?`, `Old buildings are saved when they become museums | It is new, and it is good for the city.`, `Museums teach children about history | This is point 2.`, `My visit last week was pleasant because it was raining outside | It is an event, not a benefit for the city.`, `Foreign visitors spend money | This is point 1.`]]}],
taskLabel: `1 minute to prepare, 3 minutes to speak`, task: `Topic: Learning to manage money early is important for young people. Mind map: independence / avoiding debt / planning for the future / (your own idea).`,
check: [`Three points with three different kinds of support`, `Every example ends with what it shows`, `The points are linked to each other`, `No invented numbers`]},

{id: 's-why', band: 'B2', title: `Part 3 questions: causes, effects, solutions`,
seen: `A university guide shows questions about problems, “should” and government policy. In the published plan, the second question is aimed at B2.`,
learn: `After the easy question come questions about **people and society**: Why does this happen? What are the effects? What should be done? Speak about groups: **many young people, parents, local authorities**.

**Cause:** “One reason is that…”, “This is largely **due to**…” **Effect:** “This **leads to**…”, “As a consequence, …” **Solution:** “One thing the city **could** do is…”, “Parents **should be encouraged to**…”

One cause explained well is better than four causes named. Say **how** the cause works, step by step.`,
steps: [`Decide: cause, effect or solution?`, `Give one main idea about a group of people.`, `Explain how it works, step by step.`, `Add a limit or a short ending.`],
traps: [`Giving solutions when the question asks for causes.`, `“Due to people are busy”: say “because people are busy”.`, `“The government should solve this problem”, with no idea how.`],
example: {label: `Model answer`, prompt: `Part 3. Your talk was about the benefits of public transport. Question: Why do so many people still prefer to use their own vehicle?`,
text: `I think the main reason is that public transport isn’t reliable enough yet. If your bus is twenty minutes late once, that’s annoying, but if you can never be sure, you can’t plan your morning. So people buy a motorbike, and once they’ve paid for it, they use it for everything, even a trip to the corner shop. Then there are fewer passengers, and the bus company runs fewer buses, which makes the problem worse. Of course, comfort plays a part too, but if the buses came every five minutes, I’m sure a lot of people would change their minds.`,
think: `The question asks “why”, and the whole answer is about causes. One cause is followed step by step: late buses, a motorbike, fewer passengers, fewer buses. “Of course, comfort plays a part too” shows that the speaker knows it is not the only cause.`},
practice: [
{text: `**Question:** “What are the effects of spending too much time on social media?”

**A:** People should turn off their phones at night, and schools should teach them how.

**B:** One effect is that people compare themselves with others all the time. They only see the best moments of other people’s lives, so their own life begins to look dull, and that can make them unhappy.

**C:** There are effects on health, eyes, sleep, friends, study, money and time.`, qs: [
[`Which answer is best?`, `B | One effect is explained step by step.`, `A | It gives solutions, not effects.`, `C | It lists seven things and explains none.`, `A and C together | A would still be off the question.`],
[`How does B show the steps?`, `With “so” and “that can make them” | They show one thing leading to another.`, `With numbers and a study from a university | There are no numbers in B.`, `By telling a story from the speaker’s own childhood | B speaks about people in general.`, `By repeating “one effect” | It is said only once.`],
[`How could C be improved quickly?`, `Keep one effect and explain it | Depth is better than a list.`, `Add three more effects to make the answer longer | The list would only grow.`, `Say the list more slowly and with more feeling | The content is still a list.`, `Begin with “In my opinion” | This does not develop anything.`]]},
{text: `**From learners’ answers**

(4) “Many children are overweight due to they eat too much sugar.”

(5) “The government should solve the traffic problem.”

(6) “This leads that young people leave the village.”`, qs: [
[`How should 4 be corrected?`, `…because they eat too much sugar. | “Because” is followed by a full clause.`, `…because of they eat too much sugar. | “Because of” is followed by a noun.`, `…due to eat too much sugar. | “Due to” is followed by a noun or -ing.`, `…due they eat too much sugar. | “Due” cannot stand alone here.`],
[`Which addition helps 5 most?`, `For example, it could make buses free before 7 a.m. | It says exactly what could be done.`, `The traffic problem is a very serious problem that we must solve now. | It repeats the problem.`, `The government is responsible for everything. | It gives no idea how.`, `I hate traffic. | It is a feeling, not a solution.`],
[`How should 6 be corrected?`, `This leads young people to leave the village. | “Lead somebody to do something”.`, `This leads to young people leave the village. | After “to” you need “leaving”.`, `This is lead young people leave the village. | The verb forms are wrong.`, `This leads for young people to leaving the village. | “Lead” does not take “for” here.`]]}],
taskLabel: `No preparation, about 40 seconds each`, task: `Your talk was about the benefits of city life. Answer: (1) Why do young people move to big cities? (2) What effect does this have on the villages they leave? (3) What could be done to keep young people in the countryside?`,
check: [`You gave a cause, then an effect, then a solution`, `Each idea is explained in two or three steps`, `The solution says who does what`]},

{id: 's-flow', band: 'B2', title: `Keep talking: rephrase and correct`,
seen: `In the marking guide, as we read it, short hesitation and some self-correction still belong to good scores. The phrases are study advice.`,
learn: `Fluent does not mean fast. It means **long stretches without broken sentences**. Pause **between ideas**, not in the middle of a phrase.

Buy time with something **useful**: say the question again in other words (“Whether rich people are happier… well, …”), or say what kind of answer is coming (“There are two sides to this.”).

If a sentence goes wrong, **change direction**: “**What I mean is…**”, “**Or rather, …**”, “**Let me put it another way.**” If you do not know the exact word, use a wider one: “a skin problem” for “eczema”.`,
steps: [`Start with a short, easy sentence.`, `Pause after an idea, and breathe.`, `Correct a mistake only if it changes the meaning or takes one second.`, `Record yourself and count the long silences.`],
traps: [`The same filler ten times: “you know”, “like”, “actually”.`, `Correcting every small thing.`, `Speaking faster when you are nervous.`],
example: {label: `Model answer`, prompt: `Part 3. Question: Do you think money makes people happier?`,
text: `Whether money makes people happier… well, there are two sides to this. If you’re worried about the rent, then yes, more money would take away a lot of stress. But above a certain point I don’t think it changes much. My old boss, for instance, was extremely wealthy, and he was always… how shall I put it… he could never switch off. He’d answer emails at his son’s birthday party. So money can remove problems, or rather, it can remove some problems, but it doesn’t give you the time to enjoy your life.`,
think: `Repeating the question and “there are two sides to this” give the speaker several seconds, and both are useful to the listener. The speaker does not find “workaholic”, so “he could never switch off” does the job. “Or rather” makes the idea more exact.`},
practice: [
{text: `**Three ways to say the same thing** ( / = a pause )

**A:** I think that / cities are noisy / but / people stay there / because of the / jobs.

**B:** I think / that cities are / noisy but people / stay there because / of the jobs.

**C:** I think cities are noisy, / but people stay there because of the jobs.`, qs: [
[`Which is the easiest to follow?`, `C | The pause comes between two ideas.`, `A | There are pauses before “but” and “jobs” that break the phrases.`, `B | The pauses cut phrases such as “are noisy”.`, `All three are the same | The words are the same, but the pauses are not.`],
[`What should the speaker of B practise?`, `Saying groups of words that belong together | “Because of the jobs” is one group.`, `Speaking with no pauses at all for a whole minute | Pauses between ideas help.`, `Using shorter words, such as “big” and “bad” | The words are not the problem.`, `Speaking louder | The problem is where the pauses come.`],
[`Where would a pause be worst in “My brother works in a hospital, so he’s often tired”?`, `between “a” and “hospital” | These two words belong together.`, `after “hospital” | This is a natural place.`, `before “so” | It is the same natural place.`, `after “tired” | The sentence ends here.`]]},
{text: `**Difficult moments**

(4) You say, “Most people can’t afford a house,” but you meant “many young people”.

(5) You do not know the word “landlord”.

(6) The question is “Is competition good for children?” and your mind is empty.`, qs: [
[`What is best in 4?`, `“…or rather, many young people can’t.” | It makes the idea exact without stopping.`, `“Sorry, that was wrong. Please forget my last answer.” | There is no need to apologise.`, `Say nothing about it, although the meaning is now different | Here the correction matters.`, `Start the whole talk again from the beginning | One phrase is enough.`],
[`What is best in 5?`, `“the person who owns the flat” | The listener understands at once.`, `Stop and try to remember the word for ten seconds | The silence costs more than the word.`, `Use the Vietnamese word and continue | The listener may not know it.`, `“the house man” | This is not clear.`],
[`What is best in 6?`, `“Whether competition helps children… I’d say it depends on the age.” | It buys time and begins the answer.`, `“You know, like, actually, it’s, like, you know…” | These words give nothing to the listener.`, `“This is a very interesting and very important question for all of us today.” | It is long and empty.`, `“No comment.” | You should try to answer.`]]}],
taskLabel: `The same answer three times: 90, 60, 45 seconds`, task: `Answer this question in 90 seconds: Is it better to live near your family or to live far away? Then give the same answer in 60 seconds, and again in 45. Keep the main ideas each time.`,
check: [`You pause between ideas, not inside phrases`, `No filler more than twice`, `The third version is clear, not only fast`]},

{id: 's-stress', band: 'B2', title: `Sentence stress and linking`,
seen: `The published marking guide names stress and intonation as well as single sounds. The exercises are our own.`,
learn: `In Vietnamese every syllable has about the same weight. In English some words are **strong** and the others are short and quick. Stress the **words that carry meaning**: nouns, main verbs, adjectives, adverbs, “not”.

Small words are weak: **to, of, a, the, and, can, was**. “I can **SWIM**” (weak “can”), but “I **CAN’T SWIM**”. If you stress “can”, people may hear “can’t”.

**Link** a final consonant to a vowel that follows: “pick‿it‿up”, “an‿hour‿ago”. This also helps you to keep the final sound.`,
steps: [`Mark the three or four strongest words in a sentence.`, `Say only those words, with a steady beat.`, `Add the small words, keeping the same beat.`, `Link consonant to vowel.`],
traps: [`Stressing every word.`, `Dropping small words completely. They are weak, not gone.`, `Linking so much that final sounds disappear.`],
example: {label: `Model text to read aloud`, prompt: `Read this aloud. Stress the words in bold, and say the other words quickly.`,
text: `I’d **recommend** the **evening** class. It’s **not** the **cheapest** option, but the **teacher** is **excellent**, and you can **practise** with **other** people. An **online** course is **easy** to **start**, but it’s even **easier** to **give** it **up**.`,
think: `The strong words alone tell the message: recommend, evening, not cheapest, teacher excellent. “Can” is weak in “you can practise”. Link “it’s‿even”, “an‿online”, “give‿it‿up”.`},
practice: [
{text: `**Sentences to say**

(1) “The best thing to do is to talk to your teacher.”

(2) “She can drive, but she can’t park.”

(3) “I lived in Hue for a year.”`, qs: [
[`Which words are normally strong in 1?`, `best, thing, talk, teacher | They carry the message.`, `the, to, is, to, to, your | These are the small, weak words.`, `every word | Then nothing stands out.`, `only “is” | It carries little meaning here.`],
[`How should “can” and “can’t” sound in 2?`, `“can” weak, “can’t” strong | The stress helps the listener to hear the difference.`, `“can” strong, “can’t” weak | The listener may hear the opposite.`, `both weak and very short, so that they sound exactly the same | The meaning would be lost.`, `both silent | Small words never disappear.`],
[`Which words in 3 link together?`, `lived‿in | A final consonant meets a vowel.`, `I‿lived | “Lived” begins with a consonant.`, `Hue‿for | “For” begins with a consonant.`, `a‿year | “Year” begins with a consonant sound.`]]},
{text: `**What went wrong?**

(4) A learner says each word with the same strength, like a list.

(5) A learner says, “I want go beach,” because small words are “weak”.

(6) A learner says “pick it up” as “pi’ i’ uh”.`, qs: [
[`What should the learner in 4 do first?`, `Choose the key words and make them longer and louder | The others become shorter by themselves.`, `Speak faster from the beginning to the end of every sentence | Every word would still be equal.`, `Pause after every word | This makes the list effect stronger.`, `Use more small words | The number of words is not the problem.`],
[`What is the mistake in 5?`, `Weak words were left out | Say “I want to go to the beach”, with quick “to” and “the”.`, `Strong words were left out | “Want”, “go” and “beach” are there.`, `The stress is on the wrong syllable of “beach” | “Beach” has only one syllable.`, `The words are linked too much | The problem is missing words.`],
[`How can the learner in 6 keep the final sounds?`, `Move each one to the next word: “pi-ki-tup” | Linking keeps the consonant alive.`, `Leave them out, because native speakers never say them | They link them; they do not drop them.`, `Add a vowel after each one: “pick-uh it-uh up-uh” | This adds syllables that do not exist.`, `Use a different verb, such as “take” | The same sounds return in other phrases.`]]}],
taskLabel: `Record about 2 minutes`, task: `Read the model text aloud twice: first with a clap on every strong word, then without clapping. After that, record your own advice to a friend about the best way to learn English, with the same rhythm.`,
check: [`You can hear three or four strong words in each sentence`, `“Can” is weak and “can’t” is strong`, `Final sounds are linked, not lost`]},

{id: 's-abstract', band: 'C1', title: `Part 1: make a small question interesting`,
seen: `Part 1 questions stay simple at every level, so the C1 part is only in your answer. The advice is ours.`,
learn: `At C1 you do not need a longer answer. You need a more **precise** one: a clear position, an exact detail and a **closing remark** that says something new.

**Qualify:** “**on the whole**”, “**more often than not**”, “**up to a point**”. **Stress one thing:** “**What** I value most **is**…”, “**It’s** the silence **that** I miss.” **Close:** “…, **which probably says more about me than about the city**.”

Keep the tone **natural**. Part 1 is conversation. “Moreover” and “in conclusion” sound like an essay.`,
steps: [`Take a position, with a limit if you need one.`, `Support it with one exact detail.`, `Close with a remark that the listener did not expect.`],
traps: [`Rare words that do not fit a conversation.`, `A closing remark that only repeats the first sentence.`, `“What I like it is…”: say “What I like is…”`],
example: {label: `Model answer`, prompt: `Part 1. Let’s talk about your daily journey. Do you enjoy your journey to work or school?`,
text: `On the whole I do, which surprises people, because it takes fifty minutes. What I enjoy isn’t the traffic, obviously; it’s the fact that nobody can ask me for anything. I’ve listened to entire novels on that bus. In fact, when I was offered a job five minutes from my flat last year, one of the things that put me off was losing that time. I suppose it’s the only part of the day that really belongs to me.`,
think: `“On the whole” limits the claim. “What I enjoy isn’t…; it’s…” puts the stress on one idea. The job offer is an exact detail that proves it, and the last sentence explains the real reason instead of repeating the first. The words themselves are simple.`},
practice: [
{text: `**Question:** “Do you like living near your family?”

**A:** I do, up to a point. My mother lives two floors below us, so there’s always soup when one of us is ill, but there’s also always an opinion about the curtains. What I’ve learnt is to lock the door, and to open it quickly when she rings.

**B:** Moreover, living in close proximity to one’s relatives is of paramount importance. In conclusion, it is highly beneficial.

**C:** Yes, I like it very much, because I love my family, and my family loves me.`, qs: [
[`Why is A the strongest?`, `It takes a limited position and proves it with exact details | The soup and the curtains show both sides.`, `It uses the rarest words of the three | Its words are simple.`, `It does not take a position | “Up to a point” is a position.`, `It tells the listener everything about the speaker’s mother and her flat | It chooses two details.`],
[`What is the problem with B?`, `The style is an essay’s, and nothing in it is personal | Part 1 is a conversation about you.`, `The grammar is wrong in both sentences | The grammar is correct.`, `It says that families are not important | It says the opposite.`, `It is too informal | It is much too formal.`],
[`Which closing remark would improve C?`, `Though I suspect we love each other more with a street between us. | It adds a new and personal idea.`, `So that is why I like living near my family very much indeed. | It repeats the first sentence.`, `Families are found in every country. | It is a general fact.`, `Thank you for your question. | It adds nothing.`]]},
{text: `**From learners’ answers**

(4) “What I like it is the quiet.”

(5) “It’s the people who makes this town special.”

(6) “I always, never, ever eat breakfast at home.” (The learner does eat at home on some days.)`, qs: [
[`How should 4 be corrected?`, `What I like is the quiet. | “What” already means “the thing that”.`, `What do I like is the quiet. | This is not a question.`, `That I like is the quiet. | “What” is needed.`, `What I like it, the quiet. | “It” is still extra, and the verb is missing.`],
[`How should 5 be corrected?`, `It’s the people who make this town special. | The verb agrees with “people”.`, `They’re the people who makes this town special. | The verb is still singular.`, `It’s the people make this town special. | “Who” or “that” is needed here.`, `It’s the people which make this town special. | For people, use “who” or “that”.`],
[`Which phrase fits the truth in 6?`, `More often than not, I skip breakfast. | It means “usually”, and it leaves room for exceptions.`, `I have never eaten breakfast at home in my whole life. | This is not true.`, `Without exception, I skip breakfast. | There are exceptions.`, `I skip breakfast no matter what happens at home or at work. | This allows no exceptions either.`]]}],
taskLabel: `About 30 seconds for each answer`, task: `(1) What kind of weather do you like? (2) Do you keep old things? (3) Is there a sound that reminds you of your childhood?`,
check: [`A position with an honest limit`, `One detail that only you could give`, `The closing remark says something new`, `It still sounds like conversation`]},

{id: 's-standards', band: 'C1', title: `Part 2: judge all three by the same standards`,
seen: `The task does not change at C1. Using the same two standards for all three options is study advice.`,
learn: `A strong C1 answer is an **argument**, not a list. Name **two standards** that the situation itself demands, then judge **every** option by both.

“**Two things seem to me decisive here: … and …**” “**On both counts, …**” “**It does well on the first, but falls short on the second.**”

Then answer the **strongest objection** to your choice: “**You could argue that…, and that’s a fair point. Even so, …**” You may also add a condition: “**provided that** someone checks it every week”.`,
steps: [`In the preparation minute, write two standards and give each option + or –.`, `Name the standards and your choice.`, `Judge your choice, then the other two, by both.`, `Raise the strongest objection and answer it.`],
traps: [`Standards that fit any situation, such as “good” and “cheap”.`, `Judging one option by price and another by fun.`, `An objection that nobody would make.`],
example: {label: `Model answer`, prompt: `Part 2. Situation: Your town wants to reduce the amount of plastic that people throw away. Three measures are suggested: a tax on plastic bags, lessons in schools, and free water points in the streets. Which is the best choice?`,
text: `Two things seem to me decisive here: how soon the measure would change people’s behaviour, and whether the change would last once the town stopped talking about it. On both counts, I’d choose the tax on plastic bags.

It works fast because it reaches people at the exact moment they make the decision. You’re standing at the till, you’re asked to pay a little extra, and you remember the bag you’ve got at home. And it lasts, because the reminder comes back every time you shop.

The lessons do well on the second count. Children who grow up caring about waste may well care for life. But the effect is slow; we’d be waiting ten years for today’s pupils to do the family shopping.

With the water points it’s the other way round. They’d be popular from the first week, particularly in summer, but they deal with one kind of plastic only, and they’re useful just as long as somebody keeps them clean. I’m not convinced that would still be happening in three years.

Now, you could argue that a tax hits poorer families hardest, and that’s a fair point. Even so, nobody has to pay it: a cloth bag solves the problem, and the town could give one to every household on the first day.

So, provided that it starts with those free bags, the tax is the only one of the three that is both quick and lasting.`,
think: `The standards come from the situation: a town that wants less waste, now and later. Each option is judged by both, and “with the water points it’s the other way round” makes the comparison easy to hear. The objection is a serious one, and the answer to it becomes a condition in the last sentence.`},
practice: [
{text: `**Situation:** A hospital wants to make waiting less stressful for patients. Options: a screen that shows the waiting time, a small garden, volunteers who talk to people.

**Notes of learner A:** standards: reaches every patient / works on a busy day

**Notes of learner B:** standards: nice / not expensive`, qs: [
[`Why are A’s standards better?`, `They come from this situation | A hospital is busy, and all kinds of patients are waiting.`, `They are longer and use more difficult words | Length is not the point.`, `They show that money never matters in any decision like this | They do not say this.`, `They can be used for any topic | That is true of B’s standards.`],
[`By A’s standards, what can be said against the garden?`, `Patients who cannot walk would hardly use it | It does not reach everyone.`, `Gardens are usually green and pleasant places to sit in | This is not against it, and it uses no standard.`, `The garden is more boring than a screen with films | “Boring” is not one of A’s standards.`, `The speaker has never liked gardens | A personal taste is not a standard.`],
[`Learner A chooses the screen. Which objection is the strongest?`, `A patient who sees “three hours” may feel worse. | It attacks the aim itself: less stress.`, `Some people prefer blue screens to black ones. | It is a small matter.`, `Screens were invented a long time ago in another country. | It is not an objection.`, `The garden is also a good idea, and so are the volunteers. | It says nothing against the screen.`]]},
{text: `**Parts of an answer**

“(4) ____: how many people it helps, and how long it lasts. The concert (5) ____, but falls short on the second: by Monday it’s over. (6) ____ that a playground needs repairs, and that’s a fair point. Even so, children would use it every day for years.”`, qs: [
[`Which words fit gap 4?`, `Two things seem to me decisive | They name the standards.`, `There are two options | The options are the concert and the playground, not these.`, `To sum up my whole talk | The argument is just beginning.`, `I have two questions for you | The speaker is not asking.`],
[`Which words fit gap 5?`, `does well on the first | “But falls short on the second” completes the contrast.`, `falls short on both counts | Then “but” would make no sense.`, `is the first | It is not about order.`, `does well on both counts | The next words say that it does not.`],
[`Which words fit gap 6?`, `You could argue | They introduce an objection fairly.`, `It is completely wrong | The speaker then says it is a fair point.`, `Provided | This gives a condition, not an objection.`, `I’d recommend | This gives a choice.`]]}],
taskLabel: `1 minute to prepare, up to 3 minutes to speak`, task: `Situation: A newspaper that is losing readers can afford one change: a free website, a weekend magazine with longer stories, or a phone app with short videos. Which is the best choice?`,
check: [`Two standards that come from the situation`, `All three options are judged by both`, `The strongest objection is raised and answered`]},

{id: 's-complex', band: 'C1', title: `Part 3: a complex talk with a real ending`,
seen: `In the marking guide, as we read it, the highest scores mention ideas developed in depth, a tight structure and a suitable conclusion.`,
learn: `Give your talk **one controlling idea**, and let every point serve it. “Travel has three benefits” is a list. “Travel is worth it **because it makes us uncomfortable**” is an idea.

Order the points so that they **grow**: from the obvious to the surprising, or from one person to all of society. Use turns that show the relation: “**That alone would be reason enough, but…**”, “**What is less often noticed is…**”

**The ending** should answer “So what?” Return to the controlling idea, add a limit or a consequence, and **stop**. Do not list your points again.`,
steps: [`Find the idea that connects the points in the map.`, `Order the points so that the strongest comes last.`, `Write the last sentence during the preparation minute.`, `Keep one thing from the opening and return to it at the end.`],
traps: [`A controlling idea that is announced and then forgotten.`, `“In conclusion” followed by the same list.`, `Long sentences that you cannot finish.`],
example: {label: `Model answer`, prompt: `Part 3. Topic: Learning about the past is important. Mind map: understanding the present / avoiding mistakes / identity / (your own idea).`,
text: `When people defend the study of history, they usually say that it teaches us facts. I’d like to suggest that it does something more useful: it teaches us to doubt what seems natural.

Take the world around us. We tend to think that the way we live now is simply the way things are. Then you find out that your grandparents’ street had no electricity, or that weekends are a fairly recent invention, and suddenly the present looks less like nature and more like a set of decisions. That alone would be reason enough to open a history book.

It also bears on the idea of avoiding mistakes. I don’t believe that history repeats itself neatly, so it can’t give us instructions. What it can do is make us suspicious. Once you’ve read about a few projects that everybody was sure would work, you ask better questions about the next one.

What is less often noticed is what this does for identity. We’re inclined to treat our traditions as if they’d always existed. My family, for example, was very proud of an old recipe, until an aunt admitted that she’d found it in a magazine in 1985. Oddly enough, we like it even more now. Knowing where something really comes from doesn’t destroy it; it allows you to choose it.

So I’d say that the past matters, not because it tells us what to do, but because it shows us that things could have been different. And if they could have been different then, they can be different now. That, for me, is worth more than any number of dates.`,
think: `One idea, doubting what seems natural, runs through all three points, and the points grow from the street to the family to the future. The links show relations: “It also bears on…”, “What is less often noticed…” The ending does not list the points again; it draws a consequence, and “any number of dates” returns to the “facts” of the opening.`},
practice: [
{text: `**Topic:** Silence is valuable in modern life. **Mind map:** better concentration / health / listening to others / (your own idea)

**Four openings**

**A:** Silence has three benefits: concentration, health and listening.

**B:** We usually think of silence as something missing. I’d like to argue that it’s something we have to make.

**C:** Nowadays, in our modern society, silence is a very hot topic all over the world.

**D:** I don’t like noise, and my neighbour has a dog.`, qs: [
[`Which opening gives a controlling idea?`, `B | Every point can now show how silence is made, and why.`, `A | It is a clear list, but there is no idea that connects it.`, `C | It would fit any topic.`, `D | It is an example with no idea yet.`],
[`Which order grows best?`, `concentration, health, listening to others | It moves from my work to my body to other people.`, `listening to others, listening to music, listening to the teacher, concentration | Two of these are not on the map, and they overlap.`, `any order, because the listener cannot see it | The listener hears whether it grows.`, `all three at the same time | They would not be developed.`],
[`Which ending fits opening B?`, `So if we want silence, we’ll have to plan it, as we plan a meal. | It returns to “something we have to make”.`, `In conclusion, silence is good for concentration, good for health and good for listening. | It is only the list.`, `Another important benefit of silence is that it is completely free of charge. | It starts a new point.`, `That’s everything on the map. | It stops, but it does not end the argument.`]]},
{text: `**Parts of a talk about failure**

(4) “Failure shows you what doesn’t work. ____, but it also shows other people that you dared to try.”

(5) “____ is how kind people become after they’ve failed themselves.”

(6) The speaker has 30 seconds left. The ending in the notes is: “not the opposite of success – the price of it”.`, qs: [
[`Which words fit gap 4?`, `That alone would be useful | They accept the first idea and lead to a bigger one.`, `That is completely wrong | The speaker does not reject the first idea.`, `For example, a test | After an example, “but it also” does not follow.`, `In conclusion | The argument is still growing.`],
[`Which words fit gap 5?`, `What is less often noticed | They start a surprising point, and the grammar fits “is how…”.`, `Less people notice it | Then the sentence has two main verbs.`, `Secondly | An adverb cannot be the subject of “is”.`, `Not noticing | The meaning would be different and unclear.`],
[`What should the speaker in 6 do?`, `Finish the point and say the prepared ending calmly | This is why the last sentence was written first.`, `Add one more example, because examples always make a talk better | There would be no time for the ending.`, `Leave out the ending, because the listener already knows the topic | The ending gives the talk its meaning.`, `Read the notes aloud exactly as they are | Notes are not sentences.`]]}],
taskLabel: `1 minute to prepare, 3 minutes to speak`, task: `Topic: Small habits can change a person’s life. Mind map: health / relationships / learning / (your own idea).`,
check: [`One controlling idea that you can say in one sentence`, `The points grow and do not repeat`, `The ending answers “So what?”`]},

{id: 's-careful', band: 'C1', title: `Part 3 questions: careful claims`,
seen: `In the published plan, the last follow-up question is aimed at C1. We have seen few real ones, so the question types here are partly our guess.`,
learn: `The hardest question is often about **values, causes or the future**. Nobody expects you to know the answer. Show that you can **think aloud** in an orderly way.

Match your words to how **sure** you are: “is **bound to**” (certain), “may **well**” (likely), “I **doubt** whether” (unlikely), “it’s **hard to say**, but…”. “Everyone will…” is easy to attack.

**Divide the question** if it is too big: “It depends on what we mean by…”, “I’d separate two things here.” Then take a position. An answer that only says “it depends” is not finished.`,
steps: [`Ask yourself: values, causes or the future?`, `Divide the question, or define one word in it.`, `Take a position, exactly as strong as your reasons.`, `Give the other side one sentence, and close.`],
traps: [`So many “maybe”s that no opinion is left.`, `“The technology will absolutely replace all teachers.”`, `Defining a word and then not using the definition.`],
example: {label: `Model answer`, prompt: `Part 3. Your talk was about the benefits of technology in education. Question: To what extent will teachers still be needed in the future?`,
text: `I think it depends on what we mean by teaching, so I’d separate two things. If teaching means explaining a rule and checking the answers, machines are bound to take over a good deal of it, and in some places they already have. But there’s another side, which is noticing that the quiet boy in the corner has stopped trying, and knowing what to say to him. I doubt whether a program will do that well any time soon, and even if it did, I’m not sure he’d care in the same way, because part of what helps is that a real person has taken the trouble. So my guess is that there may well be fewer teachers, but the ones who remain will matter more, not less.`,
think: `The big question is divided in two, and each half gets its own level of certainty: “bound to”, “I doubt whether”, “may well”. “Even if it did” meets an objection before anyone raises it. The last sentence takes a clear position, so the answer does not stop at “it depends”.`},
practice: [
{text: `**Question:** “Will people still read printed books in fifty years?”

**A:** It’s hard to say. Maybe yes, maybe no. It depends on many things. Who knows?

**B:** No. In fifty years there will be absolutely no printed books anywhere on earth.

**C:** I suspect they will, though for different reasons. For plain information, paper is bound to lose. But a book is also an object that people give, keep and lend, and that may well survive, rather as candles survived electric light.`, qs: [
[`What is the weakness of A?`, `It is careful, but it takes no position | The listener learns nothing about the speaker’s view.`, `It is far too certain about the future | It is not certain at all.`, `It answers a question about the past | It is about the future, but it is empty.`, `It uses words that are too formal for the speaking exam | The words are informal.`],
[`What is the weakness of B?`, `One single book would prove it wrong | The claim is stronger than any reason for it.`, `It does not answer the question that was asked | It answers, with “No”.`, `It is too careful | It is not careful at all.`, `It divides the question into too many small parts | It does not divide it.`],
[`How does C use certainty?`, `A different level for each half of the question | “Bound to” for information, “may well” for the object.`, `The same level from the first word to the last | The levels change.`, `No certainty, because it is only a comparison with candles | The comparison supports a claim.`, `It avoids the future completely and speaks about electric light | It speaks about both.`]]},
{text: `**Make the claim fit**

(4) The speaker has strong reasons: “With so many new flats being built, the traffic ____ get worse.”

(5) The speaker thinks it is unlikely: “____ people will give up their cars for this.”

(6) “Is success a matter of luck?” – “____”`, qs: [
[`Which words fit 4?`, `is bound to | They mean “it is almost certain”.`, `might possibly perhaps | Three weak words hide a strong reason.`, `is bound | “To” is missing before “get”.`, `is unlikely to | This is the opposite meaning.`],
[`Which words fit 5?`, `I doubt whether | They show that the speaker thinks it is unlikely.`, `I have no doubt that | This means that the speaker is sure.`, `I doubt about | “Doubt” takes no “about” before a clause.`, `There is every chance that | This means that it is likely.`],
[`Which beginning is best for 6?`, `I’d separate getting a chance from using it. Luck decides the first, work the second. | It divides the question and takes a position.`, `It depends. | It is a start, but there is nothing after it.`, `The dictionary says that success is “the achievement of an aim”, and luck is “chance”. | Definitions alone do not answer.`, `Success is always only hard work and nothing else. | It is easy to attack.`]]}],
taskLabel: `No preparation, about 1 minute each`, task: `Your talk was about the benefits of living in a multicultural city. Answer: (1) Why are some people afraid of change? (2) Should a city protect its traditions, or let them disappear? (3) Will cities around the world become more and more alike?`,
check: [`Every question is divided, or one word is defined`, `The level of certainty fits the reasons`, `You never stop at “it depends”`]},

{id: 's-meaning', band: 'C1', title: `Stress and intonation for meaning`,
seen: `In the marking guide, as we read it, the highest pronunciation scores mention stress and intonation that show meaning. The exercises are our own.`,
learn: `At C1 your voice should **show the argument**. Move the strongest stress, and the meaning changes: “**I** didn’t say he was late” (someone else did), “I didn’t say **HE** was late” (another person was).

**Contrast:** stress the two words that differ: “It’s not the **price**, it’s the **time**.” **Old and new:** information already mentioned becomes weak; the new word is strong.

**Rising or falling:** the voice usually **falls** when an idea is finished, and stays up or **rises** a little when more is coming: “They’re cheap ↗, they’re quick ↗, and they’re safe ↘.”`,
steps: [`Find the one word that carries the point of the sentence.`, `Say it longer, higher and clearer.`, `Let words that were already mentioned become weak.`, `Let your voice fall at the end of each finished idea.`],
traps: [`The same tune for every sentence.`, `Always stressing the last word, even when it is old information.`, `Rising at the end of every statement, so that you sound unsure.`],
example: {label: `Model text to read aloud`, prompt: `Read this aloud. The strongest word in each part is in bold. ↗ means that your voice stays up, ↘ that it falls.`,
text: `People say the library is too **small** ↘. I don’t think **size** is the problem ↘. The problem is the **opening** hours ↘. It’s **closed** when students are **free** ↗, and it’s **open** when they’re in **class** ↘. So before we build a **bigger** one ↗, why don’t we try opening **this** one in the **evening** ↘?`,
think: `“Size” is strong because it is rejected, and “opening” because it replaces it. “Problem” is weak the second time, because it is old information. “Closed – free” and “open – class” are two contrasts. “Bigger” is set against “this”, so the listener hears the argument in the voice as well as in the words.`},
practice: [
{text: `**One sentence, different meanings** (the word in capitals is the strongest)

(1) “I thought YOU were cooking tonight.”

(2) “I thought you were cooking TONIGHT.”

(3) “We don’t need more TIME. We need more ____.”`, qs: [
[`What does the speaker mean in 1?`, `You, and not somebody else | The stress sets “you” against another person.`, `Tonight, and not tomorrow | This is the meaning of sentence 2.`, `Cooking, and not ordering food from a restaurant | Then “cooking” would be the strongest word.`, `The speaker is not sure what dinner is | There is no sign of this.`],
[`Which situation fits sentence 2?`, `The other person planned to cook tomorrow | “Tonight” is set against another day.`, `Another person is already in the kitchen | This fits sentence 1.`, `They have decided to go to a restaurant instead of cooking | This would put the stress on “cooking”.`, `Nobody is hungry | It has nothing to do with the stress.`],
[`The new word in 3 is “people”. How should the second sentence sound?`, `“We need more PEOPLE.” | The new word is set against “time”.`, `“We need MORE people.” | “More” was already mentioned.`, `“WE need more people.” | This would compare us with others.`, `“We need more people”, with every word equally weak and flat | The contrast would be lost.`]]},
{text: `**Parts of a talk**

(4) “The course is short, it’s cheap, and it’s close to home.”

(5) “My sister has a shop. It’s a small shop, but it’s a busy shop.”

(6) A speaker says, “I strongly believe this is the best solution”, with the voice rising at the end.`, qs: [
[`How should the voice move in 4?`, `up, up, down | It falls only when the list is finished.`, `down, down, up | The ending would sound unfinished.`, `up, up, up | The listener would wait for more.`, `completely flat from beginning to end | The listener could not hear the structure.`],
[`Which words are strongest in the second sentence of 5?`, `small, busy | “Shop” is old information by then.`, `shop, shop | It is repeated, so it becomes weak.`, `it’s, it’s, a, a | These small words stay weak.`, `but | It links the two; the contrast is in the adjectives.`],
[`What is the effect in 6?`, `The voice sounds unsure, although the words are strong | A strong claim needs a falling voice.`, `The voice sounds very strong and sure, because it goes up | A rise at the end often sounds like a question.`, `There is no effect, because only words carry meaning | The voice carries meaning too.`, `The speaker sounds angry | A rise alone does not show anger.`]]}],
taskLabel: `Record about 2 minutes`, task: `Read the model text aloud until the contrasts are easy to hear. Then, in your own words, record an argument of about one minute that begins: “People say young people don’t read. I don’t think that’s the problem.”`,
check: [`One word stands out in each sentence`, `Words already mentioned are weak`, `Your voice falls at the end of finished ideas`]}
];
