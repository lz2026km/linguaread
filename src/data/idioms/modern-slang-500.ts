export interface SlangIdiom {
  id: number;
  phrase: string;
  meaning: string;
  meaningZh: string;
  example: string;
  exampleZh: string;
  origin: string;
  originZh: string;
}

export const modernSlang500: SlangIdiom[] = [
  { id: 1, phrase: 'ghosting', meaning: 'Suddenly cutting off all communication', meaningZh: '突然切断所有联系', example: 'She ghosted me after our third date.', exampleZh: '第三次约会后她就把我拉黑了。', origin: 'From the idea of disappearing like a ghost', originZh: '来自像鬼一样消失的概念' },
  { id: 2, phrase: 'slay', meaning: 'Doing something exceptionally well', meaningZh: '做得特别好', example: 'You absolutely slayed that presentation.', exampleZh: '你的演讲简直太棒了。', origin: 'From drag culture meaning to impress', originZh: '来自变装文化，意为令人印象深刻' },
  { id: 3, phrase: 'lit', meaning: 'Exciting or excellent', meaningZh: '令人兴奋或优秀的', example: 'The party was absolutely lit.', exampleZh: '派对简直太嗨了。', origin: 'Short for intoxicated, now means exciting', originZh: '醉酒的简称，现在表示令人兴奋' },
  { id: 4, phrase: 'salty', meaning: 'Upset or bitter about something', meaningZh: '对某事感到不满或愤愤不平', example: 'Why are you so salty about losing the game?', exampleZh: '你为什么对输掉比赛这么不爽？', origin: 'From being irritated like a salt wound', originZh: '来自像盐撒在伤口上的刺痛感' },
  { id: 5, phrase: 'flex', meaning: 'To show off something', meaningZh: '炫耀某物', example: 'He loves to flex his new watch.', exampleZh: '他喜欢炫耀他的新手表。', origin: 'From flexing muscles to show strength', originZh: '来自展示肌肉以显示力量' },
  { id: 6, phrase: 'vibe', meaning: 'A feeling or atmosphere', meaningZh: '一种感觉或氛围', example: 'This cafe has such a good vibe.', exampleZh: '这家咖啡馆氛围真好。', origin: 'Short for vibration, meaning emotional energy', originZh: 'vibration的简称，表示情感能量' },
  { id: 7, phrase: 'sick', meaning: 'Very cool or impressive', meaningZh: '非常酷或令人印象深刻', example: 'That skateboard trick was sick.', exampleZh: '那个滑板动作太酷了。', origin: 'Reversed meaning from negative to positive', originZh: '从负面含义反转为正面' },
  { id: 8, phrase: 'fire', meaning: 'Extremely good or attractive', meaningZh: '非常好或有吸引力', example: 'Her outfit is fire.', exampleZh: '她的穿搭太火了。', origin: 'Something so good it is on fire', originZh: '好到着火的东西' },
  { id: 9, phrase: 'lowkey', meaning: 'Quietly or secretly', meaningZh: '悄悄地或秘密地', example: 'I lowkey want to skip class today.', exampleZh: '我偷偷想今天翘课。', origin: 'Opposite of high energy or loud', originZh: '与高能量或大声相反' },
  { id: 10, phrase: 'highkey', meaning: 'Openly or obviously', meaningZh: '公开地或明显地', example: 'I highkey love this song.', exampleZh: '我超喜欢这首歌。', origin: 'Opposite of lowkey, meaning openly', originZh: 'lowkey的反义词，表示公开地' },
  { id: 11, phrase: 'sus', meaning: 'Suspicious or shady', meaningZh: '可疑的或阴暗的', example: 'That story sounds sus.', exampleZh: '那个故事听起来很可疑。', origin: 'Short for suspicious, popularized by Among Us', originZh: 'suspicious的简称，因Among Us流行' },
  { id: 12, phrase: 'cap', meaning: 'A lie or falsehood', meaningZh: '谎言或虚假', example: 'No cap, I am telling the truth.', exampleZh: '不骗你，我说的是实话。', origin: 'From capping meaning to lie', originZh: '来自capping，意为说谎' },
  { id: 13, phrase: 'no cap', meaning: 'No lie, honestly', meaningZh: '不骗你，说实话', example: 'This is the best pizza, no cap.', exampleZh: '这是最好的披萨，不骗你。', origin: 'Opposite of cap', originZh: 'cap的反义词' },
  { id: 14, phrase: 'bussin', meaning: 'Extremely good, usually food', meaningZh: '极好的，通常指食物', example: 'This burger is bussin.', exampleZh: '这个汉堡太好吃了。', origin: 'From African American Vernacular English', originZh: '来自非裔美国人白话英语' },
  { id: 15, phrase: 'snatched', meaning: 'Looking very good or attractive', meaningZh: '看起来非常好或有吸引力', example: 'Your hair is snatched today.', exampleZh: '你今天的发型太好看了。', origin: 'From having a look so good it was snatched', originZh: '来自看起来好到被抢走' },
  { id: 16, phrase: 'periodt', meaning: 'Emphasizing a statement is final', meaningZh: '强调一个陈述是最终的', example: 'She is the best, periodt.', exampleZh: '她是最棒的，就这样。', origin: 'Exaggerated spelling of period', originZh: 'period的夸张拼写' },
  { id: 17, phrase: 'shade', meaning: 'A subtle insult or disrespect', meaningZh: '微妙的侮辱或不尊重', example: 'Did you see the shade she threw at me?', exampleZh: '你看到她给我的白眼了吗？', origin: 'From throwing shade, meaning showing disrespect', originZh: '来自投射阴影，表示不尊重' },
  { id: 18, phrase: 'tea', meaning: 'Gossip or scandal', meaningZh: '八卦或丑闻', example: 'Spill the tea about what happened.', exampleZh: '说说发生了什么八卦。', origin: 'From spilling tea meaning sharing gossip', originZh: '来自倒茶，意为分享八卦' },
  { id: 19, phrase: ' stan', meaning: 'An extremely devoted fan', meaningZh: '超级忠实的粉丝', example: 'I am a Taylor Swift stan.', exampleZh: '我是泰勒·斯威夫特的铁粉。', origin: 'From Eminem song about obsessive fans', originZh: '来自埃米纳姆关于痴迷粉丝的歌曲' },
  { id: 20, phrase: 'GOAT', meaning: 'Greatest of All Time', meaningZh: '史上最厉害的', example: 'Michael Jordan is the GOAT.', exampleZh: '迈克尔·乔丹是史上最佳。', origin: 'Acronym for Greatest Of All Time', originZh: 'Greatest Of All Time的首字母缩写' },
  { id: 21, phrase: 'basic', meaning: 'Boring or unoriginal', meaningZh: '无聊的或没有创意的', example: 'That song is so basic.', exampleZh: '那首歌太普通了。', origin: 'From lacking complexity or depth', originZh: '来自缺乏复杂性或深度' },
  { id: 22, phrase: 'mood', meaning: 'Something relatable', meaningZh: '有共鸣的事情', example: 'That picture is such a mood.', exampleZh: '那张照片太有感觉了。', origin: 'From expressing agreement or identification', originZh: '来自表达认同或共鸣' },
  { id: 23, phrase: 'yeet', meaning: 'To throw with force', meaningZh: '用力扔', example: 'He yeeted the ball across the field.', exampleZh: '他把球扔过了球场。', origin: 'From a Vine video, expressing excitement', originZh: '来自Vine视频，表示兴奋' },
  { id: 24, phrase: 'clout', meaning: 'Influence or power', meaningZh: '影响力或权力', example: 'She has a lot of social media clout.', exampleZh: '她在社交媒体上很有影响力。', origin: 'From Old English meaning a blow or hit', originZh: '来自古英语，意为打击' },
  { id: 25, phrase: 'cringe', meaning: 'Embarrassing or awkward', meaningZh: '令人尴尬的或不自然的', example: 'That video was so cringe.', exampleZh: '那个视频太尴尬了。', origin: 'From the physical reaction of cringing', originZh: '来自畏缩的身体反应' },
  { id: 26, phrase: 'simp', meaning: 'Someone who does too much for someone they like', meaningZh: '为喜欢的人做太多的人', example: 'Stop being such a simp for her.', exampleZh: '别再为她当舔狗了。', origin: 'From simpleton, meaning a fool', originZh: '来自simpleton，意为傻瓜' },
  { id: 27, phrase: 'vibe check', meaning: 'Assessing someone\'s mood or energy', meaningZh: '评估某人的情绪或状态', example: 'Vibe check! How are you feeling?', exampleZh: '感觉检查！你感觉怎么样？', origin: 'Combination of vibe and check', originZh: 'vibe和check的组合' },
  { id: 28, phrase: 'rent free', meaning: 'Thinking about something constantly', meaningZh: '不断地想某事', example: 'That song lives in my head rent free.', exampleZh: '那首歌在我脑子里免费住了。', origin: 'Something occupying your mind without permission', originZh: '未经允许占据你脑海的东西' },
  { id: 29, phrase: 'gaslight', meaning: 'Manipulate someone into questioning their reality', meaningZh: '操纵某人质疑自己的现实', example: 'He tried to gaslight me about what happened.', exampleZh: '他试图对我进行煤气灯操纵。', origin: 'From the 1944 film Gaslight', originZh: '来自1944年电影《煤气灯》' },
  { id: 30, phrase: 'understood the assignment', meaning: 'Did exactly what was expected or needed', meaningZh: '完全理解并完成了任务', example: 'She absolutely understood the assignment.', exampleZh: '她完全理解了任务要求。', origin: 'From social media acknowledging someone got it right', originZh: '来自社交媒体，认可某人做得对' },
];
