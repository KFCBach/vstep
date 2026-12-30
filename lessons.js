// Classroom lessons, in teaching order. All texts and questions are written for this site: never paste in real exam material.
// A question is [question, right answer, wrong, wrong, wrong]; each answer is "text | why it is right or wrong".
// The right answer always comes first here; the page shuffles the answers. [A] to [D] answers keep their order.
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
[`What should he do about question 12?`, `Keep B unless he finds a line that supports C | A feeling is not a reason to change.`, `Change to C at once | He has no proof for C.`, `Leave it blank | He would lose his chance of a mark.`, `Choose D instead, because B and C are both uncertain | He has no reason to choose D.`]]}]}
];
