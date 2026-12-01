/* =====================================================================
   QUESTION BANK  (edit here: add or remove lines, one question per line)
   Q('Question','Correct answer','Wrong 1','Wrong 2','Wrong 3')  options are shuffled for you
   TF('Statement', true or false)
   TERMS: ['Term','Definition'] used by Flashcard Sprint and Match Up
   Lesson quizzes live with each lesson in LESSON CONTENT just below.
   ===================================================================== */
function Q(q,right,w1,w2,w3){var o=[right,w1,w2,w3].filter(Boolean).sort(function(){return Math.random()-.5});return{q:q,o:o,a:o.indexOf(right)}}
function TF(q,isTrue){return{q:q,o:['True','False'],a:isTrue?0:1}}
var WRONG_XP=2; /* XP lost for each wrong answer in any game. Your total never goes below 0. */
var QUIZ=[
Q('What does machine learning use to learn?','Examples (data)','Hand-written rules only','Magic','Random guessing'),
Q('An AI keeps giving a fake source that looks real. This is called…','A hallucination','Debugging','Encryption','Training'),
Q('Which is safe to type into a public AI tool?','A general homework question','Your password','Your home address','A friend’s phone number'),
Q('Why can AI be biased?','It learns from human data','It has feelings','It is always random','It is too fast'),
Q('Best way to get a better AI answer?','Give context and a goal','Be vague','Use all caps','Ask once and stop'),
Q('Before submitting AI-assisted work you should…','Check your school’s policy','Hide it','Delete the draft','Do nothing'),
Q('Generative AI mostly works by…','Predicting what comes next','Searching the internet live','Copying one file','Reading your mind'),
Q('What does “AI” stand for?','Artificial intelligence','Automatic internet','Advanced input','Applied imagination'),
Q('Which is an example of AI?','Recommending videos you might like','Turning on a lamp with a switch','Printing a page','Charging a phone'),
Q('What is training data?','Examples an AI learns from','The AI’s battery','A school test','A user’s password'),
Q('A chatbot is mainly designed to…','Hold a conversation in text or speech','Cook food','Charge phones','Store passwords'),
Q('What is a “prompt”?','The instruction you give an AI','A computer chip','A virus','A password'),
Q('Why should you fact-check AI answers?','They can sound sure and still be wrong','They are always wrong','Fact-checking is banned','They never change'),
Q('What is a deepfake?','An AI-made fake image, audio or video of a real person','A very deep database','A type of battery','A school project'),
Q('Which may signal an AI-generated image?','Odd details like strange hands or garbled text','It is in color','It has people in it','It is large'),
Q('What does “bias” mean in AI?','Unfair patterns in results','The AI’s speed','A kind of password','The size of the model'),
Q('Which protects your privacy when using AI?','Not sharing personal details','Sharing your location','Reusing one password','Posting your address'),
Q('A neural network is…','A math structure of connected layers inspired by the brain','A fishing tool','A type of Wi-Fi','A social network'),
Q('What is “deep learning”?','Machine learning with many-layered neural networks','Learning while sleeping','Studying underwater','Reading slowly'),
Q('Which describes supervised learning?','Learning from examples with correct labels','Learning with no data','Learning by guessing','Learning only in class'),
Q('What does a trained AI “model” contain?','Numbers that capture patterns','A copy of the internet','Human memories','Hand-typed rules for every case'),
Q('Which is a good way to study with AI?','Have it quiz you on your notes','Have it write your whole essay','Copy answers on a test','Skip the reading'),
Q('“Garbage in, garbage out” means…','Bad data leads to bad results','Cleaning trash with AI','Faster is better','More data is always good'),
Q('Who is responsible for AI-assisted work you submit?','You are','Only the AI company','The AI','Nobody'),
Q('A risk of using AI for every answer is…','Weaker skills from skipping practice','Your brain gets heavier','Your computer melts','There is no risk'),
Q('A good way to check a source an AI gave you is to…','Find the real source yourself','Trust it automatically','Ask the AI to promise','Ignore it'),
Q('What is a “token” in a language model?','A small chunk of text','A coin','A password','A game piece'),
Q('AI “alignment” is about…','Making AI behave the way people intend and value','Lining up computers in rows','Spelling','Graphics'),
Q('Which statement about AI detectors is best?','They can be wrong, so they are not proof','They are always right','They read your mind','They are required by law'),
Q('Why does AI use a lot of energy?','Training and running large models needs heavy computing','It runs on batteries only','It uses paper','It does not'),
Q('“Human in the loop” means…','A person reviews or approves AI decisions','A person trapped in a computer','A video game','A robot'),
Q('Which is narrow AI?','A spam filter','A machine as smart as any human','A movie character','A person'),
Q('What does a recommendation algorithm do?','Suggests content based on patterns in your activity','Writes your homework','Deletes files','Fixes Wi-Fi'),
Q('One reason to disclose AI use is…','Honesty about how the work was made','It makes the paper longer','AI demands it','It is a secret code'),
Q('A strength of AI compared with people is…','Working fast on huge amounts of data','Deeply understanding feelings','Common sense in new situations','Moral judgment'),
Q('Which data could reveal your identity?','Photos, voice and home address','The weather','A math fact','A song title'),
Q('Why test an AI on new examples?','To see if it works beyond what it memorized','To make it tired','To delete data','To change its name'),
Q('“Overfitting” is when an AI…','Memorizes training examples instead of learning general patterns','Wears tight clothes','Gets too much data','Runs fast'),
Q('A hallucination is most likely to include…','Invented quotes or citations','Correct math only','Spelling lists','Nothing'),
Q('Which habit helps you learn with AI?','Try first, then use AI to check','Ask AI before reading anything','Never read the original','Copy and paste'),
Q('What does a CAPTCHA try to tell apart?','Humans from automated bots','Cats from dogs','Fast from slow','Old from new'),
Q('Which step reduces AI bias?','Testing on many different groups of people','Using only one kind of data','Ignoring complaints','Hiding results'),
Q('What does a “context window” limit?','How much text a model can consider at once','How long you can chat per day','The screen size','The font'),
Q('Which is a sign of good data?','It is accurate, current and covers many groups','It is old and unchecked','It is all the same','It is secret'),
Q('What does “open source” software mean?','Its code is available for others to view or use','It is free of bugs','It has no owner','It runs offline only'),
Q('Spaced repetition means…','Reviewing material at growing time gaps','Studying once all night','Reading one page','Skipping review'),
Q('Lateral reading is…','Opening other sources to check who is behind a claim','Reading sideways','Reading faster','Reading twice')
];
var MYTH=[
TF('AI always tells the truth.',false),TF('Training data can make an AI unfair.',true),TF('You should fact-check AI answers.',true),
TF('AI understands things exactly like humans do.',false),TF('Deepfakes can be made with AI.',true),TF('Prompts with more context usually work better.',true),
TF('It is fine to share passwords with a chatbot.',false),TF('AI is always unbiased because it is a computer.',false),TF('Chatbots can make up fake sources.',true),
TF('Only experts can learn to use AI well.',false),TF('Having AI quiz you can help you study.',true),TF('AI-detection software is perfectly accurate.',false),
TF('Bigger AI models never make mistakes.',false),TF('If AI wrote it, school rules about it do not apply.',false),TF('AI learns from data instead of rules typed for every case.',true),
TF('Your chats with AI tools may be stored.',true),TF('Generative AI can create new images from text.',true),TF('AI has feelings and wants.',false),
TF('Humans should review high-stakes AI decisions.',true),TF('An AI-made image is proof that an event happened.',false),TF('Good prompts often include a format and an audience.',true),
TF('AI will replace every job tomorrow.',false),TF('Training large AI models can use a lot of electricity.',true),TF('You cannot ask an AI to revise its answer.',false),
TF('A confident tone means an AI answer is correct.',false),TF('Different AI tools can give different answers to the same prompt.',true),TF('AI can imitate a voice from a short recording.',true)
];
var PROMPT=[
Q('Which prompt will give the best study help?','Explain the main causes of the Civil War in 5 bullets for a 10th grader','Tell me about the Civil War','Civil War','Write everything about wars'),
Q('The AI’s first answer is too long. What should you do?','Ask it to shorten the answer to 100 words','Give up','Retype the prompt in caps','Accept it'),
Q('Which prompt adds useful context?','Fix the grammar in my essay for 9th-grade English, keeping my ideas','Fix my essay','Make it good','Essay help'),
Q('You want an example. Best follow-up?','Give one real-world example of this idea','More','Why','Again'),
Q('Best way to use AI on a math problem?','Try it first, then ask AI to check your steps','Copy the answer','Ask for the answer only','Skip the problem'),
Q('How do you test an AI’s claim?','Check a trusted source','Trust it','Ask it twice','Ignore it'),
Q('Which prompt asks for a summary well?','Summarize this paragraph in 3 bullets for a 10th grader, then list 2 key terms','Summarize','Make it short','Tell me everything'),
Q('Which prompt asks for a useful format?','List the pros and cons of solar power in a two-column table','Solar','Tell me about energy','Explain'),
Q('Which prompt sets a helpful role?','Act as a patient tutor and quiz me on fractions, one question at a time','Fractions','Be smart','Math now'),
Q('You got a vague answer. Best follow-up?','Add details: “Make it specific to a high school chemistry class”','Say “bad”','Ask the same thing again','Give up'),
Q('To reduce made-up facts, a prompt can include…','“Use only the text I pasted, and say if you are unsure”','“Be confident”','“Make up details”','Nothing'),
Q('You want feedback on your essay. Best prompt?','Give feedback on my thesis and organization, but do not rewrite it','Rewrite my essay','Fix','Make it A+'),
Q('Which prompt helps you learn a hard idea?','Explain it with an analogy, then ask me 2 questions to check I understand','Just give the answer','Define it','Skip'),
Q('Which prompt best asks for a comparison?','Compare mitosis and meiosis in a table with 4 differences','Mitosis','Explain cells','What is better')
];
var TERMS=[['Machine learning','Software that learns patterns from examples instead of fixed rules'],['Training data','The examples an AI learns from'],['Hallucination','When AI confidently states something false or invented'],['Bias','Unfair patterns an AI picks up from its data'],['Prompt','The instruction or question you give an AI'],['Deepfake','An AI-made fake image, audio or video of a real person'],['Generative AI','AI that creates new text, images or audio'],['Iteration','Improving an answer through follow-up requests'],['Plagiarism','Passing off someone else’s or an AI’s work as your own'],['Privacy','Keeping personal information out of tools you do not control'],['Algorithm','Step-by-step instructions a computer follows'],['Neural network','Layers of connected units that learn patterns'],['Token','A small chunk of text a language model reads'],['Large language model','AI trained on huge amounts of text to predict and write language'],['Model','The trained set of numbers that captures patterns'],['Parameter','A number inside a model that is adjusted during training'],['Supervised learning','Learning from examples that come with correct labels'],['Chatbot','A program you can hold a conversation with'],['Context window','How much text a model can consider at once'],['Fine-tuning','Extra training that specializes a model'],['Automation','Using technology to do tasks with little human effort'],['Transparency','Being open about how and when AI was used'],['Human in the loop','A person reviews or approves AI decisions'],['Overfitting','Memorizing training data instead of learning general patterns'],['Reverse image search','Finding where else an image appears online'],['Citation','A note crediting where information came from']];
var ALLQ=QUIZ.concat(MYTH,PROMPT);
/* ===================== LESSON CONTENT =====================
   Each lesson: [ 'Title', [paragraphs], [ 3 quiz questions ] ]  */
