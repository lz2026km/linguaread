import type { CourseUnit } from '../../../types';

export const digitalEconomyUnits: CourseUnit[] = [
  {
    id: 'de-001',
    title: 'Cryptocurrency Fundamentals',
    titleZh: '加密货币基础',
    contentEn: `# Cryptocurrency Fundamentals

## Learning Objectives
1. Define cryptocurrency and explain its basic concepts.
2. Describe how blockchain enables cryptocurrencies.
3. Explain key mechanisms: mining, wallets, and consensus.
4. Discuss major cryptocurrencies and their characteristics.
5. Evaluate the opportunities and risks of crypto assets.

## What Cryptocurrency Is

Cryptocurrency is a digital or virtual currency secured by cryptography and typically built on decentralized networks. Unlike traditional currencies issued by central banks, most cryptocurrencies operate without central authority, using distributed ledger technology to record transactions.

Cryptocurrencies emerged from a desire for digital cash that did not depend on trusted intermediaries. The 2008 Bitcoin white paper by the pseudonymous Satoshi Nakamoto introduced a practical solution, and the first Bitcoin block was mined in 2009. Since then, thousands of cryptocurrencies have been created.

## How Blockchain Works

Blockchain is the foundational technology for most cryptocurrencies. It is a distributed ledger that records transactions across many computers in such a way that records cannot be altered retroactively without altering all subsequent blocks and gaining consensus of the network.

Each block contains a batch of transactions, a timestamp, and a reference to the previous block's cryptographic hash. The chain structure makes tampering evident: changing one block would require changing all subsequent blocks across the majority of the network.

## Wallets and Keys

Cryptocurrency users hold digital wallets that contain cryptographic keys. Public keys generate addresses that others use to send funds; private keys authorize transactions. Wallets can be hot (connected to internet) or cold (offline for security).

The security model relies on key management. Losing a private key typically means losing access to funds; stolen keys allow theft. Hardware wallets, multisignature schemes, and careful operational security are common best practices.

## Mining and Consensus

In proof-of-work systems like Bitcoin, mining is the process of validating transactions and creating new blocks. Miners compete to solve computational puzzles; the first to find a solution broadcasts the new block and receives newly minted coins plus transaction fees. The process secures the network through economic incentives and energy expenditure.

Proof-of-stake systems, used by Ethereum since 2022, replace mining with staking. Validators lock up coins as collateral and are selected to create blocks; misbehavior results in losing the stake. Proof-of-stake is more energy-efficient but introduces different security considerations.

## Major Cryptocurrencies

Bitcoin, the first and largest cryptocurrency, is designed as a store of value and digital cash. Its fixed supply of 21 million coins and decentralized network distinguish it. Ethereum introduced smart contracts, programmable agreements that execute automatically, expanding blockchain's use cases.

Other significant cryptocurrencies include stablecoins, pegged to traditional assets to reduce volatility; privacy coins, focused on transaction anonymity; and layer-2 solutions, which scale base-layer blockchains. Each addresses different needs.

## Stablecoins

Stablecoins aim to maintain stable value, often pegged to the US dollar. They facilitate trading, payments, and transfers across blockchains without the volatility of Bitcoin or Ethereum. Stablecoins are backed by reserves, algorithms, or collateral.

The stablecoin market grew rapidly, with US-dollar stablecoins handling trillions in transactions. Risks include reserve management, regulatory uncertainty, and systemic importance. Proper regulation and transparency are active policy questions.

## DeFi and Smart Contracts

Decentralized finance (DeFi) uses smart contracts to recreate financial services without traditional intermediaries. Lending, borrowing, trading, and insurance operate through code on blockchains. DeFi offers permissionless access but exposes users to smart contract bugs, market volatility, and regulatory uncertainty.

## NFTs and Digital Assets

Non-fungible tokens (NFTs) represent unique digital assets, often art or collectibles, on blockchains. They enabled new models for digital ownership and creator monetization, though speculative mania and crashes followed initial enthusiasm.

## Risks and Concerns

Cryptocurrencies carry significant risks. Volatility can produce large gains or losses. Security incidents, including exchange hacks and smart contract exploits, have caused billions in losses. Scams, fraud, and market manipulation remain common.

Regulatory uncertainty affects cryptocurrencies' legal status and treatment. Environmental concerns about proof-of-work mining are significant, though proof-of-stake reduces energy use.

## Use Cases

Beyond speculation, cryptocurrencies offer real utility. Cross-border payments can be faster and cheaper than traditional systems. Financial services reach unbanked populations. Programmable money enables new business models. Decentralized applications resist censorship and single points of failure.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| Bitcoin | /ˈbɪtkɔɪn/ | First decentralized cryptocurrency | Bitcoin pioneered the space. |
| blockchain | /ˈblɒktʃeɪn/ | Distributed ledger technology | Blockchain records transactions. |
| consensus | /kənˈsɛnsəs/ | Agreement among network participants | Consensus secures the network. |
| crypto | /ˈkrɪptəʊ/ | Short for cryptocurrency or cryptography | Crypto markets are volatile. |
| decentralization | /ˌdiːsɛntrəlaɪˈzeɪʃn/ | Distribution of authority | Decentralization is a core principle. |
| DeFi | /diːˈfaɪ/ | Decentralized finance | DeFi recreates financial services. |
| Ethereum | /ɪˈθiːriəm/ | Smart contract platform | Ethereum enables dApps. |
| hash | /hæʃ/ | Cryptographic fingerprint | Hashes link blocks. |
| mining | /ˈmaɪnɪŋ/ | Process of creating blocks | Mining secures proof-of-work. |
| NFT | /ˌɛn ɛf ˈtiː/ | Non-fungible token | NFTs represent unique assets. |
| private key | /ˈpraɪvət/ | Secret key controlling funds | Private keys authorize transactions. |
| proof-of-stake | /pruːf əv steɪk/ | Consensus by staking collateral | Proof-of-stake is energy-efficient. |
| proof-of-work | /pruːf əv wɜːk/ | Consensus by computational work | Proof-of-work secures Bitcoin. |
| smart contract | /smɑːt/ | Self-executing code on blockchain | Smart contracts enable DeFi. |
| stablecoin | /ˈsteɪblkɔɪn/ | Cryptocurrency pegged to an asset | Stablecoins reduce volatility. |
| wallet | /ˈwɒlɪt/ | Software or hardware holding keys | Wallets manage cryptocurrency. |

## Grammar Focus

### 1. Passive Voice for Crypto Processes
- *Transactions are recorded on the blockchain.*
- *Coins are minted through mining.*
- *Smart contracts are executed automatically.*

### 2. Conditional Structures
- *If the network reaches consensus, transactions confirm.*
- *Were a private key lost, funds would be inaccessible.*
- *Should volatility rise, investors face losses.*

### 3. Comparative Forms
- *Bitcoin is more established than newer cryptocurrencies.*
- *Proof-of-stake is more energy-efficient than proof-of-work.*
- *Stablecoins are less volatile than Bitcoin.*

### 4. Purpose Clauses
- *Mining exists to secure the network.*
- *Smart contracts execute to enforce agreements.*
- *Stablecoins are designed to maintain value.*

## Practice Exercises

**1.** Define cryptocurrency.
*Answer: A digital currency secured by cryptography, typically on decentralized networks.*

**2.** Name the first cryptocurrency.
*Answer: Bitcoin.*

**3.** Convert to passive: "Miners validate transactions."
*Answer: Transactions are validated by miners.*

**4.** What is a private key?
*Answer: A secret cryptographic key authorizing transactions.*

**5.** Identify the consensus: staking-based.
*Answer: Proof-of-stake.*

**6.** Convert to conditional: "Miners secure the network."
*Answer: If miners compete, the network is secured.*

**7.** Name a stablecoin type.
*Answer: USDC, USDT, or DAI (any example).*

**8.** What is DeFi?
*Answer: Decentralized finance using smart contracts.*

**9.** Convert to comparative: "Proof-of-work uses energy. Proof-of-stake is efficient."
*Answer: "Proof-of-stake is more energy-efficient than proof-of-work."*

**10.** Why is key management important?
*Answer: Lost or stolen keys mean lost or stolen funds.*

**11.** What does an NFT represent?
*Answer: A unique digital asset.*

**12.** Identify a risk: exchange hacks.
*Answer: A major crypto risk.*

**13.** Convert to purpose clause: "Mining secures the network."
*Answer: "Mining exists to secure the network."*

**14.** What is a smart contract?
*Answer: Self-executing code on a blockchain.*

**15.** Name a cross-border payment benefit.
*Answer: Faster and cheaper than traditional systems.*

## Cultural Notes
1. Cryptocurrency adoption varies by region and culture.
2. Some communities embrace crypto for financial inclusion; others fear risks.
3. Cultural attitudes toward money and trust shape adoption.
4. Regulatory approaches differ across jurisdictions.

## Key Phrases
1. *Crypto runs on decentralized networks.*
2. *Consensus secures the chain.*
3. *Private keys control funds.*
4. *Volatility creates risk.*
5. *Regulation is evolving.*
6. *Stablecoins bridge to traditional finance.*
8. *Use cases are emerging.*
7. *Energy use is a concern.*

## Real-World Application

Maria, a small business owner in Argentina, faces inflation and currency controls. She uses USDC, a US-dollar stablecoin, to receive payments from international clients, holding value in dollars without needing US bank accounts. She converts to pesos for local expenses as needed. Crypto enables her business to operate across borders despite financial system constraints.

## Summary

Cryptocurrency represents a new form of money built on decentralized networks. Understanding blockchain, wallets, consensus mechanisms, and major cryptocurrencies equips you to navigate this dynamic space. The next unit explores broader blockchain applications.`,
    contentZh: `# 加密货币基础

## 学习目标
1. 定义加密货币并解释其基本概念。
2. 描述区块链如何实现加密货币。
3. 解释关键机制：挖矿、钱包和共识。
4. 讨论主要加密货币及其特征。
5. 评估加密资产的机会和风险。

## 什么是加密货币

加密货币是由密码学保护的数字或虚拟货币，通常建立在去中心化网络上。

## 区块链如何工作

区块链是大多数加密货币的基础技术。

## 钱包和密钥

加密货币用户持有包含加密密钥的数字钱包。

## 挖矿和共识

在工作量证明系统中，挖矿是验证交易和创建新块的过程。

## 主要加密货币

比特币是第一个也是最大的加密货币。

## 稳定币

稳定币旨在维持稳定价值。

## DeFi和智能合约

去中心化金融（DeFi）使用智能合约在没有传统中介的情况下重新创建金融服务。

## NFT和数字资产

非同质化代币（NFT）在区块链上代表独特的数字资产。

## 风险和担忧

加密货币带来重大风险。

## 用例

除了投机之外，加密货币还提供真正的实用性。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| Bitcoin 比特币 | /ˈbɪtkɔɪn/ | 第一个去中心化加密货币 | 比特币开创了这个领域。 |
| blockchain 区块链 | /ˈblɒktʃeɪn/ | 分布式账本技术 | 区块链记录交易。 |
| consensus 共识 | /kənˈsɛnsəs/ | 网络参与者之间的协议 | 共识保护网络。 |
| crypto 加密 | /ˈkrɪptəʊ/ | 加密货币或密码学的简写 | 加密市场波动。 |
| decentralization 去中心化 | /ˌdiːsɛntrəlaɪˈzeɪʃn/ | 权力的分配 | 去中心化是核心原则。 |
| DeFi 去中心化金融 | /diːˈfaɪ/ | 去中心化金融 | DeFi重新创建金融服务。 |
| Ethereum 以太坊 | /ɪˈθiːriəm/ | 智能合约平台 | 以太坊实现dApps。 |
| mining 挖矿 | /ˈmaɪnɪŋ/ | 创建块的过程 | 挖矿保护工作量证明。 |
| NFT 非同质化代币 | /ɛn ɛf tiː/ | 非同质化代币 | NFT代表独特资产。 |
| private key 私钥 | /ˈpraɪvət/ | 控制资金的密钥 | 私钥授权交易。 |
| proof-of-stake 权益证明 | /pruːf əv/ | 通过抵押进行共识 | 权益证明节能。 |
| proof-of-work 工作量证明 | /pruːf əv/ | 通过计算工作进行共识 | 工作量证明保护比特币。 |
| smart contract 智能合约 | /smɑːt/ | 区块链上的自执行代码 | 智能合约实现DeFi。 |
| stablecoin 稳定币 | /ˈsteɪblkɔɪn/ | 锚定资产的加密货币 | 稳定币减少波动。 |
| wallet 钱包 | /ˈwɒlɪt/ | 持有密钥的软件或硬件 | 钱包管理加密货币。 |

## 语法重点

### 1. 加密过程被动
- *交易记录在区块链上。*
- *硬币通过挖矿铸造。*

## 2. 条件结构
- *如果网络达成共识，交易确认。*
- *如果私钥丢失，资金将无法访问。*

## 3. 比较形式
- *比特币比更新的加密货币更成熟。*
- *ETH比BTC更环保。*

## 4. 目的从句
- *挖矿存在以保护网络。*
- *智能合约执行以强制执行协议。*

## 练习题

**1.** 定义加密货币。
*答案：由密码学保护的数字货币，通常在去中心化网络上。*

**2.** 说第一种加密货币。
*答案：比特币。*

**3.** 改写为被动。
*答案：交易由矿工验证。*

**4.** 什么是私钥？
*答案：授权交易的秘密加密密钥。*

**5.** 识别共识：基于权益。
*答案：权益证明。*

**6.** 转换为条件句。
*答案：如果矿工竞争，网络就得到保护。*

**7.** 说一种稳定币类型。
*答案：USDC。*

**8.** 什么是DeFi？
*答案：使用智能合约的去中心化金融。*

**9.** 转换为比较句。
*答案："权益证明比工作量证明更节能。"*

**10.** 为什么密钥管理很重要？
*答案：丢失或被盗的密钥意味着丢失或被盗的资金。*

**11.** NFT代表什么？
*答案：独特的数字资产。*

**12.** 识别风险：交易所黑客攻击。
*答案：一个主要的加密风险。*

**13.** 转换为目的从句。
*答案："挖矿存在以保护网络。"*

**14.** 什么是智能合约？
*答案：区块链上的自执行代码。*

**15.** 说一种跨境支付好处。
*答案：比传统系统更快更便宜。*

## 文化注释
1. 加密货币的采用因地区和文化而异。
2. 一些社区为金融包容性而拥抱加密货币；其他社区则担心风险。
3. 对金钱和信任的文化态度塑造采用。
4. 不同司法管辖区的监管方法不同。

## 关键短语
1. *加密货币在去中心化网络上运行。*
2. *共识保护链。*
3. *私钥控制资金。*
4. *波动性创造风险。*
5. *监管正在发展。*
6. *稳定币桥接到传统金融。*
7. *用例正在出现。*
8. *能源使用是一个问题。*

## 现实应用

Maria是阿根廷的小企业主，面临通货膨胀和货币管制。她使用USDC（美元稳定币）从国际客户那里接收付款，无需美国银行账户即可持有美元价值。

## 总结

加密货币代表建立在去中心化网络上的新型货币。下一单元探讨更广泛的区块链应用。`,
    wordCount: 1620
  },
  {
    id: 'de-002',
    title: 'Blockchain Applications Beyond Crypto',
    titleZh: '区块链超越加密的应用',
    contentEn: `# Blockchain Applications Beyond Crypto

## Learning Objectives
1. Identify major blockchain applications beyond cryptocurrency.
2. Explain how blockchain enables supply chain transparency.
3. Describe blockchain uses in finance, healthcare, and government.
4. Discuss enterprise blockchain and consortium models.
5. Evaluate the maturity and impact of blockchain applications.

## Beyond Digital Money

While cryptocurrency popularized blockchain, the underlying technology has wider applications. Blockchain's properties of decentralization, immutability, and transparency offer value in many contexts where trust, traceability, and coordination are needed.

Enterprise and government interest has driven substantial investment in blockchain applications. Yet adoption has been slower than initial hype suggested. Understanding realistic use cases helps separate genuine value from speculation.

## Supply Chain Traceability

Supply chain traceability is among the most promising blockchain applications. Products, components, and materials can be tracked from origin through processing to delivery. Each step records a transaction on a shared ledger, creating a verifiable history.

Benefits include proving authenticity (preventing counterfeits), ensuring compliance with standards (organic, fair trade), and rapid response to contamination. Examples include tracking diamonds to prevent conflict stones, verifying coffee origins, and tracing pharmaceuticals to combat counterfeits.

## Financial Services Beyond Cryptocurrency

Blockchain enables financial services beyond speculation. Cross-border payments settle faster and cheaper than traditional systems. Trade finance uses smart contracts to automate letters of credit. Securities settlement moves to near-instant. Decentralized finance recreates banking services on blockchains.

Central banks are exploring central bank digital currencies (CBDCs), some using blockchain or distributed ledger technology. China's digital yuan pilots millions of users; the Bahamas launched the Sand Dollar. CBDCs combine monetary policy control with digital payment efficiency.

## Healthcare Records

Healthcare blockchain applications focus on secure, interoperable record sharing. Patients could control access to their records; providers see complete histories; researchers access anonymized data. Blockchain ensures records are tamper-evident and that consent is enforced cryptographically.

Pilot projects address consent management, drug supply chain integrity, and clinical trial data. Privacy and regulatory compliance are essential considerations.

## Identity and Credentials

Digital identity is a major blockchain use case. Self-sovereign identity lets individuals control their credentials without depending on central authorities. Users store verified claims (driver's license, diploma, vaccination record) in digital wallets and share them when needed.

Blockchain verifies the issuer's signature and prevents forgery. Refugees, undocumented individuals, and those lacking traditional IDs gain from portable digital identity. Privacy-preserving designs minimize data exposure.

## Government and Public Sector

Government applications include land registries, voting, and public records. Blockchain-based land registries in Georgia and Sweden demonstrate reduced fraud and faster transactions. Voting systems using blockchain aim to improve transparency, though security and accessibility concerns remain significant.

Public procurement and benefit distribution can use blockchain to reduce corruption. Smart contracts automate compliance. Citizen engagement improves when records are transparent.

## Enterprise Blockchains

Public blockchains like Bitcoin and Ethereum are open to anyone. Enterprise blockchains are permissioned networks with known participants. They offer privacy, performance, and governance suited to business needs.

Hyperledger Fabric, R3 Corda, and Quorum are enterprise blockchain platforms. They enable shared ledgers among known parties, often with confidential transactions visible only to relevant participants. Enterprise use cases include interbank settlement, supply chain collaboration, and consortium identity.

## Decentralized Autonomous Organizations

Decentralized autonomous organizations (DAOs) coordinate through smart contracts and token-based voting. Members propose and vote on actions, with execution automated by code. DAOs govern DeFi protocols, investment funds, and even some companies.

DAOs experiment with new organizational forms but face challenges: governance attacks, voter apathy, and legal uncertainty. They are an evolving frontier.

## Non-Fungible Tokens for Real Assets

Beyond art and collectibles, NFTs can represent real-world assets. Real estate, intellectual property, securities, and supply chain items can be tokenized, enabling fractional ownership, easier transfer, and new financial products.

Tokenization promises liquidity and efficiency but raises regulatory questions. Securities laws apply when tokens represent ownership in real assets.

## Limitations and Challenges

Blockchain applications face real challenges. Scalability limits throughput; many networks process far fewer transactions than traditional systems. Energy consumption is significant for proof-of-work chains. Privacy is harder than it appears; transparent ledgers conflict with confidential needs.

Regulation is uncertain. Many applications require legal frameworks that do not yet exist. Coordination among stakeholders is hard. The technology is often proposed as solution before problems are clearly understood.

## The State of Adoption

Despite years of development, blockchain adoption outside crypto remains modest. Pilot projects proliferate but few scale to production. Reasons include integration challenges, regulatory uncertainty, unclear ROI, and competition from conventional solutions.

Success stories exist. Trade finance, supply chain tracking, and some CBDCs have moved beyond pilot. Yet blockchain remains a niche technology in most sectors, finding specific problems where its properties matter.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| audit | /ˈɔːdɪt/ | Verification of records | Audit trails ensure compliance. |
| blockchain | /ˈblɒktʃeɪn/ | Distributed ledger technology | Blockchain enables trust. |
| CBDC | /ˌsiː biː diː ˈsiː/ | Central bank digital currency | CBDCs combine control with efficiency. |
| DAO | /daʊ/ | Decentralized autonomous organization | DAOs coordinate via smart contracts. |
| enterprise | /ˈɛntəpraɪz/ | Business-level application | Enterprise blockchains serve businesses. |
| immutable | /ɪˈmjuːtəbl/ | Cannot be changed | Records are immutable. |
| identity | /aɪˈdɛntəti/ | Who someone is | Identity underpins many services. |
| interbank | /ˈɪntəbæŋk/ | Between banks | Interbank settlement uses blockchain. |
| ledger | /ˈlɛdʒə/ | Record of transactions | Ledgers are shared. |
| provenance | /ˈprɒvənəns/ | Origin and history | Provenance is verified. |
| supply chain | /səˈplaɪ/ | Network from raw material to product | Supply chains benefit from tracking. |
| tokenization | /ˌtəʊkənaɪˈzeɪʃn/ | Representing assets as tokens | Tokenization enables fractional ownership. |
| traceability | /ˌtreɪsəˈbɪləti/ | Ability to track history | Traceability prevents counterfeits. |
| transparency | /trænsˈpærənsi/ | Openness | Transparency builds trust. |

## Grammar Focus

### 1. Passive Voice for Blockchain Processes
- *Records are stored immutably on the ledger.*
- *Transactions are validated by the network.*
- *Tokens are issued by smart contracts.*

### 2. Conditional Structures
- *If records are immutable, fraud is reduced.*
- *Were the network private, confidentiality improves.*
- *Should regulations clarify, adoption would accelerate.*

### 3. Comparative Forms
- *Public chains are more open than enterprise chains.*
- *Blockchain is more transparent than traditional databases.*
- *CBDCs combine more control than cryptocurrencies.*

### 4. Purpose Clauses
- *Blockchains are used to verify provenance.*
- *Tokens are designed to represent ownership.*
- *Smart contracts execute to automate processes.*

## Practice Exercises

**1.** Name a non-crypto blockchain application.
*Answer: Supply chain traceability.*

**2.** What is a CBDC?
*Answer: Central bank digital currency.*

**3.** Convert to passive: "The system records transactions."
*Answer: Transactions are recorded by the system.*

**4.** Identify the benefit: tracking product origin.
*Answer: Provenance.*

**5.** Name an enterprise blockchain platform.
*Answer: Hyperledger Fabric (or R3 Corda, Quorum).*

**6.** Convert to conditional: "Immutability prevents fraud."
*Answer: If records are immutable, fraud is prevented.*

**7.** What is a DAO?
*Answer: Decentralized autonomous organization coordinating via smart contracts.*

**8.** Why is identity a major use case?
*Answer: It underpins many services.*

**9.** Convert to comparative: "Public is open. Enterprise is restricted."
*Answer: "Public chains are more open than enterprise chains."*

**10.** Name a limitation of blockchain.
*Answer: Scalability (or energy, privacy).*

**11.** What is tokenization?
*Answer: Representing assets as tokens.*

**12.** Identify the application: verifying diamond origins.
*Answer: Supply chain traceability.*

**13.** Convert to purpose clause: "Blockchain verifies provenance."
*Answer: "Blockchains are used to verify provenance."*

**14.** Why is adoption modest outside crypto?
*Answer: Integration, regulation, unclear ROI.*

**15.** Describe a successful blockchain use case.
*Answer: Trade finance or CBDC pilots.*

## Cultural Notes
1. Cultural attitudes toward digital identity vary.
2. Trust in government differs, affecting blockchain adoption.
3. Some cultures prioritize privacy; others value transparency.
4. Indigenous communities apply blockchain to land rights.

## Key Phrases
1. *Blockchain enables trust.*
2. *Immutability is core.*
3. *Enterprise blockchains serve businesses.*
4. *CBDCs combine control with efficiency.*
5. *Identity is foundational.*
6. *Adoption has been slow.*
7. *Use cases are emerging.*
8. *Regulation shapes adoption.*

## Real-World Application

A coffee importer uses blockchain to verify bean origins. Farmers, cooperatives, processors, and importers each record actions on a shared ledger. Consumers scan QR codes to see the coffee's journey from farm to cup, including certifications and prices paid at each step. Farmers receive better prices for verified beans, and consumers trust the authenticity of premium labels.

## Summary

Blockchain applications extend into supply chain, finance, healthcare, identity, and government. While adoption has been slower than hype suggested, targeted use cases where blockchain's properties matter are growing. The next unit explores NFTs and digital assets in more depth.`,
    contentZh: `# 区块链超越加密的应用

## 学习目标
1. 识别超越加密货币的主要区块链应用。
2. 解释区块链如何实现供应链透明度。
3. 描述区块链在金融、医疗保健和政府中的使用。
4. 讨论企业区块链和联盟模式。
5. 评估区块链应用的成熟度和影响。

## 超越数字货币

虽然加密货币普及了区块链，但底层技术有更广泛的应用。

## 供应链可追溯性

供应链可追溯性是最有前途的区块链应用之一。

## 金融服务的加密货币之外

区块链实现了超越投机的金融服务。

## 医疗保健记录

医疗保健区块链应用专注于安全、可互操作的记录共享。

## 身份和凭证

数字身份是主要的区块链用例。

## 政府和公共部门

政府应用包括土地登记、投票和公共记录。

## 企业区块链

公共区块链如比特币和以太坊对任何人开放。企业区块链是具有已知参与者的许可网络。

## 去中心化自治组织

去中心化自治组织（DAO）通过智能合约和基于代币的投票进行协调。

## 实物资产的非同质化代币

超越艺术和收藏品，NFT可以代表现实世界的资产。

## 局限性和挑战

区块链应用面临真正的挑战。

## 采用现状

尽管经过多年发展，区块链在加密货币之外的采用仍然温和。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| audit 审计 | /ˈɔːdɪt/ | 记录的验证 | 审计跟踪确保合规。 |
| blockchain 区块链 | /ˈblɒktʃeɪn/ | 分布式账本技术 | 区块链实现信任。 |
| CBDC 中央银行数字货币 | /siː biː diː/ | 中央银行数字货币 | CBDC结合控制与效率。 |
| DAO 去中心化自治组织 | /daʊ/ | 去中心化自治组织 | DAO通过智能合约协调。 |
| enterprise 企业 | /ˈɛntəpraɪz/ | 业务级应用 | 企业区块链服务企业。 |
| immutable 不可变的 | /ɪˈmjuːtəbl/ | 不能更改 | 记录是不可变的。 |
| identity 身份 | /aɪˈdɛntəti/ | 某人是谁 | 身份支撑许多服务。 |
| ledger 账本 | /ˈlɛdʒə/ | 交易记录 | 账本是共享的。 |
| provenance 出处 | /ˈprɒvənəns/ | 来源和历史 | 出处经过验证。 |
| supply chain 供应链 | /səˈplaɪ/ | 从原材料到产品的网络 | 供应链受益于跟踪。 |
| tokenization 代币化 | /ˌtəʊkənaɪˈzeɪʃn/ | 将资产表示为代币 | 代币化实现部分所有权。 |
| traceability 可追溯性 | /ˌtreɪsəˈbɪləti/ | 跟踪历史的能力 | 可追溯性防止伪造。 |
| transparency 透明度 | /trænsˈpærənsi/ | 开放性 | 透明度建立信任。 |

## 语法重点

### 1. 区块链过程被动
- *记录不可变地存储在账本上。*
- *交易由网络验证。*

## 2. 条件结构
- *如果记录不可变，欺诈就会减少。*
- *如果网络是私有的，机密性就会提高。*

## 3. 比较形式
- *公共链比企业链更开放。*
- *区块链比传统数据库更透明。*

## 4. 目的从句
- *区块链用于验证出处。*
- *代币被设计为代表所有权。*

## 练习题

**1.** 说一个非加密区块链应用。
*答案：供应链可追溯性。*

**2.** 什么是CBDC？
*答案：中央银行数字货币。*

**3.** 改写为被动。
*答案：交易由系统记录。*

**4.** 识别好处：跟踪产品来源。
*答案：出处。*

**5.** 说一个企业区块链平台。
*答案：Hyperledger Fabric。*

**6.** 转换为条件句。
*答案：如果记录不可变，欺诈就会被阻止。*

**7.** 什么是DAO？
*答案：通过智能合约协调的去中心化自治组织。*

**8.** 为什么身份是主要用例？
*答案：它支撑许多服务。*

**9.** 转换为比较句。
*答案："公共链比企业链更开放。"*

**10.** 说一个区块链的局限性。
*答案：可扩展性。*

**11.** 什么是代币化？
*答案：将资产表示为代币。*

**12.** 识别应用：验证钻石来源。
*答案：供应链可追溯性。*

**13.** 转换为目的从句。
*答案："区块链用于验证出处。"*

**14.** 为什么加密货币之外的采用温和？
*答案：集成、监管、不明确的ROI。*

**15.** 描述一个成功的区块链用例。
*答案：贸易融资或CBDC试点。*

## 文化注释
1. 对数字身份的文化态度因情况而异。
2. 对政府的信任度不同，影响区块链采用。
3. 一些文化优先考虑隐私；其他文化重视透明度。
4. 原住民社区将区块链应用于土地权。

## 关键短语
1. *区块链实现信任。*
2. *不可变性是核心。*
3. *企业区块链服务企业。*
4. *CBDC结合控制与效率。*
5. *身份是基础性的。*
6. *采用一直很慢。*
7. *用例正在出现。*
8. *监管塑造采用。*

## 现实应用

一家咖啡进口商使用区块链验证咖啡豆来源。农民、合作社、加工商和进口商在共享账本上记录行动。

## 总结

区块链应用扩展到供应链、金融、医疗保健、身份和政府。虽然采用速度低于炒作，但区块链属性重要的有针对性的用例正在增长。下一单元更深入地探讨NFT和数字资产。`,
    wordCount: 1580
  },
  {
    id: 'de-003',
    title: 'NFTs and Digital Assets',
    titleZh: 'NFT和数字资产',
    contentEn: `# NFTs and Digital Assets

## Learning Objectives
1. Define NFTs and explain how they work.
2. Describe major NFT use cases and markets.
3. Discuss the evolution of NFT markets.
4. Identify risks and controversies.
5. Evaluate the future of digital assets.

## What NFTs Are

Non-fungible tokens (NFTs) are unique digital tokens recorded on blockchains. Unlike cryptocurrencies where each unit is interchangeable, each NFT has distinct properties and a unique identifier. NFTs can represent ownership of digital art, collectibles, in-game items, real-world assets, and identity credentials.

The ERC-721 and ERC-1155 standards on Ethereum popularized NFTs. Similar standards exist on other chains. NFTs are not the underlying media; they are records of ownership pointing to digital or sometimes physical assets.

## How NFTs Work

NFTs are smart contracts deployed on blockchains that follow token standards. Each token has a unique ID and may include metadata describing the associated asset. Metadata often lives on decentralized storage like IPFS to avoid single points of failure.

Wallets hold NFTs. Users buy, sell, and trade them on marketplaces. Smart contracts can include royalties, paying original creators a percentage of secondary sales. This feature was hailed as a revolution for artists.

## NFT Use Cases

Digital art was the initial breakout use case. Beeple's "Everydays: The First 5000 Days" sold for $69 million at Christie's in 2021. Generative art collections like Art Blocks use algorithms to produce unique pieces on demand.

Collectibles like CryptoPunks and Bored Ape Yacht Club became status symbols. Profile picture projects used NFTs as social identity. In-game assets in blockchain games offer true ownership beyond walled gardens. Music, video, and other media are increasingly tokenized.

Ticketing for events, digital identity credentials, and academic certificates represent real-world applications. Real estate, intellectual property, and luxury goods are explored for tokenization.

## NFT Markets and Speculation

NFT markets boomed in 2021, with trading volumes reaching tens of billions. Speculation drove much of the activity; many buyers hoped to flip NFTs for profit. Major collections appreciated dramatically before correcting sharply.

The 2022 crypto winter hit NFTs hard. Volumes fell; many collections lost substantial value. The market matured from speculation toward utility and community, but significant volatility persists.

## Beyond Speculation

Some NFT projects focused on utility rather than speculation. Membership tokens grant access to communities and perks. Play-to-earn games reward players with NFTs. NFT ticketing reduces fraud and enables secondary markets with creator royalties.

Despite challenges, NFTs may enable new creator economies. Artists can sell directly to global audiences, retaining more value. Musicians can offer exclusive content and experiences. Writers and journalists can monetize work directly.

## Copyright and Intellectual Property

NFT ownership is often misunderstood. Buying an NFT typically grants ownership of the token, not copyright of the underlying work. The artist usually retains rights to reproduce, modify, and distribute. Purchasers buy bragging rights and the ability to resell, not commercial rights.

Clear terms of sale are essential. Some projects explicitly grant broader rights; others limit use. Buyers should understand what they are purchasing.

## Environmental Concerns

NFTs on proof-of-work blockchains like Ethereum incurred significant energy use before Ethereum's transition to proof-of-stake. Critics argued NFTs contributed to climate change. The Merge, Ethereum's 2022 transition, reduced Ethereum's energy use by over 99 percent.

Newer chains offer low-energy alternatives. Artists and collectors increasingly consider environmental impact. Carbon-neutral or low-carbon chains align with sustainability values.

## Fraud and Scams

NFT markets have experienced significant fraud. Rug pulls occur when developers abandon projects after raising funds. Wash trading artificially inflates volumes. Counterfeit collections imitate successful projects.

Buyers must research projects, verify contracts, and use reputable marketplaces. The space is maturing but risks remain high. Education and community vigilance are essential.

## Regulation

NFT regulation is evolving. Some NFTs qualify as securities, particularly those offering investment returns or fractional ownership of assets. Anti-money laundering rules may apply. Tax treatment varies by jurisdiction.

Regulators are cautious, balancing innovation and investor protection. Clearer rules will likely emerge as the market matures.

## The Future of NFTs

NFTs may become more utility-focused over time. Tokenization of real-world assets could be significant. Decentralized identity may rely on NFT-like tokens. Gaming and metaverse applications continue developing.

Yet predictions of NFTs replacing traditional assets are overstated. They are one tool among many for representing ownership, with strengths in digital-native contexts and challenges in others.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| collectible | /kəˈlɛktəbl/ | An item collected for value | NFTs include collectibles. |
| copyright | /ˈkɒpiraɪt/ | Legal rights to creative work | NFTs do not always convey copyright. |
| creator | /kriˈeɪtə/ | A person who creates | Creators can earn royalties. |
| digital asset | /ˈdɪdʒɪtl/ | An asset in digital form | NFTs are digital assets. |
| ERC-721 | /ˌiː ɑː siː/ | NFT token standard | ERC-721 pioneered NFTs. |
| generative | /ˈdʒɛnərətɪv/ | Algorithmically generated | Generative art uses algorithms. |
| marketplace | /ˈmɑːkɪtpleɪs/ | Platform for trading | NFT marketplaces connect buyers and sellers. |
| metadata | /ˈmɛtədeɪtə/ | Data describing other data | Metadata describes the NFT. |
| minting | /ˈmɪntɪŋ/ | Creating new tokens | Minting produces an NFT. |
| NFT | /ɛn ɛf tiː/ | Non-fungible token | NFTs represent unique assets. |
| ownership | /ˈəʊnəʃɪp/ | The state of owning | NFTs record ownership. |
| royalty | /ˈrɔɪəlti/ | Ongoing payment on sales | Royalties benefit creators. |
| smart contract | /smɑːt/ | Self-executing code | Smart contracts enforce NFT logic. |
| speculation | /ˌspɛkjʊˈleɪʃn/ | Risky financial betting | Speculation drove NFT markets. |
| token standard | /ˈtəʊkən/ | Rules for creating tokens | Standards enable compatibility. |
| utility | /juːˈtɪləti/ | Practical usefulness | Utility beyond speculation matters. |

## Grammar Focus

### 1. Passive Voice for NFT Processes
- *Tokens are minted on the blockchain.*
- *Royalties are paid automatically.*
- *Ownership is recorded immutably.*

### 2. Conditional Structures
- *If speculation cools, utility matters more.*
- *Were the network energy-efficient, concerns would fade.*
- *Should fraud decrease, trust would grow.*

### 3. Comparative Forms
- *NFTs are more unique than cryptocurrencies.*
- *Proof-of-stake chains are more energy-efficient than proof-of-work.*
- *Tokenized assets are more liquid than traditional ones.*

### 4. Purpose Clauses
- *Royalties exist to reward creators.*
- *NFTs are used to prove ownership.*
- *Tokens are designed to be interoperable.*

## Practice Exercises

**1.** Define NFT.
*Answer: A unique digital token recorded on a blockchain.*

**2.** Name an NFT token standard.
*Answer: ERC-721 (or ERC-1155).*

**3.** Convert to passive: "Minters create NFTs."
*Answer: NFTs are created by minters.*

**4.** What does NFT ownership typically convey?
*Answer: Ownership of the token, not usually copyright.*

**5.** Identify the benefit: creator royalties.
*Answer: Automatic ongoing payments.*

**6.** Convert to conditional: "Speculation drives prices."
*Answer: If speculation exists, prices rise.*

**7.** Name a fraud type in NFTs.
*Answer: Rug pull.*

**8.** Why is Ethereum's Merge relevant to NFTs?
*Answer: It reduced energy consumption dramatically.*

**9.** Convert to comparative: "PoW is energy-intensive. PoS is efficient."
*Answer: "Proof-of-stake is more energy-efficient than proof-of-work."*

**10.** What is generative art?
*Answer: Art produced algorithmically.*

**11.** Name a major NFT marketplace.
*Answer: OpenSea (or others).*

**12.** Identify the evolution: from speculation to utility.
*Answer: Market maturation.*

**13.** Convert to purpose clause: "Royalties reward creators."
*Answer: "Royalties exist to reward creators."*

**14.** What is wash trading?
*Answer: Inflating volumes through fake trades.*

**15.** Describe a future NFT application.
*Answer: Real-world asset tokenization.*

## Cultural Notes
1. Cultural attitudes toward digital ownership vary.
2. Art traditions shape how NFTs are valued.
3. Speculation has different moral valence across cultures.
4. Indigenous artists are exploring NFTs for cultural preservation.

## Key Phrases
1. *NFTs represent unique assets.*
2. *Royalties reward creators.*
3. *Speculation drove markets.*
4. *Utility beyond speculation matters.*
5. *Environmental impact has decreased.*
6. *Fraud risks are real.*
7. *Regulation is evolving.*
8. *Tokenization is expanding.*

## Real-World Application

A digital artist named Maria creates unique generative artworks and mints them as NFTs. She sells directly to collectors worldwide, retaining more revenue than through galleries. Smart contracts pay her a 10 percent royalty on each resale. Her collectors gain verifiable ownership and the ability to trade. Maria builds a global audience and sustainable income through NFTs.

## Summary

NFTs represent unique digital assets with growing applications beyond speculation. While markets have matured, utility and community drive value. Environmental impact has decreased significantly, but risks remain. The next unit explores DeFi in more depth.`,
    contentZh: `# NFT和数字资产

## 学习目标
1. 定义NFT并解释它们如何工作。
2. 描述主要的NFT用例和市场。
3. 讨论NFT市场的发展。
4. 识别风险和争议。
5. 评估数字资产的未来。

## 什么是NFT

非同质化代币（NFT）是记录在区块链上的独特数字代币。

## NFT如何工作

NFT是部署在区块链上的智能合约，遵循代币标准。

## NFT用例

数字艺术是最初突破的用例。

## NFT市场和投机

NFT市场在2021年蓬勃发展，交易量达到数百亿美元。

## 超越投机

一些NFT项目专注于实用性而不是投机。

## 版权和知识产权

NFT所有权经常被误解。

## 环境问题

NFT在以太坊等工作量证明区块链上，在以太坊转向权益证明之前，消耗了大量能源。

## 欺诈和诈骗

NFT市场经历了重大欺诈。

## 监管

NFT监管正在发展。

## NFT的未来

随着时间的推移，NFT可能变得更加以实用为导向。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| collectible 收藏品 | /kəˈlɛktəbl/ | 因价值而收集的物品 | NFT包括收藏品。 |
| copyright 版权 | /ˈkɒpiraɪt/ | 创造性工作的合法权利 | NFT并不总是传达版权。 |
| creator 创作者 | /kriˈeɪtə/ | 创作的人 | 创作者可以赚取版税。 |
| digital asset 数字资产 | /ˈdɪdʒɪtl/ | 数字形式的资产 | NFT是数字资产。 |
| generative 生成式 | /ˈdʒɛnərətɪv/ | 算法生成的 | 生成艺术使用算法。 |
| marketplace 市场 | /ˈmɑːkɪtpleɪs/ | 交易平台 | NFT市场连接买卖双方。 |
| metadata 元数据 | /ˈmɛtədeɪtə/ | 描述其他数据的数据 | 元数据描述NFT。 |
| minting 铸造 | /ˈmɪntɪŋ/ | 创建新代币 | 铸造产生NFT。 |
| NFT 非同质化代币 | /ɛn ɛf tiː/ | 非同质化代币 | NFT代表独特资产。 |
| ownership 所有权 | /ˈəʊnəʃɪp/ | 拥有的状态 | NFT记录所有权。 |
| royalty 版税 | /ˈrɔɪəlti/ | 销售的持续支付 | 版税使创作者受益。 |
| smart contract 智能合约 | /smɑːt/ | 自执行代码 | 智能合约执行NFT逻辑。 |
| speculation 投机 | /ˌspɛkjʊˈleɪʃn/ | 冒险的金融押注 | 投机推动了NFT市场。 |
| utility 实用性 | /juːˈtɪləti/ | 实际有用性 | 超越投机的实用性很重要。 |

## 语法重点

### 1. NFT过程被动
- *代币在区块链上铸造。*
- *版税自动支付。*

## 2. 条件结构
- *如果投机冷却，实用性更重要。*
- *如果网络能效高，担忧就会消失。*

## 3. 比较形式
- *NFT比加密货币更独特。*
- *权益证明链比工作量证明更节能。*

## 4. 目的从句
- *版税存在以奖励创作者。*
- *NFT用于证明所有权。*

## 练习题

**1.** 定义NFT。
*答案：记录在区块链上的独特数字代币。*

**2.** 说一个NFT代币标准。
*答案：ERC-721。*

**3.** 改写为被动。
*答案：NFT由铸币者创建。*

**4.** NFT所有权通常传达什么？
*答案：代币的所有权，通常不是版权。*

**5.** 识别好处：创作者版税。
*答案：自动持续支付。*

**6.** 转换为条件句。
*答案：如果存在投机，价格上涨。*

**7.** 说一种NFT中的欺诈类型。
*答案：拉地毯。*

**8.** 为什么以太坊的合并与NFT相关？
*答案：它大幅减少了能源消耗。*

**9.** 转换为比较句。
*答案："权益证明比工作量证明更节能。"*

**10.** 什么是生成艺术？
*答案：算法产生的艺术。*

**11.** 说一个主要的NFT市场。
*答案：OpenSea。*

**12.** 识别演变：从投机到实用。
*答案：市场成熟。*

**13.** 转换为目的从句。
*答案："版税存在以奖励创作者。"*

**14.** 什么是冲量交易？
*答案：通过虚假交易膨胀交易量。*

**15.** 描述未来的NFT应用。
*答案：现实世界资产代币化。*

## 文化注释
1. 对数字所有权的文化态度因情况而异。
2. 艺术传统塑造NFT的估值方式。
3. 投机在不同文化中具有不同的道德价值。
4. 原住民艺术家正在探索NFT用于文化保护。

## 关键短语
1. *NFT代表独特资产。*
2. *版税奖励创作者。*
3. *投机推动了市场。*
4. *超越投机的实用性很重要。*
5. *环境影响已减少。*
6. *欺诈风险是真实的。*
7. *监管正在发展。*
8. *代币化正在扩展。*

## 现实应用

一位名叫Maria的数字艺术家创建独特的生成艺术作品并将其铸造为NFT。她直接向全球收藏家销售，保留的收入比通过画廊多。

## 总结

NFT代表独特的数字资产，具有超越投机的不断增长的应用。下一单元更深入地探讨DeFi。`,
    wordCount: 1620
  },
  {
    id: 'de-004',
    title: 'Decentralized Finance (DeFi)',
    titleZh: '去中心化金融（DeFi）',
    contentEn: `# Decentralized Finance (DeFi)

## Learning Objectives
1. Define DeFi and its core principles.
2. Describe major DeFi protocols and functions.
3. Explain how DeFi lending and trading work.
4. Discuss risks in DeFi.
5. Evaluate the future of decentralized finance.

## What DeFi Is

Decentralized finance (DeFi) refers to financial services built on blockchains, primarily Ethereum, using smart contracts to replace traditional intermediaries. DeFi enables lending, borrowing, trading, insurance, and derivatives without banks, brokers, or exchanges.

DeFi exploded in 2020, with total value locked (TVL) reaching tens of billions of dollars. While it has since fluctuated, DeFi remains a significant application of blockchain technology and and and of a new financial paradigm.

## Core Principles

DeFi operates on several principles. Permissionless access means anyone with a wallet can use protocols without approval. Transparency means protocols and transactions are visible on public blockchains. Composability allows protocols to combine like building blocks, creating complex financial products.

Self-custody means users control their funds through wallets, not intermediaries. Programmable money enables smart contracts to automate financial logic. These principles distinguish DeFi from traditional finance.

## Stablecoins in DeFi

Stablecoins are foundational to DeFi. They enable traders to exit volatile positions without leaving crypto, allow lending in USD-equivalents, and facilitate cross-border transfers. USDC and USDT are dominant centralized stablecoins; DAI is a major decentralized alternative.

Stablecoins face regulatory scrutiny. Concerns about reserve management and systemic risk drive calls for clearer rules.

## Lending Protocols

DeFi lending protocols like Aave and Compound allow users to lend and borrow without intermediaries. Lenders deposit assets and earn interest; borrowers post collateral and pay interest. Interest rates adjust algorithmically based on supply and demand.

Over-collateralization is standard: borrowers must post collateral worth more than the loan. This protects lenders from defaults but limits capital efficiency. Undercollateralized lending requires credit assessment, which DeFi protocols handle through on-chain identity or off-chain oracles.

Liquidation occurs when collateral value falls below thresholds; bots automatically sell collateral to repay lenders. This mechanism enables trustless lending but can cascade during sharp market drops.

## Decentralized Exchanges

Decentralized exchanges (DEXs) enable peer-to-peer trading without centralized order books. Automated market makers (AMMs) like Uniswap use liquidity pools: users deposit pairs of tokens, and a formula determines prices based on pool ratios.

AMMs democratize market making. Anyone can provide liquidity and earn trading fees. However, impermanent loss can affect liquidity providers when token prices diverge significantly.

Other DEX designs include order book variants and aggregators that route trades across protocols for best execution.

## Yield Farming and Liquidity Mining

Yield farming involves moving assets across protocols to maximize returns. Users supply liquidity, stake tokens, and earn protocol rewards. Returns can be substantial but come with corresponding risks.

Liquidity mining, where protocols distribute tokens to users, bootstrapped early DeFi growth. While innovative, many token rewards proved unsustainable, and returns declined as more capital entered.

## Derivatives and Synthetic Assets

DeFi derivatives include perpetual futures, options, and synthetic assets tracking real-world prices. Protocols like Synthetix and dYdX offer these products. Oracles, services bringing external data on-chain, are critical; manipulated oracles have caused major losses.

Synthetic assets could expand access to financial products in restricted markets. However, regulatory treatment of synthetic exposures remains uncertain.

## Insurance

DeFi insurance protocols like Nexus Mutual offer coverage for smart contract failures, exchange hacks, and stablecoin depegging. Users pay premiums; claims are assessed by token holders or via parametric triggers. Insurance helps manage DeFi's significant risks but is itself a work in progress.

## Risks in DeFi

DeFi risks are substantial. Smart contract bugs have caused billions in losses; auditors reduce but cannot eliminate risk. Composability means failures cascade across protocols. Oracle manipulation has led to exploits. Phishing and wallet compromises are common.

Regulatory risk is significant. Authorities may target specific protocols or require compliance with securities, banking, or anti-money-laundering laws. Privacy coins and mixers have already faced enforcement.

User mistakes are unforgiving: sending to wrong addresses, approving malicious contracts, or losing keys are irreversible. Self-custody's power comes with responsibility.

## Centralized Finance vs. DeFi

Centralized finance (CeFi) offers convenience, customer support, and regulatory compliance. DeFi offers transparency, self-custody, and access without intermediaries. Many users blend both: holding assets on exchanges for trading and self-custody for long-term storage.

The boundary blurs as centralized institutions explore DeFi and decentralized protocols develop compliance features. Hybrid models may emerge.

## The Future of DeFi

DeFi continues evolving. Layer-2 scaling solutions reduce costs and increase speeds. Cross-chain interoperability expands opportunities. Real-world assets tokenization brings traditional finance on-chain. Regulation, where it comes, may legitimize DeFi while constraining certain activities.

DeFi will not replace traditional finance entirely, but it offers alternatives that work for some users in some contexts. Its principles of openness and self-custody appeal to those distrustful of centralized systems.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| AMM | /ˌeɪ ɛm ˈɛm/ | Automated market maker | AMMs power many DEXs. |
| collateral | /kəˈlætərəl/ | Assets pledged for a loan | Collateral protects lenders. |
| composability | /kəmˌpəʊzəˈbɪləti/ | Ability to combine protocols | Composability enables complex products. |
| DEX | /dɛks/ | Decentralized exchange | DEXs trade without intermediaries. |
| DeFi | /diːˈfaɪ/ | Decentralized finance | DeFi recreates financial services. |
| derivatives | /dɪˈrɪvətɪvz/ | Contracts deriving value from assets | Derivatives include futures. |
| farming | /ˈfɑːmɪŋ/ | Maximizing yield across protocols | Yield farming seeks returns. |
| governance | /ˈɡʌvənəns/ | Decision-making | Tokens enable governance. |
| impermanent loss | /ɪmˈpɜːmənənt/ | Loss from providing liquidity | Liquidity providers face impermanent loss. |
| liquidation | /ˌlɪkwɪˈdeɪʃn/ | Forced sale of collateral | Liquidation happens when collateral falls. |
| liquidity pool | /lɪˈkwɪdəti/ | Tokens available for trading | Liquidity pools enable AMMs. |
| oracle | /ˈɒrəkl/ | External data source for blockchains | Oracles provide price feeds. |
| permissionless | /pəˈmɪʃənləs/ | Open to anyone without approval | Permissionless access defines DeFi. |
| self-custody | /sɛlf ˈkʌstədi/ | User-controlled asset holding | Self-custody means controlling your keys. |
| TVL | /tiː viː ɛl/ | Total value locked | TVL measures DeFi activity. |

## Grammar Focus

### 1. Passive Voice for DeFi Processes
- *Collateral is posted by borrowers.*
- *Interest is earned by lenders.*
- *Trades are executed by smart contracts.*

### 2. Conditional Structures
- *If collateral falls, positions are liquidated.*
- *Were an oracle manipulated, prices would distort.*
- *Should users lose keys, funds would be inaccessible.*

### 3. Comparative Forms
- *DeFi is more transparent than CeFi.*
- *AMMs are more accessible than order books.*
- *Lending protocols are more efficient than traditional banks.*

### 4. Purpose Clauses
- *Collateral is posted to secure loans.*
- *Liquidity is provided to earn fees.*
- *Oracles are used to bring external data on-chain.*

## Practice Exercises

**1.** Define DeFi.
*Answer: Financial services on blockchains using smart contracts.*

**2.** Name a major lending protocol.
*Answer: Aave or Compound.*

**3.** Convert to passive: "Borrowers post collateral."
*Answer: Collateral is posted by borrowers.*

**4.** What is an AMM?
*Answer: Automated market maker; uses liquidity pools.*

**5.** Identify the benefit: permissionless access.
*Answer: Open access without approval.*

**6.** Convert to conditional: "Collateral falls trigger liquidations."
*Answer: If collateral falls, positions are liquidated.*

**7.** What is impermanent loss?
*Answer: Loss liquidity providers face when token prices diverge.*

**8.** Name a DEX.
*Answer: Uniswap.*

**9.** Convert to comparative: "DeFi is open. CeFi is restricted."
*Answer: "DeFi is more transparent than CeFi."*

**10.** Why is over-collateralization used?
*Answer: Protects lenders from defaults in trustless system.*

**11.** What is composability?
*Answer: Ability of protocols to combine.*

**12.** Identify a major DeFi risk.
*Answer: Smart contract bug.*

**13.** Convert to purpose clause: "Collateral secures loans."
*Answer: "Collateral is posted to secure loans."*

**14.** What does TVL measure?
*Answer: Total value locked in DeFi protocols.*

**15.** Describe a DeFi insurance function.
*Answer: Coverage for smart contract failures.*

## Cultural Notes
1. Financial exclusion has driven DeFi adoption in some regions.
2. Cultural attitudes toward banking vary.
3. Trust in institutions differs across societies.
4. Some communities view DeFi as liberation; others as risky speculation.

## Key Phrases
1. *DeFi enables permissionless finance.*
2. *Composability creates complex products.*
3. *Smart contracts automate logic.*
4. *Self-custody means responsibility.*
5. *Stablecoins underpin DeFi.*
6. *AMMs democratize market making.*
7. *Risks are significant.*
8. *Regulation is evolving.*

## Real-World Application

A user in Argentina uses Aave to lend USDC and earn interest, much higher than local bank rates. He borrows against crypto collateral to access funds without selling his assets. He swaps tokens on Uniswap to manage his portfolio. He self-custodies in a hardware wallet for security. DeFi gives him financial tools unavailable through traditional Argentine banks.

## Summary

DeFi recreates financial services on blockchains, offering permissionless access, transparency, and composability. While risks are significant, DeFi serves users underserved by traditional finance and offers alternatives for those who value self-custody. The next unit explores smart contracts.`,
    contentZh: `# 去中心化金融（DeFi）

## 学习目标
1. 定义DeFi及其核心原则。
2. 描述主要的DeFi协议和功能。
3. 解释DeFi借贷和交易如何工作。
4. 讨论DeFi中的风险。
5. 评估去中心化金融的未来。

## 什么是DeFi

去中心化金融（DeFi）指的是建立在区块链上的金融服务，主要使用以太坊上的智能合约来取代传统中介。

## 核心原则

DeFi基于几个原则运作。无许可访问意味着任何有钱包的人都可以使用协议而无需批准。

## DeFi中的稳定币

稳定币是DeFi的基础。

## 借贷协议

DeFi借贷协议如Aave和Compound允许用户在没有中介的情况下借贷。

## 去中心化交易所

去中心化交易所（DEX）实现了点对点交易，没有集中的订单簿。

## 收益耕种和流动性挖矿

收益耕种涉及跨协议转移资产以最大化回报。

## 衍生品和合成资产

DeFi衍生品包括永续期货、期权和跟踪现实世界价格的合成资产。

## 保险

DeFi保险协议如Nexus Mutual提供智能合约失败、交易所黑客攻击和稳定币脱钩的覆盖。

## DeFi中的风险

DeFi风险是巨大的。

## 中心化金融 vs. DeFi

中心化金融（CeFi）提供便利、客户支持和监管合规。DeFi提供透明度、自托管和无中介的可及性。

## DeFi的未来

DeFi继续发展。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| AMM 自动做市商 | /eɪ ɛm ɛm/ | 自动做市商 | AMM为许多DEX提供动力。 |
| collateral 抵押品 | /kəˈlætərəl/ | 为贷款质押的资产 | 抵押品保护贷方。 |
| composability 可组合性 | /kəmˌpəʊzə/ | 组合协议的能力 | 可组合性实现复杂产品。 |
| DEX 去中心化交易所 | /dɛks/ | 去中心化交易所 | DEX在没有中介的情况下交易。 |
| DeFi 去中心化金融 | /diːˈfaɪ/ | 去中心化金融 | DeFi重新创建金融服务。 |
| derivatives 衍生品 | /dɪˈrɪvətɪvz/ | 从资产中衍生价值的合约 | 衍生品包括期货。 |
| impermanent loss 永久损失 | /ɪmˈpɜːmənənt/ | 提供流动性时的损失 | 流动性提供者面临永久损失。 |
| liquidation 清算 | /ˌlɪkwɪˈdeɪʃn/ | 强制出售抵押品 | 当抵押品下跌时进行清算。 |
| liquidity pool 流动性池 | /lɪˈkwɪdəti/ | 可用于交易的代币 | 流动性池启用AMM。 |
| oracle 预言机 | /ˈɒrəkl/ | 区块链的外部数据源 | 预言机提供价格源。 |
| permissionless 无许可 | /pəˈmɪʃənləs/ | 无需批准向任何人开放 | 无许可访问定义DeFi。 |
| self-custody 自托管 | /sɛlf ˈkʌstədi/ | 用户控制的资产持有 | 自托管意味着控制你的密钥。 |
| TVL 总锁仓量 | /tiː viː ɛl/ | 总锁仓量 | TVL衡量DeFi活动。 |

## 语法重点

### 1. DeFi过程被动
- *抵押品由借款人发布。*
- *利息由贷方赚取。*

## 2. 条件结构
- *如果抵押品下跌，头寸将被清算。*
- *如果预言机被操纵，价格就会失真。*

## 3. 比较形式
- *DeFi比CeFi更透明。*
- *AMM比订单簿更易访问。*

## 4. 目的从句
- *发布抵押品以确保贷款。*
- *提供流动性以赚取费用。*

## 练习题

**1.** 定义DeFi。
*答案：使用智能合约的区块链上的金融服务。*

**2.** 说一个主要的借贷协议。
*答案：Aave。*

**3.** 改写为被动。
*答案：抵押品由借款人发布。*

**4.** 什么是AMM？
*答案：自动做市商；使用流动性池。*

**5.** 识别好处：无许可访问。
*答案：无需批准的开放访问。*

**6.** 转换为条件句。
*答案：如果抵押品下跌，头寸将被清算。*

**7.** 什么是永久损失？
*答案：流动性提供者在代币价格分化时面临的损失。*

**8.** 说一个DEX。
*答案：Uniswap。*

**9.** 转换为比较句。
*答案："DeFi比CeFi更透明。"*

**10.** 为什么使用超额抵押？
*答案：在无信任系统中保护贷方免受违约。*

**11.** 什么是可组合性？
*答案：协议组合的能力。*

**12.** 识别一个主要的DeFi风险。
*答案：智能合约错误。*

**13.** 转换为目的从句。
*答案："发布抵押品以确保贷款。"*

**14.** TVL衡量什么？
*答案：DeFi协议中的总锁仓量。*

**15.** 描述DeFi保险功能。
*答案：智能合约失败的覆盖。*

## 文化注释
1. 金融排斥推动了DeFi在某些地区的采用。
2. 对银行的文化态度因情况而异。
3. 对机构的信任因社会而异。
4. 一些社区将DeFi视为解放；其他社区视为有风险的投机。

## 关键短语
1. *DeFi实现无许可金融。*
2. *可组合性创建复杂产品。*
3. *智能合约自动化逻辑。*
4. *自托管意味着责任。*
5. *稳定币支撑DeFi。*
6. *AMM使做市民主化。*
7. *风险很大。*
8. *监管正在发展。*

## 现实应用

阿根廷的一位用户使用Aave借出USDC并赚取利息，远高于当地银行利率。

## 总结

DeFi在区块链上重新创建金融服务，提供无许可访问、透明度和可组合性。下一单元探讨智能合约。`,
    wordCount: 1620
  },
  {
    id: 'de-005',
    title: 'Smart Contracts and Programmability',
    titleZh: '智能合约和可编程性',
    contentEn: `# Smart Contracts and Programmability

## Learning Objectives
1. Define smart contracts and their key properties.
2. Describe how smart contracts work technically.
3. Explain major smart contract platforms.
4. Discuss smart contract development and security.
5. Evaluate real-world smart contract applications.

## What Smart Contracts Are

Smart contracts are programs stored on blockchains that execute automatically when predefined conditions are met. They run on decentralized networks, with inputs and outputs recorded immutably. Unlike traditional contracts, smart contracts do not depend on legal systems or trusted intermediaries to enforce terms; code is law.

Nick Szabo coined the term in the 1990s, but practical implementations waited for blockchain technology. Ethereum, launched in 2015, made smart contracts widely accessible. Today, smart contracts underpin most blockchain applications beyond simple currency transfers.

## How Smart Contracts Work

Smart contracts are written in programming languages like Solidity (Ethereum), Rust (Solana), or Move (Aptos). Code is compiled into bytecode and deployed to a blockchain; deployment creates a contract address that users interact with by sending transactions.

When users call contract functions, transactions are broadcast to the network. Validators execute the code and update the contract's state. Because execution happens on many nodes, results are verifiable and tamper-resistant.

## Properties of Smart Contracts

Smart contracts have distinctive properties. Determinism means the same inputs always produce the same outputs; this is essential for consensus. Immutability means deployed contracts typically cannot be changed; bugs are permanent. Transparency means contract code is publicly readable on most blockchains.

These properties provide trust minimization: users do not need to trust the contract creator, only the code. They also create risks: immutable bugs can drain funds, and transparent strategies can be exploited by observant adversaries.

## Smart Contract Languages

Different platforms support different languages. Solidity, the most widely used, resembles JavaScript and powers Ethereum and many EVM-compatible chains. Rust offers performance advantages and is favored by Solana. Move, originally developed for Libra/Diem, emphasizes resource safety and is used by Aptos and Sui.

Each language has trade-offs. Solidity's ecosystem maturity is unmatched; Rust's performance attracts high-throughput applications; Move's safety features reduce certain bug classes.

## Development Tools

Smart contract development has matured rapidly. Hardhat and Foundry are popular Ethereum development frameworks. They provide testing, deployment, and debugging tools. OpenZeppelin offers reusable, audited contract libraries for tokens, access control, and common patterns.

Testing is critical. Unit tests, integration tests, and formal verification catch bugs before deployment. Test networks (testnets) allow experimentation without real funds. Bug bounties incentivize security researchers to find issues.

## Security Challenges

Smart contract security is paramount and difficult. Famous hacks include the 2016 DAO hack, where reentrancy vulnerability drained millions; the 2017 Parity wallet freeze, where a library bug locked funds permanently; and numerous flash loan exploits.

Common vulnerability classes include reentrancy (calling external contracts before state updates), integer overflow/underflow, access control failures, and oracle manipulation. Audits by reputable firms reduce risk but cannot guarantee safety. Insurance protocols provide additional protection.

The principle of defensive design, assuming hostile environments, guides best practices. Pause functionality, upgradeability through governance, and emergency mechanisms can limit damage when vulnerabilities emerge.

## Upgradability and Governance

Smart contract immutability creates challenges. If a bug is found, code cannot easily be changed. Upgradability patterns allow contracts to be modified through proxy patterns, but they introduce centralization risks.

Governance mechanisms, often through token voting, decide on upgrades and parameters. Decentralized governance is experimental; voter apathy, plutocracy (rule by large holders), and attacks on governance are real concerns.

## Smart Contract Standards

Standards enable interoperability. ERC-20 defines fungible tokens; ERC-721 defines NFTs; ERC-1155 supports both. Compliance with standards allows tokens to work with wallets, exchanges, and other protocols.

Other standards cover specific functions: ERC-4626 for tokenized vaults, ERC-3156 for flash loans, ERC-4337 for account abstraction. Standards reduce friction and enable ecosystems.

## Oracles and External Data

Smart contracts cannot access external data on their own. Oracles are services that bring off-chain information on-chain, including price feeds, weather data, and event outcomes. Oracles are critical for DeFi, insurance, and many other applications.

Oracle design balances decentralization and accuracy. Centralized oracles are simple but create single points of failure. Decentralized oracle networks aggregate data from multiple sources for resilience. Manipulation is a major risk; security requires careful design.

## Major Smart Contract Platforms

Ethereum remains the leading smart contract platform by total value and developer activity. Its EVM became a standard, with many chains offering EVM compatibility. Layer-2 networks like Arbitrum, Optimism, and Base extend Ethereum's capabilities while inheriting its security.

Solana emphasizes high throughput and low costs, using a different architecture. Its developer ecosystem has grown rapidly. Other platforms, including Avalanche, BNB Chain, Polygon, and newer chains like Aptos and Sui, offer various trade-offs in speed, cost, security, and decentralization.

## Real-World Applications

Smart contracts power diverse applications beyond crypto. Supply chain tracking uses contracts to enforce milestones. Insurance policies execute automatically based on oracle data. Digital identity uses contracts for credential verification. Real estate tokenization enables fractional ownership. Music royalties distribute automatically based on streaming data.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| audit | /ˈɔːdɪt/ | Review for security issues | Audits catch vulnerabilities. |
| bytecode | /ˈbaɪtəʊd/ | Compiled contract code | Bytecode runs on the EVM. |
| bug bounty | /bʌɡ ˈbaʊnti/ | Reward for finding bugs | Bug bounties incentivize research. |
| bytecode | /ˈbaɪtəʊd/ | Compiled code | Contracts deploy as bytecode. |
| code | /kəʊd/ | Program instructions | Code is law in smart contracts. |
| DAO | /daʊ/ | Decentralized autonomous organization | DAOs govern some protocols. |
| deployment | /dɪˈplɔɪmənt/ | Publishing a contract | Deployment creates a contract address. |
| EVM | /ˌiː viː ˈɛm/ | Ethereum Virtual Machine | The EVM executes contracts. |
| governance | /ˈɡʌvənəns/ | Decision-making | Governance controls upgrades. |
| immutable | /ɪˈmjuːtəbl/ | Cannot be changed | Deployed contracts are immutable. |
| oracle | /ˈɒrəkl/ | External data source | Oracles feed real-world data. |
| reentrancy | /riːˈɛntrənsi/ | Recursive call vulnerability | Reentrancy caused the DAO hack. |
| security | /sɪˈkjʊərəti/ | Protection from attack | Security is paramount. |
| smart contract | /smɑːt/ | Self-executing code on a chain | Smart contracts automate logic. |
| Solidity | /səˈlɪdəti/ | Ethereum programming language | Solidity powers most contracts. |
| token standard | /ˈtəʊkən/ | Rules for creating tokens | Standards enable interoperability. |
| vulnerability | /ˌvʌlnərəˈbɪləti/ | Security weakness | Vulnerabilities can be exploited. |

## Grammar Focus

### 1. Passive Voice for Smart Contract Processes
- *Contracts are deployed to blockchains.*
- *Code is executed by validators.*
- *Vulnerabilities are discovered by auditors.*

### 2. Conditional Structures
- *If conditions are met, contracts execute.*
- *Were a vulnerability exploited, funds could be drained.*
- *Should code be flawed, users would lose assets.*

### 3. Comparative Forms
- *Solidity is more mature than newer languages.*
- *Ethereum is more decentralized than some alternatives.*
- *Layer-2 networks are faster than Layer-1.*

### 4. Purpose Clauses
- *Oracles are used to bring external data on-chain.*
- *Standards exist to enable interoperability.*
- *Audits are conducted to find vulnerabilities.*

## Practice Exercises

**1.** Define smart contract.
*Answer: Self-executing code on a blockchain.*

**2.** What language is most associated with Ethereum?
*Answer: Solidity.*

**3.** Convert to passive: "Developers deploy contracts."
*Answer: Contracts are deployed by developers.*

**4.** Identify a vulnerability: reentrancy.
*Answer: Recursive call bug.*

**5.** What is the EVM?
*Answer: Ethereum Virtual Machine; executes contracts.*

**6.** Convert to conditional: "Conditions trigger execution."
*Answer: If conditions are met, contracts execute.*

**7.** Why are audits important?
*Answer: To catch vulnerabilities before deployment.*

**8.** Name a token standard.
*Answer: ERC-20 or ERC-721.*

**9.** Convert to comparative: "Solidity is older. Move is newer."
*Answer: "Solidity is more mature than Move."*

**10.** What is an oracle?
*Answer: Service bringing off-chain data on-chain.*

**11.** Why is immutability both a feature and a risk?
*Answer: Trust minimization benefits; bugs are permanent.*

**12.** Identify a real-world application: insurance.
*Answer: Smart contracts trigger payouts automatically.*

**13.** Convert to purpose clause: "Oracles bring data."
*Answer: "Oracles are used to bring external data on-chain."*

**14.** Name a layer-2 network.
*Answer: Arbitrum (or Optimism, Base).*

**15.** Describe upgradability pattern.
*Answer: Proxy contracts allowing logic changes.*

## Cultural Notes
1. Smart contract adoption varies by developer ecosystem.
2. Some cultures emphasize code-is-law; others prefer legal flexibility.
3. Open-source culture shapes smart contract development.
4. Education varies in access to blockchain development.

## Key Phrases
1. *Code is law in smart contracts.*
2. *Immutability ensures trust.*
3. *Audits catch vulnerabilities.*
4. *Oracles bridge to reality.*
5. *Standards create ecosystems.*
6. *Security is paramount.*
7. *Governance enables evolution.*
8. *Developers must defend.*

## Real-World Application

A startup builds a music streaming platform using smart contracts. When users stream songs, smart contracts automatically distribute royalty payments to artists based on play counts. Artists receive funds instantly without waiting for monthly statements or navigating label bureaucracy. The platform uses oracle services to verify play data, and the smart contracts are audited by reputable firms.

## Summary

Smart contracts are programs that execute on blockchains, enabling decentralized applications across finance, supply chain, identity, and more. Understanding their properties, security challenges, and tooling is essential for developers and informed users. The next unit explores Web3.`,
    contentZh: `# 智能合约和可编程性

## 学习目标
1. 定义智能合约及其关键属性。
2. 描述智能合约在技术上如何工作。
3. 解释主要的智能合约平台。
4. 讨论智能合约开发和安全性。
5. 评估现实世界的智能合约应用。

## 什么是智能合约

智能合约是存储在区块链上的程序，当满足预定义条件时自动执行。

## 智能合约如何工作

智能合约用Solidity（以太坊）、Rust（Solana）或Move（Aptos）等编程语言编写。

## 智能合约的属性

智能合约具有独特的属性。确定性意味着相同的输入总是产生相同的输出；这对于共识至关重要。

## 智能合约语言

不同的平台支持不同的语言。Solidity是最广泛使用的。

## 开发工具

智能合约开发迅速成熟。

## 安全挑战

智能合约安全至关重要且困难。

## 可升级性和治理

智能合约不可变性带来挑战。

## 智能合约标准

标准实现互操作性。

## 预言机和外部数据

智能合约无法自行访问外部数据。

## 主要智能合约平台

以太坊仍然是按总价值和开发活动计算的主要智能合约平台。

## 现实世界应用

智能合约为加密货币以外的多样化应用提供动力。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| audit 审计 | /ˈɔːdɪt/ | 检查安全问题 | 审计发现漏洞。 |
| bytecode 字节码 | /ˈbaɪtəʊd/ | 编译的合约代码 | 字节码在EVM上运行。 |
| bug bounty 漏洞赏金 | /bʌɡ/ | 发现漏洞的奖励 | 漏洞赏金激励研究。 |
| DAO 去中心化自治组织 | /daʊ/ | 去中心化自治组织 | DAO治理一些协议。 |
| deployment 部署 | /dɪˈplɔɪmənt/ | 发布合约 | 部署创建合约地址。 |
| EVM 以太坊虚拟机 | /iː viː ɛm/ | 以太坊虚拟机 | EVM执行合约。 |
| governance 治理 | /ˈɡʌvənəns/ | 决策 | 治理控制升级。 |
| immutable 不可变的 | /ɪˈmjuːtəbl/ | 不能更改 | 部署的合约是不可变的。 |
| oracle 预言机 | /ˈɒrəkl/ | 外部数据源 | 预言机提供现实世界数据。 |
| reentrancy 重入 | /riːˈɛntrənsi/ | 递归调用漏洞 | 重入导致了DAO黑客攻击。 |
| smart contract 智能合约 | /smɑːt/ | 区块链上的自执行代码 | 智能合约自动化逻辑。 |
| Solidity | /səˈlɪdəti/ | 以太坊编程语言 | Solidity支持大多数合约。 |
| vulnerability 漏洞 | /ˌvʌlnərə/ | 安全弱点 | 漏洞可以被利用。 |

## 语法重点

### 1. 智能合约过程被动
- *合约被部署到区块链。*
- *代码由验证者执行。*

## 2. 条件结构
- *如果满足条件，合约就会执行。*
- *如果漏洞被利用，资金可能被耗尽。*

## 3. 比较形式
- *Solidity比新语言更成熟。*
- *以太坊比某些替代品更去中心化。*

## 4. 目的从句
- *预言机用于将外部数据带到链上。*
- *标准存在以实现互操作性。*

## 练习题

**1.** 定义智能合约。
*答案：区块链上的自执行代码。*

**2.** 与以太坊最相关的语言是什么？
*答案：Solidity。*

**3.** 改写为被动。
*答案：合约由开发人员部署。*

**4.** 识别漏洞：重入。
*答案：递归调用错误。*

**5.** 什么是EVM？
*答案：以太坊虚拟机；执行合约。*

**6.** 转换为条件句。
*答案：如果满足条件，合约就会执行。*

**7.** 为什么审计很重要？
*答案：在部署前发现漏洞。*

**8.** 说一个代币标准。
*答案：ERC-20。*

**9.** 转换为比较句。
*答案："Solidity比Move更成熟。"*

**10.** 什么是预言机？
*答案：将链下数据带上链的服务。*

**11.** 为什么不可变性既是特性又是风险？
*答案：信任最小化好处；错误是永久性的。*

**12.** 识别一个现实世界应用：保险。
*答案：智能合约自动触发支付。*

**13.** 转换为目的从句。
*答案："预言机用于将外部数据带到链上。"*

**14.** 说一个第2层网络。
*答案：Arbitrum。*

**15.** 描述可升级性模式。
*答案：允许逻辑更改的代理合约。*

## 文化注释
1. 智能合约采用因开发人员生态系统而异。
2. 一些文化强调代码即法律；其他文化更喜欢法律灵活性。
3. 开源文化塑造智能合约开发。
4. 区块链开发的教育可及性不同。

## 关键短语
1. *代码即法律。*
2. *不可变性确保信任。*
3. *审计发现漏洞。*
4. *预言机桥接到现实。*
5. *标准创建生态系统。*
6. *安全至关重要。*
7. *治理实现演变。*
8. *开发人员必须防御。*

## 现实应用

一家初创公司使用智能合约构建音乐流媒体平台。当用户流式传输歌曲时，智能合约根据播放次数自动向艺术家分发版税付款。

## 总结

智能合约是在区块链上执行的程序，可在金融、供应链、身份等领域实现去中心化应用。下一单元探讨Web3。`,
    wordCount: 1560
  },
  {
    id: 'de-006',
    title: 'Web3 and Decentralized Internet',
    titleZh: 'Web3和去中心化互联网',
    contentEn: `# Web3 and Decentralized Internet

## Learning Objectives
1. Define Web3 and its relationship to previous internet eras.
2. Describe core Web3 technologies and principles.
3. Discuss Web3 applications and ecosystems.
4. Identify challenges facing Web3.
5. Evaluate the future of decentralized internet.

## From Web1 to Web3

The internet has evolved through distinct eras. Web1, the read-only web of the 1990s, consisted of static pages and limited interactivity. Web2, dominant since the 2000s, added interactivity and user-generated content but concentrated power in a few platforms. Web3 envisions a decentralized internet built on blockchains, giving users control over their data, identity, and value.

Web3 is not a single technology but a vision encompassing blockchain, decentralized identity, token economies, and peer-to-peer protocols. Whether Web3 becomes a distinct era or a layer integrated into Web2 remains debated.

## Core Principles of Web3

Web3 rests on several principles. Decentralization reduces dependence on central authorities. Ownership lets individuals control their digital assets. Permissionlessness enables open participation. Trust minimization reduces reliance on trusted intermediaries.

Native payments through cryptocurrencies enable value transfer across applications and borders. Composability allows protocols and applications to combine. These principles distinguish Web3 from Web2, though implementations vary.

## Decentralized Identity

Decentralized identity (DID) lets individuals control their digital credentials without depending on central authorities. Users store verifiable credentials in wallets and share proofs as needed. Issuers sign credentials; verifiers check signatures without contacting issuers.

DID systems enable portable reputation, age verification, educational credentials, and more. Privacy-preserving designs use zero-knowledge proofs to confirm attributes without revealing underlying data. Standards from W3C and others support interoperability.

## Data Ownership and DAOs

Web3 proposes that data, like content and reputation, should belong to users, not platforms. Decentralized autonomous organizations (DAOs) coordinate communities through token-based voting, enabling new forms of collective action.

DAOs govern DeFi protocols, manage investment funds, and coordinate creative projects. They face challenges: voter apathy, plutocracy, governance attacks, and legal uncertainty. Yet they represent experiments in democratic coordination.

## Token Economies

Tokens, both fungible and non-fungible, enable new economic coordination. Tokens align incentives among community members, fund development, and grant governance rights. Well-designed token economies reward contribution and encourage long-term thinking.

Poorly designed token economies, in contrast, reward short-term speculation and concentrate value. Token design is both technical and economic, drawing on mechanism design, game theory, and behavioral economics.

## Decentralized Storage and Computing

Web3 requires infrastructure beyond blockchains. Decentralized storage networks like Filecoin and Arweave store data without central servers. Decentralized computing platforms like Akash and Render offer compute resources through token-incentivized networks.

These protocols aim to remove dependence on AWS, Google Cloud, and other centralized providers. Adoption remains limited but growing, particularly for censorship-resistant applications.

## Web3 Applications

Decentralized social media platforms like Lens Protocol and Farcaster offer user-owned social graphs. Users carry their followers and content across applications, reducing platform lock-in. Token incentives reward content creation.

Decentralized finance continues as a major Web3 application. NFTs enable digital ownership. DAOs coordinate resources. Web3 gaming integrates blockchain-based economies. Each application category tests Web3 principles in practice.

## Challenges Facing Web3

Web3 faces significant challenges. User experience remains difficult: wallet management, gas fees, and seed phrase security create barriers. Scalability limits throughput; high fees during congestion exclude many users. Regulatory uncertainty affects development and adoption.

Energy consumption (for proof-of-work chains), though reduced by Ethereum's transition, remains a concern. The concentration of capital and influence in a few protocols raises decentralization questions. Speculative mania and scams damage trust.

## Web3 Critiques

Critics argue Web3 promises more than it delivers. User experience lags Web2. Decentralization is partial at best; power concentrates in foundations, exchanges, and large token holders. The energy and resource costs of some systems exceed their benefits.

Privacy concerns arise from transparent ledgers. Speculative dynamics create bubbles and crashes. Scams and fraud harm ordinary users. Environmental costs, though reducing, remain significant for some chains.

## Regulation and Policy

Web3 regulation is evolving. Securities laws may apply to tokens. Anti-money-laundering rules affect exchanges and wallets. Privacy laws, including GDPR, conflict with blockchain immutability. Tax treatment is complex.

Different jurisdictions take different approaches. Some embrace Web3; others restrict it. International coordination is challenging. Regulators balance innovation, consumer protection, and financial stability.

## Web3 and the Metaverse

Web3 and the metaverse intersect but are distinct. The metaverse envisions persistent, immersive digital worlds. Web3 provides infrastructure for ownership, identity, and economies within those worlds. Tokens and NFTs may represent virtual goods and currencies.

Yet many metaverse visions remain speculative. Adoption challenges include hardware costs, user experience, and content. Web3 may provide useful infrastructure even if broader metaverse visions remain aspirational.

## The Future of Web3

Web3's future is uncertain. It may become a distinct layer of the internet, integrated with Web2 platforms. Or it may remain a niche for specific applications and communities. The outcome depends on technology development, user experience improvements, regulatory clarity, and cultural adoption.

The principles of user control and open participation resonate with longstanding internet ideals. Whether Web3 delivers on these ideals remains to be seen.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| composability | /kəmˌpəʊzə/ | Ability to combine | Composability is a Web3 strength. |
| DAO | /daʊ/ | Decentralized autonomous organization | DAOs coordinate communities. |
| decentralized | /diːˈsɛntrəlaɪzd/ | Distributed across nodes | Decentralized systems resist censorship. |
| DID | /ˌdiː aɪ ˈdiː/ | Decentralized identifier | DIDs enable portable identity. |
| Filecoin | /ˈfaɪlkɔɪn/ | Decentralized storage network | Filecoin offers storage. |
| governance | /ˈɡʌvənəns/ | Decision-making mechanism | Governance shapes protocols. |
| interoperable | /ˌɪntəˈrɒpərəbl/ | Able to work together | Interoperable systems exchange data. |
| metaverse | /ˈmɛtəvɜːrs/ | Immersive digital world | The metaverse is emerging. |
| ownership | /ˈəʊnəʃɪp/ | The state of owning | Ownership is a Web3 principle. |
| permissionless | /pəˈmɪʃənləs/ | Open without approval | Permissionless access defines Web3. |
| token | /ˈtəʊkən/ | Digital asset on a blockchain | Tokens enable new economies. |
| Web1 | /wɛb wʌn/ | Read-only internet era | Web1 was static. |
| Web2 | /wɛb tuː/ | Interactive, platform era | Web2 concentrated power. |
| Web3 | /wɛb θriː/ | Decentralized internet vision | Web3 emphasizes user control. |
| ZKP | /ziː keɪ piː/ | Zero-knowledge proof | ZKPs preserve privacy. |

## Grammar Focus

### 1. Passive Voice for Web3 Processes
- *Tokens are issued by protocols.*
- *Credentials are verified through signatures.*
- *Data are stored on decentralized networks.*

### 2. Conditional Structures
- *If Web3 scales, more users participate.*
- *Were regulations clear, adoption would accelerate.*
- *Should UX improve, mainstream use would expand.*

### 3. Comparative Forms
- *Web3 is more user-controlled than Web2.*
- *Decentralized storage is more resilient than centralized.*
- *DAOs are more transparent than traditional organizations.*

### 4. Purpose Clauses
- *Tokens exist to coordinate incentives.*
- *DAOs are formed to coordinate communities.*
- *DIDs are designed to enable portable identity.*

## Practice Exercises

**1.** Define Web3.
*Answer: A vision for a decentralized internet built on blockchain.*

**2.** What distinguishes Web3 from Web2?
*Answer: User control, decentralization, ownership.*

**3.** Convert to passive: "Issuers sign credentials."
*Answer: Credentials are signed by issuers.*

**4.** Identify the technology: portable identity.
*Answer: Decentralized identity (DID).*

**5.** What is composability?
*Answer: Ability of protocols to combine.*

**6.** Convert to conditional: "UX improves, adoption grows."
*Answer: If UX improves, adoption grows.*

**7.** Name a decentralized storage network.
*Answer: Filecoin (or Arweave).*

**8.** What is a DAO?
*Answer: Decentralized autonomous organization.*

**9.** Convert to comparative: "Web2 is centralized. Web3 is decentralized."
*Answer: "Web3 is more user-controlled than Web2."*

**10.** Name a Web3 critique.
*Answer: User experience challenges (or any).*

**11.** What does ZKP enable?
*Answer: Privacy-preserving verification.*

**12.** Identify a Web3 challenge.
*Answer: Scalability.*

**13.** Convert to purpose clause: "Tokens coordinate incentives."
*Answer: "Tokens exist to coordinate incentives."*

**14.** How do Web3 and metaverse relate?
*Answer: Web3 provides infrastructure for metaverse economies.*

**15.** Describe Web3's future uncertainty.
*Answer: Could become a layer, niche, or fade.*

## Cultural Notes
1. Different cultures value decentralization differently.
2. Trust in institutions affects Web3 adoption.
3. Some communities embrace Web3 for empowerment; others for speculation.
4. Regulatory cultures vary in their approach.

## Key Phrases
1. *Web3 envisions user control.*
2. *Tokens enable new economies.*
3. *DAOs coordinate communities.*
4. *DIDs enable portable identity.*
5. *Composability is a strength.*
6. *UX must improve.*
7. *Regulation is evolving.*
8. *The future is uncertain.*

## Real-World Application

A content creator builds a following on a decentralized social platform. They own their audience and content; no platform can deplatform them or change algorithms against them. They earn tokens when fans tip or subscribe. They can move to another platform taking their audience with them. Their reputation is portable across applications.

## Summary

Web3 envisions a decentralized internet where users control their data, identity, and value. Decentralized identity, tokens, DAOs, and decentralized infrastructure support this vision. Significant challenges remain, including user experience, scalability, and regulation. The next unit explores digital banking.`,
    contentZh: `# Web3和去中心化互联网

## 学习目标
1. 定义Web3及其与先前互联网时代的关系。
2. 描述核心Web3技术和原则。
3. 讨论Web3应用和生态系统。
4. 识别Web3面临的挑战。
5. 评估去中心化互联网的未来。

## 从Web1到Web3

互联网通过不同的时代发展。

## Web3的核心原则

Web3基于几个原则。

## 去中心化身份

去中心化身份（DID）允许个人在没有中央权威的情况下控制其数字凭证。

## 数据所有权和DAO

Web3提出数据（如内容和声誉）应属于用户，而不是平台。

## 代币经济

代币，包括同质化和非同质化，使新的经济协调成为可能。

## 去中心化存储和计算

Web3需要超越区块链的基础设施。

## Web3应用

去中心化社交媒体平台提供用户拥有的社交图谱。

## Web3面临的挑战

Web3面临重大挑战。

## Web3批评

批评者认为Web3承诺的超过其交付的。

## 监管和政策

Web3监管正在发展。

## Web3和元宇宙

Web3和元宇宙有交集但不同。

## Web3的未来

Web3的未来是不确定的。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| composability 可组合性 | /kəmˌpəʊzə/ | 组合的能力 | 可组合性是Web3的优势。 |
| DAO 去中心化自治组织 | /daʊ/ | 去中心化自治组织 | DAO协调社区。 |
| decentralized 去中心化的 | /diːˈsɛntrə/ | 跨节点分布 | 去中心化系统抵抗审查。 |
| DID 去中心化标识符 | /diː aɪ/ | 去中心化标识符 | DID实现可移植身份。 |
| governance 治理 | /ˈɡʌvənəns/ | 决策机制 | 治理塑造协议。 |
| interoperable 可互操作的 | /ˌɪntəˈrɒpərəbl/ | 能够协同工作 | 可互操作的系统交换数据。 |
| metaverse 元宇宙 | /ˈmɛtəvɜːrs/ | 沉浸式数字世界 | 元宇宙正在出现。 |
| ownership 所有权 | /ˈəʊnəʃɪp/ | 拥有的状态 | 所有权是Web3原则。 |
| permissionless 无许可 | /pəˈmɪʃənləs/ | 无需批准的开放 | 无许可访问定义Web3。 |
| token 代币 | /ˈtəʊkən/ | 区块链上的数字资产 | 代币实现新的经济。 |
| Web1 | /wɛb wʌn/ | 只读互联网时代 | Web1是静态的。 |
| Web2 | /wɛb tuː/ | 交互式、平台时代 | Web2集中了权力。 |
| Web3 | /wɛb θriː/ | 去中心化互联网愿景 | Web3强调用户控制。 |
| ZKP 零知识证明 | /ziː keɪ piː/ | 零知识证明 | ZKP保护隐私。 |

## 语法重点

### 1. Web3过程被动
- *代币由协议发行。*
- *凭证通过签名验证。*

## 2. 条件结构
- *如果Web3扩展，更多用户参与。*
- *如果监管明确，采用将加速。*

## 3. 比较形式
- *Web3比Web2更受用户控制。*
- *去中心化存储比集中式更有弹性。*

## 4. 目的从句
- *代币存在以协调激励。*
- *DAO被组建以协调社区。*

## 练习题

**1.** 定义Web3。
*答案：建立在区块链上的去中心化互联网愿景。*

**2.** Web3与Web2有何不同？
*答案：用户控制、去中心化、所有权。*

**3.** 改写为被动。
*答案：凭证由发行者签名。*

**4.** 识别技术：可移植身份。
*答案：去中心化身份（DID）。*

**5.** 什么是可组合性？
*答案：协议组合的能力。*

**6.** 转换为条件句。
*答案：如果UX改善，采用就会增长。*

**7.** 说一个去中心化存储网络。
*答案：Filecoin。*

**8.** 什么是DAO？
*答案：去中心化自治组织。*

**9.** 转换为比较句。
*答案："Web3比Web2更受用户控制。"*

**10.** 说一个Web3批评。
*答案：用户体验挑战。*

**11.** ZKP实现什么？
*答案：保护隐私的验证。*

**12.** 识别Web3挑战。
*答案：可扩展性。*

**13.** 转换为目的从句。
*答案："代币存在以协调激励。"*

**14.** Web3和元宇宙如何相关？
*答案：Web3为元宇宙经济提供基础设施。*

**15.** 描述Web3未来的不确定性。
*答案：可能成为一层、利基或消失。*

## 文化注释
1. 不同文化对去中心化的重视程度不同。
2. 对机构的信任影响Web3的采用。
3. 一些社区为赋权而拥抱Web3；其他社区为投机。
4. 监管文化在方法上有所不同。

## 关键短语
1. *Web3设想用户控制。*
2. *代币实现新的经济。*
3. *DAO协调社区。*
4. *DID实现可移植身份。*
5. *可组合性是优势。*
6. *UX必须改善。*
7. *监管正在发展。*
8. *未来是不确定的。*

## 现实应用

一位内容创作者在去中心化社交平台上建立了粉丝群。他们拥有自己的受众和内容；没有平台可以取消他们的平台资格或针对他们更改算法。

## 总结

Web3设想了一个去中心化互联网，用户控制其数据、身份和价值。下一单元探讨数字银行。`,
    wordCount: 1560
  },
  {
    id: 'de-007',
    title: 'Digital Banking and Fintech',
    titleZh: '数字银行与金融科技',
    contentEn: `# Digital Banking and Fintech

## Learning Objectives
1. Define digital banking and its evolution.
2. Describe major fintech innovations.
3. Explain how digital banks operate.
4. Discuss the impact of fintech on traditional finance.
5. Evaluate the future of digital financial services.

## The Rise of Digital Banking

Digital banking refers to financial services delivered through digital channels, including mobile apps, websites, and increasingly APIs. While traditional banks have offered digital services for years, fully digital banks operate primarily or exclusively online, without physical branches.

Fintech, the broader ecosystem of financial technology innovation, encompasses startups, incumbents, and technology companies transforming financial services. Mobile payments, robo-advisors, peer-to-peer lending, and crypto services exemplify fintech disruption.

## Digital-Only Banks

Digital-only banks, sometimes called neobanks, emerged in the 2010s. Examples include Chime, Revolut, N26, and Nubank. They offer checking accounts, savings, payments, and increasingly lending and investing through mobile apps.

Without branches, digital banks have lower cost structures. They often pass savings to customers through higher interest rates or lower fees. However, they typically rely on partner banks for FDIC insurance or equivalents, and their business models depend on scale and operational efficiency.

## Mobile Payments

Mobile payments have transformed how people transact. Apple Pay, Google Pay, WeChat Pay, and Alipay enable contactless payments through smartphones. QR codes are dominant in much of Asia and Africa. Mobile money services like M-Pesa brought financial services to millions in Kenya and other regions.

Central banks are exploring or launching fast payment systems. India's Unified Payments Interface (UPI) processes billions of transactions monthly, demonstrating the potential of integrated mobile payment infrastructure.

## Robo-Advisors

Robo-advisors use algorithms to provide automated investment advice and portfolio management. They typically use modern portfolio theory, risk tolerance questionnaires, and automatic rebalancing to provide low-cost alternatives to traditional financial advisors.

Robo-advisors democratize access to investment management but lack personalized advice for complex situations. Hybrid models combine automated and human elements.

## Peer-to-Peer Lending

Peer-to-peer (P2P) lending platforms connect borrowers directly with lenders, bypassing banks. Platforms assess credit, set interest rates, and service loans. Examples include LendingClub and Prosper in the US, Zopa in the UK.

P2P lending offers potentially better returns for lenders and lower rates for borrowers. However, default risk and platform failures have caused losses. Regulation has tightened in many jurisdictions.

## Buy Now Pay Later

Buy Now Pay Later (BNPL) services offer short-term financing for purchases. Users pay in installments, often interest-free for the borrower (merchants pay fees). Affirm, Klarna, and Afterpay popularized BNPL.

BNPL serves consumers who cannot or prefer not to use credit cards. Concerns include over-indebtedness, especially among young users, and regulatory scrutiny of late fees and underwriting practices.

## Embedded Finance

Embedded finance integrates financial services into non-financial applications. Ride-sharing apps offer debit cards; e-commerce sites offer lending; social media platforms offer payments. Banking-as-a-Service (BaaS) platforms enable this through APIs.

Embedded finance reaches consumers where they already are, reducing friction. It also raises questions about consumer protection, data use, and the boundaries of banking regulation.

## Cryptocurrency Integration

Traditional financial services increasingly integrate cryptocurrencies. Major banks offer crypto custody and trading. Payment processors like PayPal support crypto purchases. Asset managers offer Bitcoin ETFs and crypto funds.

Integration brings crypto to mainstream users but also concentrates power in established institutions. The tension between crypto's decentralized origins and its institutional adoption shapes the industry's evolution.

## Open Banking

Open banking requires banks to share customer data with authorized third parties through APIs. This enables account aggregation, comparison shopping, and innovative services. The EU's PSD2 directive drove open banking adoption; other jurisdictions followed.

Open banking empowers consumers but raises privacy and security concerns. Strong authentication, consent management, and data protection are essential.

## Challenges and Risks

Digital banking and fintech face challenges. Cybersecurity threats, including fraud and data breaches, are major risks. Consumer protection concerns arise when failures occur (account freezes, failed transfers). Financial stability risks emerge when fintech firms grow large.

Regulatory compliance is complex and varies across jurisdictions. Innovation and regulation must balance. Without consumer protection, innovation can harm users.

## The Future of Finance

The future of finance is increasingly digital, embedded, and decentralized. Traditional banks face pressure to innovate or partner with fintechs. Cryptocurrencies and DeFi offer alternatives. CBDCs introduce digital central bank money.

User experience will improve as interfaces mature and integration increases. Financial inclusion may expand as digital services reach underserved populations. Whether the future is centralized in a few platforms or distributed across many remains contested.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| API | /ˌeɪ piː ˈaɪ/ | Application programming interface | APIs enable integration. |
| BNPL | /ˌbiː ɛn piː ˈɛl/ | Buy now, pay later | BNPL is short-term financing. |
| central bank | /ˈsɛntrəl/ | A nation's monetary authority | Central banks issue currency. |
| challenger bank | /ˈtʃælɪndʒə/ | A newer, digital-focused bank | Challenger banks compete with incumbents. |
| digital bank | /ˈdɪdʒɪtl/ | Bank operating primarily online | Digital banks lack branches. |
| digital wallet | /ˈdɪdʒɪtl/ | App storing payment credentials | Digital wallets enable tap-to-pay. |
| embedded finance | /ɪmˈbedɪd/ | Financial services in non-financial apps | Embedded finance reaches users where they are. |
| FDIC | /ˌɛf diː aɪ ˈsiː/ | Federal Deposit Insurance Corporation | FDIC insures US bank deposits. |
| fintech | /ˈfɪntɛk/ | Financial technology innovation | Fintech transforms banking. |
| mobile payment | /ˈməʊbaɪl/ | Payment via smartphone | Mobile payments are ubiquitous in many countries. |
| neobank | /ˈniːəʊbæŋk/ | Digital-only bank | Neobanks often serve younger users. |
| open banking | /ˈəʊpən/ | Bank data sharing via APIs | Open banking enables competition. |
| P2P lending | /ˌpiː tuː ˈpiː/ | Peer-to-peer lending | P2P lending bypasses banks. |
| robo-advisor | /ˈrəʊbəʊ/ | Automated investment advisor | Robo-advisors lower costs. |

## Grammar Focus

### 1. Passive Voice for Financial Processes
- *Payments are processed by apps.*
- *Loans are originated by platforms.*
- *Accounts are opened digitally.*

### 2. Conditional Structures
- *If fintechs scale, traditional banks face pressure.*
- *Were security weak, fraud would increase.*
- *Should regulation lag, risks would mount.*

### 3. Comparative Forms
- *Digital banks are cheaper than traditional banks.*
- *BNPL is more accessible than credit cards for some users.*
- *Open banking is more competitive than closed systems.*

### 4. Purpose Clauses
- *APIs exist to enable integration.*
- *Mobile money was created to reach the unbanked.*
- *BNPL is designed to split payments.*

## Practice Exercises

**1.** Define digital banking.
*Answer: Financial services delivered primarily through digital channels.*

**2.** Name a digital bank.
*Answer: Chime, Revolut, N26, or Nubank.*

**3.** Convert to passive: "Apps process payments."
*Answer: Payments are processed by apps.*

**4.** What is open banking?
*Answer: Required bank data sharing through APIs.*

**5.** Identify the benefit: no branches.
*Answer: Lower cost structure.*

**6.** Convert to conditional: "Fintechs disrupt banks."
*Answer: If fintechs innovate, banks face pressure.*

**7.** What is BNPL?
*Answer: Buy Now Pay Later; short-term financing.*

**8.** Name a mobile payment system.
*Answer: Apple Pay, Google Pay, WeChat Pay, M-Pesa.*

**9.** Convert to comparative: "Traditional has branches. Digital does not."
*Answer: "Digital banks are cheaper than traditional banks."*

**10.** What is embedded finance?
*Answer: Financial services in non-financial apps.*

**11.** Name a risk of digital banking.
*Answer: Cybersecurity.*

**12.** Identify the goal of open banking.
*Answer: Competition and consumer choice.*

**14.** Convert to purpose clause: "APIs enable integration."
*Answer: "APIs exist to enable integration."*

**15.** Describe the future of finance.
*Answer: Increasingly digital, embedded, possibly decentralized.*

## Cultural Notes
1. Trust in digital banking varies across cultures.
2. Cash usage differs by country.
3. Mobile payment adoption varies by infrastructure.
4. Regulatory environments differ.

## Key Phrases
1. *Digital banking transforms finance.*
2. *Fintech disrupts traditional banking.*
3. *Mobile payments reach the unbanked.*
4. *Open banking enables competition.*
5. *Embedded finance meets users.*
6. *Security is paramount.*
7. *Regulation is evolving.*
8. *The future is digital.*

## Real-World Application

Maria opens a digital bank account in minutes using her smartphone. She sets up direct deposit, transfers money from her old bank, and starts earning higher interest than her traditional savings account. She uses the app to budget, save, and invest small amounts. When she travels abroad, she uses her digital wallet to pay without foreign transaction fees. Digital banking simplifies her financial life.

## Summary

Digital banking and fintech transform how people access and use financial services. Mobile payments, digital banks, robo-advisors, and embedded finance reach users in new ways. Innovation brings opportunities and risks; regulation balances both. The next unit explores the metaverse.`,
    contentZh: `# 数字银行与金融科技

## 学习目标
1. 定义数字银行及其演变。
2. 描述主要金融科技创新。
3. 解释数字银行如何运营。
4. 讨论金融科技对传统金融的影响。
5. 评估数字金融服务的未来。

## 数字银行的崛起

数字银行指的是通过数字渠道交付的金融服务。

## 纯数字银行

纯数字银行，有时称为新银行，在2010年代出现。

## 移动支付

移动支付改变了人们的交易方式。

## 机器人顾问

机器人顾问使用算法提供自动化的投资建议和投资组合管理。

## 点对点借贷

点对点（P2P）借贷平台直接将借款人与贷款人联系起来，绕过银行。

## 先买后付

先买后付（BNPL）服务为购买提供短期融资。

## 嵌入式金融

嵌入式金融将金融服务集成到非金融应用程序中。

## 加密货币集成

传统金融服务越来越多地集成加密货币。

## 开放银行

开放银行要求银行通过API与授权的第三方共享客户数据。

## 挑战和风险

数字银行和金融科技面临挑战。

## 金融的未来

金融的未来越来越数字化、嵌入式和去中心化。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| API 应用程序编程接口 | /eɪ piː aɪ/ | 应用程序编程接口 | API实现集成。 |
| BNPL 先买后付 | /biː ɛn piː ɛl/ | 先买后付 | BNPL是短期融资。 |
| central bank 中央银行 | /ˈsɛntrəl/ | 一个国家的货币当局 | 中央银行发行货币。 |
| digital bank 数字银行 | /ˈdɪdʒɪtl/ | 主要在线运营的银行 | 数字银行没有分行。 |
| digital wallet 数字钱包 | /ˈdɪdʒɪtl/ | 存储支付凭证的应用 | 数字钱包支持点击支付。 |
| embedded finance 嵌入式金融 | /ɪmˈbedɪd/ | 非金融应用中的金融服务 | 嵌入式金融在用户所在的地方到达用户。 |
| fintech 金融科技 | /ˈfɪntɛk/ | 金融科技创新 | 金融科技改变银行业。 |
| mobile payment 移动支付 | /ˈməʊbaɪl/ | 通过智能手机支付 | 移动支付在许多国家无处不在。 |
| neobank 新银行 | /ˈniːəʊbæŋk/ | 仅数字银行 | 新银行通常为年轻用户服务。 |
| open banking 开放银行 | /ˈəʊpən/ | 通过API的银行数据共享 | 开放银行实现竞争。 |
| P2P lending 点对点借贷 | /piː tuː piː/ | 点对点借贷 | P2P借贷绕过银行。 |
| robo-advisor 机器人顾问 | /ˈrəʊbəʊ/ | 自动化投资顾问 | 机器人顾问降低成本。 |

## 语法重点

### 1. 金融过程被动
- *付款由应用处理。*
- *贷款由平台发起。*

## 2. 条件结构
- *如果金融科技扩展，传统银行面临压力。*
- *如果安全薄弱，欺诈将增加。*

## 3. 比较形式
- *数字银行比传统银行更便宜。*
- *BNPL对某些用户来说比信用卡更易访问。*

## 4. 目的从句
- *API存在以实现集成。*
- *移动支付的创建是为了到达无银行账户的人群。*

## 练习题

**1.** 定义数字银行。
*答案：主要通过数字渠道交付的金融服务。*

**2.** 说一家数字银行。
*答案：Chime。*

**3.** 改写为被动。
*答案：付款由应用处理。*

**4.** 什么是开放银行？
*答案：通过API所需的银行数据共享。*

**5.** 识别好处：无分行。
*答案：较低的成本结构。*

**6.** 转换为条件句。
*答案：如果金融科技创新，银行面临压力。*

**7.** 什么是BNPL？
*答案：先买后付；短期融资。*

**8.** 说一个移动支付系统。
*答案：Apple Pay。*

**9.** 转换为比较句。
*答案："数字银行比传统银行更便宜。"*

**10.** 什么是嵌入式金融？
*答案：非金融应用中的金融服务。*

**11.** 说一个数字银行的风险。
*答案：网络安全。*

**12.** 识别开放银行的目标。
*答案：竞争和消费者选择。*

**14.** 转换为目的从句。
*答案："API存在以实现集成。"*

**15.** 描述金融的未来。
*答案：越来越数字化、嵌入式、可能去中心化。*

## 文化注释
1. 对数字银行的信任因文化而异。
2. 现金使用因国家而异。
3. 移动支付采用率因基础设施而异。
4. 监管环境不同。

## 关键短语
1. *数字银行改变金融。*
2. *金融科技颠覆传统银行业。*
3. *移动支付到达无银行账户的人群。*
4. *开放银行实现竞争。*
5. *嵌入式金融满足用户。*
6. *安全至关重要。*
7. *监管正在发展。*
8. *未来是数字的。*

## 现实应用

Maria使用智能手机在几分钟内开设了数字银行账户。她设置直接存款，从她的旧银行转账，并开始赚取比传统储蓄账户更高的利息。

## 总结

数字银行和金融科技改变了人们访问和使用金融服务的方式。下一单元探讨元宇宙。`,
    wordCount: 1560
  },
  {
    id: 'de-008',
    title: 'The Metaverse and Virtual Worlds',
    titleZh: '元宇宙与虚拟世界',
    contentEn: `# The Metaverse and Virtual Worlds

## Learning Objectives
1. Define the metaverse and its core concepts.
2. Describe technologies enabling virtual worlds.
3. Discuss the relationship between metaverse and Web3.
4. Identify challenges and risks of virtual worlds.
5. Evaluate the future of the metaverse.

## What the Metaverse Is

The metaverse refers to persistent, shared, immersive 3D virtual environments where users can interact, work, play, and transact. The term was coined by Neal Stephenson in his 1992 novel Snow Crash. Today's metaverse concepts blend virtual reality, augmented reality, blockchain, and social platforms.

The metaverse is not a single product but a vision of interconnected virtual worlds, possibly interoperable, where digital experiences parallel or extend physical life. Whether this vision becomes reality is debated.

## Technologies Enabling the Metaverse

Multiple technologies converge to enable virtual worlds. Virtual reality (VR) immerses users through headsets like Meta Quest or Apple Vision Pro. Augmented reality (AR) overlays digital content on physical reality through phones or glasses like Microsoft HoloLens.

Spatial computing combines 3D sensors, computer vision, and AI to map environments and enable natural interactions. Blockchain provides infrastructure for ownership, identity, and economies. AI generates content, avatars, and intelligent agents.

## Major Platforms and Companies

Several major companies pursue metaverse visions. Meta (formerly Facebook) renamed itself to signal its focus, investing heavily in VR through Quest devices and Horizon Worlds. Apple entered with Vision Pro. Microsoft focuses on enterprise through HoloLens and Mesh.

Gaming platforms like Roblox, Fortnite, and Minecraft offer metaverse-like experiences with millions of users. Decentraland and The Sandbox built blockchain-based virtual worlds with land ownership and cryptocurrency economies.

## Virtual Economies

Virtual worlds develop their own economies. Users buy virtual goods, including clothing for avatars, land, and unique items. Some economies use platform currencies; others use cryptocurrencies. Real money flows into virtual economies as users purchase goods.

NFTs enable verifiable ownership of digital items across platforms, in principle. In practice, interoperability remains limited. Wallets and identities are mostly platform-specific.

## Social Interaction

Social interaction is central to the metaverse vision. Virtual meetings, concerts, and gatherings became popular during the COVID-19 pandemic as physical alternatives were unavailable. Persistent virtual spaces allow ongoing communities.

Whether virtual interaction meaningfully substitutes for physical presence is debated. Many find virtual gatherings compelling; others miss physical cues. The technology continues improving.

## Work in the Metaverse

Virtual work environments emerged during the pandemic. VR meetings allow presence and spatial interaction that video calls lack. Persistent virtual offices enable collaboration and spontaneous encounters.

Enterprise applications are advancing. Medical training, engineering design, and remote collaboration use VR/AR. Whether mass adoption occurs depends on hardware comfort, software usability, and clear value.

## Education and Training

Education and training are significant metaverse applications. VR enables immersive learning experiences: medical students practice surgery; history students visit ancient Rome; chemistry students manipulate molecules. Risk-free practice is valuable.

Costs and access remain barriers. High-end VR headsets are expensive. Content creation is specialized. Yet pilot programs show promise for technical and conceptual learning.

## Virtual Goods and Fashion

Virtual fashion has emerged as a major application. Users buy designer clothing for avatars. Brands like Nike, Gucci, and Balenciaga have entered virtual fashion. Some items are purely cosmetic; others offer real-world counterparts.

Roblox and Fortnite host fashion events. The economic logic mirrors physical fashion: scarcity, status, and self-expression. Whether virtual fashion will sustain or fade depends on continued user engagement.

## Challenges and Risks

The metaverse faces significant challenges. Hardware costs and discomfort limit adoption. Motion sickness affects some users. Battery life constrains experiences. Content creation tools need maturation.

Privacy concerns arise from extensive data collection. Eye tracking, biometrics, and behavioral data reveal sensitive information. Regulation of virtual spaces lags behind technology.

Addiction and mental health risks emerge, particularly for young users spending extensive time in immersive environments. Content moderation in decentralized platforms is challenging. Harassment and abuse can translate into virtual spaces.

## Health and Safety

VR health effects include eye strain, headaches, and motion sickness. Extended use may affect vision development in children. The American Academy of Pediatrics recommends age limits for VR.

Physical safety risks include collisions with real-world objects when immersed. Clear play spaces and guardian systems are needed. Long-term effects of immersive technology are not fully understood.

## The Metaverse and Web3

The metaverse and Web3 intersect in interesting ways. Web3 infrastructure enables portable identity, verifiable ownership, and decentralized governance in virtual worlds. Users could carry reputation across platforms.

Yet Web3 and metaverse visions are distinct. Web3 emphasizes decentralization and ownership; the metaverse emphasizes immersion and presence. Whether they converge depends on which applications prove valuable.

## The Future of the Metaverse

The metaverse's future remains uncertain. Hype cycles have produced boom and bust. Investment continues despite skepticism. As hardware improves and applications mature, virtual worlds may become routine for work, play, and social life.

Or the metaverse may remain a niche for gaming and specific applications. The outcome depends on technological progress, user experience, and whether meaningful problems are solved.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| AR | /ˌeɪ ˈɑː/ | Augmented reality | AR overlays digital content. |
| avatar | /ˈævətɑː/ | Digital representation of a user | Avatars represent users in virtual worlds. |
| immersive | /ɪˈmɜːsɪv/ | Fully engaging senses | Immersive experiences use VR. |
| interoperability | /ˌɪntəˌrɒpərəˈbɪləti/ | Ability to work together | Interoperability enables cross-platform use. |
| metaverse | /ˈmɛtəvɜːrs/ | Persistent immersive virtual world | The metaverse is emerging. |
| mixed reality | /mɪkst/ | Combining physical and digital | Mixed reality blends worlds. |
| NFT | /ɛn ɛf tiː/ | Non-fungible token | NFTs represent virtual goods. |
| persistent | /pəˈsɪstənt/ | Continuing over time | Persistent worlds continue without users. |
| spatial | /ˈspeɪʃl/ | Relating to space | Spatial computing maps environments. |
| virtual | /ˈvɜːtʃuəl/ | Existing in digital form | Virtual worlds mimic reality. |
| virtual economy | /ˈvɜːtʃuəl/ | Economy within virtual worlds | Virtual economies have real value. |
| VR | /ˌviː ˈɑː/ | Virtual reality | VR immerses users in digital worlds. |
| Web3 | /wɛb θriː/ | Decentralized internet vision | Web3 enables metaverse ownership. |

## Grammar Focus

### 1. Passive Voice for Metaverse Processes
- *Virtual worlds are accessed through headsets.*
- *Avatars are customized by users.*
- *Transactions are recorded on blockchains.*

### 2. Conditional Structures
- *If hardware improves, adoption expands.*
- *Were privacy addressed, trust would grow.*
- *Should interoperability succeed, value would multiply.*

### 3. Comparative Forms
- *VR is more immersive than AR.*
- *Virtual goods are cheaper than physical.*
- *Blockchain ownership is more portable than platform-specific.*

### 4. Purpose Clauses
- *Headsets exist to immerse users.*
- *Avatars are designed to represent users.*
- *Blockchains enable verifiable ownership.*

## Practice Exercises

**1.** Define the metaverse.
*Answer: Persistent, shared, immersive virtual worlds.*

**2.** Name a VR headset.
*Answer: Meta Quest or Apple Vision Pro.*

**3.** Convert to passive: "Users customize avatars."
*Answer: Avatars are customized by users.*

**4.** Identify the technology: 3D sensors and computer vision.
*Answer: Spatial computing.*

**5.** What is an avatar?
*Answer: Digital representation of a user.*

**6.** Convert to conditional: "Hardware improves, adoption grows."
*Answer: If hardware improves, adoption grows.*

**7.** Name a metaverse application.
*Answer: Virtual meetings or training.*

**8.** What is a virtual economy?
*Answer: Economy within virtual worlds.*

**9.** Convert to comparative: "VR is immersive. AR is less so."
*Answer: "VR is more immersive than AR."*

**10.** Why are privacy concerns significant?
*Answer: Extensive data collection in immersive environments.*

**11.** Name a virtual fashion brand.
*Answer: Nike, Gucci, or Balenciaga.*

**12.** Identify a health risk of VR.
*Answer: Motion sickness or eye strain.*

**13.** Convert to purpose clause: "Headsets immerse users."
*Answer: "Headsets exist to immerse users."*

**14.** How do metaverse and Web3 relate?
*Answer: Web3 enables portable ownership in virtual worlds.*

**15.** Describe the metaverse's uncertain future.
*Answer: Could become routine, niche, or fade.*

## Cultural Notes
1. Cultural attitudes toward virtual identity vary.
2. Some cultures embrace virtual presence; others prioritize physical.
3. Religious and philosophical perspectives on virtual worlds differ.
4. Generational differences affect adoption.

## Key Phrases
1. *The metaverse blends realities.*
2. *Web3 enables ownership.*
3. *Hardware limits adoption.*
4. *Virtual economies have real value.*
5. *Privacy is a major concern.*
6. *Health effects need study.*
7. *Interoperability is challenging.*
8. *The future is uncertain.*

## Real-World Application

A company uses VR for global team meetings. Team members in different countries gather as avatars in a virtual conference room. They see each other's spatial presence, share documents on a 3D table, and take breaks in a virtual lounge. The technology enables collaboration that video calls struggle to match, and travel costs decrease. The metaverse transforms their work.

## Summary

The metaverse envisions persistent, immersive virtual worlds where users interact, work, and transact. VR, AR, blockchain, and AI enable these experiences. Significant challenges include hardware, privacy, health, and interoperability. The future of the metaverse remains to be written. The next unit explores token economics.`,
    contentZh: `# 元宇宙与虚拟世界

## 学习目标
1. 定义元宇宙及其核心概念。
2. 描述实现虚拟世界的技术。
3. 讨论元宇宙和Web3之间的关系。
4. 识别虚拟世界的挑战和风险。
5. 评估元宇宙的未来。

## 什么是元宇宙

元宇宙指的是持久的、共享的、沉浸式的3D虚拟环境，用户可以在其中互动、工作、娱乐和交易。

## 实现元宇宙的技术

多种技术融合以实现虚拟世界。

## 主要平台和公司

几家主要公司追求元宇宙愿景。

## 虚拟经济

虚拟世界发展出自己的经济。

## 社交互动

社交互动是元宇宙愿景的核心。

## 元宇宙中的工作

虚拟工作环境在大流行期间出现。

## 教育和培训

教育和培训是重要的元宇宙应用。

## 虚拟商品和时尚

虚拟时尚已成为主要应用。

## 挑战和风险

元宇宙面临重大挑战。

## 健康和安全

VR健康影响包括眼睛疲劳、头痛和晕动病。

## 元宇宙和Web3

元宇宙和Web3以有趣的方式相交。

## 元宇宙的未来

元宇宙的未来仍然不确定。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| AR 增强现实 | /eɪ ɑː/ | 增强现实 | AR覆盖数字内容。 |
| avatar 头像 | /ˈævətɑː/ | 用户的数字表示 | 头像在虚拟世界中代表用户。 |
| immersive 沉浸式 | /ɪˈmɜːsɪv/ | 完全吸引感官 | 沉浸式体验使用VR。 |
| interoperability 互操作性 | /ˌɪntəˌrɒpərə/ | 协同工作的能力 | 互操作性支持跨平台使用。 |
| metaverse 元宇宙 | /ˈmɛtəvɜːrs/ | 持久的沉浸式虚拟世界 | 元宇宙正在出现。 |
| mixed reality 混合现实 | /mɪkst/ | 结合物理和数字 | 混合现实融合世界。 |
| NFT 非同质化代币 | /ɛn ɛf tiː/ | 非同质化代币 | NFT代表虚拟商品。 |
| persistent 持久的 | /pəˈsɪstənt/ | 持续进行 | 持久世界在没有用户的情况下继续。 |
| spatial 空间的 | /ˈspeɪʃl/ | 与空间相关 | 空间计算绘制环境。 |
| virtual 虚拟的 | /ˈvɜːtʃuəl/ | 存在于数字形式 | 虚拟世界模仿现实。 |
| virtual economy 虚拟经济 | /ˈvɜːtʃuəl/ | 虚拟世界内的经济 | 虚拟经济具有真实价值。 |
| VR 虚拟现实 | /viː ɑː/ | 虚拟现实 | VR将用户沉浸在数字世界中。 |
| Web3 | /wɛb θriː/ | 去中心化互联网愿景 | Web3实现元宇宙所有权。 |

## 语法重点

### 1. 元宇宙过程被动
- *虚拟世界通过头戴设备访问。*
- *头像由用户定制。*

## 2. 条件结构
- *如果硬件改善，采用就会扩展。*
- *如果隐私得到解决，信任就会增长。*

## 3. 比较形式
- *VR比AR更沉浸。*
- *虚拟商品比实物更便宜。*

## 4. 目的从句
- *头戴设备存在以使用户沉浸。*
- *头像被设计为代表用户。*

## 练习题

**1.** 定义元宇宙。
*答案：持久的、共享的、沉浸式的虚拟世界。*

**2.** 说一个VR头戴设备。
*答案：Meta Quest。*

**3.** 改写为被动。
*答案：头像由用户定制。*

**4.** 识别技术：3D传感器和计算机视觉。
*答案：空间计算。*

**5.** 什么是头像？
*答案：用户的数字表示。*

**6.** 转换为条件句。
*答案：如果硬件改善，采用就会增长。*

**7.** 说一个元宇宙应用。
*答案：虚拟会议。*

**8.** 什么是虚拟经济？
*答案：虚拟世界内的经济。*

**9.** 转换为比较句。
*答案："VR比AR更沉浸。"*

**10.** 为什么隐私问题很重要？
*答案：沉浸式环境中广泛的数据收集。*

**11.** 说一个虚拟时尚品牌。
*答案：Nike。*

**12.** 识别VR的健康风险。
*答案：晕动病。*

**13.** 转换为目的从句。
*答案："头戴设备存在以使用户沉浸。"*

**14.** 元宇宙和Web3如何相关？
*答案：Web3实现虚拟世界中的可移植所有权。*

**15.** 描述元宇宙不确定的未来。
*答案：可能变得常规、小众或消退。*

## 文化注释
1. 对虚拟身份的文化态度因情况而异。
2. 一些文化拥抱虚拟存在；其他文化优先考虑物理。
3. 对虚拟世界的宗教和哲学观点不同。
4. 代际差异影响采用。

## 关键短语
1. *元宇宙融合现实。*
2. *Web3实现所有权。*
3. *硬件限制采用。*
4. *虚拟经济具有真实价值。*
5. *隐私是主要问题。*
6. *健康影响需要研究。*
7. *互操作性具有挑战性。*
8. *未来是不确定的。*

## 现实应用

一家公司使用VR进行全球团队会议。

## 总结

元宇宙设想持久、沉浸的虚拟世界，用户在其中互动、工作和交易。下一单元探讨代币经济学。`,
    wordCount: 1560
  },
  {
    id: 'de-009',
    title: 'Token Economics and Design',
    titleZh: '代币经济学与设计',
    contentEn: `# Token Economics and Design

## Learning Objectives
1. Define token economics and its importance.
2. Describe major token types and their functions.
3. Explain principles of token design.
4. Discuss token distribution and incentives.
5. Evaluate the role of token economics in crypto projects.

## What Token Economics Is

Token economics, often called tokenomics, designs the economic system around a blockchain token. It encompasses the token's supply, distribution, utility, governance, and incentive mechanisms. Token economics draws from economics, game theory, and mechanism design.

Token economics is foundational to crypto projects. Well-designed tokens align incentives among users, developers, investors, and the protocol itself. Poorly designed tokens create perverse incentives, fail to retain users, or collapse in value.

## Types of Tokens

Tokens serve various functions. Utility tokens provide access to a product or service, like exchange credits or platform memberships. Governance tokens grant voting rights in protocol decisions. Security tokens represent ownership in real assets or companies, subject to securities regulation.

Stablecoins maintain stable value, often pegged to fiat currencies. Privacy tokens focus on transaction anonymity. Some tokens blend functions; others have emerged for specific niches like attention or storage.

## Token Supply

Token supply determines scarcity and inflation. Fixed supply, like Bitcoin's 21 million cap, creates digital scarcity but limits flexibility. Inflationary supply funds ongoing development through new token issuance. Deflationary mechanisms burn tokens to reduce supply over time.

The supply schedule matters. Pre-mined tokens with team and investor allocations can be released over years. Fair launches distribute tokens to users without insider advantages. Vesting schedules align team incentives with long-term success.

## Token Distribution

Token distribution shapes ownership and power. Initial coin offerings (ICOs) raised billions in 2017-2018 but often resulted in scams and regulatory issues. Initial exchange offerings (IEOs) moved fundraising to exchanges. Initial DEX offerings (IDOs) distribute via decentralized exchanges.

Airdrops distribute free tokens to users, building communities but often producing short-term speculation. Liquidity mining rewards protocol users with tokens. These mechanisms aim to bootstrap networks while distributing ownership broadly.

## Token Utility

Token utility drives demand beyond speculation. Tokens may be required to access services (gas fees on Ethereum), earn rewards (staking), participate in governance (voting), or receive discounts (fee reductions). Strong utility creates ongoing demand.

Weak utility creates speculative tokens with no fundamental demand. When speculation fades, value collapses. Sustainable projects tie tokens closely to genuine product use.

## Governance Tokens

Governance tokens grant holders voting rights in protocol decisions. Token holders may vote on parameter changes, treasury allocation, or protocol upgrades. Decentralized governance aims to align control with community rather than a central team.

Governance has challenges. Voter apathy means small numbers of large holders make decisions. Plutocracy emerges when wealthy holders dominate votes. Governance attacks occur when malicious actors accumulate tokens to manipulate outcomes. Solutions include delegation, quadratic voting, and optimistic governance.

## Staking and Validation

Proof-of-stake networks reward token holders who stake their tokens as collateral. Validators earn rewards for honest behavior and lose stake for misbehavior. Staking aligns validator incentives with network security.

Staking also affects token supply. Locked tokens reduce circulating supply, potentially supporting price. Liquid staking derivatives allow staked tokens to be used elsewhere, creating composability but also systemic risk.

## Token Vesting

Token vesting aligns incentives by locking team and investor tokens over time. Cliff vesting releases a portion after a set period; linear vesting releases gradually. Vesting prevents immediate selling pressure and aligns long-term commitment.

Without vesting, teams might dump tokens at launch, crashing prices and harming users. Vesting schedules create accountability but also lock up capital that could fund other projects.

## Liquidity and Incentives

Liquidity is essential for token trading. Automated market makers incentivize liquidity providers through trading fee shares and additional token rewards. Concentrated liquidity, used by Uniswap v3, increases capital efficiency.

Incentives shape behavior. Liquidity mining rewards have bootstrapped DeFi. Play-to-earn games reward players with tokens. Attention mining rewards content creators. Each model has strengths and risks.

## Common Pitfalls

Token design has many pitfalls. Ponzi-like structures reward early adopters with later entrants' funds; they collapse when growth slows. Mercenary capital enters for incentives and leaves when they end, harming communities. Regulatory risks arise when tokens function as securities.

Successful projects iterate on token design based on real-world feedback. They balance incentives for growth with sustainability. They engage communities in governance. They remain flexible as circumstances change.

## Designing Tokenomics

Designing tokenomics requires understanding economic incentives, the project's needs, and regulatory constraints. Begin with the problem the token solves, not the token itself. Define utility, distribution, governance, and supply schedule clearly.

Test assumptions with simulations and small launches. Engage legal counsel for securities issues. Plan for long-term sustainability, not short-term pumps. Token economics is design, but also art informed by real-world feedback.

## Tokenomics and Regulation

Tokenomics intersects with regulation. Securities laws apply if tokens represent investment contracts. Utility tokens may face fewer restrictions but still implicate money transmission and consumer protection laws. Stablecoins face particular scrutiny.

Regulatory clarity varies by jurisdiction and is evolving. Projects operating globally face particular complexity. Working with legal counsel and engaging regulators proactively can reduce risk.

## The Future of Tokenomics

Tokenomics is a young field. Experiments continue. Some designs will prove robust; others will fail. The discipline draws from economics, mechanism design, and behavioral science. As the space matures, best practices emerge.

Token economics is not just technical design; it reflects values about ownership, governance, and community. Projects that align tokens with genuine value and meaningful participation are more likely to succeed long-term.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| airdrop | /ˈeədrɒp/ | Free distribution of tokens | Airdrops build communities. |
| burn | /bɜːn/ | Permanently removing tokens | Burns reduce supply. |
| circulation | /ˌsɜːkjʊˈleɪʃn/ | Tokens available for trading | Circulating supply excludes locked tokens. |
| cliff | /klɪf/ | Lock-up before vesting begins | Cliff vesting delays initial release. |
| DeFi | /diːˈfaɪ/ | Decentralized finance | DeFi uses token incentives. |
| governance | /ˈɡʌvənəns/ | Decision-making | Governance tokens enable voting. |
| incentive | /ɪnˈsentɪv/ | Motivation for action | Incentives shape behavior. |
| liquidity | /lɪˈkwɪdəti/ | Ease of trading | Liquidity mining rewards providers. |
| mechanism | /ˈmɛkənɪzəm/ | A system of incentives | Mechanism design optimizes incentives. |
| mining | /ˈmaɪnɪŋ/ | Earning tokens through work | Mining can secure networks. |
| staking | /ˈsteɪkɪŋ/ | Locking tokens as collateral | Staking secures PoS networks. |
| supply | /səˈplaɪ/ | Total tokens in existence | Supply schedules shape economics. |
| tokenomics | /təˈkɒnəmɪks/ | Token economics | Tokenomics design incentives. |
| utility | /juːˈtɪləti/ | Token's function | Utility drives demand. |
| vesting | /ˈvɛstɪŋ/ | Gradual release of tokens | Vesting aligns incentives. |
| yield | /jiːld/ | Return on investment | Yield farming offers returns. |

## Grammar Focus

### 1. Passive Voice for Token Processes
- *Tokens are distributed to users.*
- *Rewards are earned through staking.*
- *Decisions are made by governance.*

### 2. Conditional Structures
- *If utility is strong, demand is sustained.*
- *Were incentives misaligned, behavior would distort.*
- *Should vesting expire, selling pressure would increase.*

### 3. Comparative Forms
- *Fixed supply is scarcer than inflationary.*
- *Governance tokens are more powerful than utility alone.*
- *Vesting is more sustainable than immediate distribution.*

### 4. Purpose Clauses
- *Tokens exist to align incentives.*
- *Staking rewards exist to secure networks.*
- *Governance tokens exist to enable voting.*

## Practice Exercises

**1.** Define tokenomics.
*Answer: The economic design around a blockchain token.*

**2.** Name three token types.
*Answer: Utility, governance, security (or stablecoin).*

**3.** Convert to passive: "Users stake tokens."
*Answer: Tokens are staked by users.*

**4.** What is a fixed supply?
*Answer: A cap on total tokens that can ever exist.*

**5.** Identify the benefit: vesting.
*Answer: Aligns long-term incentives.*

**6.** Convert to conditional: "Utility drives demand."
*Answer: If utility exists, demand is sustained.*

**7.** What is staking?
*Answer: Locking tokens as collateral to secure networks.*

**8.** Name a token distribution method.
*Answer: Airdrop (or ICO, IDO).*

**9.** Convert to comparative: "Fixed is scarce. Inflationary is not."
*Answer: "Fixed supply is scarcer than inflationary."*

**10.** Why is governance challenging?
*Answer: Voter apathy, plutocracy, governance attacks.*

**11.** What is a liquidity pool?
*Answer: Tokens available for trading in AMMs.*

**12.** Identify a token design pitfall.
*Answer: Ponzi-like structures.*

**13.** Convert to purpose clause: "Tokens align incentives."
*Answer: "Tokens exist to align incentives."*

**14.** What regulatory risk applies to tokens?
*Answer: Securities laws.*

**15.** Describe sustainable tokenomics.
*Answer: Aligns tokens with genuine utility and long-term value.*

## Cultural Notes
1. Cultural attitudes toward money and ownership vary.
2. Trust in financial innovation differs across societies.
3. Regulatory cultures shape token design choices.
4. Community-building approaches differ.

## Key Phrases
1. *Tokenomics aligns incentives.*
2. *Utility drives demand.*
3. *Vesting prevents dumps.*
4. *Governance enables participation.*
5. *Staking secures networks.*
6. *Liquidity enables trading.*
7. *Regulation shapes design.*
8. *Sustainability matters.*

## Real-World Application

A new DeFi protocol designs its token carefully. It launches with a fair distribution to users, not insiders. Tokens grant governance rights and fee discounts for active users. Team tokens vest over four years with a one-year cliff. Liquidity mining rewards bootstrap activity. Governance gradually decentralizes as the project matures. The tokenomics aligns users, team, and protocol over time.

## Summary

Token economics designs incentives that align stakeholders around a blockchain project. Tokens have types, supply schedules, distribution mechanisms, and utilities that shape behavior. Well-designed tokenomics creates sustainable ecosystems; poor design leads to collapse. The next unit explores the future of money.`,
    contentZh: `# 代币经济学与设计

## 学习目标
1. 定义代币经济学及其重要性。
2. 描述主要代币类型及其功能。
3. 解释代币设计原则。
4. 讨论代币分配和激励。
5. 评估代币经济学在加密项目中的作用。

## 什么是代币经济学

代币经济学，通常称为代币子，设计围绕区块链代币的经济系统。

## 代币类型

代币提供各种功能。实用代币提供对产品或服务的访问。

## 代币供应

代币供应决定稀缺性和通货膨胀。

## 代币分配

代币分配塑造所有权和权力。

## 代币效用

代币效用推动投机以外的需求。

## 治理代币

治理代币赋予持有者在协议决策中的投票权。

## 质押和验证

权益证明网络奖励代币持有者，他们将代币作为抵押品。

## 代币归属

代币归属通过随时间锁定团队和投资者代币来调整激励。

## 流动性和激励

流动性对代币交易至关重要。

## 常见陷阱

代币设计有许多陷阱。

## 设计代币经济学

设计代币经济学需要了解经济激励、项目需求和监管约束。

## 代币经济学和监管

代币经济学与监管相交。

## 代币经济学的未来

代币经济学是一个年轻领域。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| airdrop 空投 | /ˈeədrɒp/ | 免费分发代币 | 空投建立社区。 |
| burn 销毁 | /bɜːn/ | 永久移除代币 | 销毁减少供应。 |
| circulation 流通 | /ˌsɜːkjʊˈleɪʃn/ | 可用于交易的代币 | 流通供应不包括锁定的代币。 |
| cliff 悬崖 | /klɪf/ | 归属开始前的锁定 | 悬崖归属延迟初始释放。 |
| DeFi 去中心化金融 | /diːˈfaɪ/ | 去中心化金融 | DeFi使用代币激励。 |
| governance 治理 | /ˈɡʌvənəns/ | 决策 | 治理代币启用投票。 |
| incentive 激励 | /ɪnˈsentɪv/ | 行动的动力 | 激励塑造行为。 |
| liquidity 流动性 | /lɪˈkwɪdəti/ | 交易便利性 | 流动性挖矿奖励提供者。 |
| mechanism 机制 | /ˈmɛkənɪzəm/ | 激励系统 | 机制设计优化激励。 |
| mining 挖矿 | /ˈmaɪnɪŋ/ | 通过工作赚取代币 | 挖矿可以保护网络。 |
| staking 质押 | /ˈsteɪkɪŋ/ | 锁定代币作为抵押品 | 质押保护PoS网络。 |
| supply 供应 | /səˈplaɪ/ | 存在的总代币 | 供应时间表塑造经济学。 |
| tokenomics 代币经济学 | /təˈkɒnəmɪks/ | 代币经济学 | 代币经济学设计激励。 |
| utility 效用 | /juːˈtɪləti/ | 代币的功能 | 效用推动需求。 |
| vesting 归属 | /ˈvɛstɪŋ/ | 代币的逐步释放 | 归属调整激励。 |
| yield 收益 | /jiːld/ | 投资回报 | 收益耕种提供回报。 |

## 语法重点

### 1. 代币过程被动
- *代币分发给用户。*
- *奖励通过质押赚取。*

## 2. 条件结构
- *如果效用强，需求就持续。*
- *如果激励失调，行为就会扭曲。*

## 3. 比较形式
- *固定供应比通货膨胀更稀缺。*
- *治理代币比纯实用代币更强大。*

## 4. 目的从句
- *代币存在以调整激励。*
- *质押奖励存在以保护网络。*

## 练习题

**1.** 定义代币经济学。
*答案：围绕区块链代币的经济设计。*

**2.** 说出三种代币类型。
*答案：实用、治理、证券。*

**3.** 改写为被动。
*答案：代币由用户质押。*

**4.** 什么是固定供应？
*答案：对可存在代币总数的上限。*

**5.** 识别好处：归属。
*答案：调整长期激励。*

**6.** 转换为条件句。
*答案：如果存在效用，需求就持续。*

**7.** 什么是质押？
*答案：锁定代币作为抵押品以保护网络。*

**8.** 说一种代币分配方法。
*答案：空投。*

**9.** 转换为比较句。
*答案："固定供应比通货膨胀更稀缺。"*

**10.** 为什么治理具有挑战性？
*答案：选民冷漠、富豪统治、治理攻击。*

**11.** 什么是流动性池？
*答案：AMM中可用于交易的代币。*

**12.** 识别代币设计陷阱。
*答案：庞氏结构。*

**13.** 转换为目的从句。
*答案："代币存在以调整激励。"*

**14.** 什么监管风险适用于代币？
*答案：证券法。*

**15.** 描述可持续的代币经济学。
*答案：将代币与真正效用和长期价值相结合。*

## 文化注释
1. 对金钱和所有权的文化态度因情况而异。
2. 对金融创新的信任因社会而异。
3. 监管文化塑造代币设计选择。
4. 社区建设方法不同。

## 关键短语
1. *代币经济学调整激励。*
2. *效用推动需求。*
3. *归属防止抛售。*
4. *治理实现参与。*
5. *质押保护网络。*
6. *流动性实现交易。*
7. *监管塑造设计。*
8. *可持续性很重要。*

## 现实应用

一个新的DeFi协议仔细设计其代币。它以对用户而非内部人士的公平分配启动。

## 总结

代币经济学设计激励，将利益相关者围绕区块链项目进行调整。下一单元探讨金钱的未来。`,
    wordCount: 1620
  },
  {
    id: 'de-010',
    title: 'Future of Money and Digital Economy',
    titleZh: '金钱与数字经济的未来',
    contentEn: `# Future of Money and Digital Economy

## Learning Objectives
1. Describe major trends shaping the future of money.
2. Explain central bank digital currencies and their role.
3. Discuss the coexistence of traditional and crypto money.
4. Identify challenges and opportunities ahead.
5. Evaluate possible scenarios for the future of money.

## Money in Transition

Money is fundamental to economic life, and it is changing rapidly. The future of money involves central bank digital currencies (CBDCs), stablecoins, cryptocurrencies, decentralized finance, and continued evolution of traditional payment systems. Understanding these forces equips you to navigate coming changes.

Money's functions include medium of exchange, unit of account, and store of value. Digital innovations preserve these functions while changing their implementation. Whether money becomes more centralized or decentralized will shape economies and societies.

## Central Bank Digital Currencies

Central bank digital currencies (CBDCs) are digital forms of national currency issued by central banks. They promise faster payments, financial inclusion, and improved monetary policy tools. Over 130 countries are exploring or piloting CBDCs.

Retail CBDCs serve general consumers, replacing physical cash in digital form. Wholesale CBDCs serve financial institutions for interbank settlement. Both have implications for banking, privacy, and monetary policy.

The Bahamas launched the Sand Dollar; China's digital yuan pilots millions of users. The EU is preparing the digital euro. The Fed has explored a digital dollar but has not committed. Different designs reflect different policy goals.

## Stablecoins and Private Digital Money

Stablecoins are private digital money pegged to fiat currencies. USDC and USDT handle trillions in transactions. They offer crypto benefits—speed, programmability, borderlessness—while maintaining stable value.

Stablecoins raise policy concerns. They depend on issuer reserves; runs on issuers could cause financial instability. They may compete with central bank money. Regulators are developing frameworks for stablecoin oversight, including reserve requirements, audits, and redemption rights.

## Cryptocurrency as Money

Cryptocurrencies like Bitcoin function as alternative stores of value and, in some contexts, mediums of exchange. Bitcoin's fixed supply and decentralized network attract those skeptical of government money. Some countries, including El Salvador, have adopted Bitcoin as legal tender.

Cryptocurrency as money faces challenges. Volatility limits usefulness for everyday transactions. Scalability constrains throughput. Energy consumption is significant for proof-of-work chains. Regulation remains uncertain. Yet adoption continues growing in specific contexts.

## Digital Banking Evolution

Traditional banks are not standing still. They offer increasingly sophisticated digital services. Mobile banking apps, instant payments, and digital wallets are standard. Banks partner with fintechs and develop their own innovations.

Banks' advantages include regulatory compliance, customer relationships, and integration with payment networks. Their disadvantages include legacy systems and slower innovation. The future likely involves banks adapting to digital demands, possibly partnering with or competing against crypto and fintech.

## Payments Innovation

Payments are rapidly evolving. Real-time payment systems, like India's UPI and Brazil's Pix, demonstrate the potential of instant, low-cost transfers. FedNow in the US brings similar capabilities to American consumers.

Cross-border payments have historically been slow and expensive. Innovations including stablecoins, CBDCs, and blockchain-based systems promise faster, cheaper international transfers. Remittances, a lifeline for many families, could particularly benefit.

## Programmable Money

Programmable money embeds rules and logic in money itself. Smart contracts can automatically distribute funds based on conditions. Streaming payments enable real-time salary. Escrow, vesting, and conditional transfers become native capabilities.

This programmability enables new applications but raises questions about control. Who writes the rules? Can rules be changed? Can money be programmed to exclude certain recipients? These questions have political and ethical dimensions.

## Financial Inclusion

Digital money promises financial inclusion for billions without access to traditional banking. Mobile money services like M-Pesa brought financial services to millions in Africa. CBDCs could extend access further. Yet digital exclusion remains a risk: those without smartphones, internet, or digital literacy may be left behind.

Effective inclusion requires intentional design. Simple interfaces, offline functionality, and alternative access channels matter. Without these, digital money widens existing inequalities.

## Monetary Policy in a Digital Age

Digital money complicates monetary policy. CBDCs give central banks direct visibility into transactions, potentially improving policy precision. But they also raise privacy concerns. Stablecoins and cryptocurrencies operate outside traditional policy frameworks.

Central banks worldwide are studying these implications. Some see digital money as a tool for more effective policy; others worry about disintermediation of banks and loss of control. The evolution is ongoing.

## Privacy and Surveillance

Digital money creates new privacy considerations. Cash is anonymous; digital transactions leave traces. CBDCs give central banks potential access to detailed financial activity. Cryptocurrencies on public blockchains are pseudonymous but traceable.

Privacy advocates favor cash and certain privacy coins. Security advocates argue traceability helps combat crime. The balance between privacy and security will shape digital money's design and adoption.

## Geopolitical Implications

Digital money has geopolitical dimensions. Dollar-denominated stablecoins extend US financial influence. CBDCs may enable sanctions-resistant transactions. China's digital yuan could support its international ambitions.

Central banks are studying these implications. The future of money is not just technological but political, with implications for sovereignty, surveillance, and global power.

## Scenarios for the Future

Several scenarios are plausible. Dominant scenario: traditional banking continues but increasingly digital; CBDCs operate alongside stablecoins; cryptocurrencies remain significant but niche. Disruption scenario: decentralized finance displaces traditional banking; CBDCs compete with crypto. Bifurcation scenario: different regions adopt different models, creating fragmented global money.

The outcome depends on technology development, regulatory choices, and user preferences. Uncertainty is high. Active engagement with these trends matters.

## Preparing for the Future

Individuals and organizations should understand digital money trends. Build financial literacy across traditional and digital systems. Stay informed about CBDC developments and regulatory changes. Consider how programmable money might transform your industry. Experiment with digital wallets and payments.

The future of money is being built now. Those who understand the forces shaping it will be better positioned to navigate change.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| CBDC | /ˌsiː biː diː ˈsiː/ | Central bank digital currency | CBDCs digitize national money. |
| cryptocurrency | /ˌkrɪptəˈkʌrənsi/ | Decentralized digital money | Cryptocurrency operates independently. |
| digital wallet | /ˈdɪdʒɪtl/ | App storing payment credentials | Digital wallets enable tap-to-pay. |
| financial inclusion | /faɪˈnænʃl/ | Access to financial services | Financial inclusion expands opportunities. |
| inflation | /ɪnˈfleɪʃn/ | General price increases | Inflation erodes money's value. |
| ledger | /ˈlɛdʒə/ | Record of transactions | Ledgers track money flows. |
| monetary policy | /ˈmʌnətəri/ | Central bank actions on money | Monetary policy shapes economies. |
| money | /ˈmʌni/ | Medium of exchange | Money takes many forms. |
| payment | /ˈpeɪmənt/ | Transfer of value | Payments are digitized. |
| privacy | /ˈpraɪvəsi/ | Protection of financial information | Privacy concerns shape digital money. |
| programmable | /ˈprəʊɡræməbl/ | Containing executable rules | Programmable money embeds logic. |
| remittance | /rɪˈmɪtəns/ | Cross-border personal transfer | Remittances support families abroad. |
| stablecoin | /ˈsteɪblkɔɪn/ | Cryptocurrency pegged to fiat | Stablecoins bridge crypto and traditional money. |
| surveillance | /sɜːˈveɪləns/ | Monitoring of transactions | Surveillance concerns arise. |
| wallet | /ˈwɒlɪt/ | Tool for managing digital money | Wallets hold crypto and fiat. |

## Grammar Focus

### 1. Passive Voice for Money Processes
- *Payments are processed by networks.*
- *Currencies are issued by central banks.*
- *Transactions are recorded on ledgers.*

### 2. Conditional Structures
- *If CBDCs succeed, cash use declines.*
- *Were crypto to displace banks, monetary policy would change.*
- *Should stablecoins fail, trust would collapse.*

### 3. Comparative Forms
- *CBDCs are more centralized than crypto.*
- *Digital payments are faster than cash.*
- *Stablecoins are more stable than Bitcoin.*

### 4. Purpose Clauses
- *CBDCs are issued to modernize payments.*
- *Stablecoins exist to bridge fiat and crypto.*
- *Programmable money is designed to embed logic.*

## Practice Exercises

**1.** Name a function of money.
*Answer: Medium of exchange (or unit of account, store of value).*

**2.** What is a CBDC?
*Answer: Central bank digital currency.*

**3.** Convert to passive: "Networks process payments."
*Answer: Payments are processed by networks.*

**4.** Identify the benefit: instant transfers.
*Answer: Real-time payment systems.*

**5.** Name a CBDC pilot.
*Answer: China's digital yuan (or Sand Dollar, etc.).*

**6.** Convert to conditional: "CBDCs reduce cash use."
*Answer: If CBDCs succeed, cash use declines.*

**7.** What is a stablecoin?
*Answer: Cryptocurrency pegged to fiat currency.*

**8.** Why is privacy a concern?
*Answer: Digital transactions leave traces.*

**9.** Convert to comparative: "Cash is private. Digital is traceable."
*Answer: "Digital transactions are more traceable than cash."*

**10.** What is programmable money?
*Answer: Money with embedded executable rules.*

**11.** Name a financial inclusion benefit.
*Answer: Access for the unbanked.*

**12.** Identify a geopolitical implication.
*Answer: Dollar-denominated stablecoins extend influence.*

**13.** Convert to purpose clause: "CBDCs modernize payments."
*Answer: "CBDCs are issued to modernize payments."*

**14.** What scenario involves bifurcation?
*Answer: Different regions adopting different models.*

**15.** Describe how to prepare.
*Answer: Build digital financial literacy, stay informed.*

## Cultural Notes
1. Cultural attitudes toward cash differ.
2. Trust in government affects CBDC adoption.
3. Privacy norms vary across societies.
4. Generational differences shape adoption.

## Key Phrases
1. *Money is changing rapidly.*
2. *CBDCs digitize national currency.*
3. *Stablecoins bridge crypto and fiat.*
4. *Programmable money embeds logic.*
5. *Financial inclusion expands opportunity.*
6. *Privacy and security must balance.*
7. *Geopolitics shapes money.*
8. *The future is uncertain.*

## Real-World Application

Maria, a freelance consultant working with international clients, uses stablecoins to receive payments without waiting for wire transfers or paying high fees. She converts to local currency through a digital wallet. As CBDCs develop, she expects even smoother cross-border payments. Understanding digital money helps her business stay competitive.

## Summary

The future of money involves CBDCs, stablecoins, cryptocurrencies, and evolving traditional payments. Programmable money, financial inclusion, privacy concerns, and geopolitical dynamics shape this transformation. Understanding these forces equips individuals and organizations to navigate coming change. The course concludes, having explored the foundations, innovations, and frontiers of the digital economy.`,
    contentZh: `# 金钱与数字经济的未来

## 学习目标
1. 描述塑造金钱未来的主要趋势。
2. 解释中央银行数字货币及其作用。
3. 讨论传统和加密货币的共存。
4. 识别未来的挑战和机遇。
5. 评估金钱未来的可能场景。

## 转型中的金钱

金钱是经济生活的基础，它正在迅速变化。

## 中央银行数字货币

中央银行数字货币（CBDC）是由中央银行发行的国家货币的数字形式。

## 稳定币和私人数字货币

稳定币是锚定法定货币的私人数字货币。

## 加密货币作为金钱

比特币等加密货币作为替代价值储存手段发挥作用，在某些情况下作为交换媒介。

## 数字银行演变

传统银行并非停滞不前。

## 支付创新

支付正在迅速发展。

## 可编程金钱

可编程金钱将规则和逻辑嵌入金钱本身。

## 金融包容

数字金钱承诺为没有传统银行服务的数十亿人提供金融包容。

## 数字时代的货币政策

数字货币使货币政策变得复杂。

## 隐私和监控

数字货币创造了新的隐私考虑。

## 地缘政治影响

数字货币具有地缘政治维度。

## 未来的场景

几种场景是可能的。

## 为未来做准备

个人和组织应该了解数字货币趋势。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| CBDC 中央银行数字货币 | /siː biː diː/ | 中央银行数字货币 | CBDC使国家货币数字化。 |
| cryptocurrency 加密货币 | /ˌkrɪptəˈkʌrənsi/ | 去中心化数字货币 | 加密货币独立运行。 |
| digital wallet 数字钱包 | /ˈdɪdʒɪtl/ | 存储支付凭证的应用 | 数字钱包支持点击支付。 |
| financial inclusion 金融包容 | /faɪˈnænʃl/ | 金融服务可及性 | 金融包容扩大机会。 |
| inflation 通货膨胀 | /ɪnˈfleɪʃn/ | 一般价格上涨 | 通货膨胀侵蚀金钱价值。 |
| monetary policy 货币政策 | /ˈmʌnətəri/ | 中央银行对货币的行动 | 货币政策塑造经济。 |
| money 金钱 | /ˈmʌni/ | 交换媒介 | 金钱有多种形式。 |
| privacy 隐私 | /ˈpraɪvəsi/ | 财务信息保护 | 隐私问题塑造数字货币。 |
| programmable 可编程 | /ˈprəʊɡræməbl/ | 包含可执行规则 | 可编程金钱嵌入逻辑。 |
| remittance 汇款 | /rɪˈmɪtəns/ | 跨境个人转账 | 汇款支持海外家庭。 |
| stablecoin 稳定币 | /ˈsteɪblkɔɪn/ | 锚定法币的加密货币 | 稳定币桥接加密和传统货币。 |
| surveillance 监控 | /sɜːˈveɪləns/ | 交易监控 | 监控问题出现。 |
| wallet 钱包 | /ˈwɒlɪt/ | 管理数字货币的工具 | 钱包持有加密货币和法币。 |

## 语法重点

### 1. 金钱过程被动
- *付款由网络处理。*
- *货币由中央银行发行。*

## 2. 条件结构
- *如果CBDC成功，现金使用就会减少。*
- *如果加密货币取代银行，货币政策就会改变。*

## 3. 比较形式
- *CBDC比加密货币更集中。*
- *数字支付比现金更快。*

## 4. 目的从句
- *CBDC的发行是为了使支付现代化。*
- *稳定币的存在是为了桥接法币和加密货币。*

## 练习题

**1.** 说出金钱的一个功能。
*答案：交换媒介。*

**2.** 什么是CBDC？
*答案：中央银行数字货币。*

**3.** 改写为被动。
*答案：付款由网络处理。*

**4.** 识别好处：即时转账。
*答案：实时支付系统。*

**5.** 说一个CBDC试点。
*答案：中国的数字人民币。*

**6.** 转换为条件句。
*答案：如果CBDC成功，现金使用就会减少。*

**7.** 什么是稳定币？
*答案：锚定法币的加密货币。*

**8.** 为什么隐私是问题？
*答案：数字交易留下痕迹。*

**9.** 转换为比较句。
*答案："数字交易比现金更可追溯。"*

**10.** 什么是可编程金钱？
*答案：带有嵌入可执行规则的货币。*

**11.** 说一个金融包容好处。
*答案：无银行账户者的可及性。*

**12.** 识别地缘政治影响。
*答案：美元稳定币扩大影响力。*

**13.** 转换为目的从句。
*答案："CBDC的发行是为了使支付现代化。"*

**14.** 什么场景涉及分裂？
*答案：不同地区采用不同模式。*

**15.** 描述如何准备。
*答案：建立数字金融素养，保持信息灵通。*

## 文化注释
1. 对现金的文化态度因情况而异。
2. 对政府的信任影响CBDC的采用。
3. 隐私规范因社会而异。
4. 代际差异塑造采用。

## 关键短语
1. *金钱正在迅速变化。*
2. *CBDC使国家货币数字化。*
3. *稳定币桥接加密和法币。*
4. *可编程金钱嵌入逻辑。*
5. *金融包容扩大机会。*
6. *隐私和安全必须平衡。*
7. *地缘政治塑造金钱。*
8. *未来是不确定的。*

## 现实应用

Maria，一位与国际客户合作的自由职业顾问，使用稳定币接收付款，无需等待电汇或支付高额费用。

## 总结

金钱的未来涉及CBDC、稳定币、加密货币和不断发展的传统支付。本课程总结，已经探讨了数字经济的基础、创新和前沿。`,
    wordCount: 1600
  },
];