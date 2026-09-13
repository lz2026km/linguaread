export interface GrammarLessonV7 {
  id: string;
  title: string;
  titleZh: string;
  level: string;
  explanation: string;
  examples: Array<{ english: string; chinese: string }>;
  exercises: string[];
  notes: string;
}

export const nominalizationV7: GrammarLessonV7[] = [
  {
    id: 'nom-v7-01',
    title: 'Gerund vs Infinitive: Choosing the Right Form',
    titleZh: '动名词与不定式：选择正确的形式',
    level: 'university',
    explanation: `The choice between gerund and infinitive forms is one of the most challenging aspects of English for advanced learners. While some verbs take only one form, others can take either, with subtle differences in meaning. Understanding these patterns is essential for accurate and natural-sounding English.

Certain verbs are followed by gerunds: enjoy, avoid, consider, finish, mind, suggest, recommend. "I enjoy reading" uses the gerund form because enjoy is followed by gerunds. "She avoided answering the question" follows the same pattern. These verbs do not accept infinitive forms: "I enjoy to read" is incorrect.

Other verbs are followed by infinitives: want, need, decide, hope, expect, plan, promise. "I want to leave" uses the infinitive because want takes an infinitive complement. "She decided to study abroad" follows the same rule. Replacing the infinitive with a gerund produces ungrammatical sentences.

Some verbs can take both gerunds and infinitives, but with different meanings. "I stopped smoking" (I quit smoking) versus "I stopped to smoke" (I paused in order to smoke). The gerund means the action itself ended, while the infinitive indicates that one action ended in order to perform another.

Remember and forget present interesting contrasts. "I remember posting the letter" means I have the memory of posting it. "I remembered to post the letter" means I recalled the need to do so. The gerund refers to a memory of a past action, while the infinitive refers to remembering an obligation.

Begin, start, and continue can take either gerund or infinitive with little difference in meaning. "She began singing" and "She began to sing" are essentially interchangeable. However, some style guides recommend the infinitive after begin and start for formal writing, while the gerund is acceptable in casual speech.

The choice between gerund and infinitive affects sentence structure, meaning, and register. Mastering these patterns requires both memorizing common verb preferences and understanding the subtle meaning differences when both forms are possible. This knowledge enables more precise and natural English expression.`,
    examples: [
      { english: 'She enjoys reading novels in her free time.', chinese: '她喜欢在空闲时间读小说。' },
      { english: 'He wants to travel around the world someday.', chinese: '他希望有一天环游世界。' },
      { english: 'I stopped eating fast food last year.', chinese: '我去年停止吃快餐了。' },
      { english: 'I stopped to eat at a roadside restaurant.', chinese: '我停下来在一家路边餐厅吃饭。' },
      { english: 'Please remember to lock the door when you leave.', chinese: '离开时请记得锁门。' }
    ],
    exercises: [
      'Identify gerunds and infinitives in a paragraph and explain why each form is used.',
      'Create sentences using verbs that take only gerunds or only infinitives.',
      'Write pairs of sentences using verbs with different meanings after gerunds and infinitives.',
      'Transform sentences using remember, forget, and stop with both forms.',
      'Compose a paragraph using a variety of gerunds and infinitives correctly.'
    ],
    notes: `While many verb + gerund/infinitive combinations must be memorized, understanding the underlying patterns helps. Gerunds often refer to activities in general or completed actions, while infinitives often emphasize intention, purpose, or future orientation. The gerund and infinitive distinction is one of the most distinctive features of English compared to many other languages.`
  },
  {
    id: 'nom-v7-02',
    title: 'Compound Nouns: Building Noun Combinations',
    titleZh: '复合名词：构建名词组合',
    level: 'university',
    explanation: `Compound nouns are nouns made up of two or more words that function as a single noun. They are extremely common in English and allow speakers and writers to create precise, efficient expressions for complex concepts. Understanding compound noun patterns helps in both producing and understanding English vocabulary.

Compound nouns can be formed in three ways: open (space-separated), hyphenated, or closed (written as one word). Open compounds like post office and swimming pool are written as separate words. Hyphenated compounds like mother-in-law and well-being include hyphens. Closed compounds like bedroom and toothbrush are written as one word. There is no single rule determining which form a compound takes, so many compounds must be memorized.

The relationship between the parts of a compound noun varies. In noun + noun compounds, the second noun typically receives emphasis. A coffee table is a table for coffee, not a table that is coffee. A swimming pool is a pool for swimming. The first noun typically modifies or describes the second.

Adjective + noun compounds are straightforward: blackbird is a black bird. Noun + adjective compounds reverse the pattern: a court martial is a martial court, not a court that is martial. Verb + noun compounds like washing machine describe what the noun does or what is done to it.

Particle compounds combine verbs with prepositions or adverbs: looker-on, passer-by, go-between. These are less common but follow patterns that can be learned. The stress pattern in English often shifts to the first element in compound nouns.

Compound nouns are productive in English, meaning new compounds can be created as needed. "Email overload" or "Zoom fatigue" are recent additions that demonstrate the continuing creativity of compound noun formation. This productivity is a feature of English vocabulary expansion.

When forming compounds, writers must consider whether the meaning is clear. A light housekeeper is a housekeeper who is light, but a lighthouse keeper is someone who keeps a lighthouse. The hyphen or closed form prevents ambiguity. Mastering compound nouns requires attention to written conventions and practice with common patterns.`,
    examples: [
      { english: 'The bus driver was very experienced.', chinese: '那位公共汽车司机非常有经验。' },
      { english: 'We have a mother-of-pearl necklace.', chinese: '我们有一条珍珠母项链。' },
      { english: 'The football player scored a goal.', chinese: '那位足球运动员进了一个球。' },
      { english: 'She has a part-time job at a bookstore.', chinese: '她在一家书店做兼职工作。' },
      { english: 'The decision-making process was lengthy.', chinese: '决策过程很漫长。' }
    ],
    exercises: [
      'Identify ten compound nouns in a text and classify them by type.',
      'Create five new compound nouns following established patterns.',
      'Practice using hyphenated, closed, and open compounds in sentences.',
      'Write a paragraph using at least ten different compound nouns.',
      'Explain how the meaning of compounds differs from their individual parts.'
    ],
    notes: `Compound nouns are among the most productive word-formation processes in English. While many are established and can be found in dictionaries, new compounds are constantly being created. Paying attention to compound noun patterns in reading helps develop intuition for creating new compounds when needed.`
  },
  {
    id: 'nom-v7-03',
    title: 'Noun Phrases with Modifiers: Expanding the Noun',
    titleZh: '带修饰语的名词短语：扩展名词',
    level: 'university',
    explanation: `Noun phrases consist of a noun and its modifiers, including determiners, adjectives, prepositional phrases, and relative clauses. Complex noun phrases allow speakers and writers to pack substantial information into single noun units, creating dense, efficient expressions. Mastery of noun phrase structure is essential for academic and professional writing.

The basic noun phrase structure includes a determiner (the, a, this, my), optional adjectives (large, red, interesting), and the head noun. "The red car" contains determiner + adjective + noun. Additional modifiers can be added before or after the head noun. Adverbs can also modify the adjectives: "the very red car."

Prepositional phrases as post-modifiers follow the head noun. "The car in the garage" uses a prepositional phrase to specify which car. "The man with the red hat" identifies a specific man through a post-modifying phrase. These post-modifiers are particularly common in formal and academic writing.

Relative clauses provide complex post-modification. "The car that I bought yesterday" contains a relative clause modifying car. "The man who lives next door" uses a relative clause to identify the man. These clauses can be defining (no comma) or non-defining (with comma), with different meanings.

Participles can also post-modify nouns. "The car parked outside" uses a past participle to modify the noun. "The man standing by the door" uses a present participle. These participle phrases are more concise than relative clauses and add variety to writing.

Noun phrases can stack multiple modifiers. "The old red car parked outside the house" contains multiple modifiers. While such phrases can become unwieldy, they allow for very precise descriptions. Breaking complex noun phrases into separate sentences or using commas can improve readability.

The position of modifiers in noun phrases follows English rules. Adjectives typically come before the noun, while prepositional phrases and relative clauses come after. Some adjectives have fixed positions: opinion adjectives generally come before factual adjectives. Mastery of these patterns enables complex, precise noun phrases.`,
    examples: [
      { english: 'The red car parked outside the house belongs to my neighbor.', chinese: '停在外面的红色汽车是我邻居的。' },
      { english: 'The man who lives next door is a doctor.', chinese: '住在隔壁的那位男士是医生。' },
      { english: 'I bought a book with beautiful illustrations.', chinese: '我买了一本有精美插图的书。' },
      { english: 'The report that was published last week caused controversy.', chinese: '上周发布的那份报告引起了争议。' },
      { english: 'She wore a dress made of silk.', chinese: '她穿了一件丝绸做的连衣裙。' }
    ],
    exercises: [
      'Expand simple nouns into complex noun phrases with multiple modifiers.',
      'Transform relative clauses into participle phrases and vice versa.',
      'Write sentences with noun phrases containing three or more modifiers.',
      'Practice positioning modifiers correctly in noun phrases.',
      'Compose a paragraph using various noun phrase structures.'
    ],
    notes: `Complex noun phrases are characteristic of formal and academic writing. They allow writers to convey precise information efficiently. However, excessive complexity can impair readability. Skilled writers balance complexity with clarity, using various noun phrase structures to suit the purpose and audience of the text.`
  },
  {
    id: 'nom-v7-04',
    title: 'Abstract Nouns from Verbs: Creating Conceptual Terms',
    titleZh: '由动词派生的抽象名词：创造概念术语',
    level: 'university',
    explanation: `Abstract nouns derived from verbs allow speakers and writers to transform actions and processes into conceptual entities that can be discussed as subjects or objects. This nominalization is a powerful feature of English that contributes to the language's capacity for abstract thought and academic discourse.

Various suffixes create abstract nouns from verbs. The suffix -tion creates nouns like examination, education, and exploration. The suffix -ment creates nouns like development, achievement, and movement. The suffix -ance creates nouns like performance, appearance, and acceptance. The suffix -ence creates nouns like existence, persistence, and emergence.

The suffix -al creates nouns from verbs: refusal, approval, arrival. The suffix -ure creates nouns from verbs: failure, pleasure, exposure. The suffix -ing creates gerunds that function as nouns: swimming, reading, learning. Each suffix has subtle connotations and usage patterns.

Nominalization allows actions to become topics of discussion. "We must examine the data" uses the verb examine. "The examination of the data is necessary" nominalizes the action, making it the topic of discussion. This shift from action to topic is fundamental to academic writing.

The choice between verb form and nominalized form affects sentence style. "The teacher explained the concept clearly" uses the verb. "The explanation of the concept was clear" uses the nominalization. The verb form emphasizes the action and the agent; the nominalized form emphasizes the concept itself.

Nominalization contributes to academic formality. Sentences with nominalized forms tend to be longer and more abstract. "The implementation of the policy requires the cooperation of all stakeholders" sounds more formal than "We must implement the policy and all stakeholders must cooperate."

When using nominalization, writers must be aware of potential ambiguities. "The discussion of the problem" could mean discussing the problem or discussing something else that is the discussion of the problem. Prepositional placement and context usually clarify meaning. Understanding nominalization is essential for both writing academic prose and reading it.`,
    examples: [
      { english: 'The discovery of penicillin changed medicine forever.', chinese: '青霉素的发现永远改变了医学。' },
      { english: 'Her achievement in science is remarkable.', chinese: '她在科学上的成就非凡。' },
      { english: 'The growth of the company has been impressive.', chinese: '公司的增长令人印象深刻。' },
      { english: 'His refusal to cooperate surprised everyone.', chinese: '他拒绝合作让所有人感到惊讶。' },
      { english: 'The arrival of spring brings new energy.', chinese: '春天的到来带来新的活力。' }
    ],
    exercises: [
      'Transform ten verbs into abstract nouns using various suffixes.',
      'Convert sentences with verbs into nominalized versions.',
      'Write academic paragraphs using nominalized forms.',
      'Identify nominalizations in academic writing.',
      'Compare the effects of verb forms and nominalized forms in sentences.'
    ],
    notes: `Nominalization is a key feature of academic and professional writing, allowing for more abstract and formal expression. While powerful, overuse can make writing dense and difficult to read. The key is to balance nominalization with verb forms for clarity and variety.`
  },
  {
    id: 'nom-v7-05',
    title: 'Noun Clauses: Embedding Clauses as Nouns',
    titleZh: '名词性从句：将从句作为名词嵌入',
    level: 'university',
    explanation: `Noun clauses are subordinate clauses that function as nouns within sentences. They can serve as subjects, objects, complements, or appositives, allowing complex ideas to be embedded as single grammatical units. Mastering noun clauses is essential for sophisticated expression in academic and professional contexts.

That-clauses are the most common type of noun clause. "That he was right became clear later." The that-clause serves as the subject of the sentence. "I believe that he is honest" uses a that-clause as the object of believe. The that can sometimes be omitted in casual speech: "I believe he is honest."

Whether-clauses introduce elements of uncertainty or alternatives. "Whether we succeed depends on our effort." The whether-clause serves as the subject. "She asked whether we were coming" uses whether in reported questions.

Wh-clauses use interrogative words to introduce noun clauses. "What she said surprised everyone" uses what to introduce the noun clause. "Where he went is unknown." The wh-word links the noun clause to its function within the sentence.

If-clauses can also function as noun clauses. "Whether we go depends on the weather" uses whether; "If we go depends on the weather" uses if with similar meaning. If-clauses as noun clauses are less common than as conditional clauses, but they do occur.

Noun clauses can serve various functions. As subject: "What she said surprised me." As object: "I know what she said." As complement: "The question is what she said." As appositive: "The fact that she said it concerns me." Each function affects how the noun clause relates to the rest of the sentence.

Punctuation of noun clauses depends on their role. As subject, the noun clause often requires comma separation from the main clause. As object, it generally does not require commas unless non-essential. Understanding these patterns helps produce correctly punctuated complex sentences.`,
    examples: [
      { english: 'That she succeeded surprised everyone.', chinese: '她的成功让所有人惊讶。' },
      { english: 'I believe that hard work leads to success.', chinese: '我相信努力工作会带来成功。' },
      { english: 'Whether he will come is uncertain.', chinese: '他是否会来还不确定。' },
      { english: 'What she said was very inspiring.', chinese: '她说的话非常鼓舞人心。' },
      { english: 'The fact that she completed the project on time impressed her boss.', chinese: '她按时完成了项目，这让她的老板印象深刻。' }
    ],
    exercises: [
      'Create sentences using noun clauses as subjects, objects, and complements.',
      'Transform declarative sentences into that-clause noun clauses.',
      'Practice using whether and if clauses as noun phrases.',
      'Write complex sentences using wh-clauses in various positions.',
      'Compose a paragraph using a variety of noun clause structures.'
    ],
    notes: `Noun clauses allow speakers to pack complex propositions into single grammatical units. This compactness is valuable in academic writing, where complex ideas must be expressed precisely. The key to using noun clauses effectively is matching the introductory word to the intended meaning and ensuring the noun clause fits grammatically into the larger sentence.`
  },
  {
    id: 'nom-v7-06',
    title: 'Participles as Nouns: Using -ing and -ed Forms',
    titleZh: '分词作名词：使用-ing和-ed形式',
    level: 'university',
    explanation: `Present participles (-ing forms) and past participles (-ed forms) can function as nouns, either as gerunds, verbal nouns, or in participle phrases modifying nouns. The grammatical status of -ing forms varies between gerunds (with verbal properties) and verbal nouns (with purely nominal properties), and this distinction affects both meaning and grammatical behavior.

The gerund retains verbal properties. "Swimming is good exercise" treats swimming as an activity that can take objects and modifiers: "Swimming laps is good exercise" versus "Rapid swimming is impressive." The rapid test for gerund status is whether the -ing form can take a direct object.

The verbal noun, sometimes called the gerund in some grammar traditions but distinguished by linguists, has purely nominal properties. "The swimming of the channel was difficult" treats swimming as a noun that can be modified by adjectives rather than adverbs: "the difficult swimming" not "the difficultly swimming."

Past participles as adjectives modify nouns. "The broken window" uses a past participle as an adjective. "The written report" similarly uses a participle to modify the noun. These past participles can sometimes be reinterpreted as nouns when context permits, but they primarily function as adjectival modifiers.

The distinction between gerund and participle can be subtle but important. In "I saw him swimming," swimming is a present participle modifying him. In "I enjoy swimming," swimming is a gerund serving as the object of enjoy. The grammatical tests for distinguishing them involve substitution and modification.

Participles in participle phrases can post-modify nouns. "The man wearing a hat" uses a participle phrase. "The book written by the author" uses a past participle phrase. These constructions are more concise than relative clauses and add variety to writing.

Mastery of participle use requires understanding their grammatical properties and being able to choose the appropriate form for each context. This includes using participles to post-modify nouns, as gerunds in various functions, and recognizing when ambiguity might arise from multiple possible interpretations.`,
    examples: [
      { english: 'Reading is my favorite hobby.', chinese: '阅读是我最喜欢的爱好。' },
      { english: 'The building of the bridge took three years.', chinese: '这座桥的建设花了三年时间。' },
      { english: 'The broken vase was carefully glued back together.', chinese: '破碎的花瓶被仔细地粘合在一起。' },
      { english: 'The man sitting in the corner is my uncle.', chinese: '坐在角落里的那个人是我的叔叔。' },
      { english: 'I enjoy reading novels before bed.', chinese: '我喜欢睡前读小说。' }
    ],
    exercises: [
      'Identify gerunds and verbal nouns in a paragraph.',
      'Transform sentences to use participle phrases for post-modification.',
      'Practice using past participles as adjectives modifying nouns.',
      'Write sentences distinguishing between gerunds and present participles.',
      'Compose a paragraph using a variety of participle constructions.'
    ],
    notes: `The gerund-participle distinction is complex even for advanced learners. However, the practical distinction between verbal and nominal properties can be tested using simple substitutions and modifications. Mastery of participles adds considerable expressive power to English writing.`
  },
  {
    id: 'nom-v7-07',
    title: 'Nominal Clauses with That and Wh: Question Forms as Nouns',
    titleZh: 'That和Wh引导的名词性从句：疑问形式作为名词',
    level: 'university',
    explanation: `Nominal clauses introduced by that or wh- words transform statements and questions into nouns that can serve various grammatical functions. These structures enable the embedding of complex ideas as single grammatical units, which is essential for sophisticated written and spoken English.

The conjunction that introduces declarative content clauses that function as nouns. "That he won surprised everyone" makes a statement the subject. "I believe that she will come" uses that as object. The that is often omitted in casual speech but is generally retained in formal writing for clarity.

Wh- words introduce content clauses based on question forms. "What he said was surprising" uses what, which would begin a question. "I wonder where he went" uses where, another question word. These wh- words retain their interrogative sense within the noun clause while functioning grammatically as nouns.

Whether and if introduce noun clauses expressing alternatives or uncertainty. "Whether he will agree is uncertain" uses whether. "I wonder if he will come" uses if. While both can serve similar functions, whether is preferred in formal writing and when alternatives are being expressed.

The position of the nominal clause affects sentence structure. Subject clauses typically come at the beginning of the sentence, requiring inversion or the dummy subject it. "That he won was surprising" is grammatical. "It was surprising that he won" uses it as a placeholder for the delayed subject clause.

Wh- clauses can be difficult to distinguish from wh- relative clauses. "I know who he is" has who introducing a noun clause meaning whom he is. "I know the man who is here" uses who as a relative pronoun. The distinction depends on whether the wh- word is part of a question or a relative construction.

When using nominal clauses, writers should consider clarity, formality, and emphasis. Subject clauses can make sentences hard to parse, so using it as a placeholder is often clearer. Object clauses flow more naturally. The choice between that and wh- words depends on the meaning being expressed and the formality of the context.`,
    examples: [
      { english: 'That she completed the marathon impressed everyone.', chinese: '她完成了马拉松，让所有人印象深刻。' },
      { english: 'It is unclear whether he will participate.', chinese: '他是否会参加还不清楚。' },
      { english: 'I wonder what time the meeting starts.', chinese: '我想知道会议什么时候开始。' },
      { english: 'Where he went remains a mystery.', chinese: '他去了哪里仍然是个谜。' },
      { english: 'She asked if I could help her with the project.', chinese: '她问我能否帮助她完成这个项目。' }
    ],
    exercises: [
      'Create sentences using that-clauses in subject and object positions.',
      'Transform direct questions into indirect questions using wh- words.',
      'Write sentences using whether and if in noun clauses.',
      'Practice using it as a placeholder for delayed subject clauses.',
      'Compose a paragraph using various nominal clause structures.'
    ],
    notes: `Nominal clauses are fundamental to academic writing, where complex ideas must be expressed with precision. The various introductory words allow for subtle distinctions in meaning. Mastering their use enables sophisticated expression and accurate interpretation of complex texts.`
  },
  {
    id: 'nom-v7-08',
    title: 'Appositive Nouns: Renaming and Clarifying',
    titleZh: '同位语名词：重新命名和澄清',
    level: 'university',
    explanation: `Appositive nouns are nouns or noun phrases that rename, clarify, or provide additional information about another noun. They typically follow the noun they modify and are set off by commas. Appositives add precision and variety to writing by allowing information to be presented in compact noun forms.

The most common appositive construction uses a noun phrase to rename another noun. "My brother, a doctor, lives in Boston." The phrase a doctor is in apposition to my brother, providing additional information about him. The appositive can be removed without making the sentence grammatically incorrect, but its removal would lose the additional information.

Appositives can include various noun types. Proper nouns can rename: "My teacher, Mr. Smith, is retiring." Descriptive phrases can rename: "The proposal, a comprehensive plan for reform, was approved." Even complete noun phrases with modifiers can serve as appositives: "His hobby, collecting vintage stamps, takes up much of his time."

Appositives differ from restrictive modifiers. "My brother who is a doctor" restricts the brother to those who are doctors. "My brother, who is a doctor" provides non-restrictive information. The non-restrictive form is equivalent to the appositive construction. Punctuation signals the difference.

Appositives can also use gerunds and infinitives. "His favorite activity, reading mystery novels, occupies his evenings." The gerund phrase reading mystery novels is in apposition to his favorite activity. These gerund appositives can sometimes be ambiguous and require clear context.

Appositive clauses are noun clauses that serve as appositives. "The fact that he lied disturbed everyone." The that-clause is in apposition to the fact. These appositive clauses are particularly common in formal writing and often express important content.

When using appositives, writers should consider whether the information is essential or additional. Essential information should not be in apposition, while additional information works well in this construction. Comma usage is important: non-essential appositives require commas, while essential appositives do not.`,
    examples: [
      { english: 'My sister, an engineer, designed the bridge.', chinese: '我的姐姐，一位工程师，设计了这座桥。' },
      { english: 'The Eiffel Tower, a famous landmark, attracts millions of visitors.', chinese: '埃菲尔铁塔，一个著名的地标，吸引着数百万游客。' },
      { english: 'His favorite hobby, photography, requires expensive equipment.', chinese: '他最喜欢的爱好，摄影，需要昂贵的设备。' },
      { english: 'The fact that he resigned surprised everyone.', chinese: '他辞职的事实让所有人惊讶。' },
      { english: 'Dr. Johnson, the lead researcher, presented the findings.', chinese: '约翰逊博士，主要研究人员，展示了发现。' }
    ],
    exercises: [
      'Write five sentences using appositive nouns to provide additional information.',
      'Transform sentences with relative clauses into appositive constructions.',
      'Practice using gerund appositives and noun clause appositives.',
      'Identify essential and non-essential appositives in a text.',
      'Compose a paragraph using a variety of appositive structures.'
    ],
    notes: `Appositives are powerful tools for adding information efficiently. They allow writers to provide details without creating separate sentences, making prose denser and more elegant. However, overuse can make writing feel cluttered. Skillful use of appositives contributes to sophisticated writing style.`
  },
  {
    id: 'nom-v7-09',
    title: 'Noun Compounds: Productive Word Formation',
    titleZh: '名词复合：能产性的构词法',
    level: 'university',
    explanation: `Noun compounds, formed by joining two or more words to create a single noun, are a highly productive feature of English. While some compounds are established and can be found in dictionaries, many are created on the spot to express new concepts. This productivity makes noun compounds essential for precise expression.

The structure of noun compounds varies. The most common type is noun + noun: coffee table, swimming pool, family room. The first noun typically describes or modifies the second. Adjective + noun compounds are also productive: blackbird, software, database. Verb + noun compounds describe what the noun does: dishwasher, washing machine.

The meaning of a compound is often not predictable from its parts. "Pineapple" is neither a pine nor an apple. "Butterfly" does not produce butter. These compounds have meanings that must be learned as wholes. Other compounds are more transparent: "toothbrush" clearly means a brush for teeth. The spectrum of predictability affects how compounds are learned.

Stress patterns distinguish compound nouns from noun phrases. In "a black bird" (a bird that is black), the stress is on bird. In "a blackbird" (a type of bird), the stress is on the first word. This stress shift is a phonetic marker of compound noun status.

Hyphenation and spacing of compounds vary. Some are closed (bedroom), some hyphenated (mother-in-law), and some open (post office). Conventions are inconsistent, but established compounds generally follow dictionary forms. New compounds may be hyphenated initially to indicate their compound status before being accepted in closed form.

The productivity of noun compounds allows English to coin new terms as needed. "Coffee shop," "software engineer," and "climate scientist" are all noun compounds that describe professions or places. This productivity enables precise expression for new concepts but requires speakers to create compounds that others will understand.

When using noun compounds, writers should consider clarity. A compound is appropriate when the meaning is clear and the concept is a single unit. When meaning is unclear or the concept is more naturally expressed as a phrase, alternatives like prepositional phrases or relative clauses may be clearer.`,
    examples: [
      { english: 'She works as a software engineer.', chinese: '她是一名软件工程师。' },
      { english: 'The coffee shop is around the corner.', chinese: '咖啡店就在拐角处。' },
      { english: 'We need a climate scientist for this project.', chinese: '我们需要一位气候科学家来负责这个项目。' },
      { english: 'The highway system is extensive.', chinese: '公路系统很广泛。' },
      { english: 'I need a new toothbrush.', chinese: '我需要一支新牙刷。' }
    ],
    exercises: [
      'Create five noun compounds following different patterns.',
      'Identify noun compounds in a technical text and explain their meanings.',
      'Practice stress patterns for compound nouns versus noun phrases.',
      'Write sentences using newly created noun compounds.',
      'Transform noun phrases into noun compounds and vice versa.'
    ],
    notes: `Noun compounds are one of the most productive word-formation processes in English. While established compounds should be used in their standard forms, the ability to create new compounds is a valuable skill for expressing new concepts. The key to using compounds effectively is balancing precision with clarity.`
  },
  {
    id: 'nom-v7-10',
    title: 'Gerund vs Verbal Noun: The Distinction',
    titleZh: '动名词与动词性名词：区别',
    level: 'university',
    explanation: `The distinction between gerunds and verbal nouns is subtle but important for understanding English grammar. While both are -ing forms that function as nouns, they differ in their grammatical properties. Gerunds retain verbal characteristics and take verbal complements, while verbal nouns behave like pure nouns and take adjectival modifiers.

The gerund retains verbal properties. "I enjoy swimming quickly" treats swimming as an activity that can take the adverb quickly. "Reading books is enjoyable" treats reading as an activity that takes the direct object books. The gerund functions as a verb within a noun phrase, allowing verbal complements.

The verbal noun loses verbal properties. "The swimming of the channel" treats swimming as a noun that can be modified by determiners (the) and adjectives (the difficult swimming). The verbal noun cannot take a direct object: "The swimming the channel" is ungrammatical. Instead, prepositional phrases are used: "The swimming of the channel."

The distinction has practical consequences for sentence construction. With gerunds, the writer can use adverbial modifiers and direct objects: "She enjoys reading mystery novels quickly." With verbal nouns, only adjectival modification and prepositional phrases are possible: "The quick reading of the mystery novel pleased her."

Common verbs that take gerunds include enjoy, avoid, consider, finish, suggest, recommend. These verbs treat the -ing form as an activity. Common verbal nouns often appear with the article the and refer to specific activities or events. The article indicates nominal status.

The same -ing form can function differently depending on context. "Swimming is fun" treats swimming as a general activity (gerund). "The swimming at the Olympics was exciting" treats swimming as a specific event (verbal noun). The presence of articles and adjectives often signals the verbal noun function.

Understanding the gerund-verbal noun distinction helps with both comprehension and production. In reading, it clarifies what modifications are possible. In writing, it guides the choice of appropriate modifiers. Advanced English proficiency requires this distinction, even if it is not always consciously recognized.`,
    examples: [
      { english: 'I enjoy reading mystery novels quickly.', chinese: '我喜欢快速阅读神秘小说。' },
      { english: 'The reading of the report took several hours.', chinese: '阅读这份报告花了好几个小时。' },
      { english: 'She practices playing the piano every day.', chinese: '她每天练习弹钢琴。' },
      { english: 'The playing of the national anthem preceded the game.', chinese: '赛前奏国歌。' },
      { english: 'He suggested visiting the museum.', chinese: '他建议参观博物馆。' }
    ],
    exercises: [
      'Identify gerunds and verbal nouns in a text and explain the distinction.',
      'Transform gerund constructions into verbal noun constructions.',
      'Practice using appropriate modifiers with both forms.',
      'Write sentences using -ing forms in both functions.',
      'Compose a paragraph demonstrating mastery of the distinction.'
    ],
    notes: `The gerund-verbal noun distinction is a sophisticated aspect of English grammar that even native speakers may not consciously recognize. However, it underlies many grammatical decisions about modification and complements. Understanding this distinction contributes to greater precision in English usage.`
  }
];