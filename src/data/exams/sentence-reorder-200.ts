export interface SentenceReorder {
  id: string;
  words: string[];
  correct: string;
  level: string;
}

// 已移除 193 条 "This is sentence number N." 的占位数据（sr008-sr200），仅保留真实题目。
export const sentenceReorder200: SentenceReorder[] = [
  {id:'sr001',words:["The","cat","sat","on","the","mat"],correct:'The cat sat on the mat.',level:'elementary'},
  {id:'sr002',words:["She","is","reading","a","book"],correct:'She is reading a book.',level:'elementary'},
  {id:'sr003',words:["We","went","to","the","park","yesterday"],correct:'We went to the park yesterday.',level:'elementary'},
  {id:'sr004',words:["He","can","speak","three","languages"],correct:'He can speak three languages.',level:'junior'},
  {id:'sr005',words:["The","students","are","studying","for","the","exam"],correct:'The students are studying for the exam.',level:'junior'},
  {id:'sr006',words:["Artificial","intelligence","is","transforming","modern","society"],correct:'Artificial intelligence is transforming modern society.',level:'senior'},
  {id:'sr007',words:["The","government","has","implemented","new","policies"],correct:'The government has implemented new policies.',level:'senior'},
];
