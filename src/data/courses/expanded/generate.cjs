// BUILD-ONLY TOOL — not imported by the app and not part of the runtime bundle.
// This generator writes the authored `tech-english.ts` course expansion file
// once during content authoring. The generated .ts file is checked in and is
// the source of truth at runtime; re-running this script is only needed when
// regenerating that one file. It must never be executed by the Vite build.

const fs = require('fs');
const path = require('path');

const dir = path.dirname(__filename || 'E:\\opencode work\\菜500\\src\\data\\courses\\expanded\\tech-english.ts');

const techEnglishContent = `import type { CourseUnit } from '../../types';

export const techEnglishUnits: CourseUnit[] = [
  {
    id: 'tech-001',
    title: 'Artificial Intelligence and Machine Learning',
    titleZh: '人工智能与机器学习',
    contentEn: \`## Learning Objectives
By the end of this unit, you will be able to:
- Explain core AI and ML concepts in English
- Discuss neural networks, deep learning, and natural language processing
- Articulate the ethical implications of AI deployment
- Participate in technical discussions about AI applications

## Unit Content

Artificial intelligence (AI) refers to computer systems designed to perform tasks that typically require human intelligence, including visual perception, speech recognition, decision-making, and language translation. Machine learning (ML), a subset of AI, enables systems to learn and improve from experience without being explicitly programmed. Together, these technologies are reshaping industries from healthcare to finance, from transportation to entertainment.

The foundation of machine learning rests on several key paradigms. Supervised learning uses labeled datasets to train algorithms that classify data or predict outcomes. The algorithm receives input-output pairs and learns to map new inputs to correct outputs. Common supervised algorithms include linear regression, logistic regression, decision trees, random forests, and support vector machines. Each algorithm has strengths suited to particular problem types.

Unsupervised learning operates on unlabeled data, discovering hidden patterns without predefined correct answers. Clustering algorithms group similar data points together — k-means, hierarchical clustering, and DBSCAN are widely used approaches. Dimensionality reduction techniques like principal component analysis (PCA) and t-SNE help visualize high-dimensional data.

Reinforcement learning trains agents through trial and error, rewarding desired behaviors and penalizing undesirable ones. The agent interacts with an environment, receives feedback in the form of rewards or penalties, and learns optimal strategies through repeated experimentation. This approach has achieved remarkable results in game playing (AlphaGo), robotics, and autonomous navigation.

Neural networks are computational systems inspired by biological neural networks in the brain. A basic neural network consists of layers of interconnected nodes: an input layer receives data, hidden layers process information, and an output layer produces predictions. Deep learning uses neural networks with many hidden layers, learning hierarchical representations of data. Convolutional neural networks (CNNs) excel at image recognition, while recurrent neural networks (RNNs) process sequential data like text and speech.

Transfer learning has democratized deep learning by allowing practitioners to adapt pre-trained models to new tasks. Instead of training from scratch, researchers fine-tune existing models, reducing computational costs and data requirements dramatically.

Natural language processing (NLP) enables computers to understand, interpret, and generate human language. Modern NLP leverages transformer architectures like BERT and GPT, which use attention mechanisms to capture long-range dependencies. Large language models (LLMs) demonstrate emergent capabilities including text generation, translation, summarization, and question answering.

AI applications permeate modern life: recommendation systems, virtual assistants, autonomous vehicles, medical imaging analysis, and fraud detection. Ethical AI encompasses fairness, transparency, accountability, privacy, and safety. Bias in training data can perpetuate societal inequalities, making responsible AI development essential.

## Vocabulary Table

| Word/Phrase | Phonetic | Definition | Example |
|-------------|----------|------------|---------|
| neural network | /ˈnjʊərəl ˈnetwɜːrk/ | Computing system inspired by biological neural networks | Neural networks power image recognition systems. |
| supervised learning | /səˈpɜːrvɪzd ˈlɜːrnɪŋ/ | ML approach using labeled training data | Supervised learning requires paired input-output data. |
| unsupervised learning | /ʌnˈsəːrvɪzd ˈlɜːrnɪŋ/ | ML approach finding patterns in unlabeled data | Unsupervised learning discovers natural groupings. |
| reinforcement learning | /riːˈɪnfɔːrsmənt ˈlɜːrnɪŋ/ | Training agents through rewards and penalties | Reinforcement learning trains game-playing agents. |
| deep learning | /diːp ˈlɜːrnɪŋ/ | ML using neural networks with multiple layers | Deep learning requires substantial computational resources. |
| convolutional neural network | /ˌkɒnvəˈluːʃənl ˈnjʊərəl ˈnetwɜːrk/ | Neural network for grid-like data such as images | CNNs detect visual patterns at multiple scales. |
| transformer | /trænsˈfɔːrmər/ | Architecture using attention mechanisms | Transformers revolutionized natural language processing. |
| natural language processing | /ˈnætʃrəl ˈlæŋɡwɪdʒ prəˈsɛsɪŋ/ | AI field dealing with human language | NLP powers chatbots and translation services. |
| fine-tuning | /faɪn ˈtjuːnɪŋ/ | Adjusting a pre-trained model for a specific task | Fine-tuning adapts models to domain-specific data. |
| bias | /ˈbaɪəs/ | Systematic error or prejudice in data or algorithms | Training data bias can produce discriminatory outcomes. |
| feature extraction | /ˈfiːtʃər ɪkˈstrækʃən/ | Identifying relevant variables from raw data | Feature extraction reduces dimensionality. |
| overfitting | /ˌoːvərˈfɪtɪŋ/ | Model learning noise instead of general patterns | Regularization techniques prevent overfitting. |
| inference | /ˈɪnfərəns/ | Using a trained model to make predictions | Real-time inference requires optimized models. |
| training data | /ˈtreɪnɪŋ ˈdeɪtə/ | Dataset used to teach an ML model | Training data quality determines model performance. |
| algorithm | /ˈælɡərɪðəm/ | Step-by-step computational procedure | The algorithm processes thousands of records per second. |

## Grammar Points

**1. Technical Passive Voice**
In technical writing, passive voice is preferred when the agent is unknown or unimportant:
- "The model is trained on labeled datasets."
- "Neural networks are composed of interconnected nodes."
- "Data is preprocessed before training begins."

**2. Conditional Structures for Technical Scenarios**
- First conditional: "If the model overfits, regularization techniques are applied."
- Second conditional: "If more data were available, accuracy would improve."
- Zero conditional: "If data is biased, outcomes become discriminatory."

**3. Nominalization in Technical Writing**
- "The system learns" → "The learning process occurs"
- "We analyze data" → "Data analysis reveals"
- "Results improve" → "Improvement in results is observed"

**4. Comparative Structures**
- "CNNs outperform RNNs on image classification tasks."
- "Transfer learning is more efficient than training from scratch."
- "This method reduces computational cost by an order of magnitude."

**5. Hedging Language**
- "Results suggest that the model generalizes well."
- "The approach appears promising for real-time applications."
- "This finding may indicate underlying biases in the training data."

## Practice Exercises

**Exercise 1: Multiple Choice**
Which type of machine learning uses labeled data for training?
A) Unsupervised learning  B) Reinforcement learning  C) Supervised learning  D) Semi-supervised learning

**Exercise 2: Fill in the Blank**
Complete: "The ________ uses attention mechanisms to weigh the relevance of different words." (transformer)

**Exercise 3: Translation Task**
Translate into English: "深度学习模型在图像识别任务中表现出色，但需要大量计算资源。"

**Exercise 4: Multiple Choice**
What is the primary purpose of transfer learning?
A) Increase training time  B) Adapt pre-trained models to new tasks  C) Collect more data  D) Design new architectures

**Exercise 5: Discussion Question**
Explain the difference between supervised and unsupervised learning. Provide one example of each.

**Exercise 6: Sentence Construction**
Using the word "bias," write a sentence explaining why diverse training data is important.

**Exercise 7: Error Identification**
Identify and correct: "The algorithm is trained by us on a dataset and it perform well on test data."

**Exercise 8: Vocabulary Matching**
Match each term with its definition:
1. Overfitting — a) Using labeled data
2. Inference — b) Making predictions with a trained model
3. Supervised learning — c) Model learning noise instead of patterns
4. Feature extraction — d) Identifying relevant variables from data

## Cultural Notes

AI research has international roots, with significant contributions from the US, Canada, UK, China, France, Germany, and Japan. The term "artificial intelligence" was coined at the Dartmouth Conference in 1956. Different countries approach AI regulation differently — the EU has implemented comprehensive regulations, while the US relies on sector-specific guidelines. AI ethics debates often reflect cultural values, with Western perspectives emphasizing individual privacy and Eastern perspectives prioritizing collective welfare.\`,
    contentZh: \`## 学习目标
学完本单元后，你将能够：
- 用英语解释AI和ML的核心概念
- 讨论神经网络、深度学习和自然语言处理
- 阐述AI部署的伦理影响
- 参与关于AI应用的技术讨论

## 单元内容

人工智能（AI）是指设计用来执行通常需要人类智能的任务的计算机系统，包括视觉感知、语音识别、决策制定和语言翻译。机器学习（ML）是AI的一个子集，使系统能够从经验中学习和改进，而无需明确编程。这些技术正在重塑从医疗保健到金融、从交通到娱乐的各个行业。

机器学习的基础建立在几个关键范式之上。监督学习使用标记的数据集来训练对数据进行分类或预测结果的算法。该算法接收输入-输出对，并学习将新的输入映射到正确的输出。常见的监督算法包括线性回归、逻辑回归、决策树、随机森林和支持向量机。

无监督学习在未标记的数据上操作，无需预定义的正确答案即可发现隐藏模式。聚类算法将相似的数据点分组在一起——k均值、层次聚类和DBSCAN是广泛使用的方法。降维技术如主成分分析（PCA）和t-SNE有助于可视化高维数据。

强化学习通过试错训练代理，奖励期望的行为，惩罚不期望的行为。代理与环境交互，以奖励或惩罚的形式接收反馈，并通过重复实验学习最优策略。这种方法在游戏（AlphaGo）、机器人技术和自主导航方面取得了显著成果。

神经网络是受大脑中生物神经网络启发的计算系统。基本的神经网络由互连的节点层组成：输入层接收数据，隐藏层处理信息，输出层产生预测。深度学习使用具有许多隐藏层的神经网络，学习数据的分层表示。卷积神经网络（CNN）在图像识别方面表现出色，而循环神经网络（RNN）处理文本和语音等序列数据。

迁移学习通过允许从业者将预训练模型适应新任务，使深度学习民主化。研究人员无需从头开始训练，而是微调现有模型，显著降低了计算成本和数据需求。

自然语言处理（NLP）使计算机能够理解、解释和生成人类语言。现代NLP利用Transformer架构，如BERT和GPT，使用注意力机制捕捉长程依赖关系。大型语言模型（LLM）展现出包括文本生成、翻译、摘要和问答在内的涌现能力。

AI应用渗透到现代生活中：推荐系统、虚拟助手、自动驾驶汽车、医学影像分析和欺诈检测。负责任的AI包括公平性、透明度、问责制、隐私和安全性。训练数据中的偏见可能延续社会不平等，使得负责任的AI开发至关重要。

## 词汇表

| 词汇/短语 | 音标 | 定义 | 例句 |
|-----------|------|------|------|
| neural network | /ˈnjʊərəl ˈnetwɜːrk/ | 受生物神经网络启发的计算系统 | Neural networks power image recognition systems. |
| supervised learning | /səˈpɜːrvɪzd ˈlɜːrnɪŋ/ | 使用标记训练数据的ML方法 | Supervised learning requires paired input-output data. |
| unsupervised learning | /ʌnˈsəːrvɪzd ˈlɜːrnɪŋ/ | 在未标记数据中发现模式的ML方法 | Unsupervised learning discovers natural groupings. |
| reinforcement learning | /riːˈɪnfɔːrsmənt ˈlɜːrnɪŋ/ | 通过奖励和惩罚训练代理 | Reinforcement learning trains game-playing agents. |
| deep learning | /diːp ˈlɜːrnɪŋ/ | 使用多层神经网络的ML | Deep learning requires substantial computational resources. |
| convolutional neural network | /ˌkɒnvəˈluːʃənl ˈnjʊərəl ˈnetwɜːrk/ | 为网格数据设计的神经网络 | CNNs detect visual patterns at multiple scales. |
| transformer | /trænsˈfɔːrmər/ | 使用注意力机制处理序列的架构 | Transformers revolutionized natural language processing. |
| natural language processing | /ˈnætʃrəl ˈlæŋɡwɪdʒ prəˈsɛsɪŋ/ | 处理人类语言理解的AI领域 | NLP powers chatbots and translation services. |
| fine-tuning | /faɪn ˈtjuːnɪŋ/ | 调整预训练模型以适应特定任务 | Fine-tuning adapts models to domain-specific data. |
| bias | /ˈbaɪəs/ | 数据或算法中的系统性错误或偏见 | Training data bias can produce discriminatory outcomes. |
| feature extraction | /ˈfiːtʃər ɪkˈstrækʃən/ | 从原始数据中识别相关变量 | Feature extraction reduces dimensionality. |
| overfitting | /ˌoːvərˈfɪtɪŋ/ | 模型学习噪声而非一般模式 | Regularization techniques prevent overfitting. |
| inference | /ˈɪnfərəns/ | 使用训练好的模型进行预测 | Real-time inference requires optimized models. |
| training data | /ˈtreɪnɪŋ ˈdeɪtə/ | 用于训练ML模型的数据集 | Training data quality determines model performance. |
| algorithm | /ˈælɡərɪðəm/ | 逐步计算程序 | The algorithm processes thousands of records per second. |

## 语法要点

**1. 技术被动语态**
在技术写作中，当施动者未知或不重要时，首选被动语态：
- "The model is trained on labeled datasets."
- "Neural networks are composed of interconnected nodes."
- "Data is preprocessed before training begins."

**2. 技术场景的条件结构**
- 第一条件句："If the model overfits, regularization techniques are applied."
- 第二条件句："If more data were available, accuracy would improve."
- 零条件句："If data is biased, outcomes become discriminatory."

**3. 技术写作中的名词化**
- "The system learns" → "The learning process occurs"
- "We analyze data" → "Data analysis reveals"
- "Results improve" → "Improvement in results is observed"

**4. 比较结构**
- "CNNs outperform RNNs on image classification tasks."
- "Transfer learning is more efficient than training from scratch."
- "This method reduces computational cost by an order of magnitude."

**5. 模糊语言**
- "Results suggest that the model generalizes well."
- "The approach appears promising for real-time applications."
- "This finding may indicate underlying biases in the training data."

## 练习

**练习1：选择题**
哪种机器学习使用标记数据进行训练？
A) 无监督学习  B) 强化学习  C) 监督学习  D) 半监督学习

**练习2：填空题**
完成句子："________使用注意力机制来衡量不同词的相关性。"（transformer）

**练习3：翻译练习**
将以下内容翻译成英文："深度学习模型在图像识别任务中表现出色，但需要大量计算资源。"

**练习4：选择题**
迁移学习的主要目的是什么？
A) 增加训练时间  B) 将预训练模型适应新任务  C) 收集更多数据  D) 设计新架构

**练习5：讨论题**
用自己的话解释监督学习和无监督学习的区别。各举一个例子。

**练习6：造句练习**
用"bias"一词写一个句子，解释为什么多样化训练数据很重要。

**练习7：错误识别**
找出并纠正错误："The algorithm is trained by us on a dataset and it perform well on test data."

**练习8：词汇匹配**
将每个术语与其正确定义匹配：
1. Overfitting — a) 使用标记数据
2. Inference — b) 使用训练好的模型进行预测
3. Supervised learning — c) 模型学习噪声而非模式
4. Feature extraction — d) 从数据中识别相关变量

## 文化注释

人工智能研究具有国际根源，美国、加拿大、英国、中国、法国、德国和日本都做出了重大贡献。"人工智能"一词于1956年在达特茅斯会议上创造。不同国家以不同方式处理AI监管——欧盟实施了全面的法规，而美国则依赖特定部门的指导方针。AI伦理辩论通常反映文化价值观，西方观点强调个人隐私，东方观点优先考虑集体福祉。\`,
    wordCount: 2200
  },
`;

fs.writeFileSync('E:\\opencode work\\菜500\\src\\data\\courses\\expanded\\tech-english.ts', techEnglishContent, 'utf8');
console.log('tech-english.ts written successfully');
