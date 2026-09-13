export interface StoryNode {
  id: string;
  text: string;
  choices: StoryChoice[];
  isEnding: boolean;
  endingType?: 'good' | 'neutral' | 'bad';
  effects?: StoryEffect[];
}

export interface StoryChoice {
  id: string;
  text: string;
  textZh: string;
  nextNodeId: string;
  requirement?: StoryRequirement;
  effects?: StoryEffect[];
}

export interface StoryEffect {
  stat: string;
  delta: number;
}

export interface StoryRequirement {
  stat: string;
  minValue?: number;
  maxValue?: number;
}

export interface StoryState {
  currentNodeId: string;
  stats: Record<string, number>;
  visitedNodes: string[];
  choicesMade: number;
  startTime: number;
}

export interface StoryTemplate {
  id: string;
  title: string;
  titleZh: string;
  description: string;
  descriptionZh: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  nodes: Record<string, StoryNode>;
  startNodeId: string;
  initialStats: Record<string, number>;
}

const STORIES: StoryTemplate[] = [
  {
    id: 'detective-mystery',
    title: 'The Detective\'s Case',
    titleZh: '侦探的案件',
    description: 'Solve a mysterious disappearance in a small town.',
    descriptionZh: '在一个小镇上解决一起神秘失踪案。',
    category: 'mystery',
    difficulty: 'medium',
    startNodeId: 'start',
    initialStats: { courage: 50, intelligence: 50, clue: 0 },
    nodes: {
      start: {
        id: 'start',
        text: 'You receive a mysterious letter about a missing person in the small town of Maplewood. The letter says: "Only you can help." What do you do?',
        choices: [
          { id: 'c1', text: 'Go to Maplewood immediately', textZh: '立即前往枫木镇', nextNodeId: 'arrive_early', effects: [{ stat: 'courage', delta: 10 }] },
          { id: 'c2', text: 'Research the case first', textZh: '先研究案件', nextNodeId: 'research_first', effects: [{ stat: 'intelligence', delta: 10 }] },
          { id: 'c3', text: 'Contact the police', textZh: '联系警方', nextNodeId: 'contact_police', effects: [{ stat: 'clue', delta: 5 }] },
        ],
        isEnding: false,
      },
      arrive_early: {
        id: 'arrive_early',
        text: 'You arrive in Maplewood early in the morning. The town is quiet. You notice a café across from the missing person\'s house. What\'s your next move?',
        choices: [
          { id: 'c4', text: 'Visit the café', textZh: '去咖啡馆', nextNodeId: 'cafe_visit', effects: [{ stat: 'clue', delta: 10 }] },
          { id: 'c5', text: 'Knock on the neighbor\'s door', textZh: '敲邻居的门', nextNodeId: 'neighbor_visit', effects: [{ stat: 'intelligence', delta: 5 }] },
        ],
        isEnding: false,
      },
      research_first: {
        id: 'research_first',
        text: 'You spend hours researching the case online. You find that the missing person was a teacher who was investigating something strange at the local school. What do you do next?',
        choices: [
          { id: 'c6', text: 'Go to the school', textZh: '去学校', nextNodeId: 'school_visit', effects: [{ stat: 'clue', delta: 15 }] },
          { id: 'c7', text: 'Look for the teacher\'s notes', textZh: '寻找老师的笔记', nextNodeId: 'find_notes', effects: [{ stat: 'intelligence', delta: 15 }] },
        ],
        isEnding: false,
      },
      contact_police: {
        id: 'contact_police',
        text: 'The police seem hesitant to help. They say the case is "under investigation." You notice one officer looking nervous. What do you do?',
        choices: [
          { id: 'c8', text: 'Press the officer for information', textZh: '向警官追问信息', nextNodeId: 'press_officer', effects: [{ stat: 'courage', delta: 15 }, { stat: 'clue', delta: 10 }] },
          { id: 'c9', text: 'Investigate on your own', textZh: '自己调查', nextNodeId: 'arrive_early', effects: [] },
        ],
        isEnding: false,
      },
      cafe_visit: {
        id: 'cafe_visit',
        text: 'The barista recognizes the missing person\'s photo. "Oh, that\'s Mr. Chen! He was here yesterday, looking worried. He left this note." The note reads: "Meet me at the old library tonight." What do you do?',
        choices: [
          { id: 'c10', text: 'Go to the old library', textZh: '去旧图书馆', nextNodeId: 'library_night', effects: [{ stat: 'courage', delta: 10 }, { stat: 'clue', delta: 10 }] },
          { id: 'c11', text: 'Ask the barista more questions', textZh: '问咖啡师更多问题', nextNodeId: 'cafe_investigate', effects: [{ stat: 'intelligence', delta: 10 }] },
        ],
        isEnding: false,
      },
      neighbor_visit: {
        id: 'neighbor_visit',
        text: 'The neighbor, an elderly woman, says: "Mr. Chen was scared. He said someone was following him. He packed a bag and left late at night." She gives you a key to his apartment.',
        choices: [
          { id: 'c12', text: 'Search the apartment', textZh: '搜查公寓', nextNodeId: 'apartment_search', effects: [{ stat: 'clue', delta: 20 }] },
          { id: 'c13', text: 'Follow the trail he left', textZh: '追踪他留下的线索', nextNodeId: 'follow_trail', effects: [{ stat: 'courage', delta: 10 }, { stat: 'clue', delta: 10 }] },
        ],
        isEnding: false,
      },
      school_visit: {
        id: 'school_visit',
        text: 'The school is closed, but you find a window open. Inside, you discover Mr. Chen\'s desk with papers about unusual student test scores. The scores changed dramatically overnight.',
        choices: [
          { id: 'c14', text: 'Take the evidence', textZh: '带走证据', nextNodeId: 'ending_evidence', effects: [{ stat: 'clue', delta: 25 }] },
          { id: 'c15', text: 'Search for more clues', textZh: '寻找更多线索', nextNodeId: 'school_deep', effects: [{ stat: 'intelligence', delta: 10 }] },
        ],
        isEnding: false,
      },
      find_notes: {
        id: 'find_notes',
        text: 'You find Mr. Chen\'s blog with detailed notes about a cheating ring at the school. He discovered that someone was changing grades for money. His last post says: "I have proof. Meeting tonight at..." The post ends abruptly.',
        choices: [
          { id: 'c16', text: 'Follow the lead', textZh: '追踪线索', nextNodeId: 'follow_trail', effects: [{ stat: 'intelligence', delta: 10 }, { stat: 'clue', delta: 15 }] },
          { id: 'c17', text: 'Publish the blog', textZh: '发布博客', nextNodeId: 'ending_publish', effects: [{ stat: 'courage', delta: 15 }] },
        ],
        isEnding: false,
      },
      press_officer: {
        id: 'press_officer',
        text: 'The officer nervously whispers: "Don\'t ask questions here. Meet me at the docks at midnight." He hands you a small USB drive.',
        choices: [
          { id: 'c18', text: 'Go to the docks', textZh: '去码头', nextNodeId: 'dock_meeting', effects: [{ stat: 'courage', delta: 20 }, { stat: 'clue', delta: 15 }] },
          { id: 'c19', text: 'Examine the USB drive first', textZh: '先检查U盘', nextNodeId: 'usb_examine', effects: [{ stat: 'intelligence', delta: 15 }] },
        ],
        isEnding: false,
      },
      library_night: {
        id: 'library_night',
        text: 'At the old library, you find Mr. Chen hiding in the archives. He\'s alive but scared. "I found proof of corruption," he whispers. "Help me get this to the right people."',
        choices: [
          { id: 'c20', text: 'Help him escape', textZh: '帮他逃跑', nextNodeId: 'ending_hero', effects: [{ stat: 'courage', delta: 20 }] },
          { id: 'c21', text: 'Get the evidence first', textZh: '先拿到证据', nextNodeId: 'ending_evidence', effects: [{ stat: 'intelligence', delta: 15 }] },
        ],
        isEnding: false,
      },
      cafe_investigate: {
        id: 'cafe_investigate',
        text: 'The barista reveals that Mr. Chen was meeting someone regularly - a person in a dark coat. You get a description and find out they work at the school.',
        choices: [
          { id: 'c22', text: 'Confront the person', textZh: '对质那个人', nextNodeId: 'confront', effects: [{ stat: 'courage', delta: 15 }] },
          { id: 'c23', text: 'Follow them secretly', textZh: '秘密跟踪', nextNodeId: 'follow_trail', effects: [{ stat: 'intelligence', delta: 15 }] },
        ],
        isEnding: false,
      },
      apartment_search: {
        id: 'apartment_search',
        text: 'In the apartment, you find hidden documents about the school\'s corruption. There\'s also a map with a location marked - the old lighthouse on the coast.',
        choices: [
          { id: 'c24', text: 'Go to the lighthouse', textZh: '去灯塔', nextNodeId: 'lighthouse', effects: [{ stat: 'clue', delta: 20 }, { stat: 'courage', delta: 10 }] },
          { id: 'c25', text: 'Take documents to authorities', textZh: '把文件交给当局', nextNodeId: 'ending_authorities', effects: [{ stat: 'intelligence', delta: 10 }] },
        ],
        isEnding: false,
      },
      follow_trail: {
        id: 'follow_trail',
        text: 'Following the clues, you end up at the old lighthouse. Inside, you hear voices. Someone is arguing about "keeping quiet."',
        choices: [
          { id: 'c26', text: 'Confront them', textZh: '对质他们', nextNodeId: 'confront', effects: [{ stat: 'courage', delta: 20 }] },
          { id: 'c27', text: 'Call the police', textZh: '报警', nextNodeId: 'ending_police', effects: [{ stat: 'intelligence', delta: 10 }] },
        ],
        isEnding: false,
      },
      school_deep: {
        id: 'school_deep',
        text: 'You find a hidden room behind the library shelves. Inside are records of the cheating ring and a list of people involved - including a school administrator.',
        choices: [
          { id: 'c28', text: 'Take the evidence to the press', textZh: '把证据交给媒体', nextNodeId: 'ending_publish', effects: [{ stat: 'courage', delta: 15 }, { stat: 'clue', delta: 20 }] },
          { id: 'c29', text: 'Confront the administrator', textZh: '对质管理员', nextNodeId: 'confront', effects: [{ stat: 'courage', delta: 10 }] },
        ],
        isEnding: false,
      },
      dock_meeting: {
        id: 'dock_meeting',
        text: 'At the docks, the officer gives you a package. "This is everything you need. But be careful - they\'re watching." Suddenly, you hear footsteps behind you.',
        choices: [
          { id: 'c30', text: 'Run with the package', textZh: '带着包裹逃跑', nextNodeId: 'ending_escape', effects: [{ stat: 'courage', delta: 15 }] },
          { id: 'c31', text: 'Hide and wait', textZh: '躲起来等待', nextNodeId: 'ending_smart', effects: [{ stat: 'intelligence', delta: 15 }] },
        ],
        isEnding: false,
      },
      usb_examine: {
        id: 'usb_examine',
        text: 'The USB contains photos and recordings proving the corruption. You now have solid evidence. But how to get it to the right people safely?',
        choices: [
          { id: 'c32', text: 'Send to a journalist', textZh: '发给记者', nextNodeId: 'ending_publish', effects: [{ stat: 'intelligence', delta: 15 }] },
          { id: 'c33', text: 'Take to the police chief', textZh: '交给警察局长', nextNodeId: 'ending_authorities', effects: [{ stat: 'courage', delta: 10 }] },
        ],
        isEnding: false,
      },
      confront: {
        id: 'confront',
        text: 'You confront the people behind the corruption. They try to intimidate you, but your courage holds. Thanks to your evidence, justice will be served.',
        choices: [
          { id: 'c34', text: 'End the investigation', textZh: '结束调查', nextNodeId: 'ending_hero', effects: [] },
        ],
        isEnding: false,
      },
      lighthouse: {
        id: 'lighthouse',
        text: 'At the lighthouse, you find Mr. Chen with the evidence. Together, you can bring the truth to light.',
        choices: [
          { id: 'c35', text: 'Leave together', textZh: '一起离开', nextNodeId: 'ending_hero', effects: [{ stat: 'courage', delta: 10 }] },
        ],
        isEnding: false,
      },
      ending_hero: {
        id: 'ending_hero',
        text: 'Congratulations! You solved the mystery and helped bring justice. Mr. Chen is safe, and the corruption is exposed. You are a true hero!',
        choices: [],
        isEnding: true,
        endingType: 'good',
        effects: [{ stat: 'courage', delta: 30 }],
      },
      ending_evidence: {
        id: 'ending_evidence',
        text: 'You secured the evidence and delivered it to the authorities. The case is solved through careful investigation. Well done!',
        choices: [],
        isEnding: true,
        endingType: 'good',
        effects: [{ stat: 'intelligence', delta: 30 }],
      },
      ending_publish: {
        id: 'ending_publish',
        text: 'The story hits the headlines! Public pressure forces a full investigation. The truth comes out, and reforms are made. Great work!',
        choices: [],
        isEnding: true,
        endingType: 'good',
        effects: [{ stat: 'courage', delta: 20 }, { stat: 'intelligence', delta: 10 }],
      },
      ending_authorities: {
        id: 'ending_authorities',
        text: 'The authorities take action based on your evidence. Justice is served through proper channels. A job well done!',
        choices: [],
        isEnding: true,
        endingType: 'neutral',
        effects: [{ stat: 'intelligence', delta: 20 }],
      },
      ending_police: {
        id: 'ending_police',
        text: 'The police arrive and make arrests. Your quick thinking helped solve the case. Good work!',
        choices: [],
        isEnding: true,
        endingType: 'neutral',
        effects: [{ stat: 'intelligence', delta: 15 }, { stat: 'courage', delta: 5 }],
      },
      ending_escape: {
        id: 'ending_escape',
        text: 'You escape with the evidence and get it to safety. The corruption is exposed. You survived a dangerous situation!',
        choices: [],
        isEnding: true,
        endingType: 'good',
        effects: [{ stat: 'courage', delta: 25 }],
      },
      ending_smart: {
        id: 'ending_smart',
        text: 'You wait until the pursuers leave, then safely deliver the evidence. Your patience paid off. Smart move!',
        choices: [],
        isEnding: true,
        endingType: 'good',
        effects: [{ stat: 'intelligence', delta: 25 }],
      },
    },
  },
  {
    id: 'space-explorer',
    title: 'Journey to the Stars',
    titleZh: '星际之旅',
    description: 'Explore a new planet and make crucial decisions for humanity.',
    descriptionZh: '探索新星球，为人类做出关键决策。',
    category: 'sci-fi',
    difficulty: 'hard',
    startNodeId: 'start',
    initialStats: { courage: 50, intelligence: 50, resources: 100 },
    nodes: {
      start: {
        id: 'start',
        text: 'Your spaceship has just landed on Planet Nova-7. Sensors detect breathable air and potential resources. But something is interfering with your communication with Earth. What\'s your first action?',
        choices: [
          { id: 'c1', text: 'Explore the nearby cave', textZh: '探索附近的洞穴', nextNodeId: 'cave_explore', effects: [{ stat: 'courage', delta: 10 }] },
          { id: 'c2', text: 'Set up a base camp', textZh: '建立基地营', nextNodeId: 'base_camp', effects: [{ stat: 'resources', delta: -10 }] },
          { id: 'c3', text: 'Scan for life forms', textZh: '扫描生命体', nextNodeId: 'scan_life', effects: [{ stat: 'intelligence', delta: 10 }] },
        ],
        isEnding: false,
      },
      cave_explore: {
        id: 'cave_explore',
        text: 'Inside the cave, you discover glowing crystals that emit a strange energy. Your scanner shows they could be a powerful fuel source. But the cave seems to be getting narrower.',
        choices: [
          { id: 'c4', text: 'Collect samples and leave', textZh: '收集样本后离开', nextNodeId: 'collect_samples', effects: [{ stat: 'resources', delta: 20 }] },
          { id: 'c5', text: 'Go deeper into the cave', textZh: '深入洞穴', nextNodeId: 'deep_cave', effects: [{ stat: 'courage', delta: 15 }] },
        ],
        isEnding: false,
      },
      base_camp: {
        id: 'base_camp',
        text: 'While setting up camp, you notice strange patterns in the soil. They look artificial - like someone was here before. Your metal detector picks up something buried.',
        choices: [
          { id: 'c6', text: 'Dig up the object', textZh: '挖出物体', nextNodeId: 'dig_artifact', effects: [{ stat: 'clue', delta: 15 }] },
          { id: 'c7', text: 'Continue setting up camp', textZh: '继续建立营地', nextNodeId: 'camp_complete', effects: [{ stat: 'resources', delta: -5 }] },
        ],
        isEnding: false,
      },
      scan_life: {
        id: 'scan_life',
        text: 'Your scanner detects intelligent life forms about 2km north. They seem to be observing you. Also, there\'s a strange energy signature underground.',
        choices: [
          { id: 'c8', text: 'Approach the life forms', textZh: '接近生命体', nextNodeId: 'meet_aliens', effects: [{ stat: 'courage', delta: 20 }] },
          { id: 'c9', text: 'Investigate the energy signature', textZh: '调查能量信号', nextNodeId: 'energy_investigate', effects: [{ stat: 'intelligence', delta: 15 }] },
        ],
        isEnding: false,
      },
      collect_samples: {
        id: 'collect_samples',
        text: 'You collect crystal samples and return to camp. Your analysis shows the crystals contain a rare element that could revolutionize space travel. But you\'ve attracted attention - something is approaching your camp.',
        choices: [
          { id: 'c10', text: 'Defend your position', textZh: '防守阵地', nextNodeId: 'defense', effects: [{ stat: 'courage', delta: 15 }] },
          { id: 'c11', text: 'Try to communicate', textZh: '尝试交流', nextNodeId: 'meet_aliens', effects: [{ stat: 'intelligence', delta: 10 }] },
        ],
        isEnding: false,
      },
      deep_cave: {
        id: 'deep_cave',
        text: 'Deep in the cave, you find an ancient alien structure. It appears to be a portal or gateway. Your instruments show it\'s still powered by the crystals. This could be the discovery of a lifetime!',
        choices: [
          { id: 'c12', text: 'Activate the portal', textZh: '启动传送门', nextNodeId: 'portal_active', effects: [{ stat: 'courage', delta: 20 }, { stat: 'intelligence', delta: 10 }] },
          { id: 'c13', text: 'Document and report', textZh: '记录并报告', nextNodeId: 'ending_report', effects: [{ stat: 'intelligence', delta: 20 }] },
        ],
        isEnding: false,
      },
      dig_artifact: {
        id: 'dig_artifact',
        text: 'You unearth an alien device - it looks like a translator! When you activate it, it starts decoding local signals. You realize the life forms have been trying to communicate.',
        choices: [
          { id: 'c14', text: 'Use the translator', textZh: '使用翻译器', nextNodeId: 'meet_aliens', effects: [{ stat: 'intelligence', delta: 20 }] },
          { id: 'c15', text: 'Study the device', textZh: '研究设备', nextNodeId: 'ending_study', effects: [{ stat: 'intelligence', delta: 15 }] },
        ],
        isEnding: false,
      },
      camp_complete: {
        id: 'camp_complete',
        text: 'Your base camp is ready. You receive a weak signal from Earth - they\'re asking about your status. But the signal is being jammed by something.',
        choices: [
          { id: 'c16', text: 'Try to fix communications', textZh: '尝试修复通讯', nextNodeId: 'fix_comms', effects: [{ stat: 'intelligence', delta: 15 }] },
          { id: 'c17', text: 'Focus on exploration', textZh: '专注于探索', nextNodeId: 'cave_explore', effects: [{ stat: 'courage', delta: 10 }] },
        ],
        isEnding: false,
      },
      meet_aliens: {
        id: 'meet_aliens',
        text: 'The alien beings approach you peacefully. They communicate through telepathy - showing you images of their history. They want to share knowledge with humanity. But they have one condition.',
        choices: [
          { id: 'c18', text: 'Accept their offer', textZh: '接受他们的提议', nextNodeId: 'ending_diplomat', effects: [{ stat: 'courage', delta: 15 }, { stat: 'intelligence', delta: 15 }] },
          { id: 'c19', text: 'Negotiate terms', textZh: '谈判条件', nextNodeId: 'ending_negotiate', effects: [{ stat: 'intelligence', delta: 20 }] },
        ],
        isEnding: false,
      },
      energy_investigate: {
        id: 'energy_investigate',
        text: 'The energy source is an ancient power core - still functioning after thousands of years. It could provide unlimited clean energy. But removing it might destabilize the planet.',
        choices: [
          { id: 'c20', text: 'Take the power core', textZh: '带走能量核心', nextNodeId: 'ending_power', effects: [{ stat: 'resources', delta: 50 }, { stat: 'courage', delta: 10 }] },
          { id: 'c21', text: 'Leave it and protect it', textZh: '留下并保护它', nextNodeId: 'ending_protect', effects: [{ stat: 'courage', delta: 20 }] },
        ],
        isEnding: false,
      },
      defense: {
        id: 'defense',
        text: 'You set up a defensive perimeter. The approaching beings are large but not aggressive - they\'re curious. Your careful approach has earned their trust.',
        choices: [
          { id: 'c22', text: 'Make peaceful contact', textZh: '和平接触', nextNodeId: 'meet_aliens', effects: [{ stat: 'courage', delta: 10 }] },
        ],
        isEnding: false,
      },
      portal_active: {
        id: 'portal_active',
        text: 'The portal activates, revealing a vast alien city on the other side. This changes everything we know about the universe. You step through...',
        choices: [
          { id: 'c23', text: 'Explore the alien city', textZh: '探索外星城市', nextNodeId: 'ending_discover', effects: [{ stat: 'courage', delta: 20 }, { stat: 'intelligence', delta: 20 }] },
        ],
        isEnding: false,
      },
      fix_comms: {
        id: 'fix_comms',
        text: 'You manage to restore communications. Earth is relieved to hear from you. They want a full report on your findings.',
        choices: [
          { id: 'c24', text: 'Share all findings', textZh: '分享所有发现', nextNodeId: 'ending_report', effects: [{ stat: 'intelligence', delta: 10 }] },
          { id: 'c25', text: 'Keep some secrets', textZh: '保留一些秘密', nextNodeId: 'ending_secret', effects: [{ stat: 'courage', delta: 15 }] },
        ],
        isEnding: false,
      },
      ending_diplomat: {
        id: 'ending_diplomat',
        text: 'You become humanity\'s first alien diplomat! The knowledge exchanged will advance both civilizations. A historic achievement!',
        choices: [],
        isEnding: true,
        endingType: 'good',
        effects: [{ stat: 'courage', delta: 30 }, { stat: 'intelligence', delta: 30 }],
      },
      ending_negotiate: {
        id: 'ending_negotiate',
        text: 'Your negotiation skills secured the best deal for humanity. Equal knowledge sharing, mutual respect, and a lasting alliance. Brilliant!',
        choices: [],
        isEnding: true,
        endingType: 'good',
        effects: [{ stat: 'intelligence', delta: 30 }],
      },
      ending_power: {
        id: 'ending_power',
        text: 'You brought back unlimited energy! Humanity enters a new era. The power core transforms civilization. What an achievement!',
        choices: [],
        isEnding: true,
        endingType: 'good',
        effects: [{ stat: 'resources', delta: 50 }],
      },
      ending_protect: {
        id: 'ending_protect',
        text: 'You chose to protect the planet\'s balance. The aliens reward your wisdom with a gift of knowledge. A true explorer!',
        choices: [],
        isEnding: true,
        endingType: 'good',
        effects: [{ stat: 'courage', delta: 25 }],
      },
      ending_discover: {
        id: 'ending_discover',
        text: 'You discover a vast alien civilization! This is the greatest discovery in human history. Your bravery opened a new chapter for humanity!',
        choices: [],
        isEnding: true,
        endingType: 'good',
        effects: [{ stat: 'courage', delta: 30 }, { stat: 'intelligence', delta: 30 }],
      },
      ending_report: {
        id: 'ending_report',
        text: 'Your detailed report helps scientists understand the planet. You\'ve contributed greatly to human knowledge. Well done, explorer!',
        choices: [],
        isEnding: true,
        endingType: 'neutral',
        effects: [{ stat: 'intelligence', delta: 25 }],
      },
      ending_study: {
        id: 'ending_study',
        text: 'The alien device is studied by your team. You make groundbreaking discoveries about alien technology. An intellectual triumph!',
        choices: [],
        isEnding: true,
        endingType: 'good',
        effects: [{ stat: 'intelligence', delta: 25 }],
      },
      ending_secret: {
        id: 'ending_secret',
        text: 'You keep some discoveries secret, ensuring humanity has an advantage. A controversial but strategic decision.',
        choices: [],
        isEnding: true,
        endingType: 'neutral',
        effects: [{ stat: 'courage', delta: 15 }, { stat: 'intelligence', delta: 15 }],
      },
    },
  },
  {
    id: 'haunted-house',
    title: 'The Haunted Manor',
    titleZh: '鬼屋',
    description: 'Survive a night in a haunted manor and uncover its secrets.',
    descriptionZh: '在鬼屋中度过一夜，揭开它的秘密。',
    category: 'horror',
    difficulty: 'easy',
    startNodeId: 'start',
    initialStats: { courage: 50, intelligence: 50, sanity: 100 },
    nodes: {
      start: {
        id: 'start',
        text: 'You\'ve been dared to spend the night in the old Blackwood Manor. As you step inside, the door slams shut behind you. You hear footsteps upstairs. What do you do?',
        choices: [
          { id: 'c1', text: 'Go upstairs to investigate', textZh: '上楼调查', nextNodeId: 'upstairs', effects: [{ stat: 'courage', delta: 10 }] },
          { id: 'c2', text: 'Search the ground floor', textZh: '搜索一楼', nextNodeId: 'ground_floor', effects: [{ stat: 'intelligence', delta: 10 }] },
          { id: 'c3', text: 'Try to open the front door', textZh: '尝试打开前门', nextNodeId: 'locked_door', effects: [{ stat: 'sanity', delta: -5 }] },
        ],
        isEnding: false,
      },
      upstairs: {
        id: 'upstairs',
        text: 'Upstairs, you find a nursery with a rocking chair moving on its own. A child\'s laughter echoes. On the wall, you see old photographs - the Blackwood family.',
        choices: [
          { id: 'c4', text: 'Look at the photographs', textZh: '看照片', nextNodeId: 'photographs', effects: [{ stat: 'intelligence', delta: 10 }] },
          { id: 'c5', text: 'Leave the nursery', textZh: '离开育儿室', nextNodeId: 'upstairs_hall', effects: [{ stat: 'sanity', delta: -5 }] },
        ],
        isEnding: false,
      },
      ground_floor: {
        id: 'ground_floor',
        text: 'The ground floor has a dusty library and a kitchen. In the library, you find a journal belonging to Eleanor Blackwood. It speaks of a "curse" and a hidden room.',
        choices: [
          { id: 'c6', text: 'Read the journal', textZh: '阅读日记', nextNodeId: 'read_journal', effects: [{ stat: 'intelligence', delta: 15 }, { stat: 'sanity', delta: -5 }] },
          { id: 'c7', text: 'Search for the hidden room', textZh: '寻找隐藏的房间', nextNodeId: 'hidden_room', effects: [{ stat: 'courage', delta: 15 }] },
        ],
        isEnding: false,
      },
      locked_door: {
        id: 'locked_door',
        text: 'The front door is locked with an old iron key that won\'t budge. You notice strange symbols carved around the frame. A cold breeze passes through, and you hear whispering.',
        choices: [
          { id: 'c8', text: 'Examine the symbols', textZh: '检查符号', nextNodeId: 'examine_symbols', effects: [{ stat: 'intelligence', delta: 10 }] },
          { id: 'c9', text: 'Ignore it and explore', textZh: '忽略它，继续探索', nextNodeId: 'ground_floor', effects: [{ stat: 'courage', delta: 5 }] },
        ],
        isEnding: false,
      },
      photographs: {
        id: 'photographs',
        text: 'The photographs show a family... but in each one, there\'s an extra figure in the background. A dark silhouette. As you look closer, the silhouette seems to move.',
        choices: [
          { id: 'c10', text: 'Run from the room', textZh: '跑出房间', nextNodeId: 'upstairs_hall', effects: [{ stat: 'sanity', delta: -10 }] },
          { id: 'c11', text: 'Focus and analyze', textZh: '集中注意力分析', nextNodeId: 'analyze_photo', effects: [{ stat: 'intelligence', delta: 15 }, { stat: 'sanity', delta: -5 }] },
        ],
        isEnding: false,
      },
      upstairs_hall: {
        id: 'upstairs_hall',
        text: 'The upstairs hallway has several doors. One is slightly open, revealing a bedroom. Another has light coming from underneath. You feel a presence behind you.',
        choices: [
          { id: 'c12', text: 'Enter the bedroom', textZh: '进入卧室', nextNodeId: 'bedroom', effects: [{ stat: 'courage', delta: 10 }] },
          { id: 'c13', text: 'Check the lit room', textZh: '查看亮灯的房间', nextNodeId: 'lit_room', effects: [{ stat: 'sanity', delta: -5 }] },
          { id: 'c14', text: 'Turn around quickly', textZh: '快速转身', nextNodeId: 'turn_around', effects: [{ stat: 'courage', delta: 15 }, { stat: 'sanity', delta: -10 }] },
        ],
        isEnding: false,
      },
      read_journal: {
        id: 'read_journal',
        text: 'The journal reveals that Eleanor Blackwood was a medium. She performed a ritual to communicate with the dead, but something went wrong. The entity she summoned is still here, trapped between worlds.',
        choices: [
          { id: 'c15', text: 'Find the ritual room', textZh: '找到仪式室', nextNodeId: 'ritual_room', effects: [{ stat: 'courage', delta: 15 }, { stat: 'intelligence', delta: 10 }] },
          { id: 'c16', text: 'Try to leave immediately', textZh: '立刻尝试离开', nextNodeId: 'try_leave', effects: [{ stat: 'sanity', delta: -10 }] },
        ],
        isEnding: false,
      },
      hidden_room: {
        id: 'hidden_room',
        text: 'Behind a bookshelf, you find a hidden room. Inside is an altar with strange artifacts. Candles light themselves as you enter. A mirror on the wall shows... not your reflection.',
        choices: [
          { id: 'c17', text: 'Look into the mirror', textZh: '看向镜子', nextNodeId: 'mirror', effects: [{ stat: 'courage', delta: 20 }, { stat: 'sanity', delta: -15 }] },
          { id: 'c18', text: 'Examine the altar', textZh: '检查祭坛', nextNodeId: 'ritual_room', effects: [{ stat: 'intelligence', delta: 15 }] },
        ],
        isEnding: false,
      },
      examine_symbols: {
        id: 'examine_symbols',
        text: 'The symbols are ancient protection wards. You realize the house isn\'t just haunted - it\'s a prison. Something is being kept inside. And you just woke it up.',
        choices: [
          { id: 'c19', text: 'Try to complete the wards', textZh: '尝试完成防护', nextNodeId: 'complete_wards', effects: [{ stat: 'intelligence', delta: 20 }, { stat: 'courage', delta: 10 }] },
          { id: 'c20', text: 'Find another way out', textZh: '找另一条出路', nextNodeId: 'find_exit', effects: [{ stat: 'courage', delta: 15 }] },
        ],
        isEnding: false,
      },
      bedroom: {
        id: 'bedroom',
        text: 'The bedroom is cold. A child\'s voice says "Help me find my teddy." You see a small figure by the window. It turns around - its face is empty.',
        choices: [
          { id: 'c21', text: 'Speak to the entity', textZh: '与实体对话', nextNodeId: 'speak_entity', effects: [{ stat: 'courage', delta: 20 }, { stat: 'sanity', delta: -10 }] },
          { id: 'c22', text: 'Back away slowly', textZh: '慢慢后退', nextNodeId: 'upstairs_hall', effects: [{ stat: 'sanity', delta: -5 }] },
        ],
        isEnding: false,
      },
      lit_room: {
        id: 'lit_room',
        text: 'The lit room is a study filled with occult books. A ouija board sits on the desk, its planchette moving on its own, spelling: "H-E-L-P M-E."',
        choices: [
          { id: 'c23', text: 'Contact the spirit', textZh: '接触灵魂', nextNodeId: 'ouija', effects: [{ stat: 'courage', delta: 15 }, { stat: 'sanity', delta: -15 }] },
          { id: 'c24', text: 'Destroy the board', textZh: '摧毁板子', nextNodeId: 'destroy_board', effects: [{ stat: 'courage', delta: 10 }, { stat: 'sanity', delta: -5 }] },
        ],
        isEnding: false,
      },
      turn_around: {
        id: 'turn_around',
        text: 'You turn around and face a tall dark figure. It has no face, just darkness. It reaches toward you. You feel your sanity slipping...',
        choices: [
          { id: 'c25', text: 'Stand your ground', textZh: '坚守阵地', nextNodeId: 'face_entity', effects: [{ stat: 'courage', delta: 25 }, { stat: 'sanity', delta: -20 }] },
          { id: 'c26', text: 'Run and scream', textZh: '逃跑尖叫', nextNodeId: 'ending_panic', effects: [{ stat: 'sanity', delta: -25 }] },
        ],
        isEnding: false,
      },
      ritual_room: {
        id: 'ritual_room',
        text: 'You find the ritual room. The air is thick with energy. You realize the entity can be banished if you complete the ritual properly. The journal had the instructions.',
        choices: [
          { id: 'c27', text: 'Perform the banishing ritual', textZh: '执行驱逐仪式', nextNodeId: 'ending_banish', effects: [{ stat: 'courage', delta: 20 }, { stat: 'intelligence', delta: 15 }] },
          { id: 'c28', text: 'Seal the room and leave', textZh: '封住房间离开', nextNodeId: 'ending_seal', effects: [{ stat: 'courage', delta: 15 }] },
        ],
        isEnding: false,
      },
      try_leave: {
        id: 'try_leave',
        text: 'The house won\'t let you leave. Every door leads back inside. You hear laughter growing louder. The entity is toying with you.',
        choices: [
          { id: 'c29', text: 'Confront it directly', textZh: '直接面对', nextNodeId: 'face_entity', effects: [{ stat: 'courage', delta: 20 }] },
          { id: 'c30', text: 'Find the source', textZh: '找到源头', nextNodeId: 'ritual_room', effects: [{ stat: 'intelligence', delta: 15 }] },
        ],
        isEnding: false,
      },
      mirror: {
        id: 'mirror',
        text: 'The mirror shows the entity\'s past - it was once human, trapped by the ritual. It wants to be freed. You feel sympathy... and fear.',
        choices: [
          { id: 'c31', text: 'Try to help it', textZh: '尝试帮助它', nextNodeId: 'ending_freed', effects: [{ stat: 'courage', delta: 20 }, { stat: 'sanity', delta: -10 }] },
          { id: 'c32', text: 'Destroy the mirror', textZh: '摧毁镜子', nextNodeId: 'ending_mirror_break', effects: [{ stat: 'courage', delta: 15 }, { stat: 'sanity', delta: -15 }] },
        ],
        isEnding: false,
      },
      complete_wards: {
        id: 'complete_wards',
        text: 'You complete the protection wards. The entity shrieks as it\'s forced back into its prison. The house falls silent. Dawn breaks. You survived!',
        choices: [],
        isEnding: true,
        endingType: 'good',
        effects: [{ stat: 'courage', delta: 30 }, { stat: 'sanity', delta: 20 }],
      },
      find_exit: {
        id: 'find_exit',
        text: 'You find a window and escape into the dawn light. The manor stands silent behind you. You\'re safe, but the entity remains.',
        choices: [],
        isEnding: true,
        endingType: 'neutral',
        effects: [{ stat: 'courage', delta: 10 }],
      },
      speak_entity: {
        id: 'speak_entity',
        text: 'You speak gently to the child spirit. It shows you a memory - it was the Blackwood child, killed by the entity. It wants peace.',
        choices: [
          { id: 'c33', text: 'Promise to help', textZh: '承诺帮助', nextNodeId: 'ending_freed', effects: [{ stat: 'courage', delta: 15 }] },
        ],
        isEnding: false,
      },
      ouija: {
        id: 'ouija',
        text: 'The spirit communicates: "I am trapped. Help me. The ritual... complete it." You understand - you need to perform the banishing ritual.',
        choices: [
          { id: 'c34', text: 'Go to the ritual room', textZh: '去仪式室', nextNodeId: 'ritual_room', effects: [{ stat: 'intelligence', delta: 10 }] },
        ],
        isEnding: false,
      },
      destroy_board: {
        id: 'destroy_board',
        text: 'You smash the ouija board. The house shakes violently. The entity is angry now. You\'ve made it worse.',
        choices: [
          { id: 'c35', text: 'Run for the ritual room', textZh: '跑向仪式室', nextNodeId: 'ritual_room', effects: [{ stat: 'courage', delta: 10 }] },
          { id: 'c36', text: 'Hide', textZh: '躲起来', nextNodeId: 'ending_hiding', effects: [{ stat: 'sanity', delta: -15 }] },
        ],
        isEnding: false,
      },
      face_entity: {
        id: 'face_entity',
        text: 'You face the entity with courage. It recoils from your bravery. You realize fear gives it power. You stand strong.',
        choices: [
          { id: 'c37', text: 'Banish it with willpower', textZh: '用意志力驱逐它', nextNodeId: 'ending_willpower', effects: [{ stat: 'courage', delta: 30 }] },
        ],
        isEnding: false,
      },
      ending_banish: {
        id: 'ending_banish',
        text: 'The banishing ritual succeeds! The entity is destroyed. The Blackwood family can finally rest in peace. You are a hero!',
        choices: [],
        isEnding: true,
        endingType: 'good',
        effects: [{ stat: 'courage', delta: 30 }, { stat: 'intelligence', delta: 20 }],
      },
      ending_seal: {
        id: 'ending_seal',
        text: 'You seal the room. The entity is contained but not destroyed. The manor remains haunted, but the world is safe... for now.',
        choices: [],
        isEnding: true,
        endingType: 'neutral',
        effects: [{ stat: 'courage', delta: 15 }],
      },
      ending_panic: {
        id: 'ending_panic',
        text: 'You panic and flee. The entity catches you... Just kidding! You escape through a window, but you\'ll have nightmares for weeks.',
        choices: [],
        isEnding: true,
        endingType: 'bad',
        effects: [{ stat: 'sanity', delta: -30 }],
      },
      ending_freed: {
        id: 'ending_freed',
        text: 'The spirit is freed from its torment. It thanks you before fading away. The manor is no longer haunted. Peace at last!',
        choices: [],
        isEnding: true,
        endingType: 'good',
        effects: [{ stat: 'courage', delta: 25 }, { stat: 'sanity', delta: 15 }],
      },
      ending_mirror_break: {
        id: 'ending_mirror_break',
        text: 'You break the mirror, severing the entity\'s connection. It screams and vanishes. The house falls silent. You survived!',
        choices: [],
        isEnding: true,
        endingType: 'neutral',
        effects: [{ stat: 'courage', delta: 15 }, { stat: 'sanity', delta: -10 }],
      },
      ending_hiding: {
        id: 'ending_hiding',
        text: 'You hide until dawn. The entity searches but can\'t find you. You escape when the sun rises. Barely.',
        choices: [],
        isEnding: true,
        endingType: 'bad',
        effects: [{ stat: 'sanity', delta: -20 }],
      },
      ending_willpower: {
        id: 'ending_willpower',
        text: 'Your willpower is too strong! The entity cannot withstand your courage. It dissipates into nothing. You are the champion!',
        choices: [],
        isEnding: true,
        endingType: 'good',
        effects: [{ stat: 'courage', delta: 40 }],
      },
    },
  },
];

