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

export const discourseMarkersV7: GrammarLessonV7[] = [
  {
    id: 'dm-v7-01',
    title: 'Addition Markers: Furthermore, Moreover, Additionally',
    titleZh: '添加连接词：Furthermore、Moreover、Additionally',
    level: 'university',
    explanation: `Addition markers connect ideas by signaling that the new information adds to or reinforces what has been said. These markers are essential for creating coherent, well-structured arguments and explanations. They help readers and listeners follow the development of ideas by explicitly indicating when information is being added.

Furthermore introduces information that strengthens or expands the previous point. "The project was completed on time; furthermore, it came in under budget." The furthermore signals that additional, supportive information is coming. It is formal and is commonly used in academic writing, business reports, and professional presentations. It typically appears at the beginning of a sentence or clause.

Moreover is similar to furthermore but can appear in slightly different positions. "The proposal is cost-effective. Moreover, it addresses all our concerns." The moreover can begin a sentence or follow a semicolon. It is also formal and is particularly common in persuasive writing and argumentation.

Additionally introduces new information that supplements what has been said. "The new system is faster. Additionally, it is more user-friendly." Additionally is slightly less formal than furthermore or moreover but still appropriate for professional contexts. It can appear at the beginning of a sentence, after a comma, or following a semicolon.

Besides and also can serve similar functions in less formal contexts. "Besides being a talented musician, she is also an excellent athlete." Besides emphasizes an additional quality or fact, while also is a more general addition marker. These are appropriate in everyday conversation and informal writing.

The choice among addition markers depends on formality, position in the sentence, and the type of addition being made. Furthermore and moreover are best for strong additions that build on previous points. Additionally is suitable for supplementary information. Besides and also work for casual additions. Varying the addition markers improves writing style.`,
    examples: [
      { english: 'The company increased its profits this year. Furthermore, it expanded into new markets.', chinese: '公司今年利润增长。此外，它还扩展到了新市场。' },
      { english: 'The research is groundbreaking. Moreover, it has practical applications.', chinese: '这项研究是开创性的。此外，它还有实际应用。' },
      { english: 'The software is user-friendly. It is also very affordable.', chinese: '这个软件用户友好。它也非常实惠。' },
      { english: 'Besides working full-time, she is pursuing a graduate degree.', chinese: '除了全职工作之外，她还在攻读研究生学位。' },
      { english: 'The hotel is comfortable. Additionally, it offers excellent amenities.', chinese: '这家酒店很舒适。此外，它还提供出色的设施。' }
    ],
    exercises: [
      'Use three different addition markers to connect ideas in a paragraph.',
      'Rewrite sentences using formal addition markers for an academic context.',
      'Practice positioning addition markers at the beginning and middle of sentences.',
      'Write a persuasive paragraph using various addition markers.',
      'Identify the most appropriate addition marker for five different contexts.'
    ],
    notes: `Addition markers are among the most commonly used discourse markers in academic and professional English. Using them correctly demonstrates awareness of formal register and helps create sophisticated, coherent texts. The subtle differences between markers like furthermore and moreover may be less important than using them consistently to connect ideas.`
  },
  {
    id: 'dm-v7-02',
    title: 'Contrast Markers: However, Nevertheless, Nonetheless',
    titleZh: '对比连接词：However、Nevertheless、Nonetheless',
    level: 'university',
    explanation: `Contrast markers connect ideas that are in opposition, unexpected, or contradictory. They signal to readers and listeners that the upcoming information contrasts with what was previously stated. Mastering contrast markers is essential for nuanced argumentation and balanced presentation of ideas.

However is the most common contrast marker and is appropriate in both formal and informal contexts. "The task was difficult. However, we managed to complete it on time." The however can appear at the beginning of a sentence (after a period or semicolon) or in the middle of a sentence (after a comma). Its flexibility makes it useful in various writing contexts.

Nevertheless and nonetheless are more emphatic forms of however, suggesting that the contrast is particularly striking or that the second point is surprising given the first. "The evidence was circumstantial. Nevertheless, the jury found him guilty." The nevertheless emphasizes that the conclusion occurred despite the apparent weakness of the evidence.

On the other hand introduces an alternative perspective, often in the context of comparing two viewpoints or options. "On the one hand, the plan is ambitious. On the other hand, it is achievable." The phrase explicitly sets up a comparison, making it useful for balanced arguments.

Although, even though, and while can also express contrast within sentences. "Although the test was difficult, most students passed." These subordinating conjunctions show contrast within complex sentences, while however and nevertheless connect independent sentences.

The choice of contrast marker depends on the degree of contrast being expressed and the formality of the context. However is a safe choice for most situations. Nevertheless and nonetheless are more emphatic. On the other hand is best for explicit comparisons. Subordinating conjunctions like although are appropriate for integrated contrasts within sentences.`,
    examples: [
      { english: 'The weather was poor. However, the event proceeded as planned.', chinese: '天气很差。然而，活动按计划进行。' },
      { english: 'He is inexperienced. Nevertheless, he performed the task excellently.', chinese: '他没有经验。尽管如此，他出色地完成了任务。' },
      { english: 'The proposal has merits. On the other hand, it has significant drawbacks.', chinese: '这个提议有优点。另一方面，它也有重大缺点。' },
      { english: 'Although the project faced delays, it was ultimately successful.', chinese: '尽管项目面临延误，但最终取得了成功。' },
      { english: 'The risk is high. Nonetheless, the potential reward justifies the investment.', chinese: '风险很高。尽管如此，潜在回报证明投资是合理的。' }
    ],
    exercises: [
      'Write five sentences using different contrast markers appropriately.',
      'Transform simple sentences into complex ones with contrast markers.',
      'Compose a balanced argument using on the one hand and on the other hand.',
      'Rewrite a paragraph using various contrast markers.',
      'Identify the appropriate contrast marker for specific contexts.'
    ],
    notes: `Contrast markers allow writers and speakers to present nuanced arguments and acknowledge complexity. The subtle differences between however, nevertheless, and nonetheless can help convey varying degrees of surprise or emphasis. Using them correctly demonstrates sophisticated control of English discourse.`
  },
  {
    id: 'dm-v7-03',
    title: 'Cause Markers: Therefore, Consequently, Thus',
    titleZh: '原因连接词：Therefore、Consequently、Thus',
    level: 'university',
    explanation: `Cause markers, also called result or consequence markers, signal that the upcoming information results from, follows from, or is caused by what was previously stated. They are essential for explaining why something happens, drawing conclusions, and connecting premises to outcomes in logical arguments.

Therefore is the most common cause marker and indicates a logical conclusion or result. "He studied hard; therefore, he passed the exam." The therefore connects the cause (studying hard) to the effect (passing the exam) explicitly. It can appear at the beginning of a sentence, after a semicolon, or following the subject with commas.

Consequently expresses a result or consequence, often with a sense of inevitability or natural outcome. "The road was closed; consequently, we had to take an alternate route." The consequently suggests that the consequence follows naturally from the situation described.

Thus is a more formal or literary alternative to therefore. "The data were incomplete; thus, the study could not proceed." The thus adds an academic or formal tone and is common in scholarly writing. It can begin a sentence or appear within one.

As a result and as a consequence are alternative phrases that signal causation. "The economy declined. As a result, many businesses closed." These longer phrases are slightly more formal and emphatic than single-word markers like therefore. They are particularly useful for introducing detailed explanations of results.

Hence, a somewhat formal alternative, expresses cause or consequence. "He was the oldest child; hence, he inherited the estate." Hence has a somewhat archaic or formal flavor and is appropriate in academic or literary writing but may seem pretentious in casual contexts.

The choice among cause markers depends on formality, emphasis, and sentence structure. Therefore is versatile and appropriate in most contexts. Consequently adds emphasis to the outcome. Thus and hence are more formal. As a result and as a consequence work for introducing detailed explanations.`,
    examples: [
      { english: 'She has excellent qualifications; therefore, she will likely be hired.', chinese: '她有优秀的资历；因此，她很可能会被录用。' },
      { english: 'The experiment failed. Consequently, we had to revise our hypothesis.', chinese: '实验失败了。因此，我们必须修改我们的假设。' },
      { english: 'The company expanded rapidly, thus creating many new jobs.', chinese: '公司迅速扩张，从而创造了许多新工作岗位。' },
      { english: 'Heavy rains caused flooding. As a result, many homes were damaged.', chinese: '大雨造成了洪水。因此，许多房屋受损。' },
      { english: 'The product was successful; hence, we decided to expand its distribution.', chinese: '产品成功了；因此，我们决定扩大其分销。' }
    ],
    exercises: [
      'Connect five cause-and-effect pairs using different cause markers.',
      'Practice using cause markers at the beginning, middle, and end of sentences.',
      'Write a paragraph explaining a process using cause markers appropriately.',
      'Transform simple statements into more formal ones using thus and hence.',
      'Compose a logical argument using multiple cause markers.'
    ],
    notes: `Cause markers are essential for clear logical argumentation. The choice between therefore, consequently, thus, and similar markers depends on the level of formality and the degree of certainty being expressed. Mastering these markers enables the creation of coherent, persuasive texts that clearly connect causes to their effects.`
  },
  {
    id: 'dm-v7-04',
    title: 'Sequence Markers: Subsequently, Afterwards, Then',
    titleZh: '顺序连接词：Subsequently、Afterwards、Then',
    level: 'university',
    explanation: `Sequence markers indicate the order or timing of events. They help readers and listeners follow narratives, processes, and arguments by clearly indicating when one event follows another. These markers are crucial for chronological coherence in both spoken and written English.

Subsequently introduces an event that follows another in time, often implying a causal connection. "The committee reviewed the proposal and subsequently approved it." The subsequently signals that the approval came after the review and may suggest that the review led to the approval. It is formal and common in academic and business writing.

Afterwards and afterward indicate that something happens after a previous event without necessarily implying causation. "We had dinner and afterwards went to a movie." These markers are neutral regarding causal connection and simply establish temporal sequence. They are appropriate in both formal and informal contexts.

Then can function as a sequence marker in various positions. "First we plan, then we execute." The then can begin a sentence or follow a clause. In storytelling, then is commonly used to advance the plot. In conditional sentences, then appears in the main clause: "If you study, then you will learn."

Next, after that, and later can also serve as sequence markers. "Next, we will discuss the budget. After that, we will vote." These markers are particularly useful for step-by-step explanations and procedural descriptions. They break complex processes into manageable units.

First, second, finally, and last indicate ordinal position in a sequence. "First, gather the materials. Second, mix the ingredients. Finally, bake the cake." These ordinal markers are essential for instructions, arguments, and any text that requires clear ordering.

The choice of sequence markers depends on the formality of the context, the level of detail desired, and whether the sequence implies causation. Subsequently is appropriate for formal contexts and causal sequences. Afterwards is neutral and versatile. Then is most casual but highly flexible. Ordinal markers are best for step-by-step explanations.`,
    examples: [
      { english: 'The team analyzed the data and subsequently published their findings.', chinese: '团队分析了数据，随后发表了他们的发现。' },
      { english: 'She graduated in 2020. Afterwards, she started her own company.', chinese: '她于2020年毕业。之后，她创办了自己的公司。' },
      { english: 'First, we need to plan. Then we can begin implementation.', chinese: '首先，我们需要计划。然后我们可以开始实施。' },
      { english: 'After the meeting, we had lunch together.', chinese: '会议结束后，我们一起吃了午饭。' },
      { english: 'Next, please turn to page 45 of your textbook.', chinese: '接下来，请翻到教科书的第45页。' }
    ],
    exercises: [
      'Write a narrative paragraph using various sequence markers.',
      'Create step-by-step instructions using ordinal markers.',
      'Practice using subsequently in formal contexts.',
      'Rewrite a story using different sequence markers.',
      'Explain a process using appropriate sequence markers throughout.'
    ],
    notes: `Sequence markers are fundamental to coherent writing and speaking. Without them, narratives and explanations become confusing and difficult to follow. Mastering the range of sequence markers allows for clear temporal organization in any type of discourse, from casual storytelling to formal academic writing.`
  },
  {
    id: 'dm-v7-05',
    title: 'Concession Markers: Although, Despite, Even Though',
    titleZh: '让步连接词：Although、Despite、Even Though',
    level: 'university',
    explanation: `Concession markers introduce information that contrasts with or seems to contradict the main idea of a sentence. They acknowledge obstacles, exceptions, or unexpected elements while still asserting the main point. These markers add sophistication to arguments by showing that the writer considers counterarguments.

Although is a concessive subordinator that introduces a contrasting clause within a sentence. "Although it was raining, we went for a walk." The although clause presents an obstacle or contrast, but the main clause asserts that the action occurred anyway. Although is formal and common in academic and professional writing.

Despite and in spite of introduce concessive phrases, not clauses. "Despite the rain, we went for a walk." The despite phrase is followed by a noun, gerund, or noun phrase, while although is followed by a full clause. Despite and in spite of have similar meanings, but despite is more commonly used in modern English.

Even though is a more emphatic version of although, stressing that the contrast is particularly strong or unexpected. "Even though he was tired, he continued working." The even though emphasizes that the obstacle was significant but did not prevent the main action.

While can serve as a concessive subordinator, though it more commonly means during the time that. "While I understand your concern, I must disagree." The while introduces a concessive clause that acknowledges a point before presenting a contrasting one.

Nevertheless and nonetheless, discussed earlier as contrast markers, can also express concession in the sense that they acknowledge a concession before making a point. "The evidence is weak. Nevertheless, the conclusion seems valid." These markers work at the sentence or clause level, while although and despite work within sentences.

The choice among concession markers depends on what follows the marker and the desired emphasis. Although requires a clause. Despite takes a noun phrase. Even though is more emphatic than although. While is more formal and somewhat literary. Using a variety of concession markers adds versatility to writing.`,
    examples: [
      { english: 'Although he is young, he is very mature for his age.', chinese: '虽然他年轻，但以他的年龄来说他非常成熟。' },
      { english: 'Despite the heavy snow, the event continued as scheduled.', chinese: '尽管大雪，活动仍按计划进行。' },
      { english: 'Even though she was ill, she attended the meeting.', chinese: '尽管她生病了，她还是出席了会议。' },
      { english: 'While the proposal has merit, we cannot approve it.', chinese: '虽然这个提议有价值，但我们不能批准。' },
      { english: 'In spite of his inexperience, he performed the task well.', chinese: '尽管他没有经验，他还是很好地完成了任务。' }
    ],
    exercises: [
      'Write five concessive sentences using although and despite.',
      'Practice using even though for more emphatic concessions.',
      'Transform sentences to use different concession markers.',
      'Compose a paragraph using multiple concession markers.',
      'Explain when you would choose although versus despite.'
    ],
    notes: `Concession markers help writers and speakers acknowledge complexity and nuance in their arguments. They demonstrate that the speaker has considered counterarguments while still maintaining their position. Using these markers appropriately adds depth and credibility to persuasive and analytical writing.`
  },
  {
    id: 'dm-v7-06',
    title: 'Example Markers: For Instance, For Example, Such As',
    titleZh: '举例连接词：For Instance、For Example、Such As',
    level: 'university',
    explanation: `Example markers introduce specific instances that illustrate or clarify general statements. They help readers and listeners understand abstract ideas by providing concrete cases. Mastering example markers is essential for effective explanation and argumentation.

For example and for instance introduce specific examples that follow general statements. "Many countries have reduced emissions. For example, Sweden has invested heavily in renewable energy." Both phrases function identically, though for example is slightly more common in American English and for instance is more common in British English.

Such as introduces examples within a sentence rather than at the beginning. "Countries such as Sweden and Denmark have invested in renewable energy." The such as is followed by a noun phrase listing examples. It is more concise than for example and integrates the example into the sentence structure.

Including and particularly can also introduce examples. "Many sports, including tennis and swimming, require individual skill." Including integrates examples into a sentence, while particularly singles out a specific example for emphasis.

Namely introduces specific examples in a more formal way. "Three factors are important: namely, cost, quality, and timing." The namely signals that a complete list follows, often with the expectation that the list is exhaustive rather than illustrative.

To illustrate can introduce an extended example or explanation. "To illustrate, consider the case of the early Internet users." This marker is appropriate when introducing a detailed example that illustrates a more general principle.

The choice of example marker depends on the position in the sentence, the formality of the context, and whether the examples are illustrative or exhaustive. For example and for instance work at sentence beginnings or after main clauses. Such as works within sentences before a noun phrase list. Including works within sentences. Namely introduces exhaustive lists. To illustrate introduces extended examples.`,
    examples: [
      { english: 'Many fruits are rich in vitamin C. For example, oranges and kiwis.', chinese: '许多水果富含维生素C。例如，橙子和猕猴桃。' },
      { english: 'Several languages, such as Spanish and Mandarin, are widely spoken.', chinese: '几种语言被广泛使用，例如西班牙语和和Mandarin。' },
      { english: 'Various factors contributed to the success. Namely, hard work, talent, and luck.', chinese: '各种因素促成了成功。也就是，努力、天赋和运气。' },
      { english: 'To illustrate, let us examine the history of the region.', chinese: '举例来说，让我们考察一下该地区的历史。' },
      { english: 'Many hobbies, including reading and gardening, reduce stress.', chinese: '许多爱好，包括阅读和园艺，能减轻压力。' }
    ],
    exercises: [
      'Use three example markers to illustrate the same general statement.',
      'Practice using such as within sentences to integrate examples.',
      'Write a paragraph introducing specific examples using various markers.',
      'Create lists using namely for exhaustive enumeration.',
      'Choose the most appropriate example marker for five different contexts.'
    ],
    notes: `Example markers are among the most commonly used discourse markers in academic writing. They help readers understand abstract concepts by providing concrete illustrations. Using a variety of example markers appropriately demonstrates the ability to explain complex ideas clearly and accessibly.`
  },
  {
    id: 'dm-v7-07',
    title: 'Conclusion Markers: In Summary, In Conclusion, To Sum Up',
    titleZh: '结论连接词：In Summary、In Conclusion、To Sum Up',
    level: 'university',
    explanation: `Conclusion markers signal the end of a discussion, the summation of points, or the drawing of a final inference. They help readers understand that they are reaching the end of an argument or narrative and prepare them for the final statements. These markers are crucial for creating effective essays, presentations, and reports.

In summary and in conclusion introduce a final summation of the main points discussed. "In summary, the experiment confirmed our hypothesis." These markers are appropriate for academic writing, business reports, and formal presentations. They explicitly signal that the writer is about to recapitulate the main ideas.

To sum up and to summarize are slightly less formal alternatives. "To sum up, we have seen three major benefits." These markers are versatile and appropriate in both formal and informal contexts. They are commonly used in spoken English and in less formal written contexts.

In brief and in short introduce concise summaries. "In brief, the policy is working." These markers signal that the speaker will provide a condensed version of the discussion. They are useful when the conclusion needs to be especially concise.

Finally and lastly can introduce the final point in a discussion, though they are not exclusively conclusion markers. "Finally, we should consider the ethical implications." These markers can signal either the last item in a list or the concluding point in an argument. They are versatile and appropriate in various contexts.

Overall and altogether can summarize a situation. "Overall, the project was a success." These markers present a comprehensive assessment of what has been discussed. They are particularly useful for evaluative conclusions that assess the overall state of affairs.

The choice among conclusion markers depends on the formality of the context and the nature of the conclusion. In summary and in conclusion are best for formal, explicit conclusions. To sum up and in brief are more conversational. Finally introduces the last point. Overall provides evaluative summaries. Using appropriate conclusion markers helps readers understand the structure of the text and the nature of the final statement.`,
    examples: [
      { english: 'In summary, the evidence supports our initial hypothesis.', chinese: '总之，证据支持我们的初始假设。' },
      { english: 'In conclusion, we recommend further research on this topic.', chinese: '总之，我们建议对这一主题进行进一步研究。' },
      { english: 'To sum up, the project achieved its main objectives.', chinese: '总之，该项目实现了其主要目标。' },
      { english: 'In brief, the new system is faster and more efficient.', chinese: '简而言之，新系统更快、更高效。' },
      { english: 'Overall, the experience was positive and rewarding.', chinese: '总的来说，这次经历是积极和有益的。' }
    ],
    exercises: [
      'Write a paragraph with an introduction, body, and conclusion using appropriate conclusion markers.',
      'Practice using different conclusion markers in various contexts.',
      'Summarize a passage using in summary and in brief.',
      'Write evaluative conclusions using overall.',
      'Create a presentation outline with clear conclusion markers.'
    ],
    notes: `Conclusion markers are essential for effective writing because they signal the end of a discussion and help readers understand the final message. Strong conclusions use these markers explicitly, while weak ones may end abruptly. Mastering conclusion markers enables writers to create texts with clear, satisfying endings.`
  },
  {
    id: 'dm-v7-08',
    title: 'Condition Markers: Provided That, On Condition That, Assuming',
    titleZh: '条件连接词：Provided That、On Condition That、Assuming',
    level: 'university',
    explanation: `Condition markers beyond simple if introduce specific types of conditions, including prerequisites, stipulations, and assumptions. These markers add precision to conditional statements and allow for more nuanced expression of the relationship between conditions and outcomes.

Provided that introduces a condition that is a prerequisite or stipulation. "You may borrow the car, provided that you return it by tomorrow." The provided that signals that the condition is a requirement that must be met for the main clause to apply. It is formal and common in legal, business, and official contexts.

On condition that has a similar meaning to provided that but emphasizes that the condition is a stipulation. "She agreed to help on condition that she received credit for the work." The on condition that implies that the condition is non-negotiable. It appears frequently in contracts and formal agreements.

Assuming (that) introduces an assumption or hypothesis. "Assuming the weather is good, we will have a picnic." The assuming suggests that the speaker is taking something as a basis for further discussion without necessarily committing to its truth. It is appropriate for tentative or hypothetical contexts.

As long as and so long as introduce conditions that must be maintained. "You may stay as long as you are quiet." These markers emphasize the ongoing nature of the condition and are appropriate when the condition must be continuously satisfied.

Unless introduces a negative condition. "Unless you register by Friday, you cannot participate." The unless means if not and can be replaced by if not with similar meaning. It is appropriate when the condition is the absence of something.

The choice of condition markers depends on the type of condition being expressed. Provided that and on condition that are best for prerequisites and stipulations. Assuming is best for tentative hypotheses. As long as emphasizes ongoing conditions. Unless introduces negative conditions. Using a variety of condition markers allows for precise expression of conditional relationships.`,
    examples: [
      { english: 'You may attend the conference, provided that you register in advance.', chinese: '只要您提前注册，您就可以参加会议。' },
      { english: 'He will lend us the money on condition that we pay it back within a year.', chinese: '只要我们一年内偿还，他就会借给我们这笔钱。' },
      { english: 'Assuming the train is on time, we will arrive by noon.', chinese: '假设火车准时，我们将在中午前到达。' },
      { english: 'You may use the equipment as long as you handle it carefully.', chinese: '只要您小心使用，您就可以使用该设备。' },
      { english: 'You cannot enter unless you have a ticket.', chinese: '除非您有票，否则您不能进入。' }
    ],
    exercises: [
      'Write formal conditions using provided that and on condition that.',
      'Practice using assuming for hypothetical situations.',
      'Transform simple if-conditions into more specific condition marker sentences.',
      'Compose a contract or agreement using various condition markers.',
      'Explain the differences between the different condition markers.'
    ],
    notes: `Condition markers beyond simple if allow for more precise expression of conditional relationships. Mastering these markers enables speakers and writers to express specific types of conditions, including prerequisites, assumptions, and ongoing requirements. This precision is particularly valuable in formal contexts where clarity is essential.`
  },
  {
    id: 'dm-v7-09',
    title: 'Purpose Markers: In Order To, So As To, For the Purpose Of',
    titleZh: '目的连接词：In Order To、So As To、For the Purpose Of',
    level: 'university',
    explanation: `Purpose markers introduce the reason or goal behind an action. They explain why something is done, helping readers and listeners understand the intention behind an action or statement. These markers are essential for explaining motivation and intention in both spoken and written English.

In order to and in order not to introduce the purpose of an action. "She studied hard in order to pass the exam." The in order to explicitly states that the action is performed with a specific goal in mind. It is more formal than just to and is appropriate in academic and professional writing.

So as to is a more formal alternative to in order to. "He whispered so as not to disturb the others." The so as to is slightly more emphatic about the purpose and is common in formal writing. It is particularly useful when the purpose is to avoid an undesired outcome.

For the purpose of introduces a more formal, sometimes technical, purpose statement. "For the purpose of this study, we will focus on three variables." The phrase is common in academic writing, particularly in research papers and formal reports, where precision about purpose is important.

To, the simplest purpose marker, is used without any marker. "I went to the store to buy milk." The bare infinitive form following to expresses purpose. This is the most common and least formal way to express purpose in English.

So that and so can introduce purpose clauses, particularly when the purpose clause contains a subject different from the main clause. "She studied hard so that she could pass the exam." The so that introduces a purpose clause and is necessary when the subjects of the main and purpose clauses differ.

The choice among purpose markers depends on formality, the relationship between clauses, and whether the purpose is positive or negative. To is the simplest and most common. In order to and so as to are more formal. For the purpose of is appropriate for technical and academic contexts. So that is necessary when the purpose clause has a different subject. Using these markers appropriately enables clear expression of purpose.`,
    examples: [
      { english: 'He exercised daily in order to improve his health.', chinese: '他每天锻炼以改善健康。' },
      { english: 'She whispered so as not to wake the baby.', chinese: '她低声说话以免吵醒婴儿。' },
      { english: 'For the purpose of clarification, I will repeat the main points.', chinese: '为了澄清，我将重复主要观点。' },
      { english: 'They left early so that they could avoid traffic.', chinese: '他们早点出发以避开交通。' },
      { english: 'I am writing to inform you of recent changes.', chinese: '我写信是为了告知您最近的变化。' }
    ],
    exercises: [
      'Use each purpose marker in a sentence.',
      'Transform sentences with to into more formal versions with in order to or so as to.',
      'Write complex sentences using so that to introduce purpose clauses.',
      'Practice using for the purpose of in academic-style sentences.',
      'Compose a paragraph using a variety of purpose markers.'
    ],
    notes: `Purpose markers are essential for explaining why actions are taken. The choice among markers depends on the formality of the context, whether the purpose is positive or negative, and whether the subjects of clauses differ. Using a variety of purpose markers adds precision and sophistication to explanations of motivation and intention.`
  },
  {
    id: 'dm-v7-10',
    title: 'Result Markers: As a Result, Consequently, So',
    titleZh: '结果连接词：As a Result、Consequently、So',
    level: 'university',
    explanation: `Result markers explicitly signal that one event or situation leads to or causes another. They make causal relationships clear and help readers and listeners understand why something happens. These markers are fundamental for logical reasoning and clear explanation.

As a result is a flexible result marker that can introduce an effect following a cause. "The company expanded rapidly. As a result, profits increased." The as a result explicitly connects the cause and effect, making the relationship clear. It is appropriate in formal and informal contexts and is commonly used in academic and business writing.

Consequently has been discussed as a cause marker but functions similarly to as a result. "He missed the bus; consequently, he was late for work." The consequently adds emphasis to the result and suggests that the consequence follows logically from the cause. It is slightly more formal than as a result.

So is the most common and informal result marker. "It was raining, so we stayed inside." The so is versatile and appropriate in most contexts. In formal writing, so is sometimes avoided because it is considered too casual, but it remains widely used and understood.

Therefore and thus, discussed as cause markers, also serve as result markers. "He is the eldest; therefore, he inherits the title." These markers are formal and emphasize the logical nature of the connection between cause and effect.

Hence has a similar function to therefore and thus but with a more archaic or formal flavor. "The deadline has passed; hence, submissions are no longer accepted." Hence is appropriate in formal or literary contexts but may seem pretentious in casual writing.

The choice among result markers depends on the formality of the context and the emphasis desired. As a result is versatile and neutral. Consequently adds emphasis. So is informal and conversational. Therefore and thus are formal. Hence is literary or formal. Using a variety of result markers creates more sophisticated discourse, while overuse can make writing feel choppy or repetitive.`,
    examples: [
      { english: 'The weather was bad. As a result, the flight was delayed.', chinese: '天气不好。因此，航班延误了。' },
      { english: 'He forgot to set his alarm; consequently, he overslept.', chinese: '他忘记设闹钟。结果，他睡过头了。' },
      { english: 'She studied very hard, so she passed the exam easily.', chinese: '她学习很努力，所以她轻松通过了考试。' },
      { english: 'The evidence was inconclusive; therefore, we could not reach a verdict.', chinese: '证据不充分；因此，我们无法做出裁决。' },
      { english: 'The bridge is closed; hence, we must take an alternate route.', chinese: '桥梁已关闭；因此，我们必须走另一条路线。' }
    ],
    exercises: [
      'Write five sentences using different result markers.',
      'Transform formal cause-and-effect sentences using so and consequently.',
      'Practice using result markers in formal and informal contexts.',
      'Compose a paragraph using multiple result markers.',
      'Explain when you would choose therefore over as a result.'
    ],
    notes: `Result markers are among the most fundamental discourse markers in English. They explicitly signal the logical or causal relationship between events and ideas. Mastering the range of result markers, from casual so to formal therefore, enables speakers and writers to express causal relationships with appropriate formality and emphasis.`
  }
];