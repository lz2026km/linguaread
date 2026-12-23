# Version 7.1.56

## 2026-12-23 更新 (7.1.56)

- 性能（试卷）：1,015 份试卷拆为 64 个均衡分片（约 311KB/片），试卷列表与练习列表改用
  元数据索引（约 368KB），打开试卷/进入练习模式时才加载所属分片；试卷中心与在线考试
  两页均已改造，保留筛选、内联答题、答案开关、考试模式与进度恢复。
- 听力质量：1,200 节课标题全部唯一（55 个重复标题清零，197 个英文标题 / 262 个中文标题
  按各自内容重写，无编号式区分）；100 节 `ml3` 标题按真实对话内容重建，34 处标题与内容
  不符清零；新增回归测试。
- 回归测试：新增试卷分片与听力标题测试；全量测试、类型检查、ESLint、内容审计、
  生产构建与路由巡检通过。
- 版本号统一为 v7.1.56。

## 2026-12-23 更新 (7.1.55)

- 性能（文章）：文章阅读器改为分片按需加载——2,375 篇文章拆为 64 个分片（每片约 294KB），
  打开单篇文章只下载所属分片，不再解析 17.7MB 全量文章库。
- 性能（课程）：课程数据拆为按课程分片（41 片），课程列表改用约 100KB 的元数据索引即时渲染，
  课程详情与课程阅读只加载所属课程分片；新增 `createShardCorpus` 纯函数加载器与 21 项测试。
- 听力质量：深度审计并修复——1,790 条纯英文选项中文、1,715 条与英文相同的释义、
  2,128 条同题重复释义、100 条同课重复题干、1,477 道跨课完全重复题、393 节课段落未覆盖原文、
  979 节课段未覆盖中文、50 条空段落翻译、586 处段落时长越界，全部清零；1,200 节课 /
  4,287 道题数量不变，新增回归测试。
- 回归测试：更新课程列表页面测试以适配元数据索引；全量测试、类型检查、ESLint、
  内容审计、生产构建与路由巡检通过。
- 版本号统一为 v7.1.55。

## 2026-12-22 更新 (7.1.54)

- 语法双语：8,379 条例句全部补齐中文译文 `examplesZh`（2,240 条条目一一对齐），
  语法页在每条例句下方显示中文；新增回归测试（对齐、汉字、长度比、无英文长串、无复用超标）。
- 写作范文：400 篇 `mws2-*` 的中文由单段摘要改为逐段完整译文（5 段对齐，
  汉字总量 72,931 → 221,033），660 篇范文现在全部为段落对齐的完整翻译且译文唯一。
- 性能：文章阅读器的词汇注释改为按需异步加载——打开文章不再同步加载 1.5 万条词库，
  新增服务单测（gloss 解析、并发共享缓存、清理）。
- 回归测试：新增语法例句中译、范文中译两组测试，并将段落对齐断言扩展到全部 660 篇；
  全量测试、类型检查、ESLint、内容审计、生产构建与路由巡检通过。
- 版本号统一为 v7.1.54。

## 2026-12-22 更新 (7.1.53)

- 性能：阅读理解页改为「轻量索引 + 按需加载」——列表只解析约 300KB 的元数据索引，
  27.9MB 的完整题库在打开文章时才动态加载（首次打开显示「加载中」，之后复用缓存），
  首屏 chunk 大幅下降；新增索引投影单测。
- 词汇质量：清除 2,428 条释义中的模板尾巴（含 122 条 `In everyday use…` 与 19 类变体）、
  1,927 条复读自身例句的释义，并将 1,509 条过短释义改写为 5–25 词的准确释义；
  词汇总数 15,715 保持不变。
- 语法质量：1,705 道练习补齐稳定 ID（全部 8,682 道均有唯一 ID）、54 条条目内重复答案去重、
  12 条无空格填空修复、196 条「造句」答案改为基于课文、`mega-grammar-2` 884 条例句
  改为条目专属例句。
- 回归测试：新增词汇释义与语法练习 ID 两组测试、阅读索引投影测试；
  全量测试、类型检查、ESLint、内容审计、生产构建与路由巡检通过。
- 版本号统一为 v7.1.53。

## 2026-12-22 更新 (7.1.52)

- 语法库强化：清除 1,083 条条目的通用模板段与全部 86 条模板化/过短中文学习笔记；
  8,379 条例句去重（974 处重复 → 0、500 条不足 5 词 → 0）；8,682 道练习中 3,777 道
  模板题重写为条目专属双语练习（含 1,705 道缺失中文字段补齐），题面重复不超过 3 次；
  39 条无中文标题与 53 条占位例句修复，2,240 条条目/ID/分类/练习数保持不变。
- 词汇强化：1,967 条不足 5 词的短例句扩写为 8–16 词自然例句并同步中文，
  13 组重复例句清零、200 条过短中文释义补全，词汇总数保持 15,715。
- 写作范文：为 40 道缺范文的写作题（`mwp3-061`–`100`）补齐范文，样本 620 → 660，
  每篇含段落对齐的中文译文、4 项评分与具体中文反馈。
- 回归测试：新增语法质量、词汇例句、写作覆盖 3 组测试；
  全量 182 文件 / 959 测试、类型检查、ESLint（0 错误 0 警告）、内容审计（0 缺陷）
  与路由巡检通过。
- 版本号统一为 v7.1.52。

## 2026-12-21 更新 (7.1.51)

- 阅读质量修复：238 篇不足 260 词的短文不再追加通用模板扩写段（原 `EXPANSION_EN/ZH`），
  改为 361 段逐篇主题相关的双语续写（全文 265–410 词、段落一一对应），并移除阅读短文
  的通用结尾尾巴（原 886 篇受影响）。全部 1,400 篇无模板扩写、无重复段落/句子。
- 阅读练习清理：受旧模板影响的 478 篇中 316 条填空、574 条配对、77 条题目/解析已重新
  从各自真实原文派生，`mp4-014` 等旧模板填空题已修复。
- 内容扩充：口语情景 500 → 600（+100，含角色/关键词/8 轮双语示范对话/评分量规）；
  口语评分范文 300 → 400（+100，IELTS/TOEFL 双语分项反馈）；写作提示 500 → 600
  （+100，28 种题型、双语提示与量规）；句块 900 → 1,000（+100，20 类功能）。
- 词汇与搭配：词汇 15,315 → 15,715（+400，A2–C2、17 主题，音标/释义/例句双语）；
  搭配 3,200 → 3,400（+200，11 主题，双语释义与例句）。
- 回归测试：新增阅读扩写质量、口语写作扩充、词汇搭配扩充 3 组测试；
  全量 179 文件 / 940 测试、类型检查、ESLint、内容审计（0 缺陷）、生产构建与路由巡检通过。
- 版本号统一为 v7.1.51。

## 2026-12-21 更新 (7.1.50)

- 阅读补齐：1,400 篇阅读全部满足词汇表 ≥5、选词填空 ≥3、配对 ≥3；为 274 篇缺词汇表、
  265 篇缺填空、265 篇缺配对补全 4,627 条原文派生练习，并清理旧练习中未翻译选项中文
  （1,625 题 / 2,516 槽位）、6 组左右相同的无效配对及重复旧解析（最高 120 次）。
- 阅读练习界面：选词填空开启中文时显示题干中文与选项释义，配对检查后展示双语配对解析。
- 写作范文：100 篇 `mws-*` 范文补齐逐段完整中文译文 `essayZh`，清理 `mws3-*` 60 篇译文
  393 处嵌入英文片段与 `mws4-*` 5 条反馈中文残留；620 篇译文/反馈均通过无长英文片段检查。
