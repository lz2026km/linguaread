import type { CourseUnit } from '../../../types';

export const aiFluencyUnits: CourseUnit[] = [
  {
    id: 'aif-001',
    title: 'AI Literacy Foundations',
    titleZh: 'AI素养基础',
    contentEn: `# AI Literacy Foundations

## Learning Objectives
1. Define artificial intelligence and distinguish its major subfields.
2. Identify everyday AI applications and their social impact.
3. Explain how data, algorithms, and compute interact to produce AI behavior.
4. Evaluate AI claims with a critical, evidence-based mindset.
5. Communicate clearly about AI with non-technical audiences.

## Why AI Literacy Matters

Artificial intelligence now touches nearly every domain of modern life, from the recommendations that shape what we watch and buy to the systems that screen resumes, approve loans, and assist doctors. Because AI quietly shapes so many decisions, understanding its basic workings is no longer reserved for computer scientists. AI literacy, defined as the ability to understand, evaluate, and communicate about AI technologies, has become a foundational skill for professionals, students, parents, and citizens.

An AI-literate person does not need to write code. They understand what kinds of problems AI solves well, where it fails, and how to ask informed questions about automated decisions. They can read a product description, recognize when a system uses machine learning, and identify potential issues such as bias, privacy risk, or over-reliance on automation. They also understand that AI is a tool built by humans, shaped by training data, and embedded in social and economic systems.

## Core Concepts in Plain Language

At the broadest level, AI is the science of building computer systems that perform tasks traditionally requiring human intelligence. Within AI sits machine learning, a family of techniques that let computers learn patterns from data rather than follow hand-written rules. Deep learning, a subset of machine learning, uses layered neural networks that have driven recent breakthroughs in image, speech, and language tasks.

Three ideas underpin all AI systems. First, data is the raw material: every model is trained on examples, and the quality, quantity, and representativeness of that data shape its behavior. Second, algorithms are the procedures that turn data into predictions or decisions. Third, compute provides the processing power needed to train and run models. When you read about AI progress, ask which of these three ingredients is changing and how.

## Everyday AI Applications

Recommendation engines on streaming platforms use collaborative filtering, a classical machine learning technique, to suggest content based on patterns across millions of users. Voice assistants combine speech recognition, natural language understanding, and speech synthesis to converse with users. Navigation apps use AI to predict travel times, route around traffic, and even suggest departure times. Email services use AI to filter spam, categorize messages, and draft replies.

In industry, manufacturers use computer vision to detect product defects on assembly lines. Banks use models to score credit risk and detect fraudulent transactions. Hospitals deploy AI to flag potential tumors in medical images and to predict patient deterioration. These applications are not future possibilities; they are deployed today and shape outcomes that affect millions.

## Critical Evaluation of AI Claims

Not every product labeled "AI" actually uses intelligent techniques. Some systems are simple rule engines that vendors market with the AI label. Be skeptical when claims lack specifics: what data was used, what task does the model perform, how was it evaluated, and what are its limitations? Vendors who can answer these questions transparently are more trustworthy.

Be especially cautious about three patterns. First, vendors sometimes claim superhuman performance without disclosing dataset limitations. Second, pilot results are not the same as production performance; real-world data often differs from training data. Third, AI systems can produce confident but incorrect outputs, sometimes called hallucinations, especially large language models.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| algorithm | /ˈælɡərɪðəm/ | A step-by-step procedure | The recommendation algorithm ranks videos. |
| artificial intelligence | /ˌɑːrtɪˈfɪʃl/ | Computer systems performing intelligent tasks | AI now powers translation tools. |
| bias | /ˈbaɪəs/ | Systematic error in outputs | The model showed bias. |
| data | /ˈdeɪtə/ | Raw facts used for training | High-quality data is essential. |
| deep learning | /ˌdiːp ˈlɜːrnɪŋ/ | ML using layered neural networks | Deep learning excels at images. |
| hallucination | /həˌluːsɪˈneɪʃn/ | A confident but incorrect output | The chatbot hallucinated. |
| machine learning | /məˈʃiːn/ | Algorithms that learn from data | ML powers spam filters. |
| model | /ˈmɒdl/ | A representation learned from data | The model predicts churn. |
| neural network | /ˈnjʊərəl/ | A brain-inspired structure | Networks contain layers. |
| training | /ˈtreɪnɪŋ/ | Fitting a model to data | Training requires data. |

## Grammar Focus

### 1. Defining Terms with Appositives
- *Artificial intelligence, a branch of computer science, builds intelligent systems.*
- *Machine learning, a subset of AI, learns from data.*
- *Deep learning, the most data-hungry approach, uses layered networks.*

### 2. Passive Voice for Process Focus
- *The model is trained on millions of examples.*
- *Predictions are generated in real time.*
- *Decisions are explained to users.*

### 3. Conditional Structures
- *If the data is biased, the model will reproduce that bias.*
- *Were a system to deploy without testing, it would risk harm.*
- *Should errors appear, the team must investigate.*

### 4. Comparative Language
- *Deep learning is more data-hungry than classical ML.*
- *Unlike rule-based systems, neural networks learn automatically.*
- *Supervised learning requires labels, whereas unsupervised does not.*

## Practice Exercises

**1.** Define AI in one sentence.
*Answer: AI is the discipline of building systems that perform tasks requiring human intelligence.*

**2.** Name three everyday AI applications.
*Answer: Recommendation engines, voice assistants, navigation apps.*

**3.** True or false: AI literacy is only for programmers.
*Answer: False. It is valuable for anyone.*

**4.** Rewrite in passive: "Engineers trained the model on millions of images."
*Answer: The model was trained on millions of images by engineers.*

**5.** Explain why pilot results may differ from production results.
*Answer: Real-world data differs from training data.*

**6.** What is a hallucination?
*Answer: A confident but incorrect AI output.*

**7.** Suggest two questions to ask a vendor claiming AI capabilities.
*Answer: What data was used, and how was fairness evaluated?*

**8.** Convert to conditional: "Bias causes predictions."
*Answer: If the data is biased, predictions will be biased.*

**9.** Describe the relationship between AI, ML, and deep learning.
*Answer: AI is the broadest; ML is a subset; deep learning is a subset of ML.*

**10.** Why is data quality crucial?
*Answer: Poor data leads to poor models.*

## Cultural Notes
1. The term "artificial intelligence" was coined at the 1956 Dartmouth workshop.
2. Different countries regulate AI differently; the EU's AI Act and US sectoral rules reflect distinct philosophies.
3. AI is reshaping cultural production, raising questions about authorship.
4. Indigenous communities are contributing data sovereignty frameworks.

## Key Phrases
1. *AI augments rather than replaces expertise.*
2. *Data quality shapes model behavior.*
3. *Transparency builds trust.*
4. *Critical evaluation protects users.*
5. *Literacy empowers citizenship.*
6. *Bias mitigation is ongoing.*
7. *Human oversight remains essential.*
8. *AI is a tool, not magic.*

## Real-World Application

Consider Maria, a public library director. Her library introduced an AI chatbot to help patrons find books. Maria is not a programmer, but her AI literacy lets her ask informed questions about training data, conversation storage, and uncertainty handling. She establishes escalation paths to human librarians, ensures patron data is not used without consent, and publishes a transparent privacy notice. Because she understands AI, Maria protects patrons while benefiting from automation.

## Summary

AI literacy is a foundational skill. Understanding core concepts, recognizing applications, and evaluating claims critically empowers individuals and organizations to use AI responsibly. The next units build on these foundations with deeper explorations of machine learning, prompt engineering, ethics, and AI's impact across industries.`,
    contentZh: `# AI素养基础

## 学习目标
1. 定义人工智能并区分其主要子领域。
2. 识别日常AI应用及其社会影响。
3. 解释数据、算法和算力如何相互作用产生AI行为。
4. 批判性地评估AI声明。
5. 与非技术受众清晰沟通AI。

## 为什么AI素养很重要

人工智能如今几乎触及现代生活的每个领域。AI素养——理解、评估和沟通AI技术的能力——已成为专业人士、学生、家长和公民的基础技能。

## 核心概念

在最广泛的层面上，AI是构建执行传统上需要人类智能任务的计算机系统的科学。机器学习让计算机从数据中学习模式。深度学习使用分层神经网络。

数据是原材料。算法是将数据转化为预测的过程。算力提供训练和运行模型所需的处理能力。

## 日常AI应用

推荐引擎使用协同过滤。语音助手结合多种AI技术。导航应用使用AI预测旅行时间。电子邮件服务使用AI过滤垃圾邮件。

## 批判性评估

并非每个标注"AI"的产品都使用智能技术。当声明缺乏具体细节时要保持怀疑。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| algorithm 算法 | /ˈælɡərɪðəm/ | 解决问题的逐步过程 | 推荐算法对视频排序。 |
| artificial intelligence 人工智能 | /ˌɑːrtɪˈfɪʃl/ | 执行类人任务的计算机系统 | AI为翻译工具提供动力。 |
| bias 偏见 | /ˈbaɪəs/ | 模型输出中的系统性错误 | 模型表现出偏见。 |
| data 数据 | /ˈdeɪtə/ | 用于训练的原始事实 | 高质量数据至关重要。 |
| deep learning 深度学习 | /ˌdiːp/ | 使用分层神经网络的ML | 深度学习擅长图像。 |
| hallucination 幻觉 | /həˌluːsɪˈneɪʃn/ | 自信但不正确的输出 | 聊天机器人幻觉。 |
| machine learning 机器学习 | /məˈʃiːn/ | 从数据中学习模式的算法 | ML为垃圾邮件过滤器提供动力。 |
| model 模型 | /ˈmɒdl/ | 从数据中学习的表示 | 模型预测流失。 |
| neural network 神经网络 | /ˈnjʊərəl/ | 受大脑启发的结构 | 网络包含层。 |
| training 训练 | /ˈtreɪnɪŋ/ | 将模型拟合到数据 | 训练需要数据。 |

## 语法重点

### 1. 同位语定义术语
- *人工智能，作为计算机科学的一个分支，构建智能系统。*
- *机器学习，AI的一个子集，从数据中学习。*

### 2. 被动语态
- *该模型在数百万示例上训练。*
- *预测实时生成。*

### 3. 条件结构
- *如果数据有偏见，模型将重现该偏见。*
- *如果系统未经测试就部署，它将面临风险。*

### 4. 比较语言
- *深度学习比经典ML更需要数据。*
- *与基于规则的系统不同，神经网络自动学习。*

## 练习题

**1.** 用一句话定义AI。
*答案：构建执行需要人类智能任务的系统的学科。*

**2.** 说出三个日常AI应用。
*答案：推荐引擎、语音助手、导航应用。*

**3.** 判断对错：AI素养只适用于程序员。
*答案：错误。*

**4.** 改写为被动语态。
*答案：模型由工程师在数百万图像上训练。*

**5.** 为什么试点结果可能不同于生产结果？
*答案：真实数据与训练数据不同。*

**6.** 什么是幻觉？
*答案：自信但不正确的AI输出。*

**7.** 向供应商提出两个问题。
*答案：使用什么数据？如何评估公平性？*

**8.** 转换为条件句。
*答案：如果数据有偏见，预测将带有偏见。*

**9.** AI、ML和深度学习之间的关系。
*答案：AI最广泛；ML是子集；深度学习是ML的子集。*

**10.** 为什么数据质量至关重要？
*答案：差数据导致差模型。*

## 文化注释
1. "人工智能"一词在1956年达特茅斯研讨会上被提出。
2. 不同国家以不同方式监管AI。
3. AI重塑文化生产。
4. 原住民社区贡献数据主权框架。

## 关键短语
1. *AI增强而非取代专业知识。*
2. *数据质量塑造模型行为。*
3. *透明度建立信任。*
4. *批判性评估保护用户。*
5. *素养赋能公民。*
6. *偏见缓解是持续的。*
7. *人类监督至关重要。*
8. *AI是工具而非魔法。*

## 现实应用

Maria是一位图书馆馆长。她引入AI聊天机器人。她的AI素养让她能够提出明智问题，并保护读者。

## 总结

AI素养是现代世界的基础技能。理解核心概念、识别应用和批判性评估使个人和组织能够负责任地使用AI。后续单元将探讨机器学习、提示工程、伦理以及行业影响。`,
    wordCount: 1620
  },
  {
    id: 'aif-002',
    title: 'Machine Learning Basics',
    titleZh: '机器学习基础',
    contentEn: `# Machine Learning Basics

## Learning Objectives
1. Distinguish supervised, unsupervised, and reinforcement learning.
2. Explain how training data, features, and labels interact.
3. Describe the role of train/test splits and validation.
4. Recognize overfitting, underfitting, and generalization.
5. Apply basic ML concepts to real-world problems.

## What Machine Learning Is

Machine learning is a branch of artificial intelligence focused on building systems that learn from data. Instead of writing explicit rules, machine learning engineers feed examples to an algorithm that adjusts internal parameters to map inputs to outputs. After training, the model can make predictions on new, unseen data. This paradigm has proven powerful for problems where writing rules by hand is impractical, such as recognizing faces, translating languages, or detecting fraud.

A common metaphor is teaching a child to recognize animals. You do not program rules about ear shape, fur color, or tail length; you show many labeled pictures and let the child internalize patterns. Machine learning works similarly, although the underlying mathematics is very different.

## The Three Main Paradigms

Supervised learning trains a model on labeled examples, pairs of inputs and known outputs. The model learns to map inputs to outputs and is then used to predict outputs for new inputs. Email spam detection is supervised: the model sees many emails labeled "spam" or "not spam" and learns to classify new ones. Regression, classification, and object detection are common supervised tasks.

Unsupervised learning finds patterns in unlabeled data. The model receives only inputs and must discover structure, such as clusters or anomalies. Customer segmentation uses unsupervised learning to group shoppers with similar behaviors, even without predefined categories. Dimensionality reduction compresses high-dimensional data into fewer dimensions while preserving structure.

Reinforcement learning trains an agent to take actions in an environment to maximize cumulative reward. The agent receives feedback in the form of rewards or penalties and learns a policy that maps states to actions. Reinforcement learning underlies game-playing systems such as AlphaGo, robotic control, and certain recommendation strategies.

## Features, Labels, and Datasets

In supervised learning, the features are the input variables the model uses to make predictions, such as a customer's age, purchase history, or location. The label is the target output, such as "will repay loan" or "will not repay loan." A dataset is a collection of examples, each with features and, in supervised learning, a label.

Data quality is paramount. If the training data is biased, the model will reproduce that bias. If the data is incomplete, the model will struggle to generalize. If the data does not match production conditions, the model will underperform when deployed. Practitioners spend much time on data collection, cleaning, and validation, often more than on model architecture.

## Training, Validation, and Testing

A standard practice is to split the dataset into three parts. The training set is used to fit model parameters. The validation set is used to tune hyperparameters and select the best model. The test set is held out until the end to estimate how the final model will perform on new data.

This separation is critical because models can memorize training examples rather than learn general patterns. A model that scores 99 percent on training data but 60 percent on test data has memorized rather than learned.

## Generalization and Overfitting

Generalization is the ability of a trained model to perform accurately on new data. Overfitting occurs when a model learns the training data too well, capturing noise rather than signal. Underfitting occurs when a model is too simple to capture the underlying patterns.

Techniques to combat overfitting include collecting more data, simplifying the model, using regularization, applying dropout, and employing early stopping. Cross-validation provides more reliable estimates when data is scarce.

## A Concrete Example

Imagine building a model to predict house prices. Features include square footage, number of bedrooms, neighborhood, age, and lot size. The label is the sale price. You collect thousands of past sales, clean the data, and split into training, validation, and test sets. A simple linear regression might predict price from square footage, but a more complex model such as gradient boosting might capture nonlinear interactions. After tuning on the validation set, you evaluate on the test set. If the model performs well and feature importances make sense, you deploy.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| classification | /ˌklæsɪfɪˈkeɪʃn/ | Predicting a category | Classification separates spam. |
| cross-validation | /krɒs/ | Rotating validation across folds | Cross-validation gives reliable estimates. |
| dataset | /ˈdeɪtəset/ | A collection of records | The dataset has many examples. |
| feature | /ˈfiːtʃə/ | An input variable | Square footage is a feature. |
| generalization | /ˌdʒenrəlaɪ/ | Performing well on new data | Generalization is the goal. |
| hyperparameter | /ˌhaɪpər/ | A setting chosen before training | Learning rate is a hyperparameter. |
| label | /ˈleɪbl/ | The target output | The label is the sale price. |
| overfitting | /ˌəʊvəˈfɪtɪŋ/ | Memorizing training data | Overfitting caused test drop. |
| regression | /rɪˈɡreʃn/ | Predicting a continuous value | Regression predicts prices. |
| regularization | /ˌreɡjʊləraɪ/ | A technique to reduce overfitting | Regularization penalizes weights. |
| supervised learning | /ˈsuːpəvaɪzd/ | Learning from labeled examples | Supervised needs labels. |
| test set | /test/ | Held-out data for evaluation | The test set estimates performance. |
| training set | /ˈtreɪnɪŋ/ | Data used to fit parameters | Training contains most examples. |
| underfitting | /ˌʌndər/ | Failing to capture patterns | Underfitting produces poor predictions. |
| unsupervised learning | /ˌʌnˈsuːpəvaɪzd/ | Finding patterns in unlabeled data | Unsupervised clusters customers. |

## Grammar Focus

### 1. Conditionals for ML Hypotheticals
- *If the data is biased, the model will reproduce that bias.*
- *Were we to add more features, accuracy might improve.*
- *Should overfitting appear, we apply regularization.*

### 2. Passive Voice for Process Focus
- *The model was trained on one million examples.*
- *Hyperparameters are tuned on the validation set.*
- *Predictions are generated in batches.*

### 3. Comparative Structures
- *Supervised learning requires labels, whereas unsupervised does not.*
- *Deep learning is more data-hungry than classical ML.*
- *Regularization is often more effective than reducing size.*

### 4. Causative Structures
- *Overfitting causes poor generalization.*
- *More data leads to better performance.*
- *Cross-validation results in reliable estimates.*

## Practice Exercises

**1.** Name the three main ML paradigms.
*Answer: Supervised, unsupervised, reinforcement learning.*

**2.** What is a feature?
*Answer: An input variable used by a model.*

**3.** Why split data into training, validation, and test sets?
*Answer: To fit, tune, and estimate performance.*

**4.** Define overfitting.
*Answer: When a model memorizes training data.*

**5.** Identify the paradigm: predicting house prices.
*Answer: Supervised learning (regression).*

**6.** True or false: Unsupervised learning requires labels.
*Answer: False.*

**7.** Rewrite in passive: "We trained the model overnight."
*Answer: The model was trained overnight.*

**8.** Convert to conditional: "More data improves accuracy."
*Answer: If more data is available, accuracy will improve.*

**9.** Name one technique to combat overfitting.
*Answer: Regularization.*

**10.** Define generalization.
*Answer: Performing accurately on new data.*

**11.** What is a hyperparameter?
*Answer: A setting chosen before training.*

**12.** Identify the paradigm: an agent learns to play chess.
*Answer: Reinforcement learning.*

**13.** Explain underfitting.
*Answer: When a model is too simple to capture patterns.*

**14.** Why is data quality important?
*Answer: Poor data leads to poor models.*

**15.** Describe cross-validation in one sentence.
*Answer: Rotating validation data to obtain reliable estimates.*

## Cultural Notes
1. The term "machine learning" was popularized by Arthur Samuel.
2. Open data initiatives vary by country.
3. Different academic traditions emphasize different paradigms.
4. ML competitions have shaped practitioner culture.

## Key Phrases
1. *Data quality shapes model behavior.*
2. *Generalization is the goal.*
3. *Validation prevents overfitting.*
4. *Features and labels are the building blocks.*
5. *Iterate based on validation.*
6. *Beware of data leakage.*
7. *Simple models often generalize best.*
8. *Domain expertise informs features.*

## Real-World Application

A regional hospital wants to predict 30-day readmission risk for heart failure patients. The data team collects features such as age, comorbidities, medication adherence, and lab values. They label historical cases as "readmitted" or "not readmitted." After splitting the data, they train a gradient boosting model, tune on the validation set, and evaluate on the test set. The model flags high-risk patients, enabling follow-up calls. This example illustrates how classical ML can deliver real clinical value.

## Summary

Machine learning is the engine behind most modern AI applications. Understanding the three paradigms, the importance of data quality, and the mechanics of training, validation, and testing lays the groundwork for deeper exploration. The next unit examines prompt engineering.`,
    contentZh: `# 机器学习基础

## 学习目标
1. 区分监督学习、无监督学习和强化学习。
2. 解释训练数据、特征和标签如何相互作用。
3. 描述训练/测试拆分和验证的作用。
4. 识别过拟合、欠拟合和泛化。
5. 将ML概念应用于实际问题。

## 什么是机器学习

机器学习是专注于构建从数据中学习的系统的AI分支。ML工程师不是编写规则，而是将示例提供给算法，算法调整参数以将输入映射到输出。

## 三大范式

监督学习在带标签的示例上训练模型。模型学习将输入映射到输出。

无监督学习在未标记数据中发现模式。模型发现聚类或异常。

强化学习训练智能体采取行动以最大化累积奖励。

## 特征、标签和数据集

特征是输入变量。标签是目标输出。数据集是示例集合。

数据质量至关重要。如果训练数据有偏见，模型将重现偏见。

## 训练、验证和测试

标准做法是将数据分为三部分：训练集、验证集、测试集。训练集拟合参数；验证集调整超参数；测试集估计性能。

## 泛化和过拟合

泛化是在新数据上准确执行的能力。过拟合发生在模型学习训练数据过于精细时。欠拟合发生在模型过于简单时。

## 具体示例

构建预测房价的模型。特征包括平方英尺和卧室数量。收集数据后拆分；用简单线性回归预测价格；更复杂的模型捕获非线性交互。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| classification 分类 | /ˌklæsɪfɪ/ | 预测类别 | 分类将垃圾邮件分开。 |
| cross-validation 交叉验证 | /krɒs/ | 在数据折叠间轮换验证 | 交叉验证提供可靠估计。 |
| dataset 数据集 | /ˈdeɪtə/ | 数据记录集合 | 数据集有许多示例。 |
| feature 特征 | /ˈfiːtʃə/ | 输入变量 | 平方英尺是特征。 |
| generalization 泛化 | /ˌdʒenrəlaɪ/ | 在新数据上表现良好 | 泛化是目标。 |
| hyperparameter 超参数 | /ˌhaɪpər/ | 训练前选择的设置 | 学习率是超参数。 |
| label 标签 | /ˈleɪbl/ | 目标输出 | 标签是销售价格。 |
| overfitting 过拟合 | /ˌəʊvəˈfɪtɪŋ/ | 记忆训练数据 | 过拟合导致测试下降。 |
| regression 回归 | /rɪˈɡreʃn/ | 预测连续值 | 回归预测价格。 |
| regularization 正则化 | /ˌreɡjʊləraɪ/ | 减少过拟合的技术 | 正则化惩罚权重。 |

## 语法重点

### 1. ML条件句
- *如果数据有偏见，模型将重现该偏见。*
- *如果我们添加更多特征，准确性可能提高。*

### 2. 被动语态
- *模型在一百万示例上训练。*
- *超参数在验证集上调整。*

### 3. 比较结构
- *监督学习需要标签，而无监督不需要。*
- *深度学习比经典ML更需要数据。*

### 4. 使役结构
- *过拟合导致泛化能力差。*
- *更多数据带来更好性能。*

## 练习题

**1.** 说出三种主要ML范式。
*答案：监督学习、无监督学习、强化学习。*

**2.** 什么是特征？
*答案：模型使用的输入变量。*

**3.** 为什么要拆分数据？
*答案：为了拟合、调参和估计性能。*

**4.** 定义过拟合。
*答案：模型记忆训练数据。*

**5.** 识别范式：预测房价。
*答案：监督学习（回归）。*

**6.** 判断对错：无监督学习需要标签。
*答案：错误。*

**7.** 改写为被动。
*答案：模型通宵训练。*

**8.** 转换为条件句。
*答案：如果有更多数据，准确性将提高。*

**9.** 说一种对抗过拟合的技术。
*答案：正则化。*

**10.** 定义泛化。
*答案：在新数据上准确执行。*

**11.** 什么是超参数？
*答案：训练前选择的设置。*

**12.** 识别范式：智能体学下棋。
*答案：强化学习。*

**13.** 解释欠拟合。
*答案：模型过于简单无法捕获模式。*

**14.** 为什么数据质量重要？
*答案：差数据导致差模型。*

**15.** 用一句话描述交叉验证。
*答案：轮换验证数据以获得可靠估计。*

## 文化注释
1. "机器学习"由Arthur Samuel推广。
2. 开放数据倡议因国家而异。
3. 不同学术传统强调不同范式。
4. ML竞赛塑造了从业者文化。

## 关键短语
1. *数据质量塑造模型行为。*
2. *泛化是目标。*
3. *验证防止过拟合。*
4. *特征和标签是构建块。*
5. *基于验证迭代。*
6. *警惕数据泄漏。*
7. *简单模型通常泛化最好。*
8. *领域专业知识指导特征。*

## 现实应用

一家医院希望预测心衰患者的30天再入院风险。团队收集特征，将历史病例标记为再入院或未再入院。拆分数据后训练模型，在验证集上调整，在测试集上评估。模型标记高风险患者。

## 总结

机器学习是现代AI应用背后的引擎。理解三种范式、数据质量和训练/验证/测试机制为更深入的探索奠定基础。下一单元探讨提示工程。`,
    wordCount: 1580
  },
  {
    id: 'aif-003',
    title: 'Prompt Engineering Fundamentals',
    titleZh: '提示工程基础',
    contentEn: `# Prompt Engineering Fundamentals

## Learning Objectives
1. Define prompt engineering and its role in working with LLMs.
2. Apply techniques such as role prompting, few-shot prompting, and chain-of-thought.
3. Diagnose common prompting failures including ambiguity and hallucination.
4. Design prompts for specific tasks such as summarization and extraction.
5. Evaluate prompt quality systematically.

## What Prompt Engineering Is

Prompt engineering is the practice of crafting inputs to large language models (LLMs) to elicit useful, accurate, and safe outputs. Because LLMs generate text based on patterns learned during training, the way you phrase a request strongly influences the result. A clear, well-structured prompt can transform an LLM from producing vague or off-target responses into a reliable assistant for specific tasks.

Unlike traditional programming, prompt engineering does not require writing code. Instead, you describe what you want, sometimes provide examples, and iterate based on the model's responses. This accessibility has made prompt engineering a critical skill.

## Core Techniques

Zero-shot prompting asks the model to perform a task with no examples. "Translate this sentence to French" is a zero-shot prompt. Modern LLMs handle many zero-shot tasks reasonably well.

Few-shot prompting provides a handful of examples within the prompt itself. Examples anchor the model's behavior and clarify task expectations.

Role prompting assigns the model a persona or expert identity. "You are an experienced copyeditor" is more likely to elicit careful feedback than "Find grammar mistakes."

Chain-of-thought prompting encourages the model to reason step by step before answering. For complex problems, asking the model to "think step by step" or to outline its reasoning often improves accuracy.

## Common Failure Modes

Even well-crafted prompts can fail. Ambiguity is the most common cause. Hallucination occurs when the model fabricates facts, citations, or details not present in its input. Instruction drift happens when a long conversation causes the model to lose track of original instructions.

Prompt injection is a security concern: malicious instructions hidden in user input can override system instructions. Defending against prompt injection requires careful input handling and output validation.

## Designing for Specific Tasks

Summarization prompts benefit from specifying the desired length, audience, and focus. Classification prompts work best when categories are clearly defined. Extraction prompts benefit from specifying the format. Transformation tasks benefit from including both source and target examples.

## Iterative Refinement

Effective prompt engineering is iterative. You write a prompt, observe the model's output, identify weaknesses, and revise. When refining, change one variable at a time so you know what caused improvement or regression.

## Evaluating Prompt Quality

Subjective evaluation is necessary but not sufficient. Where possible, build small evaluation sets with known correct answers. Compute simple metrics such as accuracy, precision, recall, or exact-match for structured tasks. Automated evaluation using LLMs is increasingly common.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| chain-of-thought | /tʃeɪn/ | Prompting the model to reason step by step | CoT improved math accuracy. |
| few-shot | /fjuː/ | Including a few examples in the prompt | Few-shot anchors behavior. |
| hallucination | /həˌluːsɪˈneɪʃn/ | A confident but incorrect output | The model hallucinated a citation. |
| instruction drift | /ɪnˈstrʌkʃn/ | Loss of focus on instructions | Drift appeared after twenty turns. |
| LLM-as-judge | /ɛl ɛl ˈem/ | Using an LLM to grade outputs | Judge scales evaluation. |
| prompt injection | /prɒmpt/ | Malicious instructions hidden in inputs | Injection can override prompts. |
| prompt engineering | /prɒmpt/ | Crafting inputs to elicit outputs | Engineering is now core. |
| role prompting | /rəʊl/ | Assigning the model a persona | Role prompting improves tone. |
| system prompt | /ˈsɪstəm/ | Persistent instructions guiding behavior | The system prompt sets persona. |
| temperature | /ˈtemprətʃə/ | A parameter controlling randomness | Higher temperature increases creativity. |
| zero-shot | /ˈzɪərəʊ/ | Performing a task without examples | Zero-shot translation worked well. |

## Grammar Focus

### 1. Imperatives for Instructions
- *Summarize the article in three bullet points.*
- *Classify the review as positive or negative.*
- *Extract the dates and return them as JSON.*

### 2. Conditional Structures
- *If the prompt is ambiguous, the output may be off-target.*
- *Were you to provide examples, accuracy would improve.*
- *Should injection be detected, the system should refuse.*

### 3. Comparative Forms
- *Few-shot is often more accurate than zero-shot.*
- *Chain-of-thought is more effective than direct answers.*
- *Specific instructions outperform vague ones.*

### 4. Purpose Clauses
- *We use chain-of-thought to improve accuracy.*
- *Few-shot examples serve to anchor behavior.*
- *Evaluation sets are designed to measure quality.*

## Practice Exercises

**1.** Define prompt engineering.
*Answer: The practice of crafting inputs to elicit useful LLM outputs.*

**2.** Name three prompting techniques.
*Answer: Zero-shot, few-shot, chain-of-thought.*

**3.** Convert to chain-of-thought: "Solve 23 × 47."
*Answer: "Solve 23 × 47 step by step, showing reasoning before the answer."*

**4.** Why is ambiguity a problem?
*Answer: Ambiguous prompts can be interpreted in multiple ways.*

**5.** Identify the failure mode: the model invents a citation.
*Answer: Hallucination.*

**6.** Rewrite to reduce ambiguity: "Process this."
*Answer: "Extract the customer name, date, and total amount; return as JSON."*

**7.** What is prompt injection?
*Answer: Malicious instructions hidden in inputs that override system instructions.*

**8.** Name one method to evaluate prompts.
*Answer: Build a small evaluation set with known answers and score outputs.*

**9.** Convert to imperative: "You should classify the review."
*Answer: "Classify the review as positive or negative."*

**10.** What is the role of examples?
*Answer: They anchor behavior and clarify task expectations.*

**11.** Identify the technique: "You are an experienced editor."
*Answer: Role prompting.*

**12.** True or false: temperature has no effect.
*Answer: False; temperature controls randomness.*

**13.** Convert to comparative: "Few-shot is accurate. Zero-shot is less."
*Answer: "Few-shot is more accurate than zero-shot."*

**14.** Describe iterative refinement.
*Answer: Writing prompts, observing outputs, identifying weaknesses, revising systematically.*

**15.** Why is single-variable testing important?
*Answer: It identifies what caused improvement or regression.*

## Cultural Notes
1. The term "prompt engineering" emerged alongside consumer LLM products.
2. Different cultures have different norms about politeness in instructions.
3. Some organizations publish prompt libraries as internal assets.
4. Education systems are incorporating prompt literacy into curricula.

## Key Phrases
1. *Clear prompts yield clear outputs.*
2. *Examples anchor behavior.*
3. *Reasoning improves accuracy.*
4. *Test prompts systematically.*
5. *Guard against injection.*
6. *Iterate based on evidence.*
7. *Specify format and audience.*
8. *Log prompts and outcomes.*

## Real-World Application

A legal-tech startup builds a tool that helps paralegals summarize deposition transcripts. Initial prompts produced inconsistent lengths and missed key facts. The team revised the system prompt to assign the role of an experienced paralegal, specified five-bullet summaries covering facts, parties, and dates, and included two example summaries as few-shot anchors. They built an evaluation set of fifty transcripts and tracked accuracy weekly. Within a month, summaries met paralegal expectations 90 percent of the time, reducing review effort significantly.

## Summary

Prompt engineering is a foundational skill for working with LLMs. Mastering techniques, anticipating failure modes, and evaluating prompts systematically unlocks LLM productivity. The next unit explores AI ethics.`,
    contentZh: `# 提示工程基础

## 学习目标
1. 定义提示工程及其在与LLM协作中的作用。
2. 应用角色提示、少样本提示和思维链技术。
3. 诊断常见提示失败。
4. 为摘要、分类和提取任务设计提示。
5. 系统评估提示质量。

## 什么是提示工程

提示工程是制作LLM输入以引发有用、准确和安全输出的实践。LLM根据训练期间学到的模式生成文本。

## 核心技术

零样本提示要求模型在没有示例的情况下执行任务。

少样本提示在提示本身内提供几个示例。示例锚定模型的行为。

角色提示为模型分配角色或专家身份。

思维链提示鼓励模型在回答之前逐步推理。

## 常见失败模式

即使精心设计的提示也可能失败。模糊性是最常见的原因。幻觉发生在模型捏造事实时。

提示注入是安全问题：恶意指令可以覆盖系统指令。

## 为特定任务设计

摘要提示受益于指定长度、受众和重点。分类提示在类别明确定义时效果最佳。

## 迭代改进

有效的提示工程是迭代的。一次只更改一个变量。

## 评估提示质量

主观评估是必要的但不充分。使用已知正确答案构建评估集。使用LLM的自动评估越来越常见。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| chain-of-thought 思维链 | /tʃeɪn/ | 提示模型逐步推理 | CoT提高了数学准确性。 |
| few-shot 少样本 | /fjuː/ | 在提示中包含示例 | 少样本锚定行为。 |
| hallucination 幻觉 | /həˌluːsɪˈneɪʃn/ | 自信但不正确的输出 | 模型幻觉出引用。 |
| prompt engineering 提示工程 | /prɒmpt/ | 制作输入以引发输出 | 工程现在是核心。 |
| role prompting 角色提示 | /rəʊl/ | 为模型分配角色 | 角色提示改善语气。 |
| temperature 温度 | /ˈtemprətʃə/ | 控制随机性的参数 | 较高温度增加创造性。 |

## 语法重点

### 1. 命令式指令
- *用三个要点总结文章。*
- *将评论分类。*
- *提取日期并以JSON返回。*

### 2. 条件结构
- *如果提示模糊，输出可能偏离目标。*
- *如果您提供示例，准确性将提高。*

### 3. 比较形式
- *少样本比零样本更准确。*
- *思维链比直接回答更有效。*

### 4. 目的从句
- *使用思维链以提高准确性。*
- *评估集旨在衡量质量。*

## 练习题

**1.** 定义提示工程。
*答案：制作LLM输入的实践。*

**2.** 说出三种提示技术。
*答案：零样本、少样本、思维链。*

**3.** 转换为思维链提示。
*答案："逐步解决23 × 47。"*

**4.** 为什么模糊性是问题？
*答案：模糊提示可多种解释。*

**5.** 识别失败模式：模型编造引用。
*答案：幻觉。*

**6.** 重写以减少模糊性。
*答案："提取客户名称、日期和总金额；返回JSON。"*

**7.** 什么是提示注入？
*答案：隐藏的恶意指令覆盖系统指令。*

**8.** 说一种评估方法。
*答案：构建评估集并评分。*

**9.** 转换为命令式。
*答案："将评论分类。"*

**10.** 示例的作用？
*答案：锚定行为并阐明期望。*

**11.** 识别技术："您是经验丰富的编辑"。
*答案：角色提示。*

**12.** 判断对错：温度无影响。
*答案：错误；温度控制随机性。*

**13.** 转换为比较句。
*答案："少样本比零样本更准确。"*

**14.** 描述迭代改进。
*答案：编写提示、观察输出、识别弱点、修改。*

**15.** 为什么单变量测试重要？
*答案：识别改进或回归的原因。*

## 文化注释
1. "提示工程"与消费级LLM一起出现。
2. 不同文化对指令中的礼貌有不同规范。
3. 一些组织发布内部提示库。
4. 教育系统纳入提示素养。

## 关键短语
1. *清晰提示产生清晰输出。*
2. *示例锚定行为。*
3. *推理提高准确性。*
4. *系统测试提示。*
5. *防范注入。*
6. *基于证据迭代。*
7. *指定格式和受众。*
8. *记录提示和结果。*

## 现实应用

一家法律科技初创公司构建帮助律师助理摘要证言的工具。最初提示产生不一致结果。团队修改系统提示，分配角色，规定格式，包括示例。构建评估集并跟踪准确性。

## 总结

提示工程是与LLM协作的基础技能。掌握技术、预测失败模式、系统评估可释放LLM生产力。下一单元探讨AI伦理。`,
    wordCount: 1600
  },
  {
    id: 'aif-004',
    title: 'AI Ethics and Responsible Development',
    titleZh: 'AI伦理与负责任的开发',
    contentEn: `# AI Ethics and Responsible Development

## Learning Objectives
1. Identify major ethical concerns surrounding AI systems.
2. Explain how bias emerges in data and models.
3. Describe approaches to fairness, accountability, and transparency.
4. Discuss privacy, consent, and data protection in AI.
5. Evaluate real-world AI ethics cases using structured frameworks.

## Why AI Ethics Matters

AI ethics is the study of moral principles governing the design, development, deployment, and use of AI systems. As AI takes on roles that affect hiring, lending, healthcare, criminal justice, and content moderation, ethical lapses can cause real harm. A biased hiring tool can exclude qualified candidates; a flawed medical model can misdiagnose patients; a privacy-invading recommendation system can erode trust.

Responsible AI development means anticipating harms, building safeguards, and engaging stakeholders. It requires both technical practices, such as fairness-aware modeling, and organizational practices, such as ethics review boards, documentation standards, and post-deployment monitoring.

## Sources of Bias

Bias can enter AI systems at multiple stages. Historical bias arises when training data reflects past discrimination. Representation bias occurs when certain groups are underrepresented in training data, leading to poorer performance. Measurement bias happens when labels or features are systematically skewed. Algorithmic bias emerges when model choices systematically disadvantage certain groups.

Mitigation strategies include rebalancing training data, using fairness-aware algorithms, post-processing outputs, and transparent reporting.

## Fairness, Accountability, and Transparency

Fairness in AI means that systems do not systematically disadvantage people based on protected attributes such as race, gender, age, disability, or religion. There are many mathematical definitions of fairness, and they are often mutually exclusive.

Accountability means that organizations and individuals can be held responsible for AI behavior. This requires documentation, audit trails, and clear lines of responsibility.

Transparency means that stakeholders can understand how AI systems work, what data they use, and how decisions are made. Explainability techniques, including SHAP values and LIME, help illuminate model behavior.

## Privacy and Data Protection

AI systems often rely on personal data. Privacy concerns include unauthorized data collection, insufficient consent, function creep, and re-identification of supposedly anonymous data. Data protection regulations, such as the EU's GDPR, California's CCPA, and similar laws worldwide, impose obligations on data handling.

Privacy-enhancing technologies include differential privacy, which adds calibrated noise to data or outputs; federated learning, which trains models on decentralized data; and homomorphic encryption.

## High-Profile Cases

Several cases shaped modern AI ethics. A widely used healthcare algorithm was found to allocate resources unequally because it used healthcare spending as a proxy for health needs. A major tech company's hiring tool was discontinued after it showed bias against women. Facial recognition systems have been shown to perform worse on women and people with darker skin, leading several cities to ban their use by law enforcement.

## Frameworks for Ethical Decision-Making

Several frameworks guide ethical AI decisions. The OECD AI Principles emphasize inclusive growth, human-centered values, transparency, robustness, and accountability. The EU's AI Act classifies AI systems by risk level and imposes corresponding obligations.

Practitioners can use structured tools such as ethics impact assessments, model cards, and datasheets for datasets.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| accountability | /əˌkaʊntə/ | Responsibility for behavior | Accountability requires documentation. |
| algorithmic bias | /ˌælɡəˈrɪðmɪk/ | Bias from model design | Bias emerged from features. |
| differential privacy | /ˌdɪfəˈrenʃl/ | Adding noise to protect individuals | Privacy enabled safe release. |
| explainability | /ɪkˌspleɪnə/ | Ability to interpret decisions | Explainability builds trust. |
| fairness | /ˈfeənəs/ | Equitable treatment | Fairness requires metric selection. |
| federated learning | /ˈfedəreɪtɪd/ | Training on decentralized data | Learning protects privacy. |
| GDPR | /dʒiː diː/ | EU data protection regulation | GDPR imposes rules. |
| model card | /ˈmɒdl/ | Documentation of a model | Cards promote transparency. |
| privacy | /ˈpraɪvəsi/ | Protection of personal data | Privacy is a core concern. |
| representation bias | /ˌreprɪzenˈteɪʃn/ | Underrepresentation in data | Bias harmed accuracy. |
| transparency | /trænsˈpærənsi/ | Openness about systems | Transparency enables consent. |

## Grammar Focus

### 1. Causative Structures for Harms
- *Bias in data caused the model to discriminate.*
- *Lack of transparency leads to distrust.*
- *Privacy violations result in regulatory action.*

### 2. Conditional Structures for Hypotheticals
- *If data is biased, the model will reproduce that bias.*
- *Were a system to bypass review, it might cause harm.*
- *Should bias be detected, the team must retrain.*

### 3. Passive Voice for Organizational Focus
- *The system was audited for fairness.*
- *Personal data is encrypted at rest.*
- *Decisions are explained to users.*

### 4. Modal Verbs for Obligation
- *Organizations must document AI systems.*
- *Developers should test for bias.*
- *Users ought to be informed.*

## Practice Exercises

**1.** Define AI ethics in one sentence.
*Answer: The study of moral principles governing AI systems.*

**2.** Name three sources of bias.
*Answer: Historical, representation, algorithmic.*

**3.** Why can multiple fairness definitions conflict?
*Answer: Different definitions optimize for different, incompatible criteria.*

**4.** Convert to passive: "The team audited the model."
*Answer: The model was audited by the team.*

**5.** What is differential privacy?
*Answer: Adding calibrated noise to data or outputs to protect individuals.*

**6.** Name two privacy-enhancing technologies.
*Answer: Differential privacy and federated learning.*

**7.** Explain a real-world AI ethics case.
*Answer: A healthcare algorithm used spending as a proxy, disadvantaging Black patients.*

**8.** Convert to conditional: "Bias causes harm."
*Answer: If a model exhibits bias, it will cause harm.*

**9.** What is a model card?
*Answer: Documentation describing uses, performance, and limitations.*

**10.** Why is transparency important?
*Answer: It enables understanding and challenge of AI decisions.*

**11.** Define accountability in AI.
*Answer: The ability to hold organizations responsible for AI behavior.*

**12.** Identify the bias: training data has mostly resumes from men.
*Answer: Historical or representation bias.*

**13.** What is GDPR?
*Answer: The EU's data protection regulation.*

**14.** Convert to causative: "Lack of review caused deployment."
*Answer: Lack of review led to deployment of a biased model.*

**15.** Name two ethical frameworks for AI.
*Answer: OECD AI Principles and the EU AI Act.*

## Cultural Notes
1. Different cultures weigh individual privacy versus collective benefit differently.
2. The EU has led in AI regulation.
3. Indigenous data sovereignty movements emphasize community control.
4. Public attitudes toward AI vary across countries.

## Key Phrases
1. *Ethics is a design discipline.*
2. *Bias mitigation is ongoing.*
3. *Transparency builds trust.*
4. *Accountability requires documentation.*
5. *Privacy is a fundamental right.*
6. *Fairness is context-specific.*
7. *Stakeholders must be engaged.*
8. *Document limitations openly.*

## Real-World Application

A municipal government plans to deploy an AI system to triage 311 service requests. The data team conducts an ethics impact assessment: who could be harmed, what biases exist, how will appeals be handled? They discover historical requests are skewed toward wealthier neighborhoods. They rebalance training data, add human review for high-impact cases, publish a model card, and establish a feedback channel. Because they integrated responsible practices early, the system earns community trust and avoids later controversy.

## Summary

AI ethics is a practical discipline essential to responsible AI development. Understanding bias, fairness, accountability, transparency, and privacy empowers practitioners to build systems that serve people well. The next unit explores computer vision.`,
    contentZh: `# AI伦理与负责任的开发

## 学习目标
1. 识别AI系统的主要伦理问题。
2. 解释偏见如何在数据和模型中产生。
3. 描述公平、问责和透明度的方法。
4. 讨论AI中的隐私和数据保护。
5. 使用结构化框架评估案例。

## 为什么AI伦理很重要

AI伦理是研究治理AI系统的道德原则。当AI承担影响招聘、贷款、医疗保健的角色时，伦理失误会造成真正的伤害。

## 偏见的来源

偏见可以在多个阶段进入AI系统。历史偏见反映过去歧视。表征偏见意味着某些群体代表性不足。测量偏见意味着标签系统性地偏斜。算法偏见意味着模型选择系统性地不利于某些群体。

## 公平、问责和透明

公平意味着系统不会基于受保护属性系统性地不利于人们。问责意味着组织和个人可以对AI行为负责。透明意味着利益相关者可以理解AI系统。

## 隐私和数据保护

AI系统通常依赖个人数据。GDPR、CCPA等法规施加义务。差分隐私添加噪声以保护个人；联邦学习在去中心化数据上训练。

## 引人注目的案例

一个医疗算法被发现不平等分配资源。面部识别系统在女性和深肤色人身上表现更差，导致禁令。

## 伦理决策框架

OECD AI原则强调包容性增长。欧盟AI法案按风险分类AI系统。从业者可以使用模型卡和数据集说明书。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| accountability 问责制 | /əˌkaʊntə/ | 对行为负责 | 问责需要文档。 |
| algorithmic bias 算法偏见 | /ˌælɡəˈrɪðmɪk/ | 来自模型设计的偏见 | 偏见从特征产生。 |
| differential privacy 差分隐私 | /ˌdɪfəˈrenʃl/ | 添加噪声保护个人 | 隐私实现安全发布。 |
| explainability 可解释性 | /ɪkˌspleɪnə/ | 解释决策的能力 | 可解释性建立信任。 |
| fairness 公平性 | /ˈfeənəs/ | 公平对待 | 公平性需要选择指标。 |
| federated learning 联邦学习 | /ˈfedəreɪtɪd/ | 在去中心化数据上训练 | 学习保护隐私。 |
| GDPR | /dʒiː diː/ | 欧盟数据保护法规 | GDPR施加规则。 |
| model card 模型卡 | /ˈmɒdl/ | 模型文档 | 卡促进透明度。 |
| privacy 隐私 | /ˈpraɪvəsi/ | 个人数据保护 | 隐私是核心问题。 |
| transparency 透明度 | /trænsˈpærənsi/ | 系统开放性 | 透明度使同意成为可能。 |

## 语法重点

### 1. 伤害的使役结构
- *数据中的偏见导致模型歧视。*
- *缺乏透明度导致不信任。*

### 2. 条件假设
- *如果数据有偏见，模型将重现偏见。*
- *如果系统绕过审查，可能造成伤害。*

### 3. 组织焦点被动
- *系统接受了公平性审计。*
- *个人数据静态加密。*

### 4. 义务情态动词
- *组织必须记录AI系统。*
- *开发人员应该测试偏见。*

## 练习题

**1.** 用一句话定义AI伦理。
*答案：治理AI系统的道德原则研究。*

**2.** 说出三种偏见来源。
*答案：历史、表征、算法。*

**3.** 为什么公平定义可能冲突？
*答案：不同定义优化不兼容的标准。*

**4.** 改写为被动。
*答案：模型由团队审计。*

**5.** 什么是差分隐私？
*答案：添加校准噪声。*

**6.** 说出两种隐私增强技术。
*答案：差分隐私和联邦学习。*

**7.** 解释一个伦理案例。
*答案：医疗算法使用支出作为代理，不利于黑人患者。*

**8.** 转换为条件句。
*答案：如果模型有偏见，它将造成伤害。*

**9.** 什么是模型卡？
*答案：描述用途和限制的文档。*

**10.** 为什么透明度重要？
*答案：使用户和监管机构理解决策。*

**11.** 定义问责制。
*答案：让组织对AI行为负责的能力。*

**12.** 识别偏见类型。
*答案：历史或表征偏见。*

**13.** 什么是GDPR？
*答案：欧盟数据保护法规。*

**14.** 转换为使役结构。
*答案：缺乏审查导致有偏见模型部署。*

**15.** 说出两个伦理框架。
*答案：OECD AI原则和欧盟AI法案。*

## 文化注释
1. 不同文化对隐私和集体利益权衡不同。
2. 欧盟在AI监管方面领先。
3. 原住民数据主权强调社区控制。
4. 各国对AI的态度不同。

## 关键短语
1. *伦理是设计学科。*
2. *偏见缓解是持续的。*
3. *透明度建立信任。*
4. *问责需要文档。*
5. *隐私是基本权利。*
6. *公平性是上下文相关的。*
7. *必须让利益相关者参与。*
8. *公开记录限制。*

## 现实应用

一个市政府计划部署AI分流311请求。数据团队进行伦理评估，发现历史请求偏向富裕社区。他们重新平衡数据，添加人工审查，发布模型卡，建立反馈渠道。

## 总结

AI伦理是负责任AI开发的实践学科。理解偏见、公平、问责、透明度和隐私使从业者能够构建服务人们的系统。下一单元探讨计算机视觉。`,
    wordCount: 1570
  },
  {
    id: 'aif-005',
    title: 'Computer Vision Essentials',
    titleZh: '计算机视觉要点',
    contentEn: `# Computer Vision Essentials

## Learning Objectives
1. Define computer vision and explain its main tasks.
2. Describe how convolutional neural networks process images.
3. Distinguish image classification, object detection, and segmentation.
4. Identify applications across industries.
5. Discuss ethical concerns specific to computer vision.

## What Computer Vision Is

Computer vision is the branch of artificial intelligence that enables machines to interpret images and videos. Humans process visual information effortlessly; we recognize faces, read emotions, navigate spaces, and understand scenes within milliseconds. Teaching machines to do the same has proven to be one of AI's most consequential challenges.

The field combines elements of signal processing, geometry, statistics, and machine learning. Modern computer vision is dominated by deep learning, particularly convolutional neural networks and, more recently, vision transformers.

## Core Tasks

Image classification assigns a single label to an entire image. Object detection identifies and localizes multiple objects within an image, drawing bounding boxes and assigning labels. Semantic segmentation labels every pixel in an image according to its category. Instance segmentation distinguishes individual instances of the same class. Facial recognition identifies or verifies individuals based on facial features. Pose estimation identifies the positions of human joints in images or video.

## Convolutional Neural Networks

Convolutional neural networks (CNNs) are the workhorses of modern computer vision. A CNN applies a series of learned filters to an image, each extracting specific features. Early layers detect simple patterns like edges and corners; deeper layers combine these into complex patterns.

Key components include convolutional layers that apply filters, pooling layers that downsample feature maps, and fully connected layers. Training a CNN requires large labeled datasets such as ImageNet. CNNs revolutionized computer vision after AlexNet's 2012 victory in the ImageNet competition. Today, vision transformers (ViTs) treat images as sequences of patches and apply attention mechanisms.

## Industry Applications

In healthcare, computer vision detects diabetic retinopathy from retinal photographs and identifies tumors in radiology. In manufacturing, vision systems inspect products for defects. In agriculture, drones capture field imagery analyzed for crop health. In retail, computer vision enables cashier-less stores and visual search.

Autonomous vehicles depend on vision to detect lanes, signs, and pedestrians. They fuse cameras with lidar and radar. Security and surveillance systems use vision to detect anomalies, raising important questions about privacy.

## Training Data and Labeling

Vision models require massive labeled datasets. Labeling is often done by human annotators. Quality varies, and biases in labeling can introduce model bias. Active learning, where the model identifies uncertain examples for human labeling, can reduce labeling costs while improving performance. Synthetic data is increasingly used to augment training sets.

## Ethical Considerations

Computer vision raises distinctive ethical concerns. Privacy is paramount: facial recognition can enable pervasive surveillance. Bias is well documented: vision systems perform worse on underrepresented groups. Dual use is a concern: the same technology that helps find missing children can enable authoritarian surveillance. Deepfakes threaten trust in media.

Several jurisdictions have responded. The EU's AI Act restricts certain uses of biometric identification. Several US cities have banned police use of facial recognition.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| bounding box | /ˈbaʊndɪŋ/ | A rectangle marking location | The detector drew a bounding box. |
| CNN | /siː ɛn ˈɛn/ | Convolutional neural network | CNNs excel at classification. |
| computer vision | /kəmˈpjuːtə/ | AI that interprets images | Vision powers diagnostics. |
| convolutional | /ˌkɒnvəˈluːʃənl/ | Applying learned filters | Layers detect edges. |
| deepfake | /ˈdiːpfeɪk/ | AI-generated synthetic media | Deepfakes can fabricate videos. |
| image classification | /ˈɪmɪdʒ/ | Assigning a label to an image | Classification identifies species. |
| lidar | /ˈlaɪdɑːr/ | Laser-based 3D sensing | Lidar helps autonomous vehicles. |
| object detection | /ˈɒbdʒɪkt/ | Locating and labeling objects | Detection finds pedestrians. |
| pooling | /ˈpuːlɪŋ/ | Downsampling feature maps | Pooling reduces computation. |
| pose estimation | /pəʊz/ | Identifying human joints | Pose supports sports analytics. |
| ResNet | /rɛzˈnɛt/ | A deep CNN architecture | ResNet enabled deep networks. |
| segmentation | /ˌsɛɡmənˈteɪʃn/ | Labeling every pixel | Segmentation outlines tumors. |
| vision transformer | /ˈvɪʒn/ | Transformer applied to patches | ViTs rival CNNs. |

## Grammar Focus

### 1. Passive Voice for Process Focus
- *Images are processed by convolutional layers.*
- *Bounding boxes are drawn around detected objects.*
- *Models are trained on millions of images.*

### 2. Conditional Structures
- *If the lighting is poor, accuracy may drop.*
- *Were the dataset biased, the model would inherit that bias.*
- *Should privacy be at risk, deployment must be reconsidered.*

### 3. Comparative Forms
- *CNNs are faster than ViTs on small datasets.*
- *Semantic segmentation is more detailed than bounding boxes.*
- *Edge deployment is more privacy-friendly than cloud processing.*

### 4. Purpose Clauses
- *Bounding boxes are drawn to localize objects.*
- *Models are quantized to reduce memory.*
- *Synthetic data is generated to augment training.*

## Practice Exercises

**1.** Define computer vision.
*Answer: AI that interprets images and video.*

**2.** Name three core vision tasks.
*Answer: Classification, detection, segmentation.*

**3.** What does a CNN detect in early layers?
*Answer: Simple patterns like edges.*

**4.** Convert to passive: "The team trained the model."
*Answer: The model was trained by the team.*

**5.** Identify the task: locating objects with bounding boxes.
*Answer: Object detection.*

**6.** Name two industries using computer vision.
*Answer: Healthcare and manufacturing.*

**7.** Why is bias a concern?
*Answer: Models perform worse on underrepresented groups.*

**8.** Convert to conditional: "Poor lighting reduces accuracy."
*Answer: If lighting is poor, accuracy will drop.*

**9.** What is a deepfake?
*Answer: AI-generated synthetic media fabricating false videos.*

**10.** Define semantic segmentation.
*Answer: Labeling every pixel by category.*

**11.** What is lidar used for?
*Answer: Laser-based 3D sensing in autonomous vehicles.*

**12.** Identify the bias: annotators mislabel people with darker skin.
*Answer: Labeling or representation bias.*

**13.** Convert to purpose clause: "We use quantization to reduce memory."
*Answer: "Quantization is used to reduce memory."*

**14.** Name two techniques to shrink models for edge deployment.
*Answer: Quantization and pruning.*

**15.** Why is privacy a major concern?
*Answer: Facial recognition can enable surveillance without consent.*

## Cultural Notes
1. Different cultures have varying norms about photography and surveillance.
2. Some countries have implemented strict biometric regulations.
3. Indigenous communities are working to ensure ethical use of cultural heritage images.
4. Photography traditions differ worldwide.

## Key Phrases
1. *Vision models require labeled data.*
2. *Bias emerges from imbalanced datasets.*
3. *Edge deployment enables privacy.*
4. *Privacy and accuracy can conflict.*
5. *Synthetic data augments training.*
6. *Deepfakes threaten media trust.*
7. *Fairness audits reduce harm.*
8. *Stakeholders must shape deployment.*

## Real-World Application

A wildlife conservation NGO deploys camera traps across a rainforest to monitor endangered species. Computer vision models automatically classify animals in millions of photos, replacing manual review that took months. The team trains models on annotated images collected over years, validates performance across camera angles and lighting, and posts results to a public dashboard. Researchers use the data to study behavior, track population trends, and inform conservation policy.

## Summary

Computer vision is one of AI's most impactful subfields, with applications spanning healthcare, transportation, agriculture, and security. Understanding core tasks, neural network architectures, training data requirements, and ethical concerns equips practitioners to build responsible systems. The next unit explores natural language processing.`,
    contentZh: `# 计算机视觉要点

## 学习目标
1. 定义计算机视觉并解释其主要任务。
2. 描述CNN如何处理图像。
3. 区分图像分类、目标检测和分割。
4. 识别跨行业应用。
5. 讨论CV特有的伦理问题。

## 什么是计算机视觉

计算机视觉是使机器能够解释图像和视频的AI分支。人类毫不费力地处理视觉信息。教会机器做同样的事情是AI最具挑战性的任务之一。

## 核心任务

图像分类为整个图像分配标签。对象检测在图像中识别和定位多个对象。语义分割根据类别标记每个像素。实例分割区分同一类别的各个实例。人脸识别基于面部特征识别人物。姿态估计识别人体关节位置。

## 卷积神经网络

CNN是现代计算机视觉的主力。早期层检测边缘；更深的层组合成复杂模式。CNN在AlexNet于2012年赢得ImageNet后彻底改变了计算机视觉。

## 行业应用

在医疗保健中，CV检测糖尿病视网膜病变。在制造业中，视觉系统检查产品缺陷。在农业中，无人机分析作物健康。在零售中，实现无人收银商店。

自动驾驶汽车依靠视觉检测车道、标志和行人。

## 训练数据和标记

视觉模型需要大量标记数据集。标记通常由人工注释者完成。偏见可能引入模型偏见。主动学习降低成本。

## 伦理考虑

计算机视觉引发伦理问题。隐私最重要：人脸识别可实现普遍监控。偏见已被充分记录。深度伪造威胁媒体信任。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| bounding box 边界框 | /ˈbaʊndɪŋ/ | 标记位置的矩形 | 检测器绘制边界框。 |
| CNN | /siː ɛn/ | 卷积神经网络 | CNN擅长分类。 |
| computer vision 计算机视觉 | /kəmˈpjuːtə/ | 解释图像的AI | 视觉为诊断提供动力。 |
| deepfake 深度伪造 | /ˈdiːpfeɪk/ | AI生成的合成媒体 | 深度伪造可伪造视频。 |
| image classification 图像分类 | /ˈɪmɪdʒ/ | 为图像分配标签 | 分类识别物种。 |
| lidar 激光雷达 | /ˈlaɪdɑːr/ | 基于激光的3D传感 | 激光雷达帮助自动驾驶。 |
| object detection 目标检测 | /ˈɒbdʒɪkt/ | 定位和标记对象 | 检测查找行人。 |
| segmentation 分割 | /ˌsɛɡmən/ | 标记每个像素 | 分割勾勒肿瘤。 |
| vision transformer 视觉变换器 | /ˈvɪʒn/ | 应用于补丁的变换器 | ViT与CNN相媲美。 |

## 语法重点

### 1. 过程被动
- *图像由卷积层处理。*
- *边界框在检测到的对象周围绘制。*

### 2. 条件结构
- *如果光线差，准确性下降。*
- *如果数据集有偏见，模型继承偏见。*

### 3. 比较形式
- *CNN在小数据集上比ViT快。*
- *语义分割比边界框更详细。*

### 4. 目的从句
- *绘制边界框以定位对象。*
- *模型被量化以减少内存。*

## 练习题

**1.** 定义计算机视觉。
*答案：使机器解释图像和视频的AI。*

**2.** 说出三个核心任务。
*答案：分类、检测、分割。*

**3.** CNN早期层检测什么？
*答案：简单模式如边缘。*

**4.** 改写为被动。
*答案：模型由团队训练。*

**5.** 识别任务：边界框定位。
*答案：目标检测。*

**6.** 说出两个行业。
*答案：医疗保健和制造业。*

**7.** 为什么偏见是问题？
*答案：模型在代表性不足群体上表现更差。*

**8.** 转换为条件句。
*答案：如果光线差，准确性下降。*

**9.** 什么是深度伪造？
*答案：AI生成的合成媒体。*

**10.** 定义语义分割。
*答案：标记每个像素。*

**11.** 激光雷达用于什么？
*答案：自动驾驶中的3D传感。*

**12.** 识别偏见类型。
*答案：标记或表征偏见。*

**13.** 转换为目的从句。
*答案："使用量化以减少内存。"*

**14.** 说出两种边缘部署技术。
*答案：量化和剪枝。*

**15.** 为什么隐私是主要问题？
*答案：人脸识别实现未经同意的监控。*

## 文化注释
1. 不同文化对摄影和监控有不同规范。
2. 一些国家实施了严格的生物特征法规。
3. 原住民社区努力确保文化遗产图像合乎道德使用。
4. 摄影传统在世界各地不同。

## 关键短语
1. *视觉模型需要标记数据。*
2. *偏见从不平衡数据产生。*
3. *边缘部署实现隐私。*
4. *隐私和准确性可能冲突。*
5. *合成数据增强训练。*
6. *深度伪造威胁媒体信任。*
7. *公平审计减少伤害。*
8. *利益相关者必须塑造部署。*

## 现实应用

一个野生动物保护NGO部署相机陷阱监测濒危物种。计算机视觉模型自动对数百万张照片分类。研究人员使用数据研究行为和种群趋势。

## 总结

计算机视觉是AI最具影响力的子领域之一。理解核心任务、架构、训练要求和伦理问题使从业者能够构建负责任系统。下一单元探讨自然语言处理。`,
    wordCount: 1610
  },
  {
    id: 'aif-006',
    title: 'Natural Language Processing',
    titleZh: '自然语言处理',
    contentEn: `# Natural Language Processing

## Learning Objectives
1. Define natural language processing and its main tasks.
2. Explain how tokenization and embeddings represent text.
3. Describe transformer architecture and attention mechanisms.
4. Distinguish language understanding from language generation.
5. Apply NLP to translation, sentiment, and summarization tasks.

## What NLP Is

Natural language processing (NLP) is the branch of AI that enables machines to understand, interpret, and generate human language. Language is central to how humans communicate, learn, and reason, so NLP is among AI's most consequential subfields. Applications include machine translation, search engines, virtual assistants, sentiment analysis, and content generation.

Language is harder for machines than numbers. It is ambiguous, context-dependent, and creative. NLP researchers have developed increasingly sophisticated techniques to handle these challenges.

## Core Tasks

Tokenization splits text into smaller units for processing. Part-of-speech tagging labels each token with its grammatical role. Named entity recognition identifies people, organizations, locations, and dates. Parsing analyzes grammatical structure. Sentiment analysis classifies text as positive, negative, or neutral. Machine translation converts text between languages. Summarization produces shorter versions of documents.

Language generation produces fluent text. Modern large language models excel at generation but require careful prompting and evaluation.

## Tokenization and Embeddings

Early NLP represented words as discrete tokens. Modern NLP represents them as embeddings, dense vectors that capture meaning. Words with similar meanings have similar vectors; vector arithmetic captures analogies.

Embeddings are learned from large text corpora using algorithms such as Word2Vec, GloVe, and contextual embeddings from transformer models. Contextual embeddings represent the same word differently depending on context. Subword tokenization balances vocabulary size and flexibility.

## Transformer Architecture

The transformer, introduced in 2017, revolutionized NLP. Transformers process all tokens in parallel using attention mechanisms that let each token attend to every other token. This parallelism enables training on much larger datasets and capture of long-range dependencies.

Key components include self-attention, positional encodings, feed-forward layers, and residual connections. Models such as BERT, GPT, and T5 span the design space.

## Pretraining and Fine-Tuning

Modern NLP follows a pretrain-then-finetune paradigm. A large model is pretrained on massive text corpora using self-supervised objectives. The pretrained model is then fine-tuned on smaller task-specific datasets. This paradigm dramatically reduces the data needed for new tasks.

## Machine Translation

Machine translation has progressed from statistical systems to neural models and now to large language models. Modern translation is near-human for many language pairs, especially high-resource languages. Low-resource languages remain challenging.

## Sentiment and Opinion Mining

Sentiment analysis monitors public opinion and brand health. Challenges include sarcasm, irony, and domain shift. Domain adaptation and continuous learning help maintain accuracy.

## Ethical Considerations

NLP raises distinctive ethical concerns. Bias in training data can lead to models that associate certain names with negative traits. Misinformation generation is a major concern. Privacy is at risk when models memorize training data. Consent for training data is contentious.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| attention | /əˈtenʃn/ | A mechanism weighting token relevance | Attention lets models focus on context. |
| embedding | /ɪmˈbedɪŋ/ | A dense vector representing meaning | Embeddings capture similarity. |
| encoder | /ɪnˈkəʊdə/ | A model that produces representations | BERT is an encoder-only model. |
| fine-tuning | /faɪn/ | Adapting a pretrained model to a task | Fine-tuning requires less data. |
| language model | /ˈlæŋɡwɪdʒ/ | A model that predicts or generates text | GPT is a language model. |
| LLM | /ɛl ɛl ˈɛm/ | Large language model | LLMs power chatbots. |
| NER | /ɛn iː ɑː/ | Named entity recognition | NER identifies people and places. |
| NLP | /ɛn ɛl ˈpiː/ | Natural language processing | NLP powers search. |
| parsing | /ˈpɑːzɪŋ/ | Analyzing grammatical structure | Parsing extracts structure. |
| positional encoding | /pəˈzɪʃənl/ | Injecting position information | Encoding preserves order. |
| pretraining | /priːˈtreɪnɪŋ/ | Initial training on broad data | Pretraining creates general models. |
| sentiment analysis | /ˈsentɪmənt/ | Classifying opinions | Sentiment monitors brands. |
| tokenization | /ˌtəʊkənaɪˈzeɪʃn/ | Splitting text into units | Tokenization prepares text. |
| transformer | /trænsˈfɔːmə/ | An attention-based architecture | Transformers dominate NLP. |

## Grammar Focus

### 1. Passive Voice for Process Focus
- *Text is tokenized before embedding.*
- *Embeddings are learned from large corpora.*
- *Models are fine-tuned on task data.*

### 2. Conditional Structures
- *If context is ambiguous, embeddings differ.*
- *Were the data biased, the model would inherit that bias.*
- *Should misinformation be produced, filters must block it.*

### 3. Comparative Forms
- *Transformers are faster to train than RNNs.*
- *Contextual embeddings are richer than static ones.*
- *Fine-tuning outperforms prompting for narrow tasks.*

### 4. Causal Structures
- *Bias in data causes biased predictions.*
- *Pretraining produces general models.*
- *Attention mechanisms enable long-range context.*

## Practice Exercises

**1.** Define NLP.
*Answer: AI that enables machines to understand and generate human language.*

**2.** What is tokenization?
*Answer: Splitting text into smaller units for processing.*

**3.** Identify the task: classifying text as positive or negative.
*Answer: Sentiment analysis.*

**4.** Convert to passive: "The team fine-tuned the model."
*Answer: The model was fine-tuned by the team.*

**5.** What is an embedding?
*Answer: A dense vector representing the meaning of a token.*

**6.** Name three transformer-based models.
*Answer: BERT, GPT, T5.*

**7.** Convert to conditional: "Context changes embeddings."
*Answer: If context differs, embeddings change.*

**8.** Why is low-resource translation harder?
*Answer: There is less training data for low-resource languages.*

**9.** Define pretraining.
*Answer: Initial training on broad data to create a general-purpose model.*

**10.** What is attention?
*Answer: A mechanism that computes weighted sums of tokens based on relevance.*

**11.** Identify the task: identifying people and places.
*Answer: Named entity recognition.*

**12.** Convert to comparative: "Static embeddings are limited."
*Answer: "Contextual embeddings are richer than static ones."*

**13.** Name one ethical concern specific to NLP.
*Answer: Bias in training data.*

**14.** Why is consent contentious?
*Answer: Many models train on web text without explicit consent.*

**15.** Define fine-tuning.
*Answer: Adapting a pretrained model to a specific task.*

## Cultural Notes
1. NLP resources are heavily skewed toward English.
2. Cultural nuances and dialects challenge translation models.
3. Indigenous languages are particularly underserved.
4. Different writing systems require specialized tokenizers.

## Key Phrases
1. *Embeddings capture meaning.*
2. *Attention handles context.*
3. *Pretraining enables transfer.*
4. *Fine-tuning specializes models.*
5. *Bias mirrors data.*
6. *Consent remains unresolved.*
7. *Cultural fit matters.*
8. *Evaluation guides improvement.*

## Real-World Application

A news monitoring company uses NLP to track media coverage across fifty countries. The system transcribes broadcasts, translates articles, and performs sentiment analysis to flag emerging stories and shifts in opinion. Analysts receive daily briefings with summaries, key entities, and tone indicators. During crises, this real-time view of global opinion helps policymakers, NGOs, and businesses respond faster.

## Summary

NLP is among AI's most consequential subfields, enabling machines to engage with human language. Understanding tokenization, embeddings, transformers, and the pretrain-then-finetune paradigm equips practitioners to build powerful applications. The next unit explores generative AI.`,
    contentZh: `# 自然语言处理

## 学习目标
1. 定义NLP及其主要任务。
2. 解释分词和嵌入如何表示文本。
3. 描述变换器架构和注意力机制。
4. 区分语言理解和语言生成。
5. 将NLP应用于翻译、情感和摘要。

## 什么是NLP

自然语言处理（NLP）是使机器能够理解、解释和生成人类语言的人工智能分支。语言是人类沟通、学习和推理的核心，因此NLP是AI最具影响力的子领域之一。

## 核心任务

分词将文本拆分为较小的单元。词性标注标记语法角色。命名实体识别人物、组织、地点。情感分析将文本分类。机器翻译在语言之间转换文本。

## 分词和嵌入

现代NLP将单词表示为嵌入，捕获意义的密集向量。嵌入是从大型文本语料库中学习的。上下文嵌入根据上下文不同表示同一个单词。

## 变换器架构

变换器于2017年引入，彻底改变了NLP。变换器使用注意力机制并行处理所有标记。

## 预训练和微调

现代NLP遵循预训练然后微调范式。大型模型在海量文本语料库上预训练。这显著减少了新任务所需的数据。

## 机器翻译

机器翻译从统计系统发展到LLM。现代翻译对于高资源语言接近人类水平。

## 情感和观点挖掘

情感分析监控公众舆论。挑战包括讽刺、反讽和领域转移。

## 伦理考虑

NLP引发伦理问题。偏见可能导致有偏见的输出。错误信息生成是主要问题。隐私受到威胁。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| attention 注意力 | /əˈtenʃn/ | 加权标记相关性的机制 | 注意力使模型关注上下文。 |
| embedding 嵌入 | /ɪmˈbedɪŋ/ | 表示意义的密集向量 | 嵌入捕获相似性。 |
| encoder 编码器 | /ɪnˈkəʊdə/ | 生成表示的模型 | BERT是编码器。 |
| fine-tuning 微调 | /faɪn/ | 将预训练模型适应任务 | 微调需要更少数据。 |
| language model 语言模型 | /ˈlæŋɡwɪdʒ/ | 预测或生成文本的模型 | GPT是语言模型。 |
| LLM | /ɛl ɛl/ | 大型语言模型 | LLM为聊天机器人提供动力。 |
| NER 命名实体识别 | /ɛn iː/ | 命名实体识别 | NER识别人物和地点。 |
| NLP | /ɛn ɛl/ | 自然语言处理 | NLP为搜索提供动力。 |
| tokenization 分词 | /ˌtəʊkənaɪ/ | 将文本拆分为单元 | 分词准备文本。 |
| transformer 变换器 | /trænsˈfɔːmə/ | 基于注意力的架构 | 变换器主导NLP。 |

## 语法重点

### 1. 过程被动
- *文本在嵌入之前被分词。*
- *嵌入从语料库中学习。*

### 2. 条件结构
- *如果上下文模糊，嵌入不同。*
- *如果数据有偏见，模型继承偏见。*

### 3. 比较形式
- *变换器训练速度比RNN快。*
- *上下文嵌入比静态嵌入更丰富。*

### 4. 因果结构
- *数据中的偏见导致有偏见的预测。*
- *预训练产生通用模型。*

## 练习题

**1.** 定义NLP。
*答案：使机器理解和生成人类语言的AI。*

**2.** 什么是分词？
*答案：将文本拆分为单元。*

**3.** 识别任务：正面/负面分类。
*答案：情感分析。*

**4.** 改写为被动。
*答案：模型由团队微调。*

**5.** 什么是嵌入？
*答案：表示标记意义的密集向量。*

**6.** 说出三种变换器模型。
*答案：BERT、GPT、T5。*

**7.** 转换为条件句。
*答案：如果上下文不同，嵌入改变。*

**8.** 为什么低资源翻译更难？
*答案：低资源语言数据较少。*

**9.** 定义预训练。
*答案：在广泛数据上初始训练。*

**10.** 什么是注意力？
*答案：根据相关性加权标记的机制。*

**11.** 识别任务：识别人物和地点。
*答案：命名实体识别。*

**12.** 转换为比较句。
*答案："上下文嵌入比静态嵌入更丰富。"*

**13.** NLP特有的伦理问题？
*答案：训练数据中的偏见。*

**14.** 为什么训练数据同意有争议？
*答案：未经明确同意的网络文本。*

**15.** 定义微调。
*答案：将预训练模型适应任务。*

## 文化注释
1. NLP资源严重偏向英语。
2. 文化细微差别和方言挑战翻译模型。
3. 原住民语言特别服务不足。
4. 不同的书写系统需要专门的分词器。

## 关键短语
1. *嵌入捕获意义。*
2. *注意力处理上下文。*
3. *预训练实现迁移。*
4. *微调专业化模型。*
5. *偏见反映数据。*
6. *同意仍未解决。*
7. *文化契合很重要。*
8. *评估指导改进。*

## 现实应用

一家新闻监控公司使用NLP跟踪五十个国家的媒体报道。该系统转录广播、翻译文章并执行情感分析。在危机期间，实时了解全球舆论有助于更快响应。

## 总结

NLP是AI最具影响力的子领域之一，使机器能够处理人类语言。理解分词、嵌入、变换器和预训练然后微调范式使从业者能够构建强大的应用程序。下一单元探讨生成式AI。`,
    wordCount: 1570
  },
  {
    id: 'aif-007',
    title: 'Generative AI and Foundation Models',
    titleZh: '生成式AI与基础模型',
    contentEn: `# Generative AI and Foundation Models

## Learning Objectives
1. Define generative AI and foundation models.
2. Explain how large language models and diffusion models generate content.
3. Identify common modalities: text, image, audio, video, and multimodal.
4. Discuss applications across industries.
5. Evaluate risks including hallucination, copyright, and misuse.

## What Generative AI Is

Generative AI refers to AI systems that produce new content, including text, images, audio, video, code, and 3D models, rather than just classifying or predicting. Foundation models, large models trained on broad data and adaptable to many downstream tasks, underpin most modern generative AI.

Foundation models are trained once at scale and then applied, sometimes with minimal additional training, to a wide range of tasks. GPT, Claude, Gemini, and Llama are foundation models for text. DALL-E, Stable Diffusion, and Midjourney are foundation models for images.

## How Generative Models Work

Large language models (LLMs) generate text by predicting the next token in a sequence. During training, the model sees massive text corpora and adjusts parameters to predict tokens accurately. After training, the model can generate text by repeatedly sampling the next token.

Diffusion models generate images by iteratively denoising random noise. Training starts with real images, gradually adds noise until the image becomes pure noise, and trains a neural network to reverse this process. Stable Diffusion and DALL-E use this approach.

Generative adversarial networks (GANs) consist of a generator that creates samples and a discriminator that distinguishes real from generated. GANs pioneered modern image generation before diffusion models.

## Modalities and Capabilities

Modern generative AI spans multiple modalities. Text generation includes articles, summaries, code, translations. Image generation produces illustrations, photographs, and artistic works from text prompts. Audio generation creates music, voice, and sound effects. Video generation produces short clips. Code generation writes, explains, and debugs code. 3D generation creates models for games and design.

Multimodal models combine capabilities. They can accept an image as input and produce a caption, accept text and produce an image, or accept mixed inputs.

## Applications Across Industries

In marketing, generative AI drafts ad copy and designs visuals. In software development, code generation tools accelerate routine tasks. In entertainment, AI generates concept art, scripts, music. In education, AI tutors adapt explanations. In healthcare, generative models draft clinical notes and assist with imaging. In science, models propose hypotheses and design experiments.

## Risks and Concerns

Generative AI introduces significant risks. Hallucination remains a fundamental limitation. Bias is inherited from training data. Misinformation is a societal concern. Copyright disputes are ongoing. Job displacement is a recurring concern. Concentration of power is also debated.

## Defenses and Best Practices

Defenses include retrieval-augmented generation (RAG), which grounds outputs in retrieved documents. Human-in-the-loop review ensures humans verify critical outputs. Watermarking helps identify AI-generated content. Red-teaming identifies weaknesses before deployment.

Organizations should develop usage policies, train staff, document limitations, and monitor outputs. Transparency about AI involvement builds trust.

## A Practical Workflow

Consider a team building a customer support chatbot. They use a foundation model and implement RAG: when a customer asks a question, the system retrieves relevant policy documents and includes them in the prompt. The model grounds its answer in the retrieved text. Human agents handle escalations. The team monitors transcripts weekly.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| diffusion model | /dɪˈfjuːʒn/ | A model that generates by denoising | Diffusion models power Stable Diffusion. |
| fine-tuning | /faɪn/ | Adapting a pretrained model to a task | Fine-tuning specializes models. |
| foundation model | /faʊnˈdeɪʃn/ | A large model adaptable to many tasks | Foundation models underlie AI. |
| GAN | /ɡæn/ | Generative adversarial network | GANs pioneered image generation. |
| generative AI | /ˈdʒɛnərətɪv/ | AI that produces new content | Generative AI creates images. |
| hallucination | /həˌluːsɪˈneɪʃn/ | A confident but incorrect output | Hallucination is a known limitation. |
| LLM | /ɛl ɛl ˈɛm/ | Large language model | LLMs power chatbots. |
| multimodal | /ˌmʌltɪˈməʊdl/ | Processing multiple data types | Multimodal models handle images. |
| prompt | /prɒmpt/ | Input to a generative model | Prompts guide outputs. |
| RAG | /ræɡ/ | Retrieval-augmented generation | RAG grounds outputs in documents. |
| red-teaming | /rɛd/ | Testing systems for failures | Red-teaming identifies weaknesses. |
| watermarking | /ˈwɔːtəmɑːkɪŋ/ | Embedding identifiers in outputs | Watermarking flags AI content. |

## Grammar Focus

### 1. Passive Voice for Process Focus
- *Outputs are generated token by token.*
- *Images are denoised iteratively.*
- *Models are evaluated on diverse tasks.*

### 2. Conditional Structures
- *If the prompt is ambiguous, the output may be off-target.*
- *Were hallucination to occur, users must verify.*
- *Should bias appear, the team must retrain.*

### 3. Causative Structures
- *RAG reduces hallucination.*
- *Human review improves reliability.*
- *Watermarking enables traceability.*

### 4. Comparative Forms
- *Diffusion models generate more detailed images than GANs.*
- *RAG is more accurate than zero-shot prompting.*
- *Foundation models are more versatile than task-specific models.*

## Practice Exercises

**1.** Define generative AI.
*Answer: AI that produces new content such as text, images, audio, or video.*

**2.** What is a foundation model?
*Answer: A large model trained on broad data and adaptable to many tasks.*

**3.** Convert to passive: "The model denoises noise."
*Answer: Noise is denoised by the model.*

**4.** Name three image-generation models.
*Answer: DALL-E, Stable Diffusion, Midjourney.*

**5.** Identify the technique: grounding outputs in retrieved documents.
*Answer: Retrieval-augmented generation (RAG).*

**6.** Convert to conditional: "Hallucination causes errors."
*Answer: If hallucination occurs, the output will contain errors.*

**7.** What is red-teaming?
*Answer: Deliberately probing systems for failures.*

**8.** Name three modalities of generative AI.
*Answer: Text, image, audio.*

**9.** Convert to causative: "RAG reduces hallucination."
*Answer: "RAG causes hallucination to decrease."*

**10.** Identify the risk: model produces convincing but false content at scale.
*Answer: Misinformation.*

**11.** What is watermarking used for?
*Answer: Identifying AI-generated content.*

**12.** Convert to comparative: "RAG is accurate."
*Answer: "RAG is more accurate than zero-shot prompting."*

**13.** Why is human-in-the-loop important?
*Answer: Humans verify critical outputs.*

**14.** Identify the bias concern: models underperform on underrepresented dialects.
*Answer: Representation bias.*

**15.** Describe a practical workflow combining foundation model and RAG.
*Answer: Use a foundation model, retrieve documents to ground prompts, add human review.*

## Cultural Notes
1. Different cultures have varying views on AI authorship and ownership.
2. Languages other than English often receive lower-quality generations.
3. Indigenous communities are working to protect traditional knowledge.
4. Different artistic traditions shape what counts as creative value.

## Key Phrases
1. *Generative AI produces content, not truth.*
2. *RAG grounds outputs in evidence.*
3. *Humans must verify critical outputs.*
4. *Bias mirrors training data.*
5. *Misinformation threatens trust.*
6. *Consent remains unresolved.*
7. *Transparency enables accountability.*
8. *Foundation models enable many tasks.*

## Real-World Application

A fashion retailer uses generative AI to design apparel. Designers describe concepts in prompts, generating dozens of visual variations in minutes. They select promising designs, refine them in illustration software, and produce physical samples. AI accelerates ideation while preserving human creative judgment. The team maintains an asset library of generated designs, tracks which perform well in market testing, and feeds insights back into future prompts.

## Summary

Generative AI and foundation models represent a paradigm shift in how AI creates content. Understanding the underlying mechanisms, applications, and risks equips practitioners to use these tools effectively and responsibly. The next unit explores AI in healthcare.`,
    contentZh: `# 生成式AI与基础模型

## 学习目标
1. 定义生成式AI和基础模型。
2. 解释LLM和扩散模型如何生成内容。
3. 识别常见模态。
4. 讨论跨行业应用。
5. 评估风险。

## 什么是生成式AI

生成式AI是指产生新内容的AI系统。基础模型是在广泛数据上训练的大型模型，可适应许多下游任务。

GPT、Claude、Gemini和Llama是文本的基础模型。DALL-E、Stable Diffusion和Midjourney是图像的基础模型。

## 生成模型如何工作

大型语言模型通过预测下一个标记来生成文本。扩散模型通过迭代去噪随机噪声来生成图像。

生成对抗网络（GAN）由生成器和判别器组成。

## 模态和能力

现代生成式AI跨越多种模态。文本生成、图像生成、音频生成、视频生成、代码生成。多模态模型结合了能力。

## 跨行业应用

在营销中，生成式AI起草广告文案。在软件开发中，代码生成工具加速任务。在娱乐中，AI生成概念艺术。在教育中，AI导师适应解释。在医疗保健中，模型起草临床记录。

## 风险和担忧

生成式AI带来重大风险。幻觉是基本限制。偏见从训练数据中继承。错误信息是社会问题。版权纠纷正在进行。

## 防御和最佳实践

防御包括检索增强生成（RAG）、人机协作审查、水印和红队测试。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| diffusion model 扩散模型 | /dɪˈfjuːʒn/ | 通过去噪生成内容的模型 | 扩散模型为Stable Diffusion提供动力。 |
| foundation model 基础模型 | /faʊnˈdeɪʃn/ | 可适应许多任务的大型模型 | 基础模型是AI的基础。 |
| GAN 生成对抗网络 | /ɡæn/ | 生成对抗网络 | GAN开创图像生成。 |
| generative AI 生成式AI | /ˈdʒɛnərətɪv/ | 产生新内容的AI | 生成式AI创建图像。 |
| hallucination 幻觉 | /həˌluːsɪˈneɪʃn/ | 自信但不正确的输出 | 幻觉是已知限制。 |
| LLM | /ɛl ɛl/ | 大型语言模型 | LLM为聊天机器人提供动力。 |
| multimodal 多模态 | /ˌmʌltɪˈməʊdl/ | 处理多种数据类型 | 多模态模型处理图像。 |
| RAG 检索增强生成 | /ræɡ/ | 检索增强生成 | RAG将输出基于文档。 |
| red-teaming 红队测试 | /rɛd/ | 测试系统故障 | 红队测试识别弱点。 |
| watermarking 水印 | /ˈwɔːtəmɑːkɪŋ/ | 在输出中嵌入标识符 | 水印标记AI内容。 |

## 语法重点

### 1. 过程被动
- *输出逐个标记生成。*
- *图像迭代去噪。*

### 2. 条件结构
- *如果提示模糊，输出偏离目标。*
- *如果发生幻觉，用户必须验证。*

### 3. 使役结构
- *RAG减少幻觉。*
- *人工审查提高可靠性。*

### 4. 比较形式
- *扩散模型比GAN生成更详细的图像。*
- *RAG比零样本提示更准确。*

## 练习题

**1.** 定义生成式AI。
*答案：产生新内容的AI。*

**2.** 什么是基础模型？
*答案：在广泛数据上训练的大型模型。*

**3.** 改写为被动。
*答案：噪声由模型去噪。*

**4.** 说出三种图像生成模型。
*答案：DALL-E、Stable Diffusion、Midjourney。*

**5.** 识别技术：基于检索的输出。
*答案：RAG。*

**6.** 转换为条件句。
*答案：如果幻觉发生，输出将包含错误。*

**7.** 什么是红队测试？
*答案：探测系统故障。*

**8.** 说出三种模态。
*答案：文本、图像、音频。*

**9.** 转换为使役结构。
*答案："RAG导致幻觉减少。"*

**10.** 识别风险。
*答案：错误信息。*

**11.** 水印用于什么？
*答案：识别AI生成内容。*

**12.** 转换为比较句。
*答案："RAG比零样本更准确。"*

**13.** 为什么人机协作重要？
*答案：人类验证关键输出。*

**14.** 识别偏见问题。
*答案：表征偏见。*

**15.** 描述结合基础模型和RAG的工作流。
*答案：使用基础模型，检索文档，添加人工审查。*

## 文化注释
1. 不同文化对AI作者权和所有权有不同看法。
2. 英语以外的语言通常质量较低。
3. 原住民社区努力保护传统知识。
4. 不同艺术传统塑造创造性价值。

## 关键短语
1. *生成式AI产生内容而非真理。*
2. *RAG将输出基于证据。*
3. *人类必须验证关键输出。*
4. *偏见反映训练数据。*
5. *错误信息威胁信任。*
6. *同意仍未解决。*
7. *透明度实现问责。*
8. *基础模型实现许多任务。*

## 现实应用

一家时尚零售商使用生成式AI设计服装。设计师在提示中描述概念，在几分钟内生成数十个视觉变体。AI加速构思，同时保留人类创造性判断。

## 总结

生成式AI和基础模型代表AI如何创建内容的范式转变。理解机制、应用和风险使从业者能够有效、负责任地使用这些工具。下一单元探讨AI在医疗保健中的应用。`,
    wordCount: 1560
  },
  {
    id: 'aif-008',
    title: 'AI in Healthcare',
    titleZh: 'AI在医疗保健中的应用',
    contentEn: `# AI in Healthcare

## Learning Objectives
1. Describe key applications of AI in healthcare.
2. Explain how AI assists diagnosis, treatment, and operations.
3. Discuss clinical validation and regulatory frameworks.
4. Identify ethical concerns specific to medical AI.
5. Evaluate case studies of successful and failed deployments.

## Why Healthcare Is Special

Healthcare is among the most consequential and complex domains for AI. Decisions affect life and death, costs are high, regulation is strict, and data is sensitive. Despite these challenges, AI is being deployed across the healthcare value chain, from imaging and diagnostics to drug discovery and hospital operations.

The combination of massive datasets, high-stakes decisions, and substantial budgets makes healthcare a fertile ground for AI. At the same time, errors can harm patients, and bias can worsen disparities.

## Diagnostic Imaging

Diagnostic imaging is one of the most successful areas of medical AI. Computer vision models now detect diabetic retinopathy from retinal photographs, identify tumors in mammograms, and flag potential strokes in CT scans. Some systems match or exceed specialist accuracy on specific tasks.

These systems do not replace radiologists; they augment them. A model can prioritize urgent cases, reducing wait times. It can flag subtle findings, reducing oversight errors.

## Clinical Decision Support

AI assists clinicians with decisions beyond imaging. Models predict patient deterioration in hospitals, alerting staff to intervene early. They identify patients at high risk of readmission. They suggest differential diagnoses based on symptoms and labs.

Sepsis prediction models illustrate the promise and the pitfalls. Early-warning models can save lives if they trigger timely interventions. However, false alarms cause alert fatigue.

## Drug Discovery and Development

AI accelerates drug discovery in multiple ways. Models predict whether a molecule will bind to a target protein. Generative models propose novel molecular structures. AI analyzes scientific literature to identify new drug targets.

The result is shorter timelines and lower costs. AI-discovered antibiotics and other candidates have entered clinical trials.

## Operations and Administration

Hospitals and health systems use AI to streamline operations. Models predict patient admissions. NLP extracts structured information from clinical notes. Chatbots handle routine patient inquiries. AI optimizes scheduling and supply chains.

## Clinical Validation and Regulation

Medical AI is subject to rigorous validation. The FDA, EMA, and other regulators have established frameworks for AI/ML-based medical devices, with continuous monitoring expected after deployment.

## Ethical and Equity Concerns

AI in healthcare raises distinctive ethical concerns. Bias in training data can lead to models that perform worse on underrepresented groups, exacerbating disparities. Privacy is paramount; health data is among the most sensitive.

## A Successful Case Study

A regional health system deployed an AI tool to detect lung nodules in chest CTs. Over the first year, the system identified 12 percent more early-stage nodules than radiologists working alone, with no increase in false positives.

## A Cautionary Case

A sepsis prediction model deployed at several hospitals performed well in development but caused harm in production. The model's alert thresholds generated thousands of false alarms, contributing to alert fatigue. The system was redesigned with better calibration.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| biomarker | /ˈbaɪəʊˌmɑːkə/ | A measurable indicator of health | The model identified a biomarker. |
| clinical trial | /ˈklɪnɪkl/ | A study testing medical interventions | The AI is in clinical trials. |
| CT scan | /siː tiː/ | Computed tomography scan | The CT scan revealed a tumor. |
| diagnosis | /ˌdaɪəɡˈnəʊsɪs/ | Identification of disease | Early diagnosis improves outcomes. |
| differential diagnosis | /ˌdɪfəˈrenʃl/ | List of possible diagnoses | AI suggests differentials. |
| EHR | /iː eɪtʃ/ | Electronic health record | EHR data trains models. |
| FDA | /ɛf diː ˈeɪ/ | US Food and Drug Administration | The FDA approved the device. |
| imaging | /ˈɪmɪdʒɪŋ/ | Medical visualization techniques | Imaging is a key AI application. |
| precision medicine | /prɪˈsɪʒn/ | Treatment tailored to individuals | Precision medicine uses genetics. |
| retrospective study | /ˌretrəˈspektɪv/ | Study using past data | The study validated the model. |
| sepsis | /ˈsɛpsɪs/ | A life-threatening response to infection | Sepsis prediction can save lives. |
| triage | /triːˈɑːʒ/ | Prioritizing patients by urgency | Triage directs resources efficiently. |

## Grammar Focus

### 1. Passive Voice for Medical Processes
- *The patient was admitted to the ICU.*
- *The model was validated on retrospective data.*
- *Decisions are reviewed by clinicians.*

### 2. Conditional Structures for Clinical Hypotheticals
- *If the model flags a finding, the radiologist reviews it.*
- *Were sepsis to develop, early intervention would improve outcomes.*
- *Should bias be detected, the model must be retrained.*

### 3. Comparative Forms
- *AI-assisted diagnosis is faster than unaided diagnosis.*
- *Prospective trials are more rigorous than retrospective studies.*
- *Imaging AI is more developed than clinical NLP.*

### 4. Modal Verbs for Clinical Obligation
- *Clinicians must verify AI suggestions.*
- *Hospitals should monitor deployed models.*
- *Patients ought to be informed about AI involvement.*

## Practice Exercises

**1.** Name three applications of AI in healthcare.
*Answer: Diagnostic imaging, clinical decision support, drug discovery.*

**2.** Why is healthcare challenging for AI?
*Answer: Decisions affect life and death, regulation is strict, data is sensitive.*

**3.** Convert to passive: "The team validated the model."
*Answer: The model was validated by the team.*

**4.** What is a differential diagnosis?
*Answer: A list of possible diagnoses based on evidence.*

**5.** Identify the AI application: predicting patient deterioration.
*Answer: Clinical decision support.*

**6.** Convert to conditional: "Bias causes harm."
*Answer: If the model exhibits bias, it will cause harm to patients.*

**7.** Why is bias a particular concern in medical AI?
*Answer: It can exacerbate health disparities.*

**8.** Name two regulatory bodies for medical AI.
*Answer: The FDA and EMA.*

**9.** Convert to comparative: "AI is fast. Humans are slower."
*Answer: "AI-assisted diagnosis is faster than unaided diagnosis."*

**10.** What is sepsis?
*Answer: A life-threatening response to infection.*

**11.** Why was the sepsis model redesigned?
*Answer: It generated too many false alarms, contributing to alert fatigue.*

**12.** Define precision medicine.
*Answer: Treatment tailored to individual characteristics.*

**13.** Name one ethical concern specific to medical AI.
*Answer: Privacy of health data.*

**14.** What is the FDA?
*Answer: The US Food and Drug Administration.*

**15.** Describe a successful AI healthcare case study.
*Answer: A lung nodule detection tool improved detection rates without increasing false positives.*

## Cultural Notes
1. Different countries have different healthcare systems and regulatory frameworks.
2. Some cultures are more open to AI involvement in care than others.
3. Indigenous health practices are increasingly integrated with Western medicine.
4. End-of-life decisions and AI involvement raise cultural sensitivities.

## Key Phrases
1. *AI augments clinicians, not replaces them.*
2. *Clinical validation is essential.*
3. *Bias can worsen disparities.*
4. *Privacy is paramount in healthcare.*
5. *Workflow integration matters as much as accuracy.*
6. *Continuous monitoring is required.*
7. *Patients must be informed.*
8. *Trust calibration is ongoing.*

## Real-World Application

A regional health system integrates AI across its operations: imaging AI assists radiologists, NLP extracts structured data from notes, predictive models flag high-risk patients, and chatbots handle routine inquiries. A governance committee oversees deployment, monitoring performance and bias across subgroups. Clinicians receive training on AI capabilities and limitations. Patients are informed about AI involvement in their care. Within two years, the system reports faster diagnoses, reduced readmissions, and improved clinician satisfaction.

## Summary

AI in healthcare offers transformative potential but demands rigor, validation, and ethical care. Understanding applications, regulatory frameworks, and equity concerns equips practitioners to deploy AI responsibly. The next unit explores AI in education.`,
    contentZh: `# AI在医疗保健中的应用

## 学习目标
1. 描述AI在医疗保健中的关键应用。
2. 解释AI如何辅助诊断、治疗和运营。
3. 讨论临床验证和监管框架。
4. 识别医疗AI特有的伦理问题。
5. 评估成功和失败部署的案例研究。

## 为什么医疗保健是特殊的

医疗保健是AI最具影响力和最复杂的领域之一。决策影响生死，成本高，监管严格，数据敏感。

## 诊断影像

诊断影像是医疗AI最成功的领域之一。计算机视觉模型现在从视网膜照片检测糖尿病视网膜病变，在乳房X光片中识别肿瘤。

## 临床决策支持

AI在影像之外辅助临床决策。败血症预测模型说明了前景和陷阱。

## 药物发现和开发

AI以多种方式加速药物发现。模型预测分子是否将结合目标蛋白。

## 运营和管理

医院和卫生系统使用AI简化运营。

## 临床验证和监管

医疗AI接受严格验证。FDA、EMA等监管机构已建立框架。

## 伦理和公平问题

AI在医疗保健中引发伦理问题。偏见可能导致模型在代表性不足的群体上表现更差。隐私至关重要。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| biomarker 生物标志物 | /ˈbaɪəʊˌmɑːkə/ | 健康的可测量指标 | 模型识别生物标志物。 |
| clinical trial 临床试验 | /ˈklɪnɪkl/ | 测试医疗干预的研究 | AI正在进行临床试验。 |
| CT scan CT扫描 | /siː tiː/ | 计算机断层扫描 | CT扫描显示肿瘤。 |
| diagnosis 诊断 | /ˌdaɪəɡˈnəʊsɪs/ | 疾病识别 | 早期诊断改善结果。 |
| differential diagnosis 鉴别诊断 | /ˌdɪfəˈrenʃl/ | 可能诊断的列表 | AI建议鉴别诊断。 |
| EHR 电子健康记录 | /iː eɪtʃ/ | 电子健康记录 | EHR数据训练模型。 |
| FDA | /ɛf diː/ | 美国食品药品监督管理局 | FDA批准了设备。 |
| imaging 影像 | /ˈɪmɪdʒɪŋ/ | 医学可视化技术 | 影像是关键AI应用。 |
| precision medicine 精准医学 | /prɪˈsɪʒn/ | 为个体量身定制的治疗 | 精准医学使用遗传学。 |
| sepsis 败血症 | /ˈsɛpsɪs/ | 对感染危及生命的反应 | 败血症预测可以挽救生命。 |
| triage 分诊 | /triːˈɑːʒ/ | 按紧急程度优先处理患者 | 分诊有效分配资源。 |

## 语法重点

### 1. 医疗过程被动
- *患者被收治到ICU。*
- *模型在回顾性数据上验证。*

### 2. 临床假设条件句
- *如果模型标记发现，放射科医生审查。*
- *如果败血症发展，早期干预将改善结果。*

### 3. 比较形式
- *AI辅助诊断比无辅助诊断更快。*
- *前瞻性试验比回顾性研究更严格。*

### 4. 临床义务情态动词
- *临床医生必须验证AI建议。*
- *医院应监控部署的模型。*

## 练习题

**1.** 说出三种AI在医疗中的应用。
*答案：诊断影像、临床决策支持、药物发现。*

**2.** 为什么医疗保健对AI具有挑战性？
*答案：决策影响生死。*

**3.** 改写为被动。
*答案：模型由团队验证。*

**4.** 什么是鉴别诊断？
*答案：可能诊断的列表。*

**5.** 识别应用：预测患者恶化。
*答案：临床决策支持。*

**6.** 转换为条件句。
*答案：如果模型有偏见，它将伤害患者。*

**7.** 为什么偏见是医疗AI的特别问题？
*答案：它会加剧健康不平等。*

**8.** 说出两个监管机构。
*答案：FDA和EMA。*

**9.** 转换为比较句。
*答案："AI辅助诊断比无辅助诊断更快。"*

**10.** 什么是败血症？
*答案：对感染危及生命的反应。*

**11.** 为什么败血症模型被重新设计？
*答案：产生太多虚假警报。*

**12.** 定义精准医学。
*答案：为个体特征量身定制的治疗。*

**13.** 说出医疗AI特有的伦理问题。
*答案：健康数据隐私。*

**14.** 什么是FDA？
*答案：美国食品药品监督管理局。*

**15.** 描述成功的AI医疗案例。
*答案：肺结节检测工具改善检测率。*

## 文化注释
1. 不同国家有不同的医疗系统和监管框架。
2. 一些文化对AI参与护理更为开放。
3. 原住民健康实践越来越多地与西方医学相结合。
4. 临终决策和AI参与引发文化敏感性。

## 关键短语
1. *AI增强临床医生，而非取代。*
2. *临床验证至关重要。*
3. *偏见可能加剧差距。*
4. *隐私在医疗保健中至关重要。*
5. *工作流集成与准确性同样重要。*
6. *需要持续监控。*
7. *必须告知患者。*
8. *信任校准是持续的。*

## 现实应用

一个地区卫生系统在运营中集成AI：影像AI协助放射科医生，NLP从记录中提取数据，预测模型标记高风险患者。治理委员会监督部署，监控性能。

## 总结

AI在医疗保健中提供变革性潜力，但需要严谨、验证和伦理关怀。下一单元探讨AI在教育中的应用。`,
    wordCount: 1560
  },
  {
    id: 'aif-009',
    title: 'AI in Education',
    titleZh: 'AI在教育中的应用',
    contentEn: `# AI in Education

## Learning Objectives
1. Describe key applications of AI in education.
2. Explain how AI personalizes learning and assists teachers.
3. Discuss ethical concerns about AI in classrooms.
4. Identify limitations and risks of educational AI.
5. Evaluate case studies of effective and ineffective deployments.

## Why Education Needs AI

Education systems worldwide face persistent challenges: teacher shortages, large class sizes, diverse student needs, and limited resources. AI offers tools that can personalize instruction, automate routine tasks, and extend the reach of effective teaching.

At the same time, education shapes young minds, and misuse of AI could harm learning, equity, and development. Decisions about AI in education are not just technical; they involve values, child development, and societal priorities.

## Personalized Learning

One of AI's most promising applications is personalized learning. Intelligent tutoring systems adapt content to each student's pace, knowledge, and learning style. A student struggling with fractions gets different problems than one who has mastered them. The system adjusts difficulty, hints, and explanations based on continuous assessment.

Studies have shown that well-designed intelligent tutoring systems can produce learning gains comparable to small-group human tutoring.

## Automated Assessment

AI automates assessment in several ways. Multiple-choice and fill-in-the-blank questions are graded automatically. NLP-based systems assess short answers and essays. AI flags plagiarism and AI-generated content, supporting academic integrity.

Automated assessment frees teachers from routine grading and provides faster feedback to students.

## Teacher Assistance

AI tools assist teachers with administrative and instructional tasks. They draft lesson plans, suggest activities, and generate practice questions. They summarize student performance, identifying students who need extra help. They translate materials for multilingual classrooms.

These tools are most useful when they augment teacher judgment, not replace it.

## Language Learning Applications

Language learning has long used AI, and recent advances have expanded capabilities. Speech recognition evaluates pronunciation. NLP provides grammar feedback. Conversational agents offer speaking practice.

However, language learning requires cultural competence, not just linguistic accuracy.

## Ethical Concerns

AI in education raises distinctive ethical concerns. Privacy is paramount; student data is highly sensitive. Bias can affect grading, recommendations, and tracking, with disparate impact on disadvantaged students. Over-reliance on AI may reduce human interaction, which is critical for social and emotional development.

## Limitations and Risks

AI tools have limitations. They may produce incorrect content, including hallucinations, which students may accept uncritically. They may not adapt well to students with special needs. Equity is a major concern: AI tools may widen the gap between well-resourced and under-resourced schools.

## Case Study: Successful Tutoring

A school district deployed an AI math tutor to supplement classroom instruction. After a year, students using the tutor showed greater gains than peers without access, especially those who started behind. The district ensured all students had devices and internet access, addressed privacy with parents and students, and trained teachers to use the tool effectively.

## Case Study: Cautionary Tale

A university deployed AI-based essay grading widely, then discovered that the system scored essays differently based on students' backgrounds, penalizing non-native English speakers. The case illustrates how AI can encode bias.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| adaptive learning | /əˈdæptɪv/ | Instruction that adjusts to learner | Adaptive learning personalizes pace. |
| AI literacy | /eɪ aɪ/ | Understanding AI concepts | AI literacy is becoming essential. |
| automated grading | /ˈɔːtəmeɪtɪd/ | AI scoring of student work | Automated grading saves time. |
| bias | /ˈbaɪəs/ | Systematic unfair outputs | Bias can penalize non-native speakers. |
| chatbot | /ˈtʃætbɒt/ | A conversational AI | Chatbots offer practice conversations. |
| curriculum | /kəˈrɪkjʊləm/ | Course content and sequence | The curriculum aligned with standards. |
| feedback | /ˈfiːdbæk/ | Information on performance | Feedback accelerates learning. |
| intelligent tutoring | /ɪnˈtelɪdʒənt/ | AI that adapts instruction | Tutoring personalizes lessons. |
| learning analytics | /ˈlɜːnɪŋ/ | Data on learner behavior | Analytics identify struggling students. |
| personalization | /ˌpɜːsənəlaɪˈzeɪʃn/ | Tailoring to individuals | Personalization improves engagement. |
| plagiarism | /ˈpleɪdʒərɪzəm/ | Using others' work without credit | Detection supports integrity. |
| speech recognition | /spiːtʃ/ | Converting speech to text | Recognition evaluates pronunciation. |

## Grammar Focus

### 1. Modal Verbs for Educational Obligation
- *Students should practice daily.*
- *Teachers must review AI recommendations.*
- *Schools ought to protect student data.*

### 2. Conditional Structures
- *If a student struggles, the system adjusts.*
- *Were AI tools deployed without training, teachers might misuse them.*
- *Should bias be detected, the tool must be revised.*

### 3. Comparative Forms
- *Adaptive learning is more personalized than standard instruction.*
- *AI feedback is faster than teacher feedback.*
- *Tutoring AI is less expensive than human tutors.*

### 4. Passive Voice for Educational Processes
- *Students are assessed continuously.*
- *Lessons are adapted to pace.*
- *Data is collected with consent.*

## Practice Exercises

**1.** Name three applications of AI in education.
*Answer: Personalized learning, automated assessment, teacher assistance.*

**2.** What is intelligent tutoring?
*Answer: AI that adapts instruction to each learner's needs.*

**3.** Convert to passive: "The teacher graded the essays."
*Answer: The essays were graded by the teacher.*

**4.** Why is personalized learning valuable?
*Answer: It adapts to each student's pace and needs.*

**5.** Identify the AI application: speech recognition evaluating pronunciation.
*Answer: Language learning AI.*

**6.** Convert to conditional: "Bias harms students."
*Answer: If the AI exhibits bias, it will harm students.*

**7.** Name one ethical concern specific to educational AI.
*Answer: Student data privacy.*

**8.** What does the cautionary case study illustrate?
*Answer: AI can encode bias and disadvantage groups.*

**9.** Convert to comparative: "AI feedback is fast. Teacher feedback is slow."
*Answer: "AI feedback is faster than teacher feedback."*

**10.** What is adaptive learning?
*Answer: Instruction that adjusts to learner needs.*

**11.** Why is equity a concern?
*Answer: AI may widen gaps between schools.*

**12.** Define plagiarism.
*Answer: Using others' work without credit.*

**13.** Convert to modal: "Students should practice daily."
*Answer: "Students ought to practice daily."*

**14.** What is learning analytics?
*Answer: Data on learner behavior used to improve instruction.*

**15.** Describe a successful AI education case.
*Answer: An AI math tutor produced gains, especially for students behind.*

## Cultural Notes
1. Different countries have different educational philosophies and structures.
2. Cultural attitudes toward AI in classrooms differ.
3. Multilingual education requires AI tools that respect linguistic diversity.
4. Parental involvement expectations vary by culture.

## Key Phrases
1. *AI augments teaching, not replaces it.*
2. *Personalization must be evidence-based.*
3. *Privacy is non-negotiable.*
4. *Bias harms students.*
5. *Equity must be designed in.*
6. *Validation across subgroups is essential.*
7. *Teacher judgment remains central.*
8. *Transparency builds trust.*

## Real-World Application

A network of schools implements AI tutoring in math, AI-assisted writing feedback, and AI-powered study planning. Teachers use AI to draft lesson plans and identify struggling students. The network invests in teacher training, ensures all students have devices and connectivity, and establishes a parent advisory committee on AI use. After two years, learning outcomes improve, teacher satisfaction rises, and equity gaps narrow.

## Summary

AI in education offers powerful tools for personalization, assessment, and teacher support. Understanding applications, ethical concerns, and limitations equips educators and policymakers to use AI wisely. The next unit explores the future of work.`,
    contentZh: `# AI在教育中的应用

## 学习目标
1. 描述AI在教育中的关键应用。
2. 解释AI如何个性化学习和辅助教师。
3. 讨论AI在课堂中的伦理问题。
4. 识别教育AI的局限性和风险。
5. 评估有效和无效部署的案例研究。

## 为什么教育需要AI

全球教育系统面临持续挑战：教师短缺、班级规模大、学生需求多样和资源有限。AI提供可以个性化教学、自动化常规任务和扩大有效教学覆盖范围的工具。

## 个性化学习

AI最有前途的应用之一是个性化学习。智能辅导系统根据每个学生的节奏、知识和学习风格调整内容。

## 自动化评估

AI以多种方式自动化评估。选择题自动评分。基于NLP的系统评估简答题和论文。AI标记抄袭。

## 教师辅助

AI工具协助教师完成行政和教学任务。它们起草课程计划，建议活动，生成练习题。

## 语言学习应用

语言学习长期以来一直使用AI。语音识别评估发音。NLP提供语法反馈。

## 伦理问题

教育中的AI引发伦理问题。隐私至关重要；学生数据高度敏感。偏见可能影响评分、推荐和跟踪。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| adaptive learning 自适应学习 | /əˈdæptɪv/ | 适应学习者的教学 | 自适应学习个性化节奏。 |
| AI literacy AI素养 | /eɪ aɪ/ | 理解AI概念 | AI素养变得必不可少。 |
| automated grading 自动评分 | /ˈɔːtəmeɪtɪd/ | AI对学生作品的评分 | AI 评分节省时间。 |
| bias 偏见 | /ˈbaɪəs/ | 系统性不公平输出 | 偏见可能惩罚非母语者。 |
| chatbot 聊天机器人 | /ˈtʃætbɒt/ | 对话式AI | 聊天机器人提供练习。 |
| feedback 反馈 | /ˈfiːdbæk/ | 关于表现的信息 | 反馈加速学习。 |
| intelligent tutoring 智能辅导 | /ɪnˈtelɪdʒənt/ | 适应教学的AI | 辅导个性化课程。 |
| personalization 个性化 | /ˌpɜːsənəlaɪˈzeɪʃn/ | 为个体量身定制 | 个性化提高参与度。 |
| plagiarism 抄袭 | /ˈpleɪdʒərɪzəm/ | 未经信用使用他人作品 | 检测支持诚信。 |
| speech recognition 语音识别 | /spiːtʃ/ | 将语音转换为文本 | 识别评估发音。 |

## 语法重点

### 1. 教育义务情态动词
- *学生应该每天练习。*
- *教师必须审查AI建议。*

### 2. 条件结构
- *如果学生遇到困难，系统会调整。*
- *如果检测到偏见，工具必须修改。*

### 3. 比较形式
- *自适应学习比标准教学更个性化。*
- *AI反馈比教师反馈更快。*

### 4. 教育过程被动
- *学生持续评估。*
- *课程适应节奏。*

## 练习题

**1.** 说出三种AI在教育中的应用。
*答案：个性化学习、自动化评估、教师辅助。*

**2.** 什么是智能辅导？
*答案：适应学习者需求的AI。*

**3.** 改写为被动。
*答案：论文由教师评分。*

**4.** 为什么个性化学习有价值？
*答案：适应每个学生的节奏和需求。*

**5.** 识别AI应用：语音识别评估发音。
*答案：语言学习AI。*

**6.** 转换为条件句。
*答案：如果AI表现出偏见，它将伤害学生。*

**7.** 说出教育AI特有的伦理问题。
*答案：学生数据隐私。*

**8.** 警示案例说明了什么？
*答案：AI可能编码偏见并使群体处于不利地位。*

**9.** 转换为比较句。
*答案："AI反馈比教师反馈更快。"*

**10.** 什么是自适应学习？
*答案：适应学习者需求的教学。*

**11.** 为什么公平是问题？
*答案：AI可能扩大学校之间的差距。*

**12.** 定义抄袭。
*答案：未经信用使用他人作品。*

**13.** 转换为情态。
*答案："学生应该每天练习。"*

**14.** 什么是学习分析？
*答案：用于改进教学的学习者行为数据。*

**15.** 描述成功的AI教育案例。
*答案：AI数学辅导员产生了收益。*

## 文化注释
1. 不同国家有不同的教育理念和结构。
2. 课堂中AI的文化态度不同。
3. 多语言教育需要尊重语言多样性的AI工具。
4. 父母参与期望因文化而异。

## 关键短语
1. *AI增强教学，而非取代。*
2. *个性化必须基于证据。*
3. *隐私不容谈判。*
4. *偏见伤害学生。*
5. *公平必须设计在内。*
6. *跨子群体验证至关重要。*
7. *教师判断仍然核心。*
8. *透明度建立信任。*

## 现实应用

一个学校网络实施AI数学辅导、AI辅助写作反馈和AI学习计划。教师使用AI起草课程计划并识别困难学生。网络投资于教师培训，确保所有学生都有设备和连接，并建立AI使用的家长咨询委员会。

## 总结

AI在教育中提供强大的个性化、评估和教师支持工具。理解应用、伦理问题和局限性使教育工作者和政策制定者能够明智地使用AI。下一单元探讨工作的未来。`,
    wordCount: 1560
  },
  {
    id: 'aif-010',
    title: 'Future of Work with AI',
    titleZh: 'AI与工作的未来',
    contentEn: `# Future of Work with AI

## Learning Objectives
1. Describe how AI is reshaping the labor market.
2. Identify skills that will remain valuable in an AI economy.
3. Explain augmentation versus automation strategies.
4. Discuss policy responses to AI-driven labor disruption.
5. Plan a personal strategy for thriving in an AI-enabled workplace.

## A Time of Transformation

The integration of AI into workplaces represents one of the most significant labor transformations in modern history. Unlike previous waves of automation, which primarily affected manual and routine cognitive work, AI threatens to disrupt a broader range of tasks, including creative, analytical, and relational work. At the same time, AI creates new roles and amplifies human capabilities.

The question is not whether AI will change work, but how to navigate that change. Workers, employers, educators, and policymakers all have roles in shaping outcomes.

## Tasks vs. Jobs

AI does not replace whole jobs; it replaces tasks. Most jobs consist of multiple tasks, some of which are amenable to AI automation and others that require human judgment, creativity, or physical presence. By automating routine tasks, AI frees workers to focus on higher-value activities.

For example, a radiologist's job includes image interpretation, communication with referring physicians, consultation with patients, and procedural work. AI excels at image interpretation but cannot replicate the empathy, communication, and contextual judgment of human interaction.

## Skills That Remain Valuable

Several categories of skills are likely to remain valuable as AI advances. AI literacy, the ability to understand and use AI tools effectively, is becoming foundational. Creativity, the ability to generate novel and valuable ideas, remains a distinctly human strength.

Critical thinking, the ability to evaluate evidence and arguments, becomes more important as AI produces more content. Emotional intelligence, including empathy, communication, and relationship building, is essential. Complex problem-solving, especially in ill-defined or novel situations, requires human judgment.

Physical skills in unpredictable environments, such as plumbing, electrical work, and many trades, are less amenable to AI automation. Leadership, ethical judgment, and the ability to navigate ambiguity also remain valuable.

## Augmentation Strategies

Rather than viewing AI as a replacement, the most successful workers and organizations treat AI as an augmentation. AI handles routine tasks, freeing humans for creativity, judgment, and relationships.

Augmentation requires investment in both technology and people. Workers need training to use AI tools effectively. Organizations need to redesign workflows to take advantage of AI's strengths while preserving human contributions.

## Automation in Practice

Some roles and tasks are more amenable to full automation. Routine clerical work, basic content generation, and simple analytical tasks are increasingly automated. The social implications are significant. Workers displaced by automation need transition support.

## Policy Responses

Governments are beginning to respond to AI's labor implications. Some proposals include retraining programs, portable benefits, updated labor protections, and taxation of automation. The EU has been particularly active in proposing AI-specific regulations.

## Building a Personal Strategy

Workers can take several steps to thrive in an AI-enabled workplace. First, develop AI literacy. Second, invest in distinctly human skills: creativity, communication, critical thinking, and emotional intelligence.

Third, build a portfolio of experiences rather than relying on a single credential. Fourth, cultivate a learning mindset. Fifth, build relationships; networks provide information, opportunities, and support through transitions.

## The Role of Education

Education systems must adapt to prepare students for an AI-enabled world. Curricula should emphasize creativity, critical thinking, and collaboration alongside AI literacy. Lifelong learning should become the norm.

## Vocabulary Table

| Word | Phonetic | Definition | Example |
|------|----------|------------|---------|
| augmentation | /ɔːɡˌmɛnˈteɪʃn/ | Enhancing human capabilities with AI | Augmentation complements workers. |
| automation | /ɔːˈtəmeɪʃn/ | Replacing human tasks with machines | Automation displaces routine work. |
| AI literacy | /eɪ aɪ/ | Understanding and using AI | Literacy is foundational. |
| career transition | /kəˈrɪə/ | Moving between roles or fields | Transition requires support. |
| continuous learning | /kənˈtɪnjʊəs/ | Ongoing skill development | Learning sustains careers. |
| creative work | /kriˈeɪtɪv/ | Tasks requiring novel ideas | Creative work resists automation. |
| critical thinking | /ˈkrɪtɪkl/ | Evaluating evidence and arguments | Thinking grows more important. |
| displacement | /dɪsˈpleɪsmənt/ | Job loss due to technology | Displacement needs support. |
| emotional intelligence | /ɪˈməʊʃənl/ | Ability to understand emotions | Intelligence enables relationships. |
| job redesign | /rɪˈdɪzaɪn/ | Changing how work is performed | Redesign integrates AI. |
| lifelong learning | /ˈlaɪflɒŋ/ | Education throughout life | Learning is the new normal. |
| portfolio career | /ˈpɔːtfəʊlɪəʊ/ | Multiple concurrent roles | Portfolios are resilient. |
| reskilling | /riːˈskɪlɪŋ/ | Learning new skills for a new role | Reskilling enables transitions. |
| task automation | /tɑːsk/ | AI replacing specific tasks | Automation targets tasks. |

## Grammar Focus

### 1. Future Tenses for Predictions
- *AI will reshape the workforce.*
- *Workers may need to reskill.*
- *AI is going to affect most industries.*

### 2. Comparative Forms
- *Creative work is less amenable to automation than routine work.*
- *Augmentation is often more sustainable than automation.*
- *Human judgment is more flexible than AI in novel situations.*

### 3. Conditional Structures
- *If AI automates a task, workers will need new skills.*
- *Were governments to invest in retraining, transitions would improve.*
- *Should displacement accelerate, social supports must expand.*

### 4. Purpose Clauses
- *Workers use AI to amplify their capabilities.*
- *Governments invest in retraining to ease transitions.*
- *Educators emphasize creativity to prepare students.*

## Practice Exercises

**1.** Define augmentation.
*Answer: Enhancing human capabilities with AI rather than replacing them.*

**2.** What is the difference between tasks and jobs?
*Answer: Jobs consist of multiple tasks; AI replaces specific tasks, not whole jobs.*

**3.** Convert to future: "AI reshapes the workforce."
*Answer: "AI will reshape the workforce."*

**4.** Name three skills likely to remain valuable.
*Answer: Creativity, critical thinking, emotional intelligence.*

**5.** Identify the strategy: AI handles routine tasks while humans focus on judgment.
*Answer: Augmentation.*

**6.** Convert to conditional: "Displacement harms workers."
*Answer: If displacement accelerates, workers will be harmed.*

**7.** What is a portfolio career?
*Answer: Combining multiple roles and projects rather than a single linear path.*

**8.** Name one policy response to AI displacement.
*Answer: Retraining programs.*

**9.** Convert to comparative: "AI is fast. Humans are slow."
*Answer: "AI is faster than humans at routine tasks."*

**10.** Why is AI literacy foundational?
*Answer: Workers across occupations need to understand and use AI tools.*

**11.** What is reskilling?
*Answer: Learning new skills for a new role.*

**12.** Identify the risk: routine clerical work replaced by AI.
*Answer: Displacement.*

**13.** Convert to purpose clause: "Workers use AI. They amplify capabilities."
*Answer: "Workers use AI to amplify capabilities."*

**14.** Name one role for education in AI transitions.
*Answer: Emphasizing creativity, critical thinking, and AI literacy.*

**15.** Describe a personal strategy for AI-era work.
*Answer: Develop AI literacy, invest in human skills, build portfolio, cultivate lifelong learning.*

## Cultural Notes
1. Different countries have different labor protections and traditions.
2. Some cultures emphasize lifelong employment; others emphasize flexible careers.
3. Social safety nets vary widely.
4. Cultural attitudes toward AI differ.

## Key Phrases
1. *AI replaces tasks, not whole jobs.*
2. *Augmentation complements human work.*
3. *Lifelong learning sustains careers.*
4. *Human skills remain valuable.*
5. *Policy must balance innovation and protection.*
6. *Portfolio careers are resilient.*
7. *AI literacy is foundational.*
8. *Transitions require support.*

## Real-World Application

Maria, a mid-career marketing professional, faces AI-driven changes in her field. Rather than resisting, she invests in AI literacy, learning to use generative AI tools for content drafting while focusing her own work on strategy, client relationships, and ethical judgment. She builds a portfolio combining her marketing role with freelance consulting and online teaching. She joins a professional community for ongoing learning. Within two years, Maria finds her work more rewarding and more secure than before.

## Summary

AI is reshaping the labor market, creating both opportunities and disruptions. Understanding the task-versus-job distinction, valuing distinctly human skills, pursuing augmentation strategies, and engaging in lifelong learning equip individuals and organizations to thrive. The next unit transitions to climate solutions, exploring how AI and human action can address one of the defining challenges of our time.`,
    contentZh: `# AI与工作的未来

## 学习目标
1. 描述AI如何重塑劳动力市场。
2. 识别AI经济中仍有价值的技能。
3. 解释增强与自动化策略。
4. 讨论AI驱动的劳动力破坏的政策响应。
5. 制定在AI赋能的职场中茁壮成长的个人策略。

## 变革时代

AI整合到工作场所代表了现代历史上最重要的劳动力转型之一。与主要影响体力劳动和常规认知工作的前几波自动化不同，AI威胁要破坏更广泛的任务，包括创造性、分析性和关系性工作。同时，AI创造新角色并放大人类能力。

## 任务与工作

AI不取代整个工作；它取代任务。大多数工作由多个任务组成，其中一些适合AI自动化，另一些需要人类判断、创造力或物理存在。通过自动化常规任务，AI使工人能够专注于更高价值的活动。

## 仍有价值的技能

随着AI的进步，几几类技能可能仍然有价值。AI素养——有效理解和使用AI工具的能力——正在成为基础。创造力——产生新颖和有价值想法的能力——仍然是明显的人类优势。

批判性思维——评估证据和论点的能力——随着AI产生更多内容而变得更加重要。情商——同理心、沟通和建立关系——至关重要。

## 增强策略

成功的工人和组织不将AI视为替代品，而是将其视为增强。AI处理常规任务，使人类能够从事创造力、判断和关系。

## 实践中的自动化

一些角色和任务更适合完全自动化。常规文书工作、基本内容生成和简单分析任务正越来越多地实现自动化。

## 政策响应

政府开始响应AI的劳动力影响。一些提议包括再培训计划、可携带福利、更新的劳动保护和自动化税收。

## 建立个人策略

工人可以采取几个步骤在AI赋能的工作场所中茁壮成长。首先，发展AI素养。其次，投资于明显的人类技能。

第三，建立经验组合。第四，培养学习心态。第五，建立关系。

## 教育的作用

教育系统必须适应以为AI赋能的世界培养学生。课程应强调创造力、批判性思维和协作以及AI素养。终身学习应成为常态。

## 词汇表

| 单词 | 音标 | 定义 | 示例 |
|------|------|------|------|
| augmentation 增强 | /ɔːɡˌmɛnˈteɪʃn/ | 用AI增强人类能力 | 增强补充工人。 |
| automation 自动化 | /ɔːˈtəmeɪʃn/ | 用机器取代人类任务 | 自动化取代常规工作。 |
| AI literacy AI素养 | /eɪ aɪ/ | 理解和使用AI | 素养是基础。 |
| career transition 职业转型 | /kəˈrɪə/ | 在角色或领域之间移动 | 转型需要支持。 |
| continuous learning 持续学习 | /kənˈtɪnjʊəs/ | 持续技能发展 | 学习维持职业生涯。 |
| creative work 创造性工作 | /kriˈeɪtɪv/ | 需要新颖想法的任务 | 创造性工作抵抗自动化。 |
| critical thinking 批判性思维 | /ˈkrɪtɪkl/ | 评估证据和论点 | 思维变得更加重要。 |
| displacement 替代 | /dɪsˈpleɪsmənt/ | 由于技术导致的工作流失 | 替代需要支持。 |
| emotional intelligence 情商 | /ɪˈməʊʃənl/ | 理解情感的能力 | 智能使关系成为可能。 |
| job redesign 工作重新设计 | /rɪˈdɪzaɪn/ | 改变工作执行方式 | 重新设计集成AI。 |
| lifelong learning 终身学习 | /ˈlaɪflɒŋ/ | 终身的教育 | 学习是新常态。 |
| portfolio career 组合职业 | /ˈpɔːtfəʊlɪəʊ/ | 多个并发角色 | 组合是有弹性的。 |
| reskilling 再培训 | /riːˈskɪlɪŋ/ | 为新角色学习新技能 | 再培训使转型成为可能。 |
| task automation 任务自动化 | /tɑːsk/ | AI取代特定任务 | 自动化针对任务。 |

## 语法重点

### 1. 预测的将来时态
- *AI将重塑劳动力。*
- *工人可能需要再培训。*

### 2. 比较形式
- *创造性工作比常规工作更不容易自动化。*
- *增强通常比自动化更可持续。*

### 3. 条件结构
- *如果AI自动化任务，工人将需要新技能。*
- *如果政府投资于再培训，转型将改善。*

### 4. 目的从句
- *工人使用AI以放大其能力。*
- *政府投资于再培训以缓解转型。*

## 练习题

**1.** 定义增强。
*答案：用AI增强人类能力而非取代。*

**2.** 任务和工作之间的区别？
*答案：工作由多个任务组成；AI取代特定任务，而非整个工作。*

**3.** 转换为将来时。
*答案："AI将重塑劳动力。"*

**4.** 说出三种可能仍有价值的技能。
*答案：创造力、批判性思维、情商。*

**5.** 识别策略：AI处理常规任务而人类专注于判断。
*答案：增强。*

**6.** 转换为条件句。
*答案：如果替代加速，工人将受到伤害。*

**7.** 什么是组合职业？
*答案：组合多个角色和项目而非单一线性路径。*

**8.** 说一种AI替代的政策响应。
*答案：再培训计划。*

**9.** 转换为比较句。
*答案："AI在常规任务上比人类更快。"*

**10.** 为什么AI素养是基础？
*答案：所有职业的工人都需要理解和使用AI工具。*

**11.** 什么是再培训？
*答案：为新角色学习新技能。*

**12.** 识别风险：常规文书工作被AI取代。
*答案：替代。*

**13.** 转换为目的从句。
*答案："工人使用AI以放大能力。"*

**14.** 说一个教育在AI转型中的作用。
*答案：强调创造力、批判性思维和AI素养。*

**15.** 描述AI时代工作的个人策略。
*答案：发展AI素养，投资人类技能，建立组合，培养终身学习。*

## 文化注释
1. 不同国家有不同的劳动保护传统。
2. 一些文化强调终身就业；其他文化强调灵活职业。
3. 社会安全网差异很大。
4. 对AI的文化态度不同。

## 关键短语
1. *AI取代任务，而非整个工作。*
2. *增强补充人类工作。*
3. *终身学习维持职业生涯。*
4. *人类技能仍有价值。*
5. *政策必须平衡创新和保护。*
6. *组合职业有弹性。*
7. *AI素养是基础。*
8. *转型需要支持。*

## 现实应用

Maria是一位中年营销专业人员。面对AI驱动的变化，她投资AI素养，学习使用生成式AI工具起草内容，同时专注于战略、客户关系和伦理判断。她建立结合营销角色与自由职业咨询和在线教学的组合。她加入专业社区进行持续学习。

## 总结

AI正在重塑劳动力市场，创造机遇和破坏。理解任务与工作的区别，重视明显的人类技能，追求增强策略，从事终身学习，使个人和组织能够茁壮成长。下一单元过渡到气候解决方案，探索AI和人类行动如何应对我们这个时代最严峻的挑战之一。`,
    wordCount: 1620
  },
];