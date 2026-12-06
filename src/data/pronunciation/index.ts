// Pronunciation corpus: 300 minimal pairs, 200 word-stress items, 100
// sentence-stress items and 100 connected-speech items. IPA is given in slashes;
// word and sentence stress mark the primary stress with ˈ or CAPITALS.

export interface MinimalPair {
  id: string;
  contrast: string;
  phonemeA: string;
  phonemeB: string;
  wordA: string;
  ipaA: string;
  meaningZhA: string;
  wordB: string;
  ipaB: string;
  meaningZhB: string;
}

export interface WordStressItem {
  id: string;
  word: string;
  ipa: string;
  syllables: number;
  stressedSyllable: number;
  meaningZh: string;
  tip: string;
}

export interface SentenceStressItem {
  id: string;
  sentence: string;
  sentenceZh: string;
  focusWord: string;
  stressPattern: string;
  tip: string;
}

export interface ConnectedSpeechItem {
  id: string;
  phrase: string;
  reduced: string;
  rule: string;
  explanation: string;
  explanationZh: string;
  phraseZh: string;
}

export const phonemeInventory: string[] = ["iː","ɪ","e","æ","ɑː","ɒ","ɔː","ʊ","uː","ʌ","ɜː","ə","eɪ","aɪ","ɔɪ","əʊ","aʊ","ɪə","eə","ʊə","p","b","t","d","k","ɡ","tʃ","dʒ","f","v","θ","ð","s","z","ʃ","ʒ","h","m","n","ŋ","l","r","j","w"];