- 分享：防止并发重复触发原生分享；已打开分享面板时的 `InvalidStateError` 视为正常取消不再报错。
- 习语：198 条例句不足 8 词的习语改写为自然的 11–17 词例句并更新中文翻译。
- 回归测试：新增阅读练习完整性与范文/习语双语完整性测试；全量 176 文件 / 919 测试、
  类型检查、ESLint（0 错误 0 警告）、内容审计（0 缺陷）与路由巡检通过。
- 版本号统一为 v7.1.50。

## 2026-12-19 更新 (7.1.49)

- 备考质量：修复定义句误作选项 46 题、截断选项 90 题、超长/畸形选项、
  重复选项 5 题、完全重复题 32 组、模板题干/解析 51 题；补齐 261 道阅读型
  题目的选项中文。
- 阅读/听力：补齐 225 道阅读题的题干中文、修复 1 道听力题的选项中文不匹配。
- 验证：全量类型检查 / ESLint / 测试 / 内容审计 / 路由巡检通过。

## 2026-12-19 更新 (7.1.48)

- 错题本：已掌握的错题再次答错时自动重置为未掌握并刷新最新释义/例句/解析；
  「答对后自动标记为已掌握」偏好持久化到本地。
- 质量巡检：115 路由 × 12 控件全控件深度点击 0 错误；新增错题存储回归测试（5 项）。
- 版本号统一为 v7.1.48。

## 2026-12-19 更新 (7.1.47)

- 内容质量：616 组被多题复用的长解析（3,785 份重复）改写为题目专属双语解析，
  同一解析不再被超过 3 题共用；保持 ≥20 词、引用正确项与干扰项、答案/ID/数量不变。
- 功能：错题本新增页内「重练模式」——按错题类型生成题目（选项去重、无数据时回退自检）、
  即时反馈、答对可标记掌握、结束时正确率与错题回顾摘要。
- 版本号统一为 v7.1.47。

## 2026-12-17 更新 (7.1.46)

- 内容质量：考试库 5,276 条不足 20 词的解释补强为题目专属双语解析（含正确项依据与
  干扰项辨析），并同步补强其他题库中过短解析；答案/ID/数量保持不变。
- 性能体验：全文搜索引擎移入 Web Worker，构建索引不再阻塞主线程，展示中文进度并支持取消，
  不支持 Worker 时自动回退同步路径。
- 版本号统一为 v7.1.46。

## 2026-12-16 更新 (7.1.45)

- 朗读修复：空闲引擎同步调用 `speak()`（保持用户手势，修复 iOS Safari 等
  “延迟发声被浏览器忽略”导致的静默无声）；仅在打断在播语音时 cancel + 延迟发声；
  新增 280ms 看门狗重试与 Chrome 长朗读保活；`speakOnce` 空闲时不再无故 cancel。
- 朗读统一：PronunciationLab、图片词典、每日一词/谚语、AI 助手、发音卡、
  影子跟读、听写等 8 处直接调用 `speechSynthesis` 的组件全部改走统一调度器；
  点击高亮词汇也会立即发音。
- 全方位排查 + 内容大幅补充（详见 changelog）。
- 验证：tsc / ESLint / 全量测试 / 内容审计 / 全路由巡检通过。

## 2026-12-16 更新 (7.1.44)

- 大幅性能：构建期生成轻量索引（文章/听力/搜索/首页摘要），重语料仅在打开内容时加载：
  `/` 3,230→**631ms**、`/articles` 2,968→**514ms**、`/listening` 3,401→**520ms**、
  `/search` >20s→**605ms**；首页不再静态解析 15.6 MB 文章全库。
- 无障碍收尾：新增 `useDialogFocus`（焦点陷阱/Escape/焦点归还）并接入 12+ 处对话框
  与抽屉；补齐图标按钮 `aria-label`、`role="switch"`、ClubCard 键盘可操作、
  KeyboardHelp 与快捷操作不再重叠；新增 12 个测试文件。
- 验证：tsc / ESLint（0 错误 0 警告）/ 802 项测试全过；内容审计 0 缺陷。

## 2026-12-15 更新 (7.1.43)

- 全面审查：新增可复用审计脚本 `scripts/audit-content.cjs`（`pnpm audit:content`），
  覆盖 17 个域；最终输出重复 ID 0、模板短语 0、占位符 0、非法答案键 0。
- 内容质量：`mega-unique-3` 122 道模板题重写、1,000 条循环解析清零、答案
  250/250/250/250；`mega-exams-3` 154 道模板题重写、1,320 条循环解析清零、
  答案 500/500/500/500，并修复中文选项与错位释义。
- UI/i18n/无障碍：补齐 595 个缺失的中英文案键（中文界面不再回退英文）、
  10+ 个对话框语义与 Escape、开关 `role="switch"`、图标按钮标签；
  390px 横向溢出与暗色对比度问题修复（对比度失败 33 → 0）。
- 验证：tsc / ESLint（0 错误 0 警告）/ 743 项测试全过。

## 2026-12-15 更新 (7.1.42)

- 性能：剩余 12 个静态引入重数据的页面改为按需加载（搜索页首屏 52.4 MB → 0.86 MB、
  课程阅读 17.0 → 0.66 MB、文章列表 15.7 → 0.71 MB、试卷中心 15.3 → 0.67 MB、
  词汇浏览器 6.5 → 0.66 MB、写作实验室 4.8 → 0.68 MB 等）；并修复博客组件
  仍静态引入语料的尾巴。
- 内容：新增 240 道 C2 高级测验题，C2 196 → 436（占比 7.7% → 15.6%），
  答案分布 60/60/60/60。
- 验证：tsc / ESLint（0 错误 0 警告）/ 729 项测试全过；生产构建成功。

## 2026-12-13 更新 (7.1.41)

- BUG 修复：学习分析页在旧版测验记录（缺少 `wrongWords`）上抛出
  `quiz.wrongWords is not iterable`；聚合器现对缺失/损坏字段容错，并补回归测试。
- 数据真实化：学习洞察不再使用硬编码百分比，改为真实保持率/掌握率/待复习数/
  连续天数/每周平均天数；「学习高峰时段」原先把星期分布误当小时分布且重复计数，
  现改为基于星期分布的正确结论；兜底文案改为中文。
- 打卡统计：周/月汇总改读真实的 `linguaread_checkin_records` 存储键。
- 性能：QuizPage 不再静态引入约 1.9 MB 题库，自适应桥接改为懒加载后注册题库大小。
- 工程：测试产物不再提交仓库，`.gitignore` 补齐 `test-results`/`playwright-report`/`coverage`。
- 验证：tsc / ESLint（0 错误 0 警告）/ 718 项测试全过。

## 2026-12-13 更新 (7.1.40)

- 演示数据真实化：排行榜 50 条去重并全部标注「演示」、10 条/页分页，我的排名由
  本机真实数据计算，无数据显示诚实空态；分析页删除假增量改为本周 vs 上周实测值；
  聊天联系人与账号明确标注本地演示；修复周汇总读错打卡存储键。
- 内容分布补齐：新增 120 节 C2 语法 + 120 节 A2/B1 语法、160 道 A1–B2 测验、
  60 篇 C2 范文；运行时语法 C2 0→124、测验 A1–B2 均衡、范文 C2 0→60；
  修复 `withCefr` 忽略作者标注的问题。
- UI 密度：首页仪表盘桌面 1058→569px（-46%）、移动端 2024→866px（-57%），
  横向溢出 0；次级组件收纳进「更多」标签抽屉。
- 验证：tsc / ESLint（0 错误 0 警告）/ 709 项测试全过。

## 2026-12-12 更新 (7.1.39)