var MODS=[
{id:'basics',t:'AI Basics',ic:'01',tags:['Easy','Essential','First'],d:'What AI really is, how it learns, and where it falls short.',L:[
['What is AI?',['Artificial intelligence (AI) is the field of building computer systems that do tasks that usually need human intelligence, such as recognizing speech, spotting faces in photos, translating languages, or recommending videos.','Almost all AI today is “narrow”: it is very good at one kind of task and cannot easily transfer that skill to something else. A chess program cannot write a poem, and a poem-writing program cannot drive a car.','AI does not think or understand the way people do. It finds patterns in data and uses math to predict what is most likely. When your phone suggests the next word, it is calculating probabilities from patterns in huge amounts of text.','You already meet AI daily: spam filters, map apps that reroute around traffic, streaming recommendations, and voice assistants. “General” AI, a machine as flexible as a human, does not exist today and is still a research goal.'],[
Q('Most AI in use today is best described as…','Narrow: built for one kind of task','General: able to do anything humans can','Conscious','Magic'),
Q('When a phone suggests your next word, it is mainly…','Calculating what is most likely from patterns','Reading your mind','Looking in your diary','Choosing randomly'),
Q('Which is an everyday example of AI?','A video app recommending shows','A paper map','A light switch','A pencil')]],
['How machines learn',['Traditional programs follow rules that a person wrote. Machine learning flips this: you give the computer many examples, and it adjusts itself until it can find the pattern on its own.','There are three main styles. In supervised learning, examples come with answers (labels), like photos tagged “cat” or “dog”. In unsupervised learning, the AI finds groups without labels. In reinforcement learning, it learns by trial and error, earning rewards for good results, like a game-playing AI.','The result of training is a model: a large collection of numbers, called parameters, that capture the patterns. Training means nudging those numbers again and again to reduce mistakes.','After training, the model is tested on new examples it has never seen. This checks that it can handle new situations instead of just memorizing, a problem called overfitting.'],[
Q('In supervised learning, training examples come with…','Correct labels or answers','Nothing at all','Random noise','A teacher in the room'),
Q('What is a “model” in machine learning?','The trained numbers that capture patterns','A person who poses for photos','A paper rule book','A type of screen'),
Q('Why test an AI on examples it has not seen?','To check it works on new situations, not only memorized ones','To make it faster','To delete the data','To reset it')]],
['Data: fuel and flaw',['Data is the collection of examples an AI learns from: text, images, audio, numbers. In general, more and better data leads to better performance.','Quality matters as much as quantity. Errors, outdated facts, or missing groups of people get copied into the AI. People say “garbage in, garbage out”.','Real studies have shown the effect. Research such as the 2018 Gender Shades project found that some face-analysis systems made more mistakes on darker-skinned women, partly because of who was in the training data.','Good practice includes collecting data from many kinds of people and situations, checking that labels are correct, and testing the AI on different groups before using it.'],[
Q('“Garbage in, garbage out” means…','Poor-quality data leads to poor AI results','AI recycles trash','Fast data is best','Data does not matter'),
Q('An AI trained mostly on one group of people will probably…','Work worse for groups it saw less','Work perfectly for everyone','Refuse to run','Ignore the data'),
Q('Which helps make an AI fairer?','Training and testing on diverse data','Using less data','Hiding the results','Skipping tests')]],
['Neural networks and deep learning',['A neural network is a math structure loosely inspired by the brain. It is built from layers of simple connected units, often called neurons, that pass numbers to each other.','Each connection has a weight, a number that says how strongly one unit affects the next. Training is the process of adjusting millions or billions of these weights.','“Deep learning” means a network with many layers. In an image model, early layers might detect edges, middle layers shapes, and later layers whole objects like faces or cars.','Deep learning took off around 2012 because large datasets and powerful chips called GPUs became available. These networks are powerful but hard to explain: even experts struggle to say exactly why one gave a certain answer. This is called the “black box” problem.'],[
Q('What does training a neural network adjust?','The weights on its connections','Its screen brightness','Its password','Its name'),
Q('“Deep” in deep learning refers to…','Having many layers','Being hidden underground','Being difficult to read','Using old data'),
Q('The “black box” problem means…','It is hard to explain why the AI gave a certain answer','The AI is stored in a black case','The AI only works at night','The AI hides passwords')]],
['AI versus human intelligence',['AI can beat people at narrow tasks such as chess, predicting protein shapes, or spotting patterns in medical scans. It is fast, consistent, and does not get tired.','But AI lacks common sense, lived experience, and true understanding. It can fail in strange ways when a situation looks different from its training data.','People bring judgment, ethics, empathy, and creativity grounded in real life. The best results often come from people and AI working together, with the human making the final call.','A simple rule: use AI as a tool, and remember you stay accountable for what you submit and decide.'],[
Q('Which is a strength of AI?','Fast, consistent work on narrow tasks','Deep common sense','Understanding feelings','Moral judgment'),
Q('Which is a limit of today’s AI?','Weak common sense outside its training','It cannot be fast','It cannot use data','It cannot run on computers'),
Q('Who is responsible for AI-assisted work you hand in?','You are','The AI','Nobody','The internet')]]
]},
{id:'tools',t:'Practical AI Tools',ic:'02',tags:['Easy','Essential'],d:'Tools that can help with school work, and how to use them well.',L:[
['The AI toolbox',['AI tools come in many types. Chatbots answer questions in text. Image generators make pictures from descriptions. Translators convert languages. Coding assistants help write programs. Study tools make flashcards and summaries. Accessibility tools turn speech into text and text into speech.','Different tools suit different jobs. Pick the tool that fits the task instead of using one chatbot for everything.','Before using any tool, check your school’s rules and the tool’s privacy settings. Some tools store what you type, and some have age limits.','A good habit is to ask yourself three questions: What am I trying to learn or make? Is this tool allowed? What information am I giving it?'],[
Q('Which tool type turns spoken words into text?','Speech-to-text','Image generator','Translator only','Spreadsheet'),
Q('Best way to pick an AI tool?','Match it to the job and check school rules','Use whatever is trending','Pick the first result','Use the most expensive one'),
Q('Why check a tool’s privacy settings?','What you type may be stored','To make it faster','To change its color','They are always identical')]],
['Studying with a chatbot',['A chatbot can act like a patient tutor. You can ask it to explain an idea in simpler words, give examples, quiz you, or check your reasoning step by step.','One strong technique is “explain it back”: write the concept in your own words, then ask the AI to point out gaps or mistakes. You learn because you do the thinking first.','Ask for hints and steps instead of final answers, especially in math and science. If you only collect answers, you practice copying, not solving.','Asking an AI to complete a whole assignment skips the learning and often breaks school rules. Use it to understand, not to replace your effort.'],[
Q('Which use of a chatbot helps you learn most?','Asking it to quiz you and explain mistakes','Asking it to do the assignment','Asking for only final answers','Never reading your notes'),
Q('The “explain it back” method means…','You explain the idea yourself, then ask AI to find gaps','AI explains and you copy','You repeat what AI said word for word','You skip explaining'),
Q('Asking AI to do your entire assignment mostly…','Skips the learning and may break the rules','Improves your memory','Is always allowed','Makes you faster at tests')]],
['Notes, summaries and flashcards',['AI can summarize a long reading, but summaries lose detail and can introduce errors. Treat a summary as a map, then skim the original to confirm important points.','Flashcards work best when they come from your own class notes, because making and checking them is itself studying.','Use spaced repetition: review cards at growing gaps, such as tomorrow, in three days, then in a week. This beats cramming for long-term memory.','Only paste material you are allowed to share, and leave out private information like names, grades, or addresses.'],[
Q('A risk of AI summaries is…','Missing or distorted details','They are always too long','They cannot be read','They are illegal'),
Q('Spaced repetition means…','Reviewing material at growing time gaps','Studying once all night','Reading one page','Skipping review'),
Q('What should you avoid pasting into an AI tool?','Private information like addresses or grades','A paragraph from your own notes','A math problem you are practicing','A vocabulary list you made')]],
['Research and fact-checking',['AI can invent sources: titles, authors, and links that look real but do not exist. This is a hallucination, and it is especially common when you ask for exact citations.','Use AI to brainstorm search terms, explain background, and suggest questions. Then find real sources yourself in library databases, government sites, universities, and reputable news outlets.','Try lateral reading: open new tabs and search for who is behind a source and what other trustworthy sites say about it, instead of judging only by how the page looks.','Verify every number, date, and quote before using it, and cite the real source you found, not the chatbot.'],[
Q('What should you do with a source an AI gives you?','Confirm it exists by finding it yourself','Cite it without checking','Assume it is real','Ignore all sources'),
Q('Lateral reading means…','Checking what other sources say about a source','Reading sideways','Reading very fast','Reading only the title'),
Q('AI is best used in research to…','Brainstorm search terms and explain background','Replace all real sources','Write citations from memory','Skip fact-checking')]],
['Accessibility and creative tools',['Many AI features make learning more accessible. Speech-to-text helps students who struggle to type, text-to-speech reads aloud, captions help with listening, and translation supports students learning English.','AI can also adjust reading level, break long text into smaller chunks, or describe images for people with low vision.','For creative work, AI can help you brainstorm ideas, find a rhythm for a song, or try layouts. The creative choices and the final voice should still be yours.','When AI helps with a creative project, follow class rules and say so. Honest credit builds trust.'],[
Q('Which AI feature can help a student who struggles to type?','Speech-to-text dictation','A bigger keyboard only','Auto-delete','Screen lock'),
Q('When AI helps with creative work, you should…','Be open about it and follow class rules','Hide it','Claim it did nothing','Delete the project'),
Q('AI translation is best used to…','Get the gist, then check important wording','Replace every language teacher','Guarantee perfect grammar','Write legal contracts alone')]]
]},
{id:'ethics',t:'Ethical AI Use',ic:'03',tags:['Essential','Medium'],d:'Honesty, fairness, privacy and responsibility.',L:[
['Academic integrity',['Plagiarism means presenting someone else’s work as your own, and that includes work written by AI. Your school may allow AI for some tasks, require citation for others, and ban it for tests.','Always read the policy for each class. If it is unclear, ask your teacher before you start, not after you submit.','When AI is allowed, disclose how you used it: for example, “I used a chatbot to brainstorm topics and check my grammar.” Being open protects you.','AI-detection tools are not fully reliable and can wrongly flag honest work. Keep drafts, notes, and version history so you can show your own process.'],[
Q('If AI helped with your work, you should…','Follow school policy and disclose it','Hide it','Delete your notes','Blame the AI'),
Q('AI-detection tools are…','Not fully reliable and can be wrong','Always correct','Required by law','Never used'),
Q('A good way to show your own process is to…','Keep drafts and notes','Delete earlier versions','Submit in one go','Avoid taking notes')]],
['Bias and fairness',['AI bias can come from data, from how examples are labeled, and from design choices. If the data reflects unfair patterns in the past, the AI can repeat them.','Reports have described experimental hiring tools that learned to favor men because past hires were mostly men. Facial analysis tools have also been less accurate for some groups.','Bias matters most when AI helps decide things about people, such as jobs, loans, school admissions, or policing.','Ask who is missing from the data, test the system on different groups, publish limits, and keep humans involved in important decisions.'],[
Q('Where can AI bias come from?','Data, labeling and design choices','Only from electricity','Only from users’ clothes','It cannot happen'),
Q('A hiring AI trained on past hires that were mostly men might…','Favor men unfairly','Treat everyone equally for sure','Refuse all applicants','Ignore resumes'),
Q('A good step to reduce bias is to…','Test the system on different groups of people','Use less testing','Hide the training data','Avoid asking questions')]],
['Privacy and data',['Many AI tools store what you type, and some use it to improve their models. Depending on the tool and settings, your chats could be seen by company staff or leaked in a breach.','Never share passwords, home addresses, ID numbers, or private details about other people. Photos, voice recordings, and school records are personal data too.','Look for privacy and data settings, such as turning off chat history or opting out of training when the option exists.','A simple test: if you would not post it publicly, do not paste it into an AI tool.'],[
Q('Which is safest to type into a public chatbot?','A general question about photosynthesis','Your password','Your home address','A classmate’s private details'),
Q('Why not paste a classmate’s private details into AI?','It could expose their information','It makes the AI tired','It is faster','There is no reason'),
Q('What should you check in an AI app?','Privacy and data settings','Only the logo','The color theme','Nothing')]],
['Misinformation and deepfakes',['Generative AI can produce convincing fake text, images, audio, and video. A deepfake is a fake that imitates a real person’s face or voice.','Clues like odd hands, garbled text, or lighting that does not match can help today, but fakes keep improving. Visual clues alone are not enough.','Pause before sharing. Check trusted news sources, look for the original upload, and try a reverse image search to see where else the image appears.','Making fake images or audio of classmates or teachers can harm people and may break school rules or laws. Do not create or spread them.'],[
Q('Best first step with a shocking viral video?','Pause and check trusted sources','Share it right away','Assume it is true','Comment angrily'),
Q('Why can’t you rely only on visual clues to spot fakes?','AI keeps improving and fixing obvious flaws','Fakes are always perfect','Clues never exist','Photos cannot be edited'),
Q('Making a fake image of a classmate is…','Harmful and can break rules or laws','A harmless joke always','Required in some classes','Good practice')]],
['Responsibility, transparency and impact',['When AI makes a mistake, people and organizations are still responsible. “The computer did it” is not an excuse. Whoever builds, chooses, or uses a system shares accountability.','Transparency means being open about when and how AI is used, and being honest about what it cannot do.','Decisions with big consequences for people, such as health, law, or grades, should include human review.','AI also has costs. Training and running large models uses a lot of electricity and often water for cooling, and AI is changing jobs. Use AI thoughtfully, and build skills that work alongside it.'],[
Q('High-stakes decisions about people should…','Include human review','Be fully automatic','Be hidden','Be random'),
Q('Why does AI have an environmental impact?','Training and running models uses large amounts of energy','AI uses paper','AI is made of metal only','It does not'),
Q('Transparency means…','Being open about when and how AI was used','Hiding AI use','Making AI invisible','Deleting records')]]
]},
{id:'gen',t:'Generative AI',ic:'04',tags:['Medium'],d:'How AI writes, draws and composes, and where it goes wrong.',L:[
['What generative AI is',['Most older AI classified or predicted things: is this email spam, what is in this photo. Generative AI creates new content such as text, images, music, code, and video.','Generative models learn from enormous collections of existing examples. They pick up patterns of how words fit together or how shapes and colors look, then produce something new that follows those patterns.','Familiar examples include chatbots that write essays or answers, image tools that turn a description into a picture, and tools that turn text into speech or music.','Because the output is new each time, the same prompt can give different results.'],[
Q('What makes AI “generative”?','It creates new content','It only sorts emails','It only stores files','It only searches'),
Q('Which is a generative AI task?','Writing a poem from a prompt','Sorting numbers','Spell checking only','Counting words'),
Q('Generative models learn from…','Large amounts of existing examples','One single file','Nothing','Only the user’s memory')]],
['How language models work',['A large language model (LLM) is trained on huge amounts of text. Its core skill is predicting the next token, a small chunk of text such as a word or part of a word, over and over to build a response.','After the first training, models are often tuned further using human feedback, so their answers are more helpful and safer.','A model has a context window, which limits how much text it can consider at once. Very long chats or documents may push early details out.','LLMs do not look facts up like a database unless connected to search tools. They generate text that sounds right based on patterns, which is why they can be fluent and wrong.'],[
Q('A large language model mainly works by…','Predicting the next piece of text','Copying web pages exactly','Reading minds','Using a calculator only'),
Q('A “token” is…','A small chunk of text','A coin','A password','A video frame'),
Q('Context window means…','How much text the model can consider at once','The browser window','The time of day','A pop-up ad')]],
['Hallucinations and limits',['A hallucination is a confident answer that is false or invented. It might be a made-up quote, a book that does not exist, or a wrong date.','Hallucinations are more likely with obscure topics, very specific requests like exact page numbers, and questions that assume something false.','You can reduce them: give the AI the text to work from, ask it to say when it is unsure, and request sources you can check.','Always verify important claims with reliable sources. A confident tone does not mean an answer is correct.'],[
Q('A hallucination is…','A confident answer that is false or invented','A spelling mistake','A slow reply','A long answer'),
Q('Which request is most likely to produce made-up details?','Exact page numbers from an obscure study','Adding 2 + 2','Defining “noun”','Naming the seasons'),
Q('Best way to check an important AI claim?','Verify with reliable sources','Ask again politely','Trust the tone','Check nothing')]],
['Images, audio and video',['Many image generators use a method called diffusion. They start from random noise and refine it step by step into a picture that matches your text description.','Similar approaches can create music, voices, and short videos. Quality is improving quickly, which makes spotting fakes harder.','There are open debates. Many artists argue that training on their work without permission is unfair, and courts and lawmakers are still working out the rules.','If you use an AI image in a project, label it as AI-generated, avoid imitating real people’s identity, and follow class and platform rules.'],[
Q('Many image generators start from…','Random noise refined step by step','A finished photo','A blank paper scan','Your camera roll'),
Q('A debated issue about image AI is…','Whether training on artists’ work without permission is fair','Whether images have pixels','Whether screens glow','Whether colors exist'),
Q('If you use an AI image in a project…','Label it as AI-generated','Hide the source','Claim you drew it','Remove the title')]],
['Creativity, authorship and copyright',['AI can be a brainstorming partner: it can suggest ideas, titles, plot twists, or ways to organize an argument. You decide what to keep and make it your own.','In the United States, the Copyright Office has said that copyright protection depends on human authorship. Purely AI-generated material generally cannot be copyrighted, though human creative choices added to it can matter.','Do not present AI text as your own voice. Teachers and readers want to see your thinking, and your writing improves only when you do the writing.','Credit tools and sources honestly, and when remixing someone else’s work, get permission or use material that allows reuse.'],[
Q('In creative work AI is best used as…','A brainstorming partner while you make final choices','A replacement for your voice','A way to avoid thinking','A secret'),
Q('In the US, copyright generally requires…','Human authorship','A robot signature','A big budget','A school stamp'),
Q('Why does your own voice matter?','Teachers and readers want to see your thinking','AI cannot write words','Voices are loud','Grammar is optional')]]
]},
{id:'opt',t:'Optimizing Your AI Use',ic:'05',tags:['Hard'],d:'Prompt craft, checking work, study systems, and knowing when not to use AI.',L:[
['Anatomy of a good prompt',['A strong prompt usually covers five things: role (who the AI should act as), context (who you are and what you need), task (what to do), format (how the answer should look), and constraints (length, tone, what to avoid).','Compare “Tell me about photosynthesis” with “Act as a tutor. I am a 9th grader. Explain photosynthesis in 5 bullet points, then ask me 2 questions to check my understanding.” The second gives the AI a target.','Include any text or data the AI should use, and say what to do if information is missing.','Short prompts are fine for simple tasks. Add detail whenever the first answer misses what you wanted.'],[
Q('Which prompt element tells the AI the shape of the answer?','Format','Role only','Luck','Volume'),
Q('Why add context like your grade level?','It helps the AI aim the answer at you','It makes the AI slower','It is required','It changes nothing'),
Q('Which prompt is stronger?','Act as a tutor and explain fractions to a 6th grader with 3 examples','Fractions','Math please','Tell me stuff')]],
['Iterating and refining',['Treat the first answer as a draft. Follow up with specific requests: make it shorter, give an example, explain step by step, use simpler words, or argue the opposite side.','You can ask the AI to ask you questions first. This helps it learn what you need and often improves the result.','Compare more than one version, and combine the best parts yourself. Your judgment is the editor.','If the conversation drifts or gets long, start a fresh chat and paste a short summary of what matters.'],[
Q('The first AI answer should be treated as…','A draft you can improve','The final truth','A threat','Useless'),
Q('Which follow-up is useful?','Make it shorter and add one example','Do it again','Whatever','Fix everything'),
Q('If a long chat drifts, you can…','Start a new chat with a short summary','Keep typing in caps','Close the laptop','Delete your notes')]],
['Verifying and critiquing outputs',['Check every AI answer with a quick routine: is it accurate, complete, fair, and based on real sources? Does it actually answer the question?','You can ask the AI to critique its own answer or list weaknesses, but that does not replace checking independent sources.','Cross-check key facts with a second source. For code, run it and test edge cases. For math, check the steps.','Watch for bias and one-sided framing, and notice when the AI sounds more sure than the evidence allows.'],[
Q('Asking AI to critique its own answer…','Helps, but you still need independent checking','Replaces all fact-checking','Always fixes it','Is forbidden'),
Q('For AI-written code you should…','Run and test it','Trust it blindly','Never run it','Print it only'),
Q('A good check of a key fact is to…','Confirm it in a second reliable source','Ask the same AI again only','Skip it','Count the words')]],
['Study systems with AI',['Learning science favors active methods: retrieval practice (testing yourself), spacing (reviewing over days), and interleaving (mixing topics). AI can create practice questions and track what you miss.','The Feynman technique pairs well with AI: explain a topic in simple words, find where you get stuck, then ask the AI to help fill only those gaps.','Build a routine: read or attempt first, quiz yourself, review mistakes, and schedule your next review.','Keep notes on your weak spots. The goal is for you to get better without the AI.'],[
Q('Retrieval practice means…','Testing yourself from memory','Rereading only','Highlighting everything','Sleeping on notes'),
Q('Interleaving means…','Mixing different topics while practicing','Studying one topic only','Copying notes','Studying in silence only'),
Q('A good AI study routine is…','Try first, quiz yourself, review mistakes','Read answers only','Copy the AI','Avoid practice')]],
['When not to use AI',['Sometimes the struggle is the learning. If your goal is to build writing fluency, math skill, or deep understanding, doing the work yourself is the point. Psychologists call this “desirable difficulty”.','Do not use AI when rules forbid it, when private information is involved, or for high-stakes medical, legal, or safety decisions without a qualified person.','Also skip it when it would be faster to do by hand, or when you cannot check the answer.','Build the habit: try first, then use AI to check, stretch, or practice. That keeps you in charge.'],[
Q('“Desirable difficulty” means…','Effortful practice can help you learn more deeply','Hard things are always bad','Difficulty means failure','Learning should be effortless'),
Q('Which situation calls for NOT using AI?','The rules forbid it','You want to brainstorm where allowed','You want a quiz on your notes','You want a rephrased hint'),
Q('A habit that keeps you in charge is…','Try first, then use AI to check','Use AI first every time','Never check','Share every detail')]]
]}
];
var ACH=[
['first','L1','First Lesson','Complete your first lesson',function(c){return c.les>=1}],
['five','L5','Warm-Up','Complete 5 lessons',function(c){return c.les>=5}],
['ten','L10','Deep Diver','Complete 10 lessons',function(c){return c.les>=10}],
['all','AI','AI Scholar','Complete every lesson',function(c){return c.les>=c.tot}],
['mod','M1','Module Master','Finish a module',function(c){return c.mods>=1}],
['mod3','M3','Triple Threat','Finish 3 modules',function(c){return c.mods>=3}],
['basics','FN','Foundations','Finish AI Basics',function(c){return c.md.basics}],
['tools','TL','Toolkit','Finish Practical AI Tools',function(c){return c.md.tools}],
['ethics','ET','Ethics Champion','Finish Ethical AI Use',function(c){return c.md.ethics}],
['gen','GN','Creator','Finish Generative AI',function(c){return c.md.gen}],
['opt','PP','Prompt Pro','Finish Optimizing Your AI Use',function(c){return c.md.opt}],
['lvl3','Lv3','Rising Star','Reach level 3',function(c){return c.lv>=3}],
['lvl5','Lv5','On a Roll','Reach level 5',function(c){return c.lv>=5}],
['lvl10','Lv10','Veteran','Reach level 10',function(c){return c.lv>=10}],
['xp500','5H','500 Club','Earn 500 XP',function(c){return c.xp>=500}],
['xp1000','1K','1,000 Club','Earn 1,000 XP',function(c){return c.xp>=1000}],
['win','RW','Race Winner','Win a Quiz Race',function(c){return U.wins>=1}],
['win5','R5','Race Veteran','Win 5 races',function(c){return U.wins>=5}],
['play10','G10','Regular','Play 10 games',function(c){return c.st.played>=10}],
['play25','G25','Dedicated','Play 25 games',function(c){return c.st.played>=25}],
['doc','Rx','Prompt Doctor','Win a Prompt Doctor round',function(c){return c.st.docWins>=1}],
['fc','FC','Memory Maker','Clear a Flashcard Sprint deck',function(c){return c.st.fcDone>=1}],
['match','MU','Quick Match','Finish Match Up in under 60 seconds',function(c){return c.st.matchFast>=1}],
['b1','B1','Sharpshooter','Clear round 1 in Quiz Blaster',function(c){return c.st.blRounds>=1}],
['b3','B3','Dead Eye','Clear 3 rounds in Quiz Blaster',function(c){return c.st.blRounds>=3}],
['b500','B5','Big Score','Score 500+ in one Quiz Blaster game',function(c){return c.st.blBest>=500}],
['duel','D1','First Duel','Play a friend duel',function(c){return c.st.duels>=1}],
['dwin','DW','Duelist','Win a duel',function(c){return c.st.duelWins>=1}],
['dwin5','D5','Champion','Win 5 duels',function(c){return c.st.duelWins>=5}],
['gem1','GM','Gem Hunter','Score 1,000 in Gem Match',function(c){return c.st.gemBest>=1000}],
['gemq','GQ','Smart Matcher','Answer 10 Gem Match questions correctly',function(c){return c.st.gemQ>=10}],
['perf','PF','Perfect Score','Ace a lesson quiz on the first try',function(c){return c.st.perfect>=1}],
['fr1','F1','Friendly','Add a friend',function(c){return c.fr>=1}],
['fr5','F5','Social','Add 5 friends',function(c){return c.fr>=5}],
['team','TM','Team Player','Set your school and class code',function(c){return c.sch&&c.cls}]];
var BADGES=ACH.map(function(a){return[a[0],a[1],a[2],a[3]]});
var AVS=[['#6d6bff,#22d3ee','Aurora',1],['#f43f5e,#fb923c','Ember',1],['#10b981,#22d3ee','Mint',2],['#8b5cf6,#ec4899','Nebula',3],['#f59e0b,#ef4444','Solar',4],['#0ea5e9,#1e3a8a','Deep',5],['#9ca3af,#4b5563','Chrome',6]];
function av(sz,u){u=u||U;var i=typeof u.av==='number'?u.av:0;return '<span class="av" style="width:'+sz+'px;height:'+sz+'px;font-size:'+Math.round(sz*.45)+'px;background:linear-gradient(135deg,'+AVS[i][0]+')">'+u.name.charAt(0).toUpperCase()+'</span>'}
var FAKE=['Maya R.','Jordan T.','Priya S.','Leo M.','Sofia G.','Dev K.','Ava L.','Noah B.','Zoe C.','Eli W.'];
var NEWS=[['Models get better at reasoning','Newer AI systems can work through multi-step math and science problems, showing their steps along the way.','Advancement'],['Schools write AI policies','Districts are publishing guidelines on when AI help is allowed, and many ask students to cite it.','Education'],['AI helps spot disease earlier','Researchers are testing image-analysis tools that flag possible problems for doctors to review.','Science'],['Concerns: errors and over-reliance','Teachers note AI can be wrong and that leaning on it can weaken practice with writing and problem-solving.','Caution'],['Open and small models grow','Smaller models are now able to run on laptops and phones, making AI more widely available.','Advancement'],['Calls for clearer labels','Some groups want AI-made images and text to be clearly marked so people aren’t misled.','Caution']];
var U=null,DB={},route='home',filt='All',lb='world',G=null;
function load(){}
function save(){}
function $(i){return document.getElementById(i)}
function lvl(){return Math.floor(U.xp/100)+1}
function prog(m){return Math.round(((U.done[m.id]||[]).length/m.L.length)*100)}
function toast(t){var d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},2400)}
function addXp(n){var before=lvl();U.xp+=n;sb.rpc('add_xp',{n:n}).then(fail);if(lvl()>before)toast('Level up. You are now level '+lvl());chk();save()}
function badge(k){if(U.badges.indexOf(k)<0){U.badges.push(k);if(!QUIET)toast('New badge: '+BADGES.filter(function(b){return b[0]==k})[0][2])}}
function chk(){var c={les:0,tot:0,mods:0,md:{},lv:lvl(),xp:U.xp,st:U.st||{},fr:U.friends?U.friends.length:0,sch:U.school,cls:U.cls};MODS.forEach(function(m){var n=(U.done[m.id]||[]).length;c.les+=n;c.tot+=m.L.length;if(n==m.L.length){c.mods++;c.md[m.id]=1}});ACH.forEach(function(a){if(a[4](c))badge(a[0])})}
function go(r){route=r;pushUrl(r);render();window.scrollTo(0,0);if(r=='lb'&&U)loadBoard();if(r=='games'&&U)loadDuels()}
var PUB=[['home','Home'],['about','About'],['why','Why Learn AI'],['stats','Statistics'],['news','News'],['refs','References']];
var PRI=[['dash','Dashboard'],['lib','Library'],['games','Games'],['lb','Leaderboards'],['me','Profile']];
function render(){
if(!U&&PRI.some(function(p){return p[0]==route}))route='home';
function lk(p){return '<a class="'+(route==p[0]?'on':'')+'" href="'+(PATHS[p[0]]?urlOf(p[0]):'#/')+'" onclick="go(\''+p[0]+'\');return false">'+p[1]+(p[0]=='lb'&&U&&U.reqIn&&U.reqIn.length?' ('+U.reqIn.length+')':'')+'</a>'}
$('nav').innerHTML=PUB.map(lk).join('');
$('auth').innerHTML=U?'<button class="btn ghost" onclick="logout()">Log out</button>':'<button class="btn" onclick="loginBox()">Log in</button>';
var s=$('sub');s.hidden=!U;if(U)s.innerHTML=PRI.map(lk).join('')+'<span class="me" id="pm">'+meHtml()+'</span>';
var m=$('main');
if(!U&&PRI.some(function(p){return p[0]==route}))route='home';syncUrl();
var f={home:home,about:about,why:why,stats:stats,refs:refs,news:news,dash:dash,lib:lib,games:games,lb:board,me:me}[route];m.className=(route=='home'||route=='about')?'wide':'';m.innerHTML=f();$('foot').innerHTML=footHtml()}
/* ===== ABOUT US CONTENT (edit here): the About page is built from this block ===== */
var ABOUT={
intro:'AxonEDU is a free AI-literacy portal built by students for students in grades 9 to 12.',
mission:'We believe every student should understand the technology that is changing school and work, and should know how to use it honestly. Replace this paragraph with your own mission statement.',
story:['Write how the project started here. For example: who came up with the idea, what problem you noticed, and when you began building.','Write what you built and what you learned here. For example: the lessons you wrote, the games you made, and who helped you.'],
values:[['Learn by doing','Short lessons, then a quiz, then games. Practice from memory is how knowledge sticks.'],['Use AI honestly','We teach students to follow school rules, disclose AI help, and do their own thinking.'],['Check everything','AI can sound sure and be wrong. We show students how to verify what they read.']],
team:[['Team member name','Role','One or two sentences about this person.'],['Team member name','Role','One or two sentences about this person.'],['Team member name','Role','One or two sentences about this person.']],
contact:'Add a contact email or your school name here.'};
/* ===== REFERENCES (edit here): [citation, link or empty, where it is used on the site] ===== */
var REFS=[
['Pew Research Center. (2026, February 24). How teens use and view AI.','https://www.pewresearch.org/internet/2026/02/24/how-teens-use-and-view-ai/','Statistics and home pages: 64% of U.S. teens use AI chatbots, and 54% have used them for schoolwork.'],
['Sidoti, O., & Park, E. (2025, January 15). About a quarter of U.S. teens have used ChatGPT for schoolwork, double the share in 2023. Pew Research Center.','https://www.pewresearch.org/short-reads/2025/01/15/about-a-quarter-of-us-teens-have-used-chatgpt-for-schoolwork-double-the-share-in-2023/','Statistics page: 26% in 2024, up from 13% in 2023.'],
['Georgieva, K. (2024, January 14). AI will transform the global economy. Let’s make sure it benefits humanity. IMF Blog.','https://www.imf.org/en/blogs/articles/2024/01/14/ai-will-transform-the-global-economy-lets-make-sure-it-benefits-humanity','Statistics page: almost 40% of global employment is exposed to AI.'],
['Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving students’ learning with effective learning techniques. Psychological Science in the Public Interest, 14(1), 4–58.','https://doi.org/10.1177/1529100612453266','Home and Games pages: practice testing and spaced practice.'],
['Buolamwini, J., & Gebru, T. (2018). Gender Shades: Intersectional accuracy disparities in commercial gender classification. Proceedings of Machine Learning Research, 81, 77–91.','http://proceedings.mlr.press/v81/buolamwini18a.html','AI Basics and Ethical AI lessons: data and bias.'],
['U.S. Copyright Office. (2025, January). Copyright and artificial intelligence, Part 2: Copyrightability.','https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf','Generative AI lesson: human authorship.'],
['Dastin, J. (2018, October 10). Amazon scraps secret AI recruiting tool that showed bias against women. Reuters.','','Ethical AI lesson: bias in hiring tools.'],
['Krizhevsky, A., Sutskever, I., & Hinton, G. E. (2012). ImageNet classification with deep convolutional neural networks. Advances in Neural Information Processing Systems, 25.','','AI Basics lesson: when deep learning took off.'],
['Ho, J., Jain, A., & Abbeel, P. (2020). Denoising diffusion probabilistic models. Advances in Neural Information Processing Systems, 33.','https://arxiv.org/abs/2006.11239','Generative AI lesson: diffusion image models.']];
var STATS=[['64%','of U.S. teens say they use AI chatbots, and about 3 in 10 use them every day','Pew Research Center, February 2026',0],['54%','of U.S. teens say they have used chatbots to help with schoolwork','Pew Research Center, February 2026',0],['26%','of U.S. teens used ChatGPT for schoolwork in 2024, double the 13% in 2023','Pew Research Center, January 2025',1],['About 40%','of jobs worldwide are exposed to AI, and about 60% in advanced economies','International Monetary Fund, January 2024',2]];
function ck(t){return '<li><span class="ck">✓</span><span>'+t+'</span></li>'}
function startLearning(){if(U)go('lib');else loginBox()}
function rl(r,t){return '<a class="plink" href="'+urlOf(r)+'" onclick="go(\''+r+'\');return false">'+t+'</a>'}
function ctaBand(){return '<section class="cta"><span class="eyebrow" style="color:#EAF3FB">Start today</span><h2>Ready to learn AI the right way?</h2><p>Twenty-five short lessons, a quiz after each one, and eight games that make the ideas stick. Free for students, with just a username and PIN.</p><button class="btn pink lg" onclick="startLearning()">'+(U?'Go to your library':'Create your free account')+'</button></section>'}
function home(){var nL=0;MODS.forEach(function(m){nL+=m.L.length});
return '<section class="hero"><div class="hero-inner"><span class="eyebrow">AI literacy for grades 9 to 12</span><h1>Learn how AI works. Learn how to use it well.</h1><p>Short lessons, a quiz after each one, and games that make you practice from memory. Everything a student needs to understand AI and use it with integrity.</p><div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center"><button class="btn lg" onclick="startLearning()">'+(U?'Continue learning':'Start learning free')+'</button><button class="btn ghost lg" onclick="document.getElementById(\'how\').scrollIntoView({behavior:\'smooth\'})">See how it works</button></div><div class="facts" style="margin-top:28px"><div><b>5</b><span>modules</span></div><div><b>'+nL+'</b><span>lessons</span></div><div><b>8</b><span>games</span></div></div></div><img src="https://github.com/AK9099080/Website20262027/blob/main/img/hero.png?raw=true" alt="Students learning with AxonEDU" onerror="this.style.display=\'none\'"></section>'
+'<section class="band" id="how"><div class="wrap center"><span class="eyebrow">How it works</span><h2>Read it. Prove it. Practice it.</h2><div class="steps" style="text-align:left"><div class="step"><b>1</b><h3>Read</h3><p>Each lesson explains one idea in a few short paragraphs, in plain language.</p></div><div class="step"><b>2</b><h3>Prove it</h3><p>A three-question quiz follows every lesson. You need two right to move on, so skimming does not work.</p></div><div class="step"><b>3</b><h3>Practice</h3><p>Games pull from what you learned. Answering from memory is one of the most effective study methods [4].</p></div></div></div></section>'
+'<section class="band white"><div class="wrap"><span class="eyebrow">The curriculum</span><h2>Five modules, one clear path.</h2>'+MODS.map(function(m){return '<div class="mrow"><div class="n">'+m.ic+'</div><div><h3>'+m.t+'</h3><p>'+m.d+'</p></div><div>'+tags(m)+'</div></div>'}).join('')+'</div></section>'
+'<section class="band navy"><div class="two"><div><span class="eyebrow">Progress</span><h2>Every answer counts.</h2><p>Earn XP for passing lessons and playing games. A wrong answer costs a little XP so you notice your mistakes, but your total never drops below zero.</p></div><ul class="checks" style="margin:0">'+ck('Levels, XP and 35 achievements to earn')+ck('World, School, Class and Friends leaderboards')+ck('Challenge friends to live duels')+ck('Your progress follows you to any device')+'</ul></div></section>'
+'<section class="band"><div class="wrap"><span class="eyebrow">Why it matters</span><h2>Teens already use AI. Few are taught to use it well.</h2><div class="sgrid">'+STATS.slice(0,3).map(function(s){return '<div class="scard"><div class="num">'+s[0]+'</div><p style="font-size:17px;margin:8px 0 12px;color:var(--ink)">'+s[1]+'</p><span class="src">'+s[2]+'</span></div>'}).join('')+'</div><p style="margin-top:22px;font-size:16px">'+rl('stats','More statistics')+' · '+rl('refs','See our sources')+'</p></div></section>'
+ctaBand()
+'<section class="band white" id="about"><div class="wrap center"><span class="eyebrow">About us</span><h2>Built by students, for students.</h2><p>'+ABOUT.intro+'</p><p>'+ABOUT.mission+'</p><p style="margin-top:18px">'+rl('about','Meet the team and read our story')+'</p></div></section>'}
function about(){return '<section class="ahero"><div class="wrap"><div class="eyebrow">About us</div><h1>About AxonEDU</h1><p>'+ABOUT.intro+'</p></div></section>'
+'<section class="band"><div class="wrap" style="max-width:900px"><div class="eyebrow">Our mission</div><h2>What we are here to do</h2><p>'+ABOUT.mission+'</p></div></section>'
+'<section class="band white"><div class="wrap" style="max-width:900px"><div class="eyebrow">Our story</div><h2>How AxonEDU started</h2>'+ABOUT.story.map(function(p){return '<p>'+p+'</p>'}).join('')+'</div></section>'
+'<section class="band"><div class="wrap"><div class="eyebrow">What we believe</div><h2>Our values</h2><div class="vals">'+ABOUT.values.map(function(v){return '<div class="val"><h3>'+v[0]+'</h3><p class="mut">'+v[1]+'</p></div>'}).join('')+'</div></div></section>'
+'<section class="band white"><div class="wrap"><div class="eyebrow">The team</div><h2>The people behind it</h2><div class="team">'+ABOUT.team.map(function(t){return '<div class="person"><div class="pav">'+t[0].charAt(0).toUpperCase()+'</div><h3>'+t[0]+'</h3><div class="role">'+t[1]+'</div><p style="font-size:16px;margin:0" class="mut">'+t[2]+'</p></div>'}).join('')+'</div><p style="margin-top:28px;font-size:16px">'+ABOUT.contact+'</p></div></section>'+ctaBand()}
function refs(){return '<div class="pg"><div class="eyebrow">Sources</div><h1>References</h1><p class="mut" style="font-size:18px">The research and data behind AxonEDU, and where each source is used. Lesson text is our own summary of these ideas.</p>'+REFS.map(function(r,i){return '<div class="ref"><b>['+(i+1)+']</b> '+r[0]+(r[1]?' <a class="plink" href="'+r[1]+'" target="_blank" rel="noopener">'+r[1]+'</a>':'')+'<div class="use">Used for: '+r[2]+'</div></div>'}).join('')+'</div>'}
function stats(){return '<div class="pg"><div class="eyebrow">By the numbers</div><h1>AI and education</h1><p class="mut" style="font-size:18px">Figures from published research. Each one is cited on the '+rl('refs','References')+' page.</p><div class="sgrid">'+STATS.map(function(s){return '<div class="scard"><div class="num">'+s[0]+'</div><p style="font-size:17px;margin:8px 0 12px">'+s[1]+'</p><span class="src mut">'+s[2]+' · reference ['+(s[3]+1)+']</span></div>'}).join('')+'</div></div>'}
function why(){return '<div class="pg"><div class="eyebrow">The importance of learning AI</div><h1>Why learning AI matters</h1><div class="grid">'+[['01','It is part of your future job','Many careers already use AI for writing, analysis and design. The IMF estimates that almost 40% of jobs worldwide are exposed to AI [3].'],['02','It sharpens critical thinking','Spotting mistakes, bias and fake media is a skill you will use everywhere.'],['03','It keeps you safe','Understanding scams, deepfakes and privacy risks helps you protect yourself.'],['04','It makes studying better','Used well, AI is a patient tutor. Practice testing is among the most effective study methods [4].']].map(function(c){return '<div class="card"><div class="chip">'+c[0]+'</div><h3>'+c[1]+'</h3><p class="mut">'+c[2]+'</p></div>'}).join('')+'</div></div>'}
function footHtml(){function L(r,t){return '<li><a href="'+urlOf(r)+'" onclick="go(\''+r+'\');return false">'+t+'</a></li>'}
return '<div class="footer-grid"><div class="footer-col"><h4>AxonEDU</h4><p>Learn how AI works, use it with integrity, and think critically about it. Free for students in grades 9 to 12.</p></div><div class="footer-col"><h4>Learn</h4><ul>'+(U?L('lib','Library')+L('games','Games')+L('lb','Leaderboards')+L('dash','Dashboard'):'<li><a onclick="loginBox()" style="cursor:pointer">Log in to start</a></li>'+L('why','Why learn AI'))+'</ul></div><div class="footer-col"><h4>Company</h4><ul>'+L('about','About us')+L('stats','Statistics')+L('news','News')+L('refs','References')+'</ul></div><div class="footer-col"><h4>Account</h4><ul>'+(U?L('me','Profile')+'<li><a onclick="logout()" style="cursor:pointer">Log out</a></li>':'<li><a onclick="loginBox()" style="cursor:pointer">Log in or sign up</a></li>')+'</ul></div></div><div class="footer-bottom">© 2026 AxonEDU. A student project, not affiliated with any AI company.</div>'}
function tags(m){return m.tags.map(function(t){return '<span class="tag '+t+'">'+t+'</span>'}).join('')}
function news(){return '<h1>AI News Blog</h1><p class="mut">Advancements and cautions, in plain language.</p><div class="grid">'+NEWS.map(function(n){return '<div class="card"><span class="tag '+(n[2]=='Caution'?'Hard':'Easy')+'">'+n[2]+'</span><h3>'+n[0]+'</h3><p class="mut">'+n[1]+'</p></div>'}).join('')+'</div>'}
function dash(){var p=lvl(),pct=U.xp%100,started=MODS.filter(function(m){return(U.done[m.id]||[]).length});
return '<h1>Welcome back, '+U.name+'</h1><div class="grid"><div class="card"><div class="mut">Level</div><div class="big">'+p+'</div><div class="bar"><i style="width:'+pct+'%"></i></div><div class="src mut">'+(100-pct)+' XP to next level</div></div><div class="card"><div class="mut">Total XP</div><div class="big">'+U.xp+'</div></div><div class="card"><div class="mut">Badges</div><div class="big">'+U.badges.length+'/'+BADGES.length+'</div></div></div>'+
'<div class="sec"><h2>Continue where you left off</h2><div class="grid">'+(started.length?started.map(mcard).join(''):'<div class="card">Nothing started yet. <a onclick="go(\'lib\')">Open the library</a>.</div>')+'</div></div>'}
function mcard(m){var p=prog(m);return '<div class="card"><div class="chip">'+m.ic+'</div><h3>'+m.t+'</h3><p class="mut">'+m.d+'</p>'+tags(m)+'<div class="bar"><i style="width:'+p+'%"></i></div><div class="src mut">'+p+'% complete</div><button class="btn" style="margin-top:10px" onclick="openMod(\''+m.id+'\')">'+(p==100?'Review':p?'Continue':'Start')+'</button></div>'}
function lib(){var all=['All','Easy','Medium','Hard','Essential','First'];var list=MODS.filter(function(m){return filt=='All'||m.tags.indexOf(filt)>=0});var st=MODS.filter(function(m){return(U.done[m.id]||[]).length&&prog(m)<100});
return '<h1>Library</h1><div class="pills">'+all.map(function(t){return '<button class="pill '+(filt==t?'on':'')+'" onclick="filt=\''+t+'\';render()">'+t+'</button>'}).join('')+'</div>'+
(st.length?'<h2>In progress</h2><div class="grid">'+st.map(mcard).join('')+'</div>':'')+'<div class="sec"><h2>All modules</h2><div class="grid">'+list.map(mcard).join('')+'</div></div>'}
function openMod(id){var m=MODS.filter(function(x){return x.id==id})[0],d=U.done[id]||[];
$('modal').innerHTML='<div class="modal" onclick="if(event.target==this)closeM()"><div class="box" style="max-width:640px"><div class="eyebrow">Module '+m.ic+'</div><h2>'+m.t+'</h2><p class="mut">'+m.d+'</p><div class="bar"><i style="width:'+prog(m)+'%"></i></div>'+m.L.map(function(l,i){var dn=d.indexOf(i)>=0;return '<div class="card" style="margin-top:12px;display:flex;gap:12px;align-items:center"><div class="chip" style="margin:0;flex:none">'+(dn?'✓':i+1)+'</div><div style="flex:1"><h3>'+l[0]+'</h3><span class="src mut">'+(dn?'Completed':'Read, then pass the quiz (2 of 3) for 25 XP')+'</span></div><button class="btn'+(dn?' ghost':'')+'" onclick="openLesson(\''+id+'\','+i+')">'+(dn?'Review':'Start')+'</button></div>'}).join('')+'<p style="text-align:right"><button class="btn ghost" onclick="closeM()">Close</button></p></div></div>'}
var LQ=null,LT=null;
function openLesson(id,i){clearInterval(LT);var m=MODS.filter(function(x){return x.id==id})[0],l=m.L[i],dn=(U.done[id]||[]).indexOf(i)>=0;LQ={id:id,i:i,t0:Date.now(),a:[]};
$('modal').innerHTML='<div class="modal" onclick="if(event.target==this)closeM()"><div class="box" style="max-width:680px"><div class="eyebrow">'+m.t+' · Lesson '+(i+1)+' of '+m.L.length+'</div><h2>'+l[0]+'</h2>'+l[1].map(function(p){return '<p>'+p+'</p>'}).join('')+'<div style="display:flex;gap:10px;justify-content:space-between;margin-top:20px;flex-wrap:wrap"><button class="btn ghost" onclick="openMod(\''+id+'\')">Back to module</button><button class="btn" id="qb" onclick="lessonQuiz()" '+(dn?'':'disabled')+'>'+(dn?'Retake quiz':'Quiz unlocks in 15s')+'</button></div></div></div>';
if(!dn)LT=setInterval(function(){var b=$('qb');if(!b||!LQ){clearInterval(LT);return}var r=15-Math.floor((Date.now()-LQ.t0)/1000);if(r<=0){b.disabled=false;b.textContent='Take the quiz';clearInterval(LT)}else b.textContent='Quiz unlocks in '+r+'s'},500)}
function lessonQuiz(){var m=MODS.filter(function(x){return x.id==LQ.id})[0],l=m.L[LQ.i];LQ.a=[];
$('modal').innerHTML='<div class="modal"><div class="box" style="max-width:680px"><div class="eyebrow">Quiz · '+l[0]+'</div><p class="mut">Answer all 3. You need 2 correct to pass.</p>'+l[2].map(function(q,qi){return '<div class="card" style="margin-top:12px"><h3>'+(qi+1)+'. '+q.q+'</h3>'+q.o.map(function(o,oi){return '<button class="opt" id="o'+qi+'_'+oi+'" onclick="lqPick('+qi+','+oi+')">'+o+'</button>'}).join('')+'</div>'}).join('')+'<div style="display:flex;gap:10px;justify-content:space-between;margin-top:18px;flex-wrap:wrap"><button class="btn ghost" onclick="openLesson(LQ.id,LQ.i)">Re-read lesson</button><button class="btn" id="qs" onclick="lqSubmit()">Submit answers</button></div></div></div>'}
function lqPick(qi,oi){if(LQ.done)return;LQ.a[qi]=oi;var q=MODS.filter(function(x){return x.id==LQ.id})[0].L[LQ.i][2][qi];q.o.forEach(function(o,k){var b=$('o'+qi+'_'+k);if(b)b.className='opt'+(k==oi?' sel':'')})}
function lqSubmit(){var m=MODS.filter(function(x){return x.id==LQ.id})[0],qs=m.L[LQ.i][2],n=0;
for(var k=0;k<qs.length;k++)if(LQ.a[k]==null){toast('Answer every question first');return}
LQ.done=true;qs.forEach(function(q,qi){if(LQ.a[qi]==q.a)n++;q.o.forEach(function(o,k){var b=$('o'+qi+'_'+k);if(b)b.className='opt'+(k==q.a?' good':(k==LQ.a[qi]?' no':''))})});
var pass=n>=2,s=$('qs');s.outerHTML='<div class="res" style="width:100%"><h3>'+n+' / '+qs.length+(pass?' · Passed':' · Not yet')+'</h3><p class="mut">'+(pass?'Nice work.':'Green shows the correct answers. Re-read the lesson and try again.')+'</p></div>';
if(pass)done(LQ.id,LQ.i,n==qs.length);}
function done(id,i,perfect){var m=MODS.filter(function(x){return x.id==id})[0];U.done[id]=U.done[id]||[];if(U.done[id].indexOf(i)<0){U.done[id].push(i);addXp(25);if(perfect){addXp(10);bump('perfect')}if(U.done[id].length==m.L.length){addXp(50);toast('Module complete! +50 bonus XP')}saveProg(id)}render()}
function closeM(){$('modal').innerHTML='';render()}
function play(bank,name,n){gameOv(name);var qs=bank.slice().sort(function(){return Math.random()-.5}).slice(0,n);G={bank:bank,name:name,qs:qs,i:0,n:n,bots:[0,0],lock:false,end:false};
G.t=setInterval(function(){if(G.end)return;G.bots=G.bots.map(function(b,k){return Math.random()<(k?.35:.5)?b+1:b});if(G.bots.some(function(b){return b>=G.n}))finish(false);else draw()},2600);draw()}
function draw(){var g=$('game');if(!g||!G)return;var q=G.qs[G.i];if(!q)return;
function lane(nm,v){return '<div class="lane"><span>'+nm+'</span><div class="bar"><i style="width:'+Math.min(100,v/G.n*100)+'%"></i></div></div>'}
g.innerHTML='<div class="card" style="margin-top:18px">'+lane(U.name,G.i)+lane('Bot Byte',G.bots[0])+lane('Bot Bit',G.bots[1])+'<h3 style="margin-top:16px">'+q.q+'</h3>'+q.o.map(function(o,i){return '<button class="opt" onclick="ans('+i+',this)">'+o+'</button>'}).join('')+'</div>'}
function ans(i,el){if(G.lock||G.end)return;var q=G.qs[G.i];G.lock=true;if(i==q.a){el.classList.add('good');setTimeout(function(){G.i++;G.lock=false;if(G.i>=G.n)finish(true);else draw()},500)}else{loseXp(WRONG_XP);el.classList.add('no');setTimeout(function(){G.lock=false;draw()},700)}}
function finish(win){bump('played');var sg='q_'+G.name.replace(/ /g,'');bump(sg+'_p');if(win)bump(sg+'_w');G.end=true;clearInterval(G.t);if(win){U.wins++;locW();if(G.name=='Prompt Doctor')bump('docWins');addXp(50)}else addXp(20);chk();save();
$('game').innerHTML='<div class="card res" style="margin-top:18px"><div class="eyebrow">'+(win?'Victory':'Race over')+'</div><h2>'+(win?'You won! +50 XP':'A bot got there first. +20 XP')+'</h2><button class="btn" onclick="play(G.bank,G.name,5)">Play again</button></div>';render0()}
function board(){var tabs=[['world','World'],['school','School'],['class','Class'],['friends','Friends']],extra='',req='';
if(lb=='friends'){var inc=(U.reqIn||[]).map(function(r){return '<tr><td><a class="plink" onclick="viewProfile(\''+r.id+'\')">'+r.name+'</a> wants to be friends</td><td style="text-align:right"><button class="btn" onclick="acceptReq(\''+r.id+'\')">Accept</button> <button class="btn ghost" onclick="declineReq(\''+r.id+'\')">Decline</button></td></tr>'}).join(''),
out=(U.reqOut||[]).map(function(r){return '<tr><td>Request sent to <a class="plink" onclick="viewProfile(\''+r.id+'\')">'+r.name+'</a>, waiting for them to accept</td><td style="text-align:right"><button class="btn ghost" onclick="declineReq(\''+r.id+'\',1)">Cancel</button></td></tr>'}).join('');
req=(inc||out)?'<div class="card" style="margin-bottom:14px"><h3>Friend requests</h3><table>'+inc+out+'</table></div>':'';
extra='<div class="card" style="margin-top:14px"><h3>Add a friend</h3><p class="mut">Send a request. They need to accept it before you appear on each other’s Friends board.</p><input type="text" id="fr" maxlength="16" placeholder="Their exact username"><button class="btn" onclick="addFr()">Send request</button></div>'}
var body=LB.loading?'<p class="mut">Loading…</p>':LB.rows.length?'<table><tr><th>#</th><th>Player</th><th>XP</th><th></th></tr>'+LB.rows.map(function(r,i){return '<tr class="'+(r.me?'me':'')+'"><td>'+(i+1)+'</td><td><span style="display:inline-flex;align-items:center;gap:10px">'+av(28,r.u)+'<a class="plink" onclick="viewProfile(\''+r.id+'\')">'+r.n+'</a>'+(r.me?' (you)':'')+'</span></td><td>'+r.x+'</td><td>'+(r.fi>=0?'<a style="cursor:pointer" onclick="rmFr('+r.fi+')">remove</a>':'')+'</td></tr>'}).join('')+'</table>':'<p class="mut">'+(LB.note||'Nobody here yet.')+'</p>';
return '<h1>Leaderboards</h1><div class="pills">'+tabs.map(function(t){return '<button class="pill '+(lb==t[0]?'on':'')+'" onclick="lb=\''+t[0]+'\';loadBoard()">'+t[1]+'</button>'}).join('')+'</div>'+req+'<div class="card">'+body+'</div>'+(LB.note&&LB.rows.length?'<p class="src mut">'+LB.note+'</p>':'')+extra}
function me0(){return '<h1>Your profile</h1><div class="card">'+av(72)+'<h2>'+U.name+'</h2><p class="mut">Level '+lvl()+' · '+U.xp+' XP'+(U.created?' · Joined '+fd(U.created):'')+'</p></div><div class="sec"><h2>Choose your avatar</h2><div class="pills">'+AVS.map(function(a,i){var ok=lvl()>=a[2];return '<button class="pill '+(U.av==i?'on':'')+'" '+(ok?'onclick="setAv('+i+')"':'disabled style="opacity:.4"')+'><span class="av" style="width:22px;height:22px;background:linear-gradient(135deg,'+a[0]+')"></span>'+a[1]+(ok?'':' · Lv '+a[2])+'</button>'}).join('')+'</div></div><div class="sec"><h2>Achievements ('+U.badges.length+'/'+BADGES.length+')</h2><div class="card">'+BADGES.map(function(b){return '<div class="badge '+(U.badges.indexOf(b[0])<0?'lock':'')+'" title="'+b[3]+'"><b>'+b[1]+'</b>'+b[2]+'<span class="src mut" style="font-weight:400">'+b[3]+'</span></div>'}).join('')+'</div></div>'}
function render0(){var e=$('pm');if(e&&U)e.innerHTML=meHtml()}
function meHtml(){return av(28)+'<b>'+U.name+'</b> Level '+lvl()+'<span class="xpm"><i style="width:'+(U.xp%100)+'%"></i></span>'+U.xp+' XP'}
var SB_URL='https://rytzhadculmofsblaxju.supabase.co';
var SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ5dHpoYWRjdWxtb2ZzYmxheGp1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI4Mjg3MDIsImV4cCI6MjEwODQwNDcwMn0.d74dfDYWQGKGAmeYS43Bw24PSsdQF1WLHKQGQq7S4CU';
var sb=null,LB={rows:[],note:'',loading:false},QUIET=false;
try{sb=supabase.createClient(SB_URL,SB_KEY)}catch(e){}
function clean(t){return String(t==null?'':t).replace(/[<>&"'`]/g,'').trim().toUpperCase().slice(0,30)}
function fail(r){if(r&&r.error)toast('Could not save. Check your connection.')}
async function loadUser(id){
var p=await sb.from('profiles').select('*').eq('id',id).single();
if(p.error||!p.data){await sb.auth.signOut();U=null;return false}
var pr=await sb.from('progress').select('module_id,lessons').eq('user_id',id);
U={id:id,name:p.data.username,xp:p.data.xp,av:Math.min(p.data.avatar||0,AVS.length-1),school:p.data.school||'',cls:p.data.class_code||'',done:{},badges:[],created:p.data.created_at,wins:0,st:(p.data.stats&&typeof p.data.stats=='object'?p.data.stats:{}),friends:[],reqIn:[],reqOut:[]};
(pr.data||[]).forEach(function(r){U.done[r.module_id]=r.lessons});
U.wins=U.st.raceWins||0;
await loadFriends();
QUIET=true;chk();QUIET=false;startInbox();return true}
async function init(){route=pathRoute();if(sb){try{var r=await sb.auth.getSession();if(r.data.session)await loadUser(r.data.session.user.id)}catch(e){}}render();if(U&&route=='lb')loadBoard();if(U&&route=='games')loadDuels()}
function loginBox(){$('modal').innerHTML='<div class="modal" onclick="if(event.target==this)$(\'modal\').innerHTML=\'\'"><div class="box"><h2>Log in or sign up</h2><p class="mut">Pick a username (3–16 letters, numbers or _) and a 6-digit PIN. New username? We’ll create your account. Existing one? Enter your PIN to continue. Don’t use your real name.</p><input type="text" id="un" maxlength="16" placeholder="Username" autocomplete="off"><input type="password" id="pin" inputmode="numeric" maxlength="6" placeholder="6-digit PIN" onkeydown="if(event.key==\'Enter\')doLogin()"><button class="btn" id="lgbtn" onclick="doLogin()">Let’s go</button> <button class="btn ghost" onclick="$(\'modal\').innerHTML=\'\'">Cancel</button></div></div>';$('un').focus()}
async function doLogin(){var v=$('un').value.trim(),pin=$('pin').value.trim();
if(!/^[A-Za-z0-9_]{3,16}$/.test(v)){toast('Username: 3–16 letters, numbers or _');return}
if(!/^\d{6}$/.test(pin)){toast('PIN must be exactly 6 digits');return}
if(!sb){toast('Could not reach the cloud service');return}
var b=$('lgbtn');b.disabled=true;var em=v.toLowerCase()+'@synapse.app',r=await sb.auth.signInWithPassword({email:em,password:pin});
if(r.error){var s=await sb.auth.signUp({email:em,password:pin});
if(s.error||!s.data.user){b.disabled=false;toast(s.error&&/registered|already/i.test(s.error.message)?'Wrong PIN for that username':'Sign-up failed. Try again.');return}
if(!s.data.session){b.disabled=false;toast('Sign-up needs "Confirm email" turned off in Supabase');return}
var ins=await sb.from('profiles').insert({id:s.data.user.id,username:v});
if(ins.error){await sb.auth.signOut();b.disabled=false;toast('That username is already taken');return}
r={data:{user:s.data.user}}}
await loadUser(r.data.user.id);$('modal').innerHTML='';toast('Welcome, '+U.name+'!');go('dash')}
async function logout(){try{if(INB)sb.removeChannel(INB)}catch(e){}if(RT)liveStop();try{await sb.auth.signOut()}catch(e){}U=null;go('home')}
function saveProg(id){sb.from('progress').upsert({user_id:U.id,module_id:id,lessons:U.done[id]}).then(fail)}
function setAv(i){U.av=i;sb.from('profiles').update({avatar:i}).eq('id',U.id).then(fail);render()}
function locW(){U.st.raceWins=U.wins;saveSt()}
function saveSet(){U.school=clean($('sch').value);U.cls=clean($('cls').value);chk();sb.from('profiles').update({school:U.school||null,class_code:U.cls||null}).eq('id',U.id).then(function(r){fail(r);if(!r.error)toast('Saved')})}
function settings(){return '<div class="sec"><h2>Class and school</h2><div class="card"><p class="mut">Enter the same school name and class code as your classmates to appear on the same leaderboard. Spelling must match.</p><input type="text" id="sch" maxlength="30" placeholder="School name" value="'+U.school+'"><input type="text" id="cls" maxlength="30" placeholder="Class code" value="'+U.cls+'"><button class="btn" onclick="saveSet()">Save</button></div><p class="src mut" style="margin-top:14px">Your progress is saved to your account online, so you can log in from any device with your username and PIN.</p></div>'}
function me(){return me0()+settings()}
async function loadBoard(){LB={rows:[],note:'',loading:true};render();
var cols='id,username,xp,avatar',q;
if(lb=='friends'){var ids=U.friends.map(function(f){return f.id}).concat(U.id);q=sb.from('profiles').select(cols).in('id',ids).order('xp',{ascending:false})}
else if(lb=='world')q=sb.from('profiles').select(cols).order('xp',{ascending:false}).limit(20);
else{var school=lb=='school',val=school?U.school:U.cls;
if(!val){LB={rows:[],note:'Set your '+(school?'school':'class code')+' on the Profile page to see this board.',loading:false};render();return}
q=sb.from('profiles').select(cols).eq(school?'school':'class_code',val).order('xp',{ascending:false}).limit(20)}
var r=await q;LB.loading=false;if(r.error)LB.note='Could not load the board. Check your connection.';
LB.rows=(r.data||[]).map(function(x){var fi=-1;U.friends.forEach(function(f,j){if(f.id==x.id)fi=j});return{n:x.username,x:x.xp,u:{name:x.username,av:x.avatar},me:x.id==U.id,fi:fi,id:x.id}});render()}
function fd(t){try{return new Date(t).toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'})}catch(e){return ''}}
async function loadFriends(){var r=await sb.from('friendships').select('requester,addressee,status'),rows=r.data||[],ids={},m={};
rows.forEach(function(x){ids[x.requester==U.id?x.addressee:x.requester]=1});var il=Object.keys(ids);
if(il.length){var p=await sb.from('profiles').select('id,username,xp,avatar').in('id',il);(p.data||[]).forEach(function(x){m[x.id]=x})}
var F=[],I=[],O=[];rows.forEach(function(x){var o=x.requester==U.id?x.addressee:x.requester,pr=m[o];if(!pr)return;
if(x.status=='accepted')F.push({id:o,name:pr.username,xp:pr.xp,av:pr.avatar});else if(x.addressee==U.id)I.push({id:o,name:pr.username});else O.push({id:o,name:pr.username})});
if(!r.error){U.friends=F;U.reqIn=I;U.reqOut=O}}
function ping(id,ev){try{var ch=sb.channel('inbox:'+id);ch.subscribe(function(st){if(st=='SUBSCRIBED'){ch.send({type:'broadcast',event:ev,payload:{}});setTimeout(function(){sb.removeChannel(ch)},1500)}})}catch(e){}}
function onFriendEvt(msg){toast(msg);loadFriends().then(function(){chk();render();if(route=='lb')loadBoard()})}
async function addFr(){var v=$('fr').value.trim();if(!v)return;var r=await sb.from('profiles').select('id,username').eq('username',v).maybeSingle();if(!r.data){toast('No player with that exact username');return}await sendReq(r.data.id,r.data.username);var e=$('fr');if(e)e.value=''}
async function sendReq(id,name){if(id==U.id){toast('That’s you!');return}
if(U.friends.some(function(f){return f.id==id})){toast('You’re already friends');return}
if(U.reqOut.some(function(f){return f.id==id})){toast('Request already sent');return}
if(U.reqIn.some(function(f){return f.id==id})){await acceptReq(id);return}
var i=await sb.from('friendships').insert({requester:U.id,addressee:id});if(i.error){fail(i);return}
toast('Friend request sent to '+name);ping(id,'friendreq');await loadFriends();render();if(route=='lb')loadBoard()}
async function acceptReq(id){var r=await sb.from('friendships').update({status:'accepted'}).eq('requester',id).eq('addressee',U.id).eq('status','pending').select();
if(r.error||!(r.data&&r.data.length)){toast('Could not accept that request');return}
toast('You’re now friends!');ping(id,'friendacc');await loadFriends();chk();render();if(route=='lb')loadBoard()}
async function declineReq(id,cancel){var q=sb.from('friendships').delete();q=cancel?q.eq('requester',U.id).eq('addressee',id):q.eq('requester',id).eq('addressee',U.id);var r=await q;if(r.error){fail(r);return}await loadFriends();render();if(route=='lb')loadBoard()}
async function rmFr(i){var f=U.friends[i];if(!f)return;var r=await sb.from('friendships').delete().or('and(requester.eq.'+U.id+',addressee.eq.'+f.id+'),and(requester.eq.'+f.id+',addressee.eq.'+U.id+')');if(r.error){fail(r);return}U.friends.splice(i,1);render();loadBoard()}
async function viewProfile(id){var M=$('modal');M.innerHTML='<div class="modal" onclick="if(event.target==this)closeM()"><div class="box" style="max-width:640px"><p class="mut">Loading…</p></div></div>';
var p=await sb.from('profiles').select('id,username,xp,avatar,stats,created_at').eq('id',id).maybeSingle();
if(!p.data){M.innerHTML='<div class="modal" onclick="closeM()"><div class="box">Could not load this profile.</div></div>';return}
var pr=await sb.from('progress').select('module_id,lessons').eq('user_id',id),dn={};(pr.data||[]).forEach(function(r){dn[r.module_id]=Array.isArray(r.lessons)?r.lessons:[]});
var d=p.data,st=(d.stats&&typeof d.stats=='object')?d.stats:{},N=function(k){return Number(st[k])||0},lv=Math.floor(d.xp/100)+1,
W=function(g){return N('q_'+g+'_w')+' wins / '+N('q_'+g+'_p')+' played'},
rows=[['Quiz Race',W('QuizRace')],['Myth Buster',W('MythBuster')],['Prompt Doctor',W('PromptDoctor')],['Flashcard Sprint',N('fcDone')+' decks cleared'],['Match Up',N('matchBest')?'Best time '+N('matchBest')+' seconds':'Not played yet'],['Quiz Blaster','Best score '+N('blBest')+' · best run '+N('blRounds')+' rounds cleared'],['Gem Match','Best score '+N('gemBest')+' · '+N('gemQ')+' questions answered right'],['Friend duels',N('duelWins')+' wins / '+N('duels')+' played']],
rel=id==U.id?'':U.friends.some(function(f){return f.id==id})?'<span class="tag">Friends</span>':U.reqOut.some(function(f){return f.id==id})?'<span class="tag">Request sent</span>':U.reqIn.some(function(f){return f.id==id})?'<button class="btn" onclick="acceptReq(\''+id+'\').then(function(){viewProfile(\''+id+'\')})">Accept friend request</button>':'<button class="btn" onclick="sendReq(\''+id+'\',\''+d.username+'\').then(function(){viewProfile(\''+id+'\')})">Add friend</button>';
var mods=MODS.map(function(m){var ds=(dn[m.id]||[]).filter(function(i){return Number.isInteger(i)&&i>=0&&i<m.L.length}),n=ds.length,full=n==m.L.length;
return '<div class="card" style="margin-top:10px"><div style="display:flex;justify-content:space-between;gap:8px"><h3>'+m.t+'</h3><span class="tag">'+(full?'Completed':n?'In progress':'Not started')+'</span></div><div class="bar"><i style="width:'+(n/m.L.length*100)+'%"></i></div><p class="src mut" style="margin-bottom:0">'+n+' of '+m.L.length+' lessons'+(n?' done: '+ds.sort(function(a,b){return a-b}).map(function(i){return m.L[i][0]}).join(', '):'')+'</p></div>'}).join('');
M.innerHTML='<div class="modal" onclick="if(event.target==this)closeM()"><div class="box" style="max-width:660px"><div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">'+av(64,{name:d.username,av:d.avatar})+'<div style="flex:1"><h2>'+d.username+'</h2><div class="mut">Level '+lv+' · '+d.xp+' XP</div>'+(d.created_at?'<div class="src mut">Joined '+fd(d.created_at)+'</div>':'')+'<div class="bar"><i style="width:'+(d.xp%100)+'%"></i></div></div>'+rel+'</div>'
+'<h3 style="margin-top:22px">Personal bests</h3><div class="card"><table>'+rows.map(function(r){return '<tr><td>'+r[0]+'</td><td class="mut">'+r[1]+'</td></tr>'}).join('')+'</table></div><h3 style="margin-top:22px">Lessons</h3>'+mods+'<p style="text-align:right;margin-top:16px"><button class="btn ghost" onclick="closeM()">Close</button></p></div></div>'}
function rnd(){return Math.random()-.5}
function games(){function c(ch,t,d,f,l){return '<div class="card"><div class="chip">'+ch+'</div><h3>'+t+'</h3><p class="mut">'+d+'</p><button class="btn" onclick="'+f+'">'+(l||'Play')+'</button></div>'}
return '<div class="gh"><div class="eyebrow">Practice</div><h1>Games</h1><p class="mut" style="font-size:18px">Every game is practice from memory. Each round earns XP. A wrong answer costs a little XP, but your total never drops below zero.</p></div><div class="grid ggrid">'
+c('Q','Quiz Race','Answer correctly to move your racer. Beat the bots to the finish.','play(QUIZ,\'Quiz Race\',5)')
+c('T/F','Myth Buster','Rapid true-or-false. Bust the AI myths before the bots do.','play(MYTH,\'Myth Buster\',5)')
+c('Rx','Prompt Doctor','Pick the prompt that gets the best answer. This skill improves every AI result.','play(PROMPT,\'Prompt Doctor\',5)')
+c('FC','Flashcard Sprint','Learn 10 key terms. Cards you miss come back soon, which helps them stick.','fcStart()')
+c('M','Match Up','Match terms to definitions. Finish under 60 seconds for bonus XP.','muStart()')
+c('BL','Quiz Blaster','Aim and shoot the correct answer while the targets drift and bounce. Beat each 60-second round to advance.','blStart()')+c('GM','Gem Match','Swap gems to score. Reach the points goal to unlock a question, and answer right for extra moves.','gmStart()')+c('VS','Friend Duels','Challenge a friend: play live together or send a duel to play later. Winners earn bonus XP.','$(\'duels\').scrollIntoView({behavior:\'smooth\'})','Open')
+'</div><div id="duels"></div>'}
var FC=null;
function fcStart(){gameOv('Flashcard Sprint');var q=TERMS.slice().sort(rnd).slice(0,10);FC={q:q,n:q.length,show:false,miss:0};fcDraw()}
function fcDraw(){var g=$('game');if(!g)return;
if(!FC.q.length){addXp(20);bump('fcDone');bump('played');g.innerHTML='<div class="card res" style="margin-top:18px"><div class="eyebrow">Deck cleared</div><h2>All '+FC.n+' terms learned. +20 XP</h2><p class="mut">Cards you needed again: '+FC.miss+'</p><button class="btn" onclick="fcStart()">Go again</button></div>';return}
var c=FC.q[0];g.innerHTML='<div class="card" style="margin-top:18px"><div class="eyebrow">Flashcard Sprint · '+(FC.n-FC.q.length)+'/'+FC.n+' learned</div><div class="bar"><i style="width:'+((FC.n-FC.q.length)/FC.n*100)+'%"></i></div><h2 style="margin:18px 0">'+c[0]+'</h2>'+(FC.show?'<p>'+c[1]+'</p><button class="btn" onclick="fcNext(1)">Got it</button> <button class="btn ghost" onclick="fcNext(0)">Show again soon</button>':'<p class="mut">Say the definition in your head, then reveal it.</p><button class="btn" onclick="FC.show=true;fcDraw()">Reveal</button>')+'</div>'}
function fcNext(k){var c=FC.q.shift();if(!k){FC.miss++;FC.q.splice(Math.min(2,FC.q.length),0,c)}FC.show=false;fcDraw()}
var MU=null;
function muStart(){gameOv('Match Up');var p=TERMS.slice().sort(rnd).slice(0,6),ix=p.map(function(x,i){return i});MU={p:p,t:ix.slice().sort(rnd),d:ix.slice().sort(rnd),sel:-1,done:{},t0:Date.now()};muDraw()}
function muBtn(i,side){var dn=MU.done[i],sel=side=='t'&&MU.sel==i;return '<button class="opt" '+(dn?'disabled style="border-color:var(--ok);opacity:.6"':sel?'style="border-color:var(--pri2)"':'')+' onclick="muPick('+i+',\''+side+'\')">'+(side=='t'?MU.p[i][0]:MU.p[i][1])+'</button>'}
function muDraw(){var g=$('game');if(!g)return;g.innerHTML='<div class="card" style="margin-top:18px"><div class="eyebrow">Match Up · '+Object.keys(MU.done).length+'/'+MU.p.length+' matched</div><p class="mut">Pick a term, then its definition.</p><div style="display:grid;grid-template-columns:1fr 1.6fr;gap:12px"><div>'+MU.t.map(function(i){return muBtn(i,'t')}).join('')+'</div><div>'+MU.d.map(function(i){return muBtn(i,'d')}).join('')+'</div></div></div>'}
function muPick(i,side){if(side=='t'){MU.sel=i;muDraw();return}
if(MU.sel<0){toast('Pick a term first');return}
if(MU.sel==i){MU.done[i]=1;MU.sel=-1;if(Object.keys(MU.done).length==MU.p.length){var s=Math.round((Date.now()-MU.t0)/1000);addXp(s<60?40:25);bump('played');if(s<60)bump('matchFast');if(!U.st.matchBest||s<U.st.matchBest){U.st.matchBest=s;saveSt()}$('game').innerHTML='<div class="card res" style="margin-top:18px"><div class="eyebrow">Complete</div><h2>Matched in '+s+' seconds. +'+(s<60?40:25)+' XP</h2><button class="btn" onclick="muStart()">Play again</button></div>';return}}
else{MU.sel=-1;loseXp(WRONG_XP);toast('Not a match')}muDraw()}
var DU={},DG=null;
async function loadDuels(){var el=$('duels');if(!el||!U)return;
var r=await sb.from('duels').select('*').order('created_at',{ascending:false}).limit(20);
if(r.error){el.innerHTML='<div class="sec"><h2>Friend duels</h2><p class="mut">Duels aren’t set up yet. Run the duels SQL in Supabase.</p></div>';return}
var rows=r.data||[],ids={},m={};rows.forEach(function(d){ids[d.challenger]=1;ids[d.opponent]=1});
var il=Object.keys(ids);if(il.length){var pr=await sb.from('profiles').select('id,username').in('id',il);(pr.data||[]).forEach(function(p){m[p.id]=p.username})}
DU={};var inc='',wait='',fin='',bonus=0,cl=[];try{cl=JSON.parse(localStorage.getItem('sh_dc_'+U.id)||'[]')}catch(e){}
rows.forEach(function(d){DU[d.id]=d;var mine=d.challenger==U.id,o=m[mine?d.opponent:d.challenger]||'Player';
if(d.o_score==null){if(mine)wait+='<tr><td>'+o+'</td><td class="mut">Waiting for them to play</td><td></td></tr>';else inc+='<tr><td>'+o+'</td><td>challenged you</td><td><button class="btn" onclick="acceptDuel(\''+d.id+'\')">Play</button></td></tr>'}
else{var a=mine?d.c_score:d.o_score,b=mine?d.o_score:d.c_score;if(a>b&&cl.indexOf(d.id)<0){cl.push(d.id);bonus+=20}fin+='<tr><td>'+o+'</td><td>'+a+' – '+b+'</td><td>'+(a>b?'Win':a<b?'Loss':'Tie')+'</td></tr>'}});
if(bonus){bump('duelWins',bonus/20);addXp(bonus);toast('Duel win bonus: +'+bonus+' XP');try{localStorage.setItem('sh_dc_'+U.id,JSON.stringify(cl.slice(-100)))}catch(e){}}
function T(x){return x?'<div class="card"><table>'+x+'</table></div>':'<p class="mut">None right now.</p>'}
el.innerHTML='<div class="sec"><h2>Friend duels</h2><p class="mut">You and a friend answer the same 5 questions, 15 seconds each. Faster correct answers score more. Live duel: you both play right now and your friend gets an invite pop-up. Send for later: you each play on your own time and the result appears when both have played.</p>'
+(U.friends.length?'<div class="card"><select id="dfr">'+U.friends.map(function(f){return '<option value="'+f.id+'">'+f.name+'</option>'}).join('')+'</select> <button class="btn" onclick="liveInvite()">Live duel now</button> <button class="btn ghost" onclick="startDuel()">Send for later</button></div>':'<div class="card mut">Add friends on the Leaderboards page to duel them.</div>')
+'<h3 style="margin-top:22px">Challenges for you</h3>'+T(inc)+'<h3 style="margin-top:22px">Waiting on friends</h3>'+T(wait)+'<h3 style="margin-top:22px">Results</h3>'+T(fin)+'</div>'}
function startDuel(){var id=$('dfr').value,f=U.friends.filter(function(x){return x.id==id})[0];if(!f)return;duelPlay({qids:ALLQ.map(function(x,i){return i}).sort(rnd).slice(0,5),opp:id,name:f.name,mode:'new'})}
function acceptDuel(id){var d=DU[id];if(!d)return;var f=U.friends.filter(function(x){return x.id==d.challenger})[0];duelPlay({qids:d.qids,id:id,name:f?f.name:'a friend',mode:'ans'})}
function duelPlay(d){gameOv('Duel vs '+d.name);if(DG)clearInterval(DG.iv);DG={d:d,i:0,s:0,t:15,lock:false};DG.iv=setInterval(duelTick,1000);duelDraw();$('game').scrollIntoView({behavior:'smooth'})}
function duelTick(){if(!$('game')){clearInterval(DG.iv);return}if(DG.lock)return;DG.t--;var e=$('dt');if(e)e.style.width=(DG.t/15*100)+'%';if(DG.t<=0){DG.lock=true;duelNext(0,0)}}
function duelDraw(){var g=$('game'),q=ALLQ[DG.d.qids[DG.i]];g.innerHTML='<div class="card" style="margin-top:18px"><div class="eyebrow">Duel vs '+DG.d.name+' · Question '+(DG.i+1)+'/5 · Score '+DG.s+'</div><div class="bar"><i id="dt" style="width:100%;transition:width 1s linear"></i></div><h3 style="margin-top:16px">'+q.q+'</h3>'+q.o.map(function(o,i){return '<button class="opt" onclick="duelAns('+i+',this)">'+o+'</button>'}).join('')+'</div>'}
function duelAns(i,el){if(DG.lock)return;DG.lock=true;var ok=i==ALLQ[DG.d.qids[DG.i]].a,t=DG.t;if(!ok)loseXp(WRONG_XP);el.classList.add(ok?'good':'no');setTimeout(function(){duelNext(ok,t)},600)}
function duelNext(ok,t){if(ok)DG.s+=10+Math.max(0,t);DG.i++;DG.t=15;DG.lock=false;if(DG.i>=5)duelEnd();else duelDraw()}
async function duelEnd(){clearInterval(DG.iv);DG.lock=true;var d=DG.d,s=DG.s,g=$('game');if(!g)return;g.innerHTML='<div class="card res" style="margin-top:18px"><h2>Saving your result…</h2></div>';
var r=d.mode=='new'?await sb.from('duels').insert({challenger:U.id,opponent:d.opp,qids:d.qids,c_score:s}):await sb.from('duels').update({o_score:s}).eq('id',d.id).is('o_score',null).select();
if(r.error||(d.mode!='new'&&!(r.data&&r.data.length))){g.innerHTML='<div class="card res" style="margin-top:18px">Could not save the duel. Check your connection and that the duels SQL has been run.</div>';return}
bump('duels');addXp(30);g.innerHTML='<div class="card res" style="margin-top:18px"><div class="eyebrow">Duel played</div><h2>Your score: '+s+'. +30 XP</h2><p class="mut">'+(d.mode=='new'?'Your friend will see the challenge on their Games page.':'See the results list below.')+'</p></div>';loadDuels()}
var stT=null;
function saveSt(){clearTimeout(stT);stT=setTimeout(function(){if(U&&sb)sb.from('profiles').update({stats:U.st}).eq('id',U.id).then(function(){})},800)}
function bump(k,n){U.st[k]=(U.st[k]||0)+(n||1);saveSt();chk()}
function best(k,v){if(v>(U.st[k]||0)){U.st[k]=v;saveSt();chk()}}
function addXpBig(n){while(n>0){var k=Math.min(n,100);addXp(k);n-=k}}
var BL=null;
function blStart(){gameOv('Quiz Blaster');var g=$('game');g.innerHTML='<div class="card" style="margin-top:18px"><div class="eyebrow" id="bhud"></div><h3 id="bq" style="min-height:52px;margin-top:8px"></h3><canvas id="bc" width="800" height="500" style="width:100%;max-width:800px;display:block;margin:auto;border:1px solid var(--line);border-radius:12px;background:var(--bg);cursor:crosshair;touch-action:none"></canvas><div id="bmsg" class="res"></div></div>';
var cv=$('bc'),cs=getComputedStyle(document.documentElement),C=function(n){return cs.getPropertyValue(n).trim()||'#888'};
var me=BL={round:1,total:0,pts:0,need:300,time:60,ph:'ready',T:[],B:[],ax:400,ay:200,cd:0,pool:[],last:0,cur:null,cv:cv,cx:cv.getContext('2d'),col:{card:C('--card'),pri:C('--pri'),pri2:C('--pri2'),ink:C('--ink'),ok:C('--ok'),bad:C('--bad'),line:C('--line')}};
function pos(e){var r=cv.getBoundingClientRect();me.ax=(e.clientX-r.left)*800/r.width;me.ay=(e.clientY-r.top)*500/r.height}
cv.onpointermove=pos;cv.onpointerdown=function(e){pos(e);blFire()};
blMsg('Round 1','Hit the correct answer to score 100 points. A wrong hit costs 20. Reach <b>'+me.need+'</b> points within 60 seconds to advance. Click or tap directly on the answer you want to shoot. Your shot goes straight to what you click, even if another box is in the way.','Start round');
requestAnimationFrame(function f(t){if(BL!==me||$('bc')!==me.cv)return;blFrame(t);requestAnimationFrame(f)})}
function blMsg(h,p,b){$('bmsg').innerHTML='<h3>'+h+'</h3><p class="mut">'+p+'</p><button class="btn" onclick="'+(b=='Play again'?'blStart()':'blBegin()')+'">'+b+'</button>'}
function blBegin(){BL.ph='play';BL.time=60;BL.pts=0;BL.B=[];BL.last=performance.now();blQ();$('bmsg').innerHTML=''}
function blQ(){if(!BL.pool.length)BL.pool=QUIZ.concat(PROMPT,MYTH).sort(rnd);BL.cur=BL.pool.pop();$('bq').textContent=BL.cur.q;var arr=[];
BL.cur.o.forEach(function(t,i){var w=170,h=64,x,y,k=0;do{x=20+Math.random()*(760-w);y=20+Math.random()*(300-h);k++}while(k<40&&arr.some(function(a){return x<a.x+a.w+8&&x+w+8>a.x&&y<a.y+a.h+8&&y+h+8>a.y}));
var sp=45+Math.random()*35,an=Math.random()*6.283;arr.push({x:x,y:y,w:w,h:h,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,t:t,ok:i==BL.cur.a,f:0,fc:null})});BL.T=arr}
function blFire(){if(BL.ph!='play'||BL.cd>0)return;var a=Math.atan2(BL.ay-470,BL.ax-400);a=Math.min(-0.12,Math.max(-Math.PI+0.12,a));var d=Math.hypot(BL.ax-400,BL.ay-470);
BL.B.push({x:400+Math.cos(a)*34,y:470+Math.sin(a)*34,vx:Math.cos(a)*1100,vy:Math.sin(a)*1100,life:Math.max(.05,(d-34)/1100)});BL.cd=0.12;
var hit=null,bd=1e9;BL.T.forEach(function(t){if(BL.ax>=t.x&&BL.ax<=t.x+t.w&&BL.ay>=t.y&&BL.ay<=t.y+t.h){var dd=Math.hypot(BL.ax-(t.x+t.w/2),BL.ay-(t.y+t.h/2));if(dd<bd){bd=dd;hit=t}}});if(hit)blHit(hit)}
function blHit(h){if(h.ok){BL.pts+=100;if(BL.pts>=BL.need)blClear();else blQ()}else{BL.pts=Math.max(0,BL.pts-20);loseXp(WRONG_XP);h.f=.4;h.fc=BL.col.bad}}
function blFrame(t){var dt=Math.min(.05,((t-BL.last)/1000)||0);BL.last=t;
if(BL.ph=='play'){BL.time-=dt;BL.cd-=dt;var T=BL.T;
T.forEach(function(a){a.x+=a.vx*dt;a.y+=a.vy*dt;if(a.x<0){a.x=0;a.vx=Math.abs(a.vx)}if(a.x+a.w>800){a.x=800-a.w;a.vx=-Math.abs(a.vx)}if(a.y<0){a.y=0;a.vy=Math.abs(a.vy)}if(a.y+a.h>380){a.y=380-a.h;a.vy=-Math.abs(a.vy)}if(a.f>0)a.f-=dt});
for(var i=0;i<T.length;i++)for(var j=i+1;j<T.length;j++){var a=T[i],b=T[j],ox=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),oy=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);
if(ox>0&&oy>0){var tmp;if(ox<oy){if(a.x<b.x){a.x-=ox/2;b.x+=ox/2}else{a.x+=ox/2;b.x-=ox/2}tmp=a.vx;a.vx=b.vx;b.vx=tmp}else{if(a.y<b.y){a.y-=oy/2;b.y+=oy/2}else{a.y+=oy/2;b.y-=oy/2}tmp=a.vy;a.vy=b.vy;b.vy=tmp}}}
BL.B=BL.B.filter(function(p){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;return p.life>0});
if(BL.ph=='play'&&BL.time<=0)blOver()}
blDraw()}
function blClear(){var bonus=Math.round(BL.time)*2;BL.total+=BL.pts+bonus;best('blRounds',BL.round);BL.ph='between';BL.T=[];BL.round++;BL.need=200+100*BL.round;blMsg('Round cleared','Time bonus +'+bonus+'. Total so far: '+BL.total+'. Round '+BL.round+' needs <b>'+BL.need+'</b> points.','Start round '+BL.round)}
function blOver(){BL.total+=BL.pts;BL.ph='over';BL.T=[];var xp=Math.min(150,Math.floor(BL.total/6));addXpBig(xp);bump('played');best('blBest',BL.total);$('bq').textContent='';$('bmsg').innerHTML='<div class="eyebrow">Time’s up</div><h2>Total score '+BL.total+'</h2><p class="mut">You needed '+BL.need+' in round '+BL.round+' and got '+BL.pts+'. You earned <b>+'+xp+' XP</b> (1 XP per 6 points, up to 150).</p><button class="btn" onclick="blStart()">Play again</button>'}
function wrapT(cx,txt,w){var ws=txt.split(' '),l=[],c='';ws.forEach(function(x){var t=c?c+' '+x:x;if(cx.measureText(t).width>w&&c){l.push(c);c=x}else c=t});l.push(c);return l.slice(0,4)}
function blDraw(){var cx=BL.cx,co=BL.col;cx.clearRect(0,0,800,500);
var h=$('bhud');if(h)h.textContent='Round '+BL.round+' · Points '+BL.pts+' / '+BL.need+' · Time '+Math.max(0,Math.ceil(BL.time))+'s · Total '+BL.total;
BL.T.forEach(function(a){cx.beginPath();if(cx.roundRect)cx.roundRect(a.x,a.y,a.w,a.h,12);else cx.rect(a.x,a.y,a.w,a.h);cx.fillStyle=a.f>0?a.fc:co.card;cx.fill();cx.lineWidth=2;cx.strokeStyle=co.pri2;cx.stroke();cx.fillStyle=a.f>0?'#fff':co.ink;cx.font='bold 12px sans-serif';cx.textAlign='center';cx.textBaseline='middle';var L=wrapT(cx,a.t,a.w-16);L.forEach(function(s,i){cx.fillText(s,a.x+a.w/2,a.y+a.h/2+(i-(L.length-1)/2)*15)})});
var an=Math.min(-0.12,Math.max(-Math.PI+0.12,Math.atan2(BL.ay-470,BL.ax-400)));
cx.strokeStyle=co.line;cx.setLineDash([4,6]);cx.beginPath();cx.moveTo(400,470);cx.lineTo(400+Math.cos(an)*300,470+Math.sin(an)*300);cx.stroke();cx.setLineDash([]);
cx.save();cx.translate(400,470);cx.rotate(an);cx.fillStyle=co.pri;cx.fillRect(0,-7,36,14);cx.restore();cx.beginPath();cx.arc(400,480,24,0,6.283);cx.fillStyle=co.pri2;cx.fill();
cx.fillStyle=co.ink;BL.B.forEach(function(p){cx.beginPath();cx.arc(p.x,p.y,5,0,6.283);cx.fill()})}
var RT=null,INB=null;
function startInbox(){try{if(INB)sb.removeChannel(INB);INB=sb.channel('inbox:'+U.id).on('broadcast',{event:'invite'},function(m){showInvite(m.payload)}).on('broadcast',{event:'friendreq'},function(){onFriendEvt('You have a new friend request')}).on('broadcast',{event:'friendacc'},function(){onFriendEvt('Your friend request was accepted')}).subscribe()}catch(e){}}
async function showInvite(p){if(!p||!p.room||!p.fromId||p.fromId==U.id)return;var r=await sb.from('profiles').select('username').eq('id',p.fromId).maybeSingle();if(!r.data)return;
var d=document.createElement('div');d.className='toast';d.style.cssText='top:16px;bottom:auto;display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center;max-width:92vw';
d.innerHTML=r.data.username+' invites you to a live duel <button class="btn">Accept</button><button class="btn ghost" style="color:var(--bg);border-color:var(--bg)">Decline</button>';
var b=d.querySelectorAll('button');b[0].onclick=function(){d.remove();go('games');liveJoin(p.room,p.fromId,r.data.username)};b[1].onclick=function(){d.remove()};document.body.appendChild(d);setTimeout(function(){d.remove()},45000)}
function liveOpen(onReady){var c=sb.channel('room:'+RT.room,{config:{broadcast:{self:false}}});RT.ch=c;
c.on('broadcast',{event:'join'},function(){if(RT&&RT.role=='host'&&RT.state=='wait'){RT.state='play';c.send({type:'broadcast',event:'start',payload:{qids:RT.qids}});livePlay()}});
c.on('broadcast',{event:'start'},function(m){var q=m.payload&&m.payload.qids;if(RT&&RT.role=='guest'&&RT.state=='wait'&&Array.isArray(q)&&q.length==5&&q.every(function(i){return Number.isInteger(i)&&i>=0&&i<ALLQ.length})){RT.qids=q;RT.state='play';livePlay()}});
c.on('broadcast',{event:'next'},function(m){if(RT&&RT.role=='guest'&&RT.state=='play'&&m.payload.i>=0&&m.payload.i<5){RT.i=m.payload.i;RT.t=15;RT.lock=false;RT.opp.ans=false;liveDraw()}});
c.on('broadcast',{event:'ans'},function(m){var p=m.payload;if(RT&&RT.state=='play'&&p.i==RT.i&&Number.isInteger(p.s)){RT.opp.s=p.s;RT.opp.ans=true;liveHud();liveCheck()}});
c.on('broadcast',{event:'end'},function(m){if(RT&&RT.role=='guest'&&RT.state=='play'){RT.s=Number(m.payload.g)||0;RT.opp.s=Number(m.payload.h)||0;liveEnd()}});
c.on('broadcast',{event:'bye'},function(){if(RT&&RT.state!='done'){var n=RT.opp.name;liveStop(1);var g=$('game');if(g)g.innerHTML='<div class="card res" style="margin-top:18px">'+n+' left the duel.</div>'}});
c.subscribe(function(st){if(st=='SUBSCRIBED'&&RT&&RT.ch===c)onReady()})}
function livePlay(){RT.iv=setInterval(liveTick,1000);liveDraw()}
function liveTick(){if(!RT||RT.state!='play')return;if(!$('game')){liveStop();return}RT.t--;var e=$('dt');if(e)e.style.width=Math.max(0,RT.t/15*100)+'%';if(RT.t<=0){RT.lock=true;if(RT.role=='host'&&!RT.adv){RT.adv=true;liveAdvance()}}}
function liveCheck(){if(RT.role=='host'&&RT.lock&&RT.opp.ans&&!RT.adv){RT.adv=true;setTimeout(liveAdvance,900)}}
function liveAdvance(){if(!RT||RT.state!='play')return;RT.i++;RT.adv=false;if(RT.i>=5){RT.ch.send({type:'broadcast',event:'end',payload:{h:RT.s,g:RT.opp.s}});liveEnd();return}RT.t=15;RT.lock=false;RT.opp.ans=false;RT.ch.send({type:'broadcast',event:'next',payload:{i:RT.i}});liveDraw()}
function liveDraw(){var g=$('game');if(!g||!RT)return;var q=ALLQ[RT.qids[RT.i]];g.innerHTML='<div class="card" style="margin-top:18px"><div class="eyebrow">Live duel vs '+RT.opp.name+' · Question '+(RT.i+1)+'/5</div><p id="lh" class="mut"></p><div class="bar"><i id="dt" style="width:100%;transition:width 1s linear"></i></div><h3 style="margin-top:16px">'+q.q+'</h3>'+q.o.map(function(o,i){return '<button class="opt" onclick="liveAns('+i+',this)">'+o+'</button>'}).join('')+'</div>';liveHud()}
function liveHud(){var e=$('lh');if(e&&RT)e.textContent='You '+RT.s+' · '+RT.opp.name+' '+RT.opp.s+(RT.opp.ans?' · answered':'')}
function liveAns(i,el){if(!RT||RT.lock||RT.state!='play')return;RT.lock=true;var ok=i==ALLQ[RT.qids[RT.i]].a;if(ok)RT.s+=10+Math.max(0,RT.t);else loseXp(WRONG_XP);el.classList.add(ok?'good':'no');RT.ch.send({type:'broadcast',event:'ans',payload:{i:RT.i,s:RT.s}});liveHud();liveCheck()}
function liveEnd(){if(!RT||RT.state=='done')return;clearInterval(RT.iv);RT.state='done';var me=RT.s,op=RT.opp.s,n=RT.opp.name,win=me>op,xp=30+(win?20:0),g=$('game'),c=RT.ch;bump('duels');if(win)bump('duelWins');addXp(xp);
if(g)g.innerHTML='<div class="card res" style="margin-top:18px"><div class="eyebrow">'+(win?'Victory':me<op?'Defeat':'Draw')+'</div><h2>You '+me+' – '+op+' '+n+'</h2><p class="mut">+'+xp+' XP</p></div>';setTimeout(function(){try{sb.removeChannel(c)}catch(e){}},1500);RT=null}
function liveStop(q){if(!RT)return;clearInterval(RT.iv);var c=RT.ch;try{if(c){if(!q)c.send({type:'broadcast',event:'bye',payload:{}});setTimeout(function(){sb.removeChannel(c)},800)}}catch(e){}RT=null}
function liveInvite(){var id=$('dfr').value,f=U.friends.filter(function(x){return x.id==id})[0];if(!f)return;if(RT)liveStop();
RT={role:'host',room:Math.random().toString(36).slice(2,10),opp:{id:f.id,name:f.name,s:0,ans:false},i:0,s:0,t:15,lock:false,state:'wait',qids:ALLQ.map(function(x,i){return i}).sort(rnd).slice(0,5)};
gameOv('Live duel');var g=$('game'),room=RT.room;g.innerHTML='<div class="card res" style="margin-top:18px"><h3>Waiting for '+f.name+' to accept…</h3><p class="mut">They get a pop-up if they’re logged in.</p><button class="btn ghost" onclick="liveStop();$(\'game\').innerHTML=\'\'">Cancel</button></div>';g.scrollIntoView({behavior:'smooth'});
liveOpen(function(){var ch=sb.channel('inbox:'+f.id);ch.subscribe(function(st){if(st=='SUBSCRIBED'){ch.send({type:'broadcast',event:'invite',payload:{room:room,fromId:U.id}});setTimeout(function(){sb.removeChannel(ch)},1500)}})});
setTimeout(function(){if(RT&&RT.room==room&&RT.state=='wait'){liveStop();var g2=$('game');if(g2)g2.innerHTML='<div class="card res" style="margin-top:18px">'+f.name+' didn’t join. They may be offline.</div>'}},45000)}
function liveJoin(room,fid,name){if(RT)liveStop();RT={role:'guest',room:room,opp:{id:fid,name:name,s:0,ans:false},i:0,s:0,t:15,lock:false,state:'wait'};gameOv('Live duel');var g=$('game');if(g){g.innerHTML='<div class="card res" style="margin-top:18px"><h3>Joining duel with '+name+'…</h3></div>';g.scrollIntoView({behavior:'smooth'})}
liveOpen(function(){RT.ch.send({type:'broadcast',event:'join',payload:{}})});
setTimeout(function(){if(RT&&RT.room==room&&RT.state=='wait'){liveStop(1);var g2=$('game');if(g2)g2.innerHTML='<div class="card res" style="margin-top:18px">The invite expired or '+name+' left.</div>'}},12000)}
var GEMC=['#6d6bff','#22d3ee','#34d399','#f59e0b','#fb7185','#a78bfa'],GM=null,GN=7;
function sl(ms){return new Promise(function(r){setTimeout(r,ms)})}
function gmNew(){var g=[];for(var r=0;r<GN;r++){g[r]=[];for(var c=0;c<GN;c++){var t;do{t=Math.floor(Math.random()*6)}while((c>=2&&g[r][c-1]==t&&g[r][c-2]==t)||(r>=2&&g[r-1][c]==t&&g[r-2][c]==t));g[r][c]=t}}return g}
function gmMatches(g){var m={},r,c,k,t,x;for(r=0;r<GN;r++){c=0;while(c<GN){t=g[r][c];k=1;while(c+k<GN&&g[r][c+k]==t)k++;if(t>=0&&k>=3)for(x=0;x<k;x++)m[r+','+(c+x)]=1;c+=k}}
for(c=0;c<GN;c++){r=0;while(r<GN){t=g[r][c];k=1;while(r+k<GN&&g[r+k][c]==t)k++;if(t>=0&&k>=3)for(x=0;x<k;x++)m[(r+x)+','+c]=1;r+=k}}
return Object.keys(m).map(function(s){return s.split(',').map(Number)})}
function gmHasMove(g){for(var r=0;r<GN;r++)for(var c=0;c<GN;c++){var d=[[0,1],[1,0]];for(var k=0;k<2;k++){var r2=r+d[k][0],c2=c+d[k][1];if(r2<GN&&c2<GN){var t=g[r][c];g[r][c]=g[r2][c2];g[r2][c2]=t;var ok=gmMatches(g).length>0;t=g[r][c];g[r][c]=g[r2][c2];g[r2][c2]=t;if(ok)return true}}}return false}
function gmFresh(){var g;do{g=gmNew()}while(!gmHasMove(g));return g}
function gmStart(){gameOv('Gem Match');GM={g:gmFresh(),pts:0,since:0,need:300,qn:0,moves:20,sel:null,busy:false,qp:null,over:false,chain:0};
$('game').innerHTML='<div class="card" style="margin-top:18px"><div class="eyebrow" id="gmh"></div><p class="mut" style="margin:6px 0">Tap a gem, then a neighbor to swap. Match 3 or more. Hit the points goal to unlock a question: answer right for more moves.</p><div id="gmq"></div><div class="gmg" id="gmg"></div><div id="gmm" class="res"></div></div>';gmDraw();gmHud();$('game').scrollIntoView({behavior:'smooth'})}
function gmHud(){var h=$('gmh');if(h&&GM)h.textContent='Points '+GM.pts+' · Moves '+GM.moves+' · Next question in '+Math.max(0,GM.need-GM.since)+' points'}
function gmDraw(pop){var e=$('gmg');if(!e||!GM)return;e.innerHTML=GM.g.map(function(row,r){return row.map(function(t,c){if(t<0)return '<span></span>';var s=GM.sel&&GM.sel[0]==r&&GM.sel[1]==c;return '<button class="gem t'+t+(s?' sel':'')+(pop&&pop[r+','+c]?' pop':'')+'" style="--c:'+GEMC[t]+'" onclick="gmClick('+r+','+c+')"><i></i></button>'}).join('')}).join('')}
function gmClick(r,c){if(!GM||GM.busy||GM.over||GM.qp)return;var s=GM.sel;
if(!s){GM.sel=[r,c]}else if(s[0]==r&&s[1]==c){GM.sel=null}else if(Math.abs(s[0]-r)+Math.abs(s[1]-c)==1){gmSwap(s,[r,c]);return}else{GM.sel=[r,c]}gmDraw()}
async function gmSwap(a,b){var g=GM.g,t;GM.busy=true;GM.sel=null;t=g[a[0]][a[1]];g[a[0]][a[1]]=g[b[0]][b[1]];g[b[0]][b[1]]=t;gmDraw();await sl(200);if(!$('gmg'))return;
if(!gmMatches(g).length){t=g[a[0]][a[1]];g[a[0]][a[1]]=g[b[0]][b[1]];g[b[0]][b[1]]=t;gmDraw();toast('No match. Try another swap');GM.busy=false;return}
GM.moves--;GM.chain=0;gmHud();await gmResolve();if(!$('gmg'))return;
if(GM.chain>=3)toast('Chain of '+GM.chain+'!');
if(!gmHasMove(GM.g)){GM.g=gmFresh();gmDraw();toast('No moves left on the board. Shuffled!')}
GM.busy=false;gmAfter()}
async function gmResolve(){var g=GM.g;while(true){var m=gmMatches(g);if(!m.length)break;GM.chain++;var gain=Math.round(m.length*10*(1+(GM.chain-1)*.5)),pop={};GM.pts+=gain;GM.since+=gain;m.forEach(function(x){pop[x[0]+','+x[1]]=1});gmDraw(pop);gmHud();await sl(280);if(!$('gmg'))return;
m.forEach(function(x){g[x[0]][x[1]]=-1});
for(var c=0;c<GN;c++){var col=[],r;for(r=GN-1;r>=0;r--)if(g[r][c]>=0)col.push(g[r][c]);while(col.length<GN)col.push(Math.floor(Math.random()*6));for(r=0;r<GN;r++)g[GN-1-r][c]=col[r]}
gmDraw();await sl(240);if(!$('gmg'))return}}
function gmAfter(){if(GM.since>=GM.need)gmAsk(1);else if(GM.moves<=0)gmEnd()}
function gmAsk(att){var q=ALLQ[Math.floor(Math.random()*ALLQ.length)];GM.qp={q:q,att:att};GM.busy=true;
$('gmq').innerHTML='<div class="card" style="margin:12px 0;border-color:var(--pri2)"><div class="eyebrow">Question time'+(att==2?' · last chance':'')+'</div><h3>'+q.q+'</h3>'+q.o.map(function(o,i){return '<button class="opt" onclick="gmAns('+i+')">'+o+'</button>'}).join('')+'<p class="src mut">Correct answer: +'+(att==1?10:5)+' moves'+(att==1?'. Miss it and you get one more chance.':'. Miss this one and there are no bonus moves.')+'</p></div>'}
function gmAns(i){var p=GM&&GM.qp;if(!p||p.lock)return;p.lock=true;
if(i==p.q.a){var b=p.att==1?10:5;GM.moves+=b;GM.qn++;GM.since=0;GM.need=300+100*GM.qn;bump('gemQ');GM.qp=null;$('gmq').innerHTML='';toast('Correct! +'+b+' moves');GM.busy=false;gmHud()}
else if(p.att==1){loseXp(WRONG_XP);toast('Not quite. One more chance');setTimeout(function(){if(GM&&GM.qp)gmAsk(2)},700)}
else{loseXp(WRONG_XP);GM.qn++;GM.since=0;GM.need=300+100*GM.qn;GM.qp=null;$('gmq').innerHTML='';toast('No bonus moves this time');GM.busy=false;gmHud();if(GM.moves<=0)gmEnd()}}
function gmEnd(){GM.over=true;GM.busy=true;var xp=Math.min(150,Math.floor(GM.pts/8));addXpBig(xp);bump('played');best('gemBest',GM.pts);$('gmm').innerHTML='<div class="eyebrow">Out of moves</div><h2>'+GM.pts+' points</h2><p class="mut">+'+xp+' XP (1 XP per 8 points, up to 150)</p><button class="btn" onclick="gmStart()">Play again</button>'}
/* ===== URL ROUTING: each page gets its own address, like /news ===== */
var PATHS={home:'/',why:'/why-learn-ai',stats:'/statistics',news:'/news',about:'/about',refs:'/references',dash:'/dashboard',lib:'/library',games:'/games',lb:'/leaderboards',me:'/profile'};
var FILEMODE=true; /* true: pages use #/news style addresses that survive a refresh on any host. Set false for clean /news addresses (needs a host rewrite rule). */
var BASE=(function(){var seg=location.pathname.split('/')[1]||'',slugs=Object.keys(PATHS).map(function(k){return PATHS[k].slice(1)});return(/github\.io$/.test(location.hostname)&&seg&&slugs.indexOf(seg)<0)?'/'+seg:''})();
function urlOf(r){var u=PATHS[r]||'/';return FILEMODE?'#'+u:BASE+u}
function curPath(){var p=FILEMODE?(location.hash.replace(/^#/,'')||'/'):location.pathname.slice(BASE.length);return p.replace(/\/+$/,'')||'/'}
function pathRoute(){var p=curPath();for(var k in PATHS)if(PATHS[k]==p)return k;return 'home'}
function pushUrl(r){try{if(curPath()!=PATHS[r])history.pushState(null,'',urlOf(r))}catch(e){}}
function syncUrl(){try{if(curPath()!=PATHS[route])history.replaceState(null,'',urlOf(route))}catch(e){}var l='';PUB.concat(PRI).forEach(function(p){if(p[0]==route)l=p[1]});document.title='AxonEDU'+(route=='home'||!l?' | Learn AI':' | '+l)}
window.addEventListener('popstate',function(){hideGame();route=pathRoute();render();if(U&&route=='lb')loadBoard();if(U&&route=='games')loadDuels()});
function hideGame(){try{if(G){G.end=true;clearInterval(G.t)}if(DG){clearInterval(DG.iv);DG=null}if(RT)liveStop();BL=null}catch(e){}var o=$('gov');if(o){o.hidden=true;o.innerHTML=''}document.body.style.overflow=''}
function gameOv(title){hideGame();var o=$('gov');o.hidden=false;o.innerHTML='<div class="govbar"><span class="mut" id="ovxp"></span><h1>'+title+'</h1><button class="btn ghost" onclick="closeGame()">Close</button></div><div id="game"></div>';document.body.style.overflow='hidden';ovXp();o.scrollTop=0}
function closeGame(){hideGame();render();if(U&&route=='games')loadDuels();if(U&&route=='lb')loadBoard()}
function ovXp(){var e=$('ovxp');if(e&&U)e.textContent='Level '+lvl()+' · '+U.xp+' XP'}
document.addEventListener('keydown',function(e){var o=$('gov');if(e.key=='Escape'&&o&&!o.hidden)closeGame()});
var LXW=0;
function loseXp(n){var m=Math.min(n,U.xp);if(m>0){U.xp-=m;sb.rpc('lose_xp',{n:m}).then(function(r){if(r&&r.error&&!LXW){LXW=1;toast('XP penalty not saved yet. Run the lose_xp SQL in Supabase.')}})}ovXp();try{render0()}catch(e){}}
init();
