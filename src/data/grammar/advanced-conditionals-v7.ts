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

export const advancedConditionalsV7: GrammarLessonV7[] = [
  {
    id: 'cond-v7-01',
    title: 'Mixed Conditionals: Past-Present Combinations',
    titleZh: '混合条件句：过去-现在组合',
    level: 'university',
    explanation: `Mixed conditionals combine elements from different conditional types, creating sentences where the time reference of the condition clause differs from that of the result clause. The most common mixed conditional combines a past condition with a present result, or a present condition with a past result.

The past-to-present mixed conditional follows the pattern: If + past perfect, would + base verb. This structure expresses how a past action or situation has continuing effects in the present. The condition is something that happened in the past, but the consequence continues to be felt now. For example, "If I had studied medicine, I would be a doctor now" combines the past perfect in the if-clause (had studied) with would + base verb in the main clause (would be), linking a past opportunity missed to a present reality.

The present-to-past mixed conditional follows the pattern: If + simple past, would have + past participle. It expresses how a present situation would have led to a different past outcome. For example, "If I were braver, I would have spoken up" combines the simple past in the if-clause (were) with would have + past participle in the main clause (would have spoken), suggesting that the speaker's current character prevented a past action.

These mixed structures allow for nuanced expressions of causality across time. They are particularly useful for discussing regrets about past decisions whose consequences continue into the present, or for imagining how present characteristics might have altered past events. Mastery of mixed conditionals enables speakers to express complex relationships between past circumstances and present or past outcomes.

The key to using mixed conditionals correctly is identifying whether the hypothetical condition refers to past time while the result is present, or vice versa. The verb forms must align with the time reference of each clause. With practice, mixed conditionals become a powerful tool for sophisticated expression.`,
    examples: [
      { english: 'If I had learned to play the piano as a child, I would be able to play beautifully now.', chinese: '如果我小时候学过钢琴，我现在就能弹得很好了。' },
      { english: 'If she had taken the job offer, she would be living in Tokyo right now.', chinese: '如果她当时接受了那份工作邀请，她现在就在东京生活了。' },
      { english: 'If I were more outgoing, I would have made more friends at the conference.', chinese: '如果我更外向，我在会议上就会交到更多朋友了。' },
      { english: 'If he were not afraid of flying, he would have traveled to more countries.', chinese: '如果他不害怕飞行，他就会去更多国家旅行了。' },
      { english: 'If they had invested in technology stocks, they would be wealthy today.', chinese: '如果他们当时投资了科技股，他们今天就会很富有了。' }
    ],
    exercises: [
      'Create a mixed conditional sentence expressing how a past choice affects your present situation.',
      'Use a present-to-past mixed conditional to express a regret about not acting differently.',
      'Combine two mixed conditional sentences about hypothetical career paths.',
      'Write a paragraph using three different mixed conditional structures.',
      'Explain when you would use a mixed conditional versus a third or second conditional.'
    ],
    notes: `Mixed conditionals are sometimes called "impossible conditionals" because they refer to situations that did not occur. While some textbooks treat these as simple combinations of second and third conditionals, they create distinct meanings that pure second or third conditionals cannot express. The past-to-present form is particularly common for expressing regrets that continue to affect the present.`
  },
  {
    id: 'cond-v7-02',
    title: 'Inverted Conditionals: Formal Conditional Structures',
    titleZh: '倒装条件句：正式条件结构',
    level: 'university',
    explanation: `Inverted conditionals are formal alternatives to standard if-clauses, where the if is omitted and the auxiliary verb is placed before the subject. This inversion creates a more emphatic, literary, or formal tone than the standard conditional structure. Inversion is particularly common in academic writing, literature, and formal speeches.

The basic pattern involves moving the auxiliary verb (had, were, should) to the position before the subject. For past unreal conditions, "If I had known" becomes "Had I known." For present unreal conditions, "If I were rich" becomes "Were I rich." For future less probable conditions, "If I should fail" becomes "Should I fail."

The most commonly inverted form is the third conditional, where had is moved before the subject. "If you had told me earlier, I could have helped" becomes "Had you told me earlier, I could have helped." This inversion emphasizes the conditional nature of the statement while creating a more dramatic or formal effect.

The second conditional inversion uses were before the subject for all persons. "If he were here, he would know what to do" becomes "Were he here, he would know what to do." This formal subjunctive form is particularly elegant in written English and often appears in literature and academic prose.

Should-inversion is used for less probable future conditions or to add emphasis. "If you should need any assistance, please call" becomes "Should you need any assistance, please call." This form appears frequently in formal instructions, legal documents, and polite offers.

Inverted conditionals are not used in casual conversation but are powerful tools in formal writing and speech. They add variety to conditional expressions and create emphatic effects. Understanding when and how to use them appropriately is a mark of advanced English proficiency.`,
    examples: [
      { english: 'Had I known about the meeting, I would have attended.', chinese: '如果我早知道有这个会议，我就会参加了。' },
      { english: 'Were she to ask, I would certainly help her.', chinese: '如果她开口请求，我一定会帮助她。' },
      { english: 'Should you change your mind, please inform us immediately.', chinese: '如果你改变主意，请立即通知我们。' },
      { english: 'Had they arrived earlier, they could have caught the train.', chinese: '如果他们早一点到，他们就能赶上火车了。' },
      { english: 'Were I in your position, I would accept the offer.', chinese: '如果我处于你的位置，我会接受这个提议。' }
    ],
    exercises: [
      'Rewrite five standard if-conditional sentences as inverted conditionals.',
      'Create three inverted conditional sentences suitable for a formal letter.',
      'Identify inverted conditionals in a passage of academic writing.',
      'Transform a short paragraph using various conditional forms into inverted versions.',
      'Explain the stylistic difference between standard and inverted conditionals.'
    ],
    notes: `Inverted conditionals can be confusing because they omit the if. To identify them, look for sentences that begin with auxiliary verbs (Had, Were, Should) followed by a subject and past participle or base verb. The meaning is the same as a regular conditional, but the form is more literary. In formal English, inverted conditionals are often preferred for their elegance and emphasis.`
  },
  {
    id: 'cond-v7-03',
    title: 'Subjunctive Mood in Conditional Clauses',
    titleZh: '条件从句中的虚拟语气',
    level: 'university',
    explanation: `The subjunctive mood in conditional clauses expresses hypothetical, desired, or contrary-to-fact situations. While modern English uses the subjunctive less than in the past, it remains important in formal conditionals and certain fixed expressions. The present subjunctive uses the base form of the verb regardless of subject.

The most visible remnant of the subjunctive in conditional clauses is the use of were instead of was for all persons in hypothetical conditions. "If I were you" is more grammatically traditional than "If I was you," though both are heard in modern speech. In formal writing, "If he were here" remains standard rather than "If he was here."

The past subjunctive appears in conditional clauses expressing wishes or hypothetical situations contrary to present fact. "If only the rain would stop" uses the subjunctive to express a strong wish. "If need be" is a fixed expression using the subjunctive meaning "if it is necessary."

Conditional clauses with that often use the subjunctive for recommendations, demands, or suggestions. "If the committee recommend that he resign" uses the subjunctive recommend (not recommends) because the clause expresses a hypothetical recommendation. This pattern appears in legal and formal contexts.

The formula subjunctive, sometimes called the mandative subjunctive, uses the base form in that-clauses following expressions of suggestion, demand, or necessity. "We suggest that he reconsider" uses reconsider rather than reconsiders. This form is increasingly rare in American English but persists in legal writing and formal British English.

After certain conjunctions, the subjunctive appears in fixed expressions. "Be that as it may" uses the subjunctive to mean "regardless of how the situation is." "Far be it from me to criticize" expresses reluctance through the subjunctive form. These fixed expressions preserve older uses of the subjunctive in modern English.`,
    examples: [
      { english: 'If I were you, I would take the job offer.', chinese: '如果我是你，我会接受这份工作邀请。' },
      { english: 'If he were here, he would know what to do.', chinese: '如果他在这里，他就知道该怎么做。' },
      { english: 'If need be, I can work overtime.', chinese: '如果需要的话，我可以加班。' },
      { english: 'We demand that the report be submitted by Friday.', chinese: '我们要求报告在周五前提交。' },
      { english: 'Be that as it may, we must continue with the plan.', chinese: '尽管如此，我们必须继续执行计划。' }
    ],
    exercises: [
      'Identify the subjunctive mood in formal conditional sentences.',
      'Transform five indicative conditionals into subjunctive forms.',
      'Write sentences using fixed subjunctive expressions like "if need be" and "be that as it may."',
      'Create formal recommendations using the mandative subjunctive.',
      'Explain the difference between the indicative and subjunctive in conditionals.'
    ],
    notes: `The subjunctive mood is more common in American English than in British English, where it has largely been replaced by indicative forms. However, in formal writing, academic prose, and legal contexts, the subjunctive remains important. Recognizing subjunctive forms helps in understanding formal English and in producing writing that sounds appropriately elevated for academic or professional contexts.`
  },
  {
    id: 'cond-v7-04',
    title: 'Unreal Past: Hypothetical Past Situations',
    titleZh: '非真实过去：假设过去情境',
    level: 'university',
    explanation: `Unreal past conditionals express hypothetical situations in the past that did not actually occur, along with their hypothetical results. The most common form is the third conditional, which uses the past perfect in the if-clause and would have + past participle in the main clause.

The structure "If + past perfect, would have + past participle" allows speakers to discuss how past events might have unfolded differently. "If I had studied harder, I would have passed the exam" suggests that the speaker did not study harder and did not pass. The past perfect in the if-clause sets up an unreal past condition.

Beyond the basic third conditional, the unreal past can be combined with continuous forms. "If I had been studying, I would have heard the phone" uses the past perfect continuous to suggest an ongoing activity. The continuous form emphasizes the duration of the hypothetical past action.

Unreal past can also appear in wishes and regrets. "I wish I had taken that opportunity" expresses regret about a past choice. "If only I had listened to your advice" expresses a similar regret using if only for emphasis. These structures allow speakers to reflect on past decisions with the benefit of hindsight.

The unreal past extends beyond simple conditionals. "I would have helped if you had asked" reverses the typical conditional structure by putting the result clause first. This inversion is acceptable in English and creates variation in expression. "Had you asked, I would have helped" uses the inverted form for greater emphasis.

Modals other than would can express different attitudes toward unreal past situations. Could suggests ability, might suggests possibility, should suggests expectation. "If I had known, I could have helped" suggests ability. "If I had known, I might have helped" suggests possibility. These modal variations allow for more nuanced expressions of hypothetical past outcomes.`,
    examples: [
      { english: 'If I had left earlier, I would have caught the train.', chinese: '如果我早点出发，我就会赶上火车了。' },
      { english: 'Had we known about the storm, we would have postponed the trip.', chinese: '如果我们知道会有暴风雨，我们就会推迟旅行了。' },
      { english: 'I wish I had studied abroad during college.', chinese: '我希望我在大学期间出国留学过。' },
      { english: 'If only they had followed the instructions carefully.', chinese: '如果他们仔细按照说明操作就好了。' },
      { english: 'If you had told me, I could have helped you.', chinese: '如果你告诉了我，我就能帮助你了。' }
    ],
    exercises: [
      'Write five third conditional sentences about past regrets.',
      'Transform declarative sentences into unreal past wishes using I wish and If only.',
      'Create variations of third conditional sentences using different modals.',
      'Practice writing inverted third conditional sentences.',
      'Compose a paragraph reflecting on past decisions using unreal past structures.'
    ],
    notes: `Unreal past is one of the most versatile tools for discussing hypothetical past events. Native speakers use it frequently to reflect on past decisions, explain past outcomes, and express regrets. Mastering the various forms, including inverted and continuous versions, allows for sophisticated discussion of alternative past scenarios and contributes to nuanced expression in both speaking and writing.`
  },
  {
    id: 'cond-v7-05',
    title: 'Future in the Past: Past Perspectives on Future',
    titleZh: '过去中的未来：过去对未来的看法',
    level: 'university',
    explanation: `The future in the past refers to situations where, from a past perspective, the speaker talks about something that was then in the future. This grammatical structure allows us to narrate past events while maintaining the perspective of the time when events were anticipated but not yet realized.

The basic structure uses would + base verb to express future from a past viewpoint. "She said she would arrive at noon" reports future arrival from the perspective of when she spoke. The would indicates that the arrival was in the future relative to the past speech event.

Was/were going to expresses the past future for plans and intentions. "He was going to study medicine but changed his mind" describes a past plan that did not materialize. This structure is particularly useful for talking about plans that were abandoned or changed.

Was/were about to expresses the immediate past future. "They were about to leave when the phone rang" indicates that leaving was imminent in the past. This structure emphasizes the near-future quality of the action and is often used to set up dramatic or unexpected events.

Was/were to + base verb expresses scheduled or arranged future events from a past viewpoint. "The meeting was to take place the following day" reports that the meeting was scheduled in the past. This form appears frequently in narrative writing and journalism.

The past future interacts with conditional structures to express unrealized possibilities. "If I had known, I would have helped" combines the past perfect conditional with the past future. Understanding these interactions enables speakers to discuss complex past scenarios involving expected but unrealized future events.

Reporting verbs often trigger the past future. "She promised that she would come" uses would because the coming was in the future relative to the promise. "He suggested that we leave early" uses the base form following suggestion. These patterns are essential for in indirect speech and reported narration.`,
    examples: [
      { english: 'They announced that the conference would be held in March.', chinese: '他们宣布会议将于三月举行。' },
      { english: 'I was going to call you, but I forgot.', chinese: '我本来要给你打电话，但我忘了。' },
      { english: 'She was about to leave when the doorbell rang.', chinese: '她正要离开时门铃响了。' },
      { english: 'The train was to depart at 9 PM but was delayed.', chinese: '火车本应在晚上9点出发，但延误了。' },
      { english: 'He promised that he would help us with the project.', chinese: '他承诺会帮助我们完成这个项目。' }
    ],
    exercises: [
      'Convert five present-future sentences to past-future forms.',
      'Use was/were going to describe plans that changed.',
      'Practice using was/were about to in narrative contexts.',
      'Write reported speech using would, was going to, and was about to.',
      'Compose a short narrative using multiple past-future structures.'
    ],
    notes: `The past future is essential for historical narration, journalism, and storytelling. It allows writers to report what people said about the future while maintaining the temporal perspective of the past. Many languages have similar structures, but English speakers must consciously master the various forms and their specific uses.`
  },
  {
    id: 'cond-v7-06',
    title: 'Implied Conditionals: Condition Without If',
    titleZh: '隐含条件句：没有If的条件',
    level: 'university',
    explanation: `Implied conditionals express conditional relationships without using the word if. These structures rely on word order, context, or specific constructions to convey hypothetical meaning. They add variety to English expression and appear frequently in formal writing and literary texts.

The most common implied conditional uses should, were, or had followed by subject inversion, as in inverted conditionals. However, true implied conditionals omit not just if but also the inversion, relying on context alone. "Without your help, I would have failed" implies a condition without stating it explicitly. The phrase without your help functions as an implied if-clause.

But can introduce implied conditionals meaning if not. "But for the rain, we would have gone hiking" means "if it had not been for the rain." This expression is particularly useful in literary and formal contexts. It compactly expresses negative conditions.

Phrases like otherwise, or else, and in that case imply conditions. "Study hard, otherwise you will fail" implies "if you do not study hard." "We must hurry, or else we will miss the train" implies "if we do not hurry." These expressions connect sentences logically while omitting explicit conditional structures.

Prepositional phrases can express implied conditions. "In case of fire, use the stairs" functions as a conditional instruction. "Without water, plants would die" expresses an unreal condition. These prepositional conditionals are common in instructions, warnings, and general statements about cause and effect.

Past participles can imply conditions in reduced clauses. "Born into poverty, he would have struggled without education" implies "if he had been born into poverty." "Given more time, we could have finished" implies "if we had been given more time." These reduced clauses make conditional meaning more compact.`,
    examples: [
      { english: 'Without your support, the project would have failed.', chinese: '没有你的支持，这个项目就会失败。' },
      { english: 'But for his intervention, the situation would have escalated.', chinese: '要不是他的干预，局势就会升级。' },
      { english: 'You should study harder, otherwise you will not pass.', chinese: '你应该更努力学习，否则你不会及格。' },
      { english: 'In case of emergency, break the glass.', chinese: '紧急情况下，砸碎玻璃。' },
      { english: 'Given the chance, I would travel the world.', chinese: '如果有机会，我会环游世界。' }
    ],
    exercises: [
      'Transform explicit conditionals into implied ones using without and but for.',
      'Create conditional sentences using otherwise and or else.',
      'Write instructional sentences using implied conditions with in case of.',
      'Use past participles to create reduced conditional clauses.',
      'Compose a paragraph using various implied conditional structures.'
    ],
    notes: `Implied conditionals add sophistication to English expression and are particularly valued in formal writing. They allow speakers and writers to express conditional relationships concisely while maintaining nuance. Mastery of implied conditionals enables more elegant expression and demonstrates advanced control of English structure.`
  },
  {
    id: 'cond-v7-07',
    title: 'Unless vs If Not: Negative Conditions',
    titleZh: 'Unless与If Not：否定条件',
    level: 'university',
    explanation: `Unless and if not are both used to express negative conditions, but they have different emphases and uses. Understanding the distinction between them allows for more precise and varied expression in English.

Unless means except if or if not. It is more concise and is often preferred in spoken English and informal writing. "I will go unless it rains" means "I will go if it does not rain." The unless clause can be replaced with an if not clause without changing the meaning, but the emphasis differs slightly.

If not is more emphatic and direct than unless. "I will be angry if you do not apologize" makes the negative condition explicit and highlights it. In formal writing and when emphasis is important, if not may be preferred over unless. "Passengers if you if not properly seated" is more emphatic than the unless version.

The position of unless in a sentence can affect emphasis. "Unless you apologize, I will leave" places emphasis on the condition. "I will leave unless you apologize" places emphasis on the result. The position of if not can be varied similarly, with comparable effects.

Unless cannot be used in unreal conditional clauses with were, had, or should, where if not is required. "If I were not busy, I would help" cannot be rephrased as "Unless I were busy, I would help." This restriction is important for advanced conditional usage.

Both unless and if not can introduce conditions with different time references. "Unless he calls, I will not wait" uses simple present for future condition. "If he had not called, I would not have waited" uses past perfect for unreal past. The same time reference rules that apply to standard if-clauses govern these negative conditions.`,
    examples: [
      { english: 'I will come unless you tell me not to.', chinese: '除非你叫我别来，否则我会来的。' },
      { english: 'If you do not submit the form by Friday, your application will be rejected.', chinese: '如果你在周五前不提交表格，你的申请将被拒绝。' },
      { english: 'Unless you study harder, you will not improve.', chinese: '除非你更努力学习，否则你不会进步。' },
      { english: 'I would have helped if I had not been so busy.', chinese: '如果我不是那么忙，我本会帮忙的。' },
      { english: 'We will succeed unless there are unforeseen problems.', chinese: '除非有不可预见的问题，否则我们会成功。' }
    ],
    exercises: [
      'Transform five unless sentences into if not sentences and note any changes in emphasis.',
      'Create unless sentences appropriate for formal and informal contexts.',
      'Practice using if not in unreal conditional clauses.',
      'Write a paragraph using both unless and if not appropriately.',
      'Explain when you would choose unless over if not in writing.'
    ],
    notes: `Many learners treat unless and if not as completely interchangeable. While they can often be swapped, the choice between them affects emphasis, formality, and grammatical possibilities. Using both structures accurately demonstrates a sophisticated understanding of English conditionals and adds variety to expression.`
  },
  {
    id: 'cond-v7-08',
    title: 'As Long As vs Provided: Conditional Conjunctions',
    titleZh: 'As Long As与Provided：条件连词',
    level: 'university',
    explanation: `As long as and provided (that) are conditional conjunctions used to express conditions under which something will happen. They convey a sense of acceptable conditions or prerequisites, but they have slightly different nuances and uses.

As long as expresses a condition with the implication of duration or continuity. "You can stay as long as you are quiet" suggests that the staying is conditional on continued quietness. As long as emphasizes that the condition must be maintained for the duration of the situation. It is more colloquial than provided and is common in everyday speech.

Provided (that) expresses a more formal, neutral condition. "Provided that you submit all required documents, your application will be processed" presents the condition as a prerequisite. The provided form is more formal and appears in legal, business, and official contexts. The that is often omitted in casual speech.

Both conjunctions can be used with various time references. "As long as you finish by Friday, you can take the weekend off" uses present tense for future condition. "Provided that you had finished the work, you could have left early" uses past forms for unreal past condition. The flexibility of these conjunctions makes them useful in many contexts.

The choice between as long as and provided often depends on formality and emphasis. Provided (that) sounds more official and is appropriate in writing and formal speech. As long as sounds more conversational but is acceptable in most contexts. Using both appropriately demonstrates sensitivity to register.

These conditional conjunctions can sometimes be replaced by if, but they offer distinct nuances. "If you submit all required documents, your application will be processed" is similar to the provided version but lacks the formal connotation. The as long as version implies ongoing maintenance of the condition, which if alone cannot express.`,
    examples: [
      { english: 'You may use my car as long as you return it by tomorrow.', chinese: '只要你在明天之前归还，你可以用我的车。' },
      { english: 'Provided that all conditions are met, the contract will be valid.', chinese: '如果所有条件都满足，合同将有效。' },
      { english: 'I will help you as long as you are willing to learn.', chinese: '只要你愿意学，我就会帮助你。' },
      { english: 'Provided the weather is good, we will have a picnic.', chinese: '如果天气好的话，我们将去野餐。' },
      { english: 'You can play outside as long as you finish your homework.', chinese: '只要你完成作业，你就可以在外面玩。' }
    ],
    exercises: [
      'Use as long as to express three conditions with ongoing maintenance.',
      'Use provided (that) in three formal conditional sentences.',
      'Rewrite a paragraph using both conjunctions appropriately.',
      'Choose between as long as and provided for different contexts and explain your choices.',
      'Create conditional sentences that include both conjunctions.'
    ],
    notes: `The conditional conjunctions as long as, provided, and provided that offer alternatives to bare if-clauses, each with slightly different connotations. Mastering their use allows speakers to choose the most appropriate form for any context, adding precision and variety to conditional expression in both written and spoken English.`
  },
  {
    id: 'cond-v7-09',
    title: 'Whether or Not: Neutral Conditional Structures',
    titleZh: 'Whether or Not：中立条件结构',
    level: 'university',
    explanation: `Whether or not expresses a condition that is true regardless of circumstances. The action or state described will occur whether the condition is met or not. This structure is useful for emphasizing the certainty or inevitability of an outcome regardless of specific circumstances.

Whether or not introduces a concessive conditional. "Whether or not you agree, I will proceed with my plan" indicates that the speaker will proceed regardless of agreement. The structure combines whether with or not to create a complete conditional clause that covers both possibilities.

The word order can be varied. "Whether you agree or not, I will proceed" places or not within the clause rather than at the end. "I will proceed, whether or not you agree" moves the whether or not clause to the end for emphasis on the main clause. These variations create different stylistic effects.

Whether or not is more emphatic than if or whether alone. "If you agree, I will proceed" suggests that agreement is a relevant factor. "Whether or not you agree, I will proceed" makes clear that the action will happen regardless. The structure emphasizes the speaker's determination or the inevitability of the outcome.

In reported speech, whether or not is essential for expressing that an action depends on either of two alternatives. "She asked whether or not I would attend" reports a question about attendance. The whether or not construction is more neutral than either whether or if in many contexts.

Whether or not can be used with various verb forms. "Whether or not they had agreed, the decision was final" uses past perfect. "Whether or not the weather improves, the event will continue" uses simple present for future. The flexibility of the structure allows it to express conditions across time references.`,
    examples: [
      { english: 'Whether or not you like it, you have to follow the rules.', chinese: '不管你喜不喜欢，你必须遵守规则。' },
      { english: 'I will support you, whether or not others do.', chinese: '不管别人是否支持你，我都会支持你。' },
      { english: 'Whether the economy improves or not, we must prepare.', chinese: '不管经济是否好转，我们必须做好准备。' },
      { english: 'She asked whether or not I would attend the meeting.', chinese: '她问我是否会出席会议。' },
      { english: 'Whether or not he apologizes, I have already decided.', chinese: '不管他是否道歉，我已经决定了。' }
    ],
    exercises: [
      'Create five sentences using whether or not to emphasize commitment regardless of circumstances.',
      'Rewrite sentences using different word orders with whether or not.',
      'Practice using whether or not in reported speech contexts.',
      'Write a paragraph using multiple whether or not structures.',
      'Explain the difference between whether or not and if in conditional contexts.'
    ],
    notes: `Whether or not is a powerful structure for expressing determination and certainty. It appears frequently in formal writing, speeches, and everyday conversation. The flexibility of word order and the emphasis it provides make it a valuable addition to the advanced English speaker's toolkit, particularly when expressing strong commitment or inevitable outcomes.`
  },
  {
    id: 'cond-v7-10',
    title: 'Wish vs If Only: Expressing Regret and Desire',
    titleZh: 'Wish与If Only：表达遗憾与愿望',
    level: 'university',
    explanation: `Wish and if only are used to express regrets about the present or past and desires for situations that do not currently exist or did not occur. While they have similar meanings, they differ in emphasis and formality, with if only being more emphatic.

Wish expresses regret or desire about a situation that is contrary to present fact. "I wish I were taller" expresses a desire for a different present situation. The verb after wish is in the past subjunctive form, using were for all persons in formal English and past tense for other verbs. "I wish I had more time" uses past tense for present wish.

If only is more emphatic than wish and is often used to express stronger regret or longing. "If only I had studied harder" expresses a stronger past regret than "I wish I had studied harder." The if only structure adds emotional weight to the expression.

For present wishes, wish and if only use past tense or past subjunctive. "I wish I were rich" and "If only I were rich" express desire for present change. For past regrets, they use past perfect. "I wish I had traveled more" and "If only I had traveled more" express regret about the past.

These structures can also express wishes for others. "I wish you success" expresses a hope for someone else. "If only she would listen" expresses a stronger desire for someone to change their behavior. These forms add emotional nuance when discussing others.

Beyond expressing regrets, wish and if only can be used for hypothetical situations. "I wish I could fly" imagines an impossible present. "If only I could have been there" expresses regret about missing a past event. These uses extend the structures beyond simple regret to broader hypothetical thinking.`,
    examples: [
      { english: 'I wish I had taken that opportunity when I had the chance.', chinese: '我希望我有机会时抓住了那个机会。' },
      { english: 'If only I had listened to your advice.', chinese: '要是我当时听了你的建议就好了。' },
      { english: 'She wishes she could speak French fluently.', chinese: '她希望自己能流利地说法语。' },
      { english: 'If only we had more time to finish the project.', chinese: '要是有更多时间完成这个项目就好了。' },
      { english: 'I wish you a safe journey.', chinese: '我祝您旅途平安。' }
    ],
    exercises: [
      'Create five sentences expressing present wishes using wish and if only.',
      'Write five sentences expressing past regrets using both structures.',
      'Practice using wish and if only to express hypothetical situations.',
      'Compose a paragraph using wish and if only to express multiple regrets.',
      'Compare the emphasis of wish and if only in different contexts.'
    ],
    notes: `Wish and if only are among the most emotionally expressive structures in English. They allow speakers to articulate regrets, desires, and hypothetical situations with varying degrees of intensity. Mastering these structures enables nuanced expression of personal feelings and counterfactual thinking, making them essential tools for advanced English communication.`
  }
];