- 全量点击巡检：115 路由 × 12 控件全部 0 错误（修正巡检脚本对重定向/返回的误报）。
- 参数调优：默认参数集中到 `src/constants/defaults.ts`；阅读宽度 720→760px、
  译文 15→16px、TTS 语速 1.0→0.95、复习批量 20→15、每日新卡 20→15、
  FSRS 最长间隔 36500→3650 天；设置页新增中文「学习参数」面板（18 项）
  与二次确认恢复默认；缺失/损坏值安全回退。
- 功能增强：搜索新增筛选标签条/一键清除/键盘快捷键/防御式历史；
  首页新增「继续学习」与学习参数摘要卡；笔记与生词本新增快速搜索、
  排序与批量管理。
- 内容参数优化：考试答案分布 31.7/33/19/16.4 → 25.4/25.5/24.7/24.4%，
  题库聚合 13.1/64.8/16.7/5.4 → 约 25% 各档，阅读与听力题目分布均均衡至 25%；
  难度标签统一 Easy/Medium/Hard；新增 40 道 C2 高级写作任务补齐空白。
- 验证：tsc / ESLint（0 错误 0 警告）/ 688 项测试全过。

## 2026-12-13 更新 (7.1.38)

- BUG 修复（点击阅读没有声音）：修复 6 类根因——远程音频失败无 TTS 回退、
  `cancel→speak` 同 tick 被 Chrome 静默丢弃、失效 voiceURI 与暂停态残留、
  点词只弹词典不发声、课程逐段朗读与多个页面裸调 speechSynthesis；
  统一健壮发声入口，新增 22 条单元测试与 e2e 验证 `speak()` 确实被调用。
- UI 优化：首页 Hero 移至首屏（原在 1,232px 下方），提升渐变文字对比度，
  新增统一 FilterChip，修复暗色模式低对比、重复 key、键盘焦点反馈与
  `/articles` 移动端 68px 横向溢出（现为 0）。
- 功能优化：本地辅导规则 9→21、词汇 12→34，新增写作自查与语域意图；
  写作页新增评分细则/前后句/清单/复制与导出；PWA 安装提示改为 1.5 秒后
  右上角轻量展示并明确后台同步仅 Chromium。
- 数据优化：审计 28 个域，修复 275 条模板例句、254 条模板解析（408 处
  模板短语归零）、4 个重复 ID、197 道原本无法作答的旧测验题；
  备考答案分布均衡为 639/639/639/638。
- 验证：tsc / ESLint（0 错误 0 警告）/ 636 项测试全过；115/115 路由、
  损坏存储 6/6、TTS 点击 2/2、移动端溢出 0。

## 2026-12-12 更新 (7.1.37)

- 平台升级：补齐中文 PWA manifest 与 7 个本地生成图标、安装引导、离线导航兜底、
  后台同步；应用已可安装（manifest/icons 全部 HTTP 200）。修复 `vite.config.ts`
  版本注入正则，SW 缓存版本随应用版本自动注入（v7137）。
- 功能真实化：AI 助手/导师/聊天改为确定性本地辅导引擎（9 语法规则、12 词汇用法、
  14 短语、5 IPA），明确不联网、越界不编造；设置页区分「本地引擎可用」与
  「外部模型未配置」；语音/写作评分改为诚实的本地估算标签。
- 架构优化：13 个内容页重数据改为按需加载（如搭配页 1,042KB→5KB、备考页
  2,189KB→16KB），TestPrep「敬请期待」替换为真实 2,800 题浏览器；课程空状态
  改为可操作提示。
- 验证：tsc / ESLint（0 错误 0 警告）/ 584 项测试全过；115/115 路由、
  损坏存储 6/6、12 个点击场景 0 错误。

## 2026-12-12 更新 (7.1.36)

- 大幅优化：构建产物预压缩（gzip + Brotli）并由预览服务按 Accept-Encoding 协商下发，
  产物总量 100.7 MB → **10.1 MB br（10%）**，最大 chunk 17.1 MB → **1.3 MB br（92.4% 下降）**；
  阅读语料改为构建期预计算、文章语料延迟加载，`/reading-comp` 5,969ms → **1,184ms**、
  `/writing` 5,193ms → **1,001ms**。
- 大幅美化：中文字体栈与排版、发光/网格/玻璃态设计令牌、首页渐变 Hero 与仪表盘、
  UI 原语质感、7 个内容/数据页视觉升级；清除首页双 Hero 叠加；分析组件英文文案全部中文化。
- 大幅修复：8 类真实 BUG（定时器泄漏、非空断言崩溃、静默失败、重复 DOM id、
  偏差洗牌测试等）并补回归测试；ESLint 警告 **239 → 0**（0 错误）；
  TestPrep 2,800 题 ID 全部唯一。
- 验证：tsc / ESLint（0 错误 0 警告）/ 549 项测试 / 构建全过；115/115 路由、
  损坏存储 6/6、9 个点击场景 0 错误。

## 2026-12-11 更新 (7.1.35)

- 大规模内容扩充（净增约 9,000 条真实双语内容）：
  - 写作提示 100→500、写作范文 100→500、口语评分示例 50→300、口语情景 170→500
  - 文章 1,500→2,375、阅读 1,000→1,300、长文 125→500、博客 400→700
  - 听力 800→1,200、图片词典 1,000→1,500、播客节目 100→300 / 单集 800→1,000
  - 词汇 12,491→14,915、语法 1,800→2,000
  - 测验 2,000→2,400、备考 2,400→2,800、习语 946→1,100、短语动词 1,200→1,400、
    搭配 2,495→3,000、句块 714→900
- 质量：新增 47,043 句全部唯一；听力/播客重复句最高 400 次 → 1 次；
  句块占位符与模板短语清零；新增答案分布均衡（100/100/100/100）。
- 验证：tsc / ESLint / 534 项测试 / 构建全过；115/115 路由、损坏存储 6/6、
  14 个点击场景 0 错误。

## 2026-12-11 更新 (7.1.34)

- 课程质量：328 个声明不足 300 词的单元（外加 75 个实际正文过短的单元）扩写为
  真实双语内容；2,050 单元实际正文全部 ≥300 词（最低 332），`wordCount`
  与正文一致，10 个重复单元 ID 修复；`mega-units-4` 重复教学句清零。
- 考试质量：555 道开放式/写作/翻译题的空解析改为题目专属双语评分要点与
  参考译文，7 道缺选项题修复，完形/听力/选择题选项数统一为 4，越界答案清零。
- 无障碍：课程阅读器新增逐段「朗读本段」按钮（44px、键盘可操作、TTS 互斥、
  切换单元自动停止）；6 个次要对话框补齐 dialog 语义与 Escape 关闭。
- 验证：tsc / ESLint / 515 项测试 / 构建全过；115/115 路由、损坏存储 6/6、
  8 个点击场景 0 错误。

## 2026-12-10 更新 (7.1.33)

- 考试质量：`mega-exams-2` 的 840 道模板填空题改造为真实题型，中文选项与
  通用解析清零；3,150 道解析改为题目专属双语解析；答案分布从 73% 偏差
  再平衡为四选项各约 25%；跨卷重复题干清零。
- 阅读质量：1,000 篇阅读的 22,136 句全部唯一（原最高复用 241 次），
  句首模板从 28 种扩至 104 种、最高 trigram 占比 1.18%；100 个完形题
  补齐题目；338 条 `undefined`/`something` 占位句块清零。
- 测验质量：1,078 道测验题的定义/例句/解析全部重写，17 类模板句式归零。
- 性能与细节：试卷、阅读、课程、搭配、短语动词、图片词典、文章等 10 个
  内容密集页加入分页或虚拟化；修复 Cookie 底栏拦截点击、逐词 Tab 停靠过多；
  年级筛选与 Cookie 文案中文化。
- 验证：tsc / ESLint / 505 项测试 / 构建全过；115/115 路由、损坏存储 6/6、
  9 个改动页点击 0 错误。

## 2026-12-08 更新 (7.1.32)

- 内容质量：4,400 条模板化考试解析重写为题目专属解析（说明正确项与干扰项），
  1,200 道词汇型伪考题改造为真实考试题型（阅读/完形/听力/写作），432 个重复
  选项清零；课程 `mega-units` 的 100 个共享模板尾巴重写为独立内容。
- 内容补充：备考题 2,000→2,400、阅读 800→1,000（含考试风格阅读/完形 200）、
  写作范文 +100、口语评分示例 +50、课程单元 1,850→2,050、习语 873→946、
  搭配 1,995→2,495、句块 586→714、口语情景 120→170。
- 验证：tsc / ESLint / 491 项测试 / 构建 / 115 路由全通过。

## 2026-12-07 更新 (7.1.31)

- 内容：文章 1,200→1,500（全部 ≥300 词）、阅读 660→800、听力 700→800、
  词汇 10,591→12,491、语法 1,600→1,800、试卷 727→827 卷 / 10,601→12,601 题、
  测验 1,600→2,000、博客 300→400、习语 753→880、短语动词 1,000→1,200、
  句块 500→586、名言 600→697、图片词典 920→1,000。
- 细节：设计系统原语全面打磨（Button/Toast/Modal/Tabs/Select/Switch/Slider/
  DataTable/Pagination/Carousel/DatePicker/TreeView/图表/PageHeader 等），
  补全暗色令牌、减少重复动画定义，新增原语测试。
- BUG：定时器泄漏 9、未处理 Promise 7、静默失败、不稳定 index key、
  非空断言、无障碍标签、rAF 滚动节流、Reader memo、语法/习语虚拟化、
  词汇元数据懒加载、版本漂移。
- 验证：115/115 路由通过，深度点击巡检 0 错误，12 个损坏存储场景全部存活。

## 2026-12-06 更新 (7.1.30)

- 性能：首页摘要化（路由闭包 25.3MB → 76.4kB）、搜索改用倒排索引主路径并缓存
  IDF/长度、corpus 与索引迁至 IndexedDB、`getAllVocabulary()` 记忆化。
- 数据修复：考试选项中文与题型补全、考题去重、阅读选项中文、名言译文、
  合集悬空引用、视频 URL 去重、播客集数。
- 内容扩充：发音语料、图片词典、词族、播客剧集、考试家族、阅读/听力、
  搭配、句块、词汇与课程单元等新数据。
- 学习闭环：分级结果生效、每日学习计划、目标自动追踪、课程/语法练习、
  考试模式、统一错误驱动 SRS、词汇浏览器、听力听写与跟读。
- 工程：CI 修复、41 个未用依赖移除、依赖安全加固（密码哈希、加密随机令牌、
  CSP）、Header 单次渲染、主题单一来源。

## 2026-12-05 更新 (7.1.27)

- Update pipeline: `checkForUpdates()` now returns a discriminated state
  (`up-to-date` / `available` / `error` / `unavailable`) and inspects
  `registration.waiting`/`installing` synchronously after `update()`.
- Settings → 关于应用 gained manual 检查更新 / 立即更新 controls with clear
  success, up-to-date, unavailable and error feedback.
- Remote version source: `public/version.json` (written from `package.json` at
  build) plus `mockBackend` `/api/version`; a version mismatch surfaces an
  update even when service-worker bytes are unchanged.
- `applyUpdate()` returns a boolean and only reloads through the guarded
  `controllerchange` path. The blind 300 ms reload fallback was removed.
- Service worker install now fails when a required shell entry cannot be
  precached; the build injects hashed entry assets into the precache manifest.
- Version is injected from `package.json` (`__APP_VERSION__` /
  `VITE_APP_VERSION`) and the SW cache name is derived from it.
- Backup metadata, settings version history and the public changelog all use
  `APP_VERSION` / the shared `constants/changelog` source.

## 7.1.20 – 7.1.26 摘要

| 版本 | 日期 | 摘要 |
|------|------|------|
| 7.1.26 | 2026-12-03 | 本地 mock 后端、离线/推送可靠性、阅读器重构、内容去重与性能优化 |
| 7.1.25 | 2026-09-16 | 安全加固、首屏拆包与虚拟化、静默失败修复、内容与 UI 治理 |
| 7.1.24 | 2026-09-15 | 按钮/假操作清零、数据大规模补充、搭配词典与同反义词词典上线 |
| 7.1.23 | 2026-09-14 | 全量 6077 项升级、设计系统落地、搜索套件与阅读体验增强 |
| 7.1.22 | 2026-09-13 | 导航下沉 Layout、品牌视觉收敛、搜索高级管线与阅读深度优化 |
| 7.1.21 | 2026-09-13 | 靛蓝紫 SaaS 视觉、后端能力上线、PWA 修复与知识库扩充 |
| 7.1.20 | 2026-09-13 | 设置子页路由化、深色页浅色化、阅读器 15 组件接入与新阅读工具页 |

## 7.1.26 (2026-12-03)

- Runtime version is now sourced from `src/constants/version.ts` (no more
  hardcoded `7.1.23` in telemetry).
- Content quality validation moved behind a dev-only dynamic import, so the
  ~6 MB exam corpus is no longer preloaded on every route.
- Offline sync queue gained per-item retry/remove controls in Download and
  Offline Reader.
- Adaptive quiz selection is wired through `adaptiveQuizIntegration`.
- Search page lazy-loads the advanced Search Kit workspace.

## 2026-08-31 更新

Release Date: 2026-08-31

## What's New

### 📚 文章大规模扩充
- **10 个 mega-set 文件**完成导出到 articles.ts
- 文章总数达到 **443+ 篇**（400 短文 + 长文 + mega-set）
- 涵盖：科学/技术/历史/哲学/商业/文化/社会/心理学/经济学/政治

### 🎯 考试内容扩充（~8,000 行）
- **10 个新考试文件**：elementary-full/junior-full/senior-full/university-full/toefl-full/ielts-full/gre-full/sat-full/ielts-advanced/toefl-advanced
- **43 套新模拟考试**（含详细解析+计分）
- **341+ 新题目**

### 📖 学习内容扩充（~7,000 行）
- **词汇**：SAT Essential (200) + GRE Essential (200) + Medical Advanced (100) + Legal Advanced (100)
- **习语**：Everyday 500 (100) + Academic 300 (100)
- **搭配词典**：195 个新搭配
- **语法**：Contrastive Grammar (30) + Academic Grammar (20)
- **听力**：Intermediate-Advanced (6 课)

### 🔍 搜索引擎增强（~3,500 行）
- **NLP Scoring**：TF-IDF + BM25 + 语义相似度 + PageRank
- **多语言搜索**：中英文联合搜索
- **搜索历史个性化**
- **AI 搜索建议**
- **模糊匹配**：Levenshtein 编辑距离
- **6 个新搜索组件**：SearchInsights/Multilingual/SearchHistory/Suggestions/ResultCard/CategoryBrowser

### 🧪 测试
- **284 个测试全部通过**

### 📊 代码量
- 总代码量：**159,111 行**
- 从 v7.0.3 增长：**+115,448 行（+264%）**

---

## v7.1.8 (2026-08-30)

## What's New

### 📚 大规模文章扩充（100 篇新长文）
- **10 个 mega-set 文件**：science/technology/history/philosophy/business/culture/society/environment/education/literature
- 每篇 10,000+ 字真实详细内容
- 涵盖量子物理/人工智能/古罗马/存在主义/商业战略/艺术史/社会学/气候变化/教育学/经典文学
- 全文中文翻译
- 文章总数达到 **1,155 篇**

### 🎯 考试内容大规模扩充（~8,000 行）
- **新试卷**：junior-set-3/senior-set-3/university-set-3/elementary-set-2（80 套）
- **新考试类型**：CET4/CET6（40 套中国考试）
- **备考题扩充**：TOEFL Listening/Speaking/IELTS Speaking/GRE Quant/PTE/CAE/BEC（600+ 新题）
- 试卷总数达到 **188 套**

### 🔍 搜索引擎商业级增强（~3,500 行）
- **Learning-to-Rank ML 排序**：BM25 特征提取 + 用户点击信号 + 个性化权重
- **个性化排序**：用户历史感知排名 + 阅读模式追踪
- **Faceted 搜索**：多维度过滤（类型/级别/分类/难度/日期）
- **搜索个性化**：兴趣画像 + 阅读模式 + 个性化建议
- **趋势搜索**：实时搜索趋势 + 季节性趋势
- **联邦索引**：12 种内容类型的多源搜索
- **6 个新搜索组件**：SavedSearches/SearchFacets/Trending/ZeroResults/Comparison/Insights

### 📖 学习内容扩充（~7,000 行）
- **词汇**：tech-1000/medical-500/legal-500/finance-500/toefl-essential（1,250+ 新词）
- **习语**：modern-slang-500/regional-british-300/idiom-stories（310+ 新习语）
- **短语动词**：+350 个新短语动词
- **搭配词典**：400 个常用搭配
- **听力**：beginner-30/expert-20（50 新课程）
- **阅读**：business-passages/academic-passages（100 新篇章）
- **播客**：50 个播客节目
- **名言**：+500 条新名言
- **成就**：+100 个新成就
- **合集**：+70 个新合集

### 🎨 商业级 UI/UX（~3,500 行）
- **31 个新组件**：a11y/leagues/notifications/profile/blog/clubs
- **5 个动画组件**：Parallax/Magnetic/TextScramble/Gesture/Loading
- **5 个新骨架屏**
- **3 个 UI 工具组件**

### ⚡ 新 Hooks + Services（~2,000 行）
- **6 个新 Hooks**：useVoiceCommand/useGesture/useAccessibility/usePushNotification/useInfiniteScroll/useFullscreen
- **4 个新 Services**：a11y/onboarding/shop/cdn

### 📄 新页面（~1,500 行）
- **DailyChallengePage**：每日挑战中心
- **LeaguePage**：联赛排行榜
- **PodcastsPage**：播客播放器
- **WordFamilyPage**：词族可视化

### 🧪 测试
- **284 个测试全部通过**

### 📊 代码量
- 新增代码：**15,231 行**
- 新增文件：**100+ 个**
- 总代码量：**149,979 行**

---

## v7.1.6 (2026-08-29)

## What's New

### 📚 内容大规模扩充（~40,000 行）
- **文章扩充至 999+ 篇**：新增 504 篇真实文章（science/culture/history/news/business/health）
- **语法扩充至 1,224 条**：新增 500 条（academic/business/idiomatic/advanced）
- **词汇扩充至 1,886 条**：新增 1,250 条（business/academic/conversational）
- **考试试卷扩充至 114 套**：新增 50 套（junior/senior/university）
- **测验题扩充至 1,000 题**：新增 500 题（advanced/business/academic）
- **备考题扩充至 400 题**：TOEFL/IELTS/GRE/SAT 各扩充
- **听力课程扩充至 65 课**：新增 50 课（intermediate/advanced）
- **阅读理解扩充至 60 篇**：新增 50 篇（expanded/SAT-style）
- **习语扩充至 1,000+**：新增 400 条（business/sports/general）
- **名言扩充至 900+**：新增 650 条
- **课程单元扩充至 332 个**：新增 200 个（四个级别）
- **博客文章扩充至 100 篇**：新增 80 篇
- **导师扩充至 150 位**：新增 100 位

### 🔍 完整搜索引擎
- **TF-IDF + BM25** 排名算法
- **倒排索引** + 持久化
- **统一内容语料库**（覆盖 12 种内容类型）
- **自动补全**（保留 fuse.js 作为后备）
- **同义词扩展**
- **搜索分析**（查询追踪/CTR/热门查询）
- **搜索历史** + 趋势
- **语音搜索**（Web Speech API）
- **高级筛选**（类型/级别/日期/难度/排序）
- **⌘K 搜索弹窗** + 完整结果页
- **搜索分析面板**（recharts 图表）

### 🎨 商业级 UI/UX（~7,000 行）
- **9 个新骨架屏**：Vocabulary/Grammar/Tutor/Quiz/Chart/Search
- **6 个动画组件**：NumberFlip/HeartBurst/ScrollReveal/FadeStagger/RippleEffect/MorphingIcon
- **完整 SEO**：react-helmet-async + meta + OG + JSON-LD + Schema.org
- **性能优化**：VirtualizedList/Grid/InfiniteScroll/LazyImage/PrefetchLink
- **反馈系统**：FeedbackModal/BugReportForm/FeatureRequest
- **引导系统**：TourGuide/ChangelogPage
- **法律合规**：CookieConsent/GDPR
- **设计系统**：Typography/Prose/Design Tokens (colors/spacing/typography)

### 🧪 测试
- **284 个测试全部通过**
- 搜索引擎测试（corpus/searchIndex/suggestions/analytics）
- UI 组件测试（DatePicker/Slider/Switch/Select/Sheet/Typography/VirtualizedList）
- Hook 测试（useDebounce/useThrottle/useClickOutside/useCopyToClipboard/useKeyboardShortcuts/useNetworkState）
- 服务测试（authService/fsrs/xp/exportFormats）

### 🌍 i18n
- zh-CN.ts 扩展到 ~2,000+ keys
- en-US.ts 匹配扩展

---

## v7.1.5 (2026-08-28)

## What's New

### 🏗️ Sprint 1 - 商业核心
- **认证系统**：LoginPage/RegisterPage/ForgotPassword/VerifyEmail/ProfilePage/SettingsPage
- **Mock Auth**：OAuth (Google/Apple/Facebook) + JWT + Session + Guest Mode
- **支付订阅**：PricingPage/SubscriptionPage/BillingPage + 3 Tier Pricing + Stripe Mock
- **语音识别**：SpeakingPracticePage + SpeechRecognition + PronunciationScorer + AudioWaveform
- **新用户体验**：6 步 Onboarding Wizard (目标/测试/兴趣/时间/提醒/完成)
- **真实 AI 集成**：OpenAI/Anthropic/Azure Provider + 安全过滤 + 使用追踪 + 对话管理
- **FSRS 间隔重复**：FSRS-5 算法 + 调度器 + 闪卡复习系统
- **20 个新 Hooks**：useDebounce/useThrottle/useIntersectionObserver/useResizeObserver/useScrollPosition/useClickOutside/useIdle/useCopyToClipboard/useNetworkState/useGeolocation 等
- **16 个新 Services**：auth/payment/speech/srs/onboarding/notifications + 8 个基础设施

### 🎯 Sprint 2 - 学习功能
- **听力理解**：ListeningPage + AudioPlayer + TranscriptViewer + 50+ 听力课程
- **阅读理解**：ReadingCompPage + 100+ 理解文章
- **写作助手**：WritingAssistantPage + AI 评分 + 语法检查
- **考试备考**：TOEFL/IELTS/GRE/SAT 700+ 题目
- **7 种交互练习**：填空/匹配/排序/听写/句子构建/图片配对
- **社团系统**：ClubsPage + 50+ 社团
- **每日任务**：DailyQuestsPage + 任务追踪
- **学习路径**：LearningPathPage + 技能树

### 🌟 Sprint 3 - 社交与扩展
- **AI 导师**：AITutorPage + 30+ 对话场景 + 语法纠错
- **直播课**：LiveLessonPage + 导师市场 + 预约系统
- **内容图书馆**：LibraryPage + 30+ 精选合集
- **目标系统**：GoalsPage + 进度追踪
- **实时聊天**：ChatPage + 消息系统
- **日历计划**：CalendarPage + 月视图
- **帮助/法律**：HelpPage/ContactPage/AboutPage/TermsPage/PrivacyPage
- **博客新闻**：BlogPage + 20 篇文章
- **商城**：ShopPage + 产品浏览
- **推荐系统**：ReferralsPage + 邀请奖励
- **设置子页**：6 个设置子页面

### 📚 Sprint 4 - 内容扩充
- **词汇库**：1,636 条 CEFR A1-C2 词汇（含发音/释义/例句）
- **短语动词**：150 个常用短语动词
- **同义词反义词**：100 对词组
- **每日名言**：150 条新增名言
- **习语**：75 条新增习语
- **考试试卷**：10 套新增试卷
- **文章**：15 篇新增真实文章

### ⚡ Sprint 5 - 基础设施
- **Redux Toolkit**：完整 store + 6 slices + 3 中间件 + RTK Query
- **i18n**：zh-CN/en-US 各扩展到 1,150+ keys
- **8 个新 UI 组件**：DatePicker/Slider/Switch/Checkbox/RadioGroup/Select/Sheet/Stepper
- **10 个新 Services**：GA4/Sentry/FeatureFlags/ABTesting/SemanticSearch/Sanitize/SyncManager/CloudBackup/ExportFormats/ImportService

### 🧪 质量
- **95 个测试全部通过**
- **Build 成功** (13s)

---

## v7.1.1 (2026-08-26)

## What's New

### 🔧 集成升级
- **HomePage**：集成 11 个 Dashboard widget（HeroBanner/DailyGoalRing/ContinueLearningStrip/UpNextRecommendations/WordOfTheDay/QuoteOfTheDay/XpLevelBar/LeaderboardMini/QuickAddFab/NotificationsBadge/RecentActivityFeed）
- **ArticleReaderPage**：集成 16 个 Reader 组件（ReaderToolbar/ReadingStatsOverlay/ImmersiveMode/BilingualSplit/ParagraphNav/ReadAlong/HighlightTaxonomy/Citations/ShareCard/TableOfContents/AnnotationSidebar/BookmarkManager/ReadingGoalsWidget/ReadingProgressSidebar/TranslationPanel/WordLookupHistory）
- **StatsPage**：集成 7 个 analytics widget（HeatmapCalendar/TimeOfDayChart/RetentionCurve/LearningVelocityChart/GoalProgress/WeeklyComparisonChart/StudyStreakWidget）
- **SettingsPage**：集成 4 个 settings panel（NotificationSettings/AccessibilitySettings/CacheSettings/PrivacySettings）

### 🗄️ Storage 模块化
- 将 1362 行单体 storage.ts 拆分为 14 个领域模块
- 新增 barrel 导出 index.ts
- 保持向后兼容（原 storage.ts 保留）

### 🐛 Bug 修复
- 修复所有 Math.random()（Fisher-Yates + crypto.randomUUID()）
- 修复 5 个死按钮（AnalyticsPage/ChallengesPage/VideoLearningPage）
- 修复 articles.ts 语法错误
- AnalyticsPage 添加路由（`/analytics`）
- Storage ID 生成改用 crypto.randomUUID()

### 🧪 测试
- 新增 13 个测试文件（95 tests 全部通过）
- 新增 utils/shuffle.ts + 4 个测试文件
- 新增 UI 组件测试（EmptyState/ConfirmDialog/ProgressRing/Badge/ProgressBar/Avatar/Chip/Tabs）

### 🌍 i18n
- zh-CN.ts 新增 80+ 个 key（home/settings/reader/analytics/report）
- en-US.ts 匹配更新

---

## v7.1.0 (2026-08-25)

## What's New

### 🏗️ 基础设施升级
- **国际化系统**：引入 react-i18next，支持中文/英文完整双语切换
- **API 客户端**：带重试、缓存、超时的 fetch 包装器
- **404 页面**：自定义动画 404 页面，带搜索和快速链接
- **离线模式 UI**：OfflineBanner + 队列指示器
- **动画系统**：统一 framer-motion 预设（fadeIn/slide/scale/stagger/page）
- **路由错误边界**：每个路由独立的错误恢复
- **打印样式**：ArticleReader 打印优化

### 🎯 核心功能
- **Command Palette**：⌘K 全局命令面板，fuzzy 搜索所有内容
- **通知中心**：滑入式通知抽屉，分组显示，已读/未读管理
- **用户菜单**：头像 + 语言切换 + 暗黑模式 + 偏好
- **真实搜索**：基于 fuse.js 的模糊搜索，覆盖所有数据
- **键盘快捷键**：25+ 快捷键，完整快捷键面板
- **面包屑导航**：自动生成，响应式折叠
- **滚动到顶 FAB**：长页面快速返回顶部
- **快捷操作 FAB**：浮动按钮群组

### 🏠 Dashboard 现代化（11 个新组件）
- **HeroBanner**：时间问候 + 阅读统计 + 每日目标
- **DailyGoalRing**：SVG 圆环进度指示器
- **ContinueLearningStrip**：继续学习卡片流
- **UpNextRecommendations**：智能推荐引擎（评分算法）
- **WordOfTheDay**：每日单词 + 发音 + 收藏
- **QuoteOfTheDay**：每日名言 + 音频 + 分享
- **XpLevelBar**：经验值 + 等级进度条
- **LeaderboardMini**：迷你排行榜
- **QuickAddFab**：快速添加浮动按钮
- **NotificationsBadge**：通知徽章
- **RecentActivityFeed**：最近活动时间线

### 📖 阅读器商业级（12 个新组件）
- **ReaderToolbar**：提取的工具栏组件
- **ReadingStatsOverlay**：WPM/时间/字数浮层
- **ImmersiveMode**：沉浸式阅读模式
- **BilingualSplit**：双语对照模式
- **ParagraphNav**：段落键盘导航
- **ReadAlong**：卡拉OK式TTS跟读
- **HighlightTaxonomy**：高亮分类管理
- **Citations**：引用导出（APA/MLA/BibTeX）
- **ShareCard**：分享卡片图片生成
- **TableOfContents**：文章目录导航
- **AnnotationSidebar**：注释管理侧边栏
- **BookmarkManager**：书签管理面板

### 🎮 游戏化 + 社交
- **XP 系统**：经验值 + 等级曲线 + 历史记录
- **等级系统**：指数曲线 + 称号 + 颜色
- **挑战系统**：每周挑战 + 进度追踪
- **排行榜**：真实用户数据 + 社区模拟
- **成就徽章**：SVG 进度环 + 详情弹窗
- **分享系统**：Twitter/微信/QR/邮件
- **评论系统**：线程化评论 + 点赞
- **段落反应**：5 种 emoji 反应

### 📊 分析 + 数据可视化
- **Activity Heatmap**：GitHub 风格年度活动热力图
- **TimeOfDayChart**：学习时段分布图
- **RetentionCurve**：词汇保留曲线
- **LearningVelocityChart**：学习速度趋势
- **WeeklyComparisonChart**：周对比图
- **GoalProgress**：多目标进度追踪
- **ReportPdfExport**：PDF 报告导出
- **AnalyticsPage**：完整分析页面
- **Learning Insights**：自动生成学习洞察

