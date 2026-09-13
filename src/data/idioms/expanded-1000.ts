export interface ExpandedIdiom {
  id: number;
  phrase: string;
  meaning: string;
  meaningZh: string;
  example: string;
  exampleZh: string;
  level: string;
  category: string;
}

export const expandedIdioms: ExpandedIdiom[] = [
  // Body (1-40)
  { id: 601, phrase: 'break a leg', meaning: 'Good luck', meaningZh: '祝好运', example: 'Break a leg on your exam!', exampleZh: '祝你考试好运！', level: 'A2', category: 'body' },
  { id: 602, phrase: 'cost an arm and a leg', meaning: 'Very expensive', meaningZh: '价格昂贵', example: 'That car cost an arm and a leg.', exampleZh: '那辆车价格昂贵。', level: 'B1', category: 'body' },
  { id: 603, phrase: 'get cold feet', meaning: 'Become nervous', meaningZh: '临阵退缩', example: 'She got cold feet before the wedding.', exampleZh: '她在婚礼前临阵退缩了。', level: 'B1', category: 'body' },
  { id: 604, phrase: 'give a hand', meaning: 'Help someone', meaningZh: '帮忙', example: 'Can you give me a hand?', exampleZh: '你能帮帮我吗？', level: 'A2', category: 'body' },
  { id: 605, phrase: 'keep an eye on', meaning: 'Watch carefully', meaningZh: '留意', example: 'Keep an eye on the children.', exampleZh: '留意孩子们。', level: 'A2', category: 'body' },
  { id: 606, phrase: 'lend an ear', meaning: 'Listen sympathetically', meaningZh: '倾听', example: 'Can you lend me an ear?', exampleZh: '你能听我说说吗？', level: 'B1', category: 'body' },
  { id: 607, phrase: 'pull someone leg', meaning: 'Joke with someone', meaningZh: '开玩笑', example: 'Are you pulling my leg?', exampleZh: '你在跟我开玩笑吗？', level: 'B1', category: 'body' },
  { id: 608, phrase: 'show a leg', meaning: 'Get up or appear', meaningZh: '出现', example: 'Show a leg, we are going to be late.', exampleZh: '快起来，我们要迟到了。', level: 'B2', category: 'body' },
  { id: 609, phrase: 'cold shoulder', meaning: 'Deliberately ignore', meaningZh: '冷落', example: 'She gave me the cold shoulder.', exampleZh: '她冷落了我。', level: 'B1', category: 'body' },
  { id: 610, phrase: 'pain in the neck', meaning: 'An annoying person or thing', meaningZh: '令人讨厌的人/事', example: 'Traffic is a pain in the neck.', exampleZh: '交通真是令人讨厌。', level: 'B1', category: 'body' },
  // Food (41-80)
  { id: 611, phrase: 'bite off more than you can chew', meaning: 'Take on too much', meaningZh: '贪多嚼不烂', example: 'I bit off more than I could chew with this project.', exampleZh: '我在这个项目上贪多嚼不烂。', level: 'B1', category: 'food' },
  { id: 612, phrase: 'bring home the bacon', meaning: 'Earn money for the family', meaningZh: '养家糊口', example: 'Someone has to bring home the bacon.', exampleZh: '总得有人养家糊口。', level: 'B1', category: 'food' },
  { id: 613, phrase: 'cool as a cucumber', meaning: 'Very calm', meaningZh: '非常冷静', example: 'She was as cool as a cucumber during the crisis.', exampleZh: '她在危机中非常冷静。', level: 'B1', category: 'food' },
  { id: 614, phrase: 'couch potato', meaning: 'A lazy person', meaningZh: '懒虫', example: 'Don not be a couch potato.', exampleZh: '不要做懒虫。', level: 'B1', category: 'food' },
  { id: 615, phrase: 'food for thought', meaning: 'Something to think about', meaningZh: '值得思考的事', example: 'This book gives you food for thought.', exampleZh: '这本书给你值得思考的事。', level: 'B1', category: 'food' },
  { id: 616, phrase: 'hard nut to crack', meaning: 'A difficult problem', meaningZh: '难题', example: 'This math problem is a hard nut to crack.', exampleZh: '这道数学题是个难题。', level: 'B1', category: 'food' },
  { id: 617, phrase: 'piece of cake', meaning: 'Something very easy', meaningZh: '小菜一碟', example: 'The test was a piece of cake.', exampleZh: '考试是小菜一碟。', level: 'A2', category: 'food' },
  { id: 618, phrase: 'spill the beans', meaning: 'Reveal a secret', meaningZh: '泄露秘密', example: 'Who spilled the beans about the party?', exampleZh: '谁泄露了派对的秘密？', level: 'B1', category: 'food' },
  { id: 619, phrase: 'sugar coat', meaning: 'Make something seem more pleasant', meaningZh: '美化', example: 'Do not sugar coat the truth.', exampleZh: '不要美化真相。', level: 'B2', category: 'food' },
  { id: 620, phrase: 'in a nutshell', meaning: 'In summary', meaningZh: '简而言之', example: 'In a nutshell, the project failed.', exampleZh: '简而言之，项目失败了。', level: 'B1', category: 'food' },
  // Nature (81-120)
  { id: 621, phrase: 'break the ice', meaning: 'Initiate social interaction', meaningZh: '打破僵局', example: 'He told a joke to break the ice.', exampleZh: '他讲了个笑话来打破僵局。', level: 'B1', category: 'nature' },
  { id: 622, phrase: 'bite the bullet', meaning: 'Endure a painful experience', meaningZh: '咬紧牙关', example: 'I decided to bite the bullet.', exampleZh: '我决定咬紧牙关。', level: 'B1', category: 'nature' },
  { id: 623, phrase: 'burn the midnight oil', meaning: 'Work late into the night', meaningZh: '挑灯夜战', example: 'I burned the midnight oil studying.', exampleZh: '我挑灯夜战学习。', level: 'B1', category: 'nature' },
  { id: 624, phrase: 'cloud nine', meaning: 'Very happy', meaningZh: '非常高兴', example: 'She is on cloud nine.', exampleZh: '她非常高兴。', level: 'B1', category: 'nature' },
  { id: 625, phrase: 'raining cats and dogs', meaning: 'Raining very heavily', meaningZh: '倾盆大雨', example: 'It is raining cats and dogs outside.', exampleZh: '外面下着倾盆大雨。', level: 'A2', category: 'nature' },
  { id: 626, phrase: 'under the weather', meaning: 'Feeling ill', meaningZh: '身体不适', example: 'I am feeling under the weather.', exampleZh: '我感觉身体不适。', level: 'B1', category: 'nature' },
  { id: 627, phrase: 'weather the storm', meaning: 'Survive a difficult period', meaningZh: '渡过难关', example: 'We weathered the storm together.', exampleZh: '我们一起渡过了难关。', level: 'B2', category: 'nature' },
  { id: 628, phrase: 'the last straw', meaning: 'The final problem in a series', meaningZh: '最后一根稻草', example: 'That was the last straw.', exampleZh: '那是最后一根稻草。', level: 'B1', category: 'nature' },
  { id: 629, phrase: 'calm before the storm', meaning: 'A peaceful period before trouble', meaningZh: '暴风雨前的宁静', example: 'This is the calm before the storm.', exampleZh: '这是暴风雨前的宁静。', level: 'B2', category: 'nature' },
  { id: 630, phrase: 'weather or not', meaning: 'Whether or not', meaningZh: '是否', example: 'Weather or not you agree, we are going.', exampleZh: '不管你同不同意，我们都要去。', level: 'B1', category: 'nature' },
  // Animals (121-160)
  { id: 631, phrase: 'let the cat out of the bag', meaning: 'Reveal a secret', meaningZh: '泄露秘密', example: 'She let the cat out of the bag about the surprise.', exampleZh: '她泄露了惊喜的秘密。', level: 'B1', category: 'animals' },
  { id: 632, phrase: 'barking up the wrong tree', meaning: 'Pursuing a wrong course', meaningZh: '找错对象', example: 'You are barking up the wrong tree.', exampleZh: '你找错对象了。', level: 'B1', category: 'animals' },
  { id: 633, phrase: 'curiosity killed the cat', meaning: 'Being too curious is dangerous', meaningZh: '好奇心害死猫', example: 'Don not be so nosy; curiosity killed the cat.', exampleZh: '不要这么爱管闲事；好奇心害死猫。', level: 'B1', category: 'animals' },
  { id: 634, phrase: 'the cat is out of the bag', meaning: 'A secret is revealed', meaningZh: '秘密暴露了', example: 'Now the cat is out of the bag.', exampleZh: '现在秘密暴露了。', level: 'B1', category: 'animals' },
  { id: 635, phrase: 'hold your horses', meaning: 'Wait a moment', meaningZh: '等一下', example: 'Hold your horses, not so fast.', exampleZh: '等一下，不要这么快。', level: 'B1', category: 'animals' },
  { id: 636, phrase: 'a wolf in sheep clothing', meaning: 'A dangerous person pretending to be harmless', meaningZh: '披着羊皮的狼', example: 'He is a wolf in sheep clothing.', exampleZh: '他是披着羊皮的狼。', level: 'B2', category: 'animals' },
  { id: 637, phrase: 'the black sheep', meaning: 'A disreputable member of a group', meaningZh: '害群之马', example: 'He is the black sheep of the family.', exampleZh: '他是家里的害群之马。', level: 'B1', category: 'animals' },
  { id: 638, phrase: 'cry wolf', meaning: 'Give false alarm', meaningZh: '谎报险情', example: 'Do not cry wolf so often.', exampleZh: '不要经常谎报险情。', level: 'B1', category: 'animals' },
  { id: 639, phrase: 'kill two birds with one stone', meaning: 'Achieve two things at once', meaningZh: '一石二鸟', example: 'Kill two birds with one stone.', exampleZh: '一石二鸟。', level: 'A2', category: 'animals' },
  { id: 640, phrase: 'a bird in the hand', meaning: 'Something certain is better than something uncertain', meaningZh: '一鸟在手胜过双鸟在林', example: 'A bird in the hand is worth two in the bush.', exampleZh: '一鸟在手胜过双鸟在林。', level: 'B1', category: 'animals' },
  // Work & Money (161-200)
  { id: 641, phrase: 'cut corners', meaning: 'Do something in the easiest way', meaningZh: '偷工减料', example: 'Don not cut corners on safety.', exampleZh: '不要在安全上偷工减料。', level: 'B1', category: 'work' },
  { id: 642, phrase: 'get the ball rolling', meaning: 'Start something', meaningZh: '开始行动', example: 'Let us get the ball rolling.', exampleZh: '我们开始行动吧。', level: 'B1', category: 'work' },
  { id: 643, phrase: 'get down to business', meaning: 'Start working seriously', meaningZh: '开始认真工作', example: 'Let us get down to business.', exampleZh: '我们开始认真工作吧。', level: 'B1', category: 'work' },
  { id: 644, phrase: 'go the extra mile', meaning: 'Make extra effort', meaningZh: '付出额外努力', example: 'She goes the extra mile for her clients.', exampleZh: '她为客户付出额外努力。', level: 'B1', category: 'work' },
  { id: 645, phrase: 'put all eggs in one basket', meaning: 'Risk everything on one thing', meaningZh: '孤注一掷', example: 'Don not put all your eggs in one basket.', exampleZh: '不要孤注一掷。', level: 'A2', category: 'work' },
  { id: 646, phrase: 'make ends meet', meaning: 'Have just enough money', meaningZh: '收支平衡', example: 'It is hard to make ends meet.', exampleZh: '收支平衡很难。', level: 'B1', category: 'work' },
  { id: 647, phrase: 'pull your weight', meaning: 'Do your fair share', meaningZh: '做好自己的分内事', example: 'Everyone must pull their weight.', exampleZh: '每个人都必须做好自己的分内事。', level: 'B1', category: 'work' },
  { id: 648, phrase: 'rub shoulders with', meaning: 'Socialize with important people', meaningZh: '与...交往', example: 'She rubs shoulders with celebrities.', exampleZh: '她与名人交往。', level: 'B2', category: 'work' },
  { id: 649, phrase: 'the ball is in your court', meaning: 'It is your turn to decide', meaningZh: '该你做决定了', example: 'The ball is in your court now.', exampleZh: '现在该你做决定了。', level: 'B1', category: 'work' },
  { id: 650, phrase: 'time is money', meaning: 'Time is valuable', meaningZh: '时间就是金钱', example: 'Remember, time is money.', exampleZh: '记住，时间就是金钱。', level: 'A2', category: 'work' },
  // More Common (201-300)
  { id: 651, phrase: 'actions speak louder than words', meaning: 'What you do matters more than what you say', meaningZh: '行动胜于言语', example: 'Actions speak louder than words.', exampleZh: '行动胜于言语。', level: 'A2', category: 'common' },
  { id: 652, phrase: 'every cloud has a silver lining', meaning: 'Good comes from bad', meaningZh: '塞翁失马焉知非福', example: 'Every cloud has a silver lining.', exampleZh: '塞翁失马焉知非福。', level: 'A2', category: 'common' },
  { id: 653, phrase: 'better late than never', meaning: 'Doing something late is better than not at all', meaningZh: '迟做总比不做好', example: 'Better late than never.', exampleZh: '迟做总比不做好。', level: 'A2', category: 'common' },
  { id: 654, phrase: 'hit the nail on the head', meaning: 'Be exactly right', meaningZh: '一针见血', example: 'You hit the nail on the head.', exampleZh: '你说得一针见血。', level: 'B1', category: 'common' },
  { id: 655, phrase: 'let bygones be bygones', meaning: 'Forget past grievances', meaningZh: '既往不咎', example: 'Let bygones be bygones.', exampleZh: '既往不咎。', level: 'B1', category: 'common' },
  { id: 656, phrase: 'no pain no gain', meaning: 'Nothing can be achieved without effort', meaningZh: '不劳无获', example: 'No pain, no gain.', exampleZh: '不劳无获。', level: 'A2', category: 'common' },
  { id: 657, phrase: 'once in a blue moon', meaning: 'Very rarely', meaningZh: '千载难逢', example: 'I see him once in a blue moon.', exampleZh: '我千载难逢才见他一次。', level: 'B1', category: 'common' },
  { id: 658, phrase: 'speak of the devil', meaning: 'The person you were talking about appears', meaningZh: '说曹操曹操到', example: 'Speak of the devil, here she comes!', exampleZh: '说曹操曹操到，她来了！', level: 'B1', category: 'common' },
  { id: 659, phrase: 'the best of both worlds', meaning: 'Enjoy two advantages at once', meaningZh: '两全其美', example: 'She works from home, so she gets the best of both worlds.', exampleZh: '她在家工作，所以两全其美。', level: 'B1', category: 'common' },
  { id: 660, phrase: 'throw in the towel', meaning: 'Give up', meaningZh: '放弃', example: 'He threw in the towel after three rounds.', exampleZh: '他在三轮后放弃了。', level: 'B1', category: 'common' },
  { id: 661, phrase: 'the apple of my eye', meaning: 'Someone you cherish', meaningZh: '掌上明珠', example: 'My daughter is the apple of my eye.', exampleZh: '我的女儿是我的掌上明珠。', level: 'B1', category: 'common' },
  { id: 662, phrase: 'beat around the bush', meaning: 'Avoid getting to the point', meaningZh: '拐弯抹角', example: 'Stop beating around the bush.', exampleZh: '不要拐弯抹角。', level: 'B1', category: 'common' },
  { id: 663, phrase: 'cut to the chase', meaning: 'Get to the point quickly', meaningZh: '切入正题', example: 'Let us cut to the chase.', exampleZh: '我们切入正题吧。', level: 'B1', category: 'common' },
  { id: 664, phrase: 'get out of hand', meaning: 'Become uncontrollable', meaningZh: '失控', example: 'The situation got out of hand.', exampleZh: '情况失控了。', level: 'B1', category: 'common' },
  { id: 665, phrase: 'give someone the benefit of the doubt', meaning: 'Trust someone despite doubts', meaningZh: '相信某人', example: 'I gave him the benefit of the doubt.', exampleZh: '我相信了他。', level: 'B1', category: 'common' },
  { id: 666, phrase: 'go back to the drawing board', meaning: 'Start over', meaningZh: '从头再来', example: 'Our plan failed; back to the drawing board.', exampleZh: '我们的计划失败了；从头再来。', level: 'B1', category: 'common' },
  { id: 667, phrase: 'hang in there', meaning: 'Stay positive', meaningZh: '坚持住', example: 'Hang in there, it gets better.', exampleZh: '坚持住，会好起来的。', level: 'A2', category: 'common' },
  { id: 668, phrase: 'it takes two to tango', meaning: 'Both parties are responsible', meaningZh: '一个巴掌拍不响', example: 'It takes two to tango.', exampleZh: '一个巴掌拍不响。', level: 'B1', category: 'common' },
  { id: 669, phrase: 'miss the boat', meaning: 'Miss an opportunity', meaningZh: '错失良机', example: 'You missed the boat on that deal.', exampleZh: '你错过了那笔交易。', level: 'B1', category: 'common' },
  { id: 670, phrase: 'on the same page', meaning: 'In agreement', meaningZh: '达成一致', example: 'We are all on the same page.', exampleZh: '我们都达成一致了。', level: 'B1', category: 'common' },
  { id: 671, phrase: 'pull a fast one', meaning: 'Trick or deceive', meaningZh: '欺骗', example: 'He tried to pull a fast one.', exampleZh: '他试图欺骗。', level: 'B2', category: 'common' },
  { id: 672, phrase: 'the elephant in the room', meaning: 'An obvious problem everyone ignores', meaningZh: '大家心知肚明的问题', example: 'Let us address the elephant in the room.', exampleZh: '让我们面对大家心知肚明的问题。', level: 'B2', category: 'common' },
  { id: 673, phrase: 'turn a blind eye', meaning: 'Ignore something', meaningZh: '视而不见', example: 'He turned a blind eye to the problem.', exampleZh: '他对这个问题视而不见。', level: 'B1', category: 'common' },
  { id: 674, phrase: 'when pigs fly', meaning: 'Never', meaningZh: '太阳从西边出来', example: 'I will apologize when pigs fly.', exampleZh: '太阳从西边出来我才会道歉。', level: 'B1', category: 'common' },
  { id: 675, phrase: 'you can say that again', meaning: 'I completely agree', meaningZh: '说得好', example: 'This is a great idea. You can say that again!', exampleZh: '这是个好主意。说得好！', level: 'B1', category: 'common' },
];