let currentStory: StoryTemplate | null = null;
let currentState: StoryState | null = null;

export function getAvailableStories(): StoryTemplate[] {
  return STORIES;
}

export function getStoryById(id: string): StoryTemplate | null {
  return STORIES.find(s => s.id === id) || null;
}

export function startStory(storyId: string): { story: StoryTemplate; state: StoryState } | null {
  const story = getStoryById(storyId);
  if (!story) return null;

  currentStory = story;
  currentState = {
    currentNodeId: story.startNodeId,
    stats: { ...story.initialStats },
    visitedNodes: [story.startNodeId],
    choicesMade: 0,
    startTime: Date.now(),
  };

  return { story, state: currentState };
}

export function makeChoice(choiceId: string): { node: StoryNode; state: StoryState } | null {
  if (!currentStory || !currentState) return null;

  const currentNode = currentStory.nodes[currentState.currentNodeId];
  if (!currentNode) return null;

  const choice = currentNode.choices.find(c => c.id === choiceId);
  if (!choice) return null;

  if (choice.requirement) {
    const { stat, minValue, maxValue } = choice.requirement;
    const currentValue = currentState.stats[stat] || 0;
    if (minValue !== undefined && currentValue < minValue) return null;
    if (maxValue !== undefined && currentValue > maxValue) return null;
  }

  if (choice.effects) {
    for (const effect of choice.effects) {
      currentState.stats[effect.stat] = (currentState.stats[effect.stat] || 0) + effect.delta;
    }
  }

  const nextNode = currentStory.nodes[choice.nextNodeId];
  if (!nextNode) return null;

  if (nextNode.effects) {
    for (const effect of nextNode.effects) {
      currentState.stats[effect.stat] = (currentState.stats[effect.stat] || 0) + effect.delta;
    }
  }

  currentState.currentNodeId = choice.nextNodeId;
  currentState.visitedNodes.push(choice.nextNodeId);
  currentState.choicesMade += 1;

  return { node: nextNode, state: currentState };
}

export function getCurrentNode(): StoryNode | null {
  if (!currentStory || !currentState) return null;
  return currentStory.nodes[currentState.currentNodeId] || null;
}

export function getCurrentState(): StoryState | null {
  return currentState;
}

export function resetStory(): void {
  currentStory = null;
  currentState = null;
}
