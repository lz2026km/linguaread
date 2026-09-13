export interface LegalVocabEntry {
  id: string;
  word: string;
  phonetic: string;
  definition: string;
  definitionZh: string;
  partOfSpeech: string;
  example: string;
  exampleZh: string;
  category: string;
}

export const legalVocabulary500: LegalVocabEntry[] = [
  { id: 'lv001', word: 'plaintiff', phonetic: '/ˈpleɪntɪf/', definition: 'Person who brings a case', definitionZh: '提起诉讼的人', partOfSpeech: 'noun', example: 'The plaintiff filed a lawsuit.', exampleZh: '原告提起了诉讼。', category: 'litigation' },
  { id: 'lv002', word: 'defendant', phonetic: '/dɪˈfɛndənt/', definition: 'Person being sued', definitionZh: '被起诉的人', partOfSpeech: 'noun', example: 'The defendant pleaded not guilty.', exampleZh: '被告不认罪。', category: 'litigation' },
  { id: 'lv003', word: 'statute', phonetic: '/ˈstætʃuːt/', definition: 'A written law', definitionZh: '成文法', partOfSpeech: 'noun', example: 'The statute was enacted in 2020.', exampleZh: '该法规于2020年颁布。', category: 'legislation' },
  { id: 'lv004', word: 'jurisdiction', phonetic: '/ˌdʒʊərɪsˈdɪkʃən/', definition: 'Authority to hear a case', definitionZh: '审理案件的权力', partOfSpeech: 'noun', example: 'This case falls under federal jurisdiction.', exampleZh: '此案属于联邦管辖范围。', category: 'court' },
  { id: 'lv005', word: 'verdict', phonetic: '/ˈvɜːrdɪkt/', definition: 'Decision of a jury', definitionZh: '陪审团的裁决', partOfSpeech: 'noun', example: 'The jury reached a unanimous verdict.', exampleZh: '陪审团达成一致裁决。', category: 'court' },
  { id: 'lv006', word: 'litigation', phonetic: '/ˌlɪtɪˈɡeɪʃən/', definition: 'The process of taking legal action', definitionZh: '采取法律行动的过程', partOfSpeech: 'noun', example: 'The company faced expensive litigation.', exampleZh: '该公司面临昂贵的诉讼。', category: 'litigation' },
  { id: 'lv007', word: 'arbitration', phonetic: '/ˌɑːrbɪˈtreɪʃən/', definition: 'Settling disputes outside court', definitionZh: '在法庭外解决争端', partOfSpeech: 'noun', example: 'The dispute was settled through arbitration.', exampleZh: '争端通过仲裁解决。', category: 'alternative dispute resolution' },
  { id: 'lv008', word: 'precedent', phonetic: '/ˈprɛsɪdənt/', definition: 'Previous legal decision used as authority', definitionZh: '作为权威的先前法律判决', partOfSpeech: 'noun', example: 'This case sets an important precedent.', exampleZh: '此案树立了重要的先例。', category: 'case law' },
  { id: 'lv009', word: 'affidavit', phonetic: '/ˌæfɪˈdeɪvɪt/', definition: 'Sworn written statement', definitionZh: '宣誓书面陈述', partOfSpeech: 'noun', example: 'She signed an affidavit confirming her testimony.', exampleZh: '她签署了一份宣誓书确认她的证词。', category: 'court' },
  { id: 'lv010', word: 'indictment', phonetic: '/ɪnˈdaɪtmənt/', definition: 'Formal charge of a crime', definitionZh: '正式刑事指控', partOfSpeech: 'noun', example: 'The grand jury issued an indictment.', exampleZh: '大陪审团发出了起诉书。', category: 'criminal law' },
  { id: 'lv011', word: 'tort', phonetic: '/tɔːrt/', definition: 'Civil wrong causing harm', definitionZh: '造成损害的民事侵权行为', partOfSpeech: 'noun', example: 'Negligence is a common tort.', exampleZh: '过失是常见的侵权行为。', category: 'tort law' },
  { id: 'lv012', word: 'liability', phonetic: '/ˌlaɪəˈbɪləti/', definition: 'Legal responsibility', definitionZh: '法律责任', partOfSpeech: 'noun', example: 'The company accepted liability.', exampleZh: '公司接受了责任。', category: 'tort law' },
  { id: 'lv013', word: 'negligence', phonetic: '/ˈnɛɡlɪdʒəns/', definition: 'Failure to take proper care', definitionZh: '未尽到适当注意义务', partOfSpeech: 'noun', example: 'The lawsuit was based on negligence.', exampleZh: '诉讼基于过失。', category: 'tort law' },
  { id: 'lv014', word: 'testimony', phonetic: '/ˈtɛstɪmoʊni/', definition: 'Evidence given by a witness', definitionZh: '证人提供的证据', partOfSpeech: 'noun', example: 'Her testimony was crucial to the case.', exampleZh: '她的证词对案件至关重要。', category: 'evidence' },
  { id: 'lv015', word: 'deposition', phonetic: '/ˌdɛpəˈzɪʃən/', definition: 'Sworn out-of-court testimony', definitionZh: '宣誓庭外证词', partOfSpeech: 'noun', example: 'The depositions were taken last week.', exampleZh: '上周进行了庭外取证。', category: 'evidence' },
  { id: 'lv016', word: 'prosecution', phonetic: '/ˌprɒsɪˈkjuːʃən/', definition: 'Legal proceedings against someone', definitionZh: '对某人的法律诉讼', partOfSpeech: 'noun', example: 'The prosecution presented strong evidence.', exampleZh: '检方提出了强有力的证据。', category: 'criminal law' },
  { id: 'lv017', word: 'defendant', phonetic: '/dɪˈfɛndənt/', definition: 'Party being prosecuted or sued', definitionZh: '被起诉或被控告的一方', partOfSpeech: 'noun', example: 'The defendant was found not guilty.', exampleZh: '被告被判无罪。', category: 'court' },
  { id: 'lv018', word: 'injunction', phonetic: '/ɪnˈdʒʌŋkʃən/', definition: 'Court order to do or stop something', definitionZh: '要求做或停止某事的法院命令', partOfSpeech: 'noun', example: 'The court issued an injunction.', exampleZh: '法院发出禁令。', category: 'court' },
  { id: 'lv019', word: 'habeas corpus', phonetic: '/ˈheɪbiəs ˈkɔːrpəs/', definition: 'Right to challenge unlawful detention', definitionZh: '质疑非法拘留的权利', partOfSpeech: 'noun', example: 'The lawyer filed a habeas corpus petition.', exampleZh: '律师提交了人身保护令申请。', category: 'constitutional law' },
  { id: 'lv020', word: 'amicus curiae', phonetic: '/əˈmaɪkəs kjuːˈriːaɪ/', definition: 'Friend of the court brief', definitionZh: '法庭之友简报', partOfSpeech: 'noun', example: 'An amicus brief was submitted.', exampleZh: '提交了一份法庭之友简报。', category: 'court' },
  { id: 'lv021', word: 'adjudication', phonetic: '/əˌdʒuːdɪˈkeɪʃən/', definition: 'The act of making a formal judgment', definitionZh: '作出正式判决的行为', partOfSpeech: 'noun', example: 'The adjudication process was fair.', exampleZh: '裁决过程是公正的。', category: 'court' },
  { id: 'lv022', word: 'due process', phonetic: '/djuː ˈprɒsɛs/', definition: 'Fair treatment through the legal system', definitionZh: '通过法律体系的公平对待', partOfSpeech: 'noun', example: 'Every citizen is entitled to due process.', exampleZh: '每个公民都有权获得正当程序。', category: 'constitutional law' },
  { id: 'lv023', word: 'fiduciary', phonetic: '/fɪˈdjuːʃiɛri/', definition: 'Holding trust for another', definitionZh: '为他人持有信托', partOfSpeech: 'adjective', example: 'The trustee has fiduciary duties.', exampleZh: '受托人有信托义务。', category: 'trust law' },
  { id: 'lv024', word: 'habeas corpus', phonetic: '/ˈheɪbiəs ˈkɔːrpəs/', definition: 'Writ to produce a detained person', definitionZh: '要求释放被拘留者的令状', partOfSpeech: 'noun', example: 'Habeas corpus protects against unlawful imprisonment.', exampleZh: '人身保护令保护免受非法监禁。', category: 'constitutional law' },
  { id: 'lv025', word: 'estoppel', phonetic: '/ɪˈstɒpəl/', definition: 'Prevented from asserting a right', definitionZh: '被阻止主张权利', partOfSpeech: 'noun', example: 'Estoppel prevents contradictory claims.', exampleZh: '禁止反言防止矛盾的主张。', category: 'evidence' },
  { id: 'lv026', word: 'voir dire', phonetic: '/vwɑːr ˈdɪr/', definition: 'Jury selection process', definitionZh: '陪审团遴选过程', partOfSpeech: 'noun', example: 'The voir dire lasted three days.', exampleZh: '陪审团遴选持续了三天。', category: 'court' },
  { id: 'lv027', word: 'mens rea', phonetic: '/mɛnz ˈriːə/', definition: 'Guilty mind in criminal law', definitionZh: '刑法中的犯罪心理', partOfSpeech: 'noun', example: 'Mens rea is required for most crimes.', exampleZh: '大多数犯罪都需要犯罪心理。', category: 'criminal law' },
  { id: 'lv028', word: 'actus reus', phonetic: '/ˈæktəs ˈriːəs/', definition: 'Guilty act in criminal law', definitionZh: '刑法中的犯罪行为', partOfSpeech: 'noun', example: 'The actus reus was clearly established.', exampleZh: '犯罪行为已明确确定。', category: 'criminal law' },
  { id: 'lv029', word: 'pro bono', phonetic: '/proʊ ˈboʊnoʊ/', definition: 'Free legal work', definitionZh: '免费法律工作', partOfSpeech: 'adjective', example: 'The lawyer took the case pro bono.', exampleZh: '律师免费接了这个案子。', category: 'legal practice' },
  { id: 'lv030', word: 'habeas corpus', phonetic: '/ˈheɪbiəs ˈkɔːrpəs/', definition: 'Legal remedy against unlawful detention', definitionZh: '对抗非法拘留的法律救济', partOfSpeech: 'noun', example: 'The writ of habeas corpus is fundamental.', exampleZh: '人身保护令是根本性的。', category: 'constitutional law' },
];