### ⚡ 性能 + 质量
- **IndexedDB 缓存**：文章/音频/图片缓存层
- **Web Vitals 监控**：LCP/FID/CLS/FCP/TTFB
- **长任务检测**：>50ms 任务监控
- **LazyMount**：Intersection-based 懒加载
- **路由预加载**：hover 时预加载路由 chunk
- **Zustand State Store**：轻量状态管理
- **Sync Engine**：localStorage ↔ IndexedDB 同步

### 🐛 关键修复
- **ReportPage**：移除所有 Math.random() 假数据，使用真实 localStorage 数据
- **WordGamePage**：6 种游戏全部实现，使用真实词汇数据
- **AchievementPage**：移除 nightMode hack，改用 useApp().darkMode
- **LeaderboardPage**：真实用户数据 + 社区模拟
- **App.tsx**：添加 404 路由
- **Layout.tsx**：集成 CommandPalette/OfflineBanner/ScrollToTop/QuickActions

### 📦 新依赖
- `zustand`：轻量状态管理
- `react-i18next` + `i18next`：国际化
- `idb`：IndexedDB 封装
- `fuse.js`：模糊搜索

### 📊 代码量
- 新增代码：**19,775 行**
- 新增文件：**~130 个**
- 总代码量：**63,438 行**

---

## v7.0.3 (2026-08-24)

## What's New

### Bug Fixes (11 CRITICAL + 17 HIGH)
- **C-1**: 修复 Service Worker 注册：main.tsx 调用 registerSW()，UpdatePrompt 事件名修正
- **C-2**: 导入 KeyboardShortcutsModal 到 Layout，SearchPage 添加 data-search-input 属性
- **C-3**: dataExport 改用正确的 24 个 localStorage 键，SettingsPage 新增数据导出/导入按钮
- **C-4**: QuizPage 评分使用 useRef 追踪避免异步状态延迟
- **C-5**: ArticleReaderPage 创建笔记时移除空 id/createdAt/updatedAt
- **C-6**: Reader 词汇卡 onMouseEnter 防抖 + 卸载清理
- **C-7**: 扩展 CATEGORIES 枚举，新增 8 个分类（technology/environment/culture 等）
- **C-8**: AchievementPage 新增 8 个缺失成就的解锁逻辑
- **C-9**: AchievementPage 改用 getQuizHistory() 替代直接 localStorage
- **C-10**: SearchPage 搜索高亮改用索引检测替代状态化正则
- **C-11**: SearchPage 防抖 effect 使用 ref 解决闭包问题
- **H-1**: Header 滚动隐藏阈值从 60px 提升到 120px
- **H-2**: /exams 路由添加到 DesktopSidebar
- **H-3**: SettingsPage 暗色模式改用 useApp().toggleDarkMode
- **H-4**: Reader setTimeout 添加卸载清理
- **H-6**: StatsPage 改用 useApp darkMode
- **H-15**: AIAssistantPage 改用 services/ai/mockProvider
- **H-16**: VideoLearningPage 改用 data/mockVideos
- **H-17**: LeaderboardPage 改用 data/mockLeaderboard

### Dead Code Cleanup (9,158 行)
- 删除 99 个未使用的源文件
- 删除所有未使用的 hooks（22 个）
- 删除所有未使用的 services（analytics/offline/notifications）
- 删除所有未使用的 utils/storage/（17 个模块）
- 删除所有未使用的 UI 组件（15 个）
- 删除所有未使用的 illustrations（8 个）
- 删除所有未使用的 reader 子组件（6 个）
- 删除所有未使用的 constants/themes/navigation/lib
- 删除所有对应的测试文件（34 个）
- 总计减少 9,158 行代码

---

## v7.0.2 (2026-08-23)

## What's New

### UI 全面升级
- **动画系统**：引入 framer-motion，路由切换/Modal/Toast/列表全部支持动画
- **主题系统**：新增 `src/themes/` 统一主题管理，支持 compact/comfortable/spacious 三种密度
- **导航重构**：Header 滚动隐藏/毛玻璃效果，BottomNav 滑块指示器（5项核心导航），DesktopSidebar 折叠动画
- **基础组件库**：新增 PageContainer/ToolButton/Modal/Drawer/FloatingLabelInput/Breadcrumb
- **10 个原创 SVG 插画**：空状态/错误/离线/成功/阅读/测验/成就/欢迎等场景
- **增强组件**：OnboardingOverlay/InstallPrompt/UpdatePrompt/KeyboardShortcutsModal/ConfettiEffect/PullToRefresh/SwipeableCards/ProgressSteps/RatingStars/TypewriterText
- **全局快捷键**：⌘K 搜索、⌘D 暗黑模式、? 快捷键面板、Esc 关闭、Space 播放/暂停
- **Toast 系统升级**：framer-motion 动画、暂停悬浮、进度条、4 种变体
- **无障碍增强**：全局 focus-visible 焦点环、aria-label、aria-current、prefers-reduced-motion 支持
- **Tailwind 动画扩展**：新增 fade-in-up/shimmer/pulse-ring/bounce-in/wiggle/float 等 15+ 动画

### 页面升级（29 个页面）
- 所有页面 emoji 图标 → lucide-react 图标
- 所有 prompt()/alert() → in-app Toast/Modal
- 所有 spinner → Skeleton 骨架屏
- 所有按钮 → focus-visible 焦点环 + btn-press 按压反馈
- 所有交互卡片 → card-hover 悬停效果
- 所有列表 → framer-motion 交错动画
- 搜索页新增 ⌘K 快捷键提示、最近搜索、高亮匹配文本
- 成就页新增解锁动画 + ConfettiEffect
- 排行榜新增金银铜牌图标
- 学习报告使用真实 localStorage 数据（替代 Math.random()）
- 词典弹窗修复 AbortController + Promise.allSettled
- Reader 字体大小持久化 + 词汇卡片竞态修复

### PWA 增强
- manifest.json：apple-touch-icon、maskable 图标、更新 theme_color
- Service Worker：背景同步、推送通知、staleWhileRevalidate 缓存策略
- InstallPrompt：beforeinstallprompt 捕获 + 底部安装横幅
- UpdatePrompt：SW 更新通知 + 重新加载

### 性能优化
- 图片 lazy loading + WebP 格式
- 搜索防抖
- AppContext useMemo/useCallback 全面优化
- 骨架屏替换 spinner 提升感知性能

---

## v7.0.1 (2026-08-22)

## What's New

### Bug Fixes
- **修复 Reader 高亮段落索引问题**：修复 selectionchange 监听器未限制在内容区域内，笔记面板输入文字不再误触高亮菜单
- **修复词汇卡片鼠标离开竞态**：使用 ref 管理计时器，快速划过多个单词时词汇卡片不再意外关闭
- **修复 DictionaryModal 请求竞态**：添加 AbortController，组件卸载后不再尝试 setState；Promise.all 改为 Promise.allSettled，中文翻译失败不再丢失英文释义
- **修复 AppContext 闭包陈旧**：isFavorited 使用 useCallback 包装，正确依赖 favorites 状态
- **修复 darkMode 首屏闪烁**：dark mode class 在 useState 初始化函数中同步应用，消除白屏闪烁
- **修复 Layout 未使用变量**：移除 Layout.tsx 中未使用的 useLocation 导入
- **修复 CourseDetailPage**：确认 BottomNav 在不同返回路径中正确渲染