export const minimalPairs: MinimalPair[] = [
  {
    "id": "mp-001",
    "contrast": "/ɪ/ vs /iː/",
    "phonemeA": "ɪ",
    "phonemeB": "iː",
    "wordA": "ship",
    "ipaA": "/ʃɪp/",
    "meaningZhA": "船",
    "wordB": "sheep",
    "ipaB": "/ʃiːp/",
    "meaningZhB": "羊"
  },
  {
    "id": "mp-002",
    "contrast": "/ɪ/ vs /iː/",
    "phonemeA": "ɪ",
    "phonemeB": "iː",
    "wordA": "bit",
    "ipaA": "/bɪt/",
    "meaningZhA": "一点",
    "wordB": "beat",
    "ipaB": "/biːt/",
    "meaningZhB": "打"
  },
  {
    "id": "mp-003",
    "contrast": "/ɪ/ vs /iː/",
    "phonemeA": "ɪ",
    "phonemeB": "iː",
    "wordA": "sit",
    "ipaA": "/sɪt/",
    "meaningZhA": "坐",
    "wordB": "seat",
    "ipaB": "/siːt/",
    "meaningZhB": "座位"
  },
  {
    "id": "mp-004",
    "contrast": "/ɪ/ vs /iː/",
    "phonemeA": "ɪ",
    "phonemeB": "iː",
    "wordA": "hit",
    "ipaA": "/hɪt/",
    "meaningZhA": "打中",
    "wordB": "heat",
    "ipaB": "/hiːt/",
    "meaningZhB": "热"
  },
  {
    "id": "mp-005",
    "contrast": "/ɪ/ vs /iː/",
    "phonemeA": "ɪ",
    "phonemeB": "iː",
    "wordA": "lip",
    "ipaA": "/lɪp/",
    "meaningZhA": "嘴唇",
    "wordB": "leap",
    "ipaB": "/liːp/",
    "meaningZhB": "跳跃"
  },
  {
    "id": "mp-006",
    "contrast": "/ɪ/ vs /iː/",
    "phonemeA": "ɪ",
    "phonemeB": "iː",
    "wordA": "chip",
    "ipaA": "/tʃɪp/",
    "meaningZhA": "薯片",
    "wordB": "cheap",
    "ipaB": "/tʃiːp/",
    "meaningZhB": "便宜"
  },
  {
    "id": "mp-007",
    "contrast": "/ɪ/ vs /iː/",
    "phonemeA": "ɪ",
    "phonemeB": "iː",
    "wordA": "bin",
    "ipaA": "/bɪn/",
    "meaningZhA": "垃圾桶",
    "wordB": "bean",
    "ipaB": "/biːn/",
    "meaningZhB": "豆"
  },
  {
    "id": "mp-008",
    "contrast": "/ɪ/ vs /iː/",
    "phonemeA": "ɪ",
    "phonemeB": "iː",
    "wordA": "fill",
    "ipaA": "/fɪl/",
    "meaningZhA": "装满",
    "wordB": "feel",
    "ipaB": "/fiːl/",
    "meaningZhB": "感觉"
  },
  {
    "id": "mp-009",
    "contrast": "/ɪ/ vs /iː/",
    "phonemeA": "ɪ",
    "phonemeB": "iː",
    "wordA": "tin",
    "ipaA": "/tɪn/",
    "meaningZhA": "锡罐",
    "wordB": "teen",
    "ipaB": "/tiːn/",
    "meaningZhB": "青少年"
  },
  {
    "id": "mp-010",
    "contrast": "/ɪ/ vs /iː/",
    "phonemeA": "ɪ",
    "phonemeB": "iː",
    "wordA": "pill",
    "ipaA": "/pɪl/",
    "meaningZhA": "药丸",
    "wordB": "peel",
    "ipaB": "/piːl/",
    "meaningZhB": "剥皮"
  },
  {
    "id": "mp-011",
    "contrast": "/ɪ/ vs /iː/",
    "phonemeA": "ɪ",
    "phonemeB": "iː",
    "wordA": "live",
    "ipaA": "/lɪv/",
    "meaningZhA": "居住",
    "wordB": "leave",
    "ipaB": "/liːv/",
    "meaningZhB": "离开"
  },
  {
    "id": "mp-012",
    "contrast": "/ɪ/ vs /iː/",
    "phonemeA": "ɪ",
    "phonemeB": "iː",
    "wordA": "sick",
    "ipaA": "/sɪk/",
    "meaningZhA": "生病的",
    "wordB": "seek",
    "ipaB": "/siːk/",
    "meaningZhB": "寻找"
  },
  {
    "id": "mp-013",
    "contrast": "/ɪ/ vs /iː/",
    "phonemeA": "ɪ",
    "phonemeB": "iː",
    "wordA": "dip",
    "ipaA": "/dɪp/",
    "meaningZhA": "蘸",
    "wordB": "deep",
    "ipaB": "/diːp/",
    "meaningZhB": "深的"
  },
  {
    "id": "mp-014",
    "contrast": "/ɪ/ vs /iː/",
    "phonemeA": "ɪ",
    "phonemeB": "iː",
    "wordA": "lick",
    "ipaA": "/lɪk/",
    "meaningZhA": "舔",
    "wordB": "leak",
    "ipaB": "/liːk/",
    "meaningZhB": "泄漏"
  },
  {
    "id": "mp-015",
    "contrast": "/ɪ/ vs /iː/",
    "phonemeA": "ɪ",
    "phonemeB": "iː",
    "wordA": "mill",
    "ipaA": "/mɪl/",
    "meaningZhA": "磨坊",
    "wordB": "meal",
    "ipaB": "/miːl/",
    "meaningZhB": "一餐"
  },
  {
    "id": "mp-016",
    "contrast": "/ɪ/ vs /iː/",
    "phonemeA": "ɪ",
    "phonemeB": "iː",
    "wordA": "pit",
    "ipaA": "/pɪt/",
    "meaningZhA": "坑",
    "wordB": "peat",
    "ipaB": "/piːt/",
    "meaningZhB": "泥炭"
  },
  {
    "id": "mp-017",
    "contrast": "/ɪ/ vs /iː/",
    "phonemeA": "ɪ",
    "phonemeB": "iː",
    "wordA": "will",
    "ipaA": "/wɪl/",
    "meaningZhA": "将要",
    "wordB": "wheel",
    "ipaB": "/wiːl/",
    "meaningZhB": "轮子"
  },
  {
    "id": "mp-018",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "bed",
    "ipaA": "/bed/",
    "meaningZhA": "床",
    "wordB": "bad",
    "ipaB": "/bæd/",
    "meaningZhB": "坏的"
  },
  {
    "id": "mp-019",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "men",
    "ipaA": "/men/",
    "meaningZhA": "男人们",
    "wordB": "man",
    "ipaB": "/mæn/",
    "meaningZhB": "男人"
  },
  {
    "id": "mp-020",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "pen",
    "ipaA": "/pen/",
    "meaningZhA": "笔",
    "wordB": "pan",
    "ipaB": "/pæn/",
    "meaningZhB": "平底锅"
  },
  {
    "id": "mp-021",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "said",
    "ipaA": "/sed/",
    "meaningZhA": "说（过去式）",
    "wordB": "sad",
    "ipaB": "/sæd/",
    "meaningZhB": "悲伤的"
  },
  {
    "id": "mp-022",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "head",
    "ipaA": "/hed/",
    "meaningZhA": "头",
    "wordB": "had",
    "ipaB": "/hæd/",
    "meaningZhB": "有（过去式）"
  },
  {
    "id": "mp-023",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "leg",
    "ipaA": "/leɡ/",
    "meaningZhA": "腿",
    "wordB": "lag",
    "ipaB": "/læɡ/",
    "meaningZhB": "落后"
  },
  {
    "id": "mp-024",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "pet",
    "ipaA": "/pet/",
    "meaningZhA": "宠物",
    "wordB": "pat",
    "ipaB": "/pæt/",
    "meaningZhB": "轻拍"
  },
  {
    "id": "mp-025",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "send",
    "ipaA": "/send/",
    "meaningZhA": "发送",
    "wordB": "sand",
    "ipaB": "/sænd/",
    "meaningZhB": "沙子"
  },
  {
    "id": "mp-026",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "left",
    "ipaA": "/left/",
    "meaningZhA": "左边",
    "wordB": "laughed",
    "ipaB": "/lɑːft/",
    "meaningZhB": "笑了"
  },
  {
    "id": "mp-027",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "ten",
    "ipaA": "/ten/",
    "meaningZhA": "十",
    "wordB": "tan",
    "ipaB": "/tæn/",
    "meaningZhB": "晒黑的"
  },
  {
    "id": "mp-028",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "mess",
    "ipaA": "/mes/",
    "meaningZhA": "混乱",
    "wordB": "mass",
    "ipaB": "/mæs/",
    "meaningZhB": "大量"
  },
  {
    "id": "mp-029",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "guess",
    "ipaA": "/ɡes/",
    "meaningZhA": "猜",
    "wordB": "gas",
    "ipaB": "/ɡæs/",
    "meaningZhB": "气体"
  },
  {
    "id": "mp-030",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "dead",
    "ipaA": "/ded/",
    "meaningZhA": "死的",
    "wordB": "dad",
    "ipaB": "/dæd/",
    "meaningZhB": "爸爸"
  },
  {
    "id": "mp-031",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "wreck",
    "ipaA": "/rek/",
    "meaningZhA": "残骸",
    "wordB": "rack",
    "ipaB": "/ræk/",
    "meaningZhB": "架子"
  },
  {
    "id": "mp-032",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "flesh",
    "ipaA": "/fleʃ/",
    "meaningZhA": "肉",
    "wordB": "flash",
    "ipaB": "/flæʃ/",
    "meaningZhB": "闪光"
  },
  {
    "id": "mp-033",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "met",
    "ipaA": "/met/",
    "meaningZhA": "遇见",
    "wordB": "mat",
    "ipaB": "/mæt/",
    "meaningZhB": "垫子"
  },
  {
    "id": "mp-034",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "peck",
    "ipaA": "/pek/",
    "meaningZhA": "啄",
    "wordB": "pack",
    "ipaB": "/pæk/",
    "meaningZhB": "打包"
  },
  {
    "id": "mp-035",
    "contrast": "/e/ vs /æ/",
    "phonemeA": "e",
    "phonemeB": "æ",
    "wordA": "beg",
    "ipaA": "/beɡ/",
    "meaningZhA": "乞求",
    "wordB": "bag",
    "ipaB": "/bæɡ/",
    "meaningZhB": "包"
  },
  {
    "id": "mp-036",
    "contrast": "/æ/ vs /ʌ/",
    "phonemeA": "æ",
    "phonemeB": "ʌ",
    "wordA": "cat",
    "ipaA": "/kæt/",
    "meaningZhA": "猫",
    "wordB": "cut",
    "ipaB": "/kʌt/",
    "meaningZhB": "切"
  },
  {
    "id": "mp-037",
    "contrast": "/æ/ vs /ʌ/",
    "phonemeA": "æ",
    "phonemeB": "ʌ",
    "wordA": "bat",
    "ipaA": "/bæt/",
    "meaningZhA": "蝙蝠",
    "wordB": "but",
    "ipaB": "/bʌt/",
    "meaningZhB": "但是"
  },
  {
    "id": "mp-038",
    "contrast": "/æ/ vs /ʌ/",
    "phonemeA": "æ",
    "phonemeB": "ʌ",
    "wordA": "ran",
    "ipaA": "/ræn/",
    "meaningZhA": "跑（过去式）",
    "wordB": "run",
    "ipaB": "/rʌn/",
    "meaningZhB": "跑"
  },
  {
    "id": "mp-039",
    "contrast": "/æ/ vs /ʌ/",
    "phonemeA": "æ",
    "phonemeB": "ʌ",
    "wordA": "hat",
    "ipaA": "/hæt/",
    "meaningZhA": "帽子",
    "wordB": "hut",
    "ipaB": "/hʌt/",
    "meaningZhB": "小屋"
  },
  {
    "id": "mp-040",
    "contrast": "/æ/ vs /ʌ/",
    "phonemeA": "æ",
    "phonemeB": "ʌ",
    "wordA": "match",
    "ipaA": "/mætʃ/",
    "meaningZhA": "比赛",
    "wordB": "much",
    "ipaB": "/mʌtʃ/",
    "meaningZhB": "很多"
  },
  {
    "id": "mp-041",
    "contrast": "/æ/ vs /ʌ/",
    "phonemeA": "æ",
    "phonemeB": "ʌ",
    "wordA": "sack",
    "ipaA": "/sæk/",
    "meaningZhA": "麻袋",
    "wordB": "suck",
    "ipaB": "/sʌk/",
    "meaningZhB": "吸"
  },
  {
    "id": "mp-042",
    "contrast": "/æ/ vs /ʌ/",
    "phonemeA": "æ",
    "phonemeB": "ʌ",
    "wordA": "bad",
    "ipaA": "/bæd/",
    "meaningZhA": "坏的",
    "wordB": "bud",
    "ipaB": "/bʌd/",
    "meaningZhB": "花蕾"
  },
  {
    "id": "mp-043",
    "contrast": "/æ/ vs /ʌ/",
    "phonemeA": "æ",
    "phonemeB": "ʌ",
    "wordA": "jam",
    "ipaA": "/dʒæm/",
    "meaningZhA": "果酱",
    "wordB": "jug",
    "ipaB": "/dʒʌɡ/",
    "meaningZhB": "壶"
  },
  {
    "id": "mp-044",
    "contrast": "/æ/ vs /ʌ/",
    "phonemeA": "æ",
    "phonemeB": "ʌ",
    "wordA": "fan",
    "ipaA": "/fæn/",
    "meaningZhA": "风扇",
    "wordB": "fun",
    "ipaB": "/fʌn/",
    "meaningZhB": "乐趣"
  },
  {
    "id": "mp-045",
    "contrast": "/æ/ vs /ʌ/",
    "phonemeA": "æ",
    "phonemeB": "ʌ",
    "wordA": "ban",
    "ipaA": "/bæn/",
    "meaningZhA": "禁止",
    "wordB": "bun",
    "ipaB": "/bʌn/",
    "meaningZhB": "小面包"
  },
  {
    "id": "mp-046",
    "contrast": "/ɒ/ vs /ɔː/",
    "phonemeA": "ɒ",
    "phonemeB": "ɔː",
    "wordA": "cot",
    "ipaA": "/kɒt/",
    "meaningZhA": "小床",
    "wordB": "caught",
    "ipaB": "/kɔːt/",
    "meaningZhB": "抓住（过去式）"
  },
  {
    "id": "mp-047",
    "contrast": "/ɒ/ vs /ɔː/",
    "phonemeA": "ɒ",
    "phonemeB": "ɔː",
    "wordA": "not",
    "ipaA": "/nɒt/",
    "meaningZhA": "不",
    "wordB": "nought",
    "ipaB": "/nɔːt/",
    "meaningZhB": "零"
  },
  {
    "id": "mp-048",
    "contrast": "/ɒ/ vs /ɔː/",
    "phonemeA": "ɒ",
    "phonemeB": "ɔː",
    "wordA": "spot",
    "ipaA": "/spɒt/",
    "meaningZhA": "地点",
    "wordB": "sport",
    "ipaB": "/spɔːt/",
    "meaningZhB": "运动"
  },
  {
    "id": "mp-049",
    "contrast": "/ɒ/ vs /ɔː/",
    "phonemeA": "ɒ",
    "phonemeB": "ɔː",
    "wordA": "cod",
    "ipaA": "/kɒd/",
    "meaningZhA": "鳕鱼",
    "wordB": "cord",
    "ipaB": "/kɔːd/",
    "meaningZhB": "绳"
  },
  {
    "id": "mp-050",
    "contrast": "/ɒ/ vs /ɔː/",
    "phonemeA": "ɒ",
    "phonemeB": "ɔː",
    "wordA": "pot",
    "ipaA": "/pɒt/",
    "meaningZhA": "锅",
    "wordB": "port",
    "ipaB": "/pɔːt/",
    "meaningZhB": "港口"
  },
  {
    "id": "mp-051",
    "contrast": "/ɒ/ vs /ɔː/",
    "phonemeA": "ɒ",
    "phonemeB": "ɔː",
    "wordA": "shot",
    "ipaA": "/ʃɒt/",
    "meaningZhA": "射击",
    "wordB": "short",
    "ipaB": "/ʃɔːt/",
    "meaningZhB": "短的"
  },
  {
    "id": "mp-052",
    "contrast": "/ɒ/ vs /ɔː/",
    "phonemeA": "ɒ",
    "phonemeB": "ɔː",
    "wordA": "knot",
    "ipaA": "/nɒt/",
    "meaningZhA": "结",
    "wordB": "naught",
    "ipaB": "/nɔːt/",
    "meaningZhB": "无"
  },
  {
    "id": "mp-053",
    "contrast": "/ɒ/ vs /ɔː/",
    "phonemeA": "ɒ",
    "phonemeB": "ɔː",
    "wordA": "fox",
    "ipaA": "/fɒks/",
    "meaningZhA": "狐狸",
    "wordB": "forks",
    "ipaB": "/fɔːks/",
    "meaningZhB": "叉子（复数）"
  },
  {
    "id": "mp-054",
    "contrast": "/ɒ/ vs /ɔː/",
    "phonemeA": "ɒ",
    "phonemeB": "ɔː",
    "wordA": "odd",
    "ipaA": "/ɒd/",
    "meaningZhA": "奇怪的",
    "wordB": "awed",
    "ipaB": "/ɔːd/",
    "meaningZhB": "敬畏的"
  },
  {
    "id": "mp-055",
    "contrast": "/ʊ/ vs /uː/",
    "phonemeA": "ʊ",
    "phonemeB": "uː",
    "wordA": "full",
    "ipaA": "/fʊl/",
    "meaningZhA": "满的",
    "wordB": "fool",
    "ipaB": "/fuːl/",
    "meaningZhB": "傻瓜"
  },
  {
    "id": "mp-056",
    "contrast": "/ʊ/ vs /uː/",
    "phonemeA": "ʊ",
    "phonemeB": "uː",
    "wordA": "pull",
    "ipaA": "/pʊl/",
    "meaningZhA": "拉",
    "wordB": "pool",
    "ipaB": "/puːl/",
    "meaningZhB": "水池"
  },
  {
    "id": "mp-057",
    "contrast": "/ʊ/ vs /uː/",
    "phonemeA": "ʊ",
    "phonemeB": "uː",
    "wordA": "could",
    "ipaA": "/kʊd/",
    "meaningZhA": "能够",
    "wordB": "cooed",
    "ipaB": "/kuːd/",
    "meaningZhB": "咕咕叫"
  },
  {
    "id": "mp-058",
    "contrast": "/ʊ/ vs /uː/",
    "phonemeA": "ʊ",
    "phonemeB": "uː",
    "wordA": "wood",
    "ipaA": "/wʊd/",
    "meaningZhA": "木头",
    "wordB": "wooed",
    "ipaB": "/wuːd/",
    "meaningZhB": "追求（过去式）"
  },
  {
    "id": "mp-059",
    "contrast": "/ʊ/ vs /uː/",
    "phonemeA": "ʊ",
    "phonemeB": "uː",
    "wordA": "look",
    "ipaA": "/lʊk/",
    "meaningZhA": "看",
    "wordB": "Luke",
    "ipaB": "/luːk/",
    "meaningZhB": "卢克"
  },
  {
    "id": "mp-060",
    "contrast": "/ʊ/ vs /uː/",
    "phonemeA": "ʊ",
    "phonemeB": "uː",
    "wordA": "stood",
    "ipaA": "/stʊd/",
    "meaningZhA": "站（过去式）",
    "wordB": "stewed",
    "ipaB": "/stuːd/",
    "meaningZhB": "炖的"
  },
  {
    "id": "mp-061",
    "contrast": "/ʊ/ vs /uː/",
    "phonemeA": "ʊ",
    "phonemeB": "uː",
    "wordA": "soot",
    "ipaA": "/sʊt/",
    "meaningZhA": "煤烟",
    "wordB": "suit",
    "ipaB": "/suːt/",
    "meaningZhB": "西装"
  },
  {
    "id": "mp-062",
    "contrast": "/ʊ/ vs /uː/",
    "phonemeA": "ʊ",
    "phonemeB": "uː",
    "wordA": "brook",
    "ipaA": "/brʊk/",
    "meaningZhA": "小溪",
    "wordB": "break",
    "ipaB": "/breɪk/",
    "meaningZhB": "打破"
  },
  {
    "id": "mp-063",
    "contrast": "/eɪ/ vs /e/",
    "phonemeA": "eɪ",
    "phonemeB": "e",
    "wordA": "late",
    "ipaA": "/leɪt/",
    "meaningZhA": "晚的",
    "wordB": "let",
    "ipaB": "/let/",
    "meaningZhB": "让"
  },
  {
    "id": "mp-064",
    "contrast": "/eɪ/ vs /e/",
    "phonemeA": "eɪ",
    "phonemeB": "e",
    "wordA": "mate",
    "ipaA": "/meɪt/",
    "meaningZhA": "伙伴",
    "wordB": "met",
    "ipaB": "/met/",
    "meaningZhB": "遇见（过去式）"
  },
  {
    "id": "mp-065",
    "contrast": "/eɪ/ vs /e/",
    "phonemeA": "eɪ",
    "phonemeB": "e",
    "wordA": "pain",
    "ipaA": "/peɪn/",
    "meaningZhA": "疼痛",
    "wordB": "pen",
    "ipaB": "/pen/",
    "meaningZhB": "笔"
  },
  {
    "id": "mp-066",
    "contrast": "/eɪ/ vs /e/",
    "phonemeA": "eɪ",
    "phonemeB": "e",
    "wordA": "main",
    "ipaA": "/meɪn/",
    "meaningZhA": "主要的",
    "wordB": "men",
    "ipaB": "/men/",
    "meaningZhB": "男人们"
  },
  {
    "id": "mp-067",
    "contrast": "/eɪ/ vs /e/",
    "phonemeA": "eɪ",
    "phonemeB": "e",
    "wordA": "sail",
    "ipaA": "/seɪl/",
    "meaningZhA": "航行",
    "wordB": "sell",
    "ipaB": "/sel/",
    "meaningZhB": "卖"
  },
  {
    "id": "mp-068",
    "contrast": "/eɪ/ vs /e/",
    "phonemeA": "eɪ",
    "phonemeB": "e",
    "wordA": "tail",
    "ipaA": "/teɪl/",
    "meaningZhA": "尾巴",
    "wordB": "tell",
    "ipaB": "/tel/",
    "meaningZhB": "告诉"
  },
  {
    "id": "mp-069",
    "contrast": "/eɪ/ vs /e/",
    "phonemeA": "eɪ",
    "phonemeB": "e",
    "wordA": "wait",
    "ipaA": "/weɪt/",
    "meaningZhA": "等待",
    "wordB": "wet",
    "ipaB": "/wet/",
    "meaningZhB": "湿的"
  },
  {
    "id": "mp-070",
    "contrast": "/eɪ/ vs /e/",
    "phonemeA": "eɪ",
    "phonemeB": "e",
    "wordA": "fail",
    "ipaA": "/feɪl/",
    "meaningZhA": "失败",
    "wordB": "fell",
    "ipaB": "/fel/",
    "meaningZhB": "跌倒（过去式）"
  },
  {
    "id": "mp-071",
    "contrast": "/eɪ/ vs /e/",
    "phonemeA": "eɪ",
    "phonemeB": "e",
    "wordA": "bait",
    "ipaA": "/beɪt/",
    "meaningZhA": "诱饵",
    "wordB": "bet",
    "ipaB": "/bet/",
    "meaningZhB": "打赌"
  },
  {
    "id": "mp-072",
    "contrast": "/eɪ/ vs /e/",
    "phonemeA": "eɪ",
    "phonemeB": "e",
    "wordA": "wade",
    "ipaA": "/weɪd/",
    "meaningZhA": "涉水",
    "wordB": "wed",
    "ipaB": "/wed/",
    "meaningZhB": "结婚"
  },
  {
    "id": "mp-073",
    "contrast": "/aɪ/ vs /eɪ/",
    "phonemeA": "aɪ",
    "phonemeB": "eɪ",
    "wordA": "lie",
    "ipaA": "/laɪ/",
    "meaningZhA": "躺",
    "wordB": "lay",
    "ipaB": "/leɪ/",
    "meaningZhB": "放置"
  },
  {
    "id": "mp-074",
    "contrast": "/aɪ/ vs /eɪ/",
    "phonemeA": "aɪ",
    "phonemeB": "eɪ",
    "wordA": "buy",
    "ipaA": "/baɪ/",
    "meaningZhA": "买",
    "wordB": "bay",
    "ipaB": "/beɪ/",
    "meaningZhB": "海湾"
  },
  {
    "id": "mp-075",
    "contrast": "/aɪ/ vs /eɪ/",
    "phonemeA": "aɪ",
    "phonemeB": "eɪ",
    "wordA": "my",
    "ipaA": "/maɪ/",
    "meaningZhA": "我的",
    "wordB": "May",
    "ipaB": "/meɪ/",
    "meaningZhB": "五月"
  },
  {
    "id": "mp-076",
    "contrast": "/aɪ/ vs /eɪ/",
    "phonemeA": "aɪ",
    "phonemeB": "eɪ",
    "wordA": "why",
    "ipaA": "/waɪ/",
    "meaningZhA": "为什么",
    "wordB": "weigh",
    "ipaB": "/weɪ/",
    "meaningZhB": "称重"
  },
  {
    "id": "mp-077",
    "contrast": "/aɪ/ vs /eɪ/",
    "phonemeA": "aɪ",
    "phonemeB": "eɪ",
    "wordA": "rye",
    "ipaA": "/raɪ/",
    "meaningZhA": "黑麦",
    "wordB": "ray",
    "ipaB": "/reɪ/",
    "meaningZhB": "光线"
  },
  {
    "id": "mp-078",
    "contrast": "/aɪ/ vs /eɪ/",
    "phonemeA": "aɪ",
    "phonemeB": "eɪ",
    "wordA": "sigh",
    "ipaA": "/saɪ/",
    "meaningZhA": "叹气",
    "wordB": "say",
    "ipaB": "/seɪ/",
    "meaningZhB": "说"
  },
  {
    "id": "mp-079",
    "contrast": "/aɪ/ vs /eɪ/",
    "phonemeA": "aɪ",
    "phonemeB": "eɪ",
    "wordA": "high",
    "ipaA": "/haɪ/",
    "meaningZhA": "高的",
    "wordB": "hey",
    "ipaB": "/heɪ/",
    "meaningZhB": "嘿"
  },
  {
    "id": "mp-080",
    "contrast": "/aʊ/ vs /əʊ/",
    "phonemeA": "aʊ",
    "phonemeB": "əʊ",
    "wordA": "now",
    "ipaA": "/naʊ/",
    "meaningZhA": "现在",
    "wordB": "no",
    "ipaB": "/nəʊ/",
    "meaningZhB": "不"
  },
  {
    "id": "mp-081",
    "contrast": "/aʊ/ vs /əʊ/",
    "phonemeA": "aʊ",
    "phonemeB": "əʊ",
    "wordA": "loud",
    "ipaA": "/laʊd/",
    "meaningZhA": "大声的",
    "wordB": "load",
    "ipaB": "/ləʊd/",
    "meaningZhB": "装载"
  },
  {
    "id": "mp-082",
    "contrast": "/aʊ/ vs /əʊ/",
    "phonemeA": "aʊ",
    "phonemeB": "əʊ",
    "wordA": "found",
    "ipaA": "/faʊnd/",
    "meaningZhA": "发现（过去式）",
    "wordB": "phoned",
    "ipaB": "/fəʊnd/",
    "meaningZhB": "打电话（过去式）"
  },
  {
    "id": "mp-083",
    "contrast": "/aʊ/ vs /əʊ/",
    "phonemeA": "aʊ",
    "phonemeB": "əʊ",
    "wordA": "town",
    "ipaA": "/taʊn/",
    "meaningZhA": "城镇",
    "wordB": "tone",
    "ipaB": "/təʊn/",
    "meaningZhB": "音调"
  },
  {
    "id": "mp-084",
    "contrast": "/aʊ/ vs /əʊ/",
    "phonemeA": "aʊ",
    "phonemeB": "əʊ",
    "wordA": "cow",
    "ipaA": "/kaʊ/",
    "meaningZhA": "奶牛",
    "wordB": "coal",
    "ipaB": "/kəʊl/",
    "meaningZhB": "煤"
  },
  {
    "id": "mp-085",
    "contrast": "/aʊ/ vs /əʊ/",
    "phonemeA": "aʊ",
    "phonemeB": "əʊ",
    "wordA": "bough",
    "ipaA": "/baʊ/",
    "meaningZhA": "树枝",
    "wordB": "bow",
    "ipaB": "/bəʊ/",
    "meaningZhB": "弓"
  },
  {
    "id": "mp-086",
    "contrast": "/ɪə/ vs /eə/",
    "phonemeA": "ɪə",
    "phonemeB": "eə",
    "wordA": "beer",
    "ipaA": "/bɪə/",
    "meaningZhA": "啤酒",
    "wordB": "bear",
    "ipaB": "/beə/",
    "meaningZhB": "熊"
  },
  {
    "id": "mp-087",
    "contrast": "/ɪə/ vs /eə/",
    "phonemeA": "ɪə",
    "phonemeB": "eə",
    "wordA": "peer",
    "ipaA": "/pɪə/",
    "meaningZhA": "同龄人",
    "wordB": "pear",
    "ipaB": "/peə/",
    "meaningZhB": "梨"
  },
  {
    "id": "mp-088",
    "contrast": "/ɪə/ vs /eə/",
    "phonemeA": "ɪə",
    "phonemeB": "eə",
    "wordA": "tear",
    "ipaA": "/tɪə/",
    "meaningZhA": "眼泪",
    "wordB": "tare",
    "ipaB": "/teə/",
    "meaningZhB": "皮重"
  },
  {
    "id": "mp-089",
    "contrast": "/ɪə/ vs /eə/",
    "phonemeA": "ɪə",
    "phonemeB": "eə",
    "wordA": "here",
    "ipaA": "/hɪə/",
    "meaningZhA": "这里",
    "wordB": "hair",
    "ipaB": "/heə/",
    "meaningZhB": "头发"
  },
  {
    "id": "mp-090",
    "contrast": "/ɪə/ vs /eə/",
    "phonemeA": "ɪə",
    "phonemeB": "eə",
    "wordA": "fear",
    "ipaA": "/fɪə/",
    "meaningZhA": "恐惧",
    "wordB": "fair",
    "ipaB": "/feə/",
    "meaningZhB": "公平的"
  },
  {
    "id": "mp-091",
    "contrast": "/ɪə/ vs /eə/",
    "phonemeA": "ɪə",
    "phonemeB": "eə",
    "wordA": "steer",
    "ipaA": "/stɪə/",
    "meaningZhA": "驾驶",
    "wordB": "stair",
    "ipaB": "/steə/",
    "meaningZhB": "楼梯"
  },
  {
    "id": "mp-092",
    "contrast": "/aɪ/ vs /ɔɪ/",
    "phonemeA": "aɪ",
    "phonemeB": "ɔɪ",
    "wordA": "buy",
    "ipaA": "/baɪ/",
    "meaningZhA": "买",
    "wordB": "boy",
    "ipaB": "/bɔɪ/",
    "meaningZhB": "男孩"
  },
  {
    "id": "mp-093",
    "contrast": "/aɪ/ vs /ɔɪ/",
    "phonemeA": "aɪ",
    "phonemeB": "ɔɪ",
    "wordA": "tie",
    "ipaA": "/taɪ/",
    "meaningZhA": "领带",
    "wordB": "toy",
    "ipaB": "/tɔɪ/",
    "meaningZhB": "玩具"
  },
  {
    "id": "mp-094",
    "contrast": "/aɪ/ vs /ɔɪ/",
    "phonemeA": "aɪ",
    "phonemeB": "ɔɪ",
    "wordA": "rye",
    "ipaA": "/raɪ/",
    "meaningZhA": "黑麦",
    "wordB": "Roy",
    "ipaB": "/rɔɪ/",
    "meaningZhB": "罗伊"
  },
  {
    "id": "mp-095",
    "contrast": "/aɪ/ vs /ɔɪ/",
    "phonemeA": "aɪ",
    "phonemeB": "ɔɪ",
    "wordA": "sigh",
    "ipaA": "/saɪ/",
    "meaningZhA": "叹气",
    "wordB": "soy",
    "ipaB": "/sɔɪ/",
    "meaningZhB": "大豆"
  },
  {
    "id": "mp-096",
    "contrast": "/ɑː/ vs /ʌ/",
    "phonemeA": "ɑː",
    "phonemeB": "ʌ",
    "wordA": "cart",
    "ipaA": "/kɑːt/",
    "meaningZhA": "马车",
    "wordB": "cut",
    "ipaB": "/kʌt/",
    "meaningZhB": "切"
  },
  {
    "id": "mp-097",
    "contrast": "/ɑː/ vs /ʌ/",
    "phonemeA": "ɑː",
    "phonemeB": "ʌ",
    "wordA": "heart",
    "ipaA": "/hɑːt/",
    "meaningZhA": "心",
    "wordB": "hut",
    "ipaB": "/hʌt/",
    "meaningZhB": "小屋"
  },
  {
    "id": "mp-098",
    "contrast": "/ɑː/ vs /ʌ/",
    "phonemeA": "ɑː",
    "phonemeB": "ʌ",
    "wordA": "barn",
    "ipaA": "/bɑːn/",
    "meaningZhA": "谷仓",
    "wordB": "bun",
    "ipaB": "/bʌn/",
    "meaningZhB": "小面包"
  },
  {
    "id": "mp-099",
    "contrast": "/ɑː/ vs /ʌ/",
    "phonemeA": "ɑː",
    "phonemeB": "ʌ",
    "wordA": "harm",
    "ipaA": "/hɑːm/",
    "meaningZhA": "伤害",
    "wordB": "hum",
    "ipaB": "/hʌm/",
    "meaningZhB": "哼"
  },
  {
    "id": "mp-100",
    "contrast": "/ɑː/ vs /ʌ/",
    "phonemeA": "ɑː",
    "phonemeB": "ʌ",
    "wordA": "calm",
    "ipaA": "/kɑːm/",
    "meaningZhA": "平静",
    "wordB": "come",
    "ipaB": "/kʌm/",
    "meaningZhB": "来"
  },
  {
    "id": "mp-101",
    "contrast": "/ɑː/ vs /ʌ/",
    "phonemeA": "ɑː",
    "phonemeB": "ʌ",
    "wordA": "park",
    "ipaA": "/pɑːk/",
    "meaningZhA": "公园",
    "wordB": "puck",
    "ipaB": "/pʌk/",
    "meaningZhB": "冰球"
  },
  {
    "id": "mp-102",
    "contrast": "/ɜː/ vs /ɔː/",
    "phonemeA": "ɜː",
    "phonemeB": "ɔː",
    "wordA": "bird",
    "ipaA": "/bɜːd/",
    "meaningZhA": "鸟",
    "wordB": "board",
    "ipaB": "/bɔːd/",
    "meaningZhB": "木板"
  },
  {
    "id": "mp-103",
    "contrast": "/ɜː/ vs /ɔː/",
    "phonemeA": "ɜː",
    "phonemeB": "ɔː",
    "wordA": "burn",
    "ipaA": "/bɜːn/",
    "meaningZhA": "燃烧",
    "wordB": "born",
    "ipaB": "/bɔːn/",
    "meaningZhB": "出生"
  },
  {
    "id": "mp-104",
    "contrast": "/ɜː/ vs /ɔː/",
    "phonemeA": "ɜː",
    "phonemeB": "ɔː",
    "wordA": "fur",
    "ipaA": "/fɜː/",
    "meaningZhA": "毛皮",
    "wordB": "four",
    "ipaB": "/fɔː/",
    "meaningZhB": "四"
  },
  {
    "id": "mp-105",
    "contrast": "/ɜː/ vs /ɔː/",
    "phonemeA": "ɜː",
    "phonemeB": "ɔː",
    "wordA": "sir",
    "ipaA": "/sɜː/",
    "meaningZhA": "先生",
    "wordB": "sore",
    "ipaB": "/sɔː/",
    "meaningZhB": "疼痛的"
  },
  {
    "id": "mp-106",
    "contrast": "/ɜː/ vs /ɔː/",
    "phonemeA": "ɜː",
    "phonemeB": "ɔː",
    "wordA": "fir",
    "ipaA": "/fɜː/",
    "meaningZhA": "冷杉",
    "wordB": "for",
    "ipaB": "/fɔː/",
    "meaningZhB": "为了"
  },
  {
    "id": "mp-107",
    "contrast": "/ɜː/ vs /ɔː/",
    "phonemeA": "ɜː",
    "phonemeB": "ɔː",
    "wordA": "shirt",
    "ipaA": "/ʃɜːt/",
    "meaningZhA": "衬衫",
    "wordB": "short",
    "ipaB": "/ʃɔːt/",
    "meaningZhB": "短的"
  },
  {
    "id": "mp-108",
    "contrast": "/uː/ vs /əʊ/",
    "phonemeA": "uː",
    "phonemeB": "əʊ",
    "wordA": "two",
    "ipaA": "/tuː/",
    "meaningZhA": "二",
    "wordB": "toe",
    "ipaB": "/təʊ/",
    "meaningZhB": "脚趾"
  },
  {
    "id": "mp-109",
    "contrast": "/uː/ vs /əʊ/",
    "phonemeA": "uː",
    "phonemeB": "əʊ",
    "wordA": "blue",
    "ipaA": "/bluː/",
    "meaningZhA": "蓝色",
    "wordB": "blow",
    "ipaB": "/bləʊ/",
    "meaningZhB": "吹"
  },
  {
    "id": "mp-110",
    "contrast": "/uː/ vs /əʊ/",
    "phonemeA": "uː",
    "phonemeB": "əʊ",
    "wordA": "shoe",
    "ipaA": "/ʃuː/",
    "meaningZhA": "鞋",
    "wordB": "show",
    "ipaB": "/ʃəʊ/",
    "meaningZhB": "展示"
  },
  {
    "id": "mp-111",
    "contrast": "/uː/ vs /əʊ/",
    "phonemeA": "uː",
    "phonemeB": "əʊ",
    "wordA": "do",
    "ipaA": "/duː/",
    "meaningZhA": "做",
    "wordB": "dough",
    "ipaB": "/dəʊ/",
    "meaningZhB": "面团"
  },
  {
    "id": "mp-112",
    "contrast": "/iː/ vs /eɪ/",
    "phonemeA": "iː",
    "phonemeB": "eɪ",
    "wordA": "see",
    "ipaA": "/siː/",
    "meaningZhA": "看见",
    "wordB": "say",
    "ipaB": "/seɪ/",
    "meaningZhB": "说"
  },
  {
    "id": "mp-113",
    "contrast": "/iː/ vs /eɪ/",
    "phonemeA": "iː",
    "phonemeB": "eɪ",
    "wordA": "pea",
    "ipaA": "/piː/",
    "meaningZhA": "豌豆",
    "wordB": "pay",
    "ipaB": "/peɪ/",
    "meaningZhB": "付钱"
  },
  {
    "id": "mp-114",
    "contrast": "/iː/ vs /eɪ/",
    "phonemeA": "iː",
    "phonemeB": "eɪ",
    "wordA": "be",
    "ipaA": "/biː/",
    "meaningZhA": "是",
    "wordB": "bay",
    "ipaB": "/beɪ/",
    "meaningZhB": "海湾"
  },
  {
    "id": "mp-115",
    "contrast": "/iː/ vs /eɪ/",
    "phonemeA": "iː",
    "phonemeB": "eɪ",
    "wordA": "key",
    "ipaA": "/kiː/",
    "meaningZhA": "钥匙",
    "wordB": "Kay",
    "ipaB": "/keɪ/",
    "meaningZhB": "凯"
  },
  {
    "id": "mp-116",
    "contrast": "/ʊə/ vs /ɔː/",
    "phonemeA": "ʊə",
    "phonemeB": "ɔː",
    "wordA": "tour",
    "ipaA": "/tʊə/",
    "meaningZhA": "旅行",
    "wordB": "tore",
    "ipaB": "/tɔː/",
    "meaningZhB": "撕（过去式）"
  },
  {
    "id": "mp-117",
    "contrast": "/ʊə/ vs /ɔː/",
    "phonemeA": "ʊə",
    "phonemeB": "ɔː",
    "wordA": "poor",
    "ipaA": "/pʊə/",
    "meaningZhA": "贫穷的",
    "wordB": "pour",
    "ipaB": "/pɔː/",
    "meaningZhB": "倒"
  },
  {
    "id": "mp-118",
    "contrast": "/ʊə/ vs /ɔː/",
    "phonemeA": "ʊə",
    "phonemeB": "ɔː",
    "wordA": "sure",
    "ipaA": "/ʃʊə/",
    "meaningZhA": "确定的",
    "wordB": "shore",
    "ipaB": "/ʃɔː/",
    "meaningZhB": "岸"
  },
  {
    "id": "mp-119",
    "contrast": "/p/ vs /b/",
    "phonemeA": "p",
    "phonemeB": "b",
    "wordA": "pat",
    "ipaA": "/pæt/",
    "meaningZhA": "轻拍",
    "wordB": "bat",
    "ipaB": "/bæt/",
    "meaningZhB": "蝙蝠"
  },
  {
    "id": "mp-120",
    "contrast": "/p/ vs /b/",
    "phonemeA": "p",
    "phonemeB": "b",
    "wordA": "pin",
    "ipaA": "/pɪn/",
    "meaningZhA": "别针",
    "wordB": "bin",
    "ipaB": "/bɪn/",
    "meaningZhB": "垃圾桶"
  },
  {
    "id": "mp-121",
    "contrast": "/p/ vs /b/",
    "phonemeA": "p",
    "phonemeB": "b",
    "wordA": "cap",
    "ipaA": "/kæp/",
    "meaningZhA": "帽子",
    "wordB": "cab",
    "ipaB": "/kæb/",
    "meaningZhB": "出租车"
  },
  {
    "id": "mp-122",
    "contrast": "/p/ vs /b/",
    "phonemeA": "p",
    "phonemeB": "b",
    "wordA": "pack",
    "ipaA": "/pæk/",
    "meaningZhA": "打包",
    "wordB": "back",
    "ipaB": "/bæk/",
    "meaningZhB": "后面"
  },
  {
    "id": "mp-123",
    "contrast": "/p/ vs /b/",
    "phonemeA": "p",
    "phonemeB": "b",
    "wordA": "pear",
    "ipaA": "/peə/",
    "meaningZhA": "梨",
    "wordB": "bear",
    "ipaB": "/beə/",
    "meaningZhB": "熊"
  },
  {
    "id": "mp-124",
    "contrast": "/p/ vs /b/",
    "phonemeA": "p",
    "phonemeB": "b",
    "wordA": "pole",
    "ipaA": "/pəʊl/",
    "meaningZhA": "杆",
    "wordB": "bowl",
    "ipaB": "/bəʊl/",
    "meaningZhB": "碗"
  },
  {
    "id": "mp-125",
    "contrast": "/p/ vs /b/",
    "phonemeA": "p",
    "phonemeB": "b",
    "wordA": "pig",
    "ipaA": "/pɪɡ/",
    "meaningZhA": "猪",
    "wordB": "big",
    "ipaB": "/bɪɡ/",
    "meaningZhB": "大的"
  },
  {
    "id": "mp-126",
    "contrast": "/p/ vs /b/",
    "phonemeA": "p",
    "phonemeB": "b",
    "wordA": "rope",
    "ipaA": "/rəʊp/",
    "meaningZhA": "绳",
    "wordB": "robe",
    "ipaB": "/rəʊb/",
    "meaningZhB": "长袍"
  },
  {
    "id": "mp-127",
    "contrast": "/p/ vs /b/",
    "phonemeA": "p",
    "phonemeB": "b",
    "wordA": "pay",
    "ipaA": "/peɪ/",
    "meaningZhA": "付",
    "wordB": "bay",
    "ipaB": "/beɪ/",
    "meaningZhB": "海湾"
  },
  {
    "id": "mp-128",
    "contrast": "/p/ vs /b/",
    "phonemeA": "p",
    "phonemeB": "b",
    "wordA": "peach",
    "ipaA": "/piːtʃ/",
    "meaningZhA": "桃子",
    "wordB": "beach",
    "ipaB": "/biːtʃ/",
    "meaningZhB": "海滩"
  },
  {
    "id": "mp-129",
    "contrast": "/p/ vs /b/",
    "phonemeA": "p",
    "phonemeB": "b",
    "wordA": "pea",
    "ipaA": "/piː/",
    "meaningZhA": "豌豆",
    "wordB": "bee",
    "ipaB": "/biː/",
    "meaningZhB": "蜜蜂"
  },
  {
    "id": "mp-130",
    "contrast": "/p/ vs /b/",
    "phonemeA": "p",
    "phonemeB": "b",
    "wordA": "pull",
    "ipaA": "/pʊl/",
    "meaningZhA": "拉",
    "wordB": "bull",
    "ipaB": "/bʊl/",
    "meaningZhB": "公牛"
  },
  {
    "id": "mp-131",
    "contrast": "/p/ vs /b/",
    "phonemeA": "p",
    "phonemeB": "b",
    "wordA": "prick",
    "ipaA": "/prɪk/",
    "meaningZhA": "刺",
    "wordB": "brick",
    "ipaB": "/brɪk/",
    "meaningZhB": "砖"
  },
  {
    "id": "mp-132",
    "contrast": "/p/ vs /b/",
    "phonemeA": "p",
    "phonemeB": "b",
    "wordA": "rip",
    "ipaA": "/rɪp/",
    "meaningZhA": "撕",
    "wordB": "rib",
    "ipaB": "/rɪb/",
    "meaningZhB": "肋骨"
  },
  {
    "id": "mp-133",
    "contrast": "/p/ vs /b/",
    "phonemeA": "p",
    "phonemeB": "b",
    "wordA": "cup",
    "ipaA": "/kʌp/",
    "meaningZhA": "杯子",
    "wordB": "cub",
    "ipaB": "/kʌb/",
    "meaningZhB": "幼崽"
  },
  {
    "id": "mp-134",
    "contrast": "/t/ vs /d/",
    "phonemeA": "t",
    "phonemeB": "d",
    "wordA": "ten",
    "ipaA": "/ten/",
    "meaningZhA": "十",
    "wordB": "den",
    "ipaB": "/den/",
    "meaningZhB": "兽穴"
  },
  {
    "id": "mp-135",
    "contrast": "/t/ vs /d/",
    "phonemeA": "t",
    "phonemeB": "d",
    "wordA": "tie",
    "ipaA": "/taɪ/",
    "meaningZhA": "领带",
    "wordB": "die",
    "ipaB": "/daɪ/",
    "meaningZhB": "死"
  },
  {
    "id": "mp-136",
    "contrast": "/t/ vs /d/",
    "phonemeA": "t",
    "phonemeB": "d",
    "wordA": "town",
    "ipaA": "/taʊn/",
    "meaningZhA": "城镇",
    "wordB": "down",
    "ipaB": "/daʊn/",
    "meaningZhB": "向下"
  },
  {
    "id": "mp-137",
    "contrast": "/t/ vs /d/",
    "phonemeA": "t",
    "phonemeB": "d",
    "wordA": "seat",
    "ipaA": "/siːt/",
    "meaningZhA": "座位",
    "wordB": "seed",
    "ipaB": "/siːd/",
    "meaningZhB": "种子"
  },
  {
    "id": "mp-138",
    "contrast": "/t/ vs /d/",
    "phonemeA": "t",
    "phonemeB": "d",
    "wordA": "coat",
    "ipaA": "/kəʊt/",
    "meaningZhA": "外套",
    "wordB": "code",
    "ipaB": "/kəʊd/",
    "meaningZhB": "代码"
  },
  {
    "id": "mp-139",
    "contrast": "/t/ vs /d/",
    "phonemeA": "t",
    "phonemeB": "d",
    "wordA": "wrote",
    "ipaA": "/rəʊt/",
    "meaningZhA": "写（过去式）",
    "wordB": "road",
    "ipaB": "/rəʊd/",
    "meaningZhB": "路"
  },
  {
    "id": "mp-140",
    "contrast": "/t/ vs /d/",
    "phonemeA": "t",
    "phonemeB": "d",
    "wordA": "try",
    "ipaA": "/traɪ/",
    "meaningZhA": "尝试",
    "wordB": "dry",
    "ipaB": "/draɪ/",
    "meaningZhB": "干燥的"
  },
  {
    "id": "mp-141",
    "contrast": "/t/ vs /d/",
    "phonemeA": "t",
    "phonemeB": "d",
    "wordA": "tear",
    "ipaA": "/teə/",
    "meaningZhA": "撕",
    "wordB": "dare",
    "ipaB": "/deə/",
    "meaningZhB": "敢"
  },
  {
    "id": "mp-142",
    "contrast": "/t/ vs /d/",
    "phonemeA": "t",
    "phonemeB": "d",
    "wordA": "tip",
    "ipaA": "/tɪp/",
    "meaningZhA": "提示",
    "wordB": "dip",
    "ipaB": "/dɪp/",
    "meaningZhB": "蘸"
  },
  {
    "id": "mp-143",
    "contrast": "/t/ vs /d/",
    "phonemeA": "t",
    "phonemeB": "d",
    "wordA": "tent",
    "ipaA": "/tent/",
    "meaningZhA": "帐篷",
    "wordB": "dent",
    "ipaB": "/dent/",
    "meaningZhB": "凹痕"
  },
  {
    "id": "mp-144",
    "contrast": "/k/ vs /ɡ/",
    "phonemeA": "k",
    "phonemeB": "ɡ",
    "wordA": "cap",
    "ipaA": "/kæp/",
    "meaningZhA": "帽子",
    "wordB": "gap",
    "ipaB": "/ɡæp/",
    "meaningZhB": "缺口"
  },
  {
    "id": "mp-145",
    "contrast": "/k/ vs /ɡ/",
    "phonemeA": "k",
    "phonemeB": "ɡ",
    "wordA": "coat",
    "ipaA": "/kəʊt/",
    "meaningZhA": "外套",
    "wordB": "goat",
    "ipaB": "/ɡəʊt/",
    "meaningZhB": "山羊"
  },
  {
    "id": "mp-146",
    "contrast": "/k/ vs /ɡ/",
    "phonemeA": "k",
    "phonemeB": "ɡ",
    "wordA": "back",
    "ipaA": "/bæk/",
    "meaningZhA": "后面",
    "wordB": "bag",
    "ipaB": "/bæɡ/",
    "meaningZhB": "包"
  },
  {
    "id": "mp-147",
    "contrast": "/k/ vs /ɡ/",
    "phonemeA": "k",
    "phonemeB": "ɡ",
    "wordA": "pick",
    "ipaA": "/pɪk/",
    "meaningZhA": "挑选",
    "wordB": "pig",
    "ipaB": "/pɪɡ/",
    "meaningZhB": "猪"
  },
  {
    "id": "mp-148",
    "contrast": "/k/ vs /ɡ/",
    "phonemeA": "k",
    "phonemeB": "ɡ",
    "wordA": "class",
    "ipaA": "/klɑːs/",
    "meaningZhA": "班级",
    "wordB": "glass",
    "ipaB": "/ɡlɑːs/",
    "meaningZhB": "玻璃"
  },
  {
    "id": "mp-149",
    "contrast": "/k/ vs /ɡ/",
    "phonemeA": "k",
    "phonemeB": "ɡ",
    "wordA": "curl",
    "ipaA": "/kɜːl/",
    "meaningZhA": "卷曲",
    "wordB": "girl",
    "ipaB": "/ɡɜːl/",
    "meaningZhB": "女孩"
  },
  {
    "id": "mp-150",
    "contrast": "/k/ vs /ɡ/",
    "phonemeA": "k",
    "phonemeB": "ɡ",
    "wordA": "card",
    "ipaA": "/kɑːd/",
    "meaningZhA": "卡片",
    "wordB": "guard",
    "ipaB": "/ɡɑːd/",
    "meaningZhB": "守卫"
  },
  {
    "id": "mp-151",
    "contrast": "/k/ vs /ɡ/",
    "phonemeA": "k",
    "phonemeB": "ɡ",
    "wordA": "kale",
    "ipaA": "/keɪl/",
    "meaningZhA": "羽衣甘蓝",
    "wordB": "gale",
    "ipaB": "/ɡeɪl/",
    "meaningZhB": "大风"
  },
  {
    "id": "mp-152",
    "contrast": "/k/ vs /ɡ/",
    "phonemeA": "k",
    "phonemeB": "ɡ",
    "wordA": "crate",
    "ipaA": "/kreɪt/",
    "meaningZhA": "板条箱",
    "wordB": "grate",
    "ipaB": "/ɡreɪt/",
    "meaningZhB": "磨碎"
  },
  {
    "id": "mp-153",
    "contrast": "/k/ vs /ɡ/",
    "phonemeA": "k",
    "phonemeB": "ɡ",
    "wordA": "crow",
    "ipaA": "/krəʊ/",
    "meaningZhA": "乌鸦",
    "wordB": "grow",
    "ipaB": "/ɡrəʊ/",
    "meaningZhB": "生长"
  },
  {
    "id": "mp-154",
    "contrast": "/f/ vs /v/",
    "phonemeA": "f",
    "phonemeB": "v",
    "wordA": "fan",
    "ipaA": "/fæn/",
    "meaningZhA": "风扇",
    "wordB": "van",
    "ipaB": "/væn/",
    "meaningZhB": "货车"
  },
  {
    "id": "mp-155",
    "contrast": "/f/ vs /v/",
    "phonemeA": "f",
    "phonemeB": "v",
    "wordA": "few",
    "ipaA": "/fjuː/",
    "meaningZhA": "很少",
    "wordB": "view",
    "ipaB": "/vjuː/",
    "meaningZhB": "景色"
  },
  {
    "id": "mp-156",
    "contrast": "/f/ vs /v/",
    "phonemeA": "f",
    "phonemeB": "v",
    "wordA": "leaf",
    "ipaA": "/liːf/",
    "meaningZhA": "叶子",
    "wordB": "leave",
    "ipaB": "/liːv/",
    "meaningZhB": "离开"
  },
  {
    "id": "mp-157",
    "contrast": "/f/ vs /v/",
    "phonemeA": "f",
    "phonemeB": "v",
    "wordA": "safe",
    "ipaA": "/seɪf/",
    "meaningZhA": "安全的",
    "wordB": "save",
    "ipaB": "/seɪv/",
    "meaningZhB": "保存"
  },
  {
    "id": "mp-158",
    "contrast": "/f/ vs /v/",
    "phonemeA": "f",
    "phonemeB": "v",
    "wordA": "ferry",
    "ipaA": "/ˈferi/",
    "meaningZhA": "渡船",
    "wordB": "very",
    "ipaB": "/ˈveri/",
    "meaningZhB": "非常"
  },
  {
    "id": "mp-159",
    "contrast": "/f/ vs /v/",
    "phonemeA": "f",
    "phonemeB": "v",
    "wordA": "fine",
    "ipaA": "/faɪn/",
    "meaningZhA": "好的",
    "wordB": "vine",
    "ipaB": "/vaɪn/",
    "meaningZhB": "藤"
  },
  {
    "id": "mp-160",
    "contrast": "/f/ vs /v/",
    "phonemeA": "f",
    "phonemeB": "v",
    "wordA": "fat",
    "ipaA": "/fæt/",
    "meaningZhA": "胖的",
    "wordB": "vat",
    "ipaB": "/væt/",
    "meaningZhB": "大桶"
  },
  {
    "id": "mp-161",
    "contrast": "/f/ vs /v/",
    "phonemeA": "f",
    "phonemeB": "v",
    "wordA": "feel",
    "ipaA": "/fiːl/",
    "meaningZhA": "感觉",
    "wordB": "veal",
    "ipaB": "/viːl/",
    "meaningZhB": "小牛肉"
  },
  {
    "id": "mp-162",
    "contrast": "/f/ vs /v/",
    "phonemeA": "f",
    "phonemeB": "v",
    "wordA": "file",
    "ipaA": "/faɪl/",
    "meaningZhA": "文件",
    "wordB": "vile",
    "ipaB": "/vaɪl/",
    "meaningZhB": "卑鄙的"
  },
  {
    "id": "mp-163",
    "contrast": "/f/ vs /v/",
    "phonemeA": "f",
    "phonemeB": "v",
    "wordA": "proof",
    "ipaA": "/pruːf/",
    "meaningZhA": "证明",
    "wordB": "prove",
    "ipaB": "/pruːv/",
    "meaningZhB": "证明"
  },
  {
    "id": "mp-164",
    "contrast": "/s/ vs /z/",
    "phonemeA": "s",
    "phonemeB": "z",
    "wordA": "sue",
    "ipaA": "/suː/",
    "meaningZhA": "起诉",
    "wordB": "zoo",
    "ipaB": "/zuː/",
    "meaningZhB": "动物园"
  },
  {
    "id": "mp-165",
    "contrast": "/s/ vs /z/",
    "phonemeA": "s",
    "phonemeB": "z",
    "wordA": "bus",
    "ipaA": "/bʌs/",
    "meaningZhA": "公交车",
    "wordB": "buzz",
    "ipaB": "/bʌz/",
    "meaningZhB": "嗡嗡声"
  },
  {
    "id": "mp-166",
    "contrast": "/s/ vs /z/",
    "phonemeA": "s",
    "phonemeB": "z",
    "wordA": "price",
    "ipaA": "/praɪs/",
    "meaningZhA": "价格",
    "wordB": "prize",
    "ipaB": "/praɪz/",
    "meaningZhB": "奖品"
  },
  {
    "id": "mp-167",
    "contrast": "/s/ vs /z/",
    "phonemeA": "s",
    "phonemeB": "z",
    "wordA": "ice",
    "ipaA": "/aɪs/",
    "meaningZhA": "冰",
    "wordB": "eyes",
    "ipaB": "/aɪz/",
    "meaningZhB": "眼睛"
  },
  {
    "id": "mp-168",
    "contrast": "/s/ vs /z/",
    "phonemeA": "s",
    "phonemeB": "z",
    "wordA": "loose",
    "ipaA": "/luːs/",
    "meaningZhA": "松的",
    "wordB": "lose",
    "ipaB": "/luːz/",
    "meaningZhB": "失去"
  },
  {
    "id": "mp-169",
    "contrast": "/s/ vs /z/",
    "phonemeA": "s",
    "phonemeB": "z",
    "wordA": "sip",
    "ipaA": "/sɪp/",
    "meaningZhA": "啜饮",
    "wordB": "zip",
    "ipaB": "/zɪp/",
    "meaningZhB": "拉链"
  },
  {
    "id": "mp-170",
    "contrast": "/s/ vs /z/",
    "phonemeA": "s",
    "phonemeB": "z",
    "wordA": "seal",
    "ipaA": "/siːl/",
    "meaningZhA": "海豹",
    "wordB": "zeal",
    "ipaB": "/ziːl/",
    "meaningZhB": "热情"
  },
  {
    "id": "mp-171",
    "contrast": "/s/ vs /z/",
    "phonemeA": "s",
    "phonemeB": "z",
    "wordA": "race",
    "ipaA": "/reɪs/",
    "meaningZhA": "比赛",
    "wordB": "raise",
    "ipaB": "/reɪz/",
    "meaningZhB": "举起"
  },
  {
    "id": "mp-172",
    "contrast": "/ʃ/ vs /tʃ/",
    "phonemeA": "ʃ",
    "phonemeB": "tʃ",
    "wordA": "ship",
    "ipaA": "/ʃɪp/",
    "meaningZhA": "船",
    "wordB": "chip",
    "ipaB": "/tʃɪp/",
    "meaningZhB": "薯片"
  },
  {
    "id": "mp-173",
    "contrast": "/ʃ/ vs /tʃ/",
    "phonemeA": "ʃ",
    "phonemeB": "tʃ",
    "wordA": "shop",
    "ipaA": "/ʃɒp/",
    "meaningZhA": "商店",
    "wordB": "chop",
    "ipaB": "/tʃɒp/",
    "meaningZhB": "砍"
  },
  {
    "id": "mp-174",
    "contrast": "/ʃ/ vs /tʃ/",
    "phonemeA": "ʃ",
    "phonemeB": "tʃ",
    "wordA": "share",
    "ipaA": "/ʃeə/",
    "meaningZhA": "分享",
    "wordB": "chair",
    "ipaB": "/tʃeə/",
    "meaningZhB": "椅子"
  },
  {
    "id": "mp-175",
    "contrast": "/ʃ/ vs /tʃ/",
    "phonemeA": "ʃ",
    "phonemeB": "tʃ",
    "wordA": "wash",
    "ipaA": "/wɒʃ/",
    "meaningZhA": "洗",
    "wordB": "watch",
    "ipaB": "/wɒtʃ/",
    "meaningZhB": "看"
  },
  {
    "id": "mp-176",
    "contrast": "/ʃ/ vs /tʃ/",
    "phonemeA": "ʃ",
    "phonemeB": "tʃ",
    "wordA": "sheep",
    "ipaA": "/ʃiːp/",
    "meaningZhA": "羊",
    "wordB": "cheap",
    "ipaB": "/tʃiːp/",
    "meaningZhB": "便宜"
  },
  {
    "id": "mp-177",
    "contrast": "/ʃ/ vs /tʃ/",
    "phonemeA": "ʃ",
    "phonemeB": "tʃ",
    "wordA": "shoe",
    "ipaA": "/ʃuː/",
    "meaningZhA": "鞋",
    "wordB": "chew",
    "ipaB": "/tʃuː/",
    "meaningZhB": "咀嚼"
  },
  {
    "id": "mp-178",
    "contrast": "/ʃ/ vs /tʃ/",
    "phonemeA": "ʃ",
    "phonemeB": "tʃ",
    "wordA": "mash",
    "ipaA": "/mæʃ/",
    "meaningZhA": "捣碎",
    "wordB": "match",
    "ipaB": "/mætʃ/",
    "meaningZhB": "比赛"
  },
  {
    "id": "mp-179",
    "contrast": "/ʃ/ vs /tʃ/",
    "phonemeA": "ʃ",
    "phonemeB": "tʃ",
    "wordA": "wish",
    "ipaA": "/wɪʃ/",
    "meaningZhA": "希望",
    "wordB": "witch",
    "ipaB": "/wɪtʃ/",
    "meaningZhB": "女巫"
  },
  {
    "id": "mp-180",
    "contrast": "/tʃ/ vs /dʒ/",
    "phonemeA": "tʃ",
    "phonemeB": "dʒ",
    "wordA": "cheap",
    "ipaA": "/tʃiːp/",
    "meaningZhA": "便宜",
    "wordB": "jeep",
    "ipaB": "/dʒiːp/",
    "meaningZhB": "吉普车"
  },
  {
    "id": "mp-181",
    "contrast": "/tʃ/ vs /dʒ/",
    "phonemeA": "tʃ",
    "phonemeB": "dʒ",
    "wordA": "choke",
    "ipaA": "/tʃəʊk/",
    "meaningZhA": "窒息",
    "wordB": "joke",
    "ipaB": "/dʒəʊk/",
    "meaningZhB": "笑话"
  },
  {
    "id": "mp-182",
    "contrast": "/tʃ/ vs /dʒ/",
    "phonemeA": "tʃ",
    "phonemeB": "dʒ",
    "wordA": "chin",
    "ipaA": "/tʃɪn/",
    "meaningZhA": "下巴",
    "wordB": "gin",
    "ipaB": "/dʒɪn/",
    "meaningZhB": "杜松子酒"
  },
  {
    "id": "mp-183",
    "contrast": "/tʃ/ vs /dʒ/",
    "phonemeA": "tʃ",
    "phonemeB": "dʒ",
    "wordA": "chain",
    "ipaA": "/tʃeɪn/",
    "meaningZhA": "链条",
    "wordB": "Jane",
    "ipaB": "/dʒeɪn/",
    "meaningZhB": "简"
  },
  {
    "id": "mp-184",
    "contrast": "/tʃ/ vs /dʒ/",
    "phonemeA": "tʃ",
    "phonemeB": "dʒ",
    "wordA": "cherry",
    "ipaA": "/ˈtʃeri/",
    "meaningZhA": "樱桃",
    "wordB": "Jerry",
    "ipaB": "/ˈdʒeri/",
    "meaningZhB": "杰里"
  },
  {
    "id": "mp-185",
    "contrast": "/tʃ/ vs /dʒ/",
    "phonemeA": "tʃ",
    "phonemeB": "dʒ",
    "wordA": "larch",
    "ipaA": "/lɑːtʃ/",
    "meaningZhA": "落叶松",
    "wordB": "large",
    "ipaB": "/lɑːdʒ/",
    "meaningZhB": "大的"
  },
  {
    "id": "mp-186",
    "contrast": "/tʃ/ vs /dʒ/",
    "phonemeA": "tʃ",
    "phonemeB": "dʒ",
    "wordA": "batch",
    "ipaA": "/bætʃ/",
    "meaningZhA": "一批",
    "wordB": "badge",
    "ipaB": "/bædʒ/",
    "meaningZhB": "徽章"
  },
  {
    "id": "mp-187",
    "contrast": "/tʃ/ vs /dʒ/",
    "phonemeA": "tʃ",
    "phonemeB": "dʒ",
    "wordA": "rich",
    "ipaA": "/rɪtʃ/",
    "meaningZhA": "富有的",
    "wordB": "ridge",
    "ipaB": "/rɪdʒ/",
    "meaningZhB": "山脊"
  },
  {
    "id": "mp-188",
    "contrast": "/θ/ vs /t/",
    "phonemeA": "θ",
    "phonemeB": "t",
    "wordA": "thick",
    "ipaA": "/θɪk/",
    "meaningZhA": "厚的",
    "wordB": "tick",
    "ipaB": "/tɪk/",
    "meaningZhB": "滴答"
  },
  {
    "id": "mp-189",
    "contrast": "/θ/ vs /t/",
    "phonemeA": "θ",
    "phonemeB": "t",
    "wordA": "thin",
    "ipaA": "/θɪn/",
    "meaningZhA": "瘦的",
    "wordB": "tin",
    "ipaB": "/tɪn/",
    "meaningZhB": "锡罐"
  },
  {
    "id": "mp-190",
    "contrast": "/θ/ vs /t/",
    "phonemeA": "θ",
    "phonemeB": "t",
    "wordA": "thought",
    "ipaA": "/θɔːt/",
    "meaningZhA": "想（过去式）",
    "wordB": "taught",
    "ipaB": "/tɔːt/",
    "meaningZhB": "教（过去式）"
  },
  {
    "id": "mp-191",
    "contrast": "/θ/ vs /t/",
    "phonemeA": "θ",
    "phonemeB": "t",
    "wordA": "three",
    "ipaA": "/θriː/",
    "meaningZhA": "三",
    "wordB": "tree",
    "ipaB": "/triː/",
    "meaningZhB": "树"
  },
  {
    "id": "mp-192",
    "contrast": "/θ/ vs /t/",
    "phonemeA": "θ",
    "phonemeB": "t",
    "wordA": "bath",
    "ipaA": "/bɑːθ/",
    "meaningZhA": "洗澡",
    "wordB": "bat",
    "ipaB": "/bæt/",
    "meaningZhB": "蝙蝠"
  },
  {
    "id": "mp-193",
    "contrast": "/θ/ vs /t/",
    "phonemeA": "θ",
    "phonemeB": "t",
    "wordA": "theme",
    "ipaA": "/θiːm/",
    "meaningZhA": "主题",
    "wordB": "team",
    "ipaB": "/tiːm/",
    "meaningZhB": "团队"
  },
  {
    "id": "mp-194",
    "contrast": "/θ/ vs /s/",
    "phonemeA": "θ",
    "phonemeB": "s",
    "wordA": "think",
    "ipaA": "/θɪŋk/",
    "meaningZhA": "想",
    "wordB": "sink",
    "ipaB": "/sɪŋk/",
    "meaningZhB": "下沉"
  },
  {
    "id": "mp-195",
    "contrast": "/θ/ vs /s/",
    "phonemeA": "θ",
    "phonemeB": "s",
    "wordA": "thick",
    "ipaA": "/θɪk/",
    "meaningZhA": "厚的",
    "wordB": "sick",
    "ipaB": "/sɪk/",
    "meaningZhB": "生病的"
  },
  {
    "id": "mp-196",
    "contrast": "/θ/ vs /s/",
    "phonemeA": "θ",
    "phonemeB": "s",
    "wordA": "math",
    "ipaA": "/mæθ/",
    "meaningZhA": "数学",
    "wordB": "mass",
    "ipaB": "/mæs/",
    "meaningZhB": "大量"
  },
  {
    "id": "mp-197",
    "contrast": "/θ/ vs /s/",
    "phonemeA": "θ",
    "phonemeB": "s",
    "wordA": "path",
    "ipaA": "/pɑːθ/",
    "meaningZhA": "小路",
    "wordB": "pass",
    "ipaB": "/pɑːs/",
    "meaningZhB": "通过"
  },
  {
    "id": "mp-198",
    "contrast": "/θ/ vs /s/",
    "phonemeA": "θ",
    "phonemeB": "s",
    "wordA": "mouth",
    "ipaA": "/maʊθ/",
    "meaningZhA": "嘴",
    "wordB": "mouse",
    "ipaB": "/maʊs/",
    "meaningZhB": "老鼠"
  },
  {
    "id": "mp-199",
    "contrast": "/θ/ vs /s/",
    "phonemeA": "θ",
    "phonemeB": "s",
    "wordA": "faith",
    "ipaA": "/feɪθ/",
    "meaningZhA": "信念",
    "wordB": "face",
    "ipaB": "/feɪs/",
    "meaningZhB": "脸"
  },
  {
    "id": "mp-200",
    "contrast": "/θ/ vs /ð/",
    "phonemeA": "θ",
    "phonemeB": "ð",
    "wordA": "thigh",
    "ipaA": "/θaɪ/",
    "meaningZhA": "大腿",
    "wordB": "thy",
    "ipaB": "/ðaɪ/",
    "meaningZhB": "你的（古）"
  },
  {
    "id": "mp-201",
    "contrast": "/θ/ vs /ð/",
    "phonemeA": "θ",
    "phonemeB": "ð",
    "wordA": "teeth",
    "ipaA": "/tiːθ/",
    "meaningZhA": "牙齿",
    "wordB": "teethe",
    "ipaB": "/tiːð/",
    "meaningZhB": "长牙"
  },
  {
    "id": "mp-202",
    "contrast": "/θ/ vs /ð/",
    "phonemeA": "θ",
    "phonemeB": "ð",
    "wordA": "ether",
    "ipaA": "/ˈiːθə/",
    "meaningZhA": "醚",
    "wordB": "either",
    "ipaB": "/ˈaɪðə/",
    "meaningZhB": "两者之一"
  },
  {
    "id": "mp-203",
    "contrast": "/θ/ vs /ð/",
    "phonemeA": "θ",
    "phonemeB": "ð",
    "wordA": "breath",
    "ipaA": "/breθ/",
    "meaningZhA": "呼吸",
    "wordB": "breathe",
    "ipaB": "/briːð/",
    "meaningZhB": "呼吸"
  },
  {
    "id": "mp-204",
    "contrast": "/θ/ vs /ð/",
    "phonemeA": "θ",
    "phonemeB": "ð",
    "wordA": "sooth",
    "ipaA": "/suːθ/",
    "meaningZhA": "真实",
    "wordB": "soothe",
    "ipaB": "/suːð/",
    "meaningZhB": "安慰"
  },
  {
    "id": "mp-205",
    "contrast": "/l/ vs /r/",
    "phonemeA": "l",
    "phonemeB": "r",
    "wordA": "light",
    "ipaA": "/laɪt/",
    "meaningZhA": "光",
    "wordB": "right",
    "ipaB": "/raɪt/",
    "meaningZhB": "右边"
  },
  {
    "id": "mp-206",
    "contrast": "/l/ vs /r/",
    "phonemeA": "l",
    "phonemeB": "r",
    "wordA": "lead",
    "ipaA": "/liːd/",
    "meaningZhA": "领导",
    "wordB": "read",
    "ipaB": "/riːd/",
    "meaningZhB": "读"
  },
  {
    "id": "mp-207",
    "contrast": "/l/ vs /r/",
    "phonemeA": "l",
    "phonemeB": "r",
    "wordA": "play",
    "ipaA": "/pleɪ/",
    "meaningZhA": "玩",
    "wordB": "pray",
    "ipaB": "/preɪ/",
    "meaningZhB": "祈祷"
  },
  {
    "id": "mp-208",
    "contrast": "/l/ vs /r/",
    "phonemeA": "l",
    "phonemeB": "r",
    "wordA": "glass",
    "ipaA": "/ɡlɑːs/",
    "meaningZhA": "玻璃",
    "wordB": "grass",
    "ipaB": "/ɡrɑːs/",
    "meaningZhB": "草"
  },
  {
    "id": "mp-209",
    "contrast": "/l/ vs /r/",
    "phonemeA": "l",
    "phonemeB": "r",
    "wordA": "fly",
    "ipaA": "/flaɪ/",
    "meaningZhA": "飞",
    "wordB": "fry",
    "ipaB": "/fraɪ/",
    "meaningZhB": "煎"
  },
  {
    "id": "mp-210",
    "contrast": "/l/ vs /r/",
    "phonemeA": "l",
    "phonemeB": "r",
    "wordA": "collect",
    "ipaA": "/kəˈlekt/",
    "meaningZhA": "收集",
    "wordB": "correct",
    "ipaB": "/kəˈrekt/",
    "meaningZhB": "正确的"
  },
  {
    "id": "mp-211",
    "contrast": "/l/ vs /r/",
    "phonemeA": "l",
    "phonemeB": "r",
    "wordA": "lock",
    "ipaA": "/lɒk/",
    "meaningZhA": "锁",
    "wordB": "rock",
    "ipaB": "/rɒk/",
    "meaningZhB": "岩石"
  },
  {
    "id": "mp-212",
    "contrast": "/l/ vs /r/",
    "phonemeA": "l",
    "phonemeB": "r",
    "wordA": "lamb",
    "ipaA": "/læm/",
    "meaningZhA": "羔羊",
    "wordB": "ram",
    "ipaB": "/ræm/",
    "meaningZhB": "公羊"
  },
  {
    "id": "mp-213",
    "contrast": "/l/ vs /r/",
    "phonemeA": "l",
    "phonemeB": "r",
    "wordA": "liver",
    "ipaA": "/ˈlɪvə/",
    "meaningZhA": "肝",
    "wordB": "river",
    "ipaB": "/ˈrɪvə/",
    "meaningZhB": "河"
  },
  {
    "id": "mp-214",
    "contrast": "/l/ vs /r/",
    "phonemeA": "l",
    "phonemeB": "r",
    "wordA": "list",
    "ipaA": "/lɪst/",
    "meaningZhA": "列表",
    "wordB": "wrist",
    "ipaB": "/rɪst/",
    "meaningZhB": "手腕"
  },
  {
    "id": "mp-215",
    "contrast": "/m/ vs /n/",
    "phonemeA": "m",
    "phonemeB": "n",
    "wordA": "map",
    "ipaA": "/mæp/",
    "meaningZhA": "地图",
    "wordB": "nap",
    "ipaB": "/næp/",
    "meaningZhB": "小睡"
  },
  {
    "id": "mp-216",
    "contrast": "/m/ vs /n/",
    "phonemeA": "m",
    "phonemeB": "n",
    "wordA": "sum",
    "ipaA": "/sʌm/",
    "meaningZhA": "总和",
    "wordB": "sun",
    "ipaB": "/sʌn/",
    "meaningZhB": "太阳"
  },
  {
    "id": "mp-217",
    "contrast": "/m/ vs /n/",
    "phonemeA": "m",
    "phonemeB": "n",
    "wordA": "ram",
    "ipaA": "/ræm/",
    "meaningZhA": "公羊",
    "wordB": "ran",
    "ipaB": "/ræn/",
    "meaningZhB": "跑（过去式）"
  },
  {
    "id": "mp-218",
    "contrast": "/m/ vs /n/",
    "phonemeA": "m",
    "phonemeB": "n",
    "wordA": "met",
    "ipaA": "/met/",
    "meaningZhA": "遇见",
    "wordB": "net",
    "ipaB": "/net/",
    "meaningZhB": "网"
  },
  {
    "id": "mp-219",
    "contrast": "/m/ vs /n/",
    "phonemeA": "m",
    "phonemeB": "n",
    "wordA": "mine",
    "ipaA": "/maɪn/",
    "meaningZhA": "我的",
    "wordB": "nine",
    "ipaB": "/naɪn/",
    "meaningZhB": "九"
  },
  {
    "id": "mp-220",
    "contrast": "/m/ vs /n/",
    "phonemeA": "m",
    "phonemeB": "n",
    "wordA": "moon",
    "ipaA": "/muːn/",
    "meaningZhA": "月亮",
    "wordB": "noon",
    "ipaB": "/nuːn/",
    "meaningZhB": "中午"
  },
  {
    "id": "mp-221",
    "contrast": "/n/ vs /ŋ/",
    "phonemeA": "n",
    "phonemeB": "ŋ",
    "wordA": "sin",
    "ipaA": "/sɪn/",
    "meaningZhA": "罪",
    "wordB": "sing",
    "ipaB": "/sɪŋ/",
    "meaningZhB": "唱歌"
  },
  {
    "id": "mp-222",
    "contrast": "/n/ vs /ŋ/",
    "phonemeA": "n",
    "phonemeB": "ŋ",
    "wordA": "ban",
    "ipaA": "/bæn/",
    "meaningZhA": "禁止",
    "wordB": "bang",
    "ipaB": "/bæŋ/",
    "meaningZhB": "砰"
  },
  {
    "id": "mp-223",
    "contrast": "/n/ vs /ŋ/",
    "phonemeA": "n",
    "phonemeB": "ŋ",
    "wordA": "run",
    "ipaA": "/rʌn/",
    "meaningZhA": "跑",
    "wordB": "rung",
    "ipaB": "/rʌŋ/",
    "meaningZhB": "横档"
  },
  {
    "id": "mp-224",
    "contrast": "/n/ vs /ŋ/",
    "phonemeA": "n",
    "phonemeB": "ŋ",
    "wordA": "thin",
    "ipaA": "/θɪn/",
    "meaningZhA": "瘦的",
    "wordB": "thing",
    "ipaB": "/θɪŋ/",
    "meaningZhB": "东西"
  },
  {
    "id": "mp-225",
    "contrast": "/n/ vs /ŋ/",
    "phonemeA": "n",
    "phonemeB": "ŋ",
    "wordA": "sun",
    "ipaA": "/sʌn/",
    "meaningZhA": "太阳",
    "wordB": "sung",
    "ipaB": "/sʌŋ/",
    "meaningZhB": "唱（过去分词）"
  },
  {
    "id": "mp-226",
    "contrast": "/n/ vs /ŋ/",
    "phonemeA": "n",
    "phonemeB": "ŋ",
    "wordA": "win",
    "ipaA": "/wɪn/",
    "meaningZhA": "赢",
    "wordB": "wing",
    "ipaB": "/wɪŋ/",
    "meaningZhB": "翅膀"
  },
  {
    "id": "mp-227",
    "contrast": "/w/ vs /v/",
    "phonemeA": "w",
    "phonemeB": "v",
    "wordA": "wine",
    "ipaA": "/waɪn/",
    "meaningZhA": "酒",
    "wordB": "vine",
    "ipaB": "/vaɪn/",
    "meaningZhB": "藤"
  },
  {
    "id": "mp-228",
    "contrast": "/w/ vs /v/",
    "phonemeA": "w",
    "phonemeB": "v",
    "wordA": "west",
    "ipaA": "/west/",
    "meaningZhA": "西方",
    "wordB": "vest",
    "ipaB": "/vest/",
    "meaningZhB": "背心"
  },
  {
    "id": "mp-229",
    "contrast": "/w/ vs /v/",
    "phonemeA": "w",
    "phonemeB": "v",
    "wordA": "wet",
    "ipaA": "/wet/",
    "meaningZhA": "湿的",
    "wordB": "vet",
    "ipaB": "/vet/",
    "meaningZhB": "兽医"
  },
  {
    "id": "mp-230",
    "contrast": "/w/ vs /v/",
    "phonemeA": "w",
    "phonemeB": "v",
    "wordA": "wheel",
    "ipaA": "/wiːl/",
    "meaningZhA": "轮子",
    "wordB": "veal",
    "ipaB": "/viːl/",
    "meaningZhB": "小牛肉"
  },
  {
    "id": "mp-231",
    "contrast": "/w/ vs /v/",
    "phonemeA": "w",
    "phonemeB": "v",
    "wordA": "worse",
    "ipaA": "/wɜːs/",
    "meaningZhA": "更糟",
    "wordB": "verse",
    "ipaB": "/vɜːs/",
    "meaningZhB": "诗句"
  },
  {
    "id": "mp-232",
    "contrast": "/w/ vs /v/",
    "phonemeA": "w",
    "phonemeB": "v",
    "wordA": "wail",
    "ipaA": "/weɪl/",
    "meaningZhA": "哀号",
    "wordB": "veil",
    "ipaB": "/veɪl/",
    "meaningZhB": "面纱"
  },
  {
    "id": "mp-233",
    "contrast": "/h/ vs /∅/",
    "phonemeA": "h",
    "phonemeB": "∅",
    "wordA": "hat",
    "ipaA": "/hæt/",
    "meaningZhA": "帽子",
    "wordB": "at",
    "ipaB": "/æt/",
    "meaningZhB": "在"
  },
  {
    "id": "mp-234",
    "contrast": "/h/ vs /∅/",
    "phonemeA": "h",
    "phonemeB": "∅",
    "wordA": "heat",
    "ipaA": "/hiːt/",
    "meaningZhA": "热",
    "wordB": "eat",
    "ipaB": "/iːt/",
    "meaningZhB": "吃"
  },
  {
    "id": "mp-235",
    "contrast": "/h/ vs /∅/",
    "phonemeA": "h",
    "phonemeB": "∅",
    "wordA": "hair",
    "ipaA": "/heə/",
    "meaningZhA": "头发",
    "wordB": "air",
    "ipaB": "/eə/",
    "meaningZhB": "空气"
  },
  {
    "id": "mp-236",
    "contrast": "/h/ vs /∅/",
    "phonemeA": "h",
    "phonemeB": "∅",
    "wordA": "hold",
    "ipaA": "/həʊld/",
    "meaningZhA": "握住",
    "wordB": "old",
    "ipaB": "/əʊld/",
    "meaningZhB": "老的"
  },
  {
    "id": "mp-237",
    "contrast": "/h/ vs /∅/",
    "phonemeA": "h",
    "phonemeB": "∅",
    "wordA": "high",
    "ipaA": "/haɪ/",
    "meaningZhA": "高的",
    "wordB": "eye",
    "ipaB": "/aɪ/",
    "meaningZhB": "眼睛"
  },
  {
    "id": "mp-238",
    "contrast": "/h/ vs /∅/",
    "phonemeA": "h",
    "phonemeB": "∅",
    "wordA": "harm",
    "ipaA": "/hɑːm/",
    "meaningZhA": "伤害",
    "wordB": "arm",
    "ipaB": "/ɑːm/",
    "meaningZhB": "手臂"
  },
  {
    "id": "mp-239",
    "contrast": "/b/ vs /v/",
    "phonemeA": "b",
    "phonemeB": "v",
    "wordA": "berry",
    "ipaA": "/ˈberi/",
    "meaningZhA": "浆果",
    "wordB": "very",
    "ipaB": "/ˈveri/",
    "meaningZhB": "非常"
  },
  {
    "id": "mp-240",
    "contrast": "/b/ vs /v/",
    "phonemeA": "b",
    "phonemeB": "v",
    "wordA": "boat",
    "ipaA": "/bəʊt/",
    "meaningZhA": "船",
    "wordB": "vote",
    "ipaB": "/vəʊt/",
    "meaningZhB": "投票"
  },
  {
    "id": "mp-241",
    "contrast": "/b/ vs /v/",
    "phonemeA": "b",
    "phonemeB": "v",
    "wordA": "best",
    "ipaA": "/best/",
    "meaningZhA": "最好的",
    "wordB": "vest",
    "ipaB": "/vest/",
    "meaningZhB": "背心"
  },
  {
    "id": "mp-242",
    "contrast": "/b/ vs /v/",
    "phonemeA": "b",
    "phonemeB": "v",
    "wordA": "bow",
    "ipaA": "/bəʊ/",
    "meaningZhA": "弓",
    "wordB": "vow",
    "ipaB": "/vaʊ/",
    "meaningZhB": "誓言"
  },
  {
    "id": "mp-243",
    "contrast": "/d/ vs /ð/",
    "phonemeA": "d",
    "phonemeB": "ð",
    "wordA": "day",
    "ipaA": "/deɪ/",
    "meaningZhA": "天",
    "wordB": "they",
    "ipaB": "/ðeɪ/",
    "meaningZhB": "他们"
  },
  {
    "id": "mp-244",
    "contrast": "/d/ vs /ð/",
    "phonemeA": "d",
    "phonemeB": "ð",
    "wordA": "dare",
    "ipaA": "/deə/",
    "meaningZhA": "敢",
    "wordB": "there",
    "ipaB": "/ðeə/",
    "meaningZhB": "那里"
  },
  {
    "id": "mp-245",
    "contrast": "/d/ vs /ð/",
    "phonemeA": "d",
    "phonemeB": "ð",
    "wordA": "dough",
    "ipaA": "/dəʊ/",
    "meaningZhA": "面团",
    "wordB": "though",
    "ipaB": "/ðəʊ/",
    "meaningZhB": "虽然"
  },
  {
    "id": "mp-246",
    "contrast": "/d/ vs /ð/",
    "phonemeA": "d",
    "phonemeB": "ð",
    "wordA": "ladder",
    "ipaA": "/ˈlædə/",
    "meaningZhA": "梯子",
    "wordB": "lather",
    "ipaB": "/ˈlɑːðə/",
    "meaningZhB": "泡沫"
  },
  {
    "id": "mp-247",
    "contrast": "/s/ vs /ʃ/",
    "phonemeA": "s",
    "phonemeB": "ʃ",
    "wordA": "sip",
    "ipaA": "/sɪp/",
    "meaningZhA": "啜饮",
    "wordB": "ship",
    "ipaB": "/ʃɪp/",
    "meaningZhB": "船"
  },
  {
    "id": "mp-248",
    "contrast": "/s/ vs /ʃ/",
    "phonemeA": "s",
    "phonemeB": "ʃ",
    "wordA": "sock",
    "ipaA": "/sɒk/",
    "meaningZhA": "袜子",
    "wordB": "shock",
    "ipaB": "/ʃɒk/",
    "meaningZhB": "震惊"
  },
  {
    "id": "mp-249",
    "contrast": "/s/ vs /ʃ/",
    "phonemeA": "s",
    "phonemeB": "ʃ",
    "wordA": "save",
    "ipaA": "/seɪv/",
    "meaningZhA": "保存",
    "wordB": "shave",
    "ipaB": "/ʃeɪv/",
    "meaningZhB": "刮胡子"
  },
  {
    "id": "mp-250",
    "contrast": "/s/ vs /ʃ/",
    "phonemeA": "s",
    "phonemeB": "ʃ",
    "wordA": "seat",
    "ipaA": "/siːt/",
    "meaningZhA": "座位",
    "wordB": "sheet",
    "ipaB": "/ʃiːt/",
    "meaningZhB": "床单"
  },
  {
    "id": "mp-251",
    "contrast": "/s/ vs /ʃ/",
    "phonemeA": "s",
    "phonemeB": "ʃ",
    "wordA": "sort",
    "ipaA": "/sɔːt/",
    "meaningZhA": "分类",
    "wordB": "short",
    "ipaB": "/ʃɔːt/",
    "meaningZhB": "短的"
  },
  {
    "id": "mp-252",
    "contrast": "/s/ vs /ʃ/",
    "phonemeA": "s",
    "phonemeB": "ʃ",
    "wordA": "sun",
    "ipaA": "/sʌn/",
    "meaningZhA": "太阳",
    "wordB": "shun",
    "ipaB": "/ʃʌn/",
    "meaningZhB": "避开"
  },
  {
    "id": "mp-253",
    "contrast": "/f/ vs /θ/",
    "phonemeA": "f",
    "phonemeB": "θ",
    "wordA": "fin",
    "ipaA": "/fɪn/",
    "meaningZhA": "鳍",
    "wordB": "thin",
    "ipaB": "/θɪn/",
    "meaningZhB": "瘦的"
  },
  {
    "id": "mp-254",
    "contrast": "/f/ vs /θ/",
    "phonemeA": "f",
    "phonemeB": "θ",
    "wordA": "fought",
    "ipaA": "/fɔːt/",
    "meaningZhA": "战斗（过去式）",
    "wordB": "thought",
    "ipaB": "/θɔːt/",
    "meaningZhB": "想（过去式）"
  },
  {
    "id": "mp-255",
    "contrast": "/f/ vs /θ/",
    "phonemeA": "f",
    "phonemeB": "θ",
    "wordA": "first",
    "ipaA": "/fɜːst/",
    "meaningZhA": "第一",
    "wordB": "thirst",
    "ipaB": "/θɜːst/",
    "meaningZhB": "口渴"
  },
  {
    "id": "mp-256",
    "contrast": "/f/ vs /θ/",
    "phonemeA": "f",
    "phonemeB": "θ",
    "wordA": "free",
    "ipaA": "/friː/",
    "meaningZhA": "免费",
    "wordB": "three",
    "ipaB": "/θriː/",
    "meaningZhB": "三"
  },
  {
    "id": "mp-257",
    "contrast": "/p/ vs /f/",
    "phonemeA": "p",
    "phonemeB": "f",
    "wordA": "pan",
    "ipaA": "/pæn/",
    "meaningZhA": "平底锅",
    "wordB": "fan",
    "ipaB": "/fæn/",
    "meaningZhB": "风扇"
  },
  {
    "id": "mp-258",
    "contrast": "/p/ vs /f/",
    "phonemeA": "p",
    "phonemeB": "f",
    "wordA": "pin",
    "ipaA": "/pɪn/",
    "meaningZhA": "别针",
    "wordB": "fin",
    "ipaB": "/fɪn/",
    "meaningZhB": "鳍"
  },
  {
    "id": "mp-259",
    "contrast": "/p/ vs /f/",
    "phonemeA": "p",
    "phonemeB": "f",
    "wordA": "pile",
    "ipaA": "/paɪl/",
    "meaningZhA": "堆",
    "wordB": "file",
    "ipaB": "/faɪl/",
    "meaningZhB": "文件"
  },
  {
    "id": "mp-260",
    "contrast": "/p/ vs /f/",
    "phonemeA": "p",
    "phonemeB": "f",
    "wordA": "pray",
    "ipaA": "/preɪ/",
    "meaningZhA": "祈祷",
    "wordB": "fray",
    "ipaB": "/freɪ/",
    "meaningZhB": "磨损"
  },
  {
    "id": "mp-261",
    "contrast": "/b/ vs /m/",
    "phonemeA": "b",
    "phonemeB": "m",
    "wordA": "bat",
    "ipaA": "/bæt/",
    "meaningZhA": "蝙蝠",
    "wordB": "mat",
    "ipaB": "/mæt/",
    "meaningZhB": "垫子"
  },
  {
    "id": "mp-262",
    "contrast": "/b/ vs /m/",
    "phonemeA": "b",
    "phonemeB": "m",
    "wordA": "bark",
    "ipaA": "/bɑːk/",
    "meaningZhA": "吠叫",
    "wordB": "mark",
    "ipaB": "/mɑːk/",
    "meaningZhB": "标记"
  },
  {
    "id": "mp-263",
    "contrast": "/b/ vs /m/",
    "phonemeA": "b",
    "phonemeB": "m",
    "wordA": "bow",
    "ipaA": "/bəʊ/",
    "meaningZhA": "弓",
    "wordB": "mow",
    "ipaB": "/məʊ/",
    "meaningZhB": "割草"
  },
  {
    "id": "mp-264",
    "contrast": "/b/ vs /m/",
    "phonemeA": "b",
    "phonemeB": "m",
    "wordA": "bill",
    "ipaA": "/bɪl/",
    "meaningZhA": "账单",
    "wordB": "mill",
    "ipaB": "/mɪl/",
    "meaningZhB": "磨坊"
  },
  {
    "id": "mp-265",
    "contrast": "/k/ vs /t/",
    "phonemeA": "k",
    "phonemeB": "t",
    "wordA": "pick",
    "ipaA": "/pɪk/",
    "meaningZhA": "挑选",
    "wordB": "pit",
    "ipaB": "/pɪt/",
    "meaningZhB": "坑"
  },
  {
    "id": "mp-266",
    "contrast": "/k/ vs /t/",
    "phonemeA": "k",
    "phonemeB": "t",
    "wordA": "pack",
    "ipaA": "/pæk/",
    "meaningZhA": "打包",
    "wordB": "pat",
    "ipaB": "/pæt/",
    "meaningZhB": "轻拍"
  },
  {
    "id": "mp-267",
    "contrast": "/k/ vs /t/",
    "phonemeA": "k",
    "phonemeB": "t",
    "wordA": "cake",
    "ipaA": "/keɪk/",
    "meaningZhA": "蛋糕",
    "wordB": "Kate",
    "ipaB": "/keɪt/",
    "meaningZhB": "凯特"
  },
  {
    "id": "mp-268",
    "contrast": "/k/ vs /t/",
    "phonemeA": "k",
    "phonemeB": "t",
    "wordA": "sock",
    "ipaA": "/sɒk/",
    "meaningZhA": "袜子",
    "wordB": "sot",
    "ipaB": "/sɒt/",
    "meaningZhB": "酒鬼"
  },
  {
    "id": "mp-269",
    "contrast": "/ɡ/ vs /d/",
    "phonemeA": "ɡ",
    "phonemeB": "d",
    "wordA": "goat",
    "ipaA": "/ɡəʊt/",
    "meaningZhA": "山羊",
    "wordB": "dote",
    "ipaB": "/dəʊt/",
    "meaningZhB": "溺爱"
  },
  {
    "id": "mp-270",
    "contrast": "/ɡ/ vs /d/",
    "phonemeA": "ɡ",
    "phonemeB": "d",
    "wordA": "gap",
    "ipaA": "/ɡæp/",
    "meaningZhA": "缺口",
    "wordB": "dap",
    "ipaB": "/dæp/",
    "meaningZhB": "轻拍"
  },
  {
    "id": "mp-271",
    "contrast": "/ɡ/ vs /d/",
    "phonemeA": "ɡ",
    "phonemeB": "d",
    "wordA": "gun",
    "ipaA": "/ɡʌn/",
    "meaningZhA": "枪",
    "wordB": "dun",
    "ipaB": "/dʌn/",
    "meaningZhB": "催促"
  },
  {
    "id": "mp-272",
    "contrast": "/ɡ/ vs /d/",
    "phonemeA": "ɡ",
    "phonemeB": "d",
    "wordA": "gate",
    "ipaA": "/ɡeɪt/",
    "meaningZhA": "大门",
    "wordB": "date",
    "ipaB": "/deɪt/",
    "meaningZhB": "日期"
  },
  {
    "id": "mp-273",
    "contrast": "/r/ vs /w/",
    "phonemeA": "r",
    "phonemeB": "w",
    "wordA": "right",
    "ipaA": "/raɪt/",
    "meaningZhA": "右边",
    "wordB": "white",
    "ipaB": "/waɪt/",
    "meaningZhB": "白色"
  },
  {
    "id": "mp-274",
    "contrast": "/r/ vs /w/",
    "phonemeA": "r",
    "phonemeB": "w",
    "wordA": "read",
    "ipaA": "/riːd/",
    "meaningZhA": "读",
    "wordB": "weed",
    "ipaB": "/wiːd/",
    "meaningZhB": "杂草"
  },
  {
    "id": "mp-275",
    "contrast": "/r/ vs /w/",
    "phonemeA": "r",
    "phonemeB": "w",
    "wordA": "rest",
    "ipaA": "/rest/",
    "meaningZhA": "休息",
    "wordB": "west",
    "ipaB": "/west/",
    "meaningZhB": "西方"
  },
  {
    "id": "mp-276",
    "contrast": "/r/ vs /w/",
    "phonemeA": "r",
    "phonemeB": "w",
    "wordA": "rate",
    "ipaA": "/reɪt/",
    "meaningZhA": "比率",
    "wordB": "wait",
    "ipaB": "/weɪt/",
    "meaningZhB": "等待"
  },
  {
    "id": "mp-277",
    "contrast": "/t/ vs /tʃ/",
    "phonemeA": "t",
    "phonemeB": "tʃ",
    "wordA": "tip",
    "ipaA": "/tɪp/",
    "meaningZhA": "提示",
    "wordB": "chip",
    "ipaB": "/tʃɪp/",
    "meaningZhB": "薯片"
  },
  {
    "id": "mp-278",
    "contrast": "/t/ vs /tʃ/",
    "phonemeA": "t",
    "phonemeB": "tʃ",
    "wordA": "tin",
    "ipaA": "/tɪn/",
    "meaningZhA": "锡罐",
    "wordB": "chin",
    "ipaB": "/tʃɪn/",
    "meaningZhB": "下巴"
  },
  {
    "id": "mp-279",
    "contrast": "/t/ vs /tʃ/",
    "phonemeA": "t",
    "phonemeB": "tʃ",
    "wordA": "test",
    "ipaA": "/test/",
    "meaningZhA": "测试",
    "wordB": "chest",
    "ipaB": "/tʃest/",
    "meaningZhB": "胸部"
  },
  {
    "id": "mp-280",
    "contrast": "/t/ vs /tʃ/",
    "phonemeA": "t",
    "phonemeB": "tʃ",
    "wordA": "tore",
    "ipaA": "/tɔː/",
    "meaningZhA": "撕（过去式）",
    "wordB": "chore",
    "ipaB": "/tʃɔː/",
    "meaningZhB": "杂务"
  },
  {
    "id": "mp-281",
    "contrast": "/d/ vs /dʒ/",
    "phonemeA": "d",
    "phonemeB": "dʒ",
    "wordA": "deep",
    "ipaA": "/diːp/",
    "meaningZhA": "深的",
    "wordB": "jeep",
    "ipaB": "/dʒiːp/",
    "meaningZhB": "吉普车"
  },
  {
    "id": "mp-282",
    "contrast": "/d/ vs /dʒ/",
    "phonemeA": "d",
    "phonemeB": "dʒ",
    "wordA": "deer",
    "ipaA": "/dɪə/",
    "meaningZhA": "鹿",
    "wordB": "jeer",
    "ipaB": "/dʒɪə/",
    "meaningZhB": "嘲笑"
  },
  {
    "id": "mp-283",
    "contrast": "/d/ vs /dʒ/",
    "phonemeA": "d",
    "phonemeB": "dʒ",
    "wordA": "bad",
    "ipaA": "/bæd/",
    "meaningZhA": "坏的",
    "wordB": "badge",
    "ipaB": "/bædʒ/",
    "meaningZhB": "徽章"
  },
  {
    "id": "mp-284",
    "contrast": "/d/ vs /dʒ/",
    "phonemeA": "d",
    "phonemeB": "dʒ",
    "wordA": "dim",
    "ipaA": "/dɪm/",
    "meaningZhA": "昏暗的",
    "wordB": "Jim",
    "ipaB": "/dʒɪm/",
    "meaningZhB": "吉姆"
  },
  {
    "id": "mp-285",
    "contrast": "/p/ vs /t/",
    "phonemeA": "p",
    "phonemeB": "t",
    "wordA": "pack",
    "ipaA": "/pæk/",
    "meaningZhA": "打包",
    "wordB": "tack",
    "ipaB": "/tæk/",
    "meaningZhB": "图钉"
  },
  {
    "id": "mp-286",
    "contrast": "/p/ vs /t/",
    "phonemeA": "p",
    "phonemeB": "t",
    "wordA": "pat",
    "ipaA": "/pæt/",
    "meaningZhA": "轻拍",
    "wordB": "tat",
    "ipaB": "/tæt/",
    "meaningZhB": "劣质品"
  },
  {
    "id": "mp-287",
    "contrast": "/p/ vs /t/",
    "phonemeA": "p",
    "phonemeB": "t",
    "wordA": "pin",
    "ipaA": "/pɪn/",
    "meaningZhA": "别针",
    "wordB": "tin",
    "ipaB": "/tɪn/",
    "meaningZhB": "锡罐"
  },
  {
    "id": "mp-288",
    "contrast": "/p/ vs /t/",
    "phonemeA": "p",
    "phonemeB": "t",
    "wordA": "pale",
    "ipaA": "/peɪl/",
    "meaningZhA": "苍白的",
    "wordB": "tale",
    "ipaB": "/teɪl/",
    "meaningZhB": "故事"
  },
  {
    "id": "mp-289",
    "contrast": "/b/ vs /d/",
    "phonemeA": "b",
    "phonemeB": "d",
    "wordA": "bad",
    "ipaA": "/bæd/",
    "meaningZhA": "坏的",
    "wordB": "dad",
    "ipaB": "/dæd/",
    "meaningZhB": "爸爸"
  },
  {
    "id": "mp-290",
    "contrast": "/b/ vs /d/",
    "phonemeA": "b",
    "phonemeB": "d",
    "wordA": "bay",
    "ipaA": "/beɪ/",
    "meaningZhA": "海湾",
    "wordB": "day",
    "ipaB": "/deɪ/",
    "meaningZhB": "天"
  },
  {
    "id": "mp-291",
    "contrast": "/b/ vs /d/",
    "phonemeA": "b",
    "phonemeB": "d",
    "wordA": "bark",
    "ipaA": "/bɑːk/",
    "meaningZhA": "吠叫",
    "wordB": "dark",
    "ipaB": "/dɑːk/",
    "meaningZhB": "黑暗的"
  },
  {
    "id": "mp-292",
    "contrast": "/b/ vs /d/",
    "phonemeA": "b",
    "phonemeB": "d",
    "wordA": "bean",
    "ipaA": "/biːn/",
    "meaningZhA": "豆",
    "wordB": "dean",
    "ipaB": "/diːn/",
    "meaningZhB": "院长"
  },
  {
    "id": "mp-293",
    "contrast": "/k/ vs /p/",
    "phonemeA": "k",
    "phonemeB": "p",
    "wordA": "cat",
    "ipaA": "/kæt/",
    "meaningZhA": "猫",
    "wordB": "pat",
    "ipaB": "/pæt/",
    "meaningZhB": "轻拍"
  },
  {
    "id": "mp-294",
    "contrast": "/k/ vs /p/",
    "phonemeA": "k",
    "phonemeB": "p",
    "wordA": "cap",
    "ipaA": "/kæp/",
    "meaningZhA": "帽子",
    "wordB": "pap",
    "ipaB": "/pæp/",
    "meaningZhB": "糊状物"
  },
  {
    "id": "mp-295",
    "contrast": "/k/ vs /p/",
    "phonemeA": "k",
    "phonemeB": "p",
    "wordA": "curl",
    "ipaA": "/kɜːl/",
    "meaningZhA": "卷曲",
    "wordB": "pearl",
    "ipaB": "/pɜːl/",
    "meaningZhB": "珍珠"
  },
  {
    "id": "mp-296",
    "contrast": "/j/ vs /dʒ/",
    "phonemeA": "j",
    "phonemeB": "dʒ",
    "wordA": "yet",
    "ipaA": "/jet/",
    "meaningZhA": "jet",
    "wordB": "jet",
    "ipaB": "/jet/",
    "meaningZhB": "喷气机"
  },
  {
    "id": "mp-297",
    "contrast": "/j/ vs /dʒ/",
    "phonemeA": "j",
    "phonemeB": "dʒ",
    "wordA": "years",
    "ipaA": "/jɪəz/",
    "meaningZhA": "年（复数）",
    "wordB": "jeers",
    "ipaB": "/dʒɪəz/",
    "meaningZhB": "嘲笑"
  },
  {
    "id": "mp-298",
    "contrast": "/j/ vs /dʒ/",
    "phonemeA": "j",
    "phonemeB": "dʒ",
    "wordA": "yam",
    "ipaA": "/jæm/",
    "meaningZhA": "山药",
    "wordB": "jam",
    "ipaB": "/dʒæm/",
    "meaningZhB": "果酱"
  },
  {
    "id": "mp-299",
    "contrast": "/eə/ vs /ɜː/",
    "phonemeA": "eə",
    "phonemeB": "ɜː",
    "wordA": "bear",
    "ipaA": "/beə/",
    "meaningZhA": "熊",
    "wordB": "burr",
    "ipaB": "/bɜː/",
    "meaningZhB": "毛刺"
  },
  {
    "id": "mp-300",
    "contrast": "/eə/ vs /ɜː/",
    "phonemeA": "eə",
    "phonemeB": "ɜː",
    "wordA": "pear",
    "ipaA": "/peə/",
    "meaningZhA": "梨",
    "wordB": "purr",
    "ipaB": "/pɜː/",
    "meaningZhB": "咕噜声"
  }
];

