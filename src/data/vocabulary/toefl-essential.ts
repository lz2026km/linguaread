export interface TOEFLVocabEntry {
  id: string;
  word: string;
  phonetic: string;
  definition: string;
  definitionZh: string;
  partOfSpeech: string;
  example: string;
  exampleZh: string;
  frequency: number;
}

export const toeflEssentialVocab: TOEFLVocabEntry[] = [
  { id: 'te001', word: 'elaborate', phonetic: '/ɪˈlæbərət/', definition: 'Detailed and complex', definitionZh: '详细而复杂的', partOfSpeech: 'adjective', example: 'She gave an elaborate explanation.', exampleZh: '她给出了详细的解释。', frequency: 85 },
  { id: 'te002', word: 'substantiate', phonetic: '/səbˈstænʃieɪt/', definition: 'Provide evidence to support', definitionZh: '提供证据支持', partOfSpeech: 'verb', example: 'Can you substantiate your claims?', exampleZh: '你能证明你的主张吗？', frequency: 80 },
  { id: 'te003', word: 'preliminary', phonetic: '/prɪˈlɪmɪneri/', definition: 'Coming before the main part', definitionZh: '在主要部分之前的', partOfSpeech: 'adjective', example: 'Preliminary results are promising.', exampleZh: '初步结果很有希望。', frequency: 82 },
  { id: 'te004', word: 'hypothesis', phonetic: '/haɪˈpɒθəsɪs/', definition: 'Proposed explanation for a phenomenon', definitionZh: '对现象的假设性解释', partOfSpeech: 'noun', example: 'The hypothesis was tested.', exampleZh: '假设被测试了。', frequency: 88 },
  { id: 'te005', word: 'methodology', phonetic: '/ˌmɛθəˈdɒlədʒi/', definition: 'System of methods used in a field', definitionZh: '某一领域使用的方法体系', partOfSpeech: 'noun', example: 'The research methodology is rigorous.', exampleZh: '研究方法论很严格。', frequency: 83 },
  { id: 'te006', word: 'variable', phonetic: '/ˈveriəbəl/', definition: 'Something that can change', definitionZh: '可以改变的事物', partOfSpeech: 'noun', example: 'Control all variables in the experiment.', exampleZh: '控制实验中的所有变量。', frequency: 84 },
  { id: 'te007', word: 'phenomenon', phonetic: '/fɪˈnɒmɪnɒn/', definition: 'Observable fact or event', definitionZh: '可观察的事实或事件', partOfSpeech: 'noun', example: 'The Northern Lights is a natural phenomenon.', exampleZh: '北极光是一种自然现象。', frequency: 85 },
  { id: 'te008', word: 'subsequent', phonetic: '/ˈsʌbsɪkwənt/', definition: 'Coming after something', definitionZh: '在某事之后的', partOfSpeech: 'adjective', example: 'Subsequent research confirmed the findings.', exampleZh: '随后的研究证实了这些发现。', frequency: 81 },
  { id: 'te009', word: 'precede', phonetic: '/prɪˈsiːd/', definition: 'Come before', definitionZh: '在...之前', partOfSpeech: 'verb', example: 'The introduction precedes the main text.', exampleZh: '引言在正文之前。', frequency: 80 },
  { id: 'te010', word: 'contradict', phonetic: '/ˌkɒntrəˈdɪkt/', definition: 'Deny or oppose a statement', definitionZh: '否认或反对一个陈述', partOfSpeech: 'verb', example: 'The data contradicts the theory.', exampleZh: '数据与理论相矛盾。', frequency: 82 },
  { id: 'te011', word: 'implicit', phonetic: '/ɪmˈplɪsɪt/', definition: 'Implied but not directly expressed', definitionZh: '暗示的但未直接表达的', partOfSpeech: 'adjective', example: 'There was an implicit understanding.', exampleZh: '有一种默契。', frequency: 80 },
  { id: 'te012', word: 'explicit', phonetic: '/ɪkˈsplɪsɪt/', definition: 'Stated clearly and in detail', definitionZh: '清楚详细地陈述的', partOfSpeech: 'adjective', example: 'The instructions were explicit.', exampleZh: '说明很清楚。', frequency: 81 },
  { id: 'te013', word: 'empirical', phonetic: '/ɪmˈpɪrɪkəl/', definition: 'Based on observation', definitionZh: '基于观察的', partOfSpeech: 'adjective', example: 'Empirical evidence supports the theory.', exampleZh: '经验证据支持该理论。', frequency: 83 },
  { id: 'te014', word: 'theoretical', phonetic: '/ˌθɪəˈrɛtɪkəl/', definition: 'Based on theory rather than practice', definitionZh: '基于理论而非实践的', partOfSpeech: 'adjective', example: 'The model is purely theoretical.', exampleZh: '这个模型纯粹是理论性的。', frequency: 82 },
  { id: 'te015', word: 'mitigate', phonetic: '/ˈmɪtɪɡeɪt/', definition: 'Make less severe', definitionZh: '减轻严重程度', partOfSpeech: 'verb', example: 'Steps were taken to mitigate the damage.', exampleZh: '采取了措施来减轻损害。', frequency: 84 },
  { id: 'te016', word: 'aggregate', phonetic: '/ˈæɡrɪɡət/', definition: 'Total or combined amount', definitionZh: '总计或合计金额', partOfSpeech: 'noun', example: 'The aggregate of the data was analyzed.', exampleZh: '分析了数据的总和。', frequency: 79 },
  { id: 'te017', word: 'distort', phonetic: '/dɪˈstɔːrt/', definition: 'Give a misleading account', definitionZh: '给出误导性的描述', partOfSpeech: 'verb', example: 'The media sometimes distorts the truth.', exampleZh: '媒体有时会歪曲事实。', frequency: 80 },
  { id: 'te018', word: 'discrepancy', phonetic: '/dɪˈskrɛpənsi/', definition: 'Inconsistency or difference', definitionZh: '不一致或差异', partOfSpeech: 'noun', example: 'There is a discrepancy in the reports.', exampleZh: '报告中存在差异。', frequency: 81 },
  { id: 'te019', word: 'proportion', phonetic: '/prəˈpɔːrʃən/', definition: 'Part or share of a whole', definitionZh: '整体的一部分', partOfSpeech: 'noun', example: 'A large proportion of students passed.', exampleZh: '大部分学生通过了。', frequency: 82 },
  { id: 'te020', word: 'substantial', phonetic: '/səbˈstænʃəl/', definition: 'Large in amount', definitionZh: '大量的', partOfSpeech: 'adjective', example: 'There was substantial progress.', exampleZh: '取得了重大进展。', frequency: 83 },
  { id: 'te021', word: 'fundamental', phonetic: '/ˌfʌndəˈmɛntəl/', definition: 'Forming a necessary base', definitionZh: '构成必要基础的', partOfSpeech: 'adjective', example: 'This is a fundamental principle.', exampleZh: '这是一个基本原理。', frequency: 84 },
  { id: 'te022', word: 'inevitable', phonetic: '/ɪnˈɛvɪtəbəl/', definition: 'Certain to happen', definitionZh: '必然发生的', partOfSpeech: 'adjective', example: 'Change is inevitable.', exampleZh: '变化是不可避免的。', frequency: 83 },
  { id: 'te023', word: 'ambiguous', phonetic: '/æmˈbɪɡjuəs/', definition: 'Open to more than one interpretation', definitionZh: '可以有多种解释的', partOfSpeech: 'adjective', example: 'The statement is ambiguous.', exampleZh: '这个声明含糊不清。', frequency: 82 },
  { id: 'te024', word: 'relinquish', phonetic: '/rɪˈlɪŋkwɪʃ/', definition: 'Voluntarily give up', definitionZh: '自愿放弃', partOfSpeech: 'verb', example: 'He relinquished his position.', exampleZh: '他放弃了职位。', frequency: 78 },
  { id: 'te025', word: 'plausible', phonetic: '/ˈplɔːzəbəl/', definition: 'Seeming reasonable', definitionZh: '看起来合理的', partOfSpeech: 'adjective', example: 'The explanation seems plausible.', exampleZh: '这个解释似乎合理。', frequency: 81 },
  { id: 'te026', word: 'feasible', phonetic: '/ˈfiːzəbəl/', definition: 'Possible and practical', definitionZh: '可能且实用的', partOfSpeech: 'adjective', example: 'Is this plan feasible?', exampleZh: '这个计划可行吗？', frequency: 80 },
  { id: 'te027', word: 'redundant', phonetic: '/rɪˈdʌndənt/', definition: 'Not needed or superfluous', definitionZh: '不需要的或多余的', partOfSpeech: 'adjective', example: 'The word is redundant in this sentence.', exampleZh: '这个词在这个句子中是多余的。', frequency: 79 },
  { id: 'te028', word: 'conceivable', phonetic: '/kənˈsiːvəbəl/', definition: 'Capable of being imagined', definitionZh: '可以想象到的', partOfSpeech: 'adjective', example: 'Every conceivable option was explored.', exampleZh: '探索了每一个可想象的选项。', frequency: 78 },
  { id: 'te029', word: 'advent', phonetic: '/ˈædvɛnt/', definition: 'The arrival of something notable', definitionZh: '值得注意事物的到来', partOfSpeech: 'noun', example: 'The advent of the internet changed everything.', exampleZh: '互联网的到来改变了一切。', frequency: 80 },
  { id: 'te030', word: 'tenure', phonetic: '/ˈtɛnjər/', definition: 'Period of holding a position', definitionZh: '担任职位的期间', partOfSpeech: 'noun', example: 'During her tenure as CEO...', exampleZh: '在她担任CEO期间...', frequency: 79 },
  { id: 'te031', word: 'coherent', phonetic: '/koʊˈhɪrənt/', definition: 'Logically consistent', definitionZh: '逻辑一致的', partOfSpeech: 'adjective', example: 'Present a coherent argument.', exampleZh: '提出一个连贯的论点。', frequency: 81 },
  { id: 'te032', word: 'refute', phonetic: '/rɪˈfjuːt/', definition: 'Prove a statement to be wrong', definitionZh: '证明一个陈述是错误的', partOfSpeech: 'verb', example: 'The evidence refutes the claim.', exampleZh: '证据反驳了这一主张。', frequency: 80 },
  { id: 'te033', word: 'valid', phonetic: '/ˈvælɪd/', definition: 'Well-grounded and logical', definitionZh: '有充分根据和逻辑的', partOfSpeech: 'adjective', example: 'That is a valid point.', exampleZh: '这是一个有效的观点。', frequency: 83 },
  { id: 'te034', word: 'scope', phonetic: '/skoʊp/', definition: 'Range of subject or activity', definitionZh: '主题或活动的范围', partOfSpeech: 'noun', example: 'The scope of the project is broad.', exampleZh: '项目的范围很广。', frequency: 82 },
  { id: 'te035', word: 'consensus', phonetic: '/kənˈsɛnsəs/', definition: 'General agreement', definitionZh: '普遍共识', partOfSpeech: 'noun', example: 'The consensus was reached quickly.', exampleZh: '很快达成了共识。', frequency: 83 },
  { id: 'te036', word: 'contention', phonetic: '/kənˈtɛnʃən/', definition: 'Heated disagreement', definitionZh: '激烈的分歧', partOfSpeech: 'noun', example: 'There is much contention on this issue.', exampleZh: '在这个问题上有很多争论。', frequency: 80 },
  { id: 'te037', word: 'implicit', phonetic: '/ɪmˈplɪsɪt/', definition: 'Implied though not directly expressed', definitionZh: '暗示的但未直接表达的', partOfSpeech: 'adjective', example: 'There is an implicit assumption.', exampleZh: '有一个隐含的假设。', frequency: 80 },
  { id: 'te038', word: 'bolster', phonetic: '/ˈboʊlstər/', definition: 'Strengthen or support', definitionZh: '加强或支持', partOfSpeech: 'verb', example: 'New evidence bolstered the argument.', exampleZh: '新证据加强了论点。', frequency: 79 },
  { id: 'te039', word: 'pragmatic', phonetic: '/præɡˈmætɪk/', definition: 'Dealing with things sensibly', definitionZh: '明智地处理事情的', partOfSpeech: 'adjective', example: 'We need a pragmatic approach.', exampleZh: '我们需要一个务实的方法。', frequency: 81 },
  { id: 'te040', word: 'anomaly', phonetic: '/əˈnɒməli/', definition: 'Something that deviates from what is standard', definitionZh: '偏离标准的事物', partOfSpeech: 'noun', example: 'The results showed an anomaly.', exampleZh: '结果显示了一个异常。', frequency: 80 },
  { id: 'te041', word: 'cognitive', phonetic: '/ˈkɒɡnɪtɪv/', definition: 'Relating to mental processes', definitionZh: '与心理过程相关的', partOfSpeech: 'adjective', example: 'Cognitive development is important.', exampleZh: '认知发展很重要。', frequency: 82 },
  { id: 'te042', word: 'paradigm', phonetic: '/ˈpærədaɪm/', definition: 'A typical pattern or model', definitionZh: '典型的模式或模型', partOfSpeech: 'noun', example: 'This represents a paradigm shift.', exampleZh: '这代表了范式转变。', frequency: 81 },
  { id: 'te043', word: 'benchmark', phonetic: '/ˈbɛntʃmɑːrk/', definition: 'A standard for comparison', definitionZh: '比较的标准', partOfSpeech: 'noun', example: 'Set a benchmark for quality.', exampleZh: '设定质量基准。', frequency: 80 },
  { id: 'te044', word: 'jurisdiction', phonetic: '/ˌdʒʊərɪsˈdɪkʃən/', definition: 'Official power to make legal decisions', definitionZh: '作出法律决定的官方权力', partOfSpeech: 'noun', example: 'This falls under state jurisdiction.', exampleZh: '这属于州管辖范围。', frequency: 79 },
  { id: 'te045', word: 'formidable', phonetic: '/ˈfɔːrmɪdəbəl/', definition: 'Inspiring fear or respect', definitionZh: '令人敬畏的', partOfSpeech: 'adjective', example: 'She is a formidable opponent.', exampleZh: '她是一个强大的对手。', frequency: 78 },
  { id: 'te046', word: 'scrutiny', phonetic: '/ˈskruːtɪni/', definition: 'Critical observation', definitionZh: '批判性观察', partOfSpeech: 'noun', example: 'The proposal came under scrutiny.', exampleZh: '提案受到了审查。', frequency: 81 },
  { id: 'te047', word: 'deteriorate', phonetic: '/dɪˈtɪriəreɪt/', definition: 'Become progressively worse', definitionZh: '逐渐变坏', partOfSpeech: 'verb', example: 'His health began to deteriorate.', exampleZh: '他的健康开始恶化。', frequency: 80 },
  { id: 'te048', word: 'pertinent', phonetic: '/ˈpɜːrtɪnənt/', definition: 'Relevant to the matter', definitionZh: '与该事项相关的', partOfSpeech: 'adjective', example: 'Include only pertinent information.', exampleZh: '只包含相关信息。', frequency: 79 },
  { id: 'te049', word: 'remuneration', phonetic: '/rɪˌmjuːnəˈreɪʃən/', definition: 'Payment for services', definitionZh: '服务报酬', partOfSpeech: 'noun', example: 'The remuneration is competitive.', exampleZh: '报酬很有竞争力。', frequency: 78 },
  { id: 'te050', word: 'proliferate', phonetic: '/prəˈlɪfəreɪt/', definition: 'Increase rapidly', definitionZh: '迅速增加', partOfSpeech: 'verb', example: 'Social media platforms have proliferated.', exampleZh: '社交媒体平台迅速增加。', frequency: 80 },
  { id: 'te051', word: 'ubiquitous', phonetic: '/juːˈbɪkwɪtəs/', definition: 'Present everywhere', definitionZh: '无处不在的', partOfSpeech: 'adjective', example: 'Smartphones are ubiquitous.', exampleZh: '智能手机无处不在。', frequency: 83 },
  { id: 'te052', word: 'resilient', phonetic: '/rɪˈzɪliənt/', definition: 'Able to recover quickly', definitionZh: '能快速恢复的', partOfSpeech: 'adjective', example: 'Children are remarkably resilient.', exampleZh: '孩子们具有非凡的恢复力。', frequency: 82 },
  { id: 'te053', word: 'volatile', phonetic: '/ˈvɒlətaɪl/', definition: 'Liable to change rapidly', definitionZh: '容易快速变化的', partOfSpeech: 'adjective', example: 'The market is volatile.', exampleZh: '市场是不稳定的。', frequency: 81 },
  { id: 'te054', word: 'perpetuate', phonetic: '/pərˈpɛtʃueɪt/', definition: 'Make something continue indefinitely', definitionZh: '使某事无限期延续', partOfSpeech: 'verb', example: 'This myth perpetuates stereotypes.', exampleZh: '这个神话延续了刻板印象。', frequency: 79 },
  { id: 'te055', word: 'exacerbate', phonetic: '/ɪɡˈzæsərbeɪt/', definition: 'Make a problem worse', definitionZh: '使问题恶化', partOfSpeech: 'verb', example: 'Pollution exacerbates health problems.', exampleZh: '污染加剧了健康问题。', frequency: 80 },
  { id: 'te056', word: 'ameliorate', phonetic: '/əˈmiːliəreɪt/', definition: 'Make better', definitionZh: '改善', partOfSpeech: 'verb', example: 'Steps were taken to ameliorate conditions.', exampleZh: '采取了措施改善条件。', frequency: 79 },
  { id: 'te057', word: 'circumvent', phonetic: '/ˌsɜːrkəmˈvɛnt/', definition: 'Find a way around', definitionZh: '找到绕过的方法', partOfSpeech: 'verb', example: 'They tried to circumvent the rules.', exampleZh: '他们试图绕过规则。', frequency: 78 },
  { id: 'te058', word: 'conducive', phonetic: '/kənˈduːsɪv/', definition: 'Making something likely', definitionZh: '使某事可能的', partOfSpeech: 'adjective', example: 'The environment is conducive to learning.', exampleZh: '环境有利于学习。', frequency: 80 },
  { id: 'te059', word: 'contemplate', phonetic: '/ˈkɒntəmpleɪt/', definition: 'Think deeply about', definitionZh: '深思', partOfSpeech: 'verb', example: 'She contemplated her future.', exampleZh: '她思考着自己的未来。', frequency: 81 },
  { id: 'te060', word: 'deter', phonetic: '/dɪˈtɜːr/', definition: 'Discourage from doing something', definitionZh: '阻止做某事', partOfSpeech: 'verb', example: 'High prices deter customers.', exampleZh: '高价阻止顾客。', frequency: 80 },
];
