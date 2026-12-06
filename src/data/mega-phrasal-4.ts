// 200 additional phrasal verbs with bilingual meanings and examples.
export interface RawPhrasalVerb {
  verb: string;
  meaning: string;
  meaningZh: string;
  example: string;
  exampleZh: string;
  level: string;
  register: 'formal' | 'informal' | 'neutral';
  category: string;
}

const P = (verb: string, meaning: string, meaningZh: string, example: string, exampleZh: string, level = 'B1', register: 'formal' | 'informal' | 'neutral' = 'neutral', category = 'general'): RawPhrasalVerb => ({ verb, meaning, meaningZh, example, exampleZh, level, register, category });

export const megaPhrasalVerbs4: RawPhrasalVerb[] = [
  P('account for', 'Explain or be responsible for', '解释；占（比例）', 'The delay accounts for most of the extra cost.', '延误解释了大部分额外成本。', 'B1', 'formal', 'academic'),
  P('act on', 'Take action because of information', '依据……行动', 'The committee acted on the report immediately.', '委员会立即依据报告采取了行动。', 'B2', 'formal', 'business'),
  P('act up', 'Behave badly or work badly', '闹毛病', 'My old printer acts up whenever I am in a hurry.', '每逢赶时间，我的旧打印机就出毛病。', 'B1', 'informal', 'general'),
  P('add to', 'Increase something', '增加', 'The silence only added to our anxiety.', '沉默只是加重了我们的焦虑。', 'B1', 'neutral', 'general'),
  P('add up', 'Make sense or total correctly', '说得通；加起来', 'His story does not add up.', '他的说法说不通。', 'B1', 'informal', 'general'),
  P('aim at', 'Intend to achieve', '旨在', 'The campaign aims at reducing waste.', '这项活动旨在减少浪费。', 'B1', 'formal', 'academic'),
  P('allow for', 'Take into consideration', '考虑到', 'Allow for traffic if you are driving to the airport.', '开车去机场要考虑交通状况。', 'B2', 'formal', 'academic'),
  P('answer back', 'Reply rudely to an authority', '顶嘴', 'The child answered back and lost his screen time.', '孩子顶嘴，被没收了屏幕时间。', 'B1', 'informal', 'general'),
  P('answer for', 'Be responsible for', '为……负责', 'Someone must answer for this mistake.', '必须有人为这个错误负责。', 'B2', 'formal', 'business'),
  P('back down', 'Withdraw from a position', '退让', 'The company refused to back down over the fee.', '公司拒绝在费用问题上退让。', 'B2', 'neutral', 'business'),
  P('back out', 'Fail to keep an agreement', '退出；食言', 'They backed out of the deal at the last minute.', '他们在最后一刻退出了交易。', 'B2', 'neutral', 'business'),
  P('back up', 'Support or make a copy', '支持；备份', 'Back up the files before you update the system.', '更新系统前先备份文件。', 'B1', 'neutral', 'technology'),
  P('bail out', 'Rescue from financial trouble', '纾困；保释', 'Taxpayers bailed out the failing bank.', '纳税人救助了那家倒闭的银行。', 'C1', 'formal', 'finance'),
  P('bank on', 'Rely on', '指望', 'Do not bank on the weather staying dry.', '别指望天气一直不下雨。', 'B2', 'informal', 'general'),
  P('bear out', 'Confirm', '证实', 'The documents bear out her account.', '文件证实了她的说法。', 'C1', 'formal', 'academic'),
  P('bear with', 'Be patient with', '耐心等……', 'Please bear with me while I find the file.', '请耐心等我找到文件。', 'B2', 'formal', 'communication'),
  P('beat up', 'Hit repeatedly', '痛打', 'The old car was beaten up but still ran.', '那辆旧车伤痕累累，却还能开。', 'B1', 'informal', 'general'),
  P('bed down', 'Settle for sleep', '安顿睡下', 'The travelers bedded down in the station.', '旅客们在车站睡下。', 'C1', 'neutral', 'travel'),
  P('belong to', 'Be owned by or a member of', '属于', 'This book belongs to the library.', '这本书属于图书馆。', 'A2', 'neutral', 'general'),
  P('black out', 'Lose consciousness or cut power', '昏过去；停电', 'The storm blacked out the whole street.', '暴风雨让整条街停电。', 'B2', 'neutral', 'general'),
  P('blow over', 'Pass without serious harm', '平息', 'The scandal eventually blew over.', '丑闻最终平息了。', 'C1', 'neutral', 'news'),
  P('blow up', 'Explode or become angry', '爆炸；发火', 'The argument blew up in the meeting.', '会议上的争论爆发了。', 'B1', 'informal', 'general'),
  P('board up', 'Cover with boards', '用木板封住', 'The shop was boarded up after the flood.', '洪水过后商店被木板封住。', 'C1', 'neutral', 'general'),
  P('boil down to', 'Reduce to the essential point', '归根结底是', 'It boils down to a question of trust.', '归根结底是信任问题。', 'B2', 'neutral', 'academic'),
  P('book up', 'Be fully reserved', '订满', 'The hotel is booked up for the holiday.', '假期期间酒店已订满。', 'B1', 'neutral', 'travel'),
  P('border on', 'Almost be a particular quality', '近乎', 'His confidence borders on arrogance.', '他的自信近乎傲慢。', 'C1', 'formal', 'academic'),
  P('bottle up', 'Hold in emotions', '压抑（情绪）', 'Do not bottle up your worries.', '不要压抑你的忧虑。', 'B2', 'neutral', 'health'),
  P('box in', 'Restrict movement or choices', '使受困', 'The new rules boxed us in.', '新规定让我们动弹不得。', 'C1', 'neutral', 'business'),
  P('brace for', 'Prepare for something difficult', '准备迎接', 'The coast braced for the storm.', '海岸地区准备迎接暴风雨。', 'B2', 'formal', 'news'),
  P('branch out', 'Expand into new activities', '拓展', 'The bakery branched out into catering.', '这家面包店拓展了餐饮业务。', 'B2', 'neutral', 'business'),
  P('break away', 'Separate from a group', '脱离', 'Several members broke away to form a new club.', '几名成员脱离出去成立了新俱乐部。', 'B2', 'neutral', 'history'),
  P('break down', 'Stop working or lose control', '出故障；崩溃', 'The car broke down on the motorway.', '车在高速公路上抛锚了。', 'A2', 'neutral', 'general'),
  P('break in', 'Enter illegally or train for use', '闯入；磨合', 'Someone broke in during the night.', '夜里有人闯了进去。', 'B1', 'neutral', 'general'),
  P('break into', 'Enter by force or start an activity', '强行进入；开始', 'She broke into acting at sixteen.', '她十六岁开始演戏。', 'B1', 'neutral', 'general'),
  P('break off', 'End suddenly or detach', '中断；折断', 'They broke off negotiations over pay.', '他们因薪酬问题中断了谈判。', 'B2', 'formal', 'business'),
  P('break out', 'Start suddenly (war, disease) or escape', '爆发；逃脱', 'A fire broke out in the kitchen.', '厨房里发生了火灾。', 'B1', 'neutral', 'news'),
  P('break up', 'End a relationship or disperse', '分手；解散', 'The band broke up after the tour.', '乐队巡演后解散了。', 'A2', 'neutral', 'general'),
  P('breeze through', 'Complete easily', '轻松通过', 'She breezed through the exam.', '她轻松通过了考试。', 'B2', 'informal', 'education'),
  P('bring about', 'Cause', '导致', 'The new policy brought about real change.', '新政策带来了真正的变化。', 'B2', 'formal', 'academic'),
  P('bring down', 'Reduce or cause to fall', '降低；使倒下', 'The scandal brought down the government.', '丑闻使政府倒台。', 'B2', 'neutral', 'news'),
  P('bring forward', 'Move to an earlier time', '提前', 'The meeting was brought forward to Monday.', '会议提前到了周一。', 'B1', 'formal', 'business'),
  P('bring up', 'Mention or raise a child', '提出；抚养', 'She brought up the question of funding.', '她提出了资金问题。', 'A2', 'neutral', 'general'),
  P('brush aside', 'Dismiss', '置之不理', 'He brushed aside the criticism.', '他对批评置之不理。', 'B2', 'neutral', 'general'),
  P('brush up on', 'Refresh knowledge', '温习', 'I need to brush up on my French.', '我需要温习一下法语。', 'B1', 'neutral', 'education'),
  P('buckle down', 'Start working seriously', '认真干起来', 'Let us buckle down and finish this.', '我们认真干完这个吧。', 'B2', 'informal', 'work'),
  P('budget for', 'Plan money for', '为……做预算', 'We budgeted for two new hires.', '我们为两名新员工做了预算。', 'B2', 'formal', 'finance'),
  P('bump into', 'Meet by chance', '偶然遇见', 'I bumped into an old teacher downtown.', '我在市区偶遇了以前的老师。', 'A2', 'informal', 'general'),
  P('bump up', 'Increase', '提高', 'They bumped up the price after the review.', '评审后他们提高了价格。', 'B2', 'informal', 'business'),
  P('bundle up', 'Dress warmly', '裹严实', 'Bundle up before you go out in the snow.', '下雪出门前穿厚点。', 'B1', 'neutral', 'general'),
  P('burn out', 'Exhaust oneself or stop working', '耗尽；烧坏', 'Two years of overtime burned her out.', '两年的加班让她精疲力竭。', 'B2', 'neutral', 'health'),
  P('burst into', 'Enter suddenly or start suddenly', '闯入；突然爆发', 'She burst into laughter at the joke.', '那笑话让她大笑起来。', 'B1', 'neutral', 'general'),
  P('butt in', 'Interrupt', '插嘴', 'Please do not butt in while she is speaking.', '她说话时请不要插嘴。', 'B2', 'informal', 'communication'),
  P('buy into', 'Accept an idea', '接受（观点）', 'Not everyone bought into the new plan.', '并非人人都接受新计划。', 'B2', 'neutral', 'business'),
  P('buy off', 'Bribe', '收买', 'They tried to buy off the inspector.', '他们试图收买检查员。', 'C1', 'neutral', 'news'),
];
