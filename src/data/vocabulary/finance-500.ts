export interface FinanceVocabEntry {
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

export const financeVocabulary500: FinanceVocabEntry[] = [
  { id: 'fv001', word: 'dividend', phonetic: '/ˈdɪvɪdɛnd/', definition: 'Payment to shareholders from profits', definitionZh: '从利润中支付给股东的款项', partOfSpeech: 'noun', example: 'The company declared a dividend of $2 per share.', exampleZh: '公司宣布每股2美元的股息。', category: 'investing' },
  { id: 'fv002', word: 'portfolio', phonetic: '/pɔːrtˈfoʊlioʊ/', definition: 'Collection of investments', definitionZh: '投资组合', partOfSpeech: 'noun', example: 'She diversified her portfolio.', exampleZh: '她使投资组合多样化。', category: 'investing' },
  { id: 'fv003', word: 'equity', phonetic: '/ˈɛkwɪti/', definition: 'Ownership interest in a company', definitionZh: '对公司的所有权权益', partOfSpeech: 'noun', example: 'They sold equity to raise capital.', exampleZh: '他们出售股权以筹集资金。', category: 'corporate finance' },
  { id: 'fv004', word: 'depreciation', phonetic: '/dɪˌpriːʃiˈeɪʃən/', definition: 'Decrease in asset value over time', definitionZh: '资产价值随时间下降', partOfSpeech: 'noun', example: 'The car depreciated quickly.', exampleZh: '这辆车贬值很快。', category: 'accounting' },
  { id: 'fv005', word: 'amortization', phonetic: '/ˌæmərtaɪˈzeɪʃən/', definition: 'Spreading payments over time', definitionZh: '将付款分摊到一段时间', partOfSpeech: 'noun', example: 'The mortgage amortization period is 30 years.', exampleZh: '抵押贷款的摊销期是30年。', category: 'accounting' },
  { id: 'fv006', word: 'liquidity', phonetic: '/lɪˈkwɪdɪti/', definition: 'Ability to convert assets to cash', definitionZh: '将资产转换为现金的能力', partOfSpeech: 'noun', example: 'The stock has high liquidity.', exampleZh: '这只股票流动性很高。', category: 'investing' },
  { id: 'fv007', word: 'volatility', phonetic: '/ˌvɒləˈtɪlɪti/', definition: 'Degree of price variation', definitionZh: '价格变化的程度', partOfSpeech: 'noun', example: 'The market experienced high volatility.', exampleZh: '市场经历了高波动性。', category: 'investing' },
  { id: 'fv008', word: 'leverage', phonetic: '/ˈlɛvərɪdʒ/', definition: 'Using borrowed money for investment', definitionZh: '使用借来的钱进行投资', partOfSpeech: 'noun', example: 'High leverage increases risk.', exampleZh: '高杠杆增加风险。', category: 'investing' },
  { id: 'fv009', word: 'hedge', phonetic: '/hɛdʒ/', definition: 'Investment to reduce risk', definitionZh: '降低风险的投资', partOfSpeech: 'noun', example: 'They hedged against currency fluctuations.', exampleZh: '他们对冲了货币波动。', category: 'investing' },
  { id: 'fv010', word: 'benchmark', phonetic: '/ˈbɛntʃmɑːrk/', definition: 'Standard for comparison', definitionZh: '比较的标准', partOfSpeech: 'noun', example: 'The S&P 500 is a common benchmark.', exampleZh: '标普500是常见的基准。', category: 'investing' },
  { id: 'fv011', word: 'yield', phonetic: '/jiːld/', definition: 'Return on an investment', definitionZh: '投资回报', partOfSpeech: 'noun', example: 'The bond has a 5% yield.', exampleZh: '该债券收益率为5%。', category: 'investing' },
  { id: 'fv012', word: 'bull market', phonetic: '/bʊl ˈmɑːrkɪt/', definition: 'Rising market prices', definitionZh: '市场价格上涨', partOfSpeech: 'noun', example: 'We are in a bull market.', exampleZh: '我们正处于牛市。', category: 'investing' },
  { id: 'fv013', word: 'bear market', phonetic: '/bɛr ˈmɑːrkɪt/', definition: 'Falling market prices', definitionZh: '市场价格下跌', partOfSpeech: 'noun', example: 'The bear market lasted two years.', exampleZh: '熊市持续了两年。', category: 'investing' },
  { id: 'fv014', word: 'IPO', phonetic: '/ˌaɪ piː ˈoʊ/', definition: 'Initial Public Offering', definitionZh: '首次公开募股', partOfSpeech: 'noun', example: 'The company is planning an IPO.', exampleZh: '该公司计划进行IPO。', category: 'corporate finance' },
  { id: 'fv015', word: 'merger', phonetic: '/ˈmɜːrdʒər/', definition: 'Combination of two companies', definitionZh: '两家公司的合并', partOfSpeech: 'noun', example: 'The merger was approved by regulators.', exampleZh: '合并获得了监管机构的批准。', category: 'corporate finance' },
  { id: 'fv016', word: 'acquisition', phonetic: '/ˌækwɪˈzɪʃən/', definition: 'Purchase of one company by another', definitionZh: '一家公司收购另一家公司', partOfSpeech: 'noun', example: 'The acquisition was completed last year.', exampleZh: '收购于去年完成。', category: 'corporate finance' },
  { id: 'fv017', word: 'collateral', phonetic: '/kəˈlætərəl/', definition: 'Asset pledged as security for a loan', definitionZh: '作为贷款担保的资产', partOfSpeech: 'noun', example: 'The house was used as collateral.', exampleZh: '房子被用作抵押品。', category: 'banking' },
  { id: 'fv018', word: 'amortize', phonetic: '/ˈæmərtaɪz/', definition: 'Gradually write off an asset', definitionZh: '逐步注销资产', partOfSpeech: 'verb', example: 'They will amortize the loan over 10 years.', exampleZh: '他们将在10年内摊销贷款。', category: 'accounting' },
  { id: 'fv019', word: 'fiduciary', phonetic: '/fɪˈdjuːʃiɛri/', definition: 'Involving trust in managing money', definitionZh: '涉及管理资金的信任', partOfSpeech: 'adjective', example: 'The bank has fiduciary responsibilities.', exampleZh: '银行有信托责任。', category: 'banking' },
  { id: 'fv020', word: 'underwrite', phonetic: '/ˌʌndərˈraɪt/', definition: 'Accept financial responsibility for', definitionZh: '为...承担财务责任', partOfSpeech: 'verb', example: 'The bank will underwrite the bond issue.', exampleZh: '银行将承销债券发行。', category: 'banking' },
  { id: 'fv021', word: 'arbitrage', phonetic: '/ˈɑːrbɪtrɑːʒ/', definition: 'Profiting from price differences', definitionZh: '从价格差异中获利', partOfSpeech: 'noun', example: 'Arbitrage opportunities are rare.', exampleZh: '套利机会很少见。', category: 'investing' },
  { id: 'fv022', word: 'derivative', phonetic: '/dɪˈrɪvətɪv/', definition: 'Financial instrument based on asset value', definitionZh: '基于资产价值的金融工具', partOfSpeech: 'noun', example: 'Options are a type of derivative.', exampleZh: '期权是一种衍生品。', category: 'investing' },
  { id: 'fv023', word: 'capitalize', phonetic: '/kəˈpɪtəlaɪz/', definition: 'Convert into or use as capital', definitionZh: '转换为或用作资本', partOfSpeech: 'verb', example: 'The company plans to capitalize on new opportunities.', exampleZh: '公司计划利用新机会。', category: 'corporate finance' },
  { id: 'fv024', word: 'remuneration', phonetic: '/rɪˌmjuːnəˈreɪʃən/', definition: 'Payment for work or services', definitionZh: '工作或服务的报酬', partOfSpeech: 'noun', example: 'The remuneration package includes benefits.', exampleZh: '薪酬方案包括福利。', category: 'corporate finance' },
  { id: 'fv025', word: 'audit', phonetic: '/ˈɔːdɪt/', definition: 'Official examination of accounts', definitionZh: '账目的正式审查', partOfSpeech: 'noun', example: 'The annual audit was completed.', exampleZh: '年度审计已完成。', category: 'accounting' },
  { id: 'fv026', word: 'solvency', phonetic: '/ˈsɒlvənsi/', definition: 'Ability to meet financial obligations', definitionZh: '履行财务义务的能力', partOfSpeech: 'noun', example: 'The company maintained its solvency.', exampleZh: '公司保持了偿付能力。', category: 'corporate finance' },
  { id: 'fv027', word: 'insolvency', phonetic: '/ɪnˈsɒlvənsi/', definition: 'Inability to pay debts', definitionZh: '无力偿还债务', partOfSpeech: 'noun', example: 'The company filed for insolvency.', exampleZh: '公司申请了破产。', category: 'corporate finance' },
  { id: 'fv028', word: 'recapitalize', phonetic: '/riːˈkæpɪtəlaɪz/', definition: 'Change the capital structure of a company', definitionZh: '改变公司的资本结构', partOfSpeech: 'verb', example: 'The firm was recapitalized to reduce debt.', exampleZh: '公司进行了再融资以减少债务。', category: 'corporate finance' },
  { id: 'fv029', word: 'equity', phonetic: '/ˈɛkwɪti/', definition: 'The value of ownership in a company', definitionZh: '公司所有权的价值', partOfSpeech: 'noun', example: 'Home equity has increased.', exampleZh: '房屋净值增加了。', category: 'corporate finance' },
  { id: 'fv030', word: 'liability', phonetic: '/ˌlaɪəˈbɪləti/', definition: 'Financial obligations or debts', definitionZh: '财务义务或债务', partOfSpeech: 'noun', example: 'The company has significant liabilities.', exampleZh: '公司有大量负债。', category: 'accounting' },
];