### Content Expansion
- **短篇文章扩充 400→510 篇**：新增 110 篇文章，覆盖 elementary/junior/senior/university 四个级别，补充 news/history/culture 分类
- **长篇文章扩充 50→80 篇**：新增 30 篇长文，涵盖 health/philosophy/politics/arts 分类，新增 senior 级别长文，全部配有完整中文翻译
- **语法条目扩充 724→900 条**：新增 176 条语法，包含 university 学术写作语法（80 条）、senior 被动语态/虚拟语气（50 条）、junior 词汇辨析（46 条），替换 29 条占位内容
- **考试试卷扩充 34→48 套**：新增 16 套试卷（初中 5 + 高中 5 + 大学 6），每套 15 题
- **词汇测试题扩充 400→500 题**：新增 100 题，覆盖四个级别
- **课程单元扩充 132→180 单元**：新增 48 个教学单元（每级别 12 个），扩展课程描述
- **每日谚语扩充 101→200 条**：新增 99 条名言警句
- **成就徽章扩充 22→30 个**：新增 8 个成就（阅读冠军/测验传奇/连续14天等）

### Improvements
- AppContext 全面重构：useMemo/useCallback 性能优化，消除不必要的重渲染
- 全局 ErrorBoundary 包裹 App，页面崩溃可恢复
- Reader fontSize 持久化到 localStorage
- App.tsx 版本号更新至 7.0.1

---

## v7.0.0 (2026-08-22)

### Major Features - 架构重构
- **storage 模块化拆分**：将 1362 行单文件 storage.ts 拆分为 14 个领域模块（favorites/bookmarks/quiz/courses/checkin/notes/guestbook/books/achievements/wrongBook/review/reading/stats/voice），代码可维护性大幅提升
- **路由懒加载**：29 个页面全部改为 React.lazy 懒加载，首屏加载性能显著提升，每个页面独立 chunk
- **路由配置化**：新增 `src/routes/index.tsx` 集中管理路由配置，支持自动生成导航
- **主题系统统一**：合并 nightMode/darkMode 为单一 useTheme Hook，消除 4 个页面的重复实现
- **常量集中管理**：新增 `src/constants/` 模块，统一管理应用常量、存储键、限制值

### Component Library - 组件库
- **14 个基础 UI 组件**：EmptyState、StatCard、FilterTabs、Skeleton、PageSkeleton、ConfirmDialog、StarRating、ProgressRing、Tooltip、Badge、PageHeader、SearchInput、SkipLink、VisuallyHidden
- **5 个答题引擎组件**：QuizSetup、QuizPlaying、QuizResult、AnswerOption、ProgressBar，消除 Quiz/Exams/WordGame 的代码重复
- **Toast 通知系统**：Context + Provider 架构，支持 4 种变体（default/success/error/warning），自动消失
- **5 个 Reader 子组件**：ReaderToolbar、VocabCard、HighlightMenu、NotesPanel、BackgroundThemeSelector，从 1061 行巨型组件拆分
- **无障碍组件**：SkipLink、LiveRegion、FocusTrap、VisuallyHidden

### Hooks Library - 通用 Hook
- **14 个自定义 Hook**：useLocalStorage、useDebounce、useThrottle、useOnline、useCopyToClipboard、useIntersection、useKeyboard、useMediaQuery、useEventListener、useTimeout、useTheme、useAnnounce、useFocusTrap、useReducedMotion、useStudyTimer

### Services - 服务层
- **AI 助手 Provider 模式**：`src/services/ai/` 模块化架构，MockProvider 实现 + 扩展接口，支持后续接入真实 API
- **数据导出/导入**：`src/services/dataExport.ts`，支持全量/选择性 JSON 备份恢复
- **PWA 支持**：Service Worker 离线缓存 + manifest.json + 注册/更新管理
- **学习分析**：`src/services/analytics.ts`，事件追踪、学习统计、趋势分析
- **离线管理**：`src/services/offline.ts`，文章缓存、存储用量、在线同步
- **通知服务**：`src/services/notifications.ts`，每日提醒、复习提醒

### Testing - 测试体系
- **464 个单元测试**：覆盖 storage/hooks/utils/components/services
- **67 个测试文件**：Vitest + React Testing Library + jsdom
- **16 个 E2E 测试**：Playwright 端到端测试（导航/文章/测验/设置）
- **测试覆盖率**：storage 模块 100%、hooks 90%+、utils 95%+

### Utilities - 工具函数库
- **表单验证**：`src/utils/validators.ts`，12 个验证函数
- **格式化工具**：`src/utils/formatters.ts`，12 个格式化函数（日期/数字/文件大小/时长等）
- **通用工具**：`src/utils/helpers.ts`，11 个工具函数（debounce/throttle/deepClone/chunk/groupBy 等）
- **学习计算**：`src/utils/calculations.ts`，8 个计算函数（成绩/等级/连续/掌握度等）
- **无障碍工具**：`src/utils/accessibility.ts`，5 个无障碍辅助函数
- **缓存系统**：`src/utils/cache.ts`，LRU + TTL 内存缓存
- **重试机制**：`src/utils/retry.ts`，指数退避重试
- **限流器**：`src/utils/rateLimit.ts`，滑动窗口限流

### Mock Data - 数据资源
- **排行榜数据**：20+ 用户排名（总分/阅读/错题/连续）
- **视频数据**：12 个视频、6 个分类
- **学习方法**：24 个方法（6 类别 x 4 方法）
- **学习计划**：4 级别 4 周计划
- **错误消息**：中英文双语错误提示
- **工具提示**：12 个 UI 提示文本

### Improvements
- App.tsx 重写为配置驱动，支持懒加载 + ToastProvider
- tsconfig 排除测试文件，构建不再报测试类型错误
- 包版本升级至 7.0.0
- 新增 vitest、@testing-library/react、@playwright/test 等开发依赖

---

## v6.6.2 (2026-05-06)

### Major Features
- 新增「今日学习」模块：四步学习路径引导（每日阅读→词汇巩固→视频学习→效果检验）
- 新增「考前冲刺」快捷入口：红色渐变卡片，一键进入考试准备模式
- 暗黑模式细节完善：新增模块全部支持 darkMode 样式

### Improvements
- HomePage UI 优化，新增学习路径引导卡片
- 考前冲刺入口添加醒目渐变背景

---

## v6.6.0 (2026-04-28)

### Major Features
- 语法学习扩充至 800+ 条目，新增词汇辨析、介词搭配分类
- 词汇测试扩充至 400+ 题，新增同义词辨析题型
- 短篇文章扩充至 400 篇，新增科技/环保/文化/经济/社会/教育分类
- 长篇文章扩充至 50 篇
- 课程系统重构，四级均衡
- 考试试卷扩充至 25+ 套
- 新增习语专题 200+ 条
- 新增每日谚语 100+ 条
- 新增每日一练快捷入口
- 错题本智能复习功能升级
- 生词本艾宾浩斯复习功能

---

## v6.0.0 (2026-04-27)

### 🆕 新功能
- **桌面侧边栏导航**：新增可折叠的桌面端侧边栏（≥1024px），包含16个功能入口
- **深色模式完善**：Header组件支持深色模式，桌面侧边栏集成深色模式切换按钮

### 🔧 优化
- **课程数据扩充**：新增八年级上下、九年级上下共24个教学单元
- **articles数据结构**：修复shortArticles/longArticles重复合并问题
- **storage工具函数**：修复Set迭代bug（使用Array.from）

### 🐛 修复
- **类型定义冲突**：移除types/index.ts中与storage.ts冲突的Note/HighlightColor定义
- **AppContext笔记支持**：正确导入和使用storage中的笔记函数

---

## v5.5.5 (历史版本)
- 语法扩充至451条
- 文章扩至190篇
- 大学quiz 30题

---

## v5.5.4 (历史版本)
- 人教版教材全面重编：PEP小学24单元/初中12单元/高中12单元/大学12单元

---

*更早版本记录请参阅 CHANGELOG.md*
