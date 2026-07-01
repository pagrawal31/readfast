import type { Topic } from '../types/topic'

/** Plain-English AI topics for people new to AI and LLMs — no tech background required. */
export const aiBasicsTopics: Omit<Topic, 'bucketId'>[] = [
  {
    id: 'ai-basics-what-is-ai',
    title: 'What Is Artificial Intelligence?',
    category: 'AI Basics',
    tags: ['beginner', 'introduction'],
    layers: {
      overview:
        'Artificial intelligence — often shortened to AI — means software that can do tasks that usually need human thinking: answering questions, writing sentences, recognizing photos, or suggesting what to watch next. You have probably already used AI without calling it that. Netflix recommendations, spam filters in email, and voice typing on your phone all use AI behind the scenes. The newest wave is “generative AI”: tools that create text, images, or answers when you chat with them — like ChatGPT, Google Gemini, or Copilot. These are not magic brains. They are very advanced pattern matchers trained on huge amounts of text from the internet and books. They predict useful words one after another. That is why they can feel like talking to a person, even though there is no human on the other side. Learning AI starts with noticing where it already helps you — and where you still want to double-check the result yourself.',
      explain:
        'Think of AI as a very fast helper that has read a lot of examples and learned patterns — not a person who truly understands your life. When you ask “What is a good recipe for dal?” an AI assistant guesses the most helpful answer based on similar questions it saw during training. That works well for everyday tips. It can go wrong for personal medical advice or breaking news because it may not know today’s facts.\n\nThere are two common types you will hear about. Narrow AI is built for one job: face unlock on your phone, autocorrect, or fraud alerts on your card. General AI — a machine as flexible as a human at everything — does not exist yet despite what movies show. The chatbots in 2024–2026 are powerful narrow tools focused on language and images.\n\nYou do not need coding skills to benefit. You need curiosity and a little caution. Start by trying one free assistant on your phone or browser. Ask simple questions. Compare its answer to a trusted website. Notice when it saves you time (drafting an email, explaining a term) and when you would still call a doctor, lawyer, or accountant.\n\nAI will keep appearing in search, maps, shopping, and work tools. Your goal as a beginner is not to understand math or computer chips — it is to know what AI is good at, what it is not, and how to use it safely in daily life. That mindset is the foundation for every other topic in this bucket.',
      links: [
        {
          title: 'What Is AI? — Google Cloud (plain overview)',
          url: 'https://cloud.google.com/learn/what-is-artificial-intelligence',
          type: 'article',
        },
        {
          title: 'AI for Everyone — Coursera intro (free to audit)',
          url: 'https://www.coursera.org/learn/ai-for-everyone',
          type: 'article',
        },
        {
          title: 'But what is AI? — CGP Grey (friendly video)',
          url: 'https://www.youtube.com/watch?v=2ePf9rue1Ao',
          type: 'youtube',
        },
      ],
    },
  },
  {
    id: 'ai-basics-google-vs-ai-search',
    title: 'Google Search vs AI Search',
    category: 'AI Basics',
    tags: ['beginner', 'search', 'google'],
    layers: {
      overview:
        'For years, Google Search worked like a phone book plus ranking system: you type keywords, Google shows a list of blue links, and you open the pages that look best. AI search adds a written summary on top — sometimes called AI Overviews or AI Mode — that tries to answer your question directly in plain sentences, often with links you can still click to verify. Regular search is best when you want many sources, shopping comparisons, or a specific website. AI search is best when you want a quick explanation (“why do monsoon clouds look dark?”) or steps for a simple task. Neither replaces the other yet. Smart beginners use both: read the AI summary for speed, then open one or two real links when the answer matters — health, money, or news.',
      explain:
        'Try the same question both ways to feel the difference. Search “how to renew passport India” in normal Google: you get the official government site, timelines, and document lists as separate results — you choose what to open. Turn on AI Overviews or use Gemini in Search for “explain renew passport steps simply”: you may get one paragraph that walks through the process in order. That saves reading time. But if fees or rules changed last month, the summary might be outdated while the official site is correct.\n\nRegular search shows where information came from. AI search blends many sources into one voice — convenient, but harder to see who said what. For homework, recipes, or hobby questions, blending is usually fine. For legal, medical, or investment decisions, always click through to an official or expert page.\n\nOn mobile, look for a sparkle or “AI” label above the summary. You can often expand “show sources.” If the summary feels vague, scroll past it to the normal links — they still appear. In Google Chrome or the Google app, you can also open the Gemini chat tab and ask follow-up questions (“what documents do I need if I lost my old passport?”) — something classic search handles awkwardly because each search starts fresh.\n\nYour first practical exercise: pick a safe topic you care about (a city to visit, a phone setting, a cooking technique). Ask it in regular search, note three links you trust. Then ask in AI mode and compare. Did AI save time? Did it miss anything important? That comparison is the core skill — not memorizing technology terms.',
      links: [
        {
          title: 'How Google Search works — Google',
          url: 'https://www.google.com/search/howsearchworks/',
          type: 'article',
        },
        {
          title: 'Generative AI in Search — Google blog',
          url: 'https://blog.google/products/search/generative-ai-search/',
          type: 'article',
        },
        {
          title: 'Google Search vs AI answers — WSJ Explains',
          url: 'https://www.youtube.com/watch?v=GfrT9yBPH0g',
          type: 'youtube',
        },
      ],
    },
  },
  {
    id: 'ai-basics-first-chat',
    title: 'Your First Chat with an AI Assistant',
    category: 'AI Basics',
    tags: ['beginner', 'chatgpt', 'gemini'],
    layers: {
      overview:
        'An AI assistant is a chat window where you type (or speak) and the software replies in sentences — like texting a very well-read helper. Popular free options include ChatGPT (chat.openai.com or the app), Google Gemini (gemini.google.com or inside the Google app), Microsoft Copilot (copilot.microsoft.com), and Meta AI inside WhatsApp or Instagram in some regions. To start: create a free account if asked, open a “New chat,” type a short greeting or question, and press send. You can ask for simpler words (“explain like I am 12”), another language, or examples. The conversation continues above, so you can say “make it shorter” or “give me a bullet list.” You are not bothering anyone — take your time. Save or screenshot answers you want to keep; free chats may not stay forever depending on the app.',
      explain:
        'Pick one app this week so you are not juggling five logins. ChatGPT and Gemini are the easiest starting points on phone and laptop. Sign in with email or Google. On first launch, skip advanced settings — just chat.\n\nGood first messages: “What can you help me with?” “Explain UPI in simple Hindi and English.” “Write a polite text to my landlord about a leaking tap.” Notice the tone: polite, eager to help, sometimes too long. Reply “shorter please” or “only three points” to steer it.\n\nVoice input helps if typing is hard: tap the microphone icon in the app. Read answers aloud to check they sound right before sending an important message copied from AI. For images, Gemini and ChatGPT can sometimes describe a photo you upload — useful for “what plant is this?” on a walk.\n\nEach chat is separate unless the app says it remembers you. Do not share passwords, OTP codes, or private ID numbers — treat the chat like a public café, not a locked diary. If an answer feels wrong, say “are you sure?” or “cite a source” — it may correct itself or admit uncertainty.\n\nWhen you finish, you have done the hardest step: breaking the ice. Everything else in this bucket — better questions, safety, daily uses — builds on this one habit of typing what you need in plain language and reviewing the reply before you act on it.',
      links: [
        {
          title: 'ChatGPT — get started',
          url: 'https://chat.openai.com/',
          type: 'docs',
        },
        {
          title: 'Google Gemini',
          url: 'https://gemini.google.com/',
          type: 'docs',
        },
        {
          title: 'ChatGPT for Beginners — Kevin Stratvert',
          url: 'https://www.youtube.com/watch?v=JTxsNm9wYXc',
          type: 'youtube',
        },
      ],
    },
  },
  {
    id: 'ai-basics-good-questions',
    title: 'How to Ask AI a Good Question',
    category: 'AI Basics',
    tags: ['beginner', 'prompting', 'tips'],
    layers: {
      overview:
        'AI answers depend heavily on how you ask. A vague question like “tell me about taxes” gets a vague essay. A clear question like “explain income tax slabs for salaried employees in India in 2025 using a simple table” gets something you can actually use. Think of four ingredients: goal (what you want), context (your situation), format (bullets, steps, short paragraph), and tone (formal, friendly, simple words). You do not need special commands or coding — plain English works. If the first answer is wrong or too hard, reply in the same chat: “simpler,” “only for beginners,” “I am a shop owner not a programmer.” Good questions save time and reduce confusion. This skill is often called prompting, but you can just call it asking clearly.',
      explain:
        'Use this simple template: “I am [who you are]. I need [goal]. Please give [format] using [language level].” Example: “I am a parent helping a Class 8 student. I need a summary of photosynthesis. Please give five bullet points in simple English with one everyday analogy.”\n\nAdd constraints when it matters: word limit (“under 100 words”), audience (“for my grandmother”), or things to avoid (“no jargon”). For creative tasks — invitations, messages — say the occasion and relationship: “Birthday wish for my cousin, funny but not rude, two sentences.”\n\nFollow-up questions are powerful because the AI remembers the thread. After a travel suggestion, ask “cheapest month to visit?” then “vegetarian food options?” You build depth step by step instead of one giant prompt.\n\nWhen answers drift, reset politely: “Start over — focus only on step-by-step phone settings for Android 14.” Copy only the parts you need; edit names and numbers yourself.\n\nCompare asking badly vs well once: Bad — “Fix my resume.” Better — “I am applying for office admin jobs with 3 years experience. List five bullet improvements for my resume summary. Indian job market. Formal tone.” The second version gives actionable lines you can paste and tweak. That difference is the whole “prompt engineering” story for normal users — clarity beats tricks.',
      links: [
        {
          title: 'Prompting guide — OpenAI Help Center',
          url: 'https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-openai-api',
          type: 'docs',
        },
        {
          title: 'Google Gemini prompt tips',
          url: 'https://support.google.com/gemini/answer/14168068',
          type: 'docs',
        },
        {
          title: 'ChatGPT Prompts for Beginners',
          url: 'https://www.youtube.com/watch?v=3Pq9SLojMaE',
          type: 'youtube',
        },
      ],
    },
  },
  {
    id: 'ai-basics-when-wrong',
    title: 'When AI Gets Things Wrong',
    category: 'AI Basics',
    tags: ['beginner', 'trust', 'hallucination'],
    layers: {
      overview:
        'AI can sound confident even when it is incorrect. It might invent a book title, quote a law that does not exist, or give old medical advice — this is often called a hallucination, meaning the model filled gaps with plausible-sounding fiction. It does not “know” facts the way a encyclopedia does; it predicts likely text. Always verify important information: prices, dates, laws, health steps, and news. Use AI as a first draft or explainer, not the final authority. Red flags include very specific numbers with no source, “as of my last update” on fast-changing topics, or answers that contradict official websites. When in doubt, ask the AI “what are you uncertain about?” or check two trusted human sources. Skepticism is not rude — it is how beginners use AI safely.',
      explain:
        'Why mistakes happen: training data has errors and cut-off dates; the model optimizes for helpful-sounding language, not guaranteed truth. It may blend two similar facts into one wrong sentence.\n\nRisk levels guide how much checking you need. Low risk — poem for a card, meal ideas, rephrasing an email you already wrote. Medium — travel packing lists, study summaries (compare to textbook). High — dosage, legal rights, tax filing, investment picks, emergency instructions. For high risk, use AI only to list questions to ask a professional, never as the professional.\n\nQuick verification habits: search one key claim on an official site (.gov, company support page); ask AI for sources and click them; for math, use a calculator app; for news, read a known newspaper.\n\nIf AI contradicts itself in one chat, say “pick one answer and explain why the other was wrong.” Models often recover. If it keeps failing, switch tool or ask a human.\n\nTeaching non-tech family? One sentence rule: “Treat AI like a clever friend who sometimes guesses — great for ideas, not for life-changing decisions without checking.” That framing prevents both fear and blind trust.',
      links: [
        {
          title: 'Why language models hallucinate — IBM',
          url: 'https://www.ibm.com/think/topics/ai-hallucinations',
          type: 'article',
        },
        {
          title: 'ChatGPT — limitations',
          url: 'https://help.openai.com/en/articles/6825453-chatgpt-release-notes',
          type: 'docs',
        },
        {
          title: 'AI hallucinations explained simply',
          url: 'https://www.youtube.com/watch?v=CFHQ7BPHfEs',
          type: 'youtube',
        },
      ],
    },
  },
  {
    id: 'ai-basics-phone-ai',
    title: 'AI on Your Phone and Computer',
    category: 'AI Basics',
    tags: ['beginner', 'mobile', 'apps'],
    layers: {
      overview:
        'You do not need a special computer to use AI. On Android, Google Gemini lives in the Google app or as a standalone app; Samsung phones may include Galaxy AI features; WhatsApp and Instagram offer Meta AI in many countries. On iPhone, Apple Intelligence and Siri are adding more AI-style help; you can also install ChatGPT or Gemini from the App Store. On laptops, use websites in Chrome or Edge — Edge includes Copilot built in. Voice assistants (“Hey Google,” Siri) answer short questions hands-free while cooking or driving — but keep eyes on the road. Photos apps can erase objects or enhance shots with AI. Keyboard apps suggest replies. The pattern is the same everywhere: find the chat or assist button, ask clearly, review the answer.',
      explain:
        'Android quick start: install “Google Gemini” or update the Google app; tap the sparkle icon. Long-press the home button on some phones for Gemini overlay. Try “summarize this article” after sharing a web page.\n\niPhone quick start: update iOS; explore Settings → Apple Intelligence if available in your region. Install ChatGPT or Gemini if you want a dedicated chat app beyond Siri.\n\nComputer quick start: bookmark gemini.google.com or chat.openai.com. In Windows 11, open Copilot from the taskbar. Paste text with Ctrl+V / Cmd+V instead of retyping.\n\nVoice tips: speak in full sentences; say “stop” if it misheard. For privacy in shared homes, use headphones or text chat for sensitive topics.\n\nPhotos and utilities: Google Photos “Magic Eraser,” Samsung “Generative edit,” and iPhone “Clean Up” remove background people with AI — fun and useful, not perfect. Live Translate on some Android phones captions calls — try it on low-stakes calls first.\n\nAvoid app overload. One chat app + your phone’s built-in assistant is enough for month one. Explore specialty apps (language learning, coding) only after you are comfortable with basics. Update apps monthly so safety fixes arrive.',
      links: [
        {
          title: 'Get started with Gemini on Android',
          url: 'https://support.google.com/gemini/answer/14579026',
          type: 'docs',
        },
        {
          title: 'Apple Intelligence overview',
          url: 'https://www.apple.com/apple-intelligence/',
          type: 'article',
        },
        {
          title: 'Best free AI apps for phones — Justin Brown',
          url: 'https://www.youtube.com/watch?v=bTcCmqH_fMs',
          type: 'youtube',
        },
      ],
    },
  },
  {
    id: 'ai-basics-everyday-tasks',
    title: 'Everyday Tasks AI Can Help With',
    category: 'AI Basics',
    tags: ['beginner', 'productivity', 'daily life'],
    layers: {
      overview:
        'AI shines at language chores: drafting messages, summarizing long articles, translating, brainstorming gift ideas, planning trip itineraries, explaining bills or forms, tutoring kids with step-by-step hints, and organizing messy notes into lists. It can rewrite your email to sound more polite or shorter before you send. It can turn meeting notes into action items. It is less reliable for counting exact inventory, real-time sports scores, or anything needing live bank access unless the tool is explicitly connected to your account — and even then, check balances yourself. Start with tasks where a rough draft saves you twenty minutes and mistakes are easy to fix. Build trust slowly before using AI at work for external emails or customer replies without human review.',
      explain:
        'Home and family: meal plans from what is in your fridge, bedtime stories with your child’s name, explaining homework concepts in simpler words, invitation text for festivals, packing checklists.\n\nWork and study: first draft of presentation outlines, Excel formula explanations in plain language, interview practice (“ask me HR questions one by one”), résumé bullet polish, meeting agenda templates.\n\nCommunication: WhatsApp replies in English if you think in Hindi; tone adjustment (“make this less angry”); thank-you notes; complaint letters with calm wording.\n\nLearning: “Teach me budgeting like a short course — lesson 1 today.” Ask for quizzes and grade your answers.\n\nWorkflow tip: keep a notes app of prompts that worked (“my standard trip planning ask”). Reuse them weekly.\n\nBoundaries: do not paste confidential company secrets into free public chatbots unless your employer allows it. Do not upload others’ private photos without permission. Replace AI-generated legal or medical text with professional review before acting.\n\nPick three tasks you already do on phone — email, shopping research, helping kids study — and try AI on each once this week. Keep what saves time; skip what feels like extra work.',
      links: [
        {
          title: '100 ChatGPT use cases — OpenAI',
          url: 'https://openai.com/chatgpt/use-cases/',
          type: 'article',
        },
        {
          title: 'Gemini — things to try',
          url: 'https://gemini.google.com/gems/view',
          type: 'docs',
        },
        {
          title: 'AI for everyday life — practical examples',
          url: 'https://www.youtube.com/watch?v=jHv63WkJemY',
          type: 'youtube',
        },
      ],
    },
  },
  {
    id: 'ai-basics-limits',
    title: 'What AI Still Cannot Do',
    category: 'AI Basics',
    tags: ['beginner', 'limits', 'expectations'],
    layers: {
      overview:
        'AI chatbots cannot truly feel emotions, guarantee truth, or know your private life unless you tell them in that chat. They do not browse the whole live internet on every message unless the product explicitly says “search enabled” — many answers come from memory of old training data. They struggle with exact math across many steps, rare local facts (“bus timing on my street today”), and tasks needing physical action — they will not wash dishes or sign government forms for you. They are bad substitutes for licensed professionals in medicine, law, and finance when stakes are high. Understanding limits prevents disappointment and scams. If someone claims “AI will double your money overnight,” that is a red flag, not technology. Use AI to think and draft; use humans and official systems to commit.',
      explain:
        'No real-world hands: AI suggests the recipe; you cook. It drafts the email; you hit send. It explains the form; you sign and post it.\n\nNo guaranteed freshness: product prices, exam dates, and policy rules change. Always confirm on official sites for anything with a deadline or fee.\n\nNo true understanding of “you”: it predicts helpful text from words on screen. It does not remember your childhood unless products offer memory features you opt into — read those settings carefully.\n\nWeak at some puzzles: long arithmetic without tools, counting letters in a word, spatial reasoning about your exact room layout. Use calculator, map app, or photo with measure tape instead.\n\nEthical and social limits: AI should not be used to impersonate real people without consent, create misleading political clips, or harass others. Platforms ban some of this; legal trouble is possible.\n\nRelationship to jobs: AI changes how work is done — fewer rote writing tasks, more review and customer care — but whole careers do not vanish overnight. Learning to use AI is closer to learning email in the 1990s than to replacing your job tomorrow.\n\nHealthy expectation: a patient, infinite tutor and typist — not an oracle, not a friend who shares responsibility for your choices.',
      links: [
        {
          title: 'What AI can and cannot do — MIT Sloan',
          url: 'https://mitsloan.mit.edu/ideas-made-to-matter/a-beginners-guide-generative-ai',
          type: 'article',
        },
        {
          title: 'UNESCO — AI basics and ethics',
          url: 'https://www.unesco.org/en/artificial-intelligence/need-to-know',
          type: 'article',
        },
        {
          title: 'Limits of ChatGPT — practical demo',
          url: 'https://www.youtube.com/watch?v=PkXELH26sCw',
          type: 'youtube',
        },
      ],
    },
  },
  {
    id: 'ai-basics-privacy',
    title: 'Staying Safe and Private with AI',
    category: 'AI Basics',
    tags: ['beginner', 'privacy', 'security'],
    layers: {
      overview:
        'Treat AI chats like talking in a café with a stranger who has a good memory. Do not share passwords, OTPs, credit card numbers, Aadhaar or passport photos, private medical records, or workplace secrets unless your employer explicitly allows a approved tool. Free products may use conversations to improve models — check settings for “do not train on my data” or use business tiers for sensitive work. Log out on shared family tablets. Turn off mic access for apps you do not use. Be wary of messages claiming “Send this to ChatGPT to unlock money” — that is scam grammar, not AI feature. Official apps come from App Store, Play Store, or .google.com / .openai.com domains — not random download links in SMS.',
      explain:
        'Before you paste: ask “Would I say this aloud in a bank queue?” If no, redact names, account numbers, and addresses. Replace with placeholders (“Patient X, age 60”).\n\nAccount hygiene: strong unique password on AI accounts; turn on two-factor authentication (OTP app or SMS). Same as email security.\n\nKids and elders: supervise first sessions; explain not to share school ID, home address, or photos of others. Family plans may offer parental controls.\n\nDeepfakes and voice clones: a short voice note can clone tone in some tools — verify urgent money requests by calling the person on a known number, not replying to the AI-generated voice message alone.\n\nWork data: many companies ban public ChatGPT for source code and customer lists. Use approved internal copilots if provided. When unsure, ask IT — not the chatbot.\n\nDeleting data: most apps let you delete chat history in settings. “Delete account” removes profile but retention policies vary — read privacy policy once.\n\nSimple household rule: green zone (recipes, study help, public facts), yellow zone (work drafts — anonymize), red zone (passwords, IDs, unfiltered medical records) — never paste red zone text.',
      links: [
        {
          title: 'OpenAI privacy policy (summary page)',
          url: 'https://openai.com/policies/privacy-policy',
          type: 'docs',
        },
        {
          title: 'Google Gemini — privacy help',
          url: 'https://support.google.com/gemini/answer/13594961',
          type: 'docs',
        },
        {
          title: 'AI scams to avoid — FTC consumer advice',
          url: 'https://consumer.ftc.gov/articles/artificial-intelligence-scams',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'ai-basics-words-simple',
    title: 'AI Words Explained Simply',
    category: 'AI Basics',
    tags: ['beginner', 'glossary', 'vocabulary'],
    layers: {
      overview:
        'You will hear technical words — most are simpler than they sound. AI (Artificial Intelligence): software that mimics helpful human thinking. LLM (Large Language Model): the engine behind chatbots that predicts the next word in a sentence — ChatGPT and Gemini use LLMs. Prompt: the message you type — your question or instruction. Chatbot: the app window where you talk to an LLM. Training: when companies feed text into the model so it learns patterns — like studying many books before an exam. Token: a small chunk of text the model reads (you can ignore this as a user). Hallucination: when AI inventing false facts confidently. RAG and agents are advanced terms for “looking things up” and “doing multi-step tasks” — you can learn them later in the main AI bucket when you are ready.',
      explain:
        'LLM vs “AI”: AI is the broad label; LLM is the type used for chat. Saying “I used an LLM” is optional — “I used ChatGPT” is fine.\n\nModel names (GPT-4, Gemini 2, Llama): product versions like iPhone generations — newer often means better language and images, not always free.\n\nPrompt vs prompt engineering: your question vs the skill of asking clearly — you already practice engineering when you say “shorter, in Hindi.”\n\nOpen source vs closed: open models (Llama, Mistral) can be downloaded by developers; closed models (GPT, Gemini consumer) run on company servers — beginners use closed apps in the browser.\n\nMultimodal: understands text + images + sometimes audio in one chat.\n\nContext window: how much text the model can “see” at once — long threads may forget early messages; start new chat if it gets confused.\n\nFine-tuning: extra training for a company’s tone — behind the scenes, not your job.\n\nWhen someone drops jargon in meetings, translate: “We need RAG” ≈ “We need the bot to read our documents before answering.” “Agent” ≈ “Bot that can chain several steps.” You belong in the conversation once you know these plain meanings — no math required.',
      links: [
        {
          title: 'AI glossary — Google Cloud',
          url: 'https://cloud.google.com/learn/what-is-artificial-intelligence',
          type: 'article',
        },
        {
          title: 'LLM explained in 5 minutes — IBM Technology',
          url: 'https://www.youtube.com/watch?v=5sLYAQS9sWQ',
          type: 'youtube',
        },
        {
          title: 'Generative AI glossary — Microsoft',
          url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/glossary',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'ai-basics-free-vs-paid',
    title: 'Free vs Paid AI — What You Need',
    category: 'AI Basics',
    tags: ['beginner', 'pricing', 'plans'],
    layers: {
      overview:
        'Most beginners need free tiers only. ChatGPT Free, Gemini Free, and Copilot Free handle writing help, explanations, and brainstorming with daily limits that reset. Paid plans (ChatGPT Plus, Gemini Advanced, Copilot Pro) add faster responses, better models, more image generation, and longer chats — useful if AI becomes part of daily work, not required to learn basics. Student discounts appear sometimes — check official sites, not third-party key sellers selling “lifetime access” for ₹199 — those are often fraud. Compare what you actually hit: if free tier says “limit reached” once a month, stay free; if daily, consider paid or rotate between two free apps. Never pay for “secret prompts” packages — good asking skills in this app beat purchased prompt lists.',
      explain:
        'Free tier reality: enough for homework help, email drafts, travel ideas, and practice chats. Limits may cap messages per hour or slow you during busy times.\n\nPaid benefits: smarter reasoning on hard tasks, better code or math (still verify), priority access at peak hours, file upload for long PDFs on some plans.\n\nChoosing: try free for 30 days. Note blockers — image limits, slow speed, no upload. If none bother you, skip payment.\n\nFamily sharing: some plans allow household members — read terms; kids still need supervision.\n\nEnterprise vs personal: work accounts may bill company and keep data policy — do not mix personal health questions into work login.\n\nAlternatives to paying: use Gemini + ChatGPT free on same day; use phone assistant for quick facts; use AI search in Google for one-off summaries.\n\nBudget line: one coffee per month ≈ many Plus plans — reasonable if it saves you an hour weekly; unreasonable if unused. Cancel anytime from app store subscriptions settings — set calendar reminder to review after trial.',
      links: [
        {
          title: 'ChatGPT plans',
          url: 'https://openai.com/chatgpt/pricing/',
          type: 'docs',
        },
        {
          title: 'Google One AI Premium (Gemini Advanced)',
          url: 'https://one.google.com/about/google-ai-plans/',
          type: 'article',
        },
        {
          title: 'Free vs ChatGPT Plus — honest comparison',
          url: 'https://www.youtube.com/watch?v=WANvEpEIm9s',
          type: 'youtube',
        },
      ],
    },
  },
  {
    id: 'ai-basics-first-week',
    title: 'Your First Week Learning AI',
    category: 'AI Basics',
    tags: ['beginner', 'learning path', 'practice'],
    layers: {
      overview:
        'Learning AI as a non-tech person works best as small daily experiments, not one long lecture. Here is a gentle seven-day plan. Day 1: install one chat app and ask what it can do. Day 2: compare Google normal search vs AI summary on the same question. Day 3: draft one real message (email or text) and edit before sending. Day 4: ask for a simple explanation of something you never understood (inflation, cloud storage, blood pressure numbers). Day 5: practice a follow-up thread — three questions in one chat. Day 6: read privacy settings and turn on two-factor login. Day 7: teach one family member one trick you liked. After this week, pick the main AI bucket in Readfast if you want deeper technical topics — or stay here and repeat the cycle with new tasks.',
      explain:
        'Day 1 — Hello: Open Gemini or ChatGPT. Type: “I am new. Give me three things to try today in under 50 words each.” Save screenshot.\n\nDay 2 — Search compare: Pick a how-to question. Run regular Google, then AI overview or Gemini. Note one thing AI did faster and one thing links did better.\n\nDay 3 — Real task: Voice-to-text a WhatsApp thank-you or work reply draft. Change at least two sentences yourself so it sounds like you.\n\nDay 4 — Learn mode: “Explain [topic] with an analogy and a three-question quiz.” Answer quiz without peeking; ask for hints if stuck.\n\nDay 5 — Conversation: Start “Plan a low-budget weekend in [your city] for two seniors.” Follow up with food, walking level, and timing — practice steering.\n\nDay 6 — Safety: Open app settings → data & privacy → toggle training opt-out if available. Enable 2FA on account.\n\nDay 7 — Share: Show someone how to rephrase a harsh message politely. Write one sentence on what you will use weekly.\n\nAfter week one: revisit “When AI Gets Things Wrong” before trusting AI for money or health. Add Readfast AI Basics topics you skipped. Celebrate — you are no longer a non-user; you are a cautious beginner, which is exactly the right place to be before exploring LLMs, RAG, and agents in the advanced AI bucket.',
      links: [
        {
          title: 'AI for Everyone — Andrew Ng (free audit)',
          url: 'https://www.coursera.org/learn/ai-for-everyone',
          type: 'article',
        },
        {
          title: 'Google Skills — Intro to AI',
          url: 'https://grow.google/ai/',
          type: 'article',
        },
        {
          title: 'Learn AI in 30 minutes — freeCodeCamp',
          url: 'https://www.youtube.com/watch?v=IpGxLWOIZy4',
          type: 'youtube',
        },
      ],
    },
  },
]