export const wordStressItems: WordStressItem[] = [
  {
    "id": "ws-001",
    "word": "ideological",
    "ipa": "/ˌaɪdɪəˈlɒdʒɪkəl/",
    "syllables": 5,
    "stressedSyllable": 3,
    "meaningZh": "意识形态的",
    "tip": "The main stress falls on syllable 3 of 5; reduce the other syllables."
  },
  {
    "id": "ws-002",
    "word": "student",
    "ipa": "/ˈstjuːdənt/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "学生",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-003",
    "word": "magnet",
    "ipa": "/ˈmæɡnət/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "磁铁",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-004",
    "word": "Kanban",
    "ipa": "/ˈkænbæn/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "可视化工作流管理方法",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-005",
    "word": "folklore",
    "ipa": "/ˈfoʊklɔːr/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "民俗",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-006",
    "word": "ladder",
    "ipa": "/ˈlædər/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "梯子",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-007",
    "word": "primitive",
    "ipa": "/ˈprɪmətɪv/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "原始的",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-008",
    "word": "sociological",
    "ipa": "/ˌsoʊsiəˈlɑːdʒɪkəl/",
    "syllables": 5,
    "stressedSyllable": 3,
    "meaningZh": "社会学的",
    "tip": "The main stress falls on syllable 3 of 5; reduce the other syllables."
  },
  {
    "id": "ws-009",
    "word": "detect",
    "ipa": "/dɪˈtekt/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "察觉，检测",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-010",
    "word": "abolition",
    "ipa": "/ˌæbəˈlɪʃən/",
    "syllables": 4,
    "stressedSyllable": 3,
    "meaningZh": "废除",
    "tip": "The main stress falls on syllable 3 of 4; reduce the other syllables."
  },
  {
    "id": "ws-011",
    "word": "hostile",
    "ipa": "/ˈhɒstaɪl/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "敌对的",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-012",
    "word": "production",
    "ipa": "/prəˈdʌkʃən/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "大量制造商品的过程",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-013",
    "word": "malaria",
    "ipa": "/məˈlɛriə/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "疟疾",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-014",
    "word": "foreshadow",
    "ipa": "/fɔːrˈʃædoʊ/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "预示",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-015",
    "word": "compose",
    "ipa": "/kəmˈpəʊz/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "作曲",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-016",
    "word": "crystallize",
    "ipa": "/ˈkrɪstəlaɪz/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "结晶",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-017",
    "word": "consultancy",
    "ipa": "/kənˈsʌltənsi/",
    "syllables": 4,
    "stressedSyllable": 2,
    "meaningZh": "在某一领域提供专家建议的公司",
    "tip": "The main stress falls on syllable 2 of 4; reduce the other syllables."
  },
  {
    "id": "ws-018",
    "word": "stoicism",
    "ipa": "/ˈstoʊɪsɪzəm/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "斯多葛主义",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-019",
    "word": "challenge",
    "ipa": "/ˈtʃæl.ɪndʒ/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "挑战",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-020",
    "word": "theology",
    "ipa": "/θiˈɒlədʒi/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "神学",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-021",
    "word": "reengineering",
    "ipa": "/ˌriːenˈdʒɪˈnɪrɪŋ/",
    "syllables": 4,
    "stressedSyllable": 2,
    "meaningZh": "为提高效率而重新设计业务流程",
    "tip": "The main stress falls on syllable 2 of 4; reduce the other syllables."
  },
  {
    "id": "ws-022",
    "word": "exposure",
    "ipa": "/ɪkˈspoʊʒər/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "曝光",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-023",
    "word": "co-founder",
    "ipa": "/ˈkoʊ ˈfaʊndər/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "与另一人共同创立公司的人",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-024",
    "word": "SAML",
    "ipa": "/ˈsæməl/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "安全断言标记语言",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-025",
    "word": "capacious",
    "ipa": "/kəˈpeɪʃəs/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "内部空间很大的",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-026",
    "word": "deduct",
    "ipa": "/dɪˈdʌkt/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "从总数中减去一笔金额",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-027",
    "word": "atherosclerosis",
    "ipa": "/ˌæθəroʊskləˈroʊsɪs/",
    "syllables": 6,
    "stressedSyllable": 5,
    "meaningZh": "因斑块堆积导致的动脉硬化",
    "tip": "The main stress falls on syllable 5 of 6; reduce the other syllables."
  },
  {
    "id": "ws-028",
    "word": "misdemeanor",
    "ipa": "/ˌmɪsdɪˈmiːnər/",
    "syllables": 4,
    "stressedSyllable": 3,
    "meaningZh": "较不严重的刑事犯罪",
    "tip": "The main stress falls on syllable 3 of 4; reduce the other syllables."
  },
  {
    "id": "ws-029",
    "word": "mural",
    "ipa": "/ˈmjʊərəl/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "墙上的大型绘画",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-030",
    "word": "cement",
    "ipa": "/sɪˈment/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "水泥",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-031",
    "word": "erode",
    "ipa": "/ɪˈrəʊd/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "侵蚀",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-032",
    "word": "adjudicate",
    "ipa": "/əˈdʒuːdɪkeɪt/",
    "syllables": 4,
    "stressedSyllable": 2,
    "meaningZh": "对有争议事项作出正式判决",
    "tip": "The main stress falls on syllable 2 of 4; reduce the other syllables."
  },
  {
    "id": "ws-033",
    "word": "feeling",
    "ipa": "/ˈfiːlɪŋ/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "感觉",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-034",
    "word": "deforestation",
    "ipa": "/diːˌfɔːrɪˈsteɪʃən/",
    "syllables": 5,
    "stressedSyllable": 4,
    "meaningZh": "森林的砍伐",
    "tip": "The main stress falls on syllable 4 of 5; reduce the other syllables."
  },
  {
    "id": "ws-035",
    "word": "leadership",
    "ipa": "/ˈliːdərʃɪp/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "领导一个团队或组织的行为",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-036",
    "word": "legend",
    "ipa": "/ˈledʒənd/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "传说",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-037",
    "word": "spirituality",
    "ipa": "/ˌspɪrɪtʃuˈælɪti/",
    "syllables": 5,
    "stressedSyllable": 4,
    "meaningZh": "灵性",
    "tip": "The main stress falls on syllable 4 of 5; reduce the other syllables."
  },
  {
    "id": "ws-038",
    "word": "diminution",
    "ipa": "/ˌdɪmɪˈnjuːʃən/",
    "syllables": 4,
    "stressedSyllable": 3,
    "meaningZh": "在大小、范围或重要性上的减少",
    "tip": "The main stress falls on syllable 3 of 4; reduce the other syllables."
  },
  {
    "id": "ws-039",
    "word": "culmination",
    "ipa": "/ˌkʌlmɪˈneɪʃən/",
    "syllables": 4,
    "stressedSyllable": 3,
    "meaningZh": "最高点或高潮",
    "tip": "The main stress falls on syllable 3 of 4; reduce the other syllables."
  },
  {
    "id": "ws-040",
    "word": "patience",
    "ipa": "/ˈpeɪ.ʃəns/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "耐心",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-041",
    "word": "craftsman",
    "ipa": "/ˈkrɑːftsmən/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "工匠",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-042",
    "word": "foundation",
    "ipa": "/faʊnˈdeɪʃn/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "基础",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-043",
    "word": "archaeological",
    "ipa": "/ˌɑːrkiəˈlɒdʒɪkəl/",
    "syllables": 5,
    "stressedSyllable": 3,
    "meaningZh": "考古学的",
    "tip": "The main stress falls on syllable 3 of 5; reduce the other syllables."
  },
  {
    "id": "ws-044",
    "word": "simulation",
    "ipa": "/ˌsɪmjuˈleɪʃən/",
    "syllables": 4,
    "stressedSyllable": 3,
    "meaningZh": "对过程的模拟",
    "tip": "The main stress falls on syllable 3 of 4; reduce the other syllables."
  },
  {
    "id": "ws-045",
    "word": "operate",
    "ipa": "/ˈɒpəreɪt/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "操作",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-046",
    "word": "pursue",
    "ipa": "/pərˈsuː/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "追求",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-047",
    "word": "dilute",
    "ipa": "/daɪˈluːt/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "稀释",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-048",
    "word": "allele",
    "ipa": "/əˈliːl/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "等位基因",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-049",
    "word": "sandwich",
    "ipa": "/ˈsænwɪtʃ/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "三明治",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-050",
    "word": "elastic",
    "ipa": "/ɪˈlæstɪk/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "有弹性的",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-051",
    "word": "fundamental",
    "ipa": "/ˌfʌndəˈmentəl/",
    "syllables": 4,
    "stressedSyllable": 3,
    "meaningZh": "基本的",
    "tip": "The main stress falls on syllable 3 of 4; reduce the other syllables."
  },
  {
    "id": "ws-052",
    "word": "cajole",
    "ipa": "/kəˈdʒoʊl/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "哄劝",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-053",
    "word": "canon",
    "ipa": "/ˈkænən/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "正典",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-054",
    "word": "exclusion",
    "ipa": "/ɪkˈskluːʒən/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "排斥",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-055",
    "word": "region",
    "ipa": "/ˈriːdʒən/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "地区",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-056",
    "word": "teacher",
    "ipa": "/ˈtiːtʃər/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "老师",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-057",
    "word": "cross-sectional",
    "ipa": "/krɒs ˈsekʃənəl/",
    "syllables": 4,
    "stressedSyllable": 2,
    "meaningZh": "横截面的",
    "tip": "The main stress falls on syllable 2 of 4; reduce the other syllables."
  },
  {
    "id": "ws-058",
    "word": "antithetical",
    "ipa": "/ˌæntɪˈθɛtɪkəl/",
    "syllables": 5,
    "stressedSyllable": 3,
    "meaningZh": "直接对立或对比的",
    "tip": "The main stress falls on syllable 3 of 5; reduce the other syllables."
  },
  {
    "id": "ws-059",
    "word": "reprehensible",
    "ipa": "/ˌrɛprɪˈhɛnsəbəl/",
    "syllables": 5,
    "stressedSyllable": 3,
    "meaningZh": "应受谴责的",
    "tip": "The main stress falls on syllable 3 of 5; reduce the other syllables."
  },
  {
    "id": "ws-060",
    "word": "atom",
    "ipa": "/ˈætəm/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "原子",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-061",
    "word": "notation",
    "ipa": "/noʊˈteɪʃən/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "记谱法",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-062",
    "word": "resemble",
    "ipa": "/rɪˈzembəl/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "像",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-063",
    "word": "manage",
    "ipa": "/ˈmænɪdʒ/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "管理",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-064",
    "word": "semaphore",
    "ipa": "/ˈsɛməfɔːr/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "同步原语",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-065",
    "word": "nihilist",
    "ipa": "/ˈnaɪɪlɪst/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "虚无主义者",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-066",
    "word": "sinusitis",
    "ipa": "/ˌsaɪnəˈsaɪtɪs/",
    "syllables": 4,
    "stressedSyllable": 3,
    "meaningZh": "鼻窦炎",
    "tip": "The main stress falls on syllable 3 of 4; reduce the other syllables."
  },
  {
    "id": "ws-067",
    "word": "bottom-line",
    "ipa": "/ˈbɑːtəm ˈlaɪn/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "最终的净财务结果",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-068",
    "word": "freezing",
    "ipa": "/ˈfriːzɪŋ/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "极冷的",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-069",
    "word": "remission",
    "ipa": "/rɪˈmɪʃən/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "缓解",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-070",
    "word": "caricature",
    "ipa": "/ˈkærɪkətʃər/",
    "syllables": 4,
    "stressedSyllable": 1,
    "meaningZh": "漫画",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-071",
    "word": "gravitational",
    "ipa": "/ˌɡrævɪˈteɪʃənəl/",
    "syllables": 5,
    "stressedSyllable": 3,
    "meaningZh": "重力的",
    "tip": "The main stress falls on syllable 3 of 5; reduce the other syllables."
  },
  {
    "id": "ws-072",
    "word": "reputation",
    "ipa": "/ˌrepjəˈteɪʃən/",
    "syllables": 4,
    "stressedSyllable": 3,
    "meaningZh": "名声",
    "tip": "The main stress falls on syllable 3 of 4; reduce the other syllables."
  },
  {
    "id": "ws-073",
    "word": "employer",
    "ipa": "/ɪmˈplɔɪər/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "为工人劳动支付报酬的人或公司",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-074",
    "word": "high-yield",
    "ipa": "/ˈhaɪ ˈjiːld/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "提供高于市场典型水平回报的，伴随更大风险",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-075",
    "word": "covert",
    "ipa": "/ˈkoʊvɜːrt/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "秘密的",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-076",
    "word": "abnegation",
    "ipa": "/ˌæbnɪˈɡeɪʃn/",
    "syllables": 3,
    "stressedSyllable": 3,
    "meaningZh": "放弃",
    "tip": "The main stress falls on syllable 3 of 3; reduce the other syllables."
  },
  {
    "id": "ws-077",
    "word": "merciless",
    "ipa": "/ˈmɜːsɪləs/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "残忍的",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-078",
    "word": "embolism",
    "ipa": "/ˈɛmbəlɪzəm/",
    "syllables": 4,
    "stressedSyllable": 1,
    "meaningZh": "血栓阻塞血管",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-079",
    "word": "rainforest",
    "ipa": "/ˈreɪnfɒrɪst/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "雨林",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-080",
    "word": "chronic",
    "ipa": "/ˈkrɒnɪk/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "慢性的",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-081",
    "word": "ceramics",
    "ipa": "/səˈræmɪks/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "用黏土制造物品的艺术",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-082",
    "word": "basic",
    "ipa": "/ˈbeɪsɪk/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "基本的",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-083",
    "word": "quarantine",
    "ipa": "/ˈkwɑːrəntiːn/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "为防止疾病传播的隔离",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-084",
    "word": "movement",
    "ipa": "/ˈmuːvmənt/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "运动",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-085",
    "word": "framework",
    "ipa": "/ˈfreɪmwɜːrk/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "用于开发软件的平台",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-086",
    "word": "exponential",
    "ipa": "/ˌekspəˈnenʃl/",
    "syllables": 3,
    "stressedSyllable": 3,
    "meaningZh": "指数级的",
    "tip": "The main stress falls on syllable 3 of 3; reduce the other syllables."
  },
  {
    "id": "ws-087",
    "word": "center",
    "ipa": "/ˈsentər/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "中心",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-088",
    "word": "incision",
    "ipa": "/ɪnˈsɪʒən/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "手术切口",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-089",
    "word": "yellow",
    "ipa": "/ˈjeloʊ/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "黄色",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-090",
    "word": "reactionary",
    "ipa": "/riˈækʃənəri/",
    "syllables": 4,
    "stressedSyllable": 2,
    "meaningZh": "反动的",
    "tip": "The main stress falls on syllable 2 of 4; reduce the other syllables."
  },
  {
    "id": "ws-091",
    "word": "emigrant",
    "ipa": "/ˈemɪɡrənt/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "移居者",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-092",
    "word": "pocket",
    "ipa": "/ˈpɒkɪt/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "口袋",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-093",
    "word": "surrealism",
    "ipa": "/səˈriːəlɪzəm/",
    "syllables": 4,
    "stressedSyllable": 2,
    "meaningZh": "超现实主义",
    "tip": "The main stress falls on syllable 2 of 4; reduce the other syllables."
  },
  {
    "id": "ws-094",
    "word": "eternity",
    "ipa": "/ɪˈtɜːnɪti/",
    "syllables": 4,
    "stressedSyllable": 2,
    "meaningZh": "永恒",
    "tip": "The main stress falls on syllable 2 of 4; reduce the other syllables."
  },
  {
    "id": "ws-095",
    "word": "serfdom",
    "ipa": "/ˈsɜːrfdəm/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "农奴制",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-096",
    "word": "lucid",
    "ipa": "/ˈluːsɪd/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "表达清楚的",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-097",
    "word": "arrange",
    "ipa": "/əˈreɪndʒ/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "安排",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-098",
    "word": "customs",
    "ipa": "/ˈkʌs.təmz/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "海关",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-099",
    "word": "vaccine",
    "ipa": "/vækˈsiːn/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "刺激免疫的物质",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-100",
    "word": "cancel",
    "ipa": "/ˈkænsəl/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "取消",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-101",
    "word": "musical",
    "ipa": "/ˈmjuːzɪkəl/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "音乐的",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-102",
    "word": "constant",
    "ipa": "/ˈkɒnstənt/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "恒定的",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-103",
    "word": "immaterial",
    "ipa": "/ˌɪməˈtɪriəl/",
    "syllables": 4,
    "stressedSyllable": 3,
    "meaningZh": "无关紧要的",
    "tip": "The main stress falls on syllable 3 of 4; reduce the other syllables."
  },
  {
    "id": "ws-104",
    "word": "ameliorate",
    "ipa": "/əˈmiːliəreɪt/",
    "syllables": 4,
    "stressedSyllable": 2,
    "meaningZh": "改善",
    "tip": "The main stress falls on syllable 2 of 4; reduce the other syllables."
  },
  {
    "id": "ws-105",
    "word": "apocryphal",
    "ipa": "/əˈpɒkrɪfəl/",
    "syllables": 4,
    "stressedSyllable": 2,
    "meaningZh": "真实性存疑的",
    "tip": "The main stress falls on syllable 2 of 4; reduce the other syllables."
  },
  {
    "id": "ws-106",
    "word": "question",
    "ipa": "/ˈkwestʃən/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "问题",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-107",
    "word": "confer",
    "ipa": "/kənˈfɜːr/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "商议",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-108",
    "word": "detritus",
    "ipa": "/dɪˈtraɪtəs/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "碎屑",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-109",
    "word": "accede",
    "ipa": "/əkˈsiːd/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "正式加入协议",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-110",
    "word": "encryption",
    "ipa": "/ɪnˈkrɪpʃən/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "将数据转换为代码以确保安全",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-111",
    "word": "armistice",
    "ipa": "/ˈɑːmɪstɪs/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "停战",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-112",
    "word": "imagine",
    "ipa": "/ɪˈmædʒɪn/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "想象",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-113",
    "word": "flotation",
    "ipa": "/floʊˈteɪʃən/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "公司在证券交易所上市的过程",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-114",
    "word": "toaster",
    "ipa": "/ˈtoʊstər/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "烤面包机",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-115",
    "word": "maverick",
    "ipa": "/ˈmævərɪk/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "特立独行的人",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-116",
    "word": "kingdom",
    "ipa": "/ˈkɪŋdəm/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "王国",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-117",
    "word": "austerity",
    "ipa": "/ɔːˈsterɪti/",
    "syllables": 4,
    "stressedSyllable": 2,
    "meaningZh": "减少债务的严格经济政策",
    "tip": "The main stress falls on syllable 2 of 4; reduce the other syllables."
  },
  {
    "id": "ws-118",
    "word": "monitoring",
    "ipa": "/ˈmɒnɪtərɪŋ/",
    "syllables": 4,
    "stressedSyllable": 1,
    "meaningZh": "跟踪系统性能和健康",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-119",
    "word": "voracious",
    "ipa": "/vəˈreɪʃəs/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "想要或消耗大量东西的",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-120",
    "word": "intranet",
    "ipa": "/ˈɪntrəˌnet/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "只能在组织内访问的私有网络",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-121",
    "word": "decoration",
    "ipa": "/ˌdekəˈreɪʃən/",
    "syllables": 4,
    "stressedSyllable": 3,
    "meaningZh": "装饰",
    "tip": "The main stress falls on syllable 3 of 4; reduce the other syllables."
  },
  {
    "id": "ws-122",
    "word": "surveil",
    "ipa": "/sɜːˈveɪl/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "监视",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-123",
    "word": "compelling",
    "ipa": "/kəmˈpelɪŋ/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "引人注目的",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-124",
    "word": "probation",
    "ipa": "/proʊˈbeɪʃən/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "缓刑",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-125",
    "word": "contraception",
    "ipa": "/ˌkɑːntrəˈsepʃən/",
    "syllables": 4,
    "stressedSyllable": 3,
    "meaningZh": "怀孕的预防",
    "tip": "The main stress falls on syllable 3 of 4; reduce the other syllables."
  },
  {
    "id": "ws-126",
    "word": "vanity",
    "ipa": "/ˈvænɪti/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "虚荣",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-127",
    "word": "apprehend",
    "ipa": "/ˌæprɪˈhend/",
    "syllables": 3,
    "stressedSyllable": 3,
    "meaningZh": "逮捕",
    "tip": "The main stress falls on syllable 3 of 3; reduce the other syllables."
  },
  {
    "id": "ws-128",
    "word": "preponderance",
    "ipa": "/prɪˈpɒndərəns/",
    "syllables": 4,
    "stressedSyllable": 2,
    "meaningZh": "证据的最大分量",
    "tip": "The main stress falls on syllable 2 of 4; reduce the other syllables."
  },
  {
    "id": "ws-129",
    "word": "thesaurus",
    "ipa": "/θɪˈsɔːrəs/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "同义词词典",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-130",
    "word": "unitary",
    "ipa": "/ˈjuːnətri/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "单一的",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-131",
    "word": "astronomer",
    "ipa": "/əˈstrɒnəmər/",
    "syllables": 4,
    "stressedSyllable": 2,
    "meaningZh": "天文学家",
    "tip": "The main stress falls on syllable 2 of 4; reduce the other syllables."
  },
  {
    "id": "ws-132",
    "word": "exacerbate",
    "ipa": "/ɪɡˈzæsərbeɪt/",
    "syllables": 4,
    "stressedSyllable": 2,
    "meaningZh": "使问题或情况恶化",
    "tip": "The main stress falls on syllable 2 of 4; reduce the other syllables."
  },
  {
    "id": "ws-133",
    "word": "exclusive",
    "ipa": "/ɪkˈskluːsɪv/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "合同限制给单一买方或卖方的",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-134",
    "word": "incentivize",
    "ipa": "/ɪnˈsentɪvaɪz/",
    "syllables": 4,
    "stressedSyllable": 2,
    "meaningZh": "激励",
    "tip": "The main stress falls on syllable 2 of 4; reduce the other syllables."
  },
  {
    "id": "ws-135",
    "word": "authorship",
    "ipa": "/ˈɔːθərʃɪp/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "将工作归属于作者",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-136",
    "word": "persecution",
    "ipa": "/ˌpɜːsɪˈkjuːʃən/",
    "syllables": 4,
    "stressedSyllable": 3,
    "meaningZh": "迫害",
    "tip": "The main stress falls on syllable 3 of 4; reduce the other syllables."
  },
  {
    "id": "ws-137",
    "word": "chromosome",
    "ipa": "/ˈkroʊməsoʊm/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "染色体",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-138",
    "word": "accept",
    "ipa": "/əkˈsept/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "接受",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-139",
    "word": "conclusion",
    "ipa": "/kənˈkluːʒən/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "最终总结和含义",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-140",
    "word": "absent",
    "ipa": "/ˈæbsənt/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "缺席的",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-141",
    "word": "disrupt",
    "ipa": "/dɪsˈrʌpt/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "从根本上改变行业或市场",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-142",
    "word": "foreground",
    "ipa": "/ˈfɔːrɡraʊnd/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "前景",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-143",
    "word": "license",
    "ipa": "/ˈlaɪsəns/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "合法使用或生产某物的许可",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-144",
    "word": "democratic",
    "ipa": "/ˌdeməˈkrætɪk/",
    "syllables": 4,
    "stressedSyllable": 3,
    "meaningZh": "民主的",
    "tip": "The main stress falls on syllable 3 of 4; reduce the other syllables."
  },
  {
    "id": "ws-145",
    "word": "exceptional",
    "ipa": "/ɪkˈsepʃənl/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "杰出的",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-146",
    "word": "defibrillator",
    "ipa": "/diːˈfɪbrɪleɪtər/",
    "syllables": 5,
    "stressedSyllable": 2,
    "meaningZh": "除颤器",
    "tip": "The main stress falls on syllable 2 of 5; reduce the other syllables."
  },
  {
    "id": "ws-147",
    "word": "amazed",
    "ipa": "/əˈmeɪzd/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "惊奇的",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-148",
    "word": "offensive",
    "ipa": "/əˈfensɪv/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "攻势",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-149",
    "word": "entree",
    "ipa": "/ˈɑːn.treɪ/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "主菜",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-150",
    "word": "assertive",
    "ipa": "/əˈsɜːrtɪv/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "自信的",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-151",
    "word": "stormy",
    "ipa": "/ˈstɔːrmi/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "暴风雨的",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-152",
    "word": "embarrassed",
    "ipa": "/ɪmˈber.əst/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "尴尬的",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-153",
    "word": "evil",
    "ipa": "/ˈiːvəl/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "邪恶的",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-154",
    "word": "temple",
    "ipa": "/ˈtempəl/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "寺庙",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-155",
    "word": "imaging",
    "ipa": "/ˈɪmɪdʒɪŋ/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "视觉诊断技术",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-156",
    "word": "graceful",
    "ipa": "/ˈɡreɪsfəl/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "展现优雅的",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-157",
    "word": "extrinsic",
    "ipa": "/ɪkˈstrɪnsɪk/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "不属于本质部分的",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-158",
    "word": "forbid",
    "ipa": "/fərˈbɪd/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "禁止",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-159",
    "word": "exobiology",
    "ipa": "/ˌeksoʊbaɪˈɒlədʒi/",
    "syllables": 5,
    "stressedSyllable": 4,
    "meaningZh": "外太空生物学",
    "tip": "The main stress falls on syllable 4 of 5; reduce the other syllables."
  },
  {
    "id": "ws-160",
    "word": "post-mortem",
    "ipa": "/ˌpoʊst ˈmɔːrtəm/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "对已完成项目或事件的分析",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-161",
    "word": "transmit",
    "ipa": "/trænzˈmɪt/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "传送",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-162",
    "word": "letter",
    "ipa": "/ˈletər/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "信",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-163",
    "word": "genealogy",
    "ipa": "/ˌdʒiːniˈælədʒi/",
    "syllables": 4,
    "stressedSyllable": 3,
    "meaningZh": "谱系学",
    "tip": "The main stress falls on syllable 3 of 4; reduce the other syllables."
  },
  {
    "id": "ws-164",
    "word": "enshrine",
    "ipa": "/ɪnˈʃraɪn/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "铭记",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-165",
    "word": "monarchy",
    "ipa": "/ˈmɒnəki/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "君主制",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-166",
    "word": "escalation",
    "ipa": "/ˌeskəˈleɪʃən/",
    "syllables": 4,
    "stressedSyllable": 3,
    "meaningZh": "某事的迅速或突然增加",
    "tip": "The main stress falls on syllable 3 of 4; reduce the other syllables."
  },
  {
    "id": "ws-167",
    "word": "respond",
    "ipa": "/rɪˈspɒnd/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "回应",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-168",
    "word": "mutation",
    "ipa": "/mjuːˈteɪʃən/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "突变",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-169",
    "word": "rightsizing",
    "ipa": "/ˈraɪtˌsaɪzɪŋ/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "将员工调整到最佳规模",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-170",
    "word": "refinement",
    "ipa": "/rɪˈfaɪnmənt/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "精致",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-171",
    "word": "mundane",
    "ipa": "/mʌnˈdeɪn/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "缺乏趣味或刺激的",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-172",
    "word": "milestone",
    "ipa": "/ˈmaɪlstoʊn/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "项目中的重大事件或成就",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-173",
    "word": "acumen",
    "ipa": "/ˈækjʊmən/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "敏锐",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-174",
    "word": "silversmith",
    "ipa": "/ˈsɪlvərsmɪθ/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "银器的制造者",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-175",
    "word": "sunshine",
    "ipa": "/ˈsʌnʃaɪn/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "阳光",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-176",
    "word": "royalties",
    "ipa": "/ˈrɔɪəltiz/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "基于销售的付款",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-177",
    "word": "scissors",
    "ipa": "/ˈsɪzərz/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "剪刀",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-178",
    "word": "theater",
    "ipa": "/ˈθiːətər/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "剧院",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-179",
    "word": "amoral",
    "ipa": "/eɪˈmɒrəl/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "非道德的",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-180",
    "word": "valuation",
    "ipa": "/ˌvæljuˈeɪʃən/",
    "syllables": 3,
    "stressedSyllable": 3,
    "meaningZh": "企业或资产的估计价值",
    "tip": "The main stress falls on syllable 3 of 3; reduce the other syllables."
  },
  {
    "id": "ws-181",
    "word": "prefer",
    "ipa": "/prɪˈfɜːr/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "更喜欢",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-182",
    "word": "architect",
    "ipa": "/ˈɑːkɪtekt/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "建筑师",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-183",
    "word": "immense",
    "ipa": "/ɪˈmens/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "巨大的",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-184",
    "word": "self-determination",
    "ipa": "/self dɪˌtɜːrmɪˈneɪʃən/",
    "syllables": 6,
    "stressedSyllable": 5,
    "meaningZh": "人民选择政府的权利",
    "tip": "The main stress falls on syllable 5 of 6; reduce the other syllables."
  },
  {
    "id": "ws-185",
    "word": "stomach",
    "ipa": "/ˈstʌmək/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "胃",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-186",
    "word": "mercantilism",
    "ipa": "/ˈmɜːrkəntilɪzəm/",
    "syllables": 5,
    "stressedSyllable": 1,
    "meaningZh": "最大化出口而非进口的政策",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-187",
    "word": "cathedral",
    "ipa": "/kəˈθiːdrəl/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "大教堂",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-188",
    "word": "stockholder",
    "ipa": "/ˈstɑːkˌhoʊldər/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "在公司中拥有股份的人",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-189",
    "word": "surreptitious",
    "ipa": "/ˌsʌrəpˈtɪʃəs/",
    "syllables": 4,
    "stressedSyllable": 3,
    "meaningZh": "因不被认可而保密的",
    "tip": "The main stress falls on syllable 3 of 4; reduce the other syllables."
  },
  {
    "id": "ws-190",
    "word": "never",
    "ipa": "/ˈnevər/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "从不",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-191",
    "word": "subsidy",
    "ipa": "/ˈsʌbsɪdi/",
    "syllables": 3,
    "stressedSyllable": 1,
    "meaningZh": "政府为支持某活动提供的财政资助",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-192",
    "word": "recent",
    "ipa": "/ˈriːsənt/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "最近的",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-193",
    "word": "perform",
    "ipa": "/pərˈfɔːrm/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "执行",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-194",
    "word": "contemptuous",
    "ipa": "/kənˈtemptʃuəs/",
    "syllables": 3,
    "stressedSyllable": 2,
    "meaningZh": "轻蔑的",
    "tip": "The main stress falls on syllable 2 of 3; reduce the other syllables."
  },
  {
    "id": "ws-195",
    "word": "timeline",
    "ipa": "/ˈtaɪmlaɪn/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "时间线",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-196",
    "word": "authoritarian",
    "ipa": "/ɔːˌθɒrɪˈteəriən/",
    "syllables": 5,
    "stressedSyllable": 4,
    "meaningZh": "权威主义的",
    "tip": "The main stress falls on syllable 4 of 5; reduce the other syllables."
  },
  {
    "id": "ws-197",
    "word": "modest",
    "ipa": "/ˈmɒdɪst/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "谦虚的",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  },
  {
    "id": "ws-198",
    "word": "inspire",
    "ipa": "/ɪnˈspaɪər/",
    "syllables": 2,
    "stressedSyllable": 2,
    "meaningZh": "激发",
    "tip": "The main stress falls on syllable 2 of 2; reduce the other syllables."
  },
  {
    "id": "ws-199",
    "word": "encapsulation",
    "ipa": "/ɪnˌkæpsjuˈleɪʃən/",
    "syllables": 5,
    "stressedSyllable": 4,
    "meaningZh": "将数据与操作它的方法捆绑在一起",
    "tip": "The main stress falls on syllable 4 of 5; reduce the other syllables."
  },
  {
    "id": "ws-200",
    "word": "sanction",
    "ipa": "/ˈsæŋkʃən/",
    "syllables": 2,
    "stressedSyllable": 1,
    "meaningZh": "制裁",
    "tip": "Stress the first syllable and keep the remaining syllables short and quiet."
  }
];

export const sentenceStressItems: SentenceStressItem[] = [
  {
    "id": "ss-001",
    "sentence": "Penetration pricing helped the startup build an initial user base.",
    "sentenceZh": "渗透定价帮助初创公司建立了初始用户群。",
    "focusWord": "Penetration",
    "stressPattern": "PENETRATION pricing helped the startup build an initial user base.",
    "tip": "The main stress falls on \"Penetration\"; function words around it are shortened."
  },
  {
    "id": "ss-002",
    "sentence": "Resellers received volume discounts and marketing support.",
    "sentenceZh": "分销商获得了批量折扣和营销支持。",
    "focusWord": "Resellers",
    "stressPattern": "RESELLERS received volume discounts and marketing support.",
    "tip": "The main stress falls on \"Resellers\"; function words around it are shortened."
  },
  {
    "id": "ss-003",
    "sentence": "Watercolor captures delicate light effects.",
    "sentenceZh": "水彩捕捉微妙的光线效果。",
    "focusWord": "Watercolor",
    "stressPattern": "WATERCOLOR captures delicate light effects.",
    "tip": "The main stress falls on \"Watercolor\"; function words around it are shortened."
  },
  {
    "id": "ss-004",
    "sentence": "They needed a abbreviation for the experiment.",
    "sentenceZh": "实验需要缩写。",
    "focusWord": "abbreviation",
    "stressPattern": "They needed a ABBREVIATION for the experiment.",
    "tip": "The main stress falls on \"abbreviation\"; function words around it are shortened."
  },
  {
    "id": "ss-005",
    "sentence": "He wrote the word destiny at the top of the page.",
    "sentenceZh": "他把 destiny 这个词写在页面顶端。",
    "focusWord": "destiny",
    "stressPattern": "He wrote the word DESTINY at the top of the page.",
    "tip": "The main stress falls on \"destiny\"; function words around it are shortened."
  },
  {
    "id": "ss-006",
    "sentence": "The essay won a prize.",
    "sentenceZh": "这篇散文获奖了。",
    "focusWord": "essay",
    "stressPattern": "The ESSAY won a prize.",
    "tip": "The main stress falls on \"essay\"; function words around it are shortened."
  },
  {
    "id": "ss-007",
    "sentence": "The sun disappeared behind the clouds during the afternoon after a long discussion.",
    "sentenceZh": "下午太阳消失在云层后",
    "focusWord": "disappeared",
    "stressPattern": "The sun DISAPPEARED behind the clouds during the afternoon after a long discussion.",
    "tip": "The main stress falls on \"disappeared\"; function words around it are shortened."
  },
  {
    "id": "ss-008",
    "sentence": "The defendant sought to implead a third party.",
    "sentenceZh": "被告试图将第三方引入诉讼。",
    "focusWord": "defendant",
    "stressPattern": "The DEFENDANT sought to implead a third party.",
    "tip": "The main stress falls on \"defendant\"; function words around it are shortened."
  },
  {
    "id": "ss-009",
    "sentence": "Use eager when you mean eager describes someone or something that is strongly wanting something, and it is used when a quality needs to be explained clearly.",
    "sentenceZh": "当你想表达“渴望的”时，可以用 eager。",
    "focusWord": "describes",
    "stressPattern": "Use eager when you mean eager DESCRIBES someone or something that is strongly wanting something, and it is used when a quality needs to be explained clearly.",
    "tip": "The main stress falls on \"describes\"; function words around it are shortened."
  },
  {
    "id": "ss-010",
    "sentence": "The instructions were ambiguous and confusing.",
    "sentenceZh": "说明模糊且令人困惑。",
    "focusWord": "instructions",
    "stressPattern": "The INSTRUCTIONS were ambiguous and confusing.",
    "tip": "The main stress falls on \"instructions\"; function words around it are shortened."
  },
  {
    "id": "ss-011",
    "sentence": "Puppet shows delight children and adults.",
    "sentenceZh": "木偶戏让儿童和成人开心。",
    "focusWord": "children",
    "stressPattern": "Puppet shows delight CHILDREN and adults.",
    "tip": "The main stress falls on \"children\"; function words around it are shortened."
  },
  {
    "id": "ss-012",
    "sentence": "The credit limit was raised to accommodate larger purchases.",
    "sentenceZh": "为了适应更大的购买，信用额度被提高了。",
    "focusWord": "accommodate",
    "stressPattern": "The credit limit was raised to ACCOMMODATE larger purchases.",
    "tip": "The main stress falls on \"accommodate\"; function words around it are shortened."
  },
  {
    "id": "ss-013",
    "sentence": "Her salary was reviewed annually based on performance.",
    "sentenceZh": "她的工资每年根据业绩进行审查。",
    "focusWord": "performance",
    "stressPattern": "Her salary was reviewed annually based on PERFORMANCE.",
    "tip": "The main stress falls on \"performance\"; function words around it are shortened."
  },
  {
    "id": "ss-014",
    "sentence": "That small house near the river is ours and we love it very much",
    "sentenceZh": "河边那座小房子是我们的我们非常喜欢",
    "focusWord": "small",
    "stressPattern": "That SMALL house near the river is ours and we love it very much",
    "tip": "The main stress falls on \"small\"; function words around it are shortened."
  },
  {
    "id": "ss-015",
    "sentence": "The ancestor in the photo caught my attention.",
    "sentenceZh": "照片里的祖先吸引了我的注意。",
    "focusWord": "attention",
    "stressPattern": "The ancestor in the photo caught my ATTENTION.",
    "tip": "The main stress falls on \"attention\"; function words around it are shortened."
  },
  {
    "id": "ss-016",
    "sentence": "The deed to the house was transferred to the new owner.",
    "sentenceZh": "房屋契约被转让给新所有者。",
    "focusWord": "transferred",
    "stressPattern": "The deed to the house was TRANSFERRED to the new owner.",
    "tip": "The main stress falls on \"transferred\"; function words around it are shortened."
  },
  {
    "id": "ss-017",
    "sentence": "Insurance premiums rose sharply across all categories.",
    "sentenceZh": "所有类别的保险费都大幅上涨。",
    "focusWord": "categories",
    "stressPattern": "Insurance premiums rose sharply across all CATEGORIES.",
    "tip": "The main stress falls on \"categories\"; function words around it are shortened."
  },
  {
    "id": "ss-018",
    "sentence": "Honorary authorship is ethically questionable.",
    "sentenceZh": "荣誉作者在伦理上有问题。",
    "focusWord": "questionable",
    "stressPattern": "Honorary authorship is ethically QUESTIONABLE.",
    "tip": "The main stress falls on \"questionable\"; function words around it are shortened."
  },
  {
    "id": "ss-019",
    "sentence": "The hostile takeover was announced to all employees.",
    "sentenceZh": "敌意收购已向所有员工宣布。",
    "focusWord": "announced",
    "stressPattern": "The hostile takeover was ANNOUNCED to all employees.",
    "tip": "The main stress falls on \"announced\"; function words around it are shortened."
  },
  {
    "id": "ss-020",
    "sentence": "He carved the wood into a figure.",
    "sentenceZh": "他把木头雕刻成一个人物。",
    "focusWord": "carved",
    "stressPattern": "He CARVED the wood into a figure.",
    "tip": "The main stress falls on \"carved\"; function words around it are shortened."
  },
  {
    "id": "ss-021",
    "sentence": "The realm arrived just before the deadline.",
    "sentenceZh": "截止日期前，领域终于到了。",
    "focusWord": "deadline",
    "stressPattern": "The realm arrived just before the DEADLINE.",
    "tip": "The main stress falls on \"deadline\"; function words around it are shortened."
  },
  {
    "id": "ss-022",
    "sentence": "Mutual assured destruction prevented nuclear war.",
    "sentenceZh": "相互确保毁灭防止了核战争。",
    "focusWord": "destruction",
    "stressPattern": "Mutual assured DESTRUCTION prevented nuclear war.",
    "tip": "The main stress falls on \"destruction\"; function words around it are shortened."
  },
  {
    "id": "ss-023",
    "sentence": "A slow tone works here because slow describes someone or something that is moving at low speed, and it is used when a quality needs to be explained clearly.",
    "sentenceZh": "这里用“slow”的语气正合适，因为慢的。",
    "focusWord": "describes",
    "stressPattern": "A slow tone works here because slow DESCRIBES someone or something that is moving at low speed, and it is used when a quality needs to be explained clearly.",
    "tip": "The main stress falls on \"describes\"; function words around it are shortened."
  },
  {
    "id": "ss-024",
    "sentence": "Insert a coin to start the machine.",
    "sentenceZh": "投入硬币启动机器。",
    "focusWord": "machine",
    "stressPattern": "Insert a coin to start the MACHINE.",
    "tip": "The main stress falls on \"machine\"; function words around it are shortened."
  },
  {
    "id": "ss-025",
    "sentence": "Pain management improves quality of life.",
    "sentenceZh": "疼痛管理改善生活质量。",
    "focusWord": "management",
    "stressPattern": "Pain MANAGEMENT improves quality of life.",
    "tip": "The main stress falls on \"management\"; function words around it are shortened."
  },
  {
    "id": "ss-026",
    "sentence": "Voice user interfaces simplify many tasks.",
    "sentenceZh": "语音用户界面简化了许多任务。",
    "focusWord": "interfaces",
    "stressPattern": "Voice user INTERFACES simplify many tasks.",
    "tip": "The main stress falls on \"interfaces\"; function words around it are shortened."
  },
  {
    "id": "ss-027",
    "sentence": "Birds served as a recurring motif.",
    "sentenceZh": "鸟儿作为反复出现的母题。",
    "focusWord": "recurring",
    "stressPattern": "Birds served as a RECURRING motif.",
    "tip": "The main stress falls on \"recurring\"; function words around it are shortened."
  },
  {
    "id": "ss-028",
    "sentence": "The label strange fits because strange describes someone or something that is unusual or odd, and it is used when a quality needs to be explained clearly.",
    "sentenceZh": "“strange”这个说法很贴切，因为奇怪的。",
    "focusWord": "describes",
    "stressPattern": "The label strange fits because strange DESCRIBES someone or something that is unusual or odd, and it is used when a quality needs to be explained clearly.",
    "tip": "The main stress falls on \"describes\"; function words around it are shortened."
  },
  {
    "id": "ss-029",
    "sentence": "The end was an anticlimax.",
    "sentenceZh": "结尾令人失望。",
    "focusWord": "anticlimax",
    "stressPattern": "The end was an ANTICLIMAX.",
    "tip": "The main stress falls on \"anticlimax\"; function words around it are shortened."
  },
  {
    "id": "ss-030",
    "sentence": "The message in the photo caught my attention.",
    "sentenceZh": "照片里的信息吸引了我的注意。",
    "focusWord": "attention",
    "stressPattern": "The message in the photo caught my ATTENTION.",
    "tip": "The main stress falls on \"attention\"; function words around it are shortened."
  },
  {
    "id": "ss-031",
    "sentence": "They needed a factory for the experiment.",
    "sentenceZh": "实验需要工厂。",
    "focusWord": "experiment",
    "stressPattern": "They needed a factory for the EXPERIMENT.",
    "tip": "The main stress falls on \"experiment\"; function words around it are shortened."
  },
  {
    "id": "ss-032",
    "sentence": "I bit off more than I could chew with this project.",
    "sentenceZh": "我在这个项目上贪多嚼不烂。",
    "focusWord": "project",
    "stressPattern": "I bit off more than I could chew with this PROJECT.",
    "tip": "The main stress falls on \"project\"; function words around it are shortened."
  },
  {
    "id": "ss-033",
    "sentence": "They needed a figure for the experiment.",
    "sentenceZh": "实验需要数字。",
    "focusWord": "experiment",
    "stressPattern": "They needed a figure for the EXPERIMENT.",
    "tip": "The main stress falls on \"experiment\"; function words around it are shortened."
  },
  {
    "id": "ss-034",
    "sentence": "Zero trust architecture verifies every access request.",
    "sentenceZh": "零信任架构验证每个访问请求。",
    "focusWord": "architecture",
    "stressPattern": "Zero trust ARCHITECTURE verifies every access request.",
    "tip": "The main stress falls on \"architecture\"; function words around it are shortened."
  },
  {
    "id": "ss-035",
    "sentence": "The control group received a placebo.",
    "sentenceZh": "对照组接受了安慰剂。",
    "focusWord": "received",
    "stressPattern": "The control group RECEIVED a placebo.",
    "tip": "The main stress falls on \"received\"; function words around it are shortened."
  },
  {
    "id": "ss-036",
    "sentence": "Orange and blue are complementary colors.",
    "sentenceZh": "橙色和蓝色是互补色。",
    "focusWord": "complementary",
    "stressPattern": "Orange and blue are COMPLEMENTARY colors.",
    "tip": "The main stress falls on \"complementary\"; function words around it are shortened."
  },
  {
    "id": "ss-037",
    "sentence": "In the story, the characters decide to compute something important, and the result changes what happens next.",
    "sentenceZh": "在故事里，人物决定计算，结果改变了接下来发生的事。",
    "focusWord": "characters",
    "stressPattern": "In the story, the CHARACTERS decide to compute something important, and the result changes what happens next.",
    "tip": "The main stress falls on \"characters\"; function words around it are shortened."
  },
  {
    "id": "ss-038",
    "sentence": "Patented technology gives the firm a clear competitive advantage.",
    "sentenceZh": "专利技术使该公司具有明显的竞争优势。",
    "focusWord": "competitive",
    "stressPattern": "Patented technology gives the firm a clear COMPETITIVE advantage.",
    "tip": "The main stress falls on \"competitive\"; function words around it are shortened."
  },
  {
    "id": "ss-039",
    "sentence": "The cycle of the seasons changes the colors of the trees",
    "sentenceZh": "季节循环改变树的颜色",
    "focusWord": "seasons",
    "stressPattern": "The cycle of the SEASONS changes the colors of the trees",
    "tip": "The main stress falls on \"seasons\"; function words around it are shortened."
  },
  {
    "id": "ss-040",
    "sentence": "Her colleagues described the plan as incumbent: incumbent describes someone or something that is holding a position at present, and it is used when a quality needs to be explained clearly.",
    "sentenceZh": "同事们用“incumbent”形容这个计划：现任的。",
    "focusWord": "colleagues",
    "stressPattern": "Her COLLEAGUES described the plan as incumbent: incumbent describes someone or something that is holding a position at present, and it is used when a quality needs to be explained clearly.",
    "tip": "The main stress falls on \"colleagues\"; function words around it are shortened."
  },
  {
    "id": "ss-041",
    "sentence": "She screamed when she saw the spider.",
    "sentenceZh": "她看到蜘蛛时尖叫起来。",
    "focusWord": "screamed",
    "stressPattern": "She SCREAMED when she saw the spider.",
    "tip": "The main stress falls on \"screamed\"; function words around it are shortened."
  },
  {
    "id": "ss-042",
    "sentence": "Large language models generate human-like text.",
    "sentenceZh": "大语言模型生成类似人类的文本。",
    "focusWord": "human-like",
    "stressPattern": "Large language models generate HUMAN-LIKE text.",
    "tip": "The main stress falls on \"human-like\"; function words around it are shortened."
  },
  {
    "id": "ss-043",
    "sentence": "Every inhabitant tells you something about the person who chose it.",
    "sentenceZh": "每个居民都能说明选择它的人的一些情况。",
    "focusWord": "inhabitant",
    "stressPattern": "Every INHABITANT tells you something about the person who chose it.",
    "tip": "The main stress falls on \"inhabitant\"; function words around it are shortened."
  },
  {
    "id": "ss-044",
    "sentence": "Human rights law binds nations to standards.",
    "sentenceZh": "人权法将各国约束在标准上。",
    "focusWord": "standards",
    "stressPattern": "Human rights law binds nations to STANDARDS.",
    "tip": "The main stress falls on \"standards\"; function words around it are shortened."
  },
  {
    "id": "ss-045",
    "sentence": "Her reign lasted fifty years.",
    "sentenceZh": "她的统治持续了五十年。",
    "focusWord": "lasted",
    "stressPattern": "Her reign LASTED fifty years.",
    "tip": "The main stress falls on \"lasted\"; function words around it are shortened."
  },
  {
    "id": "ss-046",
    "sentence": "It would be industrious to ignore the fact that industrious describes someone or something that is working hard and steadily, and it is used when a quality needs to be explained clearly.",
    "sentenceZh": "忽视“勤奋的”这一事实是不妥的。",
    "focusWord": "industrious",
    "stressPattern": "It would be INDUSTRIOUS to ignore the fact that industrious describes someone or something that is working hard and steadily, and it is used when a quality needs to be explained clearly.",
    "tip": "The main stress falls on \"industrious\"; function words around it are shortened."
  },
  {
    "id": "ss-047",
    "sentence": "His comments were tangential to the main discussion.",
    "sentenceZh": "他的评论与主要讨论离题。",
    "focusWord": "tangential",
    "stressPattern": "His comments were TANGENTIAL to the main discussion.",
    "tip": "The main stress falls on \"tangential\"; function words around it are shortened."
  },
  {
    "id": "ss-048",
    "sentence": "The International Criminal Court prosecutes war crimes.",
    "sentenceZh": "国际刑事法院起诉战争罪行。",
    "focusWord": "International",
    "stressPattern": "The INTERNATIONAL Criminal Court prosecutes war crimes.",
    "tip": "The main stress falls on \"International\"; function words around it are shortened."
  },
  {
    "id": "ss-049",
    "sentence": "The patient was put under general anesthesia.",
    "sentenceZh": "患者被全身麻醉。",
    "focusWord": "anesthesia",
    "stressPattern": "The patient was put under general ANESTHESIA.",
    "tip": "The main stress falls on \"anesthesia\"; function words around it are shortened."
  },
  {
    "id": "ss-050",
    "sentence": "She put the corrosion beside the door.",
    "sentenceZh": "她把腐蚀放在门边。",
    "focusWord": "corrosion",
    "stressPattern": "She put the CORROSION beside the door.",
    "tip": "The main stress falls on \"corrosion\"; function words around it are shortened."
  },
  {
    "id": "ss-051",
    "sentence": "Critics found the performance fast, since fast describes someone or something that is moving at high speed, and it is used when a quality needs to be explained clearly.",
    "sentenceZh": "评论家觉得表演“fast”，因为快的。",
    "focusWord": "performance",
    "stressPattern": "Critics found the PERFORMANCE fast, since fast describes someone or something that is moving at high speed, and it is used when a quality needs to be explained clearly.",
    "tip": "The main stress falls on \"performance\"; function words around it are shortened."
  },
  {
    "id": "ss-052",
    "sentence": "They needed a stick for the experiment.",
    "sentenceZh": "实验需要棍。",
    "focusWord": "experiment",
    "stressPattern": "They needed a stick for the EXPERIMENT.",
    "tip": "The main stress falls on \"experiment\"; function words around it are shortened."
  },
  {
    "id": "ss-053",
    "sentence": "The senator launched a diatribe against the bill.",
    "sentenceZh": "参议员对法案进行了猛烈抨击。",
    "focusWord": "launched",
    "stressPattern": "The senator LAUNCHED a diatribe against the bill.",
    "tip": "The main stress falls on \"launched\"; function words around it are shortened."
  },
  {
    "id": "ss-054",
    "sentence": "The apartment is compact but comfortable.",
    "sentenceZh": "公寓虽小但很舒适。",
    "focusWord": "comfortable",
    "stressPattern": "The apartment is compact but COMFORTABLE.",
    "tip": "The main stress falls on \"comfortable\"; function words around it are shortened."
  },
  {
    "id": "ss-055",
    "sentence": "The nebulous concept needed clarification.",
    "sentenceZh": "模糊的概念需要澄清。",
    "focusWord": "clarification",
    "stressPattern": "The nebulous concept needed CLARIFICATION.",
    "tip": "The main stress falls on \"clarification\"; function words around it are shortened."
  },
  {
    "id": "ss-056",
    "sentence": "He sounded indigent when he said the result was indigent describes someone or something that is extremely poor, and it is used when a quality needs to be explained clearly.",
    "sentenceZh": "他说结果“贫穷的”时，语气显得很indigent。",
    "focusWord": "describes",
    "stressPattern": "He sounded indigent when he said the result was indigent DESCRIBES someone or something that is extremely poor, and it is used when a quality needs to be explained clearly.",
    "tip": "The main stress falls on \"describes\"; function words around it are shortened."
  },
  {
    "id": "ss-057",
    "sentence": "The program aims to eradicate hunger.",
    "sentenceZh": "该计划旨在消除饥饿。",
    "focusWord": "eradicate",
    "stressPattern": "The program aims to ERADICATE hunger.",
    "tip": "The main stress falls on \"eradicate\"; function words around it are shortened."
  },
  {
    "id": "ss-058",
    "sentence": "She received an award for being the best student in her class",
    "sentenceZh": "她因成为班上最好的学生而获奖",
    "focusWord": "received",
    "stressPattern": "She RECEIVED an award for being the best student in her class",
    "tip": "The main stress falls on \"received\"; function words around it are shortened."
  },
  {
    "id": "ss-059",
    "sentence": "The incidence of traffic accidents increased during the winter during the busy week.",
    "sentenceZh": "冬季交通事故发生率上升",
    "focusWord": "incidence",
    "stressPattern": "The INCIDENCE of traffic accidents increased during the winter during the busy week.",
    "tip": "The main stress falls on \"incidence\"; function words around it are shortened."
  },
  {
    "id": "ss-060",
    "sentence": "The dispatch was made this morning.",
    "sentenceZh": "货物今天早上已发出。",
    "focusWord": "dispatch",
    "stressPattern": "The DISPATCH was made this morning.",
    "tip": "The main stress falls on \"dispatch\"; function words around it are shortened."
  },
  {
    "id": "ss-061",
    "sentence": "Use conventional when you mean conventional describes someone or something that is following traditional ways, and it is used when a quality needs to be explained clearly.",
    "sentenceZh": "当你想表达“传统的”时，可以用 conventional。",
    "focusWord": "conventional",
    "stressPattern": "Use CONVENTIONAL when you mean conventional describes someone or something that is following traditional ways, and it is used when a quality needs to be explained clearly.",
    "tip": "The main stress falls on \"conventional\"; function words around it are shortened."
  },
  {
    "id": "ss-062",
    "sentence": "The work environment was redesigned to encourage collaboration.",
    "sentenceZh": "工作环境被重新设计以鼓励协作。",
    "focusWord": "collaboration",
    "stressPattern": "The work environment was redesigned to encourage COLLABORATION.",
    "tip": "The main stress falls on \"collaboration\"; function words around it are shortened."
  },
  {
    "id": "ss-063",
    "sentence": "The product recall caused collateral damage to brand trust.",
    "sentenceZh": "产品召回对品牌信任造成了附带损害。",
    "focusWord": "collateral",
    "stressPattern": "The product recall caused COLLATERAL damage to brand trust.",
    "tip": "The main stress falls on \"collateral\"; function words around it are shortened."
  },
  {
    "id": "ss-064",
    "sentence": "Dengue causes high fever and joint pain.",
    "sentenceZh": "登革热导致高烧和关节痛。",
    "focusWord": "Dengue",
    "stressPattern": "DENGUE causes high fever and joint pain.",
    "tip": "The main stress falls on \"Dengue\"; function words around it are shortened."
  },
  {
    "id": "ss-065",
    "sentence": "The flux in the photo caught my attention.",
    "sentenceZh": "照片里的变动吸引了我的注意。",
    "focusWord": "attention",
    "stressPattern": "The flux in the photo caught my ATTENTION.",
    "tip": "The main stress falls on \"attention\"; function words around it are shortened."
  },
  {
    "id": "ss-066",
    "sentence": "The doctor gave an authoritative answer to our medical question",
    "sentenceZh": "医生对我们的医学问题给出了权威答案",
    "focusWord": "authoritative",
    "stressPattern": "The doctor gave an AUTHORITATIVE answer to our medical question",
    "tip": "The main stress falls on \"authoritative\"; function words around it are shortened."
  },
  {
    "id": "ss-067",
    "sentence": "A extensive tone works here because extensive describes someone or something that is covering a large area or amount, and it is used when a quality needs to be explained clearly.",
    "sentenceZh": "这里用“extensive”的语气正合适，因为广泛的。",
    "focusWord": "extensive",
    "stressPattern": "A EXTENSIVE tone works here because extensive describes someone or something that is covering a large area or amount, and it is used when a quality needs to be explained clearly.",
    "tip": "The main stress falls on \"extensive\"; function words around it are shortened."
  },
  {
    "id": "ss-068",
    "sentence": "Business intelligence tools identified trends before competitors noticed.",
    "sentenceZh": "商业智能工具在竞争对手注意到之前发现了趋势。",
    "focusWord": "intelligence",
    "stressPattern": "Business INTELLIGENCE tools identified trends before competitors noticed.",
    "tip": "The main stress falls on \"intelligence\"; function words around it are shortened."
  },
  {
    "id": "ss-069",
    "sentence": "In the story, the characters decide to resign something important, and the result changes what happens next.",
    "sentenceZh": "在故事里，人物决定辞职，结果改变了接下来发生的事。",
    "focusWord": "characters",
    "stressPattern": "In the story, the CHARACTERS decide to resign something important, and the result changes what happens next.",
    "tip": "The main stress falls on \"characters\"; function words around it are shortened."
  },
  {
    "id": "ss-070",
    "sentence": "She took a surreptitious glance at her phone.",
    "sentenceZh": "她偷偷地看了一眼手机。",
    "focusWord": "surreptitious",
    "stressPattern": "She took a SURREPTITIOUS glance at her phone.",
    "tip": "The main stress falls on \"surreptitious\"; function words around it are shortened."
  },
  {
    "id": "ss-071",
    "sentence": "We ate a big chocolate cake at my sister's birthday party",
    "sentenceZh": "我们在姐姐生日聚会上吃了大巧克力蛋糕",
    "focusWord": "chocolate",
    "stressPattern": "We ate a big CHOCOLATE cake at my sister's birthday party",
    "tip": "The main stress falls on \"chocolate\"; function words around it are shortened."
  },
  {
    "id": "ss-072",
    "sentence": "We talked about the crater on the way home.",
    "sentenceZh": "回家路上我们聊起了陨石坑。",
    "focusWord": "talked",
    "stressPattern": "We TALKED about the crater on the way home.",
    "tip": "The main stress falls on \"talked\"; function words around it are shortened."
  },
  {
    "id": "ss-073",
    "sentence": "He wrote the word subject at the top of the page.",
    "sentenceZh": "他把 subject 这个词写在页面顶端。",
    "focusWord": "subject",
    "stressPattern": "He wrote the word SUBJECT at the top of the page.",
    "tip": "The main stress falls on \"subject\"; function words around it are shortened."
  },
  {
    "id": "ss-074",
    "sentence": "We need to expedite the review process.",
    "sentenceZh": "我们需要加快审查流程。",
    "focusWord": "expedite",
    "stressPattern": "We need to EXPEDITE the review process.",
    "tip": "The main stress falls on \"expedite\"; function words around it are shortened."
  },
  {
    "id": "ss-075",
    "sentence": "The two villages have lived in amity for many generations",
    "sentenceZh": "两个村庄世代友好相处",
    "focusWord": "generations",
    "stressPattern": "The two villages have lived in amity for many GENERATIONS",
    "tip": "The main stress falls on \"generations\"; function words around it are shortened."
  },
  {
    "id": "ss-076",
    "sentence": "The noodle arrived just before the deadline.",
    "sentenceZh": "截止日期前，面条终于到了。",
    "focusWord": "deadline",
    "stressPattern": "The noodle arrived just before the DEADLINE.",
    "tip": "The main stress falls on \"deadline\"; function words around it are shortened."
  },
  {
    "id": "ss-077",
    "sentence": "Her colleagues described the plan as effete: effete describes someone or something that is lacking strength or effectiveness, and it is used when a quality needs to be explained clearly.",
    "sentenceZh": "同事们用“effete”形容这个计划：虚弱的。",
    "focusWord": "effectiveness",
    "stressPattern": "Her colleagues described the plan as effete: effete describes someone or something that is lacking strength or EFFECTIVENESS, and it is used when a quality needs to be explained clearly.",
    "tip": "The main stress falls on \"effectiveness\"; function words around it are shortened."
  },
  {
    "id": "ss-078",
    "sentence": "Drones deliver packages in some areas.",
    "sentenceZh": "无人机在某些地区递送包裹。",
    "focusWord": "packages",
    "stressPattern": "Drones deliver PACKAGES in some areas.",
    "tip": "The main stress falls on \"packages\"; function words around it are shortened."
  },
  {
    "id": "ss-079",
    "sentence": "The endeavour was mentioned several times during the meeting.",
    "sentenceZh": "会上多次提到这个努力。",
    "focusWord": "endeavour",
    "stressPattern": "The ENDEAVOUR was mentioned several times during the meeting.",
    "tip": "The main stress falls on \"endeavour\"; function words around it are shortened."
  },
  {
    "id": "ss-080",
    "sentence": "She wore black boots in the rain.",
    "sentenceZh": "她雨天穿着黑靴子。",
    "focusWord": "black",
    "stressPattern": "She wore BLACK boots in the rain.",
    "tip": "The main stress falls on \"black\"; function words around it are shortened."
  },
  {
    "id": "ss-081",
    "sentence": "Some people have a susceptibility to colds.",
    "sentenceZh": "有些人容易感冒。",
    "focusWord": "susceptibility",
    "stressPattern": "Some people have a SUSCEPTIBILITY to colds.",
    "tip": "The main stress falls on \"susceptibility\"; function words around it are shortened."
  },
  {
    "id": "ss-082",
    "sentence": "A collaborative negotiation style produced lasting agreements.",
    "sentenceZh": "协作式谈判风格产生了持久的协议。",
    "focusWord": "collaborative",
    "stressPattern": "A COLLABORATIVE negotiation style produced lasting agreements.",
    "tip": "The main stress falls on \"collaborative\"; function words around it are shortened."
  },
  {
    "id": "ss-083",
    "sentence": "He wrote the word category at the top of the page.",
    "sentenceZh": "他把 category 这个词写在页面顶端。",
    "focusWord": "category",
    "stressPattern": "He wrote the word CATEGORY at the top of the page.",
    "tip": "The main stress falls on \"category\"; function words around it are shortened."
  },
  {
    "id": "ss-084",
    "sentence": "Every ballot tells you something about the person who chose it.",
    "sentenceZh": "每个选票都能说明选择它的人的一些情况。",
    "focusWord": "something",
    "stressPattern": "Every ballot tells you SOMETHING about the person who chose it.",
    "tip": "The main stress falls on \"something\"; function words around it are shortened."
  },
  {
    "id": "ss-085",
    "sentence": "She prepared a delicious fish dish for the dinner party",
    "sentenceZh": "她为晚宴准备了一道美味的鱼菜",
    "focusWord": "delicious",
    "stressPattern": "She prepared a DELICIOUS fish dish for the dinner party",
    "tip": "The main stress falls on \"delicious\"; function words around it are shortened."
  },
  {
    "id": "ss-086",
    "sentence": "Business analytics drives strategic decisions.",
    "sentenceZh": "商业分析推动战略决策。",
    "focusWord": "analytics",
    "stressPattern": "Business ANALYTICS drives strategic decisions.",
    "tip": "The main stress falls on \"analytics\"; function words around it are shortened."
  },
  {
    "id": "ss-087",
    "sentence": "The label wonderful fits because wonderful describes someone or something that is extremely good, and it is used when a quality needs to be explained clearly.",
    "sentenceZh": "“wonderful”这个说法很贴切，因为精彩的。",
    "focusWord": "wonderful",
    "stressPattern": "The label WONDERFUL fits because wonderful describes someone or something that is extremely good, and it is used when a quality needs to be explained clearly.",
    "tip": "The main stress falls on \"wonderful\"; function words around it are shortened."
  },
  {
    "id": "ss-088",
    "sentence": "Zika virus affects pregnant women.",
    "sentenceZh": "寨卡病毒影响孕妇。",
    "focusWord": "pregnant",
    "stressPattern": "Zika virus affects PREGNANT women.",
    "tip": "The main stress falls on \"pregnant\"; function words around it are shortened."
  },
  {
    "id": "ss-089",
    "sentence": "Medium-rare is the perfect temperature.",
    "sentenceZh": "五分熟是完美的熟度。",
    "focusWord": "Medium-rare",
    "stressPattern": "MEDIUM-RARE is the perfect temperature.",
    "tip": "The main stress falls on \"Medium-rare\"; function words around it are shortened."
  },
  {
    "id": "ss-090",
    "sentence": "They needed a pie for the experiment.",
    "sentenceZh": "实验需要馅饼。",
    "focusWord": "experiment",
    "stressPattern": "They needed a pie for the EXPERIMENT.",
    "tip": "The main stress falls on \"experiment\"; function words around it are shortened."
  },
  {
    "id": "ss-091",
    "sentence": "Employee empowerment improved the speed of customer service.",
    "sentenceZh": "员工授权提高了客户服务的速度。",
    "focusWord": "empowerment",
    "stressPattern": "Employee EMPOWERMENT improved the speed of customer service.",
    "tip": "The main stress falls on \"empowerment\"; function words around it are shortened."
  },
  {
    "id": "ss-092",
    "sentence": "Salami slicing inflates publication counts.",
    "sentenceZh": "香肠切片夸大了出版数量。",
    "focusWord": "publication",
    "stressPattern": "Salami slicing inflates PUBLICATION counts.",
    "tip": "The main stress falls on \"publication\"; function words around it are shortened."
  },
  {
    "id": "ss-093",
    "sentence": "Occam's razor advocates parsimonious explanations.",
    "sentenceZh": "奥卡姆剃刀提倡简约的解释。",
    "focusWord": "parsimonious",
    "stressPattern": "Occam's razor advocates PARSIMONIOUS explanations.",
    "tip": "The main stress falls on \"parsimonious\"; function words around it are shortened."
  },
  {
    "id": "ss-094",
    "sentence": "The teacher marked the sentence infernal and asked why infernal describes someone or something that is relating to hell or extremely unpleasant, and it is used when a quality needs to be explained clearly.",
    "sentenceZh": "老师把这句话标为“infernal”，并问为什么地狱的。",
    "focusWord": "unpleasant",
    "stressPattern": "The teacher marked the sentence infernal and asked why infernal describes someone or something that is relating to hell or extremely UNPLEASANT, and it is used when a quality needs to be explained clearly.",
    "tip": "The main stress falls on \"unpleasant\"; function words around it are shortened."
  },
  {
    "id": "ss-095",
    "sentence": "Reflect on your past mistakes.",
    "sentenceZh": "反思你过去的错误。",
    "focusWord": "mistakes",
    "stressPattern": "Reflect on your past MISTAKES.",
    "tip": "The main stress falls on \"mistakes\"; function words around it are shortened."
  },
  {
    "id": "ss-096",
    "sentence": "Their legacy software remains a reliable cash cow.",
    "sentenceZh": "他们的传统软件仍然是可靠的摇钱树。",
    "focusWord": "software",
    "stressPattern": "Their legacy SOFTWARE remains a reliable cash cow.",
    "tip": "The main stress falls on \"software\"; function words around it are shortened."
  },
  {
    "id": "ss-097",
    "sentence": "Push the button to start.",
    "sentenceZh": "按按钮启动。",
    "focusWord": "button",
    "stressPattern": "Push the BUTTON to start.",
    "tip": "The main stress falls on \"button\"; function words around it are shortened."
  },
  {
    "id": "ss-098",
    "sentence": "She received a kidney transplant.",
    "sentenceZh": "她接受了肾脏移植。",
    "focusWord": "transplant",
    "stressPattern": "She received a kidney TRANSPLANT.",
    "tip": "The main stress falls on \"transplant\"; function words around it are shortened."
  },
  {
    "id": "ss-099",
    "sentence": "Return on assets climbed above the industry median.",
    "sentenceZh": "资产回报率攀升至行业中位数以上。",
    "focusWord": "industry",
    "stressPattern": "Return on assets climbed above the INDUSTRY median.",
    "tip": "The main stress falls on \"industry\"; function words around it are shortened."
  },
  {
    "id": "ss-100",
    "sentence": "Trust is integral to friendship.",
    "sentenceZh": "信任是友谊中不可或缺的。",
    "focusWord": "friendship",
    "stressPattern": "Trust is integral to FRIENDSHIP.",
    "tip": "The main stress falls on \"friendship\"; function words around it are shortened."
  }
];

export const connectedSpeechItems: ConnectedSpeechItem[] = [
  {
    "id": "cs-001",
    "phrase": "going to",
    "reduced": "gonna",
    "rule": "reduction",
    "explanation": "A common word combination is compressed into a shorter casual form.",
    "explanationZh": "常见词组在口语中被压缩成更短的形式。",
    "phraseZh": "打算去"
  },
  {
    "id": "cs-002",
    "phrase": "want to",
    "reduced": "wanna",
    "rule": "reduction",
    "explanation": "A common word combination is compressed into a shorter casual form.",
    "explanationZh": "常见词组在口语中被压缩成更短的形式。",
    "phraseZh": "想要"
  },
  {
    "id": "cs-003",
    "phrase": "got to",
    "reduced": "gotta",
    "rule": "reduction",
    "explanation": "A common word combination is compressed into a shorter casual form.",
    "explanationZh": "常见词组在口语中被压缩成更短的形式。",
    "phraseZh": "必须"
  },
  {
    "id": "cs-004",
    "phrase": "kind of",
    "reduced": "kinda",
    "rule": "reduction",
    "explanation": "A common word combination is compressed into a shorter casual form.",
    "explanationZh": "常见词组在口语中被压缩成更短的形式。",
    "phraseZh": "有点"
  },
  {
    "id": "cs-005",
    "phrase": "sort of",
    "reduced": "sorta",
    "rule": "reduction",
    "explanation": "A common word combination is compressed into a shorter casual form.",
    "explanationZh": "常见词组在口语中被压缩成更短的形式。",
    "phraseZh": "有点"
  },
  {
    "id": "cs-006",
    "phrase": "because",
    "reduced": "'cause",
    "rule": "reduction",
    "explanation": "A common word combination is compressed into a shorter casual form.",
    "explanationZh": "常见词组在口语中被压缩成更短的形式。",
    "phraseZh": "因为"
  },
  {
    "id": "cs-007",
    "phrase": "have to",
    "reduced": "hafta",
    "rule": "reduction",
    "explanation": "A common word combination is compressed into a shorter casual form.",
    "explanationZh": "常见词组在口语中被压缩成更短的形式。",
    "phraseZh": "不得不"
  },
  {
    "id": "cs-008",
    "phrase": "has to",
    "reduced": "hasta",
    "rule": "reduction",
    "explanation": "A common word combination is compressed into a shorter casual form.",
    "explanationZh": "常见词组在口语中被压缩成更短的形式。",
    "phraseZh": "不得不"
  },
  {
    "id": "cs-009",
    "phrase": "had to",
    "reduced": "hadda",
    "rule": "flapping",
    "explanation": "A /t/ between vowels becomes a quick flap that sounds like /d/.",
    "explanationZh": "元音之间的 /t/ 变成类似 /d/ 的快速弹舌音。",
    "phraseZh": "不得不（过去）"
  },
  {
    "id": "cs-010",
    "phrase": "ought to",
    "reduced": "oughta",
    "rule": "reduction",
    "explanation": "A common word combination is compressed into a shorter casual form.",
    "explanationZh": "常见词组在口语中被压缩成更短的形式。",
    "phraseZh": "应该"
  },
  {
    "id": "cs-011",
    "phrase": "used to",
    "reduced": "useta",
    "rule": "reduction",
    "explanation": "A common word combination is compressed into a shorter casual form.",
    "explanationZh": "常见词组在口语中被压缩成更短的形式。",
    "phraseZh": "过去常常"
  },
  {
    "id": "cs-012",
    "phrase": "supposed to",
    "reduced": "sposta",
    "rule": "reduction",
    "explanation": "A common word combination is compressed into a shorter casual form.",
    "explanationZh": "常见词组在口语中被压缩成更短的形式。",
    "phraseZh": "应该"
  },
  {
    "id": "cs-013",
    "phrase": "let me",
    "reduced": "lemme",
    "rule": "reduction",
    "explanation": "A common word combination is compressed into a shorter casual form.",
    "explanationZh": "常见词组在口语中被压缩成更短的形式。",
    "phraseZh": "让我"
  },
  {
    "id": "cs-014",
    "phrase": "give me",
    "reduced": "gimme",
    "rule": "reduction",
    "explanation": "A common word combination is compressed into a shorter casual form.",
    "explanationZh": "常见词组在口语中被压缩成更短的形式。",
    "phraseZh": "给我"
  },
  {
    "id": "cs-015",
    "phrase": "them",
    "reduced": "'em",
    "rule": "weak form",
    "explanation": "The function word reduces to a short, unstressed form, often with a schwa.",
    "explanationZh": "功能词弱读成短促的非重读形式，常含央元音。",
    "phraseZh": "他们"
  },
  {
    "id": "cs-016",
    "phrase": "and",
    "reduced": "'n'",
    "rule": "weak form",
    "explanation": "The function word reduces to a short, unstressed form, often with a schwa.",
    "explanationZh": "功能词弱读成短促的非重读形式，常含央元音。",
    "phraseZh": "和"
  },
  {
    "id": "cs-017",
    "phrase": "of",
    "reduced": "ə",
    "rule": "weak form",
    "explanation": "The function word reduces to a short, unstressed form, often with a schwa.",
    "explanationZh": "功能词弱读成短促的非重读形式，常含央元音。",
    "phraseZh": "的"
  },
  {
    "id": "cs-018",
    "phrase": "can",
    "reduced": "kən",
    "rule": "weak form",
    "explanation": "The function word reduces to a short, unstressed form, often with a schwa.",
    "explanationZh": "功能词弱读成短促的非重读形式，常含央元音。",
    "phraseZh": "能"
  },
  {
    "id": "cs-019",
    "phrase": "for you",
    "reduced": "fer you",
    "rule": "weak form",
    "explanation": "The function word reduces to a short, unstressed form, often with a schwa.",
    "explanationZh": "功能词弱读成短促的非重读形式，常含央元音。",
    "phraseZh": "为你"
  },
  {
    "id": "cs-020",
    "phrase": "to me",
    "reduced": "t' me",
    "rule": "weak form",
    "explanation": "The function word reduces to a short, unstressed form, often with a schwa.",
    "explanationZh": "功能词弱读成短促的非重读形式，常含央元音。",
    "phraseZh": "对我"
  },
  {
    "id": "cs-021",
    "phrase": "from home",
    "reduced": "fr'm home",
    "rule": "weak form",
    "explanation": "The function word reduces to a short, unstressed form, often with a schwa.",
    "explanationZh": "功能词弱读成短促的非重读形式，常含央元音。",
    "phraseZh": "从家"
  },
  {
    "id": "cs-022",
    "phrase": "as well",
    "reduced": "'z well",
    "rule": "weak form",
    "explanation": "The function word reduces to a short, unstressed form, often with a schwa.",
    "explanationZh": "功能词弱读成短促的非重读形式，常含央元音。",
    "phraseZh": "也"
  },
  {
    "id": "cs-023",
    "phrase": "or else",
    "reduced": "r else",
    "rule": "weak form",
    "explanation": "The function word reduces to a short, unstressed form, often with a schwa.",
    "explanationZh": "功能词弱读成短促的非重读形式，常含央元音。",
    "phraseZh": "否则"
  },
  {
    "id": "cs-024",
    "phrase": "would have",
    "reduced": "would've",
    "rule": "weak form",
    "explanation": "The function word reduces to a short, unstressed form, often with a schwa.",
    "explanationZh": "功能词弱读成短促的非重读形式，常含央元音。",
    "phraseZh": "本来会"
  },
  {
    "id": "cs-025",
    "phrase": "should have",
    "reduced": "should've",
    "rule": "weak form",
    "explanation": "The function word reduces to a short, unstressed form, often with a schwa.",
    "explanationZh": "功能词弱读成短促的非重读形式，常含央元音。",
    "phraseZh": "本应该"
  },
  {
    "id": "cs-026",
    "phrase": "could have",
    "reduced": "could've",
    "rule": "weak form",
    "explanation": "The function word reduces to a short, unstressed form, often with a schwa.",
    "explanationZh": "功能词弱读成短促的非重读形式，常含央元音。",
    "phraseZh": "本来能"
  },
  {
    "id": "cs-027",
    "phrase": "might have",
    "reduced": "might've",
    "rule": "weak form",
    "explanation": "The function word reduces to a short, unstressed form, often with a schwa.",
    "explanationZh": "功能词弱读成短促的非重读形式，常含央元音。",
    "phraseZh": "可能已经"
  },
  {
    "id": "cs-028",
    "phrase": "must have",
    "reduced": "must've",
    "rule": "weak form",
    "explanation": "The function word reduces to a short, unstressed form, often with a schwa.",
    "explanationZh": "功能词弱读成短促的非重读形式，常含央元音。",
    "phraseZh": "一定已经"
  },
  {
    "id": "cs-029",
    "phrase": "I am",
    "reduced": "I'm",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "我是"
  },
  {
    "id": "cs-030",
    "phrase": "you are",
    "reduced": "you're",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "你是"
  },
  {
    "id": "cs-031",
    "phrase": "he is",
    "reduced": "he's",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "他是"
  },
  {
    "id": "cs-032",
    "phrase": "she is",
    "reduced": "she's",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "她是"
  },
  {
    "id": "cs-033",
    "phrase": "it is",
    "reduced": "it's",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "它是"
  },
  {
    "id": "cs-034",
    "phrase": "we are",
    "reduced": "we're",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "我们是"
  },
  {
    "id": "cs-035",
    "phrase": "they are",
    "reduced": "they're",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "他们是"
  },
  {
    "id": "cs-036",
    "phrase": "cannot",
    "reduced": "can't",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "不能"
  },
  {
    "id": "cs-037",
    "phrase": "will not",
    "reduced": "won't",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "不会"
  },
  {
    "id": "cs-038",
    "phrase": "shall not",
    "reduced": "shan't",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "不该"
  },
  {
    "id": "cs-039",
    "phrase": "do not",
    "reduced": "don't",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "不要"
  },
  {
    "id": "cs-040",
    "phrase": "is not",
    "reduced": "isn't",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "不是"
  },
  {
    "id": "cs-041",
    "phrase": "have not",
    "reduced": "haven't",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "没有"
  },
  {
    "id": "cs-042",
    "phrase": "what are you",
    "reduced": "whatcha",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "你在做什么"
  },
  {
    "id": "cs-043",
    "phrase": "what do you",
    "reduced": "whaddaya",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "你想要什么"
  },
  {
    "id": "cs-044",
    "phrase": "how do you",
    "reduced": "howdya",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "你怎么样"
  },
  {
    "id": "cs-045",
    "phrase": "did you",
    "reduced": "didja",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "你（过去）做了吗"
  },
  {
    "id": "cs-046",
    "phrase": "would you",
    "reduced": "wouldja",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "你愿意吗"
  },
  {
    "id": "cs-047",
    "phrase": "could you",
    "reduced": "couldja",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "你能吗"
  },
  {
    "id": "cs-048",
    "phrase": "don't you",
    "reduced": "doncha",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "你不吗"
  },
  {
    "id": "cs-049",
    "phrase": "won't you",
    "reduced": "woncha",
    "rule": "contraction",
    "explanation": "Two words merge into one shortened spoken form.",
    "explanationZh": "两个词合并成一个更短的读音形式。",
    "phraseZh": "你不吗"
  },
  {
    "id": "cs-050",
    "phrase": "an apple",
    "reduced": "a napple",
    "rule": "linking",
    "explanation": "The final consonant links to the next vowel, so the words blend into one sound.",
    "explanationZh": "词尾辅音与下一个元音连读，两个词听起来像一个整体。",
    "phraseZh": "一个苹果"
  },
  {
    "id": "cs-051",
    "phrase": "an hour",
    "reduced": "an nour",
    "rule": "linking",
    "explanation": "The final consonant links to the next vowel, so the words blend into one sound.",
    "explanationZh": "词尾辅音与下一个元音连读，两个词听起来像一个整体。",
    "phraseZh": "一小时"
  },
  {
    "id": "cs-052",
    "phrase": "turn it off",
    "reduced": "tur-ni-toff",
    "rule": "linking",
    "explanation": "The final consonant links to the next vowel, so the words blend into one sound.",
    "explanationZh": "词尾辅音与下一个元音连读，两个词听起来像一个整体。",
    "phraseZh": "关掉"
  },
  {
    "id": "cs-053",
    "phrase": "pick it up",
    "reduced": "pi-ki-tup",
    "rule": "linking",
    "explanation": "The final consonant links to the next vowel, so the words blend into one sound.",
    "explanationZh": "词尾辅音与下一个元音连读，两个词听起来像一个整体。",
    "phraseZh": "捡起来"
  },
  {
    "id": "cs-054",
    "phrase": "take it easy",
    "reduced": "ta-ki-teasy",
    "rule": "linking",
    "explanation": "The final consonant links to the next vowel, so the words blend into one sound.",
    "explanationZh": "词尾辅音与下一个元音连读，两个词听起来像一个整体。",
    "phraseZh": "放轻松"
  },
  {
    "id": "cs-055",
    "phrase": "not at all",
    "reduced": "no-ta-tall",
    "rule": "linking",
    "explanation": "The final consonant links to the next vowel, so the words blend into one sound.",
    "explanationZh": "词尾辅音与下一个元音连读，两个词听起来像一个整体。",
    "phraseZh": "一点也不"
  },
  {
    "id": "cs-056",
    "phrase": "in an hour",
    "reduced": "i-na-nour",
    "rule": "linking",
    "explanation": "The final consonant links to the next vowel, so the words blend into one sound.",
    "explanationZh": "词尾辅音与下一个元音连读，两个词听起来像一个整体。",
    "phraseZh": "一小时内"
  },
  {
    "id": "cs-057",
    "phrase": "the end",
    "reduced": "the yend",
    "rule": "intrusion",
    "explanation": "A small /j/, /w/ or /r/ appears between two vowels to ease the link.",
    "explanationZh": "两个元音之间自然插入轻微的 /j/、/w/ 或 /r/ 音，使连接更顺。",
    "phraseZh": "结尾"
  },
  {
    "id": "cs-058",
    "phrase": "go out",
    "reduced": "go wout",
    "rule": "intrusion",
    "explanation": "A small /j/, /w/ or /r/ appears between two vowels to ease the link.",
    "explanationZh": "两个元音之间自然插入轻微的 /j/、/w/ 或 /r/ 音，使连接更顺。",
    "phraseZh": "出去"
  },
  {
    "id": "cs-059",
    "phrase": "see it",
    "reduced": "see yit",
    "rule": "intrusion",
    "explanation": "A small /j/, /w/ or /r/ appears between two vowels to ease the link.",
    "explanationZh": "两个元音之间自然插入轻微的 /j/、/w/ 或 /r/ 音，使连接更顺。",
    "phraseZh": "看见它"
  },
  {
    "id": "cs-060",
    "phrase": "do it",
    "reduced": "do wit",
    "rule": "intrusion",
    "explanation": "A small /j/, /w/ or /r/ appears between two vowels to ease the link.",
    "explanationZh": "两个元音之间自然插入轻微的 /j/、/w/ 或 /r/ 音，使连接更顺。",
    "phraseZh": "做吧"
  },
  {
    "id": "cs-061",
    "phrase": "law and order",
    "reduced": "law rand order",
    "rule": "intrusion",
    "explanation": "A small /j/, /w/ or /r/ appears between two vowels to ease the link.",
    "explanationZh": "两个元音之间自然插入轻微的 /j/、/w/ 或 /r/ 音，使连接更顺。",
    "phraseZh": "法律与秩序"
  },
  {
    "id": "cs-062",
    "phrase": "this year",
    "reduced": "this year",
    "rule": "intrusion",
    "explanation": "A small /j/, /w/ or /r/ appears between two vowels to ease the link.",
    "explanationZh": "两个元音之间自然插入轻微的 /j/、/w/ 或 /r/ 音，使连接更顺。",
    "phraseZh": "今年"
  },
  {
    "id": "cs-063",
    "phrase": "next day",
    "reduced": "nex day",
    "rule": "elision",
    "explanation": "A consonant, usually /t/ or /d/, is dropped at the boundary between consonants.",
    "explanationZh": "两个辅音相接时，通常省略 /t/ 或 /d/。",
    "phraseZh": "第二天"
  },
  {
    "id": "cs-064",
    "phrase": "last night",
    "reduced": "las night",
    "rule": "elision",
    "explanation": "A consonant, usually /t/ or /d/, is dropped at the boundary between consonants.",
    "explanationZh": "两个辅音相接时，通常省略 /t/ 或 /d/。",
    "phraseZh": "昨晚"
  },
  {
    "id": "cs-065",
    "phrase": "must be",
    "reduced": "mus be",
    "rule": "elision",
    "explanation": "A consonant, usually /t/ or /d/, is dropped at the boundary between consonants.",
    "explanationZh": "两个辅音相接时，通常省略 /t/ 或 /d/。",
    "phraseZh": "一定是"
  },
  {
    "id": "cs-066",
    "phrase": "just one",
    "reduced": "jus one",
    "rule": "elision",
    "explanation": "A consonant, usually /t/ or /d/, is dropped at the boundary between consonants.",
    "explanationZh": "两个辅音相接时，通常省略 /t/ 或 /d/。",
    "phraseZh": "就一个"
  },
  {
    "id": "cs-067",
    "phrase": "old man",
    "reduced": "ol man",
    "rule": "elision",
    "explanation": "A consonant, usually /t/ or /d/, is dropped at the boundary between consonants.",
    "explanationZh": "两个辅音相接时，通常省略 /t/ 或 /d/。",
    "phraseZh": "老人"
  },
  {
    "id": "cs-068",
    "phrase": "hand bag",
    "reduced": "han bag",
    "rule": "elision",
    "explanation": "A consonant, usually /t/ or /d/, is dropped at the boundary between consonants.",
    "explanationZh": "两个辅音相接时，通常省略 /t/ 或 /d/。",
    "phraseZh": "手提包"
  },
  {
    "id": "cs-069",
    "phrase": "friendship",
    "reduced": "frien-ship",
    "rule": "elision",
    "explanation": "A consonant, usually /t/ or /d/, is dropped at the boundary between consonants.",
    "explanationZh": "两个辅音相接时，通常省略 /t/ 或 /d/。",
    "phraseZh": "友谊"
  },
  {
    "id": "cs-070",
    "phrase": "ten boys",
    "reduced": "tem boys",
    "rule": "assimilation",
    "explanation": "A sound changes to become more like the sound that follows it.",
    "explanationZh": "一个音受后一个音影响，发音部位变得更接近。",
    "phraseZh": "十个男孩"
  },
  {
    "id": "cs-071",
    "phrase": "good boy",
    "reduced": "gub boy",
    "rule": "assimilation",
    "explanation": "A sound changes to become more like the sound that follows it.",
    "explanationZh": "一个音受后一个音影响，发音部位变得更接近。",
    "phraseZh": "好孩子"
  },
  {
    "id": "cs-072",
    "phrase": "that person",
    "reduced": "thap person",
    "rule": "assimilation",
    "explanation": "A sound changes to become more like the sound that follows it.",
    "explanationZh": "一个音受后一个音影响，发音部位变得更接近。",
    "phraseZh": "那个人"
  },
  {
    "id": "cs-073",
    "phrase": "this shop",
    "reduced": "thi shop",
    "rule": "assimilation",
    "explanation": "A sound changes to become more like the sound that follows it.",
    "explanationZh": "一个音受后一个音影响，发音部位变得更接近。",
    "phraseZh": "这家店"
  },
  {
    "id": "cs-074",
    "phrase": "those shoes",
    "reduced": "tho shoes",
    "rule": "assimilation",
    "explanation": "A sound changes to become more like the sound that follows it.",
    "explanationZh": "一个音受后一个音影响，发音部位变得更接近。",
    "phraseZh": "那些鞋"
  },
  {
    "id": "cs-075",
    "phrase": "get you",
    "reduced": "getcha",
    "rule": "assimilation",
    "explanation": "A sound changes to become more like the sound that follows it.",
    "explanationZh": "一个音受后一个音影响，发音部位变得更接近。",
    "phraseZh": "明白你"
  },
  {
    "id": "cs-076",
    "phrase": "meet you",
    "reduced": "meetcha",
    "rule": "assimilation",
    "explanation": "A sound changes to become more like the sound that follows it.",
    "explanationZh": "一个音受后一个音影响，发音部位变得更接近。",
    "phraseZh": "见到你"
  },
  {
    "id": "cs-077",
    "phrase": "bet you",
    "reduced": "betcha",
    "rule": "assimilation",
    "explanation": "A sound changes to become more like the sound that follows it.",
    "explanationZh": "一个音受后一个音影响，发音部位变得更接近。",
    "phraseZh": "我敢说"
  },
  {
    "id": "cs-078",
    "phrase": "water",
    "reduced": "wader",
    "rule": "flapping",
    "explanation": "A /t/ between vowels becomes a quick flap that sounds like /d/.",
    "explanationZh": "元音之间的 /t/ 变成类似 /d/ 的快速弹舌音。",
    "phraseZh": "水"
  },
  {
    "id": "cs-079",
    "phrase": "better",
    "reduced": "bedder",
    "rule": "flapping",
    "explanation": "A /t/ between vowels becomes a quick flap that sounds like /d/.",
    "explanationZh": "元音之间的 /t/ 变成类似 /d/ 的快速弹舌音。",
    "phraseZh": "更好"
  },
  {
    "id": "cs-080",
    "phrase": "city",
    "reduced": "siddy",
    "rule": "flapping",
    "explanation": "A /t/ between vowels becomes a quick flap that sounds like /d/.",
    "explanationZh": "元音之间的 /t/ 变成类似 /d/ 的快速弹舌音。",
    "phraseZh": "城市"
  },
  {
    "id": "cs-081",
    "phrase": "little",
    "reduced": "liddle",
    "rule": "flapping",
    "explanation": "A /t/ between vowels becomes a quick flap that sounds like /d/.",
    "explanationZh": "元音之间的 /t/ 变成类似 /d/ 的快速弹舌音。",
    "phraseZh": "小"
  },
  {
    "id": "cs-082",
    "phrase": "butter",
    "reduced": "budder",
    "rule": "flapping",
    "explanation": "A /t/ between vowels becomes a quick flap that sounds like /d/.",
    "explanationZh": "元音之间的 /t/ 变成类似 /d/ 的快速弹舌音。",
    "phraseZh": "黄油"
  },
  {
    "id": "cs-083",
    "phrase": "writer",
    "reduced": "rider",
    "rule": "flapping",
    "explanation": "A /t/ between vowels becomes a quick flap that sounds like /d/.",
    "explanationZh": "元音之间的 /t/ 变成类似 /d/ 的快速弹舌音。",
    "phraseZh": "作家"
  },
  {
    "id": "cs-084",
    "phrase": "matter",
    "reduced": "madder",
    "rule": "flapping",
    "explanation": "A /t/ between vowels becomes a quick flap that sounds like /d/.",
    "explanationZh": "元音之间的 /t/ 变成类似 /d/ 的快速弹舌音。",
    "phraseZh": "事情"
  },
  {
    "id": "cs-085",
    "phrase": "party",
    "reduced": "pardy",
    "rule": "flapping",
    "explanation": "A /t/ between vowels becomes a quick flap that sounds like /d/.",
    "explanationZh": "元音之间的 /t/ 变成类似 /d/ 的快速弹舌音。",
    "phraseZh": "派对"
  },
  {
    "id": "cs-086",
    "phrase": "thirty",
    "reduced": "thirdy",
    "rule": "flapping",
    "explanation": "A /t/ between vowels becomes a quick flap that sounds like /d/.",
    "explanationZh": "元音之间的 /t/ 变成类似 /d/ 的快速弹舌音。",
    "phraseZh": "三十"
  },
  {
    "id": "cs-087",
    "phrase": "big game",
    "reduced": "big gain",
    "rule": "gemination",
    "explanation": "Two identical consonants merge into a single longer sound.",
    "explanationZh": "两个相同的辅音合并成一个稍长的音。",
    "phraseZh": "大赛"
  },
  {
    "id": "cs-088",
    "phrase": "black cat",
    "reduced": "black kat",
    "rule": "gemination",
    "explanation": "Two identical consonants merge into a single longer sound.",
    "explanationZh": "两个相同的辅音合并成一个稍长的音。",
    "phraseZh": "黑猫"
  },
  {
    "id": "cs-089",
    "phrase": "hot tea",
    "reduced": "hot tea",
    "rule": "gemination",
    "explanation": "Two identical consonants merge into a single longer sound.",
    "explanationZh": "两个相同的辅音合并成一个稍长的音。",
    "phraseZh": "热茶"
  },
  {
    "id": "cs-090",
    "phrase": "book case",
    "reduced": "book case",
    "rule": "gemination",
    "explanation": "Two identical consonants merge into a single longer sound.",
    "explanationZh": "两个相同的辅音合并成一个稍长的音。",
    "phraseZh": "书柜"
  },
  {
    "id": "cs-091",
    "phrase": "keep peace",
    "reduced": "keep peace",
    "rule": "gemination",
    "explanation": "Two identical consonants merge into a single longer sound.",
    "explanationZh": "两个相同的辅音合并成一个稍长的音。",
    "phraseZh": "保持和平"
  },
  {
    "id": "cs-092",
    "phrase": "bad day",
    "reduced": "bad day",
    "rule": "gemination",
    "explanation": "Two identical consonants merge into a single longer sound.",
    "explanationZh": "两个相同的辅音合并成一个稍长的音。",
    "phraseZh": "糟糕的一天"
  },
  {
    "id": "cs-093",
    "phrase": "good day",
    "reduced": "good day",
    "rule": "gemination",
    "explanation": "Two identical consonants merge into a single longer sound.",
    "explanationZh": "两个相同的辅音合并成一个稍长的音。",
    "phraseZh": "你好"
  },
  {
    "id": "cs-094",
    "phrase": "some money",
    "reduced": "some money",
    "rule": "gemination",
    "explanation": "Two identical consonants merge into a single longer sound.",
    "explanationZh": "两个相同的辅音合并成一个稍长的音。",
    "phraseZh": "一些钱"
  },
  {
    "id": "cs-095",
    "phrase": "cat tale",
    "reduced": "cat tale",
    "rule": "gemination",
    "explanation": "Two identical consonants merge into a single longer sound.",
    "explanationZh": "两个相同的辅音合并成一个稍长的音。",
    "phraseZh": "猫的故事"
  },
  {
    "id": "cs-096",
    "phrase": "tell them",
    "reduced": "tell'em",
    "rule": "weak form",
    "explanation": "The function word reduces to a short, unstressed form, often with a schwa.",
    "explanationZh": "功能词弱读成短促的非重读形式，常含央元音。",
    "phraseZh": "告诉他们"
  },
  {
    "id": "cs-097",
    "phrase": "at home",
    "reduced": "at home",
    "rule": "weak form",
    "explanation": "The function word reduces to a short, unstressed form, often with a schwa.",
    "explanationZh": "功能词弱读成短促的非重读形式，常含央元音。",
    "phraseZh": "在家"
  },
  {
    "id": "cs-098",
    "phrase": "give it to him",
    "reduced": "gi-vi-tu-im",
    "rule": "linking",
    "explanation": "The final consonant links to the next vowel, so the words blend into one sound.",
    "explanationZh": "词尾辅音与下一个元音连读，两个词听起来像一个整体。",
    "phraseZh": "把它给他"
  },
  {
    "id": "cs-099",
    "phrase": "come on in",
    "reduced": "co-mo-nin",
    "rule": "linking",
    "explanation": "The final consonant links to the next vowel, so the words blend into one sound.",
    "explanationZh": "词尾辅音与下一个元音连读，两个词听起来像一个整体。",
    "phraseZh": "进来吧"
  },
  {
    "id": "cs-100",
    "phrase": "what is it",
    "reduced": "wha-ti-zit",
    "rule": "linking",
    "explanation": "The final consonant links to the next vowel, so the words blend into one sound.",
    "explanationZh": "词尾辅音与下一个元音连读，两个词听起来像一个整体。",
    "phraseZh": "这是什么"
  }
];

export const pronunciationStats = {
  minimalPairs: minimalPairs.length,
  wordStress: wordStressItems.length,
  sentenceStress: sentenceStressItems.length,
  connectedSpeech: connectedSpeechItems.length,
  phonemes: phonemeInventory.length,
};
