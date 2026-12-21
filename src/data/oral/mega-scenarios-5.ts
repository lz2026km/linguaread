// Content workstream A (v7.1.51): 100 additional bilingual role-play scenarios
// with authentic situations, key phrases, eight-turn model dialogues and rubrics.
import type { MegaOralScenario } from './mega-scenarios';

export const megaOralScenarios5: MegaOralScenario[] = [
  {
    "id": "m5-oral-001",
    "title": "Changing a flight to an earlier time",
    "titleZh": "改签到更早的航班",
    "situation": "Your afternoon flight to Madrid has been delayed by four hours, and you need to get there earlier for a wedding rehearsal.",
    "situationZh": "你下午飞往马德里的航班延误了四个小时，而你需要更早赶到参加婚礼彩排。",
    "roles": [
      {
        "name": "Passenger",
        "nameZh": "乘客",
        "description": "Opens the exchange about changing a flight to an earlier time, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“改签到更早的航班”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Airline agent",
        "nameZh": "航空公司职员",
        "description": "Responds to the request about changing a flight to an earlier time, offers options and confirms the next step.",
        "descriptionZh": "回应关于“改签到更早的航班”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Excuse me, my flight to Madrid was delayed by four hours this afternoon.",
        "chinese": "打扰一下，我今天下午飞往马德里的航班延误了四个小时。",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "I am sorry about that. Let me check whether there is an earlier seat available.",
        "chinese": "很抱歉。我查一下是否有更早的座位。",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "I have a wedding rehearsal at seven, so arriving tonight would be too late.",
        "chinese": "我七点要参加婚礼彩排，所以今晚才到就太晚了。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "There is one seat on the eleven o'clock flight, but it leaves from gate B twelve.",
        "chinese": "十一点的航班有一个座位，但从B12登机口出发。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "Could you move my checked bag to the earlier flight as well?",
        "chinese": "你能把我的托运行李也转到更早的航班上吗？",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Changing a flight to an earlier time” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Changing a flight to an earlier time” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Changing a flight to an earlier time” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“改签到更早的航班”的情境，再练习开场句直到自然流畅。",
      "在“改签到更早的航班”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“改签到更早的航班”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "travel",
    "modelDialogue": [
      {
        "speaker": "Passenger",
        "english": "Excuse me, my flight to Madrid was delayed by four hours this afternoon.",
        "chinese": "打扰一下，我今天下午飞往马德里的航班延误了四个小时。"
      },
      {
        "speaker": "Airline agent",
        "english": "I am sorry about that. Let me check whether there is an earlier seat available.",
        "chinese": "很抱歉。我查一下是否有更早的座位。"
      },
      {
        "speaker": "Passenger",
        "english": "I have a wedding rehearsal at seven, so arriving tonight would be too late.",
        "chinese": "我七点要参加婚礼彩排，所以今晚才到就太晚了。"
      },
      {
        "speaker": "Airline agent",
        "english": "There is one seat on the eleven o'clock flight, but it leaves from gate B twelve.",
        "chinese": "十一点的航班有一个座位，但从B12登机口出发。"
      },
      {
        "speaker": "Passenger",
        "english": "That sounds much better. Is there any charge for changing my ticket?",
        "chinese": "那听起来好多了。改签机票需要收费吗？"
      },
      {
        "speaker": "Airline agent",
        "english": "Normally there is a fifty-euro fee, but we will waive it because of the delay.",
        "chinese": "通常要收五十欧元手续费，但因为是延误，我们会免除。"
      },
      {
        "speaker": "Passenger",
        "english": "Could you move my checked bag to the earlier flight as well?",
        "chinese": "你能把我的托运行李也转到更早的航班上吗？"
      },
      {
        "speaker": "Airline agent",
        "english": "Of course. Please go straight to security and I will print your new boarding pass.",
        "chinese": "当然可以。请直接去安检，我会为您打印新的登机牌。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the changing a flight to an earlier time goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through changing a flight to an earlier time in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to changing a flight to an earlier time, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during changing a flight to an earlier time."
      }
    ]
  },
  {
    "id": "m5-oral-002",
    "title": "Checking in early at a hostel",
    "titleZh": "提前到青年旅舍寄存行李",
    "situation": "You arrive at a hostel in Lisbon before check-in time and want to leave your bags, ask about breakfast and choose a quiet dorm.",
    "situationZh": "你提前到达里斯本一家青年旅舍，想寄存行李、询问早餐并选择一个安静的宿舍间。",
    "roles": [
      {
        "name": "Traveller",
        "nameZh": "旅客",
        "description": "Opens the exchange about checking in early at a hostel, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“提前到青年旅舍寄存行李”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Hostel receptionist",
        "nameZh": "旅舍前台",
        "description": "Responds to the request about checking in early at a hostel, offers options and confirms the next step.",
        "descriptionZh": "回应关于“提前到青年旅舍寄存行李”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I have a reservation for three nights, but I know check-in is not until three.",
        "chinese": "你好，我预订了三晚，但我知道下午三点才能办理入住。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "You are welcome to leave your bags in the storage room behind reception.",
        "chinese": "你可以把行李放在前台后面的寄存室。",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "Thank you. Could you also tell me what time breakfast is served?",
        "chinese": "谢谢。你还能告诉我早餐几点供应吗？",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "Breakfast is from seven to ten in the kitchen, and it is included in your stay.",
        "chinese": "早餐七点到十点在厨房供应，已包含在你的住宿里。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "Could I also have a locker key for my backpack?",
        "chinese": "我还能拿一把背包储物柜的钥匙吗？",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Checking in early at a hostel” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Checking in early at a hostel” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Checking in early at a hostel” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“提前到青年旅舍寄存行李”的情境，再练习开场句直到自然流畅。",
      "在“提前到青年旅舍寄存行李”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“提前到青年旅舍寄存行李”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "travel",
    "modelDialogue": [
      {
        "speaker": "Traveller",
        "english": "Hello, I have a reservation for three nights, but I know check-in is not until three.",
        "chinese": "你好，我预订了三晚，但我知道下午三点才能办理入住。"
      },
      {
        "speaker": "Hostel receptionist",
        "english": "You are welcome to leave your bags in the storage room behind reception.",
        "chinese": "你可以把行李放在前台后面的寄存室。"
      },
      {
        "speaker": "Traveller",
        "english": "Thank you. Could you also tell me what time breakfast is served?",
        "chinese": "谢谢。你还能告诉我早餐几点供应吗？"
      },
      {
        "speaker": "Hostel receptionist",
        "english": "Breakfast is from seven to ten in the kitchen, and it is included in your stay.",
        "chinese": "早餐七点到十点在厨房供应，已包含在你的住宿里。"
      },
      {
        "speaker": "Traveller",
        "english": "Great. Is there a quiet dorm away from the street? I am a light sleeper.",
        "chinese": "太好了。有没有远离街道的安静宿舍间？我睡觉很轻。"
      },
      {
        "speaker": "Hostel receptionist",
        "english": "The top floor is much quieter; I can give you a bed in the six-person room there.",
        "chinese": "顶楼安静得多，我可以把你安排在那边六人间的一张床。"
      },
      {
        "speaker": "Traveller",
        "english": "Could I also have a locker key for my backpack?",
        "chinese": "我还能拿一把背包储物柜的钥匙吗？"
      },
      {
        "speaker": "Hostel receptionist",
        "english": "Here is your key and the Wi-Fi password. Check-in is at three, and I will keep your bags safe until then.",
        "chinese": "这是你的钥匙和无线网络密码。下午三点办理入住，我会在那之前妥善保管你的行李。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the checking in early at a hostel goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through checking in early at a hostel in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to checking in early at a hostel, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during checking in early at a hostel."
      }
    ]
  },
  {
    "id": "m5-oral-003",
    "title": "Reporting a missed connection",
    "titleZh": "报告错过转机",
    "situation": "Your first flight landed late, so you missed the connection to Oslo and need the airline to rebook you.",
    "situationZh": "你的第一班飞机晚点落地，因此错过了飞往奥斯陆的转机，需要航空公司帮你改签。",
    "roles": [
      {
        "name": "Passenger",
        "nameZh": "乘客",
        "description": "Opens the exchange about reporting a missed connection, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“报告错过转机”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Transfer desk agent",
        "nameZh": "转机柜台职员",
        "description": "Responds to the request about reporting a missed connection, offers options and confirms the next step.",
        "descriptionZh": "回应关于“报告错过转机”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Excuse me, I missed my connection to Oslo because the flight from Rome landed forty minutes late.",
        "chinese": "打扰一下，因为从罗马来的航班晚点四十分钟，我错过了飞往奥斯陆的转机。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "I am sorry to hear that. May I see your passport and both boarding passes?",
        "chinese": "很遗憾听到这件事。能看一下您的护照和两张登机牌吗？",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "Here they are. I need to reach Oslo tonight if there is any possible route.",
        "chinese": "给您。如果有任何可行路线，我今晚需要赶到奥斯陆。",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "There is a flight at nine through Copenhagen, but you would have only thirty-five minutes to transfer.",
        "chinese": "晚上九点有一班经哥本哈根的航班，但您转机只有三十五分钟。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "I would rather take the morning flight than risk another missed connection.",
        "chinese": "我宁愿坐早班机，也不想再冒错过转机的风险。",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Reporting a missed connection” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Reporting a missed connection” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Reporting a missed connection” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“报告错过转机”的情境，再练习开场句直到自然流畅。",
      "在“报告错过转机”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“报告错过转机”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "travel",
    "modelDialogue": [
      {
        "speaker": "Passenger",
        "english": "Excuse me, I missed my connection to Oslo because the flight from Rome landed forty minutes late.",
        "chinese": "打扰一下，因为从罗马来的航班晚点四十分钟，我错过了飞往奥斯陆的转机。"
      },
      {
        "speaker": "Transfer desk agent",
        "english": "I am sorry to hear that. May I see your passport and both boarding passes?",
        "chinese": "很遗憾听到这件事。能看一下您的护照和两张登机牌吗？"
      },
      {
        "speaker": "Passenger",
        "english": "Here they are. I need to reach Oslo tonight if there is any possible route.",
        "chinese": "给您。如果有任何可行路线，我今晚需要赶到奥斯陆。"
      },
      {
        "speaker": "Transfer desk agent",
        "english": "There is a flight at nine through Copenhagen, but you would have only thirty-five minutes to transfer.",
        "chinese": "晚上九点有一班经哥本哈根的航班，但您转机只有三十五分钟。"
      },
      {
        "speaker": "Passenger",
        "english": "Thirty-five minutes sounds risky. Is there another option tomorrow morning?",
        "chinese": "三十五分钟听起来有风险。明天早上还有别的选择吗？"
      },
      {
        "speaker": "Transfer desk agent",
        "english": "The first flight tomorrow leaves at seven and arrives before ten, and I can put you in a hotel tonight.",
        "chinese": "明天第一班飞机七点起飞，十点前到达，今晚我可以安排您住酒店。"
      },
      {
        "speaker": "Passenger",
        "english": "I would rather take the morning flight than risk another missed connection.",
        "chinese": "我宁愿坐早班机，也不想再冒错过转机的风险。"
      },
      {
        "speaker": "Transfer desk agent",
        "english": "Understood. Here is your new boarding pass, a hotel voucher and a meal ticket for tonight.",
        "chinese": "明白了。这是您的新登机牌、酒店券和今晚的餐券。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the reporting a missed connection goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through reporting a missed connection in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to reporting a missed connection, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during reporting a missed connection."
      }
    ]
  },
  {
    "id": "m5-oral-004",
    "title": "Buying a museum pass",
    "titleZh": "购买博物馆通票",
    "situation": "You are at a tourist information office in Florence and want advice on a pass that covers several museums and buses.",
    "situationZh": "你在佛罗伦萨一家旅游咨询处，想了解一张可参观多家博物馆并乘坐公交的通票。",
    "roles": [
      {
        "name": "Tourist",
        "nameZh": "游客",
        "description": "Opens the exchange about buying a museum pass, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“购买博物馆通票”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Information officer",
        "nameZh": "咨询处职员",
        "description": "Responds to the request about buying a museum pass, offers options and confirms the next step.",
        "descriptionZh": "回应关于“购买博物馆通票”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Good morning. I would like to buy a pass for the main museums in the city.",
        "chinese": "早上好。我想买一张参观城里主要博物馆的通票。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "We have a two-day card that includes five museums and all city buses.",
        "chinese": "我们有二日卡，包含五家博物馆和所有市内公交。",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "Does it include the cathedral museum, or is that separate?",
        "chinese": "它包含大教堂博物馆吗，还是需要另外购票？",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "The cathedral museum is separate, but you get a small discount with this card.",
        "chinese": "大教堂博物馆是单独的，但用这张卡可以享受小幅折扣。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "Then one two-day card, please. I will pay by card if that is convenient.",
        "chinese": "那请给我一张二日卡。如果方便的话，我刷卡付款。",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Buying a museum pass” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Buying a museum pass” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Buying a museum pass” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“购买博物馆通票”的情境，再练习开场句直到自然流畅。",
      "在“购买博物馆通票”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“购买博物馆通票”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "travel",
    "modelDialogue": [
      {
        "speaker": "Tourist",
        "english": "Good morning. I would like to buy a pass for the main museums in the city.",
        "chinese": "早上好。我想买一张参观城里主要博物馆的通票。"
      },
      {
        "speaker": "Information officer",
        "english": "We have a two-day card that includes five museums and all city buses.",
        "chinese": "我们有二日卡，包含五家博物馆和所有市内公交。"
      },
      {
        "speaker": "Tourist",
        "english": "Does it include the cathedral museum, or is that separate?",
        "chinese": "它包含大教堂博物馆吗，还是需要另外购票？"
      },
      {
        "speaker": "Information officer",
        "english": "The cathedral museum is separate, but you get a small discount with this card.",
        "chinese": "大教堂博物馆是单独的，但用这张卡可以享受小幅折扣。"
      },
      {
        "speaker": "Tourist",
        "english": "I see. Can I skip the queue at the Uffizi with this card?",
        "chinese": "明白了。用这张卡参观乌菲齐美术馆可以免排队吗？"
      },
      {
        "speaker": "Information officer",
        "english": "You still need a timed booking, but the card lets you reserve a slot without paying again.",
        "chinese": "您仍需预约入场时段，但这张卡让您免费预约时段。"
      },
      {
        "speaker": "Tourist",
        "english": "Then one two-day card, please. I will pay by card if that is convenient.",
        "chinese": "那请给我一张二日卡。如果方便的话，我刷卡付款。"
      },
      {
        "speaker": "Information officer",
        "english": "Of course. Tap your card here and I will write the activation date on the back.",
        "chinese": "当然可以。请在这里刷卡，我会把生效日期写在背面。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the buying a museum pass goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through buying a museum pass in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to buying a museum pass, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during buying a museum pass."
      }
    ]
  },
  {
    "id": "m5-oral-005",
    "title": "Arranging airport assistance for a parent",
    "titleZh": "为母亲预约机场协助服务",
    "situation": "Your mother uses a wheelchair and is flying alone to Frankfurt, so you call the airline to arrange assistance.",
    "situationZh": "你母亲坐轮椅，将独自飞往法兰克福，你打电话给航空公司预约协助服务。",
    "roles": [
      {
        "name": "Caller",
        "nameZh": "来电者",
        "description": "Opens the exchange about arranging airport assistance for a parent, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“为母亲预约机场协助服务”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Airline assistant",
        "nameZh": "航空公司客服",
        "description": "Responds to the request about arranging airport assistance for a parent, offers options and confirms the next step.",
        "descriptionZh": "回应关于“为母亲预约机场协助服务”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I am calling about assistance for my mother, who uses a wheelchair on her flight to Frankfurt.",
        "chinese": "你好，我打电话是想为我母亲申请协助，她坐轮椅乘机去法兰克福。",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "Certainly. Could you give me her booking reference and flight number?",
        "chinese": "好的。能告诉我她的订座编号和航班号吗？",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "The reference is LK seven four two, and the flight leaves on Sunday at two fifteen.",
        "chinese": "订座编号是LK742，航班周日两点十五分起飞。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "I have added wheelchair assistance from check-in to the aircraft door.",
        "chinese": "我已经添加了从值机柜台到机舱门口的轮椅协助。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "Will someone meet her when she lands in Frankfurt, or should I arrange that separately?",
        "chinese": "她到法兰克福落地后会有人接应吗，还是我需要另外安排？",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Arranging airport assistance for a parent” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Arranging airport assistance for a parent” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Arranging airport assistance for a parent” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“为母亲预约机场协助服务”的情境，再练习开场句直到自然流畅。",
      "在“为母亲预约机场协助服务”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“为母亲预约机场协助服务”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "travel",
    "modelDialogue": [
      {
        "speaker": "Caller",
        "english": "Hello, I am calling about assistance for my mother, who uses a wheelchair on her flight to Frankfurt.",
        "chinese": "你好，我打电话是想为我母亲申请协助，她坐轮椅乘机去法兰克福。"
      },
      {
        "speaker": "Airline assistant",
        "english": "Certainly. Could you give me her booking reference and flight number?",
        "chinese": "好的。能告诉我她的订座编号和航班号吗？"
      },
      {
        "speaker": "Caller",
        "english": "The reference is LK seven four two, and the flight leaves on Sunday at two fifteen.",
        "chinese": "订座编号是LK742，航班周日两点十五分起飞。"
      },
      {
        "speaker": "Airline assistant",
        "english": "I have added wheelchair assistance from check-in to the aircraft door.",
        "chinese": "我已经添加了从值机柜台到机舱门口的轮椅协助。"
      },
      {
        "speaker": "Caller",
        "english": "She can walk a few steps, so she does not need to be carried onto the plane.",
        "chinese": "她能走几步，所以不需要被抬上飞机。"
      },
      {
        "speaker": "Airline assistant",
        "english": "That is helpful to know. Ask her to arrive two hours early and go to the special assistance desk.",
        "chinese": "这很有帮助。请让她提前两小时到达，并前往特殊协助柜台。"
      },
      {
        "speaker": "Caller",
        "english": "Will someone meet her when she lands in Frankfurt, or should I arrange that separately?",
        "chinese": "她到法兰克福落地后会有人接应吗，还是我需要另外安排？"
      },
      {
        "speaker": "Airline assistant",
        "english": "It is already requested at both airports. I will email you a confirmation with a phone number for her.",
        "chinese": "两个机场都已申请。我会给您发确认邮件，里面附有她可拨打的电话号码。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the arranging airport assistance for a parent goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through arranging airport assistance for a parent in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to arranging airport assistance for a parent, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during arranging airport assistance for a parent."
      }
    ]
  },
  {
    "id": "m5-oral-006",
    "title": "Renting a car with child seats",
    "titleZh": "租车并预订儿童座椅",
    "situation": "You are at a car rental desk in Malaga and need a car for four days with two child seats and a small automatic.",
    "situationZh": "你在马拉加一个租车柜台，需要租四天车，配两个儿童座椅，还要一辆小型自动挡车。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about renting a car with child seats, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“租车并预订儿童座椅”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Rental agent",
        "nameZh": "租车职员",
        "description": "Responds to the request about renting a car with child seats, offers options and confirms the next step.",
        "descriptionZh": "回应关于“租车并预订儿童座椅”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I have a booking for a small car for four days.",
        "chinese": "你好，我预订了一辆小车，用四天。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "Welcome. I can offer an automatic hatchback with air conditioning for the same price.",
        "chinese": "欢迎。我可以同价提供一个带空调的自动挡掀背车。",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "That sounds good. We also need two child seats for a four-year-old and a six-year-old.",
        "chinese": "听起来不错。我们还需要两个儿童座椅，给一个四岁和一个六岁的孩子。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "We have both available at six euros each per day, or you can bring your own.",
        "chinese": "我们两种都有，每个每天六欧元，您也可以自带。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "Is insurance included, or should I add the extra cover for windows and tyres?",
        "chinese": "保险包含在内吗，还是我应该加上车窗和轮胎的额外保障？",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Renting a car with child seats” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Renting a car with child seats” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Renting a car with child seats” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“租车并预订儿童座椅”的情境，再练习开场句直到自然流畅。",
      "在“租车并预订儿童座椅”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“租车并预订儿童座椅”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "travel",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Hello, I have a booking for a small car for four days.",
        "chinese": "你好，我预订了一辆小车，用四天。"
      },
      {
        "speaker": "Rental agent",
        "english": "Welcome. I can offer an automatic hatchback with air conditioning for the same price.",
        "chinese": "欢迎。我可以同价提供一个带空调的自动挡掀背车。"
      },
      {
        "speaker": "Customer",
        "english": "That sounds good. We also need two child seats for a four-year-old and a six-year-old.",
        "chinese": "听起来不错。我们还需要两个儿童座椅，给一个四岁和一个六岁的孩子。"
      },
      {
        "speaker": "Rental agent",
        "english": "We have both available at six euros each per day, or you can bring your own.",
        "chinese": "我们两种都有，每个每天六欧元，您也可以自带。"
      },
      {
        "speaker": "Customer",
        "english": "We will rent them, because we are travelling by train tomorrow and cannot carry them.",
        "chinese": "我们租吧，因为明天要坐火车，带不了它们。"
      },
      {
        "speaker": "Rental agent",
        "english": "No problem. The deposit is two hundred euros, and the car has a full tank of petrol.",
        "chinese": "没问题。押金是二百欧元，车已加满油。"
      },
      {
        "speaker": "Customer",
        "english": "Is insurance included, or should I add the extra cover for windows and tyres?",
        "chinese": "保险包含在内吗，还是我应该加上车窗和轮胎的额外保障？"
      },
      {
        "speaker": "Rental agent",
        "english": "I would recommend the extra cover for ten euros a day. Here are the keys, and the car is in bay seven.",
        "chinese": "我建议加每天十欧元的额外保障。这是钥匙，车在七号车位。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the renting a car with child seats goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through renting a car with child seats in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to renting a car with child seats, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during renting a car with child seats."
      }
    ]
  },
  {
    "id": "m5-oral-007",
    "title": "Opening a student bank account",
    "titleZh": "学生开设银行账户",
    "situation": "You are a new international student in Dublin and want to open a basic bank account with no monthly fee.",
    "situationZh": "你是都柏林一名新来的国际学生，想开一个不收月费的基本银行账户。",
    "roles": [
      {
        "name": "Student",
        "nameZh": "学生",
        "description": "Opens the exchange about opening a student bank account, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“学生开设银行账户”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Bank adviser",
        "nameZh": "银行顾问",
        "description": "Responds to the request about opening a student bank account, offers options and confirms the next step.",
        "descriptionZh": "回应关于“学生开设银行账户”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Good afternoon. I would like to open a student bank account without a monthly fee.",
        "chinese": "下午好。我想开一个不收月费的学生银行账户。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "Certainly. Do you have your passport, your student letter and proof of address?",
        "chinese": "好的。您带了护照、学生证明和地址证明吗？",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "I have the first two documents, but my address letter has not arrived yet.",
        "chinese": "我带了前两份材料，但地址证明信还没到。",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "You can use this form from your landlord if it shows the address and her signature.",
        "chinese": "如果房东的表格写明了地址并有她的签名，也可以用。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "Could you also tell me whether there is a fee for using my card abroad?",
        "chinese": "您还能告诉我用这张卡在国外消费是否收费吗？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Opening a student bank account” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Opening a student bank account” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Opening a student bank account” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“学生开设银行账户”的情境，再练习开场句直到自然流畅。",
      "在“学生开设银行账户”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“学生开设银行账户”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "service",
    "modelDialogue": [
      {
        "speaker": "Student",
        "english": "Good afternoon. I would like to open a student bank account without a monthly fee.",
        "chinese": "下午好。我想开一个不收月费的学生银行账户。"
      },
      {
        "speaker": "Bank adviser",
        "english": "Certainly. Do you have your passport, your student letter and proof of address?",
        "chinese": "好的。您带了护照、学生证明和地址证明吗？"
      },
      {
        "speaker": "Student",
        "english": "I have the first two documents, but my address letter has not arrived yet.",
        "chinese": "我带了前两份材料，但地址证明信还没到。"
      },
      {
        "speaker": "Bank adviser",
        "english": "You can use this form from your landlord if it shows the address and her signature.",
        "chinese": "如果房东的表格写明了地址并有她的签名，也可以用。"
      },
      {
        "speaker": "Student",
        "english": "I have a signed tenancy letter from my landlord. Will that be enough?",
        "chinese": "我有房东签名的租房证明信。那够吗？"
      },
      {
        "speaker": "Bank adviser",
        "english": "That should be fine. Let me copy it and check your details on the system.",
        "chinese": "应该可以。让我复印一下，并在系统里核对您的信息。"
      },
      {
        "speaker": "Student",
        "english": "Could you also tell me whether there is a fee for using my card abroad?",
        "chinese": "您还能告诉我用这张卡在国外消费是否收费吗？"
      },
      {
        "speaker": "Bank adviser",
        "english": "There is no annual fee, but foreign cash withdrawals cost two percent. Your card will arrive by post in five working days.",
        "chinese": "没有年费，但境外取现收取百分之二的手续费。您的卡会在五个工作日内寄到。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the opening a student bank account goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through opening a student bank account in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to opening a student bank account, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during opening a student bank account."
      }
    ]
  },
  {
    "id": "m5-oral-008",
    "title": "Repairing a torn jacket zip",
    "titleZh": "修补夹克拉链",
    "situation": "The zip on your winter jacket broke, and you take it to a tailor in Riga to ask whether it can be repaired quickly.",
    "situationZh": "你冬季夹克的拉链坏了，你拿到里加一家裁缝店，想问问能否尽快修好。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about repairing a torn jacket zip, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“修补夹克拉链”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Tailor",
        "nameZh": "裁缝",
        "description": "Responds to the request about repairing a torn jacket zip, offers options and confirms the next step.",
        "descriptionZh": "回应关于“修补夹克拉链”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, the zip on this jacket is stuck and the bottom part is broken.",
        "chinese": "你好，这件夹克的拉链卡住了，底部也坏了。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "Let me look. The teeth are fine, so I only need to replace the slider and stop.",
        "chinese": "我看一下。齿还完好，所以我只需更换拉链头和止口。",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "How long would that take, and how much would it cost?",
        "chinese": "这需要多久，要多少钱？",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "It takes two days and costs twelve euros, or eighteen if you need it tomorrow morning.",
        "chinese": "两天能好，收十二欧元；如果明天早上要，就十八欧元。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "Wednesday evening works for me. Can I pay when I collect it?",
        "chinese": "周三晚上可以。我能取的时候再付款吗？",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Repairing a torn jacket zip” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Repairing a torn jacket zip” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Repairing a torn jacket zip” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“修补夹克拉链”的情境，再练习开场句直到自然流畅。",
      "在“修补夹克拉链”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“修补夹克拉链”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "service",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Hello, the zip on this jacket is stuck and the bottom part is broken.",
        "chinese": "你好，这件夹克的拉链卡住了，底部也坏了。"
      },
      {
        "speaker": "Tailor",
        "english": "Let me look. The teeth are fine, so I only need to replace the slider and stop.",
        "chinese": "我看一下。齿还完好，所以我只需更换拉链头和止口。"
      },
      {
        "speaker": "Customer",
        "english": "How long would that take, and how much would it cost?",
        "chinese": "这需要多久，要多少钱？"
      },
      {
        "speaker": "Tailor",
        "english": "It takes two days and costs twelve euros, or eighteen if you need it tomorrow morning.",
        "chinese": "两天能好，收十二欧元；如果明天早上要，就十八欧元。"
      },
      {
        "speaker": "Customer",
        "english": "I have a ski trip this weekend, so I need it before Thursday afternoon.",
        "chinese": "我周末要去滑雪，所以周四下午前需要拿到。"
      },
      {
        "speaker": "Tailor",
        "english": "I can have it ready on Wednesday evening if I use a dark blue slider, which matches well.",
        "chinese": "如果我用深蓝色拉链头，颜色很搭，我周三晚上就能弄好。"
      },
      {
        "speaker": "Customer",
        "english": "Wednesday evening works for me. Can I pay when I collect it?",
        "chinese": "周三晚上可以。我能取的时候再付款吗？"
      },
      {
        "speaker": "Tailor",
        "english": "Yes, and please keep this ticket. I will call you as soon as it is finished.",
        "chinese": "可以，请保留这张票据。修好后我会马上给您打电话。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the repairing a torn jacket zip goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through repairing a torn jacket zip in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to repairing a torn jacket zip, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during repairing a torn jacket zip."
      }
    ]
  },
  {
    "id": "m5-oral-009",
    "title": "Reporting a lost hotel key card",
    "titleZh": "挂失酒店房卡",
    "situation": "You lost your hotel key card while sightseeing in Vienna and need a replacement before the evening.",
    "situationZh": "你在维也纳观光时弄丢了酒店房卡，需要在天黑前补办一张。",
    "roles": [
      {
        "name": "Guest",
        "nameZh": "住客",
        "description": "Opens the exchange about reporting a lost hotel key card, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“挂失酒店房卡”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Receptionist",
        "nameZh": "前台职员",
        "description": "Responds to the request about reporting a lost hotel key card, offers options and confirms the next step.",
        "descriptionZh": "回应关于“挂失酒店房卡”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Excuse me, I have lost my room key card somewhere in the old town.",
        "chinese": "打扰一下，我把房卡丢在老城某个地方了。",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "Thank you for telling us. May I have your room number and surname?",
        "chinese": "谢谢您告诉我们。能告诉我您的房间号和姓氏吗？",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "Room four zero eight, and my surname is Alvarez.",
        "chinese": "四零八房间，我姓阿尔瓦雷斯。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "I can cancel the old card now and give you a new one for a charge of three euros.",
        "chinese": "我现在可以注销旧卡，给您办一张新卡，收费三欧元。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "Thank you. Could you also check whether anyone has handed in a small blue wallet?",
        "chinese": "谢谢。您还能查一下有没有人交来一个蓝色小钱包吗？",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Reporting a lost hotel key card” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Reporting a lost hotel key card” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Reporting a lost hotel key card” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“挂失酒店房卡”的情境，再练习开场句直到自然流畅。",
      "在“挂失酒店房卡”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“挂失酒店房卡”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "service",
    "modelDialogue": [
      {
        "speaker": "Guest",
        "english": "Excuse me, I have lost my room key card somewhere in the old town.",
        "chinese": "打扰一下，我把房卡丢在老城某个地方了。"
      },
      {
        "speaker": "Receptionist",
        "english": "Thank you for telling us. May I have your room number and surname?",
        "chinese": "谢谢您告诉我们。能告诉我您的房间号和姓氏吗？"
      },
      {
        "speaker": "Guest",
        "english": "Room four zero eight, and my surname is Alvarez.",
        "chinese": "四零八房间，我姓阿尔瓦雷斯。"
      },
      {
        "speaker": "Receptionist",
        "english": "I can cancel the old card now and give you a new one for a charge of three euros.",
        "chinese": "我现在可以注销旧卡，给您办一张新卡，收费三欧元。"
      },
      {
        "speaker": "Guest",
        "english": "That is fine. Is there any risk that someone else could use the old card?",
        "chinese": "好的。别人有可能用那张旧卡吗？"
      },
      {
        "speaker": "Receptionist",
        "english": "No, the old card stops working immediately once I disable it in the system.",
        "chinese": "不会，我在系统里停用后，旧卡会立刻失效。"
      },
      {
        "speaker": "Guest",
        "english": "Thank you. Could you also check whether anyone has handed in a small blue wallet?",
        "chinese": "谢谢。您还能查一下有没有人交来一个蓝色小钱包吗？"
      },
      {
        "speaker": "Receptionist",
        "english": "Nothing has been handed in today, but I will take your number and call you if it appears.",
        "chinese": "今天还没有人交来，但我记下您的号码，如果有人送来就给您打电话。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the reporting a lost hotel key card goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through reporting a lost hotel key card in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to reporting a lost hotel key card, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during reporting a lost hotel key card."
      }
    ]
  },
  {
    "id": "m5-oral-010",
    "title": "Paying a gas bill in instalments",
    "titleZh": "分期支付燃气账单",
    "situation": "Your winter gas bill is much higher than usual, and you call the utility company in Warsaw to ask about paying it over several months.",
    "situationZh": "你冬天的燃气账单比平时高很多，你打电话给华沙的公用事业公司，询问能否分几个月付款。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about paying a gas bill in instalments, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“分期支付燃气账单”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Billing adviser",
        "nameZh": "账单顾问",
        "description": "Responds to the request about paying a gas bill in instalments, offers options and confirms the next step.",
        "descriptionZh": "回应关于“分期支付燃气账单”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Good morning. I am calling about my gas bill, which is much higher than last winter.",
        "chinese": "早上好。我打电话是想问我的燃气账单，它比去年冬天高很多。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "I can see the account. The cold weather and a price rise explain most of the increase.",
        "chinese": "我能看到账户。寒冷天气和价格上涨解释了大部分增幅。",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "I cannot pay the full amount this month. Could I spread it over four months?",
        "chinese": "我这个月付不起全款。能分四个月付吗？",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "We can set up a payment plan with no interest if you pay the first part today.",
        "chinese": "如果您今天先付第一部分，我们可以安排免息分期计划。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "Please send it, and I will make the first payment now by card.",
        "chinese": "请发给我，我现在就刷卡付第一笔。",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Paying a gas bill in instalments” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Paying a gas bill in instalments” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Paying a gas bill in instalments” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“分期支付燃气账单”的情境，再练习开场句直到自然流畅。",
      "在“分期支付燃气账单”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“分期支付燃气账单”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "service",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Good morning. I am calling about my gas bill, which is much higher than last winter.",
        "chinese": "早上好。我打电话是想问我的燃气账单，它比去年冬天高很多。"
      },
      {
        "speaker": "Billing adviser",
        "english": "I can see the account. The cold weather and a price rise explain most of the increase.",
        "chinese": "我能看到账户。寒冷天气和价格上涨解释了大部分增幅。"
      },
      {
        "speaker": "Customer",
        "english": "I cannot pay the full amount this month. Could I spread it over four months?",
        "chinese": "我这个月付不起全款。能分四个月付吗？"
      },
      {
        "speaker": "Billing adviser",
        "english": "We can set up a payment plan with no interest if you pay the first part today.",
        "chinese": "如果您今天先付第一部分，我们可以安排免息分期计划。"
      },
      {
        "speaker": "Customer",
        "english": "That would help a lot. Would the plan affect my credit record in any way?",
        "chinese": "那会帮大忙。这个计划会对我的信用记录有影响吗？"
      },
      {
        "speaker": "Billing adviser",
        "english": "No, as long as you keep to the agreed dates. I will send the schedule by email today.",
        "chinese": "不会，只要您按约定日期付款。我今天会把还款时间表发到您邮箱。"
      },
      {
        "speaker": "Customer",
        "english": "Please send it, and I will make the first payment now by card.",
        "chinese": "请发给我，我现在就刷卡付第一笔。"
      },
      {
        "speaker": "Billing adviser",
        "english": "Done. Your next payment of forty euros is due on the tenth of March, and the plan ends in May.",
        "chinese": "办好了。下一笔四十欧元应在三月十日支付，计划五月结束。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the paying a gas bill in instalments goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through paying a gas bill in instalments in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to paying a gas bill in instalments, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during paying a gas bill in instalments."
      }
    ]
  },
  {
    "id": "m5-oral-011",
    "title": "Renewing a bus pass",
    "titleZh": "续办公交月票",
    "situation": "Your monthly bus pass expires tomorrow, and you go to the ticket office in Manchester to renew it and add a train zone.",
    "situationZh": "你的公交月票明天到期，你到曼彻斯特售票处续办，并想增加一个火车区域。",
    "roles": [
      {
        "name": "Passenger",
        "nameZh": "乘客",
        "description": "Opens the exchange about renewing a bus pass, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“续办公交月票”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Ticket clerk",
        "nameZh": "售票员",
        "description": "Responds to the request about renewing a bus pass, offers options and confirms the next step.",
        "descriptionZh": "回应关于“续办公交月票”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hi, my monthly bus pass runs out tomorrow and I would like to renew it.",
        "chinese": "你好，我的公交月票明天到期，我想续办。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "No problem. Do you want the same zones as last month?",
        "chinese": "没问题。您要和上个月一样的区域吗？",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "Yes, but I have started a job in Salford, so I also need the train zone.",
        "chinese": "是的，但我在索尔福德开始工作了，所以还需要火车区域。",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "Adding the train zone brings the price to sixty-eight pounds instead of fifty-two.",
        "chinese": "加上火车区域后，价格是六十八英镑，而不是五十二英镑。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "Great. Could you set it to renew automatically each month so I do not forget?",
        "chinese": "太好了。您能设置成每月自动续费，免得我忘记吗？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Renewing a bus pass” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Renewing a bus pass” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Renewing a bus pass” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“续办公交月票”的情境，再练习开场句直到自然流畅。",
      "在“续办公交月票”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“续办公交月票”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "daily",
    "modelDialogue": [
      {
        "speaker": "Passenger",
        "english": "Hi, my monthly bus pass runs out tomorrow and I would like to renew it.",
        "chinese": "你好，我的公交月票明天到期，我想续办。"
      },
      {
        "speaker": "Ticket clerk",
        "english": "No problem. Do you want the same zones as last month?",
        "chinese": "没问题。您要和上个月一样的区域吗？"
      },
      {
        "speaker": "Passenger",
        "english": "Yes, but I have started a job in Salford, so I also need the train zone.",
        "chinese": "是的，但我在索尔福德开始工作了，所以还需要火车区域。"
      },
      {
        "speaker": "Ticket clerk",
        "english": "Adding the train zone brings the price to sixty-eight pounds instead of fifty-two.",
        "chinese": "加上火车区域后，价格是六十八英镑，而不是五十二英镑。"
      },
      {
        "speaker": "Passenger",
        "english": "That is fine. Can I use the pass on the weekend as well?",
        "chinese": "好的。周末也能用这张票吗？"
      },
      {
        "speaker": "Ticket clerk",
        "english": "Yes, it works at weekends and on public holidays until the end of the month.",
        "chinese": "可以，它在周末和公共假日都能用，直到月底。"
      },
      {
        "speaker": "Passenger",
        "english": "Great. Could you set it to renew automatically each month so I do not forget?",
        "chinese": "太好了。您能设置成每月自动续费，免得我忘记吗？"
      },
      {
        "speaker": "Ticket clerk",
        "english": "I can. It will charge your card on the twenty-eighth, and you can cancel any time at this office.",
        "chinese": "可以。系统会在二十八号扣款，您随时可以到这个售票处取消。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the renewing a bus pass goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through renewing a bus pass in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to renewing a bus pass, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during renewing a bus pass."
      }
    ]
  },
  {
    "id": "m5-oral-012",
    "title": "Returning a damaged online order",
    "titleZh": "退回损坏的网购商品",
    "situation": "A ceramic lamp you ordered arrived with a cracked base, and you go to the parcel shop in Berlin to send it back and ask about a refund.",
    "situationZh": "你订购的陶瓷灯到货时底座裂了，你去柏林一家包裹店寄回，并询问退款事宜。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about returning a damaged online order, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“退回损坏的网购商品”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Parcel shop clerk",
        "nameZh": "包裹店职员",
        "description": "Responds to the request about returning a damaged online order, offers options and confirms the next step.",
        "descriptionZh": "回应关于“退回损坏的网购商品”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I need to return this lamp because the base arrived cracked.",
        "chinese": "你好，我需要退回这盏灯，因为底座到货时裂了。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "Do you have the return label from the online shop?",
        "chinese": "您有网店给的退货标签吗？",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "Yes, it is in the box, but I am not sure whether I need to print another one.",
        "chinese": "有，在盒子里，但我不确定是否还需要再打印一张。",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "This label is fine. I will scan it and give you a receipt with the tracking number.",
        "chinese": "这张标签可以。我扫描一下，给您一张带追踪号的收据。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "I will do that today. Could you pack it with extra paper so it does not break more?",
        "chinese": "我今天就发。您能多垫些纸，免得它碎得更厉害吗？",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Returning a damaged online order” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Returning a damaged online order” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Returning a damaged online order” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“退回损坏的网购商品”的情境，再练习开场句直到自然流畅。",
      "在“退回损坏的网购商品”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“退回损坏的网购商品”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "daily",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Hello, I need to return this lamp because the base arrived cracked.",
        "chinese": "你好，我需要退回这盏灯，因为底座到货时裂了。"
      },
      {
        "speaker": "Parcel shop clerk",
        "english": "Do you have the return label from the online shop?",
        "chinese": "您有网店给的退货标签吗？"
      },
      {
        "speaker": "Customer",
        "english": "Yes, it is in the box, but I am not sure whether I need to print another one.",
        "chinese": "有，在盒子里，但我不确定是否还需要再打印一张。"
      },
      {
        "speaker": "Parcel shop clerk",
        "english": "This label is fine. I will scan it and give you a receipt with the tracking number.",
        "chinese": "这张标签可以。我扫描一下，给您一张带追踪号的收据。"
      },
      {
        "speaker": "Customer",
        "english": "Thank you. Will the shop refund the postage as well, or only the lamp?",
        "chinese": "谢谢。商店会连邮费一起退，还是只退灯的钱？"
      },
      {
        "speaker": "Parcel shop clerk",
        "english": "That depends on the shop, so keep this receipt and send them a photo of the cracked base.",
        "chinese": "这取决于商店，所以请保留收据，并把底座裂缝的照片发给他们。"
      },
      {
        "speaker": "Customer",
        "english": "I will do that today. Could you pack it with extra paper so it does not break more?",
        "chinese": "我今天就发。您能多垫些纸，免得它碎得更厉害吗？"
      },
      {
        "speaker": "Parcel shop clerk",
        "english": "Of course. It will go out on the afternoon van, and you should hear back within five days.",
        "chinese": "当然。它会搭下午的车上路，您应该在五天内收到回复。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the returning a damaged online order goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through returning a damaged online order in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to returning a damaged online order, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during returning a damaged online order."
      }
    ]
  },
  {
    "id": "m5-oral-013",
    "title": "Registering for rubbish collection",
    "titleZh": "登记垃圾回收服务",
    "situation": "You have just moved into a house in Utrecht and need to register for rubbish and recycling collection and find out the collection days.",
    "situationZh": "你刚搬进乌得勒支一栋房子，需要登记垃圾和回收物清运，并了解收运日期。",
    "roles": [
      {
        "name": "Resident",
        "nameZh": "居民",
        "description": "Opens the exchange about registering for rubbish collection, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“登记垃圾回收服务”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Municipal clerk",
        "nameZh": "市政职员",
        "description": "Responds to the request about registering for rubbish collection, offers options and confirms the next step.",
        "descriptionZh": "回应关于“登记垃圾回收服务”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Good morning, I have just moved into this address and need to register for rubbish collection.",
        "chinese": "早上好，我刚搬到这里，需要登记垃圾清运服务。",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "Welcome. I need the address, the date you moved in and your identity number.",
        "chinese": "欢迎。我需要地址、您搬入的日期和身份号码。",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "Here is my rental contract with the address and the date. I do not have the identity number yet.",
        "chinese": "这是写有地址和日期的租房合同。我还没有身份号码。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "That is all right. You can register with the contract and add the number later.",
        "chinese": "没关系。您可以先用合同登记，之后再补号码。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "Could you also send me the calendar by email, so I do not miss the first collection?",
        "chinese": "您还能把日历发到我邮箱吗，免得我错过第一次收运？",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Registering for rubbish collection” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Registering for rubbish collection” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Registering for rubbish collection” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“登记垃圾回收服务”的情境，再练习开场句直到自然流畅。",
      "在“登记垃圾回收服务”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“登记垃圾回收服务”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "daily",
    "modelDialogue": [
      {
        "speaker": "Resident",
        "english": "Good morning, I have just moved into this address and need to register for rubbish collection.",
        "chinese": "早上好，我刚搬到这里，需要登记垃圾清运服务。"
      },
      {
        "speaker": "Municipal clerk",
        "english": "Welcome. I need the address, the date you moved in and your identity number.",
        "chinese": "欢迎。我需要地址、您搬入的日期和身份号码。"
      },
      {
        "speaker": "Resident",
        "english": "Here is my rental contract with the address and the date. I do not have the identity number yet.",
        "chinese": "这是写有地址和日期的租房合同。我还没有身份号码。"
      },
      {
        "speaker": "Municipal clerk",
        "english": "That is all right. You can register with the contract and add the number later.",
        "chinese": "没关系。您可以先用合同登记，之后再补号码。"
      },
      {
        "speaker": "Resident",
        "english": "Thank you. Which day do they collect general waste and which day is for paper?",
        "chinese": "谢谢。哪一天收普通垃圾，哪一天收纸张？"
      },
      {
        "speaker": "Municipal clerk",
        "english": "General waste is collected on Tuesday mornings, and paper and cardboard on alternate Fridays.",
        "chinese": "普通垃圾周二早上收，纸张和纸板隔周周五收。"
      },
      {
        "speaker": "Resident",
        "english": "Could you also send me the calendar by email, so I do not miss the first collection?",
        "chinese": "您还能把日历发到我邮箱吗，免得我错过第一次收运？"
      },
      {
        "speaker": "Municipal clerk",
        "english": "I will send it now. Your green bin will be delivered within three working days.",
        "chinese": "我现在就发。您的绿色垃圾桶会在三个工作日内送达。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the registering for rubbish collection goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through registering for rubbish collection in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to registering for rubbish collection, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during registering for rubbish collection."
      }
    ]
  },
  {
    "id": "m5-oral-014",
    "title": "Hiring a carpet cleaner",
    "titleZh": "租用地毯清洗机",
    "situation": "You are moving out of a flat in Dublin and want to hire a carpet cleaner for one day to get your deposit back.",
    "situationZh": "你即将搬离都柏林一间公寓，想租一天地毯清洗机，好拿回押金。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about hiring a carpet cleaner, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“租用地毯清洗机”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Hardware shop assistant",
        "nameZh": "五金店店员",
        "description": "Responds to the request about hiring a carpet cleaner, offers options and confirms the next step.",
        "descriptionZh": "回应关于“租用地毯清洗机”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, do you hire out carpet cleaning machines for a day?",
        "chinese": "你好，你们按天出租地毯清洗机吗？",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "We do. It costs twenty-five euros for twenty-four hours, plus the cleaning liquid.",
        "chinese": "是的。二十四小时二十五欧元，另加清洁液。",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "I only need it for one room, so how much liquid should I buy?",
        "chinese": "我只需要洗一个房间，所以应该买多少清洁液？",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "One small bottle is enough for two rooms, and it costs six euros.",
        "chinese": "一小瓶够洗两个房间，六欧元。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "Fine. Can I collect it at five today and return it before five tomorrow?",
        "chinese": "好的。我今天五点来取，明天五点前还能可以吗？",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Hiring a carpet cleaner” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Hiring a carpet cleaner” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Hiring a carpet cleaner” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“租用地毯清洗机”的情境，再练习开场句直到自然流畅。",
      "在“租用地毯清洗机”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“租用地毯清洗机”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "daily",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Hello, do you hire out carpet cleaning machines for a day?",
        "chinese": "你好，你们按天出租地毯清洗机吗？"
      },
      {
        "speaker": "Hardware shop assistant",
        "english": "We do. It costs twenty-five euros for twenty-four hours, plus the cleaning liquid.",
        "chinese": "是的。二十四小时二十五欧元，另加清洁液。"
      },
      {
        "speaker": "Customer",
        "english": "I only need it for one room, so how much liquid should I buy?",
        "chinese": "我只需要洗一个房间，所以应该买多少清洁液？"
      },
      {
        "speaker": "Hardware shop assistant",
        "english": "One small bottle is enough for two rooms, and it costs six euros.",
        "chinese": "一小瓶够洗两个房间，六欧元。"
      },
      {
        "speaker": "Customer",
        "english": "That is reasonable. Do I need to pay a deposit as well?",
        "chinese": "挺合理。我还需要付押金吗？"
      },
      {
        "speaker": "Hardware shop assistant",
        "english": "We take a fifty-euro deposit on your card and return it when the machine comes back clean.",
        "chinese": "我们在您卡上预扣五十欧元押金，机器干净归还时退回。"
      },
      {
        "speaker": "Customer",
        "english": "Fine. Can I collect it at five today and return it before five tomorrow?",
        "chinese": "好的。我今天五点来取，明天五点前还能可以吗？"
      },
      {
        "speaker": "Hardware shop assistant",
        "english": "Yes, but remember to empty and rinse the tank before you bring it back.",
        "chinese": "可以，但记得归还前把水箱倒空并冲洗干净。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the hiring a carpet cleaner goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through hiring a carpet cleaner in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to hiring a carpet cleaner, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during hiring a carpet cleaner."
      }
    ]
  },
  {
    "id": "m5-oral-015",
    "title": "Booking a piano refresher course",
    "titleZh": "预约钢琴复习课",
    "situation": "You have not played piano for years and want to book a block of beginner refresher lessons at a music school in Porto.",
    "situationZh": "你多年没弹钢琴了，想在波尔图一家音乐学校预约一期初学者复习课。",
    "roles": [
      {
        "name": "Student",
        "nameZh": "学员",
        "description": "Opens the exchange about booking a piano refresher course, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“预约钢琴复习课”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Music school administrator",
        "nameZh": "音乐学校管理员",
        "description": "Responds to the request about booking a piano refresher course, offers options and confirms the next step.",
        "descriptionZh": "回应关于“预约钢琴复习课”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I used to play piano as a teenager and I would like to start again.",
        "chinese": "你好，我青少年时弹过钢琴，现在想重新开始。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "We have a refresher class on Wednesdays at six and one on Saturdays at ten.",
        "chinese": "我们周三下午六点和周六上午十点各有复习班。",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "Saturday morning would suit me better because I work late on Wednesdays.",
        "chinese": "周六上午更适合我，因为我周三工作到很晚。",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "The Saturday group has four adult learners and lasts one hour, for eight weeks.",
        "chinese": "周六班有四名成人学员，每次一小时，共八周。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "Could I pay for the first month as a trial before committing to all eight weeks?",
        "chinese": "我能先付第一个月的费用试一下，再决定是否报满八周吗？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Booking a piano refresher course” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Booking a piano refresher course” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Booking a piano refresher course” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“预约钢琴复习课”的情境，再练习开场句直到自然流畅。",
      "在“预约钢琴复习课”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“预约钢琴复习课”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "daily",
    "modelDialogue": [
      {
        "speaker": "Student",
        "english": "Hello, I used to play piano as a teenager and I would like to start again.",
        "chinese": "你好，我青少年时弹过钢琴，现在想重新开始。"
      },
      {
        "speaker": "Music school administrator",
        "english": "We have a refresher class on Wednesdays at six and one on Saturdays at ten.",
        "chinese": "我们周三下午六点和周六上午十点各有复习班。"
      },
      {
        "speaker": "Student",
        "english": "Saturday morning would suit me better because I work late on Wednesdays.",
        "chinese": "周六上午更适合我，因为我周三工作到很晚。"
      },
      {
        "speaker": "Music school administrator",
        "english": "The Saturday group has four adult learners and lasts one hour, for eight weeks.",
        "chinese": "周六班有四名成人学员，每次一小时，共八周。"
      },
      {
        "speaker": "Student",
        "english": "Do I need to bring my own music book and headphones?",
        "chinese": "我需要自带乐谱书和耳机吗？"
      },
      {
        "speaker": "Music school administrator",
        "english": "Bring the book we use at the school if you have it, but we can lend you one for the first lesson.",
        "chinese": "如果你有我们学校用的教材就带来，第一节课我们也可以借你一本。"
      },
      {
        "speaker": "Student",
        "english": "Could I pay for the first month as a trial before committing to all eight weeks?",
        "chinese": "我能先付第一个月的费用试一下，再决定是否报满八周吗？"
      },
      {
        "speaker": "Music school administrator",
        "english": "Yes, that is possible. I will reserve your place and send you the payment link this afternoon.",
        "chinese": "可以。我会为你保留名额，今天下午把付款链接发给你。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the booking a piano refresher course goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through booking a piano refresher course in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to booking a piano refresher course, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during booking a piano refresher course."
      }
    ]
  },
  {
    "id": "m5-oral-016",
    "title": "Changing a restaurant booking",
    "titleZh": "更改餐厅预订",
    "situation": "You booked a table for four at a restaurant in Seville, but two more friends are coming and you need a larger table an hour later.",
    "situationZh": "你在塞维利亚一家餐厅订了四人桌，但现在又有两位朋友要来，你需要把订位推迟一小时并换大桌。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about changing a restaurant booking, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“更改餐厅预订”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Restaurant host",
        "nameZh": "餐厅领位员",
        "description": "Responds to the request about changing a restaurant booking, offers options and confirms the next step.",
        "descriptionZh": "回应关于“更改餐厅预订”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I have a table booked for four at eight tonight under the name Ruiz.",
        "chinese": "你好，我用鲁伊斯的名字订了今晚八点的四人桌。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "I see the booking. How can I help you with it?",
        "chinese": "我看到预订了。有什么可以帮您？",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "Two more friends are joining us, so we need a table for six at about nine.",
        "chinese": "又有两位朋友要加入，所以我们九点左右需要一张六人桌。",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "At nine we can offer a table on the terrace, or inside at half past nine.",
        "chinese": "九点我们可以提供露台桌，或者九点半室内桌。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "Then please change it to six people at nine on the terrace.",
        "chinese": "那就请改成九点露台六人桌吧。",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Changing a restaurant booking” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Changing a restaurant booking” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Changing a restaurant booking” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“更改餐厅预订”的情境，再练习开场句直到自然流畅。",
      "在“更改餐厅预订”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“更改餐厅预订”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "food",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Hello, I have a table booked for four at eight tonight under the name Ruiz.",
        "chinese": "你好，我用鲁伊斯的名字订了今晚八点的四人桌。"
      },
      {
        "speaker": "Restaurant host",
        "english": "I see the booking. How can I help you with it?",
        "chinese": "我看到预订了。有什么可以帮您？"
      },
      {
        "speaker": "Customer",
        "english": "Two more friends are joining us, so we need a table for six at about nine.",
        "chinese": "又有两位朋友要加入，所以我们九点左右需要一张六人桌。"
      },
      {
        "speaker": "Restaurant host",
        "english": "At nine we can offer a table on the terrace, or inside at half past nine.",
        "chinese": "九点我们可以提供露台桌，或者九点半室内桌。"
      },
      {
        "speaker": "Customer",
        "english": "The terrace sounds lovely if it is covered and not too windy.",
        "chinese": "如果露台有遮挡、风不大，听起来很不错。"
      },
      {
        "speaker": "Restaurant host",
        "english": "It has a glass roof and heaters, so it stays comfortable even in the evening.",
        "chinese": "它有玻璃顶和取暖器，所以晚上也很舒适。"
      },
      {
        "speaker": "Customer",
        "english": "Then please change it to six people at nine on the terrace.",
        "chinese": "那就请改成九点露台六人桌吧。"
      },
      {
        "speaker": "Restaurant host",
        "english": "Done. I will note that it is a birthday and bring the cake after the main course.",
        "chinese": "改好了。我会注明是生日，并在主菜后把蛋糕端上来。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the changing a restaurant booking goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through changing a restaurant booking in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to changing a restaurant booking, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during changing a restaurant booking."
      }
    ]
  },
  {
    "id": "m5-oral-017",
    "title": "Asking about a set lunch menu",
    "titleZh": "询问午间套餐",
    "situation": "You are in a hurry during a work trip to Lyon and want to know what the fixed-price lunch menu includes and whether it can be made without cream.",
    "situationZh": "你在里昂出差赶时间，想了解固定价格午餐套餐包含什么，以及能否做成不加奶油的版本。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about asking about a set lunch menu, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“询问午间套餐”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Waiter",
        "nameZh": "服务员",
        "description": "Responds to the request about asking about a set lunch menu, offers options and confirms the next step.",
        "descriptionZh": "回应关于“询问午间套餐”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Excuse me, I have only forty minutes. What does the set lunch include?",
        "chinese": "打扰一下，我只有四十分钟。午间套餐包含什么？",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "It includes soup or salad, a main course, and coffee for sixteen euros.",
        "chinese": "包含汤或沙拉、一道主菜和咖啡，共十六欧元。",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "That is perfect. What are the choices for the main course today?",
        "chinese": "太好了。今天主菜有什么选择？",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "There is roast chicken with potatoes, or baked fish with vegetables and a cream sauce.",
        "chinese": "有烤鸡配土豆，或者烤鱼配蔬菜和奶油酱。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "I will take the fish, and just water to drink please, because I have another meeting later.",
        "chinese": "我要鱼，饮料只要水，因为我稍后还有一场会议。",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Asking about a set lunch menu” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Asking about a set lunch menu” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Asking about a set lunch menu” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“询问午间套餐”的情境，再练习开场句直到自然流畅。",
      "在“询问午间套餐”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“询问午间套餐”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "food",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Excuse me, I have only forty minutes. What does the set lunch include?",
        "chinese": "打扰一下，我只有四十分钟。午间套餐包含什么？"
      },
      {
        "speaker": "Waiter",
        "english": "It includes soup or salad, a main course, and coffee for sixteen euros.",
        "chinese": "包含汤或沙拉、一道主菜和咖啡，共十六欧元。"
      },
      {
        "speaker": "Customer",
        "english": "That is perfect. What are the choices for the main course today?",
        "chinese": "太好了。今天主菜有什么选择？"
      },
      {
        "speaker": "Waiter",
        "english": "There is roast chicken with potatoes, or baked fish with vegetables and a cream sauce.",
        "chinese": "有烤鸡配土豆，或者烤鱼配蔬菜和奶油酱。"
      },
      {
        "speaker": "Customer",
        "english": "Could the fish be prepared without cream? I cannot digest dairy very well.",
        "chinese": "鱼能做成不加奶油的吗？我不太能消化乳制品。"
      },
      {
        "speaker": "Waiter",
        "english": "Yes, the chef can bake it with lemon, olive oil and herbs instead.",
        "chinese": "可以，厨师可以用柠檬、橄榄油和香草代替。"
      },
      {
        "speaker": "Customer",
        "english": "I will take the fish, and just water to drink please, because I have another meeting later.",
        "chinese": "我要鱼，饮料只要水，因为我稍后还有一场会议。"
      },
      {
        "speaker": "Waiter",
        "english": "Of course. I will bring the salad right away and tell the kitchen to hurry.",
        "chinese": "好的。我马上把沙拉端来，并通知厨房快一点。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the asking about a set lunch menu goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through asking about a set lunch menu in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to asking about a set lunch menu, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during asking about a set lunch menu."
      }
    ]
  },
  {
    "id": "m5-oral-018",
    "title": "Explaining a dairy intolerance at a café",
    "titleZh": "在咖啡馆说明乳糖不耐受",
    "situation": "You order a latte at a Melbourne café but cannot drink regular milk, and you want to check which alternative milks are available and whether they cost extra.",
    "situationZh": "你在墨尔本一家咖啡馆点拿铁，但不能喝普通牛奶，想问问有哪些替代奶以及是否加价。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about explaining a dairy intolerance at a café, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“在咖啡馆说明乳糖不耐受”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Barista",
        "nameZh": "咖啡师",
        "description": "Responds to the request about explaining a dairy intolerance at a café, offers options and confirms the next step.",
        "descriptionZh": "回应关于“在咖啡馆说明乳糖不耐受”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hi, could I have a large latte with oat milk, please?",
        "chinese": "你好，请给我一杯大杯燕麦奶拿铁。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "Of course. We also have almond, soy and lactose-free milk if you prefer.",
        "chinese": "好的。如果您更喜欢，我们还有杏仁奶、豆奶和无乳糖牛奶。",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "Oat milk is fine. Does it cost extra, and is the syrup also dairy-free?",
        "chinese": "燕麦奶就可以。要加钱吗？糖浆也不含乳制品吗？",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "Oat milk is thirty cents extra, and all our syrups are dairy-free.",
        "chinese": "燕麦奶加三十澳分，我们所有糖浆都不含乳制品。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "I will have one slice of that too, warmed up if possible.",
        "chinese": "那我也要一片，如果可能的话加热一下。",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Explaining a dairy intolerance at a café” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Explaining a dairy intolerance at a café” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Explaining a dairy intolerance at a café” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“在咖啡馆说明乳糖不耐受”的情境，再练习开场句直到自然流畅。",
      "在“在咖啡馆说明乳糖不耐受”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“在咖啡馆说明乳糖不耐受”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "food",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Hi, could I have a large latte with oat milk, please?",
        "chinese": "你好，请给我一杯大杯燕麦奶拿铁。"
      },
      {
        "speaker": "Barista",
        "english": "Of course. We also have almond, soy and lactose-free milk if you prefer.",
        "chinese": "好的。如果您更喜欢，我们还有杏仁奶、豆奶和无乳糖牛奶。"
      },
      {
        "speaker": "Customer",
        "english": "Oat milk is fine. Does it cost extra, and is the syrup also dairy-free?",
        "chinese": "燕麦奶就可以。要加钱吗？糖浆也不含乳制品吗？"
      },
      {
        "speaker": "Barista",
        "english": "Oat milk is thirty cents extra, and all our syrups are dairy-free.",
        "chinese": "燕麦奶加三十澳分，我们所有糖浆都不含乳制品。"
      },
      {
        "speaker": "Customer",
        "english": "Great. Is the banana bread made without butter, or does it contain milk?",
        "chinese": "太好了。香蕉面包不加黄油吗，还是含奶？"
      },
      {
        "speaker": "Barista",
        "english": "The banana bread is made with oil rather than butter, so it should be fine for you.",
        "chinese": "香蕉面包用油而不是黄油做，应该适合您。"
      },
      {
        "speaker": "Customer",
        "english": "I will have one slice of that too, warmed up if possible.",
        "chinese": "那我也要一片，如果可能的话加热一下。"
      },
      {
        "speaker": "Barista",
        "english": "No problem. Your latte will be ready at the end of the counter in about three minutes.",
        "chinese": "没问题。您的拿铁大约三分钟后在柜台另一端取。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the explaining a dairy intolerance at a café goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through explaining a dairy intolerance at a café in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to explaining a dairy intolerance at a café, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during explaining a dairy intolerance at a café."
      }
    ]
  },
  {
    "id": "m5-oral-019",
    "title": "Splitting a restaurant bill",
    "titleZh": "分摊餐厅账单",
    "situation": "You are at a farewell dinner in Toronto, and the group wants to split the bill fairly because some people had wine and others only had water.",
    "situationZh": "你在多伦多参加一场告别晚餐，大家想公平分摊账单，因为有人喝了酒，有人只喝了水。",
    "roles": [
      {
        "name": "Organiser",
        "nameZh": "组织者",
        "description": "Opens the exchange about splitting a restaurant bill, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“分摊餐厅账单”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Server",
        "nameZh": "服务员",
        "description": "Responds to the request about splitting a restaurant bill, offers options and confirms the next step.",
        "descriptionZh": "回应关于“分摊餐厅账单”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Excuse me, could we split the bill between four cards and some cash?",
        "chinese": "打扰一下，我们能把账单分成四张卡加一些现金吗？",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "Yes, but we usually allow up to three cards per table. How many people are paying?",
        "chinese": "可以，但我们通常每桌最多刷三张卡。有几个人付款？",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "Six people are paying, and two of them only had water and salad.",
        "chinese": "六个人付，其中两个人只喝了水和吃了沙拉。",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "I can print an itemised receipt so you can work out each person's share easily.",
        "chinese": "我可以打印明细小票，方便你们算出每个人该付多少。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "Then we will put three cards through for ninety dollars each and pay the rest in cash.",
        "chinese": "那我们刷三张卡，每张九十加元，余下的付现金。",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Splitting a restaurant bill” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Splitting a restaurant bill” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Splitting a restaurant bill” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“分摊餐厅账单”的情境，再练习开场句直到自然流畅。",
      "在“分摊餐厅账单”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“分摊餐厅账单”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "food",
    "modelDialogue": [
      {
        "speaker": "Organiser",
        "english": "Excuse me, could we split the bill between four cards and some cash?",
        "chinese": "打扰一下，我们能把账单分成四张卡加一些现金吗？"
      },
      {
        "speaker": "Server",
        "english": "Yes, but we usually allow up to three cards per table. How many people are paying?",
        "chinese": "可以，但我们通常每桌最多刷三张卡。有几个人付款？"
      },
      {
        "speaker": "Organiser",
        "english": "Six people are paying, and two of them only had water and salad.",
        "chinese": "六个人付，其中两个人只喝了水和吃了沙拉。"
      },
      {
        "speaker": "Server",
        "english": "I can print an itemised receipt so you can work out each person's share easily.",
        "chinese": "我可以打印明细小票，方便你们算出每个人该付多少。"
      },
      {
        "speaker": "Organiser",
        "english": "That would be great. Could you also take the two bottles of wine off separately?",
        "chinese": "那太好了。您能把两瓶酒单独列出来吗？"
      },
      {
        "speaker": "Server",
        "english": "Certainly. The wine comes to sixty dollars, and the food comes to two hundred and ten.",
        "chinese": "当然。酒是六十加元，食物是二百一十加元。"
      },
      {
        "speaker": "Organiser",
        "english": "Then we will put three cards through for ninety dollars each and pay the rest in cash.",
        "chinese": "那我们刷三张卡，每张九十加元，余下的付现金。"
      },
      {
        "speaker": "Server",
        "english": "That works. I will bring the card machine, and please keep the itemised receipt for your group.",
        "chinese": "没问题。我把刷卡机拿来，请你们保留明细小票。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the splitting a restaurant bill goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through splitting a restaurant bill in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to splitting a restaurant bill, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during splitting a restaurant bill."
      }
    ]
  },
  {
    "id": "m5-oral-020",
    "title": "Joining a weekend walking group",
    "titleZh": "加入周末徒步群",
    "situation": "You have just moved to Bristol and meet someone at a café who invites you to a weekend walking group; you want to ask about pace, transport and equipment.",
    "situationZh": "你刚搬到布里斯托，在咖啡馆遇到一个人邀请你参加周末徒步群；你想了解速度、交通和装备要求。",
    "roles": [
      {
        "name": "Newcomer",
        "nameZh": "新来者",
        "description": "Opens the exchange about joining a weekend walking group, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“加入周末徒步群”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Group member",
        "nameZh": "徒步群成员",
        "description": "Responds to the request about joining a weekend walking group, offers options and confirms the next step.",
        "descriptionZh": "回应关于“加入周末徒步群”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Your walking group sounds fun. I have just moved here and I do not know the footpaths.",
        "chinese": "你们的徒步群听起来很有趣。我刚搬到这里，不熟悉这些步道。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "We go every other Sunday and usually walk about ten kilometres at an easy pace.",
        "chinese": "我们隔周周日出发，通常以轻松的步速走十公里左右。",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "That sounds manageable. Do people meet at the station, or do you share cars?",
        "chinese": "听起来可以应付。大家是在车站集合，还是拼车？",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "We meet at Temple Meads at nine, and drivers take four or five people to the start.",
        "chinese": "我们九点在寺院草地站集合，车主会带四五个人到起点。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "Count me in for next Sunday. Should I bring cash for the car and the pub?",
        "chinese": "下周日算我一个。我需要带现金付车费和酒吧餐费吗？",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Joining a weekend walking group” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Joining a weekend walking group” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Joining a weekend walking group” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“加入周末徒步群”的情境，再练习开场句直到自然流畅。",
      "在“加入周末徒步群”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“加入周末徒步群”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "social",
    "modelDialogue": [
      {
        "speaker": "Newcomer",
        "english": "Your walking group sounds fun. I have just moved here and I do not know the footpaths.",
        "chinese": "你们的徒步群听起来很有趣。我刚搬到这里，不熟悉这些步道。"
      },
      {
        "speaker": "Group member",
        "english": "We go every other Sunday and usually walk about ten kilometres at an easy pace.",
        "chinese": "我们隔周周日出发，通常以轻松的步速走十公里左右。"
      },
      {
        "speaker": "Newcomer",
        "english": "That sounds manageable. Do people meet at the station, or do you share cars?",
        "chinese": "听起来可以应付。大家是在车站集合，还是拼车？"
      },
      {
        "speaker": "Group member",
        "english": "We meet at Temple Meads at nine, and drivers take four or five people to the start.",
        "chinese": "我们九点在寺院草地站集合，车主会带四五个人到起点。"
      },
      {
        "speaker": "Newcomer",
        "english": "What should I bring? I have walking shoes, but I do not own a rain jacket.",
        "chinese": "我应该带什么？我有徒步鞋，但没有雨衣。"
      },
      {
        "speaker": "Group member",
        "english": "Bring water, a snack and a waterproof coat; we stop for lunch at a pub halfway.",
        "chinese": "带上水、零食和防水外套；我们中途会在一家酒吧吃午饭。"
      },
      {
        "speaker": "Newcomer",
        "english": "Count me in for next Sunday. Should I bring cash for the car and the pub?",
        "chinese": "下周日算我一个。我需要带现金付车费和酒吧餐费吗？"
      },
      {
        "speaker": "Group member",
        "english": "Yes, about fifteen pounds in cash is enough. I will add you to the chat so you get the details.",
        "chinese": "是的，带十五英镑左右现金就够了。我把你拉进群里，你会收到具体安排。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the joining a weekend walking group goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through joining a weekend walking group in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to joining a weekend walking group, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during joining a weekend walking group."
      }
    ]
  },
  {
    "id": "m5-oral-021",
    "title": "Organising a surprise leaving party",
    "titleZh": "策划惊喜欢送会",
    "situation": "Your colleague in Madrid is leaving the company next Friday, and you meet another coworker to plan a surprise party in the office kitchen.",
    "situationZh": "你在马德里的同事下周五要离开公司，你和另一位同事碰面，商量在办公室厨房办一场惊喜欢送会。",
    "roles": [
      {
        "name": "Planner",
        "nameZh": "策划人",
        "description": "Opens the exchange about organising a surprise leaving party, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“策划惊喜欢送会”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Colleague",
        "nameZh": "同事",
        "description": "Responds to the request about organising a surprise leaving party, offers options and confirms the next step.",
        "descriptionZh": "回应关于“策划惊喜欢送会”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "We need to plan the surprise party for Elena before she leaves on Friday.",
        "chinese": "我们需要在埃琳娜周五离开前策划好她的惊喜欢送会。",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "I can ask the kitchen staff to keep the cake in their fridge until four o'clock.",
        "chinese": "我可以请厨房员工把蛋糕放在他们冰箱里直到四点。",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "Good idea. How many people should we invite, and should we ask everyone for five euros?",
        "chinese": "好主意。我们该邀请多少人，要不要每人收五欧元？",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "About twenty people are close to her, and five euros each would cover cake and drinks easily.",
        "chinese": "大约二十人和她关系近，每人五欧元足够付蛋糕和饮料。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "I will email the team today and ask them to keep it secret until four on Friday.",
        "chinese": "我今天给团队发邮件，请大家保密到周五四点。",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Organising a surprise leaving party” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Organising a surprise leaving party” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Organising a surprise leaving party” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“策划惊喜欢送会”的情境，再练习开场句直到自然流畅。",
      "在“策划惊喜欢送会”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“策划惊喜欢送会”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "social",
    "modelDialogue": [
      {
        "speaker": "Planner",
        "english": "We need to plan the surprise party for Elena before she leaves on Friday.",
        "chinese": "我们需要在埃琳娜周五离开前策划好她的惊喜欢送会。"
      },
      {
        "speaker": "Colleague",
        "english": "I can ask the kitchen staff to keep the cake in their fridge until four o'clock.",
        "chinese": "我可以请厨房员工把蛋糕放在他们冰箱里直到四点。"
      },
      {
        "speaker": "Planner",
        "english": "Good idea. How many people should we invite, and should we ask everyone for five euros?",
        "chinese": "好主意。我们该邀请多少人，要不要每人收五欧元？"
      },
      {
        "speaker": "Colleague",
        "english": "About twenty people are close to her, and five euros each would cover cake and drinks easily.",
        "chinese": "大约二十人和她关系近，每人五欧元足够付蛋糕和饮料。"
      },
      {
        "speaker": "Planner",
        "english": "Should we also make a short video with messages from the clients she worked with?",
        "chinese": "我们是不是也可以做一个短视频，放上她合作过的客户的留言？"
      },
      {
        "speaker": "Colleague",
        "english": "That would be lovely, but we need to record them before Wednesday so I can edit it.",
        "chinese": "那会很棒，但我们得在周三前录好，这样我才能剪辑。"
      },
      {
        "speaker": "Planner",
        "english": "I will email the team today and ask them to keep it secret until four on Friday.",
        "chinese": "我今天给团队发邮件，请大家保密到周五四点。"
      },
      {
        "speaker": "Colleague",
        "english": "Perfect. I will order the cake and bring balloons and a card for everyone to sign.",
        "chinese": "太好了。我来订蛋糕，并带气球和一张让大家签名的贺卡。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the organising a surprise leaving party goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through organising a surprise leaving party in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to organising a surprise leaving party, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during organising a surprise leaving party."
      }
    ]
  },
  {
    "id": "m5-oral-022",
    "title": "Borrowing a neighbour's drill",
    "titleZh": "向邻居借电钻",
    "situation": "You are hanging shelves in your new flat in Copenhagen and knock on your neighbour's door to borrow a drill and ask for advice on wall plugs.",
    "situationZh": "你在哥本哈根新公寓挂架子，敲邻居的门想借电钻，并请教该用哪种膨胀螺丝。",
    "roles": [
      {
        "name": "New neighbour",
        "nameZh": "新邻居",
        "description": "Opens the exchange about borrowing a neighbour's drill, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“向邻居借电钻”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Neighbour",
        "nameZh": "邻居",
        "description": "Responds to the request about borrowing a neighbour's drill, offers options and confirms the next step.",
        "descriptionZh": "回应关于“向邻居借电钻”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hi, I am your new neighbour from number twelve. Could I borrow your drill for an hour?",
        "chinese": "你好，我是十二号的新邻居。我能借你的电钻用一小时吗？",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "Of course. I have a cordless drill with two batteries, and I am not using it today.",
        "chinese": "当然可以。我有一把带两块电池的无线钻，今天不用。",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "Thank you so much. Do you know which wall plugs I should use for a bookshelf?",
        "chinese": "太感谢了。你知道我装书架该用哪种膨胀螺丝吗？",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "It depends on the wall. If it is concrete you need stronger plugs than for plasterboard.",
        "chinese": "这要看墙。如果是混凝土，就需要比石膏板更结实的膨胀螺丝。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "That would be a huge help. I will bring everything back before six.",
        "chinese": "那真是帮了大忙。我会在六点前把东西都还回来。",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Borrowing a neighbour's drill” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Borrowing a neighbour's drill” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Borrowing a neighbour's drill” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“向邻居借电钻”的情境，再练习开场句直到自然流畅。",
      "在“向邻居借电钻”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“向邻居借电钻”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "social",
    "modelDialogue": [
      {
        "speaker": "New neighbour",
        "english": "Hi, I am your new neighbour from number twelve. Could I borrow your drill for an hour?",
        "chinese": "你好，我是十二号的新邻居。我能借你的电钻用一小时吗？"
      },
      {
        "speaker": "Neighbour",
        "english": "Of course. I have a cordless drill with two batteries, and I am not using it today.",
        "chinese": "当然可以。我有一把带两块电池的无线钻，今天不用。"
      },
      {
        "speaker": "New neighbour",
        "english": "Thank you so much. Do you know which wall plugs I should use for a bookshelf?",
        "chinese": "太感谢了。你知道我装书架该用哪种膨胀螺丝吗？"
      },
      {
        "speaker": "Neighbour",
        "english": "It depends on the wall. If it is concrete you need stronger plugs than for plasterboard.",
        "chinese": "这要看墙。如果是混凝土，就需要比石膏板更结实的膨胀螺丝。"
      },
      {
        "speaker": "New neighbour",
        "english": "The living room wall sounds solid when I knock on it, so probably concrete.",
        "chinese": "我敲客厅墙时声音很实，所以大概是混凝土。"
      },
      {
        "speaker": "Neighbour",
        "english": "Then take these grey plugs and longer screws. I can lend you a spirit level as well.",
        "chinese": "那拿这些灰色膨胀螺丝和长螺丝吧。我还可以借你一把水平尺。"
      },
      {
        "speaker": "New neighbour",
        "english": "That would be a huge help. I will bring everything back before six.",
        "chinese": "那真是帮了大忙。我会在六点前把东西都还回来。"
      },
      {
        "speaker": "Neighbour",
        "english": "No rush. If you want a hand holding the shelf, knock before five and I will come over.",
        "chinese": "不着急。如果你需要人帮忙扶架子，五点前敲门，我过来。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the borrowing a neighbour's drill goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through borrowing a neighbour's drill in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to borrowing a neighbour's drill, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during borrowing a neighbour's drill."
      }
    ]
  },
  {
    "id": "m5-oral-023",
    "title": "Booking a repeat prescription",
    "titleZh": "预约续开处方",
    "situation": "You are running out of your asthma inhaler in Leeds and call your GP surgery to ask for a repeat prescription before the weekend.",
    "situationZh": "你在利兹，哮喘吸入剂快用完了，你打电话给全科诊所，想在周末前续开处方。",
    "roles": [
      {
        "name": "Patient",
        "nameZh": "病人",
        "description": "Opens the exchange about booking a repeat prescription, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“预约续开处方”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Receptionist",
        "nameZh": "诊所前台",
        "description": "Responds to the request about booking a repeat prescription, offers options and confirms the next step.",
        "descriptionZh": "回应关于“预约续开处方”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I need to order a repeat prescription for my asthma inhaler before the weekend.",
        "chinese": "你好，我需要在周末前续开哮喘吸入剂的处方。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "I can take the request, but have you had a review with the nurse in the last year?",
        "chinese": "我可以登记申请，但您过去一年做过护士复查吗？",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "I think it was about ten months ago, and I have not changed my dose since then.",
        "chinese": "大概十个月前做过，之后剂量没有变过。",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "Your review is due next month, but we can issue one inhaler now so you do not run out.",
        "chinese": "您的复查下个月到期，但我们可以先开一支吸入剂，免得您断药。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "Could you also send me a reminder to book the nurse review next week?",
        "chinese": "您还能发个提醒，让我下周预约护士复查吗？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Booking a repeat prescription” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Booking a repeat prescription” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Booking a repeat prescription” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“预约续开处方”的情境，再练习开场句直到自然流畅。",
      "在“预约续开处方”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“预约续开处方”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "health",
    "modelDialogue": [
      {
        "speaker": "Patient",
        "english": "Hello, I need to order a repeat prescription for my asthma inhaler before the weekend.",
        "chinese": "你好，我需要在周末前续开哮喘吸入剂的处方。"
      },
      {
        "speaker": "Receptionist",
        "english": "I can take the request, but have you had a review with the nurse in the last year?",
        "chinese": "我可以登记申请，但您过去一年做过护士复查吗？"
      },
      {
        "speaker": "Patient",
        "english": "I think it was about ten months ago, and I have not changed my dose since then.",
        "chinese": "大概十个月前做过，之后剂量没有变过。"
      },
      {
        "speaker": "Receptionist",
        "english": "Your review is due next month, but we can issue one inhaler now so you do not run out.",
        "chinese": "您的复查下个月到期，但我们可以先开一支吸入剂，免得您断药。"
      },
      {
        "speaker": "Patient",
        "english": "Thank you. Can I collect it from the pharmacy on the high street tomorrow afternoon?",
        "chinese": "谢谢。我明天下午能去商业街的药房取吗？"
      },
      {
        "speaker": "Receptionist",
        "english": "Yes, the prescription goes electronically today, and the pharmacy opens until six thirty.",
        "chinese": "可以，处方今天会电子发送，那家药房营业到六点半。"
      },
      {
        "speaker": "Patient",
        "english": "Could you also send me a reminder to book the nurse review next week?",
        "chinese": "您还能发个提醒，让我下周预约护士复查吗？"
      },
      {
        "speaker": "Receptionist",
        "english": "I will add a note to send a text on Monday morning with the booking link.",
        "chinese": "我会加个备注，周一早上发短信附上预约链接。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the booking a repeat prescription goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through booking a repeat prescription in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to booking a repeat prescription, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during booking a repeat prescription."
      }
    ]
  },
  {
    "id": "m5-oral-024",
    "title": "Registering with a dental practice",
    "titleZh": "在牙科诊所登记",
    "situation": "You have moved to Edinburgh and call a dental practice to register as a new patient and ask about an urgent check-up for a sensitive tooth.",
    "situationZh": "你搬到了爱丁堡，打电话给一家牙科诊所登记为新病人，并咨询因牙齿敏感能否尽快检查。",
    "roles": [
      {
        "name": "Patient",
        "nameZh": "病人",
        "description": "Opens the exchange about registering with a dental practice, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“在牙科诊所登记”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Dental receptionist",
        "nameZh": "牙科前台",
        "description": "Responds to the request about registering with a dental practice, offers options and confirms the next step.",
        "descriptionZh": "回应关于“在牙科诊所登记”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I have just moved to the area and would like to register as an NHS dental patient.",
        "chinese": "你好，我刚搬到这一带，想登记为国民保健署牙科病人。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "We are accepting new patients, but the first routine check-up is in late April.",
        "chinese": "我们正在接收新病人，但第一次常规检查要到四月底。",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "I have a tooth that is sensitive to cold drinks. Is there an urgent appointment sooner?",
        "chinese": "我有一颗牙遇到冷饮就敏感。能安排更早的急诊吗？",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "We keep a few emergency slots each morning. I can offer you Thursday at eight fifteen.",
        "chinese": "我们每天早上保留几个急诊号。我可以给您约周四八点十五分。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "I take one tablet for allergies. Should I stop taking it before the check-up?",
        "chinese": "我吃一种抗过敏药。检查前需要停药吗？",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Registering with a dental practice” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Registering with a dental practice” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Registering with a dental practice” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“在牙科诊所登记”的情境，再练习开场句直到自然流畅。",
      "在“在牙科诊所登记”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“在牙科诊所登记”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "health",
    "modelDialogue": [
      {
        "speaker": "Patient",
        "english": "Hello, I have just moved to the area and would like to register as an NHS dental patient.",
        "chinese": "你好，我刚搬到这一带，想登记为国民保健署牙科病人。"
      },
      {
        "speaker": "Dental receptionist",
        "english": "We are accepting new patients, but the first routine check-up is in late April.",
        "chinese": "我们正在接收新病人，但第一次常规检查要到四月底。"
      },
      {
        "speaker": "Patient",
        "english": "I have a tooth that is sensitive to cold drinks. Is there an urgent appointment sooner?",
        "chinese": "我有一颗牙遇到冷饮就敏感。能安排更早的急诊吗？"
      },
      {
        "speaker": "Dental receptionist",
        "english": "We keep a few emergency slots each morning. I can offer you Thursday at eight fifteen.",
        "chinese": "我们每天早上保留几个急诊号。我可以给您约周四八点十五分。"
      },
      {
        "speaker": "Patient",
        "english": "Thursday morning works. What should I bring with me to the appointment?",
        "chinese": "周四早上可以。我需要带什么去就诊？"
      },
      {
        "speaker": "Dental receptionist",
        "english": "Bring your photo identification and a list of any medicines you take regularly.",
        "chinese": "带上带照片的身份证件，以及你日常服用的药物清单。"
      },
      {
        "speaker": "Patient",
        "english": "I take one tablet for allergies. Should I stop taking it before the check-up?",
        "chinese": "我吃一种抗过敏药。检查前需要停药吗？"
      },
      {
        "speaker": "Dental receptionist",
        "english": "No need to stop, and please mention it to the dentist. Your appointment will take about twenty minutes.",
        "chinese": "不用停药，请告诉牙医就好。您的检查大约需要二十分钟。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the registering with a dental practice goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through registering with a dental practice in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to registering with a dental practice, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during registering with a dental practice."
      }
    ]
  },
  {
    "id": "m5-oral-025",
    "title": "Reporting a broken boiler",
    "titleZh": "向房东报告热水器故障",
    "situation": "Your boiler stopped working during a cold week in Prague, and you call your landlord to report it and ask how soon a repair can be arranged.",
    "situationZh": "布拉格寒潮期间你的热水器坏了，你打电话给房东报告，并询问多快能安排维修。",
    "roles": [
      {
        "name": "Tenant",
        "nameZh": "租客",
        "description": "Opens the exchange about reporting a broken boiler, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“向房东报告热水器故障”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Landlord",
        "nameZh": "房东",
        "description": "Responds to the request about reporting a broken boiler, offers options and confirms the next step.",
        "descriptionZh": "回应关于“向房东报告热水器故障”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I am calling because the boiler in my flat stopped working last night.",
        "chinese": "你好，我打电话是因为我公寓的热水器昨晚坏了。",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "That is not good, especially with this cold weather. Do you have hot water at all?",
        "chinese": "这可不好，尤其是赶上这么冷的天气。还有热水吗？",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "The heating is completely off, and the shower is only lukewarm for about two minutes.",
        "chinese": "暖气完全停了，淋浴也只热了大约两分钟。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "I will call the heating engineer now. He usually answers within an hour and can come today.",
        "chinese": "我现在就给暖气工程师打电话。他通常一小时内回复，今天能来。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "I will not touch it. If he cannot come today, what should I do about the heating tonight?",
        "chinese": "我不会碰它。如果他今天来不了，今晚取暖我该怎么办？",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Reporting a broken boiler” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Reporting a broken boiler” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Reporting a broken boiler” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“向房东报告热水器故障”的情境，再练习开场句直到自然流畅。",
      "在“向房东报告热水器故障”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“向房东报告热水器故障”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "housing",
    "modelDialogue": [
      {
        "speaker": "Tenant",
        "english": "Hello, I am calling because the boiler in my flat stopped working last night.",
        "chinese": "你好，我打电话是因为我公寓的热水器昨晚坏了。"
      },
      {
        "speaker": "Landlord",
        "english": "That is not good, especially with this cold weather. Do you have hot water at all?",
        "chinese": "这可不好，尤其是赶上这么冷的天气。还有热水吗？"
      },
      {
        "speaker": "Tenant",
        "english": "The heating is completely off, and the shower is only lukewarm for about two minutes.",
        "chinese": "暖气完全停了，淋浴也只热了大约两分钟。"
      },
      {
        "speaker": "Landlord",
        "english": "I will call the heating engineer now. He usually answers within an hour and can come today.",
        "chinese": "我现在就给暖气工程师打电话。他通常一小时内回复，今天能来。"
      },
      {
        "speaker": "Tenant",
        "english": "Thank you. I work from home until four, so I can be here any time before then.",
        "chinese": "谢谢。我在家工作到四点，所以四点前我都能在家。"
      },
      {
        "speaker": "Landlord",
        "english": "I will tell him to ring you before he arrives. Please do not try to reset the boiler yourself.",
        "chinese": "我会让他来之前先给你打电话。请不要自己尝试重置热水器。"
      },
      {
        "speaker": "Tenant",
        "english": "I will not touch it. If he cannot come today, what should I do about the heating tonight?",
        "chinese": "我不会碰它。如果他今天来不了，今晚取暖我该怎么办？"
      },
      {
        "speaker": "Landlord",
        "english": "I have two electric heaters in the basement that I can drop off this afternoon.",
        "chinese": "地下室有两台电暖器，我今天下午可以送过去。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the reporting a broken boiler goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through reporting a broken boiler in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to reporting a broken boiler, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during reporting a broken boiler."
      }
    ]
  },
  {
    "id": "m5-oral-026",
    "title": "Requesting a flexible start time",
    "titleZh": "申请弹性上班时间",
    "situation": "Your childcare arrangements have changed, and you meet your manager in Manchester to ask whether you can start at nine thirty instead of eight thirty.",
    "situationZh": "你的育儿安排有了变化，你在曼彻斯特找经理面谈，询问能否改为九点半而不是八点半上班。",
    "roles": [
      {
        "name": "Employee",
        "nameZh": "员工",
        "description": "Opens the exchange about requesting a flexible start time, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“申请弹性上班时间”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Manager",
        "nameZh": "经理",
        "description": "Responds to the request about requesting a flexible start time, offers options and confirms the next step.",
        "descriptionZh": "回应关于“申请弹性上班时间”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Thanks for meeting me. I would like to ask about changing my start time to nine thirty.",
        "chinese": "谢谢你抽时间见面。我想申请把上班时间改到九点半。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "Of course. Has something changed with your morning routine?",
        "chinese": "当然可以谈。你早上的安排有什么变化吗？",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "My daughter's nursery now opens at eight fifteen, so the old eight thirty start is impossible.",
        "chinese": "我女儿的托儿所现在八点十五才开门，所以以前八点半到岗不可能了。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "I understand. The team phones are covered from nine, so starting at nine thirty would leave a gap.",
        "chinese": "我理解。团队电话从九点开始需要有人接，所以九点半上班会有一段空档。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "I could send a written summary to the duty officer at nine and keep my phone on until lunch.",
        "chinese": "我可以在九点把书面汇总发给值班主管，并保持手机畅通到中午。",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Requesting a flexible start time” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Requesting a flexible start time” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Requesting a flexible start time” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“申请弹性上班时间”的情境，再练习开场句直到自然流畅。",
      "在“申请弹性上班时间”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“申请弹性上班时间”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "workplace",
    "modelDialogue": [
      {
        "speaker": "Employee",
        "english": "Thanks for meeting me. I would like to ask about changing my start time to nine thirty.",
        "chinese": "谢谢你抽时间见面。我想申请把上班时间改到九点半。"
      },
      {
        "speaker": "Manager",
        "english": "Of course. Has something changed with your morning routine?",
        "chinese": "当然可以谈。你早上的安排有什么变化吗？"
      },
      {
        "speaker": "Employee",
        "english": "My daughter's nursery now opens at eight fifteen, so the old eight thirty start is impossible.",
        "chinese": "我女儿的托儿所现在八点十五才开门，所以以前八点半到岗不可能了。"
      },
      {
        "speaker": "Manager",
        "english": "I understand. The team phones are covered from nine, so starting at nine thirty would leave a gap.",
        "chinese": "我理解。团队电话从九点开始需要有人接，所以九点半上班会有一段空档。"
      },
      {
        "speaker": "Employee",
        "english": "Could I take the first hour of calls from home and arrive by nine forty-five?",
        "chinese": "我能先在家接第一个小时电话，九点四十五前到办公室吗？"
      },
      {
        "speaker": "Manager",
        "english": "That could work if the calls are forwarded properly. How would you hand over urgent messages?",
        "chinese": "如果电话能正确转接，这或许可行。紧急留言你打算怎么交接？"
      },
      {
        "speaker": "Employee",
        "english": "I could send a written summary to the duty officer at nine and keep my phone on until lunch.",
        "chinese": "我可以在九点把书面汇总发给值班主管，并保持手机畅通到中午。"
      },
      {
        "speaker": "Manager",
        "english": "Let us trial that for one month, and we will review it at our next one-to-one.",
        "chinese": "我们先试行一个月，下次一对一沟通时再评估。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the requesting a flexible start time goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through requesting a flexible start time in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to requesting a flexible start time, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during requesting a flexible start time."
      }
    ]
  },
  {
    "id": "m5-oral-027",
    "title": "Requesting a standing desk",
    "titleZh": "申请升降办公桌",
    "situation": "You have been working at a fixed desk in Leeds and your back has started to ache, so you ask the facilities coordinator whether a sit-stand desk is available.",
    "situationZh": "你一直在利兹一张固定办公桌前工作，最近开始背痛，于是向设施协调员询问是否有可升降办公桌。",
    "roles": [
      {
        "name": "Employee",
        "nameZh": "员工",
        "description": "Opens the exchange about requesting a standing desk, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“申请升降办公桌”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Facilities coordinator",
        "nameZh": "设施协调员",
        "description": "Responds to the request about requesting a standing desk, offers options and confirms the next step.",
        "descriptionZh": "回应关于“申请升降办公桌”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, my back has been aching after long hours at my desk. Do you have any sit-stand desks?",
        "chinese": "你好，我长时间伏案后一直背痛。你们有可升降办公桌吗？",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "We keep a few in storage. Has your manager approved a request for one?",
        "chinese": "我们仓库里存了几张。你的经理批准申请了吗？",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "I have not asked her yet. Should I send her an email first, or can you reserve one for me?",
        "chinese": "我还没问她。我应该先给她发邮件，还是你能先帮我留一张？",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "Ask her to email us, and we can hold a desk for seven days while you wait.",
        "chinese": "请她给我们发邮件，我们可以先帮你保留七天，等你走流程。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "Could you also show me how to adjust it safely after you bring it up?",
        "chinese": "你们搬上来后，能顺便教我怎么安全调节吗？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Requesting a standing desk” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Requesting a standing desk” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Requesting a standing desk” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“申请升降办公桌”的情境，再练习开场句直到自然流畅。",
      "在“申请升降办公桌”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“申请升降办公桌”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "workplace",
    "modelDialogue": [
      {
        "speaker": "Employee",
        "english": "Hello, my back has been aching after long hours at my desk. Do you have any sit-stand desks?",
        "chinese": "你好，我长时间伏案后一直背痛。你们有可升降办公桌吗？"
      },
      {
        "speaker": "Facilities coordinator",
        "english": "We keep a few in storage. Has your manager approved a request for one?",
        "chinese": "我们仓库里存了几张。你的经理批准申请了吗？"
      },
      {
        "speaker": "Employee",
        "english": "I have not asked her yet. Should I send her an email first, or can you reserve one for me?",
        "chinese": "我还没问她。我应该先给她发邮件，还是你能先帮我留一张？"
      },
      {
        "speaker": "Facilities coordinator",
        "english": "Ask her to email us, and we can hold a desk for seven days while you wait.",
        "chinese": "请她给我们发邮件，我们可以先帮你保留七天，等你走流程。"
      },
      {
        "speaker": "Employee",
        "english": "I will message her today. How long does it take to set up once she agrees?",
        "chinese": "我今天就给她发消息。她同意后，安装需要多久？"
      },
      {
        "speaker": "Facilities coordinator",
        "english": "About twenty minutes. We will also check that your chair and screen are at the right height.",
        "chinese": "大约二十分钟。我们还会检查你的椅子和屏幕高度是否合适。"
      },
      {
        "speaker": "Employee",
        "english": "Could you also show me how to adjust it safely after you bring it up?",
        "chinese": "你们搬上来后，能顺便教我怎么安全调节吗？"
      },
      {
        "speaker": "Facilities coordinator",
        "english": "Of course. I will book Thursday morning, and you can collect the key card from reception.",
        "chinese": "当然可以。我约周四上午，你可以到前台领钥匙卡。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the requesting a standing desk goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through requesting a standing desk in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to requesting a standing desk, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during requesting a standing desk."
      }
    ]
  },
  {
    "id": "m5-oral-028",
    "title": "Giving feedback on a colleague's draft",
    "titleZh": "给同事的草稿提反馈",
    "situation": "Your colleague in Toronto has asked you to read her draft before she submits it to the client on Friday, and you meet briefly to explain your comments.",
    "situationZh": "你在多伦多的同事请你周五提交给客户前先看看她的草稿，你们简短碰面，你说明自己的意见。",
    "roles": [
      {
        "name": "Reviewer",
        "nameZh": "审阅同事",
        "description": "Opens the exchange about giving feedback on a colleague's draft, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“给同事的草稿提反馈”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Author",
        "nameZh": "作者同事",
        "description": "Responds to the request about giving feedback on a colleague's draft, offers options and confirms the next step.",
        "descriptionZh": "回应关于“给同事的草稿提反馈”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Thanks for sending the draft. Overall it is clear, but I found two sections that need work.",
        "chinese": "谢谢你把草稿发来。整体很清楚，但我发现有两个部分需要修改。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "I appreciate it. Which sections were confusing for you?",
        "chinese": "谢谢你的意见。哪几个部分让你觉得不清楚？",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "The timeline in section three jumps suddenly, and the cost table is missing a note explaining the exchange rate.",
        "chinese": "第三部分的时间线跳得有点突然，成本表也缺了一条解释汇率的说明。",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "You are right about the timeline. I copied it from an older plan and forgot to update the dates.",
        "chinese": "时间线你说得对。我从旧计划里复制的，忘了更新日期。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "We could soften it by saying the evidence suggests the option is likely to save money rather than promising it will.",
        "chinese": "我们可以缓和一下，说证据表明该方案很可能省钱，而不是保证一定能省。",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Giving feedback on a colleague's draft” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Giving feedback on a colleague's draft” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Giving feedback on a colleague's draft” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“给同事的草稿提反馈”的情境，再练习开场句直到自然流畅。",
      "在“给同事的草稿提反馈”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“给同事的草稿提反馈”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "workplace",
    "modelDialogue": [
      {
        "speaker": "Reviewer",
        "english": "Thanks for sending the draft. Overall it is clear, but I found two sections that need work.",
        "chinese": "谢谢你把草稿发来。整体很清楚，但我发现有两个部分需要修改。"
      },
      {
        "speaker": "Author",
        "english": "I appreciate it. Which sections were confusing for you?",
        "chinese": "谢谢你的意见。哪几个部分让你觉得不清楚？"
      },
      {
        "speaker": "Reviewer",
        "english": "The timeline in section three jumps suddenly, and the cost table is missing a note explaining the exchange rate.",
        "chinese": "第三部分的时间线跳得有点突然，成本表也缺了一条解释汇率的说明。"
      },
      {
        "speaker": "Author",
        "english": "You are right about the timeline. I copied it from an older plan and forgot to update the dates.",
        "chinese": "时间线你说得对。我从旧计划里复制的，忘了更新日期。"
      },
      {
        "speaker": "Reviewer",
        "english": "I marked a few lines in the margin. Would it help if I showed you how I followed the numbers?",
        "chinese": "我在页边标了几行。要不要我给你演示一下我是怎么算这些数字的？"
      },
      {
        "speaker": "Author",
        "english": "Yes, that would be useful. I am also worried the final recommendation sounds too strong.",
        "chinese": "好，那会很有用。我还担心最后的建议措辞太强硬。"
      },
      {
        "speaker": "Reviewer",
        "english": "We could soften it by saying the evidence suggests the option is likely to save money rather than promising it will.",
        "chinese": "我们可以缓和一下，说证据表明该方案很可能省钱，而不是保证一定能省。"
      },
      {
        "speaker": "Author",
        "english": "I will revise both sections tonight and send you the new version before nine tomorrow.",
        "chinese": "我今晚修改这两个部分，明天九点前把新版本发给你。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the giving feedback on a colleague's draft goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through giving feedback on a colleague's draft in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to giving feedback on a colleague's draft, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during giving feedback on a colleague's draft."
      }
    ]
  },
  {
    "id": "m5-oral-029",
    "title": "Swapping a weekend shift",
    "titleZh": "调换周末班次",
    "situation": "You are scheduled to work on Saturday at a café in Melbourne, but your brother's wedding is the same day, so you ask a colleague to swap shifts.",
    "situationZh": "你在墨尔本一家咖啡馆被安排在周六上班，但当天是哥哥的婚礼，于是你请同事调换班次。",
    "roles": [
      {
        "name": "Barista",
        "nameZh": "咖啡师",
        "description": "Opens the exchange about swapping a weekend shift, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“调换周末班次”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Colleague",
        "nameZh": "同事",
        "description": "Responds to the request about swapping a weekend shift, offers options and confirms the next step.",
        "descriptionZh": "回应关于“调换周末班次”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Are you free to talk about Saturday's rota? I need to swap my morning shift.",
        "chinese": "你有空聊聊周六的排班吗？我需要调换我的早班。",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "I might be able to help. Why do you need to change it?",
        "chinese": "我可能可以帮你。你为什么需要换班？",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "My brother is getting married on Saturday at eleven, and I am giving a speech.",
        "chinese": "我哥哥周六十一点结婚，我要致辞。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "I could take your Saturday morning if you work my Sunday afternoon instead.",
        "chinese": "如果你替我上周日下午的班，我可以上你周六早上的班。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "I will submit the request today and copy you in so we both get the confirmation.",
        "chinese": "我今天提交申请，并抄送你，这样我们都能收到确认。",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Swapping a weekend shift” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Swapping a weekend shift” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Swapping a weekend shift” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“调换周末班次”的情境，再练习开场句直到自然流畅。",
      "在“调换周末班次”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“调换周末班次”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "workplace",
    "modelDialogue": [
      {
        "speaker": "Barista",
        "english": "Are you free to talk about Saturday's rota? I need to swap my morning shift.",
        "chinese": "你有空聊聊周六的排班吗？我需要调换我的早班。"
      },
      {
        "speaker": "Colleague",
        "english": "I might be able to help. Why do you need to change it?",
        "chinese": "我可能可以帮你。你为什么需要换班？"
      },
      {
        "speaker": "Barista",
        "english": "My brother is getting married on Saturday at eleven, and I am giving a speech.",
        "chinese": "我哥哥周六十一点结婚，我要致辞。"
      },
      {
        "speaker": "Colleague",
        "english": "I could take your Saturday morning if you work my Sunday afternoon instead.",
        "chinese": "如果你替我上周日下午的班，我可以上你周六早上的班。"
      },
      {
        "speaker": "Barista",
        "english": "Sunday afternoon is usually quiet, so I am happy to do that. Is it the same number of hours?",
        "chinese": "周日下午通常比较清静，我很乐意。工时一样吗？"
      },
      {
        "speaker": "Colleague",
        "english": "Yes, both are six hours, but the manager needs to approve the change on the system.",
        "chinese": "一样，都是六小时，但经理需要在系统里批准这次调换。"
      },
      {
        "speaker": "Barista",
        "english": "I will submit the request today and copy you in so we both get the confirmation.",
        "chinese": "我今天提交申请，并抄送你，这样我们都能收到确认。"
      },
      {
        "speaker": "Colleague",
        "english": "Great. Let me know if she asks any questions, and good luck with the speech.",
        "chinese": "太好了。如果她有什么问题就告诉我，祝你致辞顺利。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the swapping a weekend shift goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through swapping a weekend shift in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to swapping a weekend shift, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during swapping a weekend shift."
      }
    ]
  },
  {
    "id": "m5-oral-030",
    "title": "Requesting approval for a training course",
    "titleZh": "申请培训课程预算",
    "situation": "You lead a small customer service team in Copenhagen and want to send two staff on a three-day conflict-resolution course; you meet your department manager to request the budget.",
    "situationZh": "你在哥本哈根带领一个小型客服团队，想派两名员工参加为期三天的冲突调解课程；你找部门经理面谈，申请预算。",
    "roles": [
      {
        "name": "Team leader",
        "nameZh": "团队主管",
        "description": "Opens the exchange about requesting approval for a training course, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“申请培训课程预算”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Department manager",
        "nameZh": "部门经理",
        "description": "Responds to the request about requesting approval for a training course, offers options and confirms the next step.",
        "descriptionZh": "回应关于“申请培训课程预算”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "I would like to request funding for two team members to attend a three-day conflict-resolution course in March.",
        "chinese": "我想申请资金，让两名团队成员参加三月份的为期三天的冲突调解课程。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "What is the total cost, and why choose this course in particular?",
        "chinese": "总费用是多少，为什么特别选这门课？",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "It comes to nine hundred euros for both, including materials, and the trainer works with service teams.",
        "chinese": "两人共九百欧元，含材料费，培训师专做服务团队培训。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "That is reasonable, but we have already used most of the training budget for this quarter.",
        "chinese": "价格合理，但我们本季度的培训预算已经用掉大半了。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "May works for us. Could we reserve two places now and confirm the booking next week?",
        "chinese": "五月对我们合适。我们能现在预留两个名额，下周确认预订吗？",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Requesting approval for a training course” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Requesting approval for a training course” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Requesting approval for a training course” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“申请培训课程预算”的情境，再练习开场句直到自然流畅。",
      "在“申请培训课程预算”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“申请培训课程预算”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "advanced",
    "category": "workplace",
    "modelDialogue": [
      {
        "speaker": "Team leader",
        "english": "I would like to request funding for two team members to attend a three-day conflict-resolution course in March.",
        "chinese": "我想申请资金，让两名团队成员参加三月份的为期三天的冲突调解课程。"
      },
      {
        "speaker": "Department manager",
        "english": "What is the total cost, and why choose this course in particular?",
        "chinese": "总费用是多少，为什么特别选这门课？"
      },
      {
        "speaker": "Team leader",
        "english": "It comes to nine hundred euros for both, including materials, and the trainer works with service teams.",
        "chinese": "两人共九百欧元，含材料费，培训师专做服务团队培训。"
      },
      {
        "speaker": "Department manager",
        "english": "That is reasonable, but we have already used most of the training budget for this quarter.",
        "chinese": "价格合理，但我们本季度的培训预算已经用掉大半了。"
      },
      {
        "speaker": "Team leader",
        "english": "Would it help if we waited until April, or could we use the remaining money for one place?",
        "chinese": "如果我们等到四月会不会好一些，或者我们能用剩余预算先报一个名额？"
      },
      {
        "speaker": "Department manager",
        "english": "The course runs again in May. Sending two people together in May would fit the new budget.",
        "chinese": "这门课五月还有一期。五月派两人一起参加就能赶上新预算。"
      },
      {
        "speaker": "Team leader",
        "english": "May works for us. Could we reserve two places now and confirm the booking next week?",
        "chinese": "五月对我们合适。我们能现在预留两个名额，下周确认预订吗？"
      },
      {
        "speaker": "Department manager",
        "english": "Send me the request in writing and I will approve it once the new quarter opens.",
        "chinese": "把书面申请发给我，新季度一开始我就批准。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the requesting approval for a training course goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through requesting approval for a training course in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to requesting approval for a training course, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during requesting approval for a training course."
      }
    ]
  },
  {
    "id": "m5-oral-031",
    "title": "Raising a safety concern in a warehouse",
    "titleZh": "在仓库提出安全隐患",
    "situation": "A pallet is blocking the fire exit in a Rotterdam warehouse, and you point it out to your shift supervisor and ask for a permanent fix.",
    "situationZh": "鹿特丹一个仓库里有个托盘挡住了消防出口，你向班组长指出，并要求彻底解决。",
    "roles": [
      {
        "name": "Warehouse worker",
        "nameZh": "仓库工人",
        "description": "Opens the exchange about raising a safety concern in a warehouse, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“在仓库提出安全隐患”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Shift supervisor",
        "nameZh": "班组长",
        "description": "Responds to the request about raising a safety concern in a warehouse, offers options and confirms the next step.",
        "descriptionZh": "回应关于“在仓库提出安全隐患”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Excuse me, there is a pallet of boxes blocking the back fire exit again.",
        "chinese": "打扰一下，又有一托盘箱子挡住了后面的消防出口。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "Thanks for telling me. Did you move the boxes or leave them where they were?",
        "chinese": "谢谢你告诉我。你把箱子搬开了，还是留在原处？",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "I left them so you could see the problem, but I marked the floor with yellow tape.",
        "chinese": "我留在原处，好让你看到问题，不过我用黄色胶带标了地面。",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "Good idea. We need the exit clear at all times, so I will ask the team to move the pallet now.",
        "chinese": "好主意。消防出口必须时刻保持畅通，我现在让团队把托盘挪走。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "Thank you. Should I write a short incident note about what I saw this morning?",
        "chinese": "谢谢。我需要就今早看到的情况写一份简短的事件记录吗？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Raising a safety concern in a warehouse” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Raising a safety concern in a warehouse” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Raising a safety concern in a warehouse” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“在仓库提出安全隐患”的情境，再练习开场句直到自然流畅。",
      "在“在仓库提出安全隐患”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“在仓库提出安全隐患”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "workplace",
    "modelDialogue": [
      {
        "speaker": "Warehouse worker",
        "english": "Excuse me, there is a pallet of boxes blocking the back fire exit again.",
        "chinese": "打扰一下，又有一托盘箱子挡住了后面的消防出口。"
      },
      {
        "speaker": "Shift supervisor",
        "english": "Thanks for telling me. Did you move the boxes or leave them where they were?",
        "chinese": "谢谢你告诉我。你把箱子搬开了，还是留在原处？"
      },
      {
        "speaker": "Warehouse worker",
        "english": "I left them so you could see the problem, but I marked the floor with yellow tape.",
        "chinese": "我留在原处，好让你看到问题，不过我用黄色胶带标了地面。"
      },
      {
        "speaker": "Shift supervisor",
        "english": "Good idea. We need the exit clear at all times, so I will ask the team to move the pallet now.",
        "chinese": "好主意。消防出口必须时刻保持畅通，我现在让团队把托盘挪走。"
      },
      {
        "speaker": "Warehouse worker",
        "english": "Could we also put a red line on the floor so delivery drivers do not leave stock there?",
        "chinese": "我们能不能在地面画一条红线，这样送货司机就不会把货留在那里？"
      },
      {
        "speaker": "Shift supervisor",
        "english": "I will raise that with the safety officer this afternoon; floor markings need her approval.",
        "chinese": "我今天下午跟安全主管提一下；地面标线需要她批准。"
      },
      {
        "speaker": "Warehouse worker",
        "english": "Thank you. Should I write a short incident note about what I saw this morning?",
        "chinese": "谢谢。我需要就今早看到的情况写一份简短的事件记录吗？"
      },
      {
        "speaker": "Shift supervisor",
        "english": "Yes, please send it to me by lunchtime, and I will add it to the safety log.",
        "chinese": "需要，请在午饭前发给我，我会把它加进安全日志。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the raising a safety concern in a warehouse goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through raising a safety concern in a warehouse in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to raising a safety concern in a warehouse, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during raising a safety concern in a warehouse."
      }
    ]
  },
  {
    "id": "m5-oral-032",
    "title": "Negotiating a freelance rate for a redesign",
    "titleZh": "协商自由职业设计报价",
    "situation": "A client in Stockholm has asked you to redesign her bakery website in three weeks, but her proposed budget is well below your usual rate; you meet to negotiate.",
    "situationZh": "斯德哥尔摩一位客户请你三周内重新设计她的面包店网站，但她提出的预算远低于你平时的报价；你们见面协商。",
    "roles": [
      {
        "name": "Freelance designer",
        "nameZh": "自由设计师",
        "description": "Opens the exchange about negotiating a freelance rate for a redesign, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“协商自由职业设计报价”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Client",
        "nameZh": "客户",
        "description": "Responds to the request about negotiating a freelance rate for a redesign, offers options and confirms the next step.",
        "descriptionZh": "回应关于“协商自由职业设计报价”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Thank you for the brief. I can complete the redesign in three weeks, but I need to discuss the budget.",
        "chinese": "谢谢你的需求说明。我能在三周内完成重新设计，但需要谈谈预算。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "I was hoping to stay around twelve hundred euros, since this is a small bakery.",
        "chinese": "我希望能控制在一千二百欧元左右，因为这只是家小面包店。",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "My usual price for a project of this size is two thousand euros, because it includes photography and mobile layouts.",
        "chinese": "这种规模的项目我通常报价两千欧元，因为包含摄影和移动端布局。",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "That is more than I planned. Could we reduce the scope to keep the cost closer to my budget?",
        "chinese": "这超出我的计划。我们能不能缩小范围，让费用更接近我的预算？",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "Without photography, I can do it for fifteen hundred euros with two rounds of changes included.",
        "chinese": "不含摄影，我可以按一千五百欧元做，并包含两轮修改。",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Negotiating a freelance rate for a redesign” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Negotiating a freelance rate for a redesign” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Negotiating a freelance rate for a redesign” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“协商自由职业设计报价”的情境，再练习开场句直到自然流畅。",
      "在“协商自由职业设计报价”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“协商自由职业设计报价”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "advanced",
    "category": "workplace",
    "modelDialogue": [
      {
        "speaker": "Freelance designer",
        "english": "Thank you for the brief. I can complete the redesign in three weeks, but I need to discuss the budget.",
        "chinese": "谢谢你的需求说明。我能在三周内完成重新设计，但需要谈谈预算。"
      },
      {
        "speaker": "Client",
        "english": "I was hoping to stay around twelve hundred euros, since this is a small bakery.",
        "chinese": "我希望能控制在一千二百欧元左右，因为这只是家小面包店。"
      },
      {
        "speaker": "Freelance designer",
        "english": "My usual price for a project of this size is two thousand euros, because it includes photography and mobile layouts.",
        "chinese": "这种规模的项目我通常报价两千欧元，因为包含摄影和移动端布局。"
      },
      {
        "speaker": "Client",
        "english": "That is more than I planned. Could we reduce the scope to keep the cost closer to my budget?",
        "chinese": "这超出我的计划。我们能不能缩小范围，让费用更接近我的预算？"
      },
      {
        "speaker": "Freelance designer",
        "english": "We could keep the design and booking form, and leave the photography for you to supply.",
        "chinese": "我们可以保留设计和预订表单，摄影由你提供。"
      },
      {
        "speaker": "Client",
        "english": "That would work, but I do not have a photographer yet. How much would the price be without photos?",
        "chinese": "那可以，但我还没有摄影师。不含照片的话价格是多少？"
      },
      {
        "speaker": "Freelance designer",
        "english": "Without photography, I can do it for fifteen hundred euros with two rounds of changes included.",
        "chinese": "不含摄影，我可以按一千五百欧元做，并包含两轮修改。"
      },
      {
        "speaker": "Client",
        "english": "Let us agree on fifteen hundred, and I will confirm the deposit by bank transfer tomorrow.",
        "chinese": "那就定一千五百欧元，我明天通过银行转账确认定金。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the negotiating a freelance rate for a redesign goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through negotiating a freelance rate for a redesign in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to negotiating a freelance rate for a redesign, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during negotiating a freelance rate for a redesign."
      }
    ]
  },
  {
    "id": "m5-oral-033",
    "title": "Planning a return from parental leave",
    "titleZh": "安排产假后返岗",
    "situation": "You are returning to your marketing job in Dublin after six months of parental leave and meet your manager to agree on hours and duties for the first two months.",
    "situationZh": "你在都柏林休了六个月育儿假后即将回到市场营销岗位，你与经理见面，商定头两个月的工时和职责。",
    "roles": [
      {
        "name": "Employee",
        "nameZh": "员工",
        "description": "Opens the exchange about planning a return from parental leave, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“安排产假后返岗”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Manager",
        "nameZh": "经理",
        "description": "Responds to the request about planning a return from parental leave, offers options and confirms the next step.",
        "descriptionZh": "回应关于“安排产假后返岗”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "I am looking forward to coming back next month. Could we talk through how the first weeks will work?",
        "chinese": "我很期待下个月回来。我们能谈谈头几周怎么安排吗？",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "Of course. Have you decided whether you want to return full-time or start part-time?",
        "chinese": "当然。你决定好是全职返岗还是先兼职了吗？",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "I would like to work four days a week for the first two months, with Fridays off.",
        "chinese": "我希望头两个月每周工作四天，周五休息。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "That is fine, but we need someone to lead the Friday client calls during that period.",
        "chinese": "可以，但那段时期周五的客户电话需要有人负责。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "Thank you. Could we set a review after four weeks to see whether four days is still right?",
        "chinese": "谢谢。我们能在四周后做一次评估，看看每周四天是否仍然合适吗？",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Planning a return from parental leave” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Planning a return from parental leave” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Planning a return from parental leave” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“安排产假后返岗”的情境，再练习开场句直到自然流畅。",
      "在“安排产假后返岗”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“安排产假后返岗”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "workplace",
    "modelDialogue": [
      {
        "speaker": "Employee",
        "english": "I am looking forward to coming back next month. Could we talk through how the first weeks will work?",
        "chinese": "我很期待下个月回来。我们能谈谈头几周怎么安排吗？"
      },
      {
        "speaker": "Manager",
        "english": "Of course. Have you decided whether you want to return full-time or start part-time?",
        "chinese": "当然。你决定好是全职返岗还是先兼职了吗？"
      },
      {
        "speaker": "Employee",
        "english": "I would like to work four days a week for the first two months, with Fridays off.",
        "chinese": "我希望头两个月每周工作四天，周五休息。"
      },
      {
        "speaker": "Manager",
        "english": "That is fine, but we need someone to lead the Friday client calls during that period.",
        "chinese": "可以，但那段时期周五的客户电话需要有人负责。"
      },
      {
        "speaker": "Employee",
        "english": "I could hand those calls to Sam and stay available for urgent questions by email.",
        "chinese": "我可以把那些电话交给山姆，同时通过邮件随时处理紧急问题。"
      },
      {
        "speaker": "Manager",
        "english": "That sounds workable. Let us also keep your travel to a minimum until you have settled back in.",
        "chinese": "那看起来可行。我们还可以在刚返岗的适应期尽量少安排你出差。"
      },
      {
        "speaker": "Employee",
        "english": "Thank you. Could we set a review after four weeks to see whether four days is still right?",
        "chinese": "谢谢。我们能在四周后做一次评估，看看每周四天是否仍然合适吗？"
      },
      {
        "speaker": "Manager",
        "english": "I will put a meeting in the diary for the second Friday and confirm the plan with HR.",
        "chinese": "我会在第二个周五排一次会，并与人力资源部确认这个安排。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the planning a return from parental leave goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through planning a return from parental leave in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to planning a return from parental leave, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during planning a return from parental leave."
      }
    ]
  },
  {
    "id": "m5-oral-034",
    "title": "Interviewing for a junior data analyst role",
    "titleZh": "面试初级数据分析师岗位",
    "situation": "You are interviewing at a logistics company in Rotterdam for your first junior data analyst job; the interviewer asks about a spreadsheet project and a time you solved a problem.",
    "situationZh": "你正在鹿特丹一家物流公司面试第一份初级数据分析师工作；面试官询问你做过的一个表格项目以及一次解决问题的经历。",
    "roles": [
      {
        "name": "Candidate",
        "nameZh": "候选人",
        "description": "Opens the exchange about interviewing for a junior data analyst role, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“面试初级数据分析师岗位”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Interviewer",
        "nameZh": "面试官",
        "description": "Responds to the request about interviewing for a junior data analyst role, offers options and confirms the next step.",
        "descriptionZh": "回应关于“面试初级数据分析师岗位”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Thank you. I applied because I enjoy finding patterns in data and explaining them clearly.",
        "chinese": "谢谢。我申请这个岗位是因为我喜欢从数据中发现规律并清楚地解释它们。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "Good. Tell me about a spreadsheet or dashboard project you are proud of.",
        "chinese": "很好。请讲一个你引以为豪的表格或数据看板项目。",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "At university I built a dashboard tracking library visits, which showed that Wednesday evenings were the busiest time.",
        "chinese": "在大学时我做了一个追踪图书馆到访量的看板，发现周三晚上是最忙的时段。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "How did you check that the numbers were reliable?",
        "chinese": "你如何检查这些数字是否可靠？",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "I would use one sentence and one example, such as saying the evening queue was twice as long as on other nights.",
        "chinese": "我会用一句话加一个例子，比如说明周三晚上的排队长度是其他晚上的两倍。",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Interviewing for a junior data analyst role” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Interviewing for a junior data analyst role” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Interviewing for a junior data analyst role” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“面试初级数据分析师岗位”的情境，再练习开场句直到自然流畅。",
      "在“面试初级数据分析师岗位”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“面试初级数据分析师岗位”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "interview",
    "modelDialogue": [
      {
        "speaker": "Candidate",
        "english": "Thank you. I applied because I enjoy finding patterns in data and explaining them clearly.",
        "chinese": "谢谢。我申请这个岗位是因为我喜欢从数据中发现规律并清楚地解释它们。"
      },
      {
        "speaker": "Interviewer",
        "english": "Good. Tell me about a spreadsheet or dashboard project you are proud of.",
        "chinese": "很好。请讲一个你引以为豪的表格或数据看板项目。"
      },
      {
        "speaker": "Candidate",
        "english": "At university I built a dashboard tracking library visits, which showed that Wednesday evenings were the busiest time.",
        "chinese": "在大学时我做了一个追踪图书馆到访量的看板，发现周三晚上是最忙的时段。"
      },
      {
        "speaker": "Interviewer",
        "english": "How did you check that the numbers were reliable?",
        "chinese": "你如何检查这些数字是否可靠？"
      },
      {
        "speaker": "Candidate",
        "english": "I compared my figures with the manual count for two weeks and fixed a duplicate entry in the scanner log.",
        "chinese": "我把数据与两周的人工计数对比，并修正了扫描记录里的重复条目。"
      },
      {
        "speaker": "Interviewer",
        "english": "That is a sensible approach. How would you explain the finding to someone who dislikes charts?",
        "chinese": "这个做法很合理。如果对方不喜欢看图表，你会如何解释这个发现？"
      },
      {
        "speaker": "Candidate",
        "english": "I would use one sentence and one example, such as saying the evening queue was twice as long as on other nights.",
        "chinese": "我会用一句话加一个例子，比如说明周三晚上的排队长度是其他晚上的两倍。"
      },
      {
        "speaker": "Interviewer",
        "english": "Thank you. We have a short task on SQL next; would you be comfortable completing it by Friday?",
        "chinese": "谢谢。下一步有一个简短的SQL任务；你方便在周五前完成吗？"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the interviewing for a junior data analyst role goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through interviewing for a junior data analyst role in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to interviewing for a junior data analyst role, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during interviewing for a junior data analyst role."
      }
    ]
  },
  {
    "id": "m5-oral-035",
    "title": "Interviewing for a hotel receptionist role",
    "titleZh": "面试酒店前台岗位",
    "situation": "You are applying for a weekend receptionist job at a small hotel in Barcelona and the manager asks about your customer service experience and availability.",
    "situationZh": "你正在申请巴塞罗那一间小酒店的周末前台工作，经理询问你的客户服务经验和可上班时间。",
    "roles": [
      {
        "name": "Candidate",
        "nameZh": "候选人",
        "description": "Opens the exchange about interviewing for a hotel receptionist role, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“面试酒店前台岗位”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Hotel manager",
        "nameZh": "酒店经理",
        "description": "Responds to the request about interviewing for a hotel receptionist role, offers options and confirms the next step.",
        "descriptionZh": "回应关于“面试酒店前台岗位”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I am excited about the receptionist position because I enjoy helping guests and solving problems.",
        "chinese": "你好，我对前台这个岗位很感兴趣，因为我喜欢帮助客人、解决问题。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "Have you worked with customers before, for example in a shop or café?",
        "chinese": "你以前做过面对顾客的工作吗，比如在商店或咖啡馆？",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "Yes, I worked in a bakery for a year, where I handled payments and special orders.",
        "chinese": "做过，我在一家面包店工作过一年，负责收款和处理特殊订单。",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "One guest arrives late tonight and cannot find their booking. What would you do first?",
        "chinese": "今晚有一位客人很晚到店，找不到自己的预订。你会先做什么？",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "I would apologize, call nearby hotels, and offer to book a room and a taxi for the guest.",
        "chinese": "我会道歉，联系附近酒店，并主动为客人订房和叫出租车。",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Interviewing for a hotel receptionist role” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Interviewing for a hotel receptionist role” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Interviewing for a hotel receptionist role” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“面试酒店前台岗位”的情境，再练习开场句直到自然流畅。",
      "在“面试酒店前台岗位”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“面试酒店前台岗位”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "interview",
    "modelDialogue": [
      {
        "speaker": "Candidate",
        "english": "Hello, I am excited about the receptionist position because I enjoy helping guests and solving problems.",
        "chinese": "你好，我对前台这个岗位很感兴趣，因为我喜欢帮助客人、解决问题。"
      },
      {
        "speaker": "Hotel manager",
        "english": "Have you worked with customers before, for example in a shop or café?",
        "chinese": "你以前做过面对顾客的工作吗，比如在商店或咖啡馆？"
      },
      {
        "speaker": "Candidate",
        "english": "Yes, I worked in a bakery for a year, where I handled payments and special orders.",
        "chinese": "做过，我在一家面包店工作过一年，负责收款和处理特殊订单。"
      },
      {
        "speaker": "Hotel manager",
        "english": "One guest arrives late tonight and cannot find their booking. What would you do first?",
        "chinese": "今晚有一位客人很晚到店，找不到自己的预订。你会先做什么？"
      },
      {
        "speaker": "Candidate",
        "english": "I would check the name and dates carefully, then look for a similar spelling in the system.",
        "chinese": "我会仔细核对姓名和日期，然后在系统里查找拼写相近的记录。"
      },
      {
        "speaker": "Hotel manager",
        "english": "Good. And if the hotel were full, how would you handle it?",
        "chinese": "很好。如果酒店满房，你会怎么处理？"
      },
      {
        "speaker": "Candidate",
        "english": "I would apologize, call nearby hotels, and offer to book a room and a taxi for the guest.",
        "chinese": "我会道歉，联系附近酒店，并主动为客人订房和叫出租车。"
      },
      {
        "speaker": "Hotel manager",
        "english": "That is exactly what we expect. Are you available on Saturday and Sunday mornings from seven?",
        "chinese": "这正是我们期望的做法。你周六和周日早上七点能来上班吗？"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the interviewing for a hotel receptionist role goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through interviewing for a hotel receptionist role in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to interviewing for a hotel receptionist role, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during interviewing for a hotel receptionist role."
      }
    ]
  },
  {
    "id": "m5-oral-036",
    "title": "Asking follow-up questions at the end of an interview",
    "titleZh": "面试结尾提出后续问题",
    "situation": "You are at the end of an interview for a marketing assistant role in Lyon, and the interviewer asks whether you have any questions for her.",
    "situationZh": "你在里昂一场市场助理面试接近尾声，面试官问你有没有什么问题要问她。",
    "roles": [
      {
        "name": "Candidate",
        "nameZh": "候选人",
        "description": "Opens the exchange about asking follow-up questions at the end of an interview, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“面试结尾提出后续问题”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Interviewer",
        "nameZh": "面试官",
        "description": "Responds to the request about asking follow-up questions at the end of an interview, offers options and confirms the next step.",
        "descriptionZh": "回应关于“面试结尾提出后续问题”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Yes, I have two questions if you have time. What would success look like in this role after six months?",
        "chinese": "有，如果你有时间，我有两个问题。这个岗位半年后怎样算做得好？",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "We would expect you to manage our social media calendar independently and report on what works.",
        "chinese": "我们希望你能够独立管理社交媒体日程，并汇报哪些内容有效。",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "That is helpful. Who would I work with most closely in the first few months?",
        "chinese": "这很有帮助。头几个月我会和谁合作最密切？",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "You would work alongside Léa, who handles campaigns, and report to me for content approval.",
        "chinese": "你会和负责活动的莱娅密切合作，内容审批向我汇报。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "Thank you. When should I expect to hear about the next stage?",
        "chinese": "谢谢。我什么时候能知道下一轮的通知？",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Asking follow-up questions at the end of an interview” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Asking follow-up questions at the end of an interview” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Asking follow-up questions at the end of an interview” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“面试结尾提出后续问题”的情境，再练习开场句直到自然流畅。",
      "在“面试结尾提出后续问题”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“面试结尾提出后续问题”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "interview",
    "modelDialogue": [
      {
        "speaker": "Candidate",
        "english": "Yes, I have two questions if you have time. What would success look like in this role after six months?",
        "chinese": "有，如果你有时间，我有两个问题。这个岗位半年后怎样算做得好？"
      },
      {
        "speaker": "Interviewer",
        "english": "We would expect you to manage our social media calendar independently and report on what works.",
        "chinese": "我们希望你能够独立管理社交媒体日程，并汇报哪些内容有效。"
      },
      {
        "speaker": "Candidate",
        "english": "That is helpful. Who would I work with most closely in the first few months?",
        "chinese": "这很有帮助。头几个月我会和谁合作最密切？"
      },
      {
        "speaker": "Interviewer",
        "english": "You would work alongside Léa, who handles campaigns, and report to me for content approval.",
        "chinese": "你会和负责活动的莱娅密切合作，内容审批向我汇报。"
      },
      {
        "speaker": "Candidate",
        "english": "Could you tell me how training is usually arranged for new assistants?",
        "chinese": "您能告诉我新助理的培训通常是怎么安排的吗？"
      },
      {
        "speaker": "Interviewer",
        "english": "You would shadow a colleague for two weeks and attend a short writing workshop in the first month.",
        "chinese": "你会跟着同事学习两周，第一个月还会参加一个简短的写作工作坊。"
      },
      {
        "speaker": "Candidate",
        "english": "Thank you. When should I expect to hear about the next stage?",
        "chinese": "谢谢。我什么时候能知道下一轮的通知？"
      },
      {
        "speaker": "Interviewer",
        "english": "We will contact everyone by Friday, and I will send you the writing task details today.",
        "chinese": "我们会在周五前联系所有人，我今天会把写作任务的具体要求发给你。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the asking follow-up questions at the end of an interview goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through asking follow-up questions at the end of an interview in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to asking follow-up questions at the end of an interview, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during asking follow-up questions at the end of an interview."
      }
    ]
  },
  {
    "id": "m5-oral-037",
    "title": "Explaining a career gap in an interview",
    "titleZh": "面试中解释职业空档期",
    "situation": "You are interviewing for a software support role in Berlin, and the recruiter asks about the eighteen months you spent caring for a sick parent and retraining.",
    "situationZh": "你在柏林面试一个软件支持岗位，招聘人员询问你照顾生病家人并重新培训的那十八个月。",
    "roles": [
      {
        "name": "Candidate",
        "nameZh": "候选人",
        "description": "Opens the exchange about explaining a career gap in an interview, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“面试中解释职业空档期”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Recruiter",
        "nameZh": "招聘人员",
        "description": "Responds to the request about explaining a career gap in an interview, offers options and confirms the next step.",
        "descriptionZh": "回应关于“面试中解释职业空档期”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "I am happy to explain the gap. I spent about a year caring for my father, and then studied for a certificate in cloud support.",
        "chinese": "我很愿意解释这段空档。我用大约一年照顾父亲，之后读了云支持方向的证书课程。",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "That must have been demanding. How did you keep your technical skills current during that time?",
        "chinese": "那一定很不容易。那段时间你是如何保持技术能力的？",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "I studied on weekday evenings and took two short courses, and I also helped a friend's charity manage its devices.",
        "chinese": "我利用工作日晚上学习，上了两门短课，还帮朋友的慈善机构管理设备。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "What made you decide to return to full-time work now rather than earlier?",
        "chinese": "是什么让你决定现在而不是更早回到全职工作？",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "I would point to the certificate, the charity project and a short refresher course I am taking now.",
        "chinese": "我会引用证书、慈善项目以及我目前正在上的短期进修课来说明。",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Explaining a career gap in an interview” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Explaining a career gap in an interview” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Explaining a career gap in an interview” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“面试中解释职业空档期”的情境，再练习开场句直到自然流畅。",
      "在“面试中解释职业空档期”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“面试中解释职业空档期”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "advanced",
    "category": "interview",
    "modelDialogue": [
      {
        "speaker": "Candidate",
        "english": "I am happy to explain the gap. I spent about a year caring for my father, and then studied for a certificate in cloud support.",
        "chinese": "我很愿意解释这段空档。我用大约一年照顾父亲，之后读了云支持方向的证书课程。"
      },
      {
        "speaker": "Recruiter",
        "english": "That must have been demanding. How did you keep your technical skills current during that time?",
        "chinese": "那一定很不容易。那段时间你是如何保持技术能力的？"
      },
      {
        "speaker": "Candidate",
        "english": "I studied on weekday evenings and took two short courses, and I also helped a friend's charity manage its devices.",
        "chinese": "我利用工作日晚上学习，上了两门短课，还帮朋友的慈善机构管理设备。"
      },
      {
        "speaker": "Recruiter",
        "english": "What made you decide to return to full-time work now rather than earlier?",
        "chinese": "是什么让你决定现在而不是更早回到全职工作？"
      },
      {
        "speaker": "Candidate",
        "english": "My father's health improved, and I felt ready to commit to a full-time team again.",
        "chinese": "我父亲的健康好转了，我也觉得自己准备好重新投入全职团队了。"
      },
      {
        "speaker": "Recruiter",
        "english": "Some managers worry that a gap means skills have fallen behind. How would you reassure them?",
        "chinese": "有些经理担心空档意味着技能落后。你会如何让他们放心？"
      },
      {
        "speaker": "Candidate",
        "english": "I would point to the certificate, the charity project and a short refresher course I am taking now.",
        "chinese": "我会引用证书、慈善项目以及我目前正在上的短期进修课来说明。"
      },
      {
        "speaker": "Recruiter",
        "english": "That is a clear answer. I will pass your notes to the hiring manager and let you know by Thursday.",
        "chinese": "这个回答很清楚。我会把你的情况转给招聘经理，周四前通知你。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the explaining a career gap in an interview goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through explaining a career gap in an interview in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to explaining a career gap in an interview, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during explaining a career gap in an interview."
      }
    ]
  },
  {
    "id": "m5-oral-038",
    "title": "Panel interview for a project coordinator",
    "titleZh": "项目协调员小组面试",
    "situation": "You are in a panel interview in Copenhagen for a project coordinator role at a research institute, and three staff members ask how you would manage overlapping deadlines.",
    "situationZh": "你在哥本哈根参加一家研究所项目协调员的小组面试，三位员工问你如何处理相互冲突的截止日期。",
    "roles": [
      {
        "name": "Candidate",
        "nameZh": "候选人",
        "description": "Opens the exchange about panel interview for a project coordinator, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“项目协调员小组面试”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Panel chair",
        "nameZh": "面试组长",
        "description": "Responds to the request about panel interview for a project coordinator, offers options and confirms the next step.",
        "descriptionZh": "回应关于“项目协调员小组面试”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "I am glad to be here. My main strength is keeping several small deadlines visible so nothing is left to the last week.",
        "chinese": "很高兴来到这里。我的主要优势是把多个小截止日期都摆在明处，不让事情拖到最后一周。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "Imagine two funders both move a deadline forward. How would you decide what to prioritise?",
        "chinese": "假设两个资助方都把截止日期提前。你会如何决定优先顺序？",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "First I would confirm the new dates in writing, then identify which tasks are fixed and which can be simplified.",
        "chinese": "我会先书面确认新日期，然后区分哪些任务不能动、哪些可以简化。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "One researcher told you their part would be late. What would you say to them?",
        "chinese": "如果一位研究员告诉你他那部分会晚交，你会怎么对他说？",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "I would send a short update showing the steps still on track and a clear date for the remaining piece.",
        "chinese": "我会发一份简短更新，说明仍在按计划推进的部分，并给出剩余部分的明确日期。",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Panel interview for a project coordinator” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Panel interview for a project coordinator” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Panel interview for a project coordinator” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“项目协调员小组面试”的情境，再练习开场句直到自然流畅。",
      "在“项目协调员小组面试”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“项目协调员小组面试”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "advanced",
    "category": "interview",
    "modelDialogue": [
      {
        "speaker": "Candidate",
        "english": "I am glad to be here. My main strength is keeping several small deadlines visible so nothing is left to the last week.",
        "chinese": "很高兴来到这里。我的主要优势是把多个小截止日期都摆在明处，不让事情拖到最后一周。"
      },
      {
        "speaker": "Panel chair",
        "english": "Imagine two funders both move a deadline forward. How would you decide what to prioritise?",
        "chinese": "假设两个资助方都把截止日期提前。你会如何决定优先顺序？"
      },
      {
        "speaker": "Candidate",
        "english": "First I would confirm the new dates in writing, then identify which tasks are fixed and which can be simplified.",
        "chinese": "我会先书面确认新日期，然后区分哪些任务不能动、哪些可以简化。"
      },
      {
        "speaker": "Panel chair",
        "english": "One researcher told you their part would be late. What would you say to them?",
        "chinese": "如果一位研究员告诉你他那部分会晚交，你会怎么对他说？"
      },
      {
        "speaker": "Candidate",
        "english": "I would ask what they need to finish by the original date and offer to move non-essential tasks off their list.",
        "chinese": "我会问他们在原定日期前需要什么才能完成，并提出把他们清单上非必要的事情移走。"
      },
      {
        "speaker": "Panel chair",
        "english": "How would you keep the funders informed without alarming them?",
        "chinese": "你会如何让资助方了解进展，又不让他们惊慌？"
      },
      {
        "speaker": "Candidate",
        "english": "I would send a short update showing the steps still on track and a clear date for the remaining piece.",
        "chinese": "我会发一份简短更新，说明仍在按计划推进的部分，并给出剩余部分的明确日期。"
      },
      {
        "speaker": "Panel chair",
        "english": "We appreciate that practical example. Could you send us a sample timeline by Monday?",
        "chinese": "谢谢您这个务实的例子。您能在周一前发给我们一份示例时间安排吗？"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the panel interview for a project coordinator goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through panel interview for a project coordinator in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to panel interview for a project coordinator, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during panel interview for a project coordinator."
      }
    ]
  },
  {
    "id": "m5-oral-039",
    "title": "Testing the technology before an online interview",
    "titleZh": "线上面试前测试设备",
    "situation": "You have a virtual interview with a recruitment agency in Dublin tomorrow, and you call the recruiter to test whether your camera and microphone work on their platform.",
    "situationZh": "你明天要和都柏林一家招聘机构进行线上面试，你打电话给招聘顾问，测试你的摄像头和麦克风能否在他们的平台上正常使用。",
    "roles": [
      {
        "name": "Candidate",
        "nameZh": "候选人",
        "description": "Opens the exchange about testing the technology before an online interview, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“线上面试前测试设备”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Recruiter",
        "nameZh": "招聘顾问",
        "description": "Responds to the request about testing the technology before an online interview, offers options and confirms the next step.",
        "descriptionZh": "回应关于“线上面试前测试设备”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I have an online interview tomorrow and I would like to test my camera and microphone.",
        "chinese": "你好，我明天有一场线上面试，想测试一下我的摄像头和麦克风。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "Of course. I have just sent you a link; please open it in your browser.",
        "chinese": "好的。我刚给你发了一个链接，请在浏览器里打开。",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "I can see the page, but my camera shows a black screen instead of my face.",
        "chinese": "我能看到页面，但摄像头显示黑屏，没有我的脸。",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "Look at the camera icon at the top and check whether your browser is blocked from using it.",
        "chinese": "看一下顶部的摄像头图标，检查浏览器是否被禁止使用摄像头。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "It works now. Could you also wait while I check the sound with these headphones?",
        "chinese": "现在好了。您能稍等一下，让我用这副耳机检查一下声音吗？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Testing the technology before an online interview” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Testing the technology before an online interview” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Testing the technology before an online interview” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“线上面试前测试设备”的情境，再练习开场句直到自然流畅。",
      "在“线上面试前测试设备”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“线上面试前测试设备”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "interview",
    "modelDialogue": [
      {
        "speaker": "Candidate",
        "english": "Hello, I have an online interview tomorrow and I would like to test my camera and microphone.",
        "chinese": "你好，我明天有一场线上面试，想测试一下我的摄像头和麦克风。"
      },
      {
        "speaker": "Recruiter",
        "english": "Of course. I have just sent you a link; please open it in your browser.",
        "chinese": "好的。我刚给你发了一个链接，请在浏览器里打开。"
      },
      {
        "speaker": "Candidate",
        "english": "I can see the page, but my camera shows a black screen instead of my face.",
        "chinese": "我能看到页面，但摄像头显示黑屏，没有我的脸。"
      },
      {
        "speaker": "Recruiter",
        "english": "Look at the camera icon at the top and check whether your browser is blocked from using it.",
        "chinese": "看一下顶部的摄像头图标，检查浏览器是否被禁止使用摄像头。"
      },
      {
        "speaker": "Candidate",
        "english": "There is a small lock symbol, and the camera says not allowed. Should I click it?",
        "chinese": "有一个小锁标志，摄像头显示不允许使用。我应该点它吗？"
      },
      {
        "speaker": "Recruiter",
        "english": "Yes, choose allow and refresh the page. Your picture should appear after a few seconds.",
        "chinese": "是的，选择允许然后刷新页面。几秒后你的画面应该就会出现。"
      },
      {
        "speaker": "Candidate",
        "english": "It works now. Could you also wait while I check the sound with these headphones?",
        "chinese": "现在好了。您能稍等一下，让我用这副耳机检查一下声音吗？"
      },
      {
        "speaker": "Recruiter",
        "english": "I can hear you clearly. Join five minutes early tomorrow, and keep your phone nearby in case the connection drops.",
        "chinese": "我听得很清楚。明天提前五分钟进入，并把手机放在旁边，以防网络中断。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the testing the technology before an online interview goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through testing the technology before an online interview in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to testing the technology before an online interview, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during testing the technology before an online interview."
      }
    ]
  },
  {
    "id": "m5-oral-040",
    "title": "Asking a tutor for feedback on an essay",
    "titleZh": "向导师请教学术论文反馈",
    "situation": "You have written a first draft of an essay on urban transport for a politics course in Leeds, and you meet your tutor to ask which parts need the most improvement.",
    "situationZh": "你在利兹一门政治课上写了一篇关于城市交通的论文初稿，你与导师见面，询问哪些部分最需要改进。",
    "roles": [
      {
        "name": "Student",
        "nameZh": "学生",
        "description": "Opens the exchange about asking a tutor for feedback on an essay, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“向导师请教学术论文反馈”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Tutor",
        "nameZh": "导师",
        "description": "Responds to the request about asking a tutor for feedback on an essay, offers options and confirms the next step.",
        "descriptionZh": "回应关于“向导师请教学术论文反馈”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Could I ask about my essay draft? I am worried that my argument is not clear enough.",
        "chinese": "我能请教一下我的论文初稿吗？我担心自己的论点不够清楚。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "Let us look at the introduction. Your question is relevant, but the final sentence does not state your position.",
        "chinese": "我们看一下引言。你的问题有意义，但最后一句没有表明你的立场。",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "I see. Should I replace that sentence with my main claim about cycling lanes?",
        "chinese": "明白了。我应该把那句话换成我关于自行车道的主要主张吗？",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "Yes, and then explain which two criteria you will use to judge the policy.",
        "chinese": "是的，然后说明你会用哪两条标准来评判这项政策。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "I will revise the introduction and add a paragraph on costs. Could I send you the second draft on Monday?",
        "chinese": "我会修改引言，并加一段关于成本的内容。周一能发第二稿给您吗？",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Asking a tutor for feedback on an essay” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Asking a tutor for feedback on an essay” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Asking a tutor for feedback on an essay” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“向导师请教学术论文反馈”的情境，再练习开场句直到自然流畅。",
      "在“向导师请教学术论文反馈”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“向导师请教学术论文反馈”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "academic",
    "modelDialogue": [
      {
        "speaker": "Student",
        "english": "Could I ask about my essay draft? I am worried that my argument is not clear enough.",
        "chinese": "我能请教一下我的论文初稿吗？我担心自己的论点不够清楚。"
      },
      {
        "speaker": "Tutor",
        "english": "Let us look at the introduction. Your question is relevant, but the final sentence does not state your position.",
        "chinese": "我们看一下引言。你的问题有意义，但最后一句没有表明你的立场。"
      },
      {
        "speaker": "Student",
        "english": "I see. Should I replace that sentence with my main claim about cycling lanes?",
        "chinese": "明白了。我应该把那句话换成我关于自行车道的主要主张吗？"
      },
      {
        "speaker": "Tutor",
        "english": "Yes, and then explain which two criteria you will use to judge the policy.",
        "chinese": "是的，然后说明你会用哪两条标准来评判这项政策。"
      },
      {
        "speaker": "Student",
        "english": "I use cost and safety as criteria, but I am not sure whether I should include a counterargument.",
        "chinese": "我用成本和安全性作为标准，但不确定要不要加入反方观点。"
      },
      {
        "speaker": "Tutor",
        "english": "Definitely include one. It shows you understand the other side and makes your own case stronger.",
        "chinese": "一定要加一个。它能表明你理解另一方，也会让你的论点更有力。"
      },
      {
        "speaker": "Student",
        "english": "I will revise the introduction and add a paragraph on costs. Could I send you the second draft on Monday?",
        "chinese": "我会修改引言，并加一段关于成本的内容。周一能发第二稿给您吗？"
      },
      {
        "speaker": "Tutor",
        "english": "Send it by Monday noon, and I will leave brief comments before our next class.",
        "chinese": "周一中午前发来，我会在下节课前留简短评语。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the asking a tutor for feedback on an essay goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through asking a tutor for feedback on an essay in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to asking a tutor for feedback on an essay, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during asking a tutor for feedback on an essay."
      }
    ]
  },
  {
    "id": "m5-oral-041",
    "title": "Forming a group for a statistics project",
    "titleZh": "组建统计项目小组",
    "situation": "You are in a lecture hall in Uppsala and want to invite another student to join your three-person group for a statistics project on local transport.",
    "situationZh": "你在乌普萨拉一间阶梯教室，想邀请另一名学生加入你们的三人都市交通统计项目小组。",
    "roles": [
      {
        "name": "Student A",
        "nameZh": "学生甲",
        "description": "Opens the exchange about forming a group for a statistics project, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“组建统计项目小组”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Student B",
        "nameZh": "学生乙",
        "description": "Responds to the request about forming a group for a statistics project, offers options and confirms the next step.",
        "descriptionZh": "回应关于“组建统计项目小组”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hi, are you still looking for a group for the statistics project?",
        "chinese": "你好，你还在找统计项目的小组吗？",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "Yes, I am. What topic is your group planning to study?",
        "chinese": "是的。你们小组打算研究什么题目？",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "We want to compare evening bus use and car ownership in two neighbourhoods. We need someone to help with the survey.",
        "chinese": "我们想比较两个街区的晚间公交使用和汽车拥有情况。我们需要有人帮忙做问卷。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "I have experience designing short surveys, and I can also do the charts if you like.",
        "chinese": "我有设计简短问卷的经验，如果你愿意，我也可以做图表。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "Let us meet on Friday at ten in the library and divide the tasks before the weekend.",
        "chinese": "那我们周五十点在图书馆见，周末前把任务分好。",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Forming a group for a statistics project” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Forming a group for a statistics project” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Forming a group for a statistics project” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“组建统计项目小组”的情境，再练习开场句直到自然流畅。",
      "在“组建统计项目小组”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“组建统计项目小组”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "academic",
    "modelDialogue": [
      {
        "speaker": "Student A",
        "english": "Hi, are you still looking for a group for the statistics project?",
        "chinese": "你好，你还在找统计项目的小组吗？"
      },
      {
        "speaker": "Student B",
        "english": "Yes, I am. What topic is your group planning to study?",
        "chinese": "是的。你们小组打算研究什么题目？"
      },
      {
        "speaker": "Student A",
        "english": "We want to compare evening bus use and car ownership in two neighbourhoods. We need someone to help with the survey.",
        "chinese": "我们想比较两个街区的晚间公交使用和汽车拥有情况。我们需要有人帮忙做问卷。"
      },
      {
        "speaker": "Student B",
        "english": "I have experience designing short surveys, and I can also do the charts if you like.",
        "chinese": "我有设计简短问卷的经验，如果你愿意，我也可以做图表。"
      },
      {
        "speaker": "Student A",
        "english": "That would be great. When are you free for a first meeting this week?",
        "chinese": "那太好了。你这周什么时候有空开第一次会？"
      },
      {
        "speaker": "Student B",
        "english": "Wednesday after lunch works for me, or Friday morning before the seminar.",
        "chinese": "周三午饭后我有空，或者周五研讨会前的上午。"
      },
      {
        "speaker": "Student A",
        "english": "Let us meet on Friday at ten in the library and divide the tasks before the weekend.",
        "chinese": "那我们周五十点在图书馆见，周末前把任务分好。"
      },
      {
        "speaker": "Student B",
        "english": "I will bring two sample survey questions, and I will add you to our shared folder.",
        "chinese": "我会带两个问卷样例问题，并把你加进我们的共享文件夹。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the forming a group for a statistics project goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through forming a group for a statistics project in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to forming a group for a statistics project, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during forming a group for a statistics project."
      }
    ]
  },
  {
    "id": "m5-oral-042",
    "title": "Requesting an extension from a lecturer",
    "titleZh": "向讲师申请论文延期",
    "situation": "You have two essays due on the same day in Melbourne, and you visit your lecturer during office hours to ask whether the second essay can be submitted three days later.",
    "situationZh": "你在墨尔本有两篇论文同一天截止，你在答疑时间去找讲师，询问第二篇能否延后三天提交。",
    "roles": [
      {
        "name": "Student",
        "nameZh": "学生",
        "description": "Opens the exchange about requesting an extension from a lecturer, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“向讲师申请论文延期”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Lecturer",
        "nameZh": "讲师",
        "description": "Responds to the request about requesting an extension from a lecturer, offers options and confirms the next step.",
        "descriptionZh": "回应关于“向讲师申请论文延期”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Thank you for seeing me. Is there any chance of a short extension for the history essay?",
        "chinese": "谢谢您见我。历史论文有没有可能稍微延期？",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "The deadline is Friday. Have you had an illness or another serious problem?",
        "chinese": "截止日期是周五。你生病了还是有其他严重问题？",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "I have been ill since Monday, and I also had a statistics test that used up my weekend.",
        "chinese": "我从周一开始生病，而且周末还参加了一场统计考试。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "I can give you until Monday at noon, but the policy requires a medical certificate for anything longer.",
        "chinese": "我可以延到周一中午，但按规定，再长就需要医疗证明。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "I will do that and submit by ten on Monday. Could you confirm the date by email?",
        "chinese": "我会照做，并在周一十点前提交。您能发邮件确认这个日期吗？",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Requesting an extension from a lecturer” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Requesting an extension from a lecturer” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Requesting an extension from a lecturer” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“向讲师申请论文延期”的情境，再练习开场句直到自然流畅。",
      "在“向讲师申请论文延期”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“向讲师申请论文延期”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "academic",
    "modelDialogue": [
      {
        "speaker": "Student",
        "english": "Thank you for seeing me. Is there any chance of a short extension for the history essay?",
        "chinese": "谢谢您见我。历史论文有没有可能稍微延期？"
      },
      {
        "speaker": "Lecturer",
        "english": "The deadline is Friday. Have you had an illness or another serious problem?",
        "chinese": "截止日期是周五。你生病了还是有其他严重问题？"
      },
      {
        "speaker": "Student",
        "english": "I have been ill since Monday, and I also had a statistics test that used up my weekend.",
        "chinese": "我从周一开始生病，而且周末还参加了一场统计考试。"
      },
      {
        "speaker": "Lecturer",
        "english": "I can give you until Monday at noon, but the policy requires a medical certificate for anything longer.",
        "chinese": "我可以延到周一中午，但按规定，再长就需要医疗证明。"
      },
      {
        "speaker": "Student",
        "english": "Monday noon is enough. Should I upload the essay to the same folder on the learning system?",
        "chinese": "周一中午够了。我需要把论文上传到学习系统的同一个文件夹吗？"
      },
      {
        "speaker": "Lecturer",
        "english": "Yes, and please add a short note saying we agreed the new date.",
        "chinese": "是的，请加一条简短备注，说明我们商定了新日期。"
      },
      {
        "speaker": "Student",
        "english": "I will do that and submit by ten on Monday. Could you confirm the date by email?",
        "chinese": "我会照做，并在周一十点前提交。您能发邮件确认这个日期吗？"
      },
      {
        "speaker": "Lecturer",
        "english": "I will send a confirmation this afternoon so you have it in writing.",
        "chinese": "我今天下午发确认邮件，这样你就有书面记录。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the requesting an extension from a lecturer goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through requesting an extension from a lecturer in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to requesting an extension from a lecturer, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during requesting an extension from a lecturer."
      }
    ]
  },
  {
    "id": "m5-oral-043",
    "title": "Booking a study room in the library",
    "titleZh": "预约图书馆研讨室",
    "situation": "You are at the library help desk in Toronto and want to book a small group study room for four students on Thursday evening.",
    "situationZh": "你在多伦多图书馆服务台，想为四名学生预约周四晚上的小组研讨室。",
    "roles": [
      {
        "name": "Student",
        "nameZh": "学生",
        "description": "Opens the exchange about booking a study room in the library, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“预约图书馆研讨室”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Library assistant",
        "nameZh": "图书馆助理",
        "description": "Responds to the request about booking a study room in the library, offers options and confirms the next step.",
        "descriptionZh": "回应关于“预约图书馆研讨室”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hi, I would like to book a group study room for four people on Thursday evening.",
        "chinese": "你好，我想预约一间四人小组研讨室，周四晚上用。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "How long do you need the room, and do you have your student cards with you?",
        "chinese": "你们需要多长时间，你带学生卡了吗？",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "We need it from six to eight, and I have my card, but my friends are coming later.",
        "chinese": "我们需要从六点到八点，我带了卡，但朋友们晚点到。",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "One student can book the room; your friends just need to arrive within fifteen minutes or the booking may be released.",
        "chinese": "一名学生就可以预约；你的朋友需要在十五分钟内到，否则预约可能会被取消。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "We will take it. Should we erase the whiteboard when we leave?",
        "chinese": "我们就订它。离开时需要擦干净白板吗？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Booking a study room in the library” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Booking a study room in the library” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Booking a study room in the library” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“预约图书馆研讨室”的情境，再练习开场句直到自然流畅。",
      "在“预约图书馆研讨室”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“预约图书馆研讨室”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "academic",
    "modelDialogue": [
      {
        "speaker": "Student",
        "english": "Hi, I would like to book a group study room for four people on Thursday evening.",
        "chinese": "你好，我想预约一间四人小组研讨室，周四晚上用。"
      },
      {
        "speaker": "Library assistant",
        "english": "How long do you need the room, and do you have your student cards with you?",
        "chinese": "你们需要多长时间，你带学生卡了吗？"
      },
      {
        "speaker": "Student",
        "english": "We need it from six to eight, and I have my card, but my friends are coming later.",
        "chinese": "我们需要从六点到八点，我带了卡，但朋友们晚点到。"
      },
      {
        "speaker": "Library assistant",
        "english": "One student can book the room; your friends just need to arrive within fifteen minutes or the booking may be released.",
        "chinese": "一名学生就可以预约；你的朋友需要在十五分钟内到，否则预约可能会被取消。"
      },
      {
        "speaker": "Student",
        "english": "That is fine. Is there a room with a whiteboard and a screen for showing slides?",
        "chinese": "好的。有带白板和可放幻灯片的屏幕的房间吗？"
      },
      {
        "speaker": "Library assistant",
        "english": "Room three B has both, and it is free on Thursday at that time.",
        "chinese": "3B房间两样都有，周四那个时间空着。"
      },
      {
        "speaker": "Student",
        "english": "We will take it. Should we erase the whiteboard when we leave?",
        "chinese": "我们就订它。离开时需要擦干净白板吗？"
      },
      {
        "speaker": "Library assistant",
        "english": "Please do, and leave the door closed but unlocked. Your booking reference is on this slip.",
        "chinese": "请擦干净，并把门关上但不要锁。预约编号在这张纸条上。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the booking a study room in the library goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through booking a study room in the library in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to booking a study room in the library, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during booking a study room in the library."
      }
    ]
  },
  {
    "id": "m5-oral-044",
    "title": "Discussing a thesis topic with a supervisor",
    "titleZh": "与导师讨论论文选题",
    "situation": "You are a master's student in Uppsala and meet your supervisor with two possible thesis topics on how remote work affects small-city labour markets, asking for help narrowing them down.",
    "situationZh": "你是乌普萨拉一名硕士生，带着两个关于远程办公如何影响小城市劳动力市场的论文选题与导师见面，请导师帮你缩小范围。",
    "roles": [
      {
        "name": "Master's student",
        "nameZh": "硕士生",
        "description": "Opens the exchange about discussing a thesis topic with a supervisor, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“与导师讨论论文选题”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Supervisor",
        "nameZh": "导师",
        "description": "Responds to the request about discussing a thesis topic with a supervisor, offers options and confirms the next step.",
        "descriptionZh": "回应关于“与导师讨论论文选题”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "I have narrowed my ideas to two topics, and I would appreciate your view on which is more feasible in one semester.",
        "chinese": "我已经把想法缩小到两个选题，希望听听您的意见，看哪个在一个学期内更可行。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "Go ahead. What is the main difference between the data each one would need?",
        "chinese": "请讲。两个选题所需的数据主要有什么区别？",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "The first uses public employment statistics from three towns, while the second would require interviews with twenty remote workers.",
        "chinese": "第一个用三个城镇的公开就业统计，第二个需要对二十名远程工作者进行访谈。",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "The second is more original, but recruiting twenty people within eight weeks may be difficult.",
        "chinese": "第二个更有原创性，但八周内招募二十人可能很难。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "I will draft a research question and a short timeline by next Wednesday.",
        "chinese": "我下周三前起草研究问题和简短时间表。",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Discussing a thesis topic with a supervisor” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Discussing a thesis topic with a supervisor” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Discussing a thesis topic with a supervisor” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“与导师讨论论文选题”的情境，再练习开场句直到自然流畅。",
      "在“与导师讨论论文选题”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“与导师讨论论文选题”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "advanced",
    "category": "academic",
    "modelDialogue": [
      {
        "speaker": "Master's student",
        "english": "I have narrowed my ideas to two topics, and I would appreciate your view on which is more feasible in one semester.",
        "chinese": "我已经把想法缩小到两个选题，希望听听您的意见，看哪个在一个学期内更可行。"
      },
      {
        "speaker": "Supervisor",
        "english": "Go ahead. What is the main difference between the data each one would need?",
        "chinese": "请讲。两个选题所需的数据主要有什么区别？"
      },
      {
        "speaker": "Master's student",
        "english": "The first uses public employment statistics from three towns, while the second would require interviews with twenty remote workers.",
        "chinese": "第一个用三个城镇的公开就业统计，第二个需要对二十名远程工作者进行访谈。"
      },
      {
        "speaker": "Supervisor",
        "english": "The second is more original, but recruiting twenty people within eight weeks may be difficult.",
        "chinese": "第二个更有原创性，但八周内招募二十人可能很难。"
      },
      {
        "speaker": "Master's student",
        "english": "Could I combine them, using the statistics for context and six or seven interviews as a case study?",
        "chinese": "我能把它们结合起来吗，用统计数据做背景，再用六七次访谈作为案例研究？"
      },
      {
        "speaker": "Supervisor",
        "english": "That could work if you keep the interview sample small and justify how you choose participants.",
        "chinese": "如果访谈样本小，并且说明参与者是如何挑选的，那可行。"
      },
      {
        "speaker": "Master's student",
        "english": "I will draft a research question and a short timeline by next Wednesday.",
        "chinese": "我下周三前起草研究问题和简短时间表。"
      },
      {
        "speaker": "Supervisor",
        "english": "Send them to me, and then email the methodology tutor to see whether ethics approval is needed.",
        "chinese": "发给我，然后给研究方法课导师发邮件，看看是否需要伦理审批。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the discussing a thesis topic with a supervisor goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through discussing a thesis topic with a supervisor in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to discussing a thesis topic with a supervisor, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during discussing a thesis topic with a supervisor."
      }
    ]
  },
  {
    "id": "m5-oral-045",
    "title": "Reporting a faulty microscope in a lab",
    "titleZh": "报告实验室显微镜故障",
    "situation": "The microscope at your bench in a Lyon biology lab will not focus properly, and you tell the laboratory technician so that another student does not rely on it.",
    "situationZh": "你实验室工位上的显微镜无法正常对焦，你告知实验室技术员，以免其他学生误用。",
    "roles": [
      {
        "name": "Lab assistant",
        "nameZh": "实验助理",
        "description": "Opens the exchange about reporting a faulty microscope in a lab, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“报告实验室显微镜故障”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Lab technician",
        "nameZh": "实验室技术员",
        "description": "Responds to the request about reporting a faulty microscope in a lab, offers options and confirms the next step.",
        "descriptionZh": "回应关于“报告实验室显微镜故障”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Excuse me, the microscope at bench four will not focus on the high-power lens.",
        "chinese": "打扰一下，四号工位的显微镜在高倍镜下无法对焦。",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "Can you show me what happens when you turn the coarse focus knob?",
        "chinese": "你能给我演示一下转动粗准焦螺旋时会发生什么吗？",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "The image goes blurry and then the lens nearly touches the slide, but it never becomes sharp.",
        "chinese": "图像变模糊，然后镜头几乎碰到载玻片，但始终不清晰。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "That sounds like a damaged focus stop. Please put the out-of-order sign on the microscope.",
        "chinese": "听起来像是限位装置坏了。请把故障牌挂在那台显微镜上。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "Thank you. Do you need me to write down which slide was under the lens when the problem started?",
        "chinese": "谢谢。需要我写下出问题时镜头下是哪张载玻片吗？",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Reporting a faulty microscope in a lab” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Reporting a faulty microscope in a lab” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Reporting a faulty microscope in a lab” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“报告实验室显微镜故障”的情境，再练习开场句直到自然流畅。",
      "在“报告实验室显微镜故障”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“报告实验室显微镜故障”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "academic",
    "modelDialogue": [
      {
        "speaker": "Lab assistant",
        "english": "Excuse me, the microscope at bench four will not focus on the high-power lens.",
        "chinese": "打扰一下，四号工位的显微镜在高倍镜下无法对焦。"
      },
      {
        "speaker": "Lab technician",
        "english": "Can you show me what happens when you turn the coarse focus knob?",
        "chinese": "你能给我演示一下转动粗准焦螺旋时会发生什么吗？"
      },
      {
        "speaker": "Lab assistant",
        "english": "The image goes blurry and then the lens nearly touches the slide, but it never becomes sharp.",
        "chinese": "图像变模糊，然后镜头几乎碰到载玻片，但始终不清晰。"
      },
      {
        "speaker": "Lab technician",
        "english": "That sounds like a damaged focus stop. Please put the out-of-order sign on the microscope.",
        "chinese": "听起来像是限位装置坏了。请把故障牌挂在那台显微镜上。"
      },
      {
        "speaker": "Lab assistant",
        "english": "I have already marked it on the booking sheet. Should I move my samples to bench six?",
        "chinese": "我已经在预约表上标注了。我应该把样本移到六号工位吗？"
      },
      {
        "speaker": "Lab technician",
        "english": "Yes, bench six is free until two, and I will bring you a working microscope now.",
        "chinese": "可以，六号工位两点前空着，我现在给你搬一台能用的显微镜。"
      },
      {
        "speaker": "Lab assistant",
        "english": "Thank you. Do you need me to write down which slide was under the lens when the problem started?",
        "chinese": "谢谢。需要我写下出问题时镜头下是哪张载玻片吗？"
      },
      {
        "speaker": "Lab technician",
        "english": "That would help. I will log the fault and call the supplier if the stop needs replacing.",
        "chinese": "那会有帮助。我会登记故障，如果限位装置需要更换就联系供应商。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the reporting a faulty microscope in a lab goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through reporting a faulty microscope in a lab in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to reporting a faulty microscope in a lab, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during reporting a faulty microscope in a lab."
      }
    ]
  },
  {
    "id": "m5-oral-046",
    "title": "Fixing a syncing problem on a phone",
    "titleZh": "解决手机同步问题",
    "situation": "Photos taken on your phone in Madrid are not appearing in your cloud storage, and you contact support to find out why and how to fix it.",
    "situationZh": "你在马德里用手机拍的照片没有出现在云存储里，你联系客服询问原因和解决办法。",
    "roles": [
      {
        "name": "User",
        "nameZh": "用户",
        "description": "Opens the exchange about fixing a syncing problem on a phone, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“解决手机同步问题”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Support technician",
        "nameZh": "客服技术员",
        "description": "Responds to the request about fixing a syncing problem on a phone, offers options and confirms the next step.",
        "descriptionZh": "回应关于“解决手机同步问题”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, my photos are not syncing to the cloud even though I am connected to Wi-Fi.",
        "chinese": "你好，即使我连着无线网络，照片也同步不到云端。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "Let me check your account. Are photos syncing on mobile data, or only on Wi-Fi?",
        "chinese": "我查一下你的账户。照片是在移动数据下同步，还是只在无线网络下同步？",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "The setting says only on Wi-Fi, and I was at home all morning.",
        "chinese": "设置里写的是只在无线网络下同步，而我整个上午都在家。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "Your storage is full, so the app has paused uploads since Tuesday.",
        "chinese": "你的存储空间满了，所以应用从周二起就暂停上传了。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "Could you also tell me how to turn off automatic video backup so this does not happen again?",
        "chinese": "您还能告诉我怎么关闭视频自动备份，免得再发生这种情况吗？",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Fixing a syncing problem on a phone” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Fixing a syncing problem on a phone” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Fixing a syncing problem on a phone” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“解决手机同步问题”的情境，再练习开场句直到自然流畅。",
      "在“解决手机同步问题”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“解决手机同步问题”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "technology",
    "modelDialogue": [
      {
        "speaker": "User",
        "english": "Hello, my photos are not syncing to the cloud even though I am connected to Wi-Fi.",
        "chinese": "你好，即使我连着无线网络，照片也同步不到云端。"
      },
      {
        "speaker": "Support technician",
        "english": "Let me check your account. Are photos syncing on mobile data, or only on Wi-Fi?",
        "chinese": "我查一下你的账户。照片是在移动数据下同步，还是只在无线网络下同步？"
      },
      {
        "speaker": "User",
        "english": "The setting says only on Wi-Fi, and I was at home all morning.",
        "chinese": "设置里写的是只在无线网络下同步，而我整个上午都在家。"
      },
      {
        "speaker": "Support technician",
        "english": "Your storage is full, so the app has paused uploads since Tuesday.",
        "chinese": "你的存储空间满了，所以应用从周二起就暂停上传了。"
      },
      {
        "speaker": "User",
        "english": "I did not realize that. If I delete some old videos, will the missing photos upload automatically?",
        "chinese": "我没意识到。如果我删掉一些旧视频，缺失的照片会自动上传吗？"
      },
      {
        "speaker": "Support technician",
        "english": "Yes, once you free about five gigabytes, the paused items should resume within a few minutes.",
        "chinese": "会的，一旦你腾出大约五GB空间，暂停的项目应该在几分钟内恢复上传。"
      },
      {
        "speaker": "User",
        "english": "Could you also tell me how to turn off automatic video backup so this does not happen again?",
        "chinese": "您还能告诉我怎么关闭视频自动备份，免得再发生这种情况吗？"
      },
      {
        "speaker": "Support technician",
        "english": "Open settings, choose backup, and switch off videos only. I will stay on the line until you see the green tick.",
        "chinese": "打开设置，选择备份，只关闭视频。我会一直在线，直到你看到绿色对勾。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the fixing a syncing problem on a phone goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through fixing a syncing problem on a phone in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to fixing a syncing problem on a phone, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during fixing a syncing problem on a phone."
      }
    ]
  },
  {
    "id": "m5-oral-047",
    "title": "Setting up two-factor authentication at work",
    "titleZh": "设置工作双重验证",
    "situation": "Your company in Helsinki is requiring two-factor authentication for email, and you call IT support because you are unsure which option works best on your phone.",
    "situationZh": "你所在的赫尔辛基公司要求邮箱使用双重验证，你打电话给IT支持，因为不确定哪种方式最适合你的手机。",
    "roles": [
      {
        "name": "Employee",
        "nameZh": "员工",
        "description": "Opens the exchange about setting up two-factor authentication at work, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“设置工作双重验证”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "IT support",
        "nameZh": "IT支持人员",
        "description": "Responds to the request about setting up two-factor authentication at work, offers options and confirms the next step.",
        "descriptionZh": "回应关于“设置工作双重验证”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hi, I received an email saying I must set up two-factor authentication for my work account.",
        "chinese": "你好，我收到一封邮件，说我必须给工作账户设置双重验证。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "That is right. You can use a code by text message or an authenticator app on your phone.",
        "chinese": "是的。你可以用短信验证码，或者在手机上用验证器应用。",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "I travel a lot and sometimes have no signal, so which option is more reliable?",
        "chinese": "我经常出差，有时没有信号，所以哪种方式更可靠？",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "The authenticator app works without a mobile signal, as long as your phone has the correct time.",
        "chinese": "只要手机时间准确，验证器应用没有移动信号也能用。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "Could you help me save the backup codes to my password manager?",
        "chinese": "您能帮我把备用码存到密码管理器里吗？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Setting up two-factor authentication at work” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Setting up two-factor authentication at work” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Setting up two-factor authentication at work” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“设置工作双重验证”的情境，再练习开场句直到自然流畅。",
      "在“设置工作双重验证”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“设置工作双重验证”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "technology",
    "modelDialogue": [
      {
        "speaker": "Employee",
        "english": "Hi, I received an email saying I must set up two-factor authentication for my work account.",
        "chinese": "你好，我收到一封邮件，说我必须给工作账户设置双重验证。"
      },
      {
        "speaker": "IT support",
        "english": "That is right. You can use a code by text message or an authenticator app on your phone.",
        "chinese": "是的。你可以用短信验证码，或者在手机上用验证器应用。"
      },
      {
        "speaker": "Employee",
        "english": "I travel a lot and sometimes have no signal, so which option is more reliable?",
        "chinese": "我经常出差，有时没有信号，所以哪种方式更可靠？"
      },
      {
        "speaker": "IT support",
        "english": "The authenticator app works without a mobile signal, as long as your phone has the correct time.",
        "chinese": "只要手机时间准确，验证器应用没有移动信号也能用。"
      },
      {
        "speaker": "Employee",
        "english": "I will install the app then. What happens if I lose my phone or change it next year?",
        "chinese": "那我就装这个应用。如果我丢了手机或者明年换手机怎么办？"
      },
      {
        "speaker": "IT support",
        "english": "You should generate backup codes now and keep them somewhere safe, separate from your phone.",
        "chinese": "你现在应该生成备用码，并和手机分开放在安全的地方。"
      },
      {
        "speaker": "Employee",
        "english": "Could you help me save the backup codes to my password manager?",
        "chinese": "您能帮我把备用码存到密码管理器里吗？"
      },
      {
        "speaker": "IT support",
        "english": "I cannot see your password manager, but I will guide you, and then we will test a login together.",
        "chinese": "我看不到你的密码管理器，但我可以指导你，然后我们一起测试一次登录。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the setting up two-factor authentication at work goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through setting up two-factor authentication at work in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to setting up two-factor authentication at work, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during setting up two-factor authentication at work."
      }
    ]
  },
  {
    "id": "m5-oral-048",
    "title": "Choosing a laptop for graphic design",
    "titleZh": "挑选平面设计笔记本电脑",
    "situation": "You are in an electronics shop in Seoul looking for a laptop for illustration and video editing, with a budget of about fifteen hundred euros.",
    "situationZh": "你在首尔一家电子产品商店，想找一台用于插画和视频剪辑的笔记本电脑，预算约一千五百欧元。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about choosing a laptop for graphic design, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“挑选平面设计笔记本电脑”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Sales adviser",
        "nameZh": "销售顾问",
        "description": "Responds to the request about choosing a laptop for graphic design, offers options and confirms the next step.",
        "descriptionZh": "回应关于“挑选平面设计笔记本电脑”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I need a laptop for illustration and light video editing, and my budget is around fifteen hundred euros.",
        "chinese": "你好，我需要一台用于插画和轻度视频剪辑的笔记本电脑，预算约一千五百欧元。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "Then you should prioritise a colour-accurate screen, at least sixteen gigabytes of memory and a dedicated graphics card.",
        "chinese": "那你应该优先考虑色彩准确的屏幕、至少十六GB内存和独立显卡。",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "This model on display looks good, but the screen seems smaller than my old one.",
        "chinese": "展示的这款看起来不错，但屏幕好像比我的旧电脑小。",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "It is fourteen inches, which is easier to carry, but the fifteen-inch version has a better cooling system.",
        "chinese": "这是十四英寸，更方便携带，但十五英寸版本的散热更好。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "Could I test the screen with my own colour profile on a USB stick before I decide?",
        "chinese": "决定前，我可以用U盘里的色彩配置文件测试一下屏幕吗？",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Choosing a laptop for graphic design” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Choosing a laptop for graphic design” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Choosing a laptop for graphic design” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“挑选平面设计笔记本电脑”的情境，再练习开场句直到自然流畅。",
      "在“挑选平面设计笔记本电脑”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“挑选平面设计笔记本电脑”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "technology",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Hello, I need a laptop for illustration and light video editing, and my budget is around fifteen hundred euros.",
        "chinese": "你好，我需要一台用于插画和轻度视频剪辑的笔记本电脑，预算约一千五百欧元。"
      },
      {
        "speaker": "Sales adviser",
        "english": "Then you should prioritise a colour-accurate screen, at least sixteen gigabytes of memory and a dedicated graphics card.",
        "chinese": "那你应该优先考虑色彩准确的屏幕、至少十六GB内存和独立显卡。"
      },
      {
        "speaker": "Customer",
        "english": "This model on display looks good, but the screen seems smaller than my old one.",
        "chinese": "展示的这款看起来不错，但屏幕好像比我的旧电脑小。"
      },
      {
        "speaker": "Sales adviser",
        "english": "It is fourteen inches, which is easier to carry, but the fifteen-inch version has a better cooling system.",
        "chinese": "这是十四英寸，更方便携带，但十五英寸版本的散热更好。"
      },
      {
        "speaker": "Customer",
        "english": "I mostly work at a desk, so portability is less important than a quiet fan.",
        "chinese": "我主要在家里的桌上工作，所以便携性不如风扇安静重要。"
      },
      {
        "speaker": "Sales adviser",
        "english": "Then the fifteen-inch model suits you better, and it is only sixty euros more.",
        "chinese": "那十五英寸版本更适合你，只贵六十欧元。"
      },
      {
        "speaker": "Customer",
        "english": "Could I test the screen with my own colour profile on a USB stick before I decide?",
        "chinese": "决定前，我可以用U盘里的色彩配置文件测试一下屏幕吗？"
      },
      {
        "speaker": "Sales adviser",
        "english": "Of course. I will bring the machine to the counter and check whether the pen is included.",
        "chinese": "当然可以。我把机器拿到柜台，并确认手写笔是否包含在内。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the choosing a laptop for graphic design goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through choosing a laptop for graphic design in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to choosing a laptop for graphic design, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during choosing a laptop for graphic design."
      }
    ]
  },
  {
    "id": "m5-oral-049",
    "title": "Reporting a suspicious phishing email",
    "titleZh": "举报可疑钓鱼邮件",
    "situation": "You receive an email at your bank's office in Frankfurt claiming to be from IT and asking you to confirm your password through a link; you call the security team.",
    "situationZh": "你在法兰克福一家银行的办公室收到一封邮件，声称来自IT部门，要求你通过链接确认密码；你打电话给安全团队。",
    "roles": [
      {
        "name": "Employee",
        "nameZh": "员工",
        "description": "Opens the exchange about reporting a suspicious phishing email, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“举报可疑钓鱼邮件”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "IT security officer",
        "nameZh": "IT安全专员",
        "description": "Responds to the request about reporting a suspicious phishing email, offers options and confirms the next step.",
        "descriptionZh": "回应关于“举报可疑钓鱼邮件”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "I have just received an email that looks like it is from IT, asking me to confirm my password through a link.",
        "chinese": "我刚收到一封邮件，看起来像是IT部门发的，要我通过链接确认密码。",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "Do not click the link. Can you read me the sender's full address and the subject line?",
        "chinese": "不要点链接。你能把发件人的完整地址和邮件主题读给我听吗？",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "The sender ends with bank-secure dot info, and the subject says urgent account check within two hours.",
        "chinese": "发件人地址以bank-secure点info结尾，主题说要在两小时内紧急检查账户。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "That domain is not ours. Forward the message to the security mailbox and then delete it from your inbox.",
        "chinese": "那个域名不是我们的。请把邮件转发到安全邮箱，然后从收件箱删除。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "Should I change my password anyway, just to be safe?",
        "chinese": "为了保险起见，我还是改一下密码吗？",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Reporting a suspicious phishing email” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Reporting a suspicious phishing email” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Reporting a suspicious phishing email” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“举报可疑钓鱼邮件”的情境，再练习开场句直到自然流畅。",
      "在“举报可疑钓鱼邮件”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“举报可疑钓鱼邮件”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "advanced",
    "category": "technology",
    "modelDialogue": [
      {
        "speaker": "Employee",
        "english": "I have just received an email that looks like it is from IT, asking me to confirm my password through a link.",
        "chinese": "我刚收到一封邮件，看起来像是IT部门发的，要我通过链接确认密码。"
      },
      {
        "speaker": "IT security officer",
        "english": "Do not click the link. Can you read me the sender's full address and the subject line?",
        "chinese": "不要点链接。你能把发件人的完整地址和邮件主题读给我听吗？"
      },
      {
        "speaker": "Employee",
        "english": "The sender ends with bank-secure dot info, and the subject says urgent account check within two hours.",
        "chinese": "发件人地址以bank-secure点info结尾，主题说要在两小时内紧急检查账户。"
      },
      {
        "speaker": "IT security officer",
        "english": "That domain is not ours. Forward the message to the security mailbox and then delete it from your inbox.",
        "chinese": "那个域名不是我们的。请把邮件转发到安全邮箱，然后从收件箱删除。"
      },
      {
        "speaker": "Employee",
        "english": "I have not clicked anything, but the email shows my full name and department. How did they know?",
        "chinese": "我什么都没点，但邮件显示了我的全名和部门。他们怎么知道的？"
      },
      {
        "speaker": "IT security officer",
        "english": "Such details are often available from old mailing lists or professional profiles, so do not assume the sender is internal.",
        "chinese": "这些信息往往能从旧邮件列表或职业档案上找到，所以不要因为对方知道信息就认为是内部人员。"
      },
      {
        "speaker": "Employee",
        "english": "Should I change my password anyway, just to be safe?",
        "chinese": "为了保险起见，我还是改一下密码吗？"
      },
      {
        "speaker": "IT security officer",
        "english": "Yes, change it from your work computer and tell me if anyone else in your team received the same message.",
        "chinese": "是的，请用工作电脑修改密码，并告诉我你团队里是否还有别人收到同样的邮件。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the reporting a suspicious phishing email goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through reporting a suspicious phishing email in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to reporting a suspicious phishing email, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during reporting a suspicious phishing email."
      }
    ]
  },
  {
    "id": "m5-oral-050",
    "title": "Fixing smart home lighting",
    "titleZh": "解决智能家居灯控故障",
    "situation": "Your smart living-room lights in Amsterdam will not respond to the app or the wall switch, and you call the help line to get them working again.",
    "situationZh": "你在阿姆斯特丹的客厅智能灯既不响应应用也不响应墙壁开关，你打服务热线想让它们恢复正常。",
    "roles": [
      {
        "name": "Homeowner",
        "nameZh": "房主",
        "description": "Opens the exchange about fixing smart home lighting, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“解决智能家居灯控故障”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Support agent",
        "nameZh": "客服人员",
        "description": "Responds to the request about fixing smart home lighting, offers options and confirms the next step.",
        "descriptionZh": "回应关于“解决智能家居灯控故障”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, none of my living-room smart lights respond to the app or the wall switch.",
        "chinese": "你好，我客厅的智能灯都不响应应用和墙壁开关。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "Let us start with the bridge. Is the small light on the bridge box steady or flashing?",
        "chinese": "我们先从桥接器开始。桥接器盒子上的小灯是常亮还是闪烁？",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "It is flashing blue, and I unplugged it twice this morning.",
        "chinese": "它闪蓝灯，我今天早上拔插了两次。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "Flashing blue means it has lost the network. Please check that the cable from the bridge to your router is fully in.",
        "chinese": "闪蓝灯表示它断网了。请检查桥接器连接路由器的网线是否插紧。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "The app works again, but one lamp by the window still shows as offline.",
        "chinese": "应用又好了，但窗边那盏灯仍显示离线。",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Fixing smart home lighting” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Fixing smart home lighting” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Fixing smart home lighting” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“解决智能家居灯控故障”的情境，再练习开场句直到自然流畅。",
      "在“解决智能家居灯控故障”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“解决智能家居灯控故障”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "technology",
    "modelDialogue": [
      {
        "speaker": "Homeowner",
        "english": "Hello, none of my living-room smart lights respond to the app or the wall switch.",
        "chinese": "你好，我客厅的智能灯都不响应应用和墙壁开关。"
      },
      {
        "speaker": "Support agent",
        "english": "Let us start with the bridge. Is the small light on the bridge box steady or flashing?",
        "chinese": "我们先从桥接器开始。桥接器盒子上的小灯是常亮还是闪烁？"
      },
      {
        "speaker": "Homeowner",
        "english": "It is flashing blue, and I unplugged it twice this morning.",
        "chinese": "它闪蓝灯，我今天早上拔插了两次。"
      },
      {
        "speaker": "Support agent",
        "english": "Flashing blue means it has lost the network. Please check that the cable from the bridge to your router is fully in.",
        "chinese": "闪蓝灯表示它断网了。请检查桥接器连接路由器的网线是否插紧。"
      },
      {
        "speaker": "Homeowner",
        "english": "The cable was loose after I moved the shelf. I have pushed it in and the light is solid blue now.",
        "chinese": "我挪架子后网线松了。我插紧了，现在灯是常蓝了。"
      },
      {
        "speaker": "Support agent",
        "english": "Good. Give the app a minute to find the bridge, then try the wall switch.",
        "chinese": "好。给应用一分钟搜索桥接器，然后试试墙壁开关。"
      },
      {
        "speaker": "Homeowner",
        "english": "The app works again, but one lamp by the window still shows as offline.",
        "chinese": "应用又好了，但窗边那盏灯仍显示离线。"
      },
      {
        "speaker": "Support agent",
        "english": "Switch that lamp off for ten seconds and back on, and it should reconnect within a minute.",
        "chinese": "把那盏灯关掉十秒再打开，它应该能在一分钟内重新连接。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the fixing smart home lighting goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through fixing smart home lighting in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to fixing smart home lighting, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during fixing smart home lighting."
      }
    ]
  },
  {
    "id": "m5-oral-051",
    "title": "Checking baggage allowance on a budget airline",
    "titleZh": "确认廉价航空行李额度",
    "situation": "You are at the check-in desk at Gatwick with a cabin bag that looks too large, and you ask the agent about the allowance and prices before you fly to Faro.",
    "situationZh": "你在盖特威克机场值机柜台，随身行李看起来超尺寸，你向职员询问飞往法鲁的行李额度和价格。",
    "roles": [
      {
        "name": "Traveller",
        "nameZh": "旅客",
        "description": "Opens the exchange about checking baggage allowance on a budget airline, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“确认廉价航空行李额度”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Check-in agent",
        "nameZh": "值机职员",
        "description": "Responds to the request about checking baggage allowance on a budget airline, offers options and confirms the next step.",
        "descriptionZh": "回应关于“确认廉价航空行李额度”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I am flying to Faro today. Is this cabin bag within the size limit?",
        "chinese": "你好，我今天飞往法鲁。这个随身包在尺寸限制内吗？",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "It is a little too tall. The limit is fifty-five by forty by twenty centimetres.",
        "chinese": "它稍微高了一点。限制是五十五乘四十乘二十厘米。",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "I did not bring a tape measure. What happens if I take it to the gate?",
        "chinese": "我没带卷尺。如果我把它带到登机口会怎样？",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "The gate staff would charge forty euros to put it in the hold, so it is cheaper to check it here.",
        "chinese": "登机口工作人员会收四十欧元把它放进货舱，所以在这里托运更便宜。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "Here you are. Could I also keep my laptop in a small backpack and take that on board?",
        "chinese": "给您。我还能把笔记本电脑放在一个小背包里带上飞机吗？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Checking baggage allowance on a budget airline” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Checking baggage allowance on a budget airline” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Checking baggage allowance on a budget airline” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“确认廉价航空行李额度”的情境，再练习开场句直到自然流畅。",
      "在“确认廉价航空行李额度”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“确认廉价航空行李额度”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "travel",
    "modelDialogue": [
      {
        "speaker": "Traveller",
        "english": "Hello, I am flying to Faro today. Is this cabin bag within the size limit?",
        "chinese": "你好，我今天飞往法鲁。这个随身包在尺寸限制内吗？"
      },
      {
        "speaker": "Check-in agent",
        "english": "It is a little too tall. The limit is fifty-five by forty by twenty centimetres.",
        "chinese": "它稍微高了一点。限制是五十五乘四十乘二十厘米。"
      },
      {
        "speaker": "Traveller",
        "english": "I did not bring a tape measure. What happens if I take it to the gate?",
        "chinese": "我没带卷尺。如果我把它带到登机口会怎样？"
      },
      {
        "speaker": "Check-in agent",
        "english": "The gate staff would charge forty euros to put it in the hold, so it is cheaper to check it here.",
        "chinese": "登机口工作人员会收四十欧元把它放进货舱，所以在这里托运更便宜。"
      },
      {
        "speaker": "Traveller",
        "english": "How much is it to check it now, and will it arrive in Faro with me?",
        "chinese": "现在托运多少钱，它会和我一起到法鲁吗？"
      },
      {
        "speaker": "Check-in agent",
        "english": "It is twenty-two euros, and yes, it goes on the same flight. Please put it on the belt.",
        "chinese": "二十二欧元，会的，它随同一航班走。请把它放到传送带上。"
      },
      {
        "speaker": "Traveller",
        "english": "Here you are. Could I also keep my laptop in a small backpack and take that on board?",
        "chinese": "给您。我还能把笔记本电脑放在一个小背包里带上飞机吗？"
      },
      {
        "speaker": "Check-in agent",
        "english": "Yes, a laptop bag is allowed, as long as it fits under the seat in front of you.",
        "chinese": "可以，只要笔记本包能放在你前面的座位下就行。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the checking baggage allowance on a budget airline goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through checking baggage allowance on a budget airline in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to checking baggage allowance on a budget airline, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during checking baggage allowance on a budget airline."
      }
    ]
  },
  {
    "id": "m5-oral-052",
    "title": "Booking a sleeper train compartment",
    "titleZh": "预订卧铺列车包厢",
    "situation": "You are at a station in Zurich and want a sleeper compartment to Vienna for two adults who prefer a private room with a washbasin.",
    "situationZh": "你在苏黎世一个车站，想为两位成人订去维也纳的卧铺包厢，你们更想要带洗手池的私人包厢。",
    "roles": [
      {
        "name": "Passenger",
        "nameZh": "乘客",
        "description": "Opens the exchange about booking a sleeper train compartment, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“预订卧铺列车包厢”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Ticket clerk",
        "nameZh": "售票员",
        "description": "Responds to the request about booking a sleeper train compartment, offers options and confirms the next step.",
        "descriptionZh": "回应关于“预订卧铺列车包厢”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Good evening. I would like to book a sleeper to Vienna for two adults tomorrow night.",
        "chinese": "晚上好。我想订明晚去维也纳的卧铺票，两位成人。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "We have a two-berth compartment with a washbasin, or a three-berth couchette if you want to pay less.",
        "chinese": "我们有一个带洗手池的双人包厢，或者更便宜的三层铺位。",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "The two-berth compartment sounds more comfortable. Does the price include breakfast?",
        "chinese": "双人包厢听起来更舒服。价格包含早餐吗？",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "A simple breakfast is included and served in your compartment from six thirty.",
        "chinese": "包含一份简单早餐，六点半起会送到您的包厢。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "We will take the two-berth. Could you book us a lower and an upper berth next to each other?",
        "chinese": "我们要双人包厢。您能给我们订相邻的下铺和上铺吗？",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Booking a sleeper train compartment” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Booking a sleeper train compartment” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Booking a sleeper train compartment” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“预订卧铺列车包厢”的情境，再练习开场句直到自然流畅。",
      "在“预订卧铺列车包厢”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“预订卧铺列车包厢”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "travel",
    "modelDialogue": [
      {
        "speaker": "Passenger",
        "english": "Good evening. I would like to book a sleeper to Vienna for two adults tomorrow night.",
        "chinese": "晚上好。我想订明晚去维也纳的卧铺票，两位成人。"
      },
      {
        "speaker": "Ticket clerk",
        "english": "We have a two-berth compartment with a washbasin, or a three-berth couchette if you want to pay less.",
        "chinese": "我们有一个带洗手池的双人包厢，或者更便宜的三层铺位。"
      },
      {
        "speaker": "Passenger",
        "english": "The two-berth compartment sounds more comfortable. Does the price include breakfast?",
        "chinese": "双人包厢听起来更舒服。价格包含早餐吗？"
      },
      {
        "speaker": "Ticket clerk",
        "english": "A simple breakfast is included and served in your compartment from six thirty.",
        "chinese": "包含一份简单早餐，六点半起会送到您的包厢。"
      },
      {
        "speaker": "Passenger",
        "english": "That is good. Is there a shower on the carriage, or only at the end of the corridor?",
        "chinese": "那不错。车厢里有淋浴吗，还是只在走廊尽头？"
      },
      {
        "speaker": "Ticket clerk",
        "english": "There is one hot shower at the end of each sleeping carriage, and it is free for sleeper passengers.",
        "chinese": "每节卧铺车厢尽头有一个热水淋浴间，卧铺乘客免费使用。"
      },
      {
        "speaker": "Passenger",
        "english": "We will take the two-berth. Could you book us a lower and an upper berth next to each other?",
        "chinese": "我们要双人包厢。您能给我们订相邻的下铺和上铺吗？"
      },
      {
        "speaker": "Ticket clerk",
        "english": "They are already paired in the same compartment. I will print your tickets and the breakfast choice form.",
        "chinese": "它们在同一个包厢里本来就是配对的。我给您打印车票和早餐选择单。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the booking a sleeper train compartment goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through booking a sleeper train compartment in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to booking a sleeper train compartment, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during booking a sleeper train compartment."
      }
    ]
  },
  {
    "id": "m5-oral-053",
    "title": "Claiming compensation for a broken suitcase",
    "titleZh": "就损坏的行李箱索赔",
    "situation": "Your suitcase arrived in Montreal with a cracked shell and a broken wheel, and you go to the airline baggage desk to make a damage report and ask about compensation.",
    "situationZh": "你的行李箱到蒙特利尔时外壳开裂、轮子损坏，你去航空公司行李柜台做损坏登记并询问赔偿。",
    "roles": [
      {
        "name": "Passenger",
        "nameZh": "乘客",
        "description": "Opens the exchange about claiming compensation for a broken suitcase, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“就损坏的行李箱索赔”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Airline claims agent",
        "nameZh": "航空理赔专员",
        "description": "Responds to the request about claiming compensation for a broken suitcase, offers options and confirms the next step.",
        "descriptionZh": "回应关于“就损坏的行李箱索赔”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Excuse me, my suitcase came off the flight from Lisbon with a cracked shell and one missing wheel.",
        "chinese": "打扰一下，我的行李箱从里斯本那趟航班卸下来时外壳开裂，还少了一个轮子。",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "I am sorry to see that. Did you report it before leaving the baggage hall?",
        "chinese": "看到这样很抱歉。您是在离开行李提取大厅前报的吗？",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "Yes, I noticed it straight away and spoke to the desk by belt three before I left.",
        "chinese": "是的，我马上注意到了，离开前跟三号转盘旁的柜台说了。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "Good, because damage must be reported within seven days. Please fill in this form and attach your baggage tag.",
        "chinese": "好，因为损坏必须在七天内申报。请填写这张表并附上行李牌。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "I would prefer a cash payment, because the nearest repair shop is an hour from my hotel.",
        "chinese": "我更希望现金赔付，因为最近的维修店离我住的酒店有一小时车程。",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Claiming compensation for a broken suitcase” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Claiming compensation for a broken suitcase” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Claiming compensation for a broken suitcase” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“就损坏的行李箱索赔”的情境，再练习开场句直到自然流畅。",
      "在“就损坏的行李箱索赔”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“就损坏的行李箱索赔”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "advanced",
    "category": "travel",
    "modelDialogue": [
      {
        "speaker": "Passenger",
        "english": "Excuse me, my suitcase came off the flight from Lisbon with a cracked shell and one missing wheel.",
        "chinese": "打扰一下，我的行李箱从里斯本那趟航班卸下来时外壳开裂，还少了一个轮子。"
      },
      {
        "speaker": "Airline claims agent",
        "english": "I am sorry to see that. Did you report it before leaving the baggage hall?",
        "chinese": "看到这样很抱歉。您是在离开行李提取大厅前报的吗？"
      },
      {
        "speaker": "Passenger",
        "english": "Yes, I noticed it straight away and spoke to the desk by belt three before I left.",
        "chinese": "是的，我马上注意到了，离开前跟三号转盘旁的柜台说了。"
      },
      {
        "speaker": "Airline claims agent",
        "english": "Good, because damage must be reported within seven days. Please fill in this form and attach your baggage tag.",
        "chinese": "好，因为损坏必须在七天内申报。请填写这张表并附上行李牌。"
      },
      {
        "speaker": "Passenger",
        "english": "I have the tag here. The suitcase cost two hundred and forty euros eighteen months ago, and it is now unusable.",
        "chinese": "行李牌在这里。箱子十八个月前花二百四十欧元买的，现在已经不能用了。"
      },
      {
        "speaker": "Airline claims agent",
        "english": "We can offer a repair, a replacement or a cash payment based on its age and condition.",
        "chinese": "我们可以提供维修、更换，或根据箱子的使用年限和状况现金赔付。"
      },
      {
        "speaker": "Passenger",
        "english": "I would prefer a cash payment, because the nearest repair shop is an hour from my hotel.",
        "chinese": "我更希望现金赔付，因为最近的维修店离我住的酒店有一小时车程。"
      },
      {
        "speaker": "Airline claims agent",
        "english": "I will record that choice. Keep this reference number, and the claims team will reply within ten working days.",
        "chinese": "我会记下您的选择。请保留这个参考编号，理赔团队会在十个工作日内回复。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the claiming compensation for a broken suitcase goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through claiming compensation for a broken suitcase in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to claiming compensation for a broken suitcase, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during claiming compensation for a broken suitcase."
      }
    ]
  },
  {
    "id": "m5-oral-054",
    "title": "Reserving a camping pitch by a lake",
    "titleZh": "预订湖边露营位",
    "situation": "You arrive at a campsite near Lake Bled with a small tent and a dog, and you ask the manager whether a pitch near the lake is free for three nights and whether dogs are welcome.",
    "situationZh": "你带着小帐篷和一只狗来到布莱德湖附近一处露营地，问经理湖边营位是否空着三晚，以及是否允许带狗。",
    "roles": [
      {
        "name": "Camper",
        "nameZh": "露营者",
        "description": "Opens the exchange about reserving a camping pitch by a lake, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“预订湖边露营位”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Campsite manager",
        "nameZh": "营地管理员",
        "description": "Responds to the request about reserving a camping pitch by a lake, offers options and confirms the next step.",
        "descriptionZh": "回应关于“预订湖边露营位”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, do you have a pitch for a small tent and a dog for three nights?",
        "chinese": "你好，你们有可以带一只狗、搭小帐篷、住三晚的营位吗？",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "We do, but the lakeside row is quieter and dogs must stay on a lead there.",
        "chinese": "有的，但临湖那排更安静，而且狗在那里必须拴绳。",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "That is fine. My dog is old and sleeps most of the day. How much is it per night?",
        "chinese": "好的。我的狗年纪大了，白天大多在睡觉。每晚多少钱？",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "Twenty-eight euros a night for the pitch, one euro for the dog, and showers are included.",
        "chinese": "营位每晚二十八欧元，狗一欧元，淋浴包含在内。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "Could we have pitch four, then? We need to charge a phone and a small camping light.",
        "chinese": "那我们可以要四号营位吗？我们需要给手机和一个小露营灯充电。",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Reserving a camping pitch by a lake” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Reserving a camping pitch by a lake” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Reserving a camping pitch by a lake” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“预订湖边露营位”的情境，再练习开场句直到自然流畅。",
      "在“预订湖边露营位”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“预订湖边露营位”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "travel",
    "modelDialogue": [
      {
        "speaker": "Camper",
        "english": "Hello, do you have a pitch for a small tent and a dog for three nights?",
        "chinese": "你好，你们有可以带一只狗、搭小帐篷、住三晚的营位吗？"
      },
      {
        "speaker": "Campsite manager",
        "english": "We do, but the lakeside row is quieter and dogs must stay on a lead there.",
        "chinese": "有的，但临湖那排更安静，而且狗在那里必须拴绳。"
      },
      {
        "speaker": "Camper",
        "english": "That is fine. My dog is old and sleeps most of the day. How much is it per night?",
        "chinese": "好的。我的狗年纪大了，白天大多在睡觉。每晚多少钱？"
      },
      {
        "speaker": "Campsite manager",
        "english": "Twenty-eight euros a night for the pitch, one euro for the dog, and showers are included.",
        "chinese": "营位每晚二十八欧元，狗一欧元，淋浴包含在内。"
      },
      {
        "speaker": "Camper",
        "english": "Is there a tap and electricity point near the lakeside pitches?",
        "chinese": "临湖营位附近有水龙头和电源吗？"
      },
      {
        "speaker": "Campsite manager",
        "english": "There is a tap between pitches four and five, and electricity is available on the first three pitches only.",
        "chinese": "四号和五号营位之间有个水龙头，只有前三个营位有电。"
      },
      {
        "speaker": "Camper",
        "english": "Could we have pitch four, then? We need to charge a phone and a small camping light.",
        "chinese": "那我们可以要四号营位吗？我们需要给手机和一个小露营灯充电。"
      },
      {
        "speaker": "Campsite manager",
        "english": "Pitch four is free. Here is a map of the site and a card for the shower block.",
        "chinese": "四号营位空着。这是营地地图和淋浴间门卡。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the reserving a camping pitch by a lake goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through reserving a camping pitch by a lake in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to reserving a camping pitch by a lake, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during reserving a camping pitch by a lake."
      }
    ]
  },
  {
    "id": "m5-oral-055",
    "title": "Cancelling a gym membership",
    "titleZh": "取消健身房会员",
    "situation": "You are moving from Manchester to Bristol next month and visit your gym to cancel your monthly membership and ask about the notice period and any final payment.",
    "situationZh": "你下个月要从曼彻斯特搬到布里斯托，你去健身房取消月度会员，并询问通知期和最后一笔付款。",
    "roles": [
      {
        "name": "Member",
        "nameZh": "会员",
        "description": "Opens the exchange about cancelling a gym membership, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“取消健身房会员”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Gym adviser",
        "nameZh": "健身房顾问",
        "description": "Responds to the request about cancelling a gym membership, offers options and confirms the next step.",
        "descriptionZh": "回应关于“取消健身房会员”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I am moving to Bristol next month, so I would like to cancel my gym membership.",
        "chinese": "你好，我下个月要搬到布里斯托，所以想取消健身房会员。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "I can help with that. Your contract requires thirty days' notice, so the earliest end date is the fourteenth.",
        "chinese": "我可以帮您办理。您的合同要求提前三十天通知，所以最早结束日期是十四号。",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "The fourteenth is fine. Will I be charged for next month as well?",
        "chinese": "十四号可以。下个月还会扣我的钱吗？",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "You will pay one more monthly fee on the first, which covers the notice period, and then no more.",
        "chinese": "一号会再扣一次月费，覆盖通知期，之后就不再扣款。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "I will. Could you email me a written confirmation that the membership ends on the fourteenth?",
        "chinese": "我会的。您能给我发一封书面确认，写明会员资格十四号终止吗？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Cancelling a gym membership” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Cancelling a gym membership” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Cancelling a gym membership” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“取消健身房会员”的情境，再练习开场句直到自然流畅。",
      "在“取消健身房会员”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“取消健身房会员”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "service",
    "modelDialogue": [
      {
        "speaker": "Member",
        "english": "Hello, I am moving to Bristol next month, so I would like to cancel my gym membership.",
        "chinese": "你好，我下个月要搬到布里斯托，所以想取消健身房会员。"
      },
      {
        "speaker": "Gym adviser",
        "english": "I can help with that. Your contract requires thirty days' notice, so the earliest end date is the fourteenth.",
        "chinese": "我可以帮您办理。您的合同要求提前三十天通知，所以最早结束日期是十四号。"
      },
      {
        "speaker": "Member",
        "english": "The fourteenth is fine. Will I be charged for next month as well?",
        "chinese": "十四号可以。下个月还会扣我的钱吗？"
      },
      {
        "speaker": "Gym adviser",
        "english": "You will pay one more monthly fee on the first, which covers the notice period, and then no more.",
        "chinese": "一号会再扣一次月费，覆盖通知期，之后就不再扣款。"
      },
      {
        "speaker": "Member",
        "english": "Understood. Can I still use the pool until the fourteenth?",
        "chinese": "明白了。十四号前我还能用泳池吗？"
      },
      {
        "speaker": "Gym adviser",
        "english": "Yes, your card works until the end of the notice period. Please bring it with you if you visit.",
        "chinese": "可以，您的卡在通知期结束前都能用。来的时候请带上。"
      },
      {
        "speaker": "Member",
        "english": "I will. Could you email me a written confirmation that the membership ends on the fourteenth?",
        "chinese": "我会的。您能给我发一封书面确认，写明会员资格十四号终止吗？"
      },
      {
        "speaker": "Gym adviser",
        "english": "I will send it now, and I will also cancel your locker rental from the same date.",
        "chinese": "我现在就发，同时从同一天起取消您的储物柜租用。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the cancelling a gym membership goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through cancelling a gym membership in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to cancelling a gym membership, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during cancelling a gym membership."
      }
    ]
  },
  {
    "id": "m5-oral-056",
    "title": "Choosing a mobile phone contract",
    "titleZh": "挑选手机套餐",
    "situation": "Your phone contract in Dublin ends next week, and you go into a shop to compare a monthly plan with buying a phone outright and choose one that covers calls to your family abroad.",
    "situationZh": "你在都柏林的手机合约下周到期，你去店里比较月付套餐和直接买断手机，想选一个包含打给国外家人通话的方案。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about choosing a mobile phone contract, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“挑选手机套餐”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Shop assistant",
        "nameZh": "店员",
        "description": "Responds to the request about choosing a mobile phone contract, offers options and confirms the next step.",
        "descriptionZh": "回应关于“挑选手机套餐”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, my contract ends next week. Could you explain the difference between these two plans?",
        "chinese": "你好，我的合约下周到期。您能解释一下这两个套餐的区别吗？",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "This one includes a new phone and twenty gigabytes, while the cheaper one is only the SIM card.",
        "chinese": "这个包含一部新手机和二十GB流量，便宜的那个只含SIM卡。",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "I already have a phone that works well, so I probably only need a SIM plan.",
        "chinese": "我已经有一部好用的手机，所以大概只需要SIM卡套餐。",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "Then the SIM plan at fifteen euros a month gives you thirty gigabytes and unlimited calls in Ireland.",
        "chinese": "那每月十五欧元的SIM套餐给你三十GB流量和爱尔兰境内无限通话。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "Five hundred minutes should be plenty. Can I keep my current number and switch today?",
        "chinese": "五百分锺应该足够了。我能保留现在的号码并且今天就转过来吗？",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Choosing a mobile phone contract” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Choosing a mobile phone contract” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Choosing a mobile phone contract” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“挑选手机套餐”的情境，再练习开场句直到自然流畅。",
      "在“挑选手机套餐”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“挑选手机套餐”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "service",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Hello, my contract ends next week. Could you explain the difference between these two plans?",
        "chinese": "你好，我的合约下周到期。您能解释一下这两个套餐的区别吗？"
      },
      {
        "speaker": "Shop assistant",
        "english": "This one includes a new phone and twenty gigabytes, while the cheaper one is only the SIM card.",
        "chinese": "这个包含一部新手机和二十GB流量，便宜的那个只含SIM卡。"
      },
      {
        "speaker": "Customer",
        "english": "I already have a phone that works well, so I probably only need a SIM plan.",
        "chinese": "我已经有一部好用的手机，所以大概只需要SIM卡套餐。"
      },
      {
        "speaker": "Shop assistant",
        "english": "Then the SIM plan at fifteen euros a month gives you thirty gigabytes and unlimited calls in Ireland.",
        "chinese": "那每月十五欧元的SIM套餐给你三十GB流量和爱尔兰境内无限通话。"
      },
      {
        "speaker": "Customer",
        "english": "Does it include calls to Poland, where my parents live, or is that extra?",
        "chinese": "它包含打给住在波兰的父母的电话吗，还是要额外收费？"
      },
      {
        "speaker": "Shop assistant",
        "english": "It comes with five hundred international minutes, and you can add more for five euros.",
        "chinese": "它含五百分锺国际通话，还可以再加五欧元买更多。"
      },
      {
        "speaker": "Customer",
        "english": "Five hundred minutes should be plenty. Can I keep my current number and switch today?",
        "chinese": "五百分锺应该足够了。我能保留现在的号码并且今天就转过来吗？"
      },
      {
        "speaker": "Shop assistant",
        "english": "Yes, I will give you a transfer code and your old SIM will stop working within two hours.",
        "chinese": "可以，我给您一个携号转网码，旧SIM卡会在两小时内停用。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the choosing a mobile phone contract goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through choosing a mobile phone contract in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to choosing a mobile phone contract, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during choosing a mobile phone contract."
      }
    ]
  },
  {
    "id": "m5-oral-057",
    "title": "Requesting a plumber for a leaking tap",
    "titleZh": "预约水管工修漏水龙头",
    "situation": "The kitchen tap in your flat in Vienna has been dripping for three days and the cabinet underneath is getting damp, so you call the property management company's repair line.",
    "situationZh": "你维也纳公寓的厨房水龙头已经滴了三天，下面柜子开始受潮，你打电话给物业管理公司的维修热线。",
    "roles": [
      {
        "name": "Tenant",
        "nameZh": "租客",
        "description": "Opens the exchange about requesting a plumber for a leaking tap, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“预约水管工修漏水龙头”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Repair dispatcher",
        "nameZh": "维修调度员",
        "description": "Responds to the request about requesting a plumber for a leaking tap, offers options and confirms the next step.",
        "descriptionZh": "回应关于“预约水管工修漏水龙头”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, the kitchen tap in my flat has been dripping for three days and the cupboard is damp.",
        "chinese": "你好，我公寓的厨房水龙头滴了三天，柜子已经受潮了。",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "Is the water collecting in the cupboard, or is it only a slow drip from the spout?",
        "chinese": "水是积在柜子里，还是只是出水口慢慢滴水？",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "It is coming from the base of the tap and there is a small puddle under the sink now.",
        "chinese": "水是从水龙头底部渗出来的，现在水槽下面有一小滩水。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "Please put a bucket underneath and turn off the valve under the sink if you can find it.",
        "chinese": "请在水槽下放个桶，如果你能找到水槽下的阀门，就把它关掉。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "Tomorrow between eight and ten is better. Will there be a charge for the visit?",
        "chinese": "明天八点到十点更合适。上门要收费吗？",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Requesting a plumber for a leaking tap” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Requesting a plumber for a leaking tap” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Requesting a plumber for a leaking tap” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“预约水管工修漏水龙头”的情境，再练习开场句直到自然流畅。",
      "在“预约水管工修漏水龙头”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“预约水管工修漏水龙头”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "service",
    "modelDialogue": [
      {
        "speaker": "Tenant",
        "english": "Hello, the kitchen tap in my flat has been dripping for three days and the cupboard is damp.",
        "chinese": "你好，我公寓的厨房水龙头滴了三天，柜子已经受潮了。"
      },
      {
        "speaker": "Repair dispatcher",
        "english": "Is the water collecting in the cupboard, or is it only a slow drip from the spout?",
        "chinese": "水是积在柜子里，还是只是出水口慢慢滴水？"
      },
      {
        "speaker": "Tenant",
        "english": "It is coming from the base of the tap and there is a small puddle under the sink now.",
        "chinese": "水是从水龙头底部渗出来的，现在水槽下面有一小滩水。"
      },
      {
        "speaker": "Repair dispatcher",
        "english": "Please put a bucket underneath and turn off the valve under the sink if you can find it.",
        "chinese": "请在水槽下放个桶，如果你能找到水槽下的阀门，就把它关掉。"
      },
      {
        "speaker": "Tenant",
        "english": "I have turned the valve, but the pipe behind the cupboard still feels wet. When can someone come?",
        "chinese": "我关了阀门，但柜子后面的管子摸起来还是湿的。什么时候有人能来？"
      },
      {
        "speaker": "Repair dispatcher",
        "english": "We can send a plumber tomorrow between eight and ten, or this afternoon after four.",
        "chinese": "我们明天八点到十点可以派水管工，或者今天下午四点以后。"
      },
      {
        "speaker": "Tenant",
        "english": "Tomorrow between eight and ten is better. Will there be a charge for the visit?",
        "chinese": "明天八点到十点更合适。上门要收费吗？"
      },
      {
        "speaker": "Repair dispatcher",
        "english": "There is no call-out fee for tenants, but please clear the cupboard so he can reach the pipe.",
        "chinese": "租客无需上门费，但请把柜子清空，方便他接触水管。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the requesting a plumber for a leaking tap goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through requesting a plumber for a leaking tap in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to requesting a plumber for a leaking tap, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during requesting a plumber for a leaking tap."
      }
    ]
  },
  {
    "id": "m5-oral-058",
    "title": "Complaining about a haircut",
    "titleZh": "投诉发型剪坏",
    "situation": "You asked for a shoulder-length trim at a salon in Copenhagen, but the stylist cut your hair above your ears; you speak to the manager politely and ask for a fix or a refund.",
    "situationZh": "你在哥本哈根一家美发店要求修剪到齐肩长度，但发型师把你的头发剪到耳朵以上；你礼貌地与经理沟通，要求补救或退款。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about complaining about a haircut, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“投诉发型剪坏”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Salon manager",
        "nameZh": "美发店经理",
        "description": "Responds to the request about complaining about a haircut, offers options and confirms the next step.",
        "descriptionZh": "回应关于“投诉发型剪坏”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Excuse me, I asked for a shoulder-length trim this afternoon, but my hair is now above my ears.",
        "chinese": "打扰一下，我今天下午要求修剪到齐肩长度，但现在头发在耳朵以上。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "I am sorry to hear that. Who cut your hair, and do you have your receipt?",
        "chinese": "很遗憾听到这件事。是哪位发型师剪的，您有收据吗？",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "Her name is on the receipt, and I showed her a photo of what I wanted before she started.",
        "chinese": "收据上有她的名字，开始前我还给她看了我想要的发型照片。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "I can see the photo and the result do not match. We can offer a free correction by our senior stylist, or a full refund.",
        "chinese": "我能看出照片和结果不符。我们可以安排资深发型师免费修正，或者全额退款。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "I appreciate that. Could you also note on my account that I prefer the senior stylist in future?",
        "chinese": "谢谢您的处理。您还能在我账户上注明以后优先安排资深发型师吗？",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Complaining about a haircut” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Complaining about a haircut” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Complaining about a haircut” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“投诉发型剪坏”的情境，再练习开场句直到自然流畅。",
      "在“投诉发型剪坏”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“投诉发型剪坏”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "service",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Excuse me, I asked for a shoulder-length trim this afternoon, but my hair is now above my ears.",
        "chinese": "打扰一下，我今天下午要求修剪到齐肩长度，但现在头发在耳朵以上。"
      },
      {
        "speaker": "Salon manager",
        "english": "I am sorry to hear that. Who cut your hair, and do you have your receipt?",
        "chinese": "很遗憾听到这件事。是哪位发型师剪的，您有收据吗？"
      },
      {
        "speaker": "Customer",
        "english": "Her name is on the receipt, and I showed her a photo of what I wanted before she started.",
        "chinese": "收据上有她的名字，开始前我还给她看了我想要的发型照片。"
      },
      {
        "speaker": "Salon manager",
        "english": "I can see the photo and the result do not match. We can offer a free correction by our senior stylist, or a full refund.",
        "chinese": "我能看出照片和结果不符。我们可以安排资深发型师免费修正，或者全额退款。"
      },
      {
        "speaker": "Customer",
        "english": "I do not want to cut it any shorter, so a correction might not help. Could we discuss a refund instead?",
        "chinese": "我不想再剪短了，所以修正可能没用。我们能改谈退款吗？"
      },
      {
        "speaker": "Salon manager",
        "english": "That is understandable. I can refund the cut today and also give you a free treatment next week.",
        "chinese": "可以理解。我今天就可以退还剪发费用，并送您下周一次免费护理。"
      },
      {
        "speaker": "Customer",
        "english": "I appreciate that. Could you also note on my account that I prefer the senior stylist in future?",
        "chinese": "谢谢您的处理。您还能在我账户上注明以后优先安排资深发型师吗？"
      },
      {
        "speaker": "Salon manager",
        "english": "I will add the note now. Your refund should appear on your card within three working days.",
        "chinese": "我现在就加上备注。退款会在三个工作日内退到您的卡上。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the complaining about a haircut goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through complaining about a haircut in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to complaining about a haircut, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during complaining about a haircut."
      }
    ]
  },
  {
    "id": "m5-oral-059",
    "title": "Booking physiotherapy for a sports injury",
    "titleZh": "预约运动损伤理疗",
    "situation": "You hurt your knee playing football in Melbourne and call a physiotherapy clinic to book an assessment and ask whether you need a doctor's referral.",
    "situationZh": "你在墨尔本踢足球伤了膝盖，打电话给理疗诊所预约评估，并询问是否需要医生转诊。",
    "roles": [
      {
        "name": "Patient",
        "nameZh": "病人",
        "description": "Opens the exchange about booking physiotherapy for a sports injury, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“预约运动损伤理疗”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Clinic receptionist",
        "nameZh": "诊所前台",
        "description": "Responds to the request about booking physiotherapy for a sports injury, offers options and confirms the next step.",
        "descriptionZh": "回应关于“预约运动损伤理疗”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I hurt my knee playing football on Saturday and would like to book an assessment.",
        "chinese": "你好，我周六踢球伤了膝盖，想预约一次评估。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "Can you walk on it, and is it swollen?",
        "chinese": "你能走路吗，肿了吗？",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "I can walk slowly, and it is swollen below the kneecap, especially after sitting.",
        "chinese": "能慢慢走，膝盖骨下方肿了，尤其是坐久了之后。",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "You should see a physiotherapist within a few days. We have Thursday at ten or Friday at three.",
        "chinese": "你应该在几天内看理疗师。我们周四十点或周五三点有空。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "I will call my insurer today. Should I bring shorts so the physio can see the knee?",
        "chinese": "我今天就联系保险公司。我需要带短裤方便理疗师查看膝盖吗？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Booking physiotherapy for a sports injury” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Booking physiotherapy for a sports injury” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Booking physiotherapy for a sports injury” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“预约运动损伤理疗”的情境，再练习开场句直到自然流畅。",
      "在“预约运动损伤理疗”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“预约运动损伤理疗”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "health",
    "modelDialogue": [
      {
        "speaker": "Patient",
        "english": "Hello, I hurt my knee playing football on Saturday and would like to book an assessment.",
        "chinese": "你好，我周六踢球伤了膝盖，想预约一次评估。"
      },
      {
        "speaker": "Clinic receptionist",
        "english": "Can you walk on it, and is it swollen?",
        "chinese": "你能走路吗，肿了吗？"
      },
      {
        "speaker": "Patient",
        "english": "I can walk slowly, and it is swollen below the kneecap, especially after sitting.",
        "chinese": "能慢慢走，膝盖骨下方肿了，尤其是坐久了之后。"
      },
      {
        "speaker": "Clinic receptionist",
        "english": "You should see a physiotherapist within a few days. We have Thursday at ten or Friday at three.",
        "chinese": "你应该在几天内看理疗师。我们周四十点或周五三点有空。"
      },
      {
        "speaker": "Patient",
        "english": "Thursday morning is better. Do I need a referral letter from my doctor first?",
        "chinese": "周四上午更好。我需要先拿到医生的转诊信吗？"
      },
      {
        "speaker": "Clinic receptionist",
        "english": "Not for the first assessment, but bring any scan results and tell your insurer before you come.",
        "chinese": "首次评估不需要，但请带上任何扫描结果，并在来之前告知保险公司。"
      },
      {
        "speaker": "Patient",
        "english": "I will call my insurer today. Should I bring shorts so the physio can see the knee?",
        "chinese": "我今天就联系保险公司。我需要带短裤方便理疗师查看膝盖吗？"
      },
      {
        "speaker": "Clinic receptionist",
        "english": "Yes, and wear trainers you can walk in. The assessment takes about forty minutes.",
        "chinese": "需要，并穿一双能走路的运动鞋。评估大约需要四十分钟。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the booking physiotherapy for a sports injury goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through booking physiotherapy for a sports injury in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to booking physiotherapy for a sports injury, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during booking physiotherapy for a sports injury."
      }
    ]
  },
  {
    "id": "m5-oral-060",
    "title": "Asking a pharmacist about hay fever medicine",
    "titleZh": "向药剂师咨询花粉症药物",
    "situation": "Your eyes are itchy and you are sneezing a lot in London in May, so you visit a pharmacy to ask which hay fever treatment is suitable while you drive to work.",
    "situationZh": "五月你在伦敦眼睛发痒、喷嚏不断，你去药房询问哪种花粉症药物适合开车上班时使用。",
    "roles": [
      {
        "name": "Patient",
        "nameZh": "顾客",
        "description": "Opens the exchange about asking a pharmacist about hay fever medicine, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“向药剂师咨询花粉症药物”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Pharmacist",
        "nameZh": "药剂师",
        "description": "Responds to the request about asking a pharmacist about hay fever medicine, offers options and confirms the next step.",
        "descriptionZh": "回应关于“向药剂师咨询花粉症药物”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I think I have hay fever. Which medicine would you recommend?",
        "chinese": "你好，我想我得了花粉症。您推荐哪种药？",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "Do you mainly have sneezing and a runny nose, or are your eyes itchy too?",
        "chinese": "你主要是打喷嚏流鼻涕，还是眼睛也痒？",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "My eyes are itchy and my nose runs, and I drive to work every morning.",
        "chinese": "我眼睛痒、流鼻涕，而且每天早上开车上班。",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "This once-a-day tablet treats both symptoms and usually does not make you sleepy, but these drops are for your eyes.",
        "chinese": "这种一天一片的药能缓解两种症状，通常不会让人犯困；这些滴眼液是缓解眼睛的。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "Thank you. Can I take the tablet with my other allergy medicine, or should I ask my doctor first?",
        "chinese": "谢谢。我能把这片药和我其他的抗过敏药一起吃吗，还是应先问医生？",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Asking a pharmacist about hay fever medicine” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Asking a pharmacist about hay fever medicine” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Asking a pharmacist about hay fever medicine” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“向药剂师咨询花粉症药物”的情境，再练习开场句直到自然流畅。",
      "在“向药剂师咨询花粉症药物”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“向药剂师咨询花粉症药物”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "health",
    "modelDialogue": [
      {
        "speaker": "Patient",
        "english": "Hello, I think I have hay fever. Which medicine would you recommend?",
        "chinese": "你好，我想我得了花粉症。您推荐哪种药？"
      },
      {
        "speaker": "Pharmacist",
        "english": "Do you mainly have sneezing and a runny nose, or are your eyes itchy too?",
        "chinese": "你主要是打喷嚏流鼻涕，还是眼睛也痒？"
      },
      {
        "speaker": "Patient",
        "english": "My eyes are itchy and my nose runs, and I drive to work every morning.",
        "chinese": "我眼睛痒、流鼻涕，而且每天早上开车上班。"
      },
      {
        "speaker": "Pharmacist",
        "english": "This once-a-day tablet treats both symptoms and usually does not make you sleepy, but these drops are for your eyes.",
        "chinese": "这种一天一片的药能缓解两种症状，通常不会让人犯困；这些滴眼液是缓解眼睛的。"
      },
      {
        "speaker": "Patient",
        "english": "I have never used eye drops before. How often should I use them?",
        "chinese": "我以前没用过滴眼液。应该多久用一次？"
      },
      {
        "speaker": "Pharmacist",
        "english": "Use one drop in each eye twice a day, and avoid touching the tip to your eye.",
        "chinese": "每只眼一次一滴，每天两次，避免瓶口接触眼睛。"
      },
      {
        "speaker": "Patient",
        "english": "Thank you. Can I take the tablet with my other allergy medicine, or should I ask my doctor first?",
        "chinese": "谢谢。我能把这片药和我其他的抗过敏药一起吃吗，还是应先问医生？"
      },
      {
        "speaker": "Pharmacist",
        "english": "Ask your doctor or come back with the name, because two antihistamines together can make you drowsy.",
        "chinese": "请先问医生，或带着药名回来，因为两种抗组胺药一起吃可能让你犯困。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the asking a pharmacist about hay fever medicine goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through asking a pharmacist about hay fever medicine in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to asking a pharmacist about hay fever medicine, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during asking a pharmacist about hay fever medicine."
      }
    ]
  },
  {
    "id": "m5-oral-061",
    "title": "Calling an advice line about a kitchen burn",
    "titleZh": "致电咨询热线询问厨房烫伤",
    "situation": "You spilled hot soup on your wrist while cooking in Glasgow, and you call a health advice line to check whether the burn needs hospital treatment.",
    "situationZh": "你在格拉斯哥做饭时把热汤洒到手腕上，你打健康咨询热线，确认烫伤是否需要去医院处理。",
    "roles": [
      {
        "name": "Caller",
        "nameZh": "来电者",
        "description": "Opens the exchange about calling an advice line about a kitchen burn, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“致电咨询热线询问厨房烫伤”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Nurse adviser",
        "nameZh": "护士顾问",
        "description": "Responds to the request about calling an advice line about a kitchen burn, offers options and confirms the next step.",
        "descriptionZh": "回应关于“致电咨询热线询问厨房烫伤”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I spilled hot soup on my wrist about twenty minutes ago and I am not sure if I need to go to hospital.",
        "chinese": "你好，我大约二十分钟前把热汤洒到手腕上，不确定是否需要去医院。",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "Did you cool the area under running water, and how large is the red area?",
        "chinese": "您用流水冲过伤处吗，发红的面积有多大？",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "I held it under cool water for ten minutes. The red patch is about the size of a two-pound coin, and a small blister has appeared.",
        "chinese": "我用凉水冲了十分钟。发红的地方大约两英镑硬币大小，已经起了一个小水泡。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "A small blister on the wrist can usually be treated at home, but you should keep it covered and not burst it.",
        "chinese": "手腕上的小水泡通常可以在家处理，但要盖住伤口，不要弄破。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "When should I call back or go to the clinic if it gets worse?",
        "chinese": "如果情况变糟，我什么时候应该再打电话或去诊所？",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Calling an advice line about a kitchen burn” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Calling an advice line about a kitchen burn” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Calling an advice line about a kitchen burn” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“致电咨询热线询问厨房烫伤”的情境，再练习开场句直到自然流畅。",
      "在“致电咨询热线询问厨房烫伤”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“致电咨询热线询问厨房烫伤”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "health",
    "modelDialogue": [
      {
        "speaker": "Caller",
        "english": "Hello, I spilled hot soup on my wrist about twenty minutes ago and I am not sure if I need to go to hospital.",
        "chinese": "你好，我大约二十分钟前把热汤洒到手腕上，不确定是否需要去医院。"
      },
      {
        "speaker": "Nurse adviser",
        "english": "Did you cool the area under running water, and how large is the red area?",
        "chinese": "您用流水冲过伤处吗，发红的面积有多大？"
      },
      {
        "speaker": "Caller",
        "english": "I held it under cool water for ten minutes. The red patch is about the size of a two-pound coin, and a small blister has appeared.",
        "chinese": "我用凉水冲了十分钟。发红的地方大约两英镑硬币大小，已经起了一个小水泡。"
      },
      {
        "speaker": "Nurse adviser",
        "english": "A small blister on the wrist can usually be treated at home, but you should keep it covered and not burst it.",
        "chinese": "手腕上的小水泡通常可以在家处理，但要盖住伤口，不要弄破。"
      },
      {
        "speaker": "Caller",
        "english": "Should I use ice or a cream from the pharmacy on it tonight?",
        "chinese": "今晚我应该用冰敷还是涂药房的药膏？"
      },
      {
        "speaker": "Nurse adviser",
        "english": "Do not use ice, because it can damage the skin. A plain dressing is enough, and you can take paracetamol if it hurts.",
        "chinese": "不要用冰，因为会损伤皮肤。普通敷料就够了，如果疼可以吃扑热息痛。"
      },
      {
        "speaker": "Caller",
        "english": "When should I call back or go to the clinic if it gets worse?",
        "chinese": "如果情况变糟，我什么时候应该再打电话或去诊所？"
      },
      {
        "speaker": "Nurse adviser",
        "english": "Call us if the redness spreads, the pain gets much worse, or you see pus. A nurse can check it at the walk-in centre tomorrow.",
        "chinese": "如果红肿扩散、疼痛明显加重或出现脓液，就打电话给我们。明天可由步入式诊所的护士检查。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the calling an advice line about a kitchen burn goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through calling an advice line about a kitchen burn in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to calling an advice line about a kitchen burn, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during calling an advice line about a kitchen burn."
      }
    ]
  },
  {
    "id": "m5-oral-062",
    "title": "Discussing a food allergy at the staff canteen",
    "titleZh": "在员工食堂说明食物过敏",
    "situation": "You have a severe allergy to peanuts and have just started a job in Rotterdam; you speak to the staff canteen manager about meals and cross-contact.",
    "situationZh": "你对花生严重过敏，刚在鹿特丹开始新工作；你与员工食堂经理谈餐食和交叉接触问题。",
    "roles": [
      {
        "name": "Employee",
        "nameZh": "员工",
        "description": "Opens the exchange about discussing a food allergy at the staff canteen, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“在员工食堂说明食物过敏”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Canteen manager",
        "nameZh": "食堂经理",
        "description": "Responds to the request about discussing a food allergy at the staff canteen, offers options and confirms the next step.",
        "descriptionZh": "回应关于“在员工食堂说明食物过敏”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I have a severe peanut allergy and I will be eating lunch here most days.",
        "chinese": "你好，我对花生严重过敏，以后大部分时间会在这里吃午饭。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "Thank you for telling me. Are you allergic to peanut oil as well, or only to whole nuts?",
        "chinese": "谢谢您告诉我。您是对花生油也过敏，还是只对整粒花生过敏？",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "Both. Even a small amount can cause a reaction, so I carry an adrenaline pen.",
        "chinese": "都过敏。即使很少的量也可能引起反应，所以我随身带着肾上腺素笔。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "Our soups and sauces are prepared in the back kitchen, and we can show you the ingredient list each day.",
        "chinese": "我们的汤和酱料在后厨制作，每天可以给您看配料表。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "That would help a lot. If a new dish contains peanuts, how can I find out before I order?",
        "chinese": "那会帮大忙。如果新菜含花生，我点餐前怎么知道呢？",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Discussing a food allergy at the staff canteen” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Discussing a food allergy at the staff canteen” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Discussing a food allergy at the staff canteen” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“在员工食堂说明食物过敏”的情境，再练习开场句直到自然流畅。",
      "在“在员工食堂说明食物过敏”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“在员工食堂说明食物过敏”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "health",
    "modelDialogue": [
      {
        "speaker": "Employee",
        "english": "Hello, I have a severe peanut allergy and I will be eating lunch here most days.",
        "chinese": "你好，我对花生严重过敏，以后大部分时间会在这里吃午饭。"
      },
      {
        "speaker": "Canteen manager",
        "english": "Thank you for telling me. Are you allergic to peanut oil as well, or only to whole nuts?",
        "chinese": "谢谢您告诉我。您是对花生油也过敏，还是只对整粒花生过敏？"
      },
      {
        "speaker": "Employee",
        "english": "Both. Even a small amount can cause a reaction, so I carry an adrenaline pen.",
        "chinese": "都过敏。即使很少的量也可能引起反应，所以我随身带着肾上腺素笔。"
      },
      {
        "speaker": "Canteen manager",
        "english": "Our soups and sauces are prepared in the back kitchen, and we can show you the ingredient list each day.",
        "chinese": "我们的汤和酱料在后厨制作，每天可以给您看配料表。"
      },
      {
        "speaker": "Employee",
        "english": "Could I also see which dishes use the same serving spoon or fryer as peanuts?",
        "chinese": "我还能了解哪些菜和花生共用分餐勺或炸锅吗？"
      },
      {
        "speaker": "Canteen manager",
        "english": "We have a separate fryer for chips, and I will put a yellow card beside each safe dish.",
        "chinese": "我们炸薯条有单独的炸锅，我会在每道安全菜品旁放一张黄色卡片。"
      },
      {
        "speaker": "Employee",
        "english": "That would help a lot. If a new dish contains peanuts, how can I find out before I order?",
        "chinese": "那会帮大忙。如果新菜含花生，我点餐前怎么知道呢？"
      },
      {
        "speaker": "Canteen manager",
        "english": "Check the board by the till or ask any staff member in a white hat; we update it every morning.",
        "chinese": "看收银台旁的告示板，或者问任何戴白帽子的员工；我们每天早上更新。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the discussing a food allergy at the staff canteen goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through discussing a food allergy at the staff canteen in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to discussing a food allergy at the staff canteen, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during discussing a food allergy at the staff canteen."
      }
    ]
  },
  {
    "id": "m5-oral-063",
    "title": "Disputing an unknown card charge",
    "titleZh": "对不明刷卡消费提出争议",
    "situation": "You notice a charge of eighty-nine euros from a shop you have never visited on your card statement in Amsterdam, and you call the bank to dispute it and replace your card.",
    "situationZh": "你在阿姆斯特丹的信用卡账单上发现一笔来自从未去过商店的八十九欧元消费，你打电话给银行提出争议并更换银行卡。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "客户",
        "description": "Opens the exchange about disputing an unknown card charge, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“对不明刷卡消费提出争议”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Bank adviser",
        "nameZh": "银行顾问",
        "description": "Responds to the request about disputing an unknown card charge, offers options and confirms the next step.",
        "descriptionZh": "回应关于“对不明刷卡消费提出争议”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I am calling about a charge of eighty-nine euros on my card that I do not recognize.",
        "chinese": "你好，我打电话是因为我的卡上有一笔八十九欧元的消费，我不认识这笔交易。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "Let us take a look. Do you still have your card with you, and when did the payment go through?",
        "chinese": "我们看一下。您的卡还在身边吗，这笔付款是什么时候扣的？",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "I have the card here. The payment appears on Monday, but I was at work all day and did not buy anything online.",
        "chinese": "卡在我这里。这笔交易显示在周一，但我一整天都在上班，也没有网购。",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "I will block the card now and send you a replacement within five working days. We will also open a dispute for the charge.",
        "chinese": "我现在就冻结这张卡，五个工作日内给您寄新卡。我们也会为这笔消费开争议申请。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "Could you send me a summary of the dispute by email so I have the case number?",
        "chinese": "您能把争议申请的摘要发到我邮箱吗，方便我保存案件编号？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Disputing an unknown card charge” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Disputing an unknown card charge” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Disputing an unknown card charge” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“对不明刷卡消费提出争议”的情境，再练习开场句直到自然流畅。",
      "在“对不明刷卡消费提出争议”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“对不明刷卡消费提出争议”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "finance",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Hello, I am calling about a charge of eighty-nine euros on my card that I do not recognize.",
        "chinese": "你好，我打电话是因为我的卡上有一笔八十九欧元的消费，我不认识这笔交易。"
      },
      {
        "speaker": "Bank adviser",
        "english": "Let us take a look. Do you still have your card with you, and when did the payment go through?",
        "chinese": "我们看一下。您的卡还在身边吗，这笔付款是什么时候扣的？"
      },
      {
        "speaker": "Customer",
        "english": "I have the card here. The payment appears on Monday, but I was at work all day and did not buy anything online.",
        "chinese": "卡在我这里。这笔交易显示在周一，但我一整天都在上班，也没有网购。"
      },
      {
        "speaker": "Bank adviser",
        "english": "I will block the card now and send you a replacement within five working days. We will also open a dispute for the charge.",
        "chinese": "我现在就冻结这张卡，五个工作日内给您寄新卡。我们也会为这笔消费开争议申请。"
      },
      {
        "speaker": "Customer",
        "english": "Thank you. Will I have to pay the eighty-nine euros while you investigate?",
        "chinese": "谢谢。你们调查期间我还需要付这八十九欧元吗？"
      },
      {
        "speaker": "Bank adviser",
        "english": "No, the amount is frozen while we check it, and you will not pay interest on it.",
        "chinese": "不用，核查期间这笔金额会被冻结，也不会产生利息。"
      },
      {
        "speaker": "Customer",
        "english": "Could you send me a summary of the dispute by email so I have the case number?",
        "chinese": "您能把争议申请的摘要发到我邮箱吗，方便我保存案件编号？"
      },
      {
        "speaker": "Bank adviser",
        "english": "I will send it today. If the card was used without your permission, you will be refunded in full.",
        "chinese": "我今天就发。如果这张卡是未经您允许被使用的，您将获得全额退款。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the disputing an unknown card charge goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through disputing an unknown card charge in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to disputing an unknown card charge, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during disputing an unknown card charge."
      }
    ]
  },
  {
    "id": "m5-oral-064",
    "title": "Setting up a savings plan for a house deposit",
    "titleZh": "制定购房首付储蓄计划",
    "situation": "You want to buy a small flat in Lisbon in about three years and meet a bank adviser to arrange a monthly savings plan and ask how much you should keep as an emergency fund.",
    "situationZh": "你想三年左右在里斯本买一套小公寓，与银行顾问见面安排每月储蓄计划，并询问应该留多少应急资金。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "客户",
        "description": "Opens the exchange about setting up a savings plan for a house deposit, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“制定购房首付储蓄计划”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Bank adviser",
        "nameZh": "银行顾问",
        "description": "Responds to the request about setting up a savings plan for a house deposit, offers options and confirms the next step.",
        "descriptionZh": "回应关于“制定购房首付储蓄计划”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "I would like to start saving for a house deposit and buy in about three years. What would you recommend?",
        "chinese": "我想开始为购房首付存钱，打算三年左右买房。您有什么建议？",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "First, how much do you currently save each month, and do you already have an emergency fund?",
        "chinese": "首先，您目前每月存多少钱，是否已有应急基金？",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "I save about four hundred euros a month, and I have two thousand euros in a current account.",
        "chinese": "我每月大约存四百欧元，活期账户里有两千欧元。",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "Keep three months of essential spending in an easy-access account, and put the rest into a savings product with a fixed term.",
        "chinese": "在活期账户里留出三个月必要开支，其余存入有固定期限的储蓄产品。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "Could you explain any fee or penalty if I need to take money out early for furniture?",
        "chinese": "如果我需要提前取钱买家具，您能解释一下会有哪些费用或罚金吗？",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Setting up a savings plan for a house deposit” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Setting up a savings plan for a house deposit” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Setting up a savings plan for a house deposit” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“制定购房首付储蓄计划”的情境，再练习开场句直到自然流畅。",
      "在“制定购房首付储蓄计划”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“制定购房首付储蓄计划”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "advanced",
    "category": "finance",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "I would like to start saving for a house deposit and buy in about three years. What would you recommend?",
        "chinese": "我想开始为购房首付存钱，打算三年左右买房。您有什么建议？"
      },
      {
        "speaker": "Bank adviser",
        "english": "First, how much do you currently save each month, and do you already have an emergency fund?",
        "chinese": "首先，您目前每月存多少钱，是否已有应急基金？"
      },
      {
        "speaker": "Customer",
        "english": "I save about four hundred euros a month, and I have two thousand euros in a current account.",
        "chinese": "我每月大约存四百欧元，活期账户里有两千欧元。"
      },
      {
        "speaker": "Bank adviser",
        "english": "Keep three months of essential spending in an easy-access account, and put the rest into a savings product with a fixed term.",
        "chinese": "在活期账户里留出三个月必要开支，其余存入有固定期限的储蓄产品。"
      },
      {
        "speaker": "Customer",
        "english": "My essential spending is about twelve hundred euros a month. Is six thousand enough for emergencies?",
        "chinese": "我的必要开支每月大约一千二百欧元。六千欧元够应急吗？"
      },
      {
        "speaker": "Bank adviser",
        "english": "Six thousand is a sensible cushion. For the deposit, you could save a thousand a month and review the rate every year.",
        "chinese": "六千欧元是合理的缓冲。至于首付，您可以每月存一千欧元，并每年检查一次利率。"
      },
      {
        "speaker": "Customer",
        "english": "Could you explain any fee or penalty if I need to take money out early for furniture?",
        "chinese": "如果我需要提前取钱买家具，您能解释一下会有哪些费用或罚金吗？"
      },
      {
        "speaker": "Bank adviser",
        "english": "There is a small fee for early withdrawal, so keep furniture costs separate. I will print two plan options for you.",
        "chinese": "提前支取会有小额费用，所以请把家具开销单独留出来。我给您打印两种方案。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the setting up a savings plan for a house deposit goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through setting up a savings plan for a house deposit in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to setting up a savings plan for a house deposit, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during setting up a savings plan for a house deposit."
      }
    ]
  },
  {
    "id": "m5-oral-065",
    "title": "Asking about travel insurance for skiing",
    "titleZh": "咨询滑雪旅行保险",
    "situation": "You are planning a ski trip to Austria and call an insurance company in London to check whether their standard policy covers off-piste skiing, equipment hire and a hospital stay.",
    "situationZh": "你计划去奥地利滑雪，打电话给伦敦一家保险公司，确认标准保单是否涵盖道外滑雪、器材租赁和住院。",
    "roles": [
      {
        "name": "Traveller",
        "nameZh": "旅客",
        "description": "Opens the exchange about asking about travel insurance for skiing, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“咨询滑雪旅行保险”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Insurance agent",
        "nameZh": "保险顾问",
        "description": "Responds to the request about asking about travel insurance for skiing, offers options and confirms the next step.",
        "descriptionZh": "回应关于“咨询滑雪旅行保险”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I am going skiing in Austria in February. Does your standard travel policy cover winter sports?",
        "chinese": "你好，我二月要去奥地利滑雪。你们的标准旅行保险涵盖冬季运动吗？",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "It covers skiing on marked runs, but off-piste skiing requires an adventure sports add-on.",
        "chinese": "它涵盖标记雪道上的滑雪，但道外滑雪需要附加探险运动保障。",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "I will stay mostly on marked runs, but my instructor might take us just off the edge. How much is the add-on?",
        "chinese": "我大部分时间会待在标记雪道上，但教练可能会带我们稍微离开雪道边缘。附加保障多少钱？",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "It is twenty-two pounds for eight days and includes mountain rescue and extra cover for hired equipment.",
        "chinese": "八天二十二英镑，包含山地救援和租用器材的额外保障。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "Could you send me the policy wording by email before I pay, so I can check the excess?",
        "chinese": "我付款前您能把保单条款发到我邮箱吗，方便我查看免赔额？",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Asking about travel insurance for skiing” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Asking about travel insurance for skiing” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Asking about travel insurance for skiing” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“咨询滑雪旅行保险”的情境，再练习开场句直到自然流畅。",
      "在“咨询滑雪旅行保险”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“咨询滑雪旅行保险”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "finance",
    "modelDialogue": [
      {
        "speaker": "Traveller",
        "english": "Hello, I am going skiing in Austria in February. Does your standard travel policy cover winter sports?",
        "chinese": "你好，我二月要去奥地利滑雪。你们的标准旅行保险涵盖冬季运动吗？"
      },
      {
        "speaker": "Insurance agent",
        "english": "It covers skiing on marked runs, but off-piste skiing requires an adventure sports add-on.",
        "chinese": "它涵盖标记雪道上的滑雪，但道外滑雪需要附加探险运动保障。"
      },
      {
        "speaker": "Traveller",
        "english": "I will stay mostly on marked runs, but my instructor might take us just off the edge. How much is the add-on?",
        "chinese": "我大部分时间会待在标记雪道上，但教练可能会带我们稍微离开雪道边缘。附加保障多少钱？"
      },
      {
        "speaker": "Insurance agent",
        "english": "It is twenty-two pounds for eight days and includes mountain rescue and extra cover for hired equipment.",
        "chinese": "八天二十二英镑，包含山地救援和租用器材的额外保障。"
      },
      {
        "speaker": "Traveller",
        "english": "That sounds worth it. Does the policy cover physiotherapy if I sprain my knee at the hotel?",
        "chinese": "听起来很值得。如果我在酒店扭伤膝盖，保单涵盖理疗吗？"
      },
      {
        "speaker": "Insurance agent",
        "english": "Physiotherapy is covered when a doctor refers you, up to five hundred pounds, but you must keep the receipts.",
        "chinese": "有医生转诊时理疗可报销，最高五百英镑，但您必须保留收据。"
      },
      {
        "speaker": "Traveller",
        "english": "Could you send me the policy wording by email before I pay, so I can check the excess?",
        "chinese": "我付款前您能把保单条款发到我邮箱吗，方便我查看免赔额？"
      },
      {
        "speaker": "Insurance agent",
        "english": "Of course. The excess is seventy-five pounds per claim, and I will highlight the winter sports section for you.",
        "chinese": "当然可以。每次理赔免赔额是七十五英镑，我会为您标出冬季运动相关部分。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the asking about travel insurance for skiing goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through asking about travel insurance for skiing in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to asking about travel insurance for skiing, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during asking about travel insurance for skiing."
      }
    ]
  },
  {
    "id": "m5-oral-066",
    "title": "Splitting rent and bills with a new flatmate",
    "titleZh": "与新室友分摊房租和账单",
    "situation": "You are about to move into a two-bedroom flat in Edinburgh with a new flatmate, and you sit down to agree how to divide rent, bills and the deposit fairly.",
    "situationZh": "你即将和新室友搬进爱丁堡一套两居室公寓，你们坐下来商量如何公平分摊房租、账单和押金。",
    "roles": [
      {
        "name": "Flatmate A",
        "nameZh": "室友甲",
        "description": "Opens the exchange about splitting rent and bills with a new flatmate, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“与新室友分摊房租和账单”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Flatmate B",
        "nameZh": "室友乙",
        "description": "Responds to the request about splitting rent and bills with a new flatmate, offers options and confirms the next step.",
        "descriptionZh": "回应关于“与新室友分摊房租和账单”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Before we sign the lease, could we agree how to split the rent and bills?",
        "chinese": "签租约前，我们能商定怎么分摊房租和账单吗？",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "Yes. The bigger bedroom has a desk and more light, so should we split the rent equally or pay a little more for that room?",
        "chinese": "好。大卧室有书桌和更好的采光，我们该平分房租，还是为大房间多付一点？",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "I am happy to take the smaller room if we split the rent sixty-forty, with you paying sixty percent.",
        "chinese": "我可以住小房间，如果我们按六四分，你付百分之六十。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "That seems fair. What about the internet and electricity? Should we set up a monthly amount into a shared account?",
        "chinese": "那看起来公平。网络和电费呢？我们要不要每月往共同账户里存一笔钱？",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "That works. I will keep a simple spreadsheet and show you the receipts so nothing is unclear.",
        "chinese": "可以。我会记一份简单的表格，并给你看收据，这样一切都清楚。",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Splitting rent and bills with a new flatmate” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Splitting rent and bills with a new flatmate” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Splitting rent and bills with a new flatmate” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“与新室友分摊房租和账单”的情境，再练习开场句直到自然流畅。",
      "在“与新室友分摊房租和账单”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“与新室友分摊房租和账单”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "finance",
    "modelDialogue": [
      {
        "speaker": "Flatmate A",
        "english": "Before we sign the lease, could we agree how to split the rent and bills?",
        "chinese": "签租约前，我们能商定怎么分摊房租和账单吗？"
      },
      {
        "speaker": "Flatmate B",
        "english": "Yes. The bigger bedroom has a desk and more light, so should we split the rent equally or pay a little more for that room?",
        "chinese": "好。大卧室有书桌和更好的采光，我们该平分房租，还是为大房间多付一点？"
      },
      {
        "speaker": "Flatmate A",
        "english": "I am happy to take the smaller room if we split the rent sixty-forty, with you paying sixty percent.",
        "chinese": "我可以住小房间，如果我们按六四分，你付百分之六十。"
      },
      {
        "speaker": "Flatmate B",
        "english": "That seems fair. What about the internet and electricity? Should we set up a monthly amount into a shared account?",
        "chinese": "那看起来公平。网络和电费呢？我们要不要每月往共同账户里存一笔钱？"
      },
      {
        "speaker": "Flatmate A",
        "english": "Yes, let us each pay two hundred euros a month into the shared account for bills and cleaning things.",
        "chinese": "好，我们每人每月往共同账户存二百欧元，用于账单和清洁用品。"
      },
      {
        "speaker": "Flatmate B",
        "english": "What if the winter electricity bill is higher? We could review it every three months.",
        "chinese": "如果冬天电费更高怎么办？我们可以每三个月核对一次。"
      },
      {
        "speaker": "Flatmate A",
        "english": "That works. I will keep a simple spreadsheet and show you the receipts so nothing is unclear.",
        "chinese": "可以。我会记一份简单的表格，并给你看收据，这样一切都清楚。"
      },
      {
        "speaker": "Flatmate B",
        "english": "Great. I will transfer my half of the deposit to the landlord tomorrow and send you the receipt.",
        "chinese": "太好了。我明天把押金的一半转给房东，并把收据发给你。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the splitting rent and bills with a new flatmate goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through splitting rent and bills with a new flatmate in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to splitting rent and bills with a new flatmate, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during splitting rent and bills with a new flatmate."
      }
    ]
  },
  {
    "id": "m5-oral-067",
    "title": "Applying for a small business loan",
    "titleZh": "申请小企业贷款",
    "situation": "You run a five-person catering company in Lyon and want a forty-thousand-euro loan to open a second kitchen; you meet a loan officer to discuss your plan, security and repayment.",
    "situationZh": "你在里昂经营一家五人的餐饮公司，想贷款四万欧元开设第二个厨房；你与信贷员见面讨论计划、担保和还款。",
    "roles": [
      {
        "name": "Business owner",
        "nameZh": "企业主",
        "description": "Opens the exchange about applying for a small business loan, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“申请小企业贷款”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Loan officer",
        "nameZh": "信贷员",
        "description": "Responds to the request about applying for a small business loan, offers options and confirms the next step.",
        "descriptionZh": "回应关于“申请小企业贷款”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Thank you for meeting me. I would like to apply for a forty-thousand-euro loan to open a second kitchen.",
        "chinese": "谢谢您与我会面。我想申请四万欧元贷款，开设第二个厨房。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "Your figures show steady growth. How much of the forty thousand would be spent on equipment rather than deposits and rent?",
        "chinese": "您的数据显示增长稳定。这四万欧元里有多少用于设备，而不是押金和租金？",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "About twenty-six thousand for ovens and refrigeration, seven thousand for the deposit, and the rest for two months of wages.",
        "chinese": "大约两万六千欧元用于烤箱和冷藏设备，七千欧元用于押金，其余用于两个月工资。",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "You have traded for three years, which helps. What security can you offer if sales are weaker than expected?",
        "chinese": "您已经经营三年，这有帮助。如果销售不如预期，您能提供什么担保？",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "Could we compare the interest and fees on both options before I complete the full application?",
        "chinese": "在我填写完整申请前，我们能比较两种方案的利息和费用吗？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Applying for a small business loan” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Applying for a small business loan” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Applying for a small business loan” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“申请小企业贷款”的情境，再练习开场句直到自然流畅。",
      "在“申请小企业贷款”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“申请小企业贷款”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "advanced",
    "category": "finance",
    "modelDialogue": [
      {
        "speaker": "Business owner",
        "english": "Thank you for meeting me. I would like to apply for a forty-thousand-euro loan to open a second kitchen.",
        "chinese": "谢谢您与我会面。我想申请四万欧元贷款，开设第二个厨房。"
      },
      {
        "speaker": "Loan officer",
        "english": "Your figures show steady growth. How much of the forty thousand would be spent on equipment rather than deposits and rent?",
        "chinese": "您的数据显示增长稳定。这四万欧元里有多少用于设备，而不是押金和租金？"
      },
      {
        "speaker": "Business owner",
        "english": "About twenty-six thousand for ovens and refrigeration, seven thousand for the deposit, and the rest for two months of wages.",
        "chinese": "大约两万六千欧元用于烤箱和冷藏设备，七千欧元用于押金，其余用于两个月工资。"
      },
      {
        "speaker": "Loan officer",
        "english": "You have traded for three years, which helps. What security can you offer if sales are weaker than expected?",
        "chinese": "您已经经营三年，这有帮助。如果销售不如预期，您能提供什么担保？"
      },
      {
        "speaker": "Business owner",
        "english": "I own the delivery van outright and my flat has some equity, though I would prefer not to risk my home.",
        "chinese": "我完全拥有那辆送货车，公寓也有一些净值，不过我不太愿意拿房子冒险。"
      },
      {
        "speaker": "Loan officer",
        "english": "We could lend against the van and a personal guarantee, or arrange a smaller loan through the regional growth fund.",
        "chinese": "我们可以以车和个人担保作担保放款，或者通过区域增长基金安排一笔较小贷款。"
      },
      {
        "speaker": "Business owner",
        "english": "Could we compare the interest and fees on both options before I complete the full application?",
        "chinese": "在我填写完整申请前，我们能比较两种方案的利息和费用吗？"
      },
      {
        "speaker": "Loan officer",
        "english": "Certainly. I will prepare a one-page comparison today and email you a list of documents for the meeting next Tuesday.",
        "chinese": "当然。我今天准备一页对比表，并把下周二会议所需材料清单发到您邮箱。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the applying for a small business loan goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through applying for a small business loan in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to applying for a small business loan, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during applying for a small business loan."
      }
    ]
  },
  {
    "id": "m5-oral-068",
    "title": "Checking foreign exchange fees before a trip",
    "titleZh": "出行前查询换汇手续费",
    "situation": "You are travelling to Tokyo next week and visit a currency counter in Sydney to compare the exchange rate, commission and card fees before changing three hundred dollars.",
    "situationZh": "你下周要去东京，在悉尼一家货币兑换柜台比较汇率、手续费和刷卡费用，然后决定换三百澳元。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about checking foreign exchange fees before a trip, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“出行前查询换汇手续费”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Currency clerk",
        "nameZh": "货币兑换员",
        "description": "Responds to the request about checking foreign exchange fees before a trip, offers options and confirms the next step.",
        "descriptionZh": "回应关于“出行前查询换汇手续费”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I am flying to Tokyo next week. What rate do you offer for Japanese yen today?",
        "chinese": "你好，我下周飞东京。今天你们日元的汇率是多少？",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "Today we offer ninety-two yen for one Australian dollar, with no commission.",
        "chinese": "今天是一澳元兑九十二日元，不收手续费。",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "Is that better than the rate at the airport? I have three hundred dollars to change.",
        "chinese": "这比机场的汇率好吗？我有三百澳元要换。",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "The airport usually gives three or four yen less, but our rate is the same up to five hundred dollars.",
        "chinese": "机场通常少给三到四日元，不过我们在五百澳元以内汇率一样。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "That makes sense. Could I change two hundred dollars in cash now and use my card for larger shops?",
        "chinese": "有道理。我能先换两百澳元现金，大商店再刷卡吗？",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Checking foreign exchange fees before a trip” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Checking foreign exchange fees before a trip” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Checking foreign exchange fees before a trip” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“出行前查询换汇手续费”的情境，再练习开场句直到自然流畅。",
      "在“出行前查询换汇手续费”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“出行前查询换汇手续费”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "finance",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Hello, I am flying to Tokyo next week. What rate do you offer for Japanese yen today?",
        "chinese": "你好，我下周飞东京。今天你们日元的汇率是多少？"
      },
      {
        "speaker": "Currency clerk",
        "english": "Today we offer ninety-two yen for one Australian dollar, with no commission.",
        "chinese": "今天是一澳元兑九十二日元，不收手续费。"
      },
      {
        "speaker": "Customer",
        "english": "Is that better than the rate at the airport? I have three hundred dollars to change.",
        "chinese": "这比机场的汇率好吗？我有三百澳元要换。"
      },
      {
        "speaker": "Currency clerk",
        "english": "The airport usually gives three or four yen less, but our rate is the same up to five hundred dollars.",
        "chinese": "机场通常少给三到四日元，不过我们在五百澳元以内汇率一样。"
      },
      {
        "speaker": "Customer",
        "english": "If I do not use all the cash, can I change the yen back here later?",
        "chinese": "如果现金没花完，我以后能在这里换回日元吗？"
      },
      {
        "speaker": "Currency clerk",
        "english": "You can, but there is a small buy-back fee, so change only what you expect to spend in cash.",
        "chinese": "可以，但有少量回购手续费，所以只换你预计会现金花掉的金额。"
      },
      {
        "speaker": "Customer",
        "english": "That makes sense. Could I change two hundred dollars in cash now and use my card for larger shops?",
        "chinese": "有道理。我能先换两百澳元现金，大商店再刷卡吗？"
      },
      {
        "speaker": "Currency clerk",
        "english": "Yes, and tell your bank before you travel so they do not block your card. Here is your yen and receipt.",
        "chinese": "可以，出行前告诉银行，免得他们冻结你的卡。这是日元和收据。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the checking foreign exchange fees before a trip goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through checking foreign exchange fees before a trip in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to checking foreign exchange fees before a trip, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during checking foreign exchange fees before a trip."
      }
    ]
  },
  {
    "id": "m5-oral-069",
    "title": "Reporting mould on a bedroom wall",
    "titleZh": "报告卧室墙面发霉",
    "situation": "Dark mould has spread above the window in your rented bedroom in Manchester, and you contact the letting agent to report it, ask for a repair and protect your deposit.",
    "situationZh": "你曼彻斯特租住卧室的窗户上方长了一片黑霉，你联系房屋中介报告问题、要求维修并保护押金。",
    "roles": [
      {
        "name": "Tenant",
        "nameZh": "租客",
        "description": "Opens the exchange about reporting mould on a bedroom wall, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“报告卧室墙面发霉”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Letting agent",
        "nameZh": "房屋中介",
        "description": "Responds to the request about reporting mould on a bedroom wall, offers options and confirms the next step.",
        "descriptionZh": "回应关于“报告卧室墙面发霉”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I am calling to report mould on the bedroom wall above the window in my flat.",
        "chinese": "你好，我打电话是想报告我公寓卧室窗户上方墙面发霉。",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "How large is the patch, and have you noticed condensation on that wall in the morning?",
        "chinese": "霉斑有多大，您早上注意到那面墙有冷凝水吗？",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "It is about the size of a dinner plate and keeps growing, and the window sill is wet every morning.",
        "chinese": "大约一个餐盘大小，还在不断扩大，窗台每天早上都是湿的。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "That suggests condensation as well as a possible leak. We will ask the landlord to send a damp specialist within seven days.",
        "chinese": "这说明除了可能渗漏，还有冷凝问题。我们会请房东在七天内派防潮专家查看。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "I will email them tonight. Could you confirm in writing that I reported the mould today?",
        "chinese": "我今晚就发邮件。您能书面确认我今天报告了发霉问题吗？",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Reporting mould on a bedroom wall” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Reporting mould on a bedroom wall” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Reporting mould on a bedroom wall” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“报告卧室墙面发霉”的情境，再练习开场句直到自然流畅。",
      "在“报告卧室墙面发霉”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“报告卧室墙面发霉”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "housing",
    "modelDialogue": [
      {
        "speaker": "Tenant",
        "english": "Hello, I am calling to report mould on the bedroom wall above the window in my flat.",
        "chinese": "你好，我打电话是想报告我公寓卧室窗户上方墙面发霉。"
      },
      {
        "speaker": "Letting agent",
        "english": "How large is the patch, and have you noticed condensation on that wall in the morning?",
        "chinese": "霉斑有多大，您早上注意到那面墙有冷凝水吗？"
      },
      {
        "speaker": "Tenant",
        "english": "It is about the size of a dinner plate and keeps growing, and the window sill is wet every morning.",
        "chinese": "大约一个餐盘大小，还在不断扩大，窗台每天早上都是湿的。"
      },
      {
        "speaker": "Letting agent",
        "english": "That suggests condensation as well as a possible leak. We will ask the landlord to send a damp specialist within seven days.",
        "chinese": "这说明除了可能渗漏，还有冷凝问题。我们会请房东在七天内派防潮专家查看。"
      },
      {
        "speaker": "Tenant",
        "english": "I have been opening the window and wiping the wall, but I am worried the landlord will blame me for the damage.",
        "chinese": "我一直开窗并擦墙，但我担心房东会把损坏归咎于我。"
      },
      {
        "speaker": "Letting agent",
        "english": "Keep photos with dates and a short record of when you air the room, so your deposit is protected.",
        "chinese": "请保留带日期的照片，并简单记录开窗通风时间，这样押金就有保障。"
      },
      {
        "speaker": "Tenant",
        "english": "I will email them tonight. Could you confirm in writing that I reported the mould today?",
        "chinese": "我今晚就发邮件。您能书面确认我今天报告了发霉问题吗？"
      },
      {
        "speaker": "Letting agent",
        "english": "I will send an acknowledgment now and tell you the date of the specialist's visit as soon as it is booked.",
        "chinese": "我现在就发确认，专家一预约好就告诉您上门日期。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the reporting mould on a bedroom wall goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through reporting mould on a bedroom wall in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to reporting mould on a bedroom wall, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during reporting mould on a bedroom wall."
      }
    ]
  },
  {
    "id": "m5-oral-070",
    "title": "Asking to install a bicycle rack in the hallway",
    "titleZh": "申请在楼道安装自行车架",
    "situation": "You and two neighbours in your Vienna apartment building want to put a wall-mounted rack for three bicycles in the entrance hallway, and you ask the building manager whether this is allowed.",
    "situationZh": "你和两位邻居想在维也纳公寓楼入口楼道安装一个可放三辆自行车的壁挂车架，你问楼宇经理是否允许。",
    "roles": [
      {
        "name": "Resident",
        "nameZh": "住户",
        "description": "Opens the exchange about asking to install a bicycle rack in the hallway, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“申请在楼道安装自行车架”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Building manager",
        "nameZh": "楼宇经理",
        "description": "Responds to the request about asking to install a bicycle rack in the hallway, offers options and confirms the next step.",
        "descriptionZh": "回应关于“申请在楼道安装自行车架”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, three of us in the building would like to put a small bicycle rack in the entrance hallway.",
        "chinese": "你好，楼里我们三个人想在入口楼道安装一个小自行车架。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "Where exactly would it go, and would it block the pram or the fire exit?",
        "chinese": "具体装在哪里，会不会挡住婴儿车或消防出口？",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "On the wall opposite the letterboxes, about one metre from the fire door. It only sticks out thirty centimetres.",
        "chinese": "在信箱对面的墙上，离消防门大约一米。它只凸出三十厘米。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "That might be acceptable if the fire officer agrees. Send me a photo of the wall with measurements.",
        "chinese": "如果消防检查员同意，可能可以。请把墙的照片和尺寸发给我。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "That is reasonable. Could we meet on Thursday to check the height before the technician starts?",
        "chinese": "这合理。我们周四能见个面，在技术员动工前确认高度吗？",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Asking to install a bicycle rack in the hallway” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Asking to install a bicycle rack in the hallway” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Asking to install a bicycle rack in the hallway” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“申请在楼道安装自行车架”的情境，再练习开场句直到自然流畅。",
      "在“申请在楼道安装自行车架”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“申请在楼道安装自行车架”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "housing",
    "modelDialogue": [
      {
        "speaker": "Resident",
        "english": "Hello, three of us in the building would like to put a small bicycle rack in the entrance hallway.",
        "chinese": "你好，楼里我们三个人想在入口楼道安装一个小自行车架。"
      },
      {
        "speaker": "Building manager",
        "english": "Where exactly would it go, and would it block the pram or the fire exit?",
        "chinese": "具体装在哪里，会不会挡住婴儿车或消防出口？"
      },
      {
        "speaker": "Resident",
        "english": "On the wall opposite the letterboxes, about one metre from the fire door. It only sticks out thirty centimetres.",
        "chinese": "在信箱对面的墙上，离消防门大约一米。它只凸出三十厘米。"
      },
      {
        "speaker": "Building manager",
        "english": "That might be acceptable if the fire officer agrees. Send me a photo of the wall with measurements.",
        "chinese": "如果消防检查员同意，可能可以。请把墙的照片和尺寸发给我。"
      },
      {
        "speaker": "Resident",
        "english": "I can take a photo after work today. Who would pay for the rack if it is approved?",
        "chinese": "我今天下班后可以拍照。如果批准，车架由谁付钱？"
      },
      {
        "speaker": "Building manager",
        "english": "The residents would pay for the rack, and our technician would fit it so it is safe.",
        "chinese": "由居民购买车架，由我们的技术员安装以保证安全。"
      },
      {
        "speaker": "Resident",
        "english": "That is reasonable. Could we meet on Thursday to check the height before the technician starts?",
        "chinese": "这合理。我们周四能见个面，在技术员动工前确认高度吗？"
      },
      {
        "speaker": "Building manager",
        "english": "Thursday at four works. I will bring a tape measure and the fire safety rules to show you.",
        "chinese": "周四四点可以。我会带卷尺和消防安全规定给您看。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the asking to install a bicycle rack in the hallway goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through asking to install a bicycle rack in the hallway in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to asking to install a bicycle rack in the hallway, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during asking to install a bicycle rack in the hallway."
      }
    ]
  },
  {
    "id": "m5-oral-071",
    "title": "Welcoming a new colleague at lunch",
    "titleZh": "午餐时欢迎新同事",
    "situation": "A new colleague from Chicago has joined your marketing team in Madrid, and you sit next to her in the staff kitchen at lunch to introduce yourself and invite her to the team's coffee walk.",
    "situationZh": "一位来自芝加哥的新同事加入了你在马德里的市场团队，午饭时你坐在员工厨房她旁边，自我介绍并邀请她参加团队的咖啡散步。",
    "roles": [
      {
        "name": "Team member",
        "nameZh": "团队成员",
        "description": "Opens the exchange about welcoming a new colleague at lunch, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“午餐时欢迎新同事”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "New colleague",
        "nameZh": "新同事",
        "description": "Responds to the request about welcoming a new colleague at lunch, offers options and confirms the next step.",
        "descriptionZh": "回应关于“午餐时欢迎新同事”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hi, I am Maya from the campaigns team. Is this your first week at the Madrid office?",
        "chinese": "你好，我是活动团队的玛雅。这是你在马德里办公室的第一周吗？",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "Yes, I arrived on Sunday. Everyone has been very friendly, but I am still learning where everything is.",
        "chinese": "是的，我周日到的。大家都很友好，但我还在熟悉各个地方。",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "Do you know where the good coffee is yet? A few of us walk to a café at three every day.",
        "chinese": "你知道哪儿有好咖啡了吗？我们几个人每天三点都会走去一家咖啡馆。",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "I would love to join you. I have only tried the machine in the kitchen, which is a little strong for me.",
        "chinese": "我很想一起去。我只试过厨房里的咖啡机，对我来说有点浓。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "Perfect. I will send you the calendar invite for the coffee walk and introduce you to the others at three.",
        "chinese": "太好了。我把咖啡散步的日历邀请发给你，三点时介绍你认识其他人。",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Welcoming a new colleague at lunch” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Welcoming a new colleague at lunch” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Welcoming a new colleague at lunch” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“午餐时欢迎新同事”的情境，再练习开场句直到自然流畅。",
      "在“午餐时欢迎新同事”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“午餐时欢迎新同事”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "social",
    "modelDialogue": [
      {
        "speaker": "Team member",
        "english": "Hi, I am Maya from the campaigns team. Is this your first week at the Madrid office?",
        "chinese": "你好，我是活动团队的玛雅。这是你在马德里办公室的第一周吗？"
      },
      {
        "speaker": "New colleague",
        "english": "Yes, I arrived on Sunday. Everyone has been very friendly, but I am still learning where everything is.",
        "chinese": "是的，我周日到的。大家都很友好，但我还在熟悉各个地方。"
      },
      {
        "speaker": "Team member",
        "english": "Do you know where the good coffee is yet? A few of us walk to a café at three every day.",
        "chinese": "你知道哪儿有好咖啡了吗？我们几个人每天三点都会走去一家咖啡馆。"
      },
      {
        "speaker": "New colleague",
        "english": "I would love to join you. I have only tried the machine in the kitchen, which is a little strong for me.",
        "chinese": "我很想一起去。我只试过厨房里的咖啡机，对我来说有点浓。"
      },
      {
        "speaker": "Team member",
        "english": "The café does a milder filter coffee and great orange cake. Do you have plans after work today?",
        "chinese": "那家咖啡馆有口味淡一些的滴滤咖啡和很棒的橙子蛋糕。你今天下班后有安排吗？"
      },
      {
        "speaker": "New colleague",
        "english": "I need to collect my residence card, but I should be free by five thirty.",
        "chinese": "我得去取居留卡，不过五点半前应该有空。"
      },
      {
        "speaker": "Team member",
        "english": "Perfect. I will send you the calendar invite for the coffee walk and introduce you to the others at three.",
        "chinese": "太好了。我把咖啡散步的日历邀请发给你，三点时介绍你认识其他人。"
      },
      {
        "speaker": "New colleague",
        "english": "Thank you, that would make my first week much easier. See you by the lifts at three.",
        "chinese": "谢谢，这会让我第一周轻松很多。三点电梯口见。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the welcoming a new colleague at lunch goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through welcoming a new colleague at lunch in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to welcoming a new colleague at lunch, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during welcoming a new colleague at lunch."
      }
    ]
  },
  {
    "id": "m5-oral-072",
    "title": "Apologising to a friend for cancelling plans",
    "titleZh": "为取消约定向朋友道歉",
    "situation": "You were supposed to go to a concert in Glasgow with your friend on Saturday, but you have to cancel because your sister needs help moving house; you call to apologise and suggest another plan.",
    "situationZh": "你本来周六要和格拉斯哥的朋友去听音乐会，但因为姐姐搬家需要帮忙，你必须取消；你打电话道歉并提出另一个安排。",
    "roles": [
      {
        "name": "Friend A",
        "nameZh": "朋友甲",
        "description": "Opens the exchange about apologising to a friend for cancelling plans, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“为取消约定向朋友道歉”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Friend B",
        "nameZh": "朋友乙",
        "description": "Responds to the request about apologising to a friend for cancelling plans, offers options and confirms the next step.",
        "descriptionZh": "回应关于“为取消约定向朋友道歉”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hi, I am really sorry, but I cannot make the concert on Saturday after all.",
        "chinese": "嗨，真的很抱歉，我周六还是去不了音乐会了。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "Oh no, what happened? I was looking forward to it.",
        "chinese": "哎呀，出什么事了？我本来很期待的。",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "My sister's removal van was cancelled, so I promised to help her move into her new flat that afternoon.",
        "chinese": "我姐姐的搬家货车取消了，所以我答应那天下午帮她搬进新公寓。",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "That is a good reason. Do not worry about the ticket, but I do not want to go alone.",
        "chinese": "这理由很充分。别担心票，但我不想一个人去。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "Sunday works for me. I will book a table at the Italian place near your flat for seven o'clock.",
        "chinese": "周日我可以。我订你公寓附近那家意大利餐厅七点的桌。",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Apologising to a friend for cancelling plans” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Apologising to a friend for cancelling plans” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Apologising to a friend for cancelling plans” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“为取消约定向朋友道歉”的情境，再练习开场句直到自然流畅。",
      "在“为取消约定向朋友道歉”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“为取消约定向朋友道歉”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "social",
    "modelDialogue": [
      {
        "speaker": "Friend A",
        "english": "Hi, I am really sorry, but I cannot make the concert on Saturday after all.",
        "chinese": "嗨，真的很抱歉，我周六还是去不了音乐会了。"
      },
      {
        "speaker": "Friend B",
        "english": "Oh no, what happened? I was looking forward to it.",
        "chinese": "哎呀，出什么事了？我本来很期待的。"
      },
      {
        "speaker": "Friend A",
        "english": "My sister's removal van was cancelled, so I promised to help her move into her new flat that afternoon.",
        "chinese": "我姐姐的搬家货车取消了，所以我答应那天下午帮她搬进新公寓。"
      },
      {
        "speaker": "Friend B",
        "english": "That is a good reason. Do not worry about the ticket, but I do not want to go alone.",
        "chinese": "这理由很充分。别担心票，但我不想一个人去。"
      },
      {
        "speaker": "Friend A",
        "english": "Could I pay for your ticket and another friend's, and we go to the next concert in October together?",
        "chinese": "我出钱给你和另一个朋友买票，我们十月一起去看下一场音乐会，好吗？"
      },
      {
        "speaker": "Friend B",
        "english": "You do not need to pay for both, but I know someone who would love to come. Are you free for dinner on Sunday instead?",
        "chinese": "你不用给两个人买，不过我认识一个人肯定愿意来。你周日有空一起吃晚饭吗？"
      },
      {
        "speaker": "Friend A",
        "english": "Sunday works for me. I will book a table at the Italian place near your flat for seven o'clock.",
        "chinese": "周日我可以。我订你公寓附近那家意大利餐厅七点的桌。"
      },
      {
        "speaker": "Friend B",
        "english": "It is a date. Good luck with the move, and text me if you need a hand.",
        "chinese": "就这么定了。搬家顺利，需要帮忙就给我发消息。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the apologising to a friend for cancelling plans goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through apologising to a friend for cancelling plans in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to apologising to a friend for cancelling plans, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during apologising to a friend for cancelling plans."
      }
    ]
  },
  {
    "id": "m5-oral-073",
    "title": "Returning an overdue library book",
    "titleZh": "归还逾期图书馆图书",
    "situation": "You are returning a novel to a library in Bristol two weeks late because you left it at your parents' house, and you ask the librarian about the fine and whether you can still borrow today.",
    "situationZh": "你把一本小说落在父母家，结果逾期两周才还到布里斯托一家图书馆，你问图书管理员罚款多少以及今天还能不能借书。",
    "roles": [
      {
        "name": "Borrower",
        "nameZh": "借书人",
        "description": "Opens the exchange about returning an overdue library book, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“归还逾期图书馆图书”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Librarian",
        "nameZh": "图书管理员",
        "description": "Responds to the request about returning an overdue library book, offers options and confirms the next step.",
        "descriptionZh": "回应关于“归还逾期图书馆图书”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I am sorry, this book is two weeks overdue. I left it at my parents' house.",
        "chinese": "你好，对不起，这本书逾期两周了，我把它落在父母家了。",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "Thank you for bringing it back. Let me check your account and see whether anyone reserved it.",
        "chinese": "谢谢你还回来。我查一下你的账户，看看有没有人预约过。",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "I hope I did not keep someone waiting. How much is the fine?",
        "chinese": "希望没让别人久等。罚款是多少？",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "The fine is four pounds fifty, and there is no extra charge because you returned it before the reminder letter.",
        "chinese": "罚款四英镑五十便士，因为你在催还信前归还，没有额外费用。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "I will pay now. Could you also renew the two books I still have at home until next Friday?",
        "chinese": "我现在就付。您还能把我家里那两本书续借到下周五吗？",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Returning an overdue library book” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Returning an overdue library book” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Returning an overdue library book” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“归还逾期图书馆图书”的情境，再练习开场句直到自然流畅。",
      "在“归还逾期图书馆图书”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“归还逾期图书馆图书”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "daily",
    "modelDialogue": [
      {
        "speaker": "Borrower",
        "english": "Hello, I am sorry, this book is two weeks overdue. I left it at my parents' house.",
        "chinese": "你好，对不起，这本书逾期两周了，我把它落在父母家了。"
      },
      {
        "speaker": "Librarian",
        "english": "Thank you for bringing it back. Let me check your account and see whether anyone reserved it.",
        "chinese": "谢谢你还回来。我查一下你的账户，看看有没有人预约过。"
      },
      {
        "speaker": "Borrower",
        "english": "I hope I did not keep someone waiting. How much is the fine?",
        "chinese": "希望没让别人久等。罚款是多少？"
      },
      {
        "speaker": "Librarian",
        "english": "The fine is four pounds fifty, and there is no extra charge because you returned it before the reminder letter.",
        "chinese": "罚款四英镑五十便士，因为你在催还信前归还，没有额外费用。"
      },
      {
        "speaker": "Borrower",
        "english": "Can I pay the fine by card, and am I still allowed to borrow books today?",
        "chinese": "我能刷卡交罚款吗，今天还能借书吗？"
      },
      {
        "speaker": "Librarian",
        "english": "Yes, you can pay at the desk, and your account stays active as long as the fine is cleared.",
        "chinese": "可以，您可以在服务台付款，只要结清罚款，账户就保持正常。"
      },
      {
        "speaker": "Borrower",
        "english": "I will pay now. Could you also renew the two books I still have at home until next Friday?",
        "chinese": "我现在就付。您还能把我家里那两本书续借到下周五吗？"
      },
      {
        "speaker": "Librarian",
        "english": "I have renewed them for you. The new due date is written on this slip and also sent by email.",
        "chinese": "我已经帮你续借了。新的到期日写在这张纸条上，也会发到你的邮箱。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the returning an overdue library book goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through returning an overdue library book in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to returning an overdue library book, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during returning an overdue library book."
      }
    ]
  },
  {
    "id": "m5-oral-074",
    "title": "Buying a second-hand bicycle",
    "titleZh": "购买二手自行车",
    "situation": "You see an advert for a used city bicycle in Utrecht and meet the seller in a courtyard to test the brakes and gears, check the frame number and agree a price.",
    "situationZh": "你看到乌得勒支一则二手城市自行车广告，与卖家约在院子里见面，测试刹车和变速、核对车架号并商定价格。",
    "roles": [
      {
        "name": "Buyer",
        "nameZh": "买家",
        "description": "Opens the exchange about buying a second-hand bicycle, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“购买二手自行车”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Seller",
        "nameZh": "卖家",
        "description": "Responds to the request about buying a second-hand bicycle, offers options and confirms the next step.",
        "descriptionZh": "回应关于“购买二手自行车”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hi, thanks for meeting me. Could I take it for a short ride around the courtyard first?",
        "chinese": "你好，谢谢你出来见面。我能先在院子里骑一小圈吗？",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "Of course. The saddle is set for someone taller, so you may want to lower it.",
        "chinese": "当然可以。车座是按更高的人调的，你可能需要调低。",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "The brakes feel good, but the chain slips when I change into the third gear.",
        "chinese": "刹车感觉不错，但挂到第三挡时链条会打滑。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "It has done that since last month. A new chain would cost about fifteen euros, so I can lower the price by twenty.",
        "chinese": "从上个月起就这样。换条新链条大约十五欧元，所以我可以便宜二十欧元。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "I will take it for one hundred and thirty euros if you can include the lock and the rack.",
        "chinese": "如果你能把车锁和后货架一起给我，我就一百三十欧元买。",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Buying a second-hand bicycle” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Buying a second-hand bicycle” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Buying a second-hand bicycle” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“购买二手自行车”的情境，再练习开场句直到自然流畅。",
      "在“购买二手自行车”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“购买二手自行车”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "daily",
    "modelDialogue": [
      {
        "speaker": "Buyer",
        "english": "Hi, thanks for meeting me. Could I take it for a short ride around the courtyard first?",
        "chinese": "你好，谢谢你出来见面。我能先在院子里骑一小圈吗？"
      },
      {
        "speaker": "Seller",
        "english": "Of course. The saddle is set for someone taller, so you may want to lower it.",
        "chinese": "当然可以。车座是按更高的人调的，你可能需要调低。"
      },
      {
        "speaker": "Buyer",
        "english": "The brakes feel good, but the chain slips when I change into the third gear.",
        "chinese": "刹车感觉不错，但挂到第三挡时链条会打滑。"
      },
      {
        "speaker": "Seller",
        "english": "It has done that since last month. A new chain would cost about fifteen euros, so I can lower the price by twenty.",
        "chinese": "从上个月起就这样。换条新链条大约十五欧元，所以我可以便宜二十欧元。"
      },
      {
        "speaker": "Buyer",
        "english": "That is fair. Do you have the original purchase receipt, and is the frame number registered?",
        "chinese": "挺公道。你有原始购车收据吗，车架号登记了吗？"
      },
      {
        "speaker": "Seller",
        "english": "I have the receipt from the shop and the registration card. The number is stamped under the pedals.",
        "chinese": "我有商店收据和登记卡。号码刻在脚踏板下方。"
      },
      {
        "speaker": "Buyer",
        "english": "I will take it for one hundred and thirty euros if you can include the lock and the rack.",
        "chinese": "如果你能把车锁和后货架一起给我，我就一百三十欧元买。"
      },
      {
        "speaker": "Seller",
        "english": "Agreed. I will write a short receipt with both our names and the frame number.",
        "chinese": "成交。我写一张简短收据，写上我们双方的名字和车架号。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the buying a second-hand bicycle goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through buying a second-hand bicycle in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to buying a second-hand bicycle, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during buying a second-hand bicycle."
      }
    ]
  },
  {
    "id": "m5-oral-075",
    "title": "Changing a laundry collection day",
    "titleZh": "更改洗衣店取衣日",
    "situation": "You dropped off a winter coat at a dry cleaner in Dublin to be collected on Thursday, but you will be away, so you visit the shop to ask whether it can be kept until Monday or delivered to your office.",
    "situationZh": "你把一件冬季大衣送到都柏林一家干洗店，原定周四取，但你那天不在，于是你去店里问能否留到周一或送到你办公室。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about changing a laundry collection day, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“更改洗衣店取衣日”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Laundry assistant",
        "nameZh": "洗衣店店员",
        "description": "Responds to the request about changing a laundry collection day, offers options and confirms the next step.",
        "descriptionZh": "回应关于“更改洗衣店取衣日”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I left a grey winter coat here on Monday for collection on Thursday, but I will be away.",
        "chinese": "你好，我周一送来一件灰色冬季大衣，约好周四取，但我那天不在。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "Let me find the ticket. Do you want to collect it later, or could someone pick it up for you?",
        "chinese": "我找一下票据。您想晚点取，还是让别人替您取？",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "Could you keep it until Monday morning, or is there a limit on how long you hold things?",
        "chinese": "您能帮我留到周一早上吗，还是你们保管有时限？",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "We hold items for fourteen days without charge. After that there is a small storage fee.",
        "chinese": "我们免费保管十四天。之后会收少量保管费。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "Thank you. Could you send me a text message when it is ready, in case I finish work early on Friday?",
        "chinese": "谢谢。如果周五我提前下班，您能在我衣服洗好时发条短信吗？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Changing a laundry collection day” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Changing a laundry collection day” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Changing a laundry collection day” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“更改洗衣店取衣日”的情境，再练习开场句直到自然流畅。",
      "在“更改洗衣店取衣日”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“更改洗衣店取衣日”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "daily",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Hello, I left a grey winter coat here on Monday for collection on Thursday, but I will be away.",
        "chinese": "你好，我周一送来一件灰色冬季大衣，约好周四取，但我那天不在。"
      },
      {
        "speaker": "Laundry assistant",
        "english": "Let me find the ticket. Do you want to collect it later, or could someone pick it up for you?",
        "chinese": "我找一下票据。您想晚点取，还是让别人替您取？"
      },
      {
        "speaker": "Customer",
        "english": "Could you keep it until Monday morning, or is there a limit on how long you hold things?",
        "chinese": "您能帮我留到周一早上吗，还是你们保管有时限？"
      },
      {
        "speaker": "Laundry assistant",
        "english": "We hold items for fourteen days without charge. After that there is a small storage fee.",
        "chinese": "我们免费保管十四天。之后会收少量保管费。"
      },
      {
        "speaker": "Customer",
        "english": "Monday is only four days later, so that is fine. What time do you open on Monday?",
        "chinese": "周一只是晚四天，所以没问题。你们周一几点开门？"
      },
      {
        "speaker": "Laundry assistant",
        "english": "We open at eight, and your coat will be ready on the rack behind the counter.",
        "chinese": "我们八点开门，您的大衣会放在柜台后面的架子上。"
      },
      {
        "speaker": "Customer",
        "english": "Thank you. Could you send me a text message when it is ready, in case I finish work early on Friday?",
        "chinese": "谢谢。如果周五我提前下班，您能在我衣服洗好时发条短信吗？"
      },
      {
        "speaker": "Laundry assistant",
        "english": "I will add a note to send a text on Wednesday afternoon when the cleaning is finished.",
        "chinese": "我会加备注，周三下午洗好后给您发短信。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the changing a laundry collection day goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through changing a laundry collection day in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to changing a laundry collection day, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during changing a laundry collection day."
      }
    ]
  },
  {
    "id": "m5-oral-076",
    "title": "Asking a librarian for sources on a history essay",
    "titleZh": "向图书管理员请教历史论文资料",
    "situation": "You are writing an essay on the history of public transport in Lyon at a university library and ask a librarian for help finding primary sources and narrowing your search.",
    "situationZh": "你在大学图书馆写一篇关于里昂公共交通史的论文，向图书管理员请教如何查找原始资料并缩小检索范围。",
    "roles": [
      {
        "name": "Student",
        "nameZh": "学生",
        "description": "Opens the exchange about asking a librarian for sources on a history essay, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“向图书管理员请教历史论文资料”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Librarian",
        "nameZh": "图书管理员",
        "description": "Responds to the request about asking a librarian for sources on a history essay, offers options and confirms the next step.",
        "descriptionZh": "回应关于“向图书管理员请教历史论文资料”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I am writing an essay on the history of public transport in Lyon and need some primary sources.",
        "chinese": "你好，我在写一篇关于里昂公共交通史的论文，需要一些原始资料。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "What period are you covering, and have you used our archive catalogue before?",
        "chinese": "你研究哪个时期，以前用过我们的档案目录吗？",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "Mostly nineteen hundred to nineteen forty, and I have only used the book search so far.",
        "chinese": "主要是一九〇〇年到一九四〇年，到目前为止我只用过图书检索。",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "Then start with the council minutes and tram company reports; I can show you how to filter by date and keyword.",
        "chinese": "那先从市议会会议记录和有轨电车公司报告入手；我可以教你如何按日期和关键词筛选。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "I will request two maps for Thursday. Could you recommend one secondary book to explain the political background?",
        "chinese": "我申请两幅地图周四看。您能推荐一本讲政治背景的二手著作吗？",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Asking a librarian for sources on a history essay” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Asking a librarian for sources on a history essay” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Asking a librarian for sources on a history essay” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“向图书管理员请教历史论文资料”的情境，再练习开场句直到自然流畅。",
      "在“向图书管理员请教历史论文资料”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“向图书管理员请教历史论文资料”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "academic",
    "modelDialogue": [
      {
        "speaker": "Student",
        "english": "Hello, I am writing an essay on the history of public transport in Lyon and need some primary sources.",
        "chinese": "你好，我在写一篇关于里昂公共交通史的论文，需要一些原始资料。"
      },
      {
        "speaker": "Librarian",
        "english": "What period are you covering, and have you used our archive catalogue before?",
        "chinese": "你研究哪个时期，以前用过我们的档案目录吗？"
      },
      {
        "speaker": "Student",
        "english": "Mostly nineteen hundred to nineteen forty, and I have only used the book search so far.",
        "chinese": "主要是一九〇〇年到一九四〇年，到目前为止我只用过图书检索。"
      },
      {
        "speaker": "Librarian",
        "english": "Then start with the council minutes and tram company reports; I can show you how to filter by date and keyword.",
        "chinese": "那先从市议会会议记录和有轨电车公司报告入手；我可以教你如何按日期和关键词筛选。"
      },
      {
        "speaker": "Student",
        "english": "Could I also look at old maps and timetables? I want to show how routes changed after the bridge opened.",
        "chinese": "我还能看旧地图和时刻表吗？我想展示大桥开通后线路如何变化。"
      },
      {
        "speaker": "Librarian",
        "english": "Yes, those are kept in the map room downstairs. You will need to request them a day in advance.",
        "chinese": "可以，那些资料放在楼下地图室。你需要提前一天申请。"
      },
      {
        "speaker": "Student",
        "english": "I will request two maps for Thursday. Could you recommend one secondary book to explain the political background?",
        "chinese": "我申请两幅地图周四看。您能推荐一本讲政治背景的二手著作吗？"
      },
      {
        "speaker": "Librarian",
        "english": "Try the recent history of French cities on shelf nine; I will write down the title and the call number for you.",
        "chinese": "可以看九号书架上那本法国城市近史；我把书名和索书号写给你。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the asking a librarian for sources on a history essay goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through asking a librarian for sources on a history essay in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to asking a librarian for sources on a history essay, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during asking a librarian for sources on a history essay."
      }
    ]
  },
  {
    "id": "m5-oral-077",
    "title": "Presenting a poster at a student conference",
    "titleZh": "在学生会议上讲解海报",
    "situation": "You are presenting a poster on urban heat islands at a student geography conference in Utrecht, and a visiting researcher stops by to ask about your data and how you measured temperatures.",
    "situationZh": "你在乌得勒支一场学生地理会议上展示关于城市热岛的海报，一位来访研究人员停下来询问你的数据以及温度测量的方法。",
    "roles": [
      {
        "name": "Presenter",
        "nameZh": "报告人",
        "description": "Opens the exchange about presenting a poster at a student conference, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“在学生会议上讲解海报”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Visiting researcher",
        "nameZh": "来访研究员",
        "description": "Responds to the request about presenting a poster at a student conference, offers options and confirms the next step.",
        "descriptionZh": "回应关于“在学生会议上讲解海报”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Thanks for stopping by. This poster compares night-time temperatures in three neighbourhoods in Utrecht.",
        "chinese": "谢谢您停下来看。这张海报比较了乌得勒支三个街区的夜间温度。",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "The difference between the park and the market square is striking. How often did your sensors record data?",
        "chinese": "公园和市场广场之间的差异很惊人。你们的传感器多久记录一次数据？",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "Every ten minutes from June to August, and we placed two sensors in each area at the same height.",
        "chinese": "从六月到八月每十分钟一次，而且每个区域我们都在同一高度放了两台传感器。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "Did you account for wind direction on hot nights? It can move heat from the roads into side streets.",
        "chinese": "你们考虑过热天的风向吗？它会把道路的热量带到小街里。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "Yes, please. I am also thinking of adding a small map of sensor locations to the corner later.",
        "chinese": "需要，谢谢。我还想稍后在角落加一张传感器位置的小地图。",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Presenting a poster at a student conference” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Presenting a poster at a student conference” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Presenting a poster at a student conference” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“在学生会议上讲解海报”的情境，再练习开场句直到自然流畅。",
      "在“在学生会议上讲解海报”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“在学生会议上讲解海报”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "advanced",
    "category": "academic",
    "modelDialogue": [
      {
        "speaker": "Presenter",
        "english": "Thanks for stopping by. This poster compares night-time temperatures in three neighbourhoods in Utrecht.",
        "chinese": "谢谢您停下来看。这张海报比较了乌得勒支三个街区的夜间温度。"
      },
      {
        "speaker": "Visiting researcher",
        "english": "The difference between the park and the market square is striking. How often did your sensors record data?",
        "chinese": "公园和市场广场之间的差异很惊人。你们的传感器多久记录一次数据？"
      },
      {
        "speaker": "Presenter",
        "english": "Every ten minutes from June to August, and we placed two sensors in each area at the same height.",
        "chinese": "从六月到八月每十分钟一次，而且每个区域我们都在同一高度放了两台传感器。"
      },
      {
        "speaker": "Visiting researcher",
        "english": "Did you account for wind direction on hot nights? It can move heat from the roads into side streets.",
        "chinese": "你们考虑过热天的风向吗？它会把道路的热量带到小街里。"
      },
      {
        "speaker": "Presenter",
        "english": "We did not have wind data for every site, but we checked the weather station at the university and noted the evening breeze.",
        "chinese": "我们并非每个地点都有风的数据，但我们查了大学气象站，并记录了傍晚的微风。"
      },
      {
        "speaker": "Visiting researcher",
        "english": "That is honest. Would you like some advice on how to present the uncertainty without weakening your message?",
        "chinese": "这很诚实。需要我提点建议，讲讲如何呈现不确定性又不削弱你的结论吗？"
      },
      {
        "speaker": "Presenter",
        "english": "Yes, please. I am also thinking of adding a small map of sensor locations to the corner later.",
        "chinese": "需要，谢谢。我还想稍后在角落加一张传感器位置的小地图。"
      },
      {
        "speaker": "Visiting researcher",
        "english": "That would help. Add the height and exposure beside each marker, and avoid concluding that the park alone causes the cooling.",
        "chinese": "那会有帮助。在每个标记旁注明高度和暴露情况，也不要直接断定降温只是公园造成的。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the presenting a poster at a student conference goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through presenting a poster at a student conference in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to presenting a poster at a student conference, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during presenting a poster at a student conference."
      }
    ]
  },
  {
    "id": "m5-oral-078",
    "title": "Joining a language exchange programme",
    "titleZh": "报名参加语言交换项目",
    "situation": "You have just arrived at a university in Salamanca and visit the language centre to sign up for a weekly exchange with a local student so you can practise Spanish and help with English.",
    "situationZh": "你刚到萨拉曼卡一所大学，去语言中心报名参加每周一次的语言交换，跟本地学生练西班牙语并帮忙练英语。",
    "roles": [
      {
        "name": "Student",
        "nameZh": "学生",
        "description": "Opens the exchange about joining a language exchange programme, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“报名参加语言交换项目”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Programme coordinator",
        "nameZh": "项目协调员",
        "description": "Responds to the request about joining a language exchange programme, offers options and confirms the next step.",
        "descriptionZh": "回应关于“报名参加语言交换项目”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I am interested in joining the weekly language exchange programme.",
        "chinese": "你好，我想参加每周一次的语言交换项目。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "Great. What is your first language, and how well do you speak Spanish?",
        "chinese": "好的。你的母语是什么，西班牙语说得怎么样？",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "My first language is Chinese, I speak English fluently, and my Spanish is around A two level.",
        "chinese": "我的母语是中文，英语流利，西班牙语大概是A2水平。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "We have a student from Valencia who wants to improve her English, and she is happy to start with beginners.",
        "chinese": "我们有一位来自瓦伦西亚的学生想提高英语，她愿意从初学者水平开始。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "Tuesdays are good for me. Could I join the social evening this week before I am matched?",
        "chinese": "周二我可以。匹配前我能先参加这周的语言角晚间活动吗？",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Joining a language exchange programme” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Joining a language exchange programme” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Joining a language exchange programme” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“报名参加语言交换项目”的情境，再练习开场句直到自然流畅。",
      "在“报名参加语言交换项目”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“报名参加语言交换项目”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "academic",
    "modelDialogue": [
      {
        "speaker": "Student",
        "english": "Hello, I am interested in joining the weekly language exchange programme.",
        "chinese": "你好，我想参加每周一次的语言交换项目。"
      },
      {
        "speaker": "Programme coordinator",
        "english": "Great. What is your first language, and how well do you speak Spanish?",
        "chinese": "好的。你的母语是什么，西班牙语说得怎么样？"
      },
      {
        "speaker": "Student",
        "english": "My first language is Chinese, I speak English fluently, and my Spanish is around A two level.",
        "chinese": "我的母语是中文，英语流利，西班牙语大概是A2水平。"
      },
      {
        "speaker": "Programme coordinator",
        "english": "We have a student from Valencia who wants to improve her English, and she is happy to start with beginners.",
        "chinese": "我们有一位来自瓦伦西亚的学生想提高英语，她愿意从初学者水平开始。"
      },
      {
        "speaker": "Student",
        "english": "That sounds perfect. When and where do pairs usually meet?",
        "chinese": "那太理想了。搭档通常什么时候在哪里见面？"
      },
      {
        "speaker": "Programme coordinator",
        "english": "Most pairs meet in the language café on Tuesdays at six, but you can arrange other times.",
        "chinese": "大多数搭档周二六点在语言咖啡馆见面，不过你们也可以另约时间。"
      },
      {
        "speaker": "Student",
        "english": "Tuesdays are good for me. Could I join the social evening this week before I am matched?",
        "chinese": "周二我可以。匹配前我能先参加这周的语言角晚间活动吗？"
      },
      {
        "speaker": "Programme coordinator",
        "english": "Of course. I will add you to the list and send your match's email this afternoon.",
        "chinese": "当然。我把你加进名单，今天下午把你的搭档邮箱发给你。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the joining a language exchange programme goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through joining a language exchange programme in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to joining a language exchange programme, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during joining a language exchange programme."
      }
    ]
  },
  {
    "id": "m5-oral-079",
    "title": "Discussing a failed lab experiment with a partner",
    "titleZh": "与搭档讨论失败的实验",
    "situation": "Your titration experiment in a chemistry course in Glasgow gave completely different results from the group next to you, and you meet your lab partner in the library to work out what went wrong and what to repeat.",
    "situationZh": "你在格拉斯哥一门化学课的滴定实验得到了与旁边小组完全不同的结果，你和实验搭档在图书馆见面，分析哪里出了问题以及要重做哪些步骤。",
    "roles": [
      {
        "name": "Student A",
        "nameZh": "学生甲",
        "description": "Opens the exchange about discussing a failed lab experiment with a partner, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“与搭档讨论失败的实验”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Student B",
        "nameZh": "学生乙",
        "description": "Responds to the request about discussing a failed lab experiment with a partner, offers options and confirms the next step.",
        "descriptionZh": "回应关于“与搭档讨论失败的实验”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Our titration results were nowhere near the expected range. Do you know what went wrong this morning?",
        "chinese": "我们的滴定结果跟预期范围差得很远。你知道今天早上哪里出问题了吗？",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "I think the acid was diluted too much, or the burette tap was leaking slightly.",
        "chinese": "我觉得酸稀释过头了，或者滴定管的活塞轻微漏液。",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "I did find a drop on the bench under the tap halfway through. Should we repeat with a new burette?",
        "chinese": "我做到一半确实在活塞下方台面发现一滴。我们要换一根滴定管重做吗？",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "Yes, and let us rinse it twice, then check for leaks before we fill it with the solution.",
        "chinese": "要，我们先冲洗两遍，再检查是否漏液，然后灌入溶液。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "I will write the calculation table tonight so we can record the new readings straight away.",
        "chinese": "我今晚把计算表格写好，这样我们能直接记录新的读数。",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Discussing a failed lab experiment with a partner” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Discussing a failed lab experiment with a partner” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Discussing a failed lab experiment with a partner” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“与搭档讨论失败的实验”的情境，再练习开场句直到自然流畅。",
      "在“与搭档讨论失败的实验”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“与搭档讨论失败的实验”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "academic",
    "modelDialogue": [
      {
        "speaker": "Student A",
        "english": "Our titration results were nowhere near the expected range. Do you know what went wrong this morning?",
        "chinese": "我们的滴定结果跟预期范围差得很远。你知道今天早上哪里出问题了吗？"
      },
      {
        "speaker": "Student B",
        "english": "I think the acid was diluted too much, or the burette tap was leaking slightly.",
        "chinese": "我觉得酸稀释过头了，或者滴定管的活塞轻微漏液。"
      },
      {
        "speaker": "Student A",
        "english": "I did find a drop on the bench under the tap halfway through. Should we repeat with a new burette?",
        "chinese": "我做到一半确实在活塞下方台面发现一滴。我们要换一根滴定管重做吗？"
      },
      {
        "speaker": "Student B",
        "english": "Yes, and let us rinse it twice, then check for leaks before we fill it with the solution.",
        "chinese": "要，我们先冲洗两遍，再检查是否漏液，然后灌入溶液。"
      },
      {
        "speaker": "Student A",
        "english": "I can come in at nine tomorrow. Do we need to prepare fresh samples of the acid?",
        "chinese": "我明天九点能来。我们需要重新配酸溶液吗？"
      },
      {
        "speaker": "Student B",
        "english": "Let us make a new batch and label the concentration clearly, because the old bottle had no date.",
        "chinese": "我们重新配一批，并清楚标明浓度，因为旧瓶没写日期。"
      },
      {
        "speaker": "Student A",
        "english": "I will write the calculation table tonight so we can record the new readings straight away.",
        "chinese": "我今晚把计算表格写好，这样我们能直接记录新的读数。"
      },
      {
        "speaker": "Student B",
        "english": "Perfect. Bring your lab coat and let us also note the room temperature this time.",
        "chinese": "太好了。带上实验服，这次我们也把室温记下来。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the discussing a failed lab experiment with a partner goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through discussing a failed lab experiment with a partner in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to discussing a failed lab experiment with a partner, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during discussing a failed lab experiment with a partner."
      }
    ]
  },
  {
    "id": "m5-oral-080",
    "title": "Inviting a colleague to a football match",
    "titleZh": "邀请同事看足球赛",
    "situation": "You have a spare ticket for the Saturday football match in Liverpool and ask a new colleague in the staff room whether he would like to come with you and how he will get there.",
    "situationZh": "你有一张周六利物浦足球赛的多余球票，在休息室问一位新同事是否愿意一起去，以及他怎么去。",
    "roles": [
      {
        "name": "Colleague A",
        "nameZh": "同事甲",
        "description": "Opens the exchange about inviting a colleague to a football match, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“邀请同事看足球赛”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Colleague B",
        "nameZh": "同事乙",
        "description": "Responds to the request about inviting a colleague to a football match, offers options and confirms the next step.",
        "descriptionZh": "回应关于“邀请同事看足球赛”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hi, I have a spare ticket for the match on Saturday. Would you like to come with me?",
        "chinese": "嗨，我有一张周六比赛的多余球票。你想和我一起去吗？",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "That sounds great. Which stand is the ticket in, and what time does it start?",
        "chinese": "听起来很棒。票在哪个看台，几点开始？",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "It is in the home stand behind the goal, and kick-off is at three in the afternoon.",
        "chinese": "在主队球迷看台球门后面，下午三点开球。",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "I have never been to that stadium. How long does it take to get there from the station?",
        "chinese": "我没去过那座球场。从车站到那儿要多久？",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "A red scarf if you have one. I will bring an extra scarf and a raincoat in case it rains.",
        "chinese": "有红围巾就戴一条。我会多带一条围巾和一件雨衣以防下雨。",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Inviting a colleague to a football match” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Inviting a colleague to a football match” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Inviting a colleague to a football match” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“邀请同事看足球赛”的情境，再练习开场句直到自然流畅。",
      "在“邀请同事看足球赛”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“邀请同事看足球赛”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "social",
    "modelDialogue": [
      {
        "speaker": "Colleague A",
        "english": "Hi, I have a spare ticket for the match on Saturday. Would you like to come with me?",
        "chinese": "嗨，我有一张周六比赛的多余球票。你想和我一起去吗？"
      },
      {
        "speaker": "Colleague B",
        "english": "That sounds great. Which stand is the ticket in, and what time does it start?",
        "chinese": "听起来很棒。票在哪个看台，几点开始？"
      },
      {
        "speaker": "Colleague A",
        "english": "It is in the home stand behind the goal, and kick-off is at three in the afternoon.",
        "chinese": "在主队球迷看台球门后面，下午三点开球。"
      },
      {
        "speaker": "Colleague B",
        "english": "I have never been to that stadium. How long does it take to get there from the station?",
        "chinese": "我没去过那座球场。从车站到那儿要多久？"
      },
      {
        "speaker": "Colleague A",
        "english": "It is a twenty-minute walk, or a short bus ride. I usually leave the station at one thirty.",
        "chinese": "走路二十分钟，或者坐一小段公交。我通常一点半从车站出发。"
      },
      {
        "speaker": "Colleague B",
        "english": "I can meet you at the station at one fifteen. Should I wear anything in the team colours?",
        "chinese": "我可以一点十五在车站见你。我需要穿球队颜色的衣服吗？"
      },
      {
        "speaker": "Colleague A",
        "english": "A red scarf if you have one. I will bring an extra scarf and a raincoat in case it rains.",
        "chinese": "有红围巾就戴一条。我会多带一条围巾和一件雨衣以防下雨。"
      },
      {
        "speaker": "Colleague B",
        "english": "Thanks, I will bring some snacks for half-time and meet you by the ticket office at one fifteen.",
        "chinese": "谢谢，我带点中场休息的零食，一点十五在售票处见。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the inviting a colleague to a football match goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through inviting a colleague to a football match in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to inviting a colleague to a football match, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during inviting a colleague to a football match."
      }
    ]
  },
  {
    "id": "m5-oral-081",
    "title": "Returning a borrowed camera",
    "titleZh": "归还借来的相机",
    "situation": "You borrowed your friend's camera for a trip to Prague last weekend and meet her at a café in Vienna to return it, explain that one photo setting confused you and ask for help checking the lens.",
    "situationZh": "你上周末去布拉格旅行借了朋友的相机，约她在维也纳一家咖啡馆见面归还，说明有一个拍照设置让你困惑，并请她帮忙检查镜头。",
    "roles": [
      {
        "name": "Friend A",
        "nameZh": "朋友甲",
        "description": "Opens the exchange about returning a borrowed camera, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“归还借来的相机”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Friend B",
        "nameZh": "朋友乙",
        "description": "Responds to the request about returning a borrowed camera, offers options and confirms the next step.",
        "descriptionZh": "回应关于“归还借来的相机”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Thanks again for lending me your camera. Prague looked amazing through that lens.",
        "chinese": "再次谢谢你借我相机。透过那个镜头看布拉格真美。",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "I am glad it was useful. Did the battery last for the whole trip?",
        "chinese": "太好了，派上用场就好。电池够用整个旅程吗？",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "Yes, I charged it once. But I could not find the setting for close-up photos of food.",
        "chinese": "够，我充过一次电。但我找不到拍食物特写的设置。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "It is the little flower symbol on the top dial. Let me show you quickly.",
        "chinese": "是顶部转盘上的小花朵标志。我快速给你演示一下。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "It was comfortable. I also made a small album of the best photos and wanted to send you the link.",
        "chinese": "很舒服。我还把最好的照片做了一个小相册，想把链接发给你。",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Returning a borrowed camera” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Returning a borrowed camera” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Returning a borrowed camera” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“归还借来的相机”的情境，再练习开场句直到自然流畅。",
      "在“归还借来的相机”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“归还借来的相机”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "social",
    "modelDialogue": [
      {
        "speaker": "Friend A",
        "english": "Thanks again for lending me your camera. Prague looked amazing through that lens.",
        "chinese": "再次谢谢你借我相机。透过那个镜头看布拉格真美。"
      },
      {
        "speaker": "Friend B",
        "english": "I am glad it was useful. Did the battery last for the whole trip?",
        "chinese": "太好了，派上用场就好。电池够用整个旅程吗？"
      },
      {
        "speaker": "Friend A",
        "english": "Yes, I charged it once. But I could not find the setting for close-up photos of food.",
        "chinese": "够，我充过一次电。但我找不到拍食物特写的设置。"
      },
      {
        "speaker": "Friend B",
        "english": "It is the little flower symbol on the top dial. Let me show you quickly.",
        "chinese": "是顶部转盘上的小花朵标志。我快速给你演示一下。"
      },
      {
        "speaker": "Friend A",
        "english": "I see it now. I also noticed a small mark on the lens cap, but I think it was already there.",
        "chinese": "现在看到了。我还注意到镜头盖上有道小划痕，但我觉得本来就有。"
      },
      {
        "speaker": "Friend B",
        "english": "Yes, it was there before. Do not worry about it. Did the strap work well when you were walking?",
        "chinese": "对，之前就有。别担心。你边走边拍时背带好用吗？"
      },
      {
        "speaker": "Friend A",
        "english": "It was comfortable. I also made a small album of the best photos and wanted to send you the link.",
        "chinese": "很舒服。我还把最好的照片做了一个小相册，想把链接发给你。"
      },
      {
        "speaker": "Friend B",
        "english": "I would love to see them. Send the link tonight, and let us plan a photo walk together next month.",
        "chinese": "我很想看。今晚把链接发来，我们下个月一起计划一次摄影散步吧。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the returning a borrowed camera goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through returning a borrowed camera in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to returning a borrowed camera, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during returning a borrowed camera."
      }
    ]
  },
  {
    "id": "m5-oral-082",
    "title": "Meeting a friend's parents for dinner",
    "titleZh": "与朋友父母共进晚餐",
    "situation": "You are having dinner for the first time with your friend's parents at their flat in Madrid, and you want to make conversation, compliment the food and offer to help in the kitchen.",
    "situationZh": "你第一次在朋友父母位于马德里的公寓与他们共进晚餐，你想找话题聊天、称赞饭菜并主动帮忙做厨房的事。",
    "roles": [
      {
        "name": "Guest",
        "nameZh": "客人",
        "description": "Opens the exchange about meeting a friend's parents for dinner, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“与朋友父母共进晚餐”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Host",
        "nameZh": "主人",
        "description": "Responds to the request about meeting a friend's parents for dinner, offers options and confirms the next step.",
        "descriptionZh": "回应关于“与朋友父母共进晚餐”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Thank you so much for inviting me. Your flat is lovely, and these photographs on the wall are beautiful.",
        "chinese": "非常感谢您邀请我。您家真漂亮，墙上这些照片也很美。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "Thank you. Those are from our trips to the north coast. Do you enjoy travelling?",
        "chinese": "谢谢。那些是我们去北海岸旅行的照片。你喜欢旅行吗？",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "I do, especially by train. I visited northern Spain last summer and loved the small fishing towns.",
        "chinese": "喜欢，尤其是坐火车旅行。我去年夏天去过西班牙北部，很喜欢那些小渔镇。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "Then you would enjoy the market in Santander. Is there anything you cannot eat?",
        "chinese": "那你一定会喜欢桑坦德的市场。你有什么忌口吗？",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "Of course. Shall we wait for your husband before we sit down, or is he joining us later?",
        "chinese": "当然。我们要等您丈夫一起坐下，还是他稍后才加入？",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Meeting a friend's parents for dinner” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Meeting a friend's parents for dinner” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Meeting a friend's parents for dinner” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“与朋友父母共进晚餐”的情境，再练习开场句直到自然流畅。",
      "在“与朋友父母共进晚餐”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“与朋友父母共进晚餐”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "social",
    "modelDialogue": [
      {
        "speaker": "Guest",
        "english": "Thank you so much for inviting me. Your flat is lovely, and these photographs on the wall are beautiful.",
        "chinese": "非常感谢您邀请我。您家真漂亮，墙上这些照片也很美。"
      },
      {
        "speaker": "Host",
        "english": "Thank you. Those are from our trips to the north coast. Do you enjoy travelling?",
        "chinese": "谢谢。那些是我们去北海岸旅行的照片。你喜欢旅行吗？"
      },
      {
        "speaker": "Guest",
        "english": "I do, especially by train. I visited northern Spain last summer and loved the small fishing towns.",
        "chinese": "喜欢，尤其是坐火车旅行。我去年夏天去过西班牙北部，很喜欢那些小渔镇。"
      },
      {
        "speaker": "Host",
        "english": "Then you would enjoy the market in Santander. Is there anything you cannot eat?",
        "chinese": "那你一定会喜欢桑坦德的市场。你有什么忌口吗？"
      },
      {
        "speaker": "Guest",
        "english": "I eat almost everything, but I cannot eat very spicy food. Could I help you with anything in the kitchen?",
        "chinese": "我几乎什么都吃，但不能吃太辣。厨房有什么需要我帮忙的吗？"
      },
      {
        "speaker": "Host",
        "english": "You could carry the salad bowl to the table, and I will bring the fish out of the oven.",
        "chinese": "你可以把沙拉碗端到桌上，我把鱼从烤箱拿出来。"
      },
      {
        "speaker": "Guest",
        "english": "Of course. Shall we wait for your husband before we sit down, or is he joining us later?",
        "chinese": "当然。我们要等您丈夫一起坐下，还是他稍后才加入？"
      },
      {
        "speaker": "Host",
        "english": "He is parking the car and will be here in two minutes. Please take the seat by the window.",
        "chinese": "他在停车，两分钟就到。请坐窗边的位子。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the meeting a friend's parents for dinner goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through meeting a friend's parents for dinner in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to meeting a friend's parents for dinner, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during meeting a friend's parents for dinner."
      }
    ]
  },
  {
    "id": "m5-oral-083",
    "title": "Planning a charity bake sale",
    "titleZh": "策划慈善烘焙义卖",
    "situation": "You and another volunteer are organising a bake sale in the lobby of a Dublin office building to raise money for a local food bank, and you meet to divide tasks, prices and food safety.",
    "situationZh": "你和另一位志愿者正在都柏林一栋办公楼大厅组织慈善烘焙义卖，为当地食物银行筹款；你们见面分工，确定价格和食品安全事项。",
    "roles": [
      {
        "name": "Volunteer A",
        "nameZh": "志愿者甲",
        "description": "Opens the exchange about planning a charity bake sale, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“策划慈善烘焙义卖”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Volunteer B",
        "nameZh": "志愿者乙",
        "description": "Responds to the request about planning a charity bake sale, offers options and confirms the next step.",
        "descriptionZh": "回应关于“策划慈善烘焙义卖”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "We need a plan for Friday's bake sale. How many volunteers can cover the two lunch shifts?",
        "chinese": "我们需要为周五的烘焙义卖定个计划。两个午餐时段能安排多少志愿者？",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "I have four people for twelve to one and three for one to two, including one who can handle cash.",
        "chinese": "十二点到一点有四人，一点到两点有三人，其中一人会收现金。",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "Good. Should we label every item with allergens and a suggested price?",
        "chinese": "好。我们要在每个食品上标注过敏原和建议价格吗？",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "Definitely, and we should also list which items are vegan and which contain nuts.",
        "chinese": "一定要，还要标明哪些是纯素、哪些含坚果。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "We should also keep a float of small notes for change. Could you bring twenty euros in coins?",
        "chinese": "我们还需要准备零钱备用。你能带二十欧元硬币吗？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Planning a charity bake sale” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Planning a charity bake sale” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Planning a charity bake sale” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“策划慈善烘焙义卖”的情境，再练习开场句直到自然流畅。",
      "在“策划慈善烘焙义卖”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“策划慈善烘焙义卖”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "social",
    "modelDialogue": [
      {
        "speaker": "Volunteer A",
        "english": "We need a plan for Friday's bake sale. How many volunteers can cover the two lunch shifts?",
        "chinese": "我们需要为周五的烘焙义卖定个计划。两个午餐时段能安排多少志愿者？"
      },
      {
        "speaker": "Volunteer B",
        "english": "I have four people for twelve to one and three for one to two, including one who can handle cash.",
        "chinese": "十二点到一点有四人，一点到两点有三人，其中一人会收现金。"
      },
      {
        "speaker": "Volunteer A",
        "english": "Good. Should we label every item with allergens and a suggested price?",
        "chinese": "好。我们要在每个食品上标注过敏原和建议价格吗？"
      },
      {
        "speaker": "Volunteer B",
        "english": "Definitely, and we should also list which items are vegan and which contain nuts.",
        "chinese": "一定要，还要标明哪些是纯素、哪些含坚果。"
      },
      {
        "speaker": "Volunteer A",
        "english": "I can make the labels tonight. What price do you think is fair for a slice of cake?",
        "chinese": "我今晚可以做标签。你觉得一块蛋糕定价多少合理？"
      },
      {
        "speaker": "Volunteer B",
        "english": "Two euros fifty for cake and two euros for smaller cookies, or three for a box of three cookies.",
        "chinese": "蛋糕两块五，小饼干两块，或者三块饼干一盒卖三欧。"
      },
      {
        "speaker": "Volunteer A",
        "english": "We should also keep a float of small notes for change. Could you bring twenty euros in coins?",
        "chinese": "我们还需要准备零钱备用。你能带二十欧元硬币吗？"
      },
      {
        "speaker": "Volunteer B",
        "english": "I will bring it, and I will put the money tin in the office safe after the sale.",
        "chinese": "我会带，义卖结束后我会把钱箱放进办公室保险柜。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the planning a charity bake sale goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through planning a charity bake sale in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to planning a charity bake sale, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during planning a charity bake sale."
      }
    ]
  },
  {
    "id": "m5-oral-084",
    "title": "Leaving a party politely",
    "titleZh": "礼貌地离开聚会",
    "situation": "You are at a birthday party in Lisbon and need to leave early because of an early flight, so you find the host to thank her, say goodbye to a few friends and ask how to reach the tram stop.",
    "situationZh": "你在里斯本一场生日聚会上，因为明天早班飞机需要提前离开，于是你找到主人致谢、向几位朋友告别，并询问怎么去电车站。",
    "roles": [
      {
        "name": "Guest",
        "nameZh": "客人",
        "description": "Opens the exchange about leaving a party politely, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“礼貌地离开聚会”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Host",
        "nameZh": "主人",
        "description": "Responds to the request about leaving a party politely, offers options and confirms the next step.",
        "descriptionZh": "回应关于“礼貌地离开聚会”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Thank you for a wonderful evening, but I have an early flight tomorrow, so I should leave soon.",
        "chinese": "谢谢你办了这么棒的晚会，但我明天早班飞机，所以得早点走了。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "I am sorry you have to go so early. Did you get a piece of cake before it disappeared?",
        "chinese": "真遗憾你这么早就要走。蛋糕被抢光前你吃到了吗？",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "I did, and it was delicious. I will say goodbye to Tom and Ana before I find my coat.",
        "chinese": "吃到了，很好吃。我找到外套前先跟汤姆和安娜道别。",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "They are in the kitchen. Do you know how you are getting home, or do you need a taxi number?",
        "chinese": "他们在厨房。你知道怎么回家吗，还是需要出租车电话？",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "That is easy. Thank you again for everything, and happy birthday.",
        "chinese": "那很方便。再次感谢你的一切，生日快乐。",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Leaving a party politely” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Leaving a party politely” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Leaving a party politely” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“礼貌地离开聚会”的情境，再练习开场句直到自然流畅。",
      "在“礼貌地离开聚会”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“礼貌地离开聚会”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "social",
    "modelDialogue": [
      {
        "speaker": "Guest",
        "english": "Thank you for a wonderful evening, but I have an early flight tomorrow, so I should leave soon.",
        "chinese": "谢谢你办了这么棒的晚会，但我明天早班飞机，所以得早点走了。"
      },
      {
        "speaker": "Host",
        "english": "I am sorry you have to go so early. Did you get a piece of cake before it disappeared?",
        "chinese": "真遗憾你这么早就要走。蛋糕被抢光前你吃到了吗？"
      },
      {
        "speaker": "Guest",
        "english": "I did, and it was delicious. I will say goodbye to Tom and Ana before I find my coat.",
        "chinese": "吃到了，很好吃。我找到外套前先跟汤姆和安娜道别。"
      },
      {
        "speaker": "Host",
        "english": "They are in the kitchen. Do you know how you are getting home, or do you need a taxi number?",
        "chinese": "他们在厨房。你知道怎么回家吗，还是需要出租车电话？"
      },
      {
        "speaker": "Guest",
        "english": "I planned to take the tram. Is the stop near the bakery on the main road?",
        "chinese": "我打算坐电车。车站在主路那家面包店附近吗？"
      },
      {
        "speaker": "Host",
        "english": "Yes, it is a four-minute walk from here, and number twenty-eight goes straight to the city centre.",
        "chinese": "是的，从这儿走四分钟，二十八路直达市中心。"
      },
      {
        "speaker": "Guest",
        "english": "That is easy. Thank you again for everything, and happy birthday.",
        "chinese": "那很方便。再次感谢你的一切，生日快乐。"
      },
      {
        "speaker": "Host",
        "english": "Safe travels, and message me when you land so I know you got home safely.",
        "chinese": "旅途平安，落地后给我发消息，让我知道你平安到了。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the leaving a party politely goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through leaving a party politely in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to leaving a party politely, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during leaving a party politely."
      }
    ]
  },
  {
    "id": "m5-oral-085",
    "title": "Renewing a passport at a post office",
    "titleZh": "在邮局办理护照换新",
    "situation": "Your passport expires in four months and you have a work trip to Canada in ten weeks, so you go to a post office in Manchester to renew it, ask about fast-track fees and check the photo rules.",
    "situationZh": "你的护照四个月后到期，十周后有一次去加拿大的出差，所以你去曼彻斯特一家邮局办理换新，询问加急费用并确认照片要求。",
    "roles": [
      {
        "name": "Applicant",
        "nameZh": "申请人",
        "description": "Opens the exchange about renewing a passport at a post office, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“在邮局办理护照换新”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Post office clerk",
        "nameZh": "邮局职员",
        "description": "Responds to the request about renewing a passport at a post office, offers options and confirms the next step.",
        "descriptionZh": "回应关于“在邮局办理护照换新”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, my passport expires in four months and I have a work trip to Canada in ten weeks. Can I renew it here?",
        "chinese": "你好，我的护照四个月后到期，十周后有趟去加拿大的出差。我能在这里换新吗？",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "Some countries require six months left on your passport, so you should renew now. Do you have a completed form and new photos?",
        "chinese": "有些国家要求护照至少有六个月有效期，所以你应该现在换新。你带填好的表格和新照片了吗？",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "I filled in the form online and printed it, but I am not sure whether my photos meet the rules.",
        "chinese": "我在网上填了表并打印了，但不确定照片是否符合规定。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "The background must be plain and light, and you cannot wear glasses or a patterned scarf.",
        "chinese": "背景必须为纯净浅色，不能戴眼镜或带花纹的围巾。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "I would rather be safe, so please check my form and tell me the total for fast track.",
        "chinese": "我更想稳妥些，所以请您核对表格并告诉我加急的总费用。",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Renewing a passport at a post office” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Renewing a passport at a post office” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Renewing a passport at a post office” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“在邮局办理护照换新”的情境，再练习开场句直到自然流畅。",
      "在“在邮局办理护照换新”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“在邮局办理护照换新”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "daily",
    "modelDialogue": [
      {
        "speaker": "Applicant",
        "english": "Hello, my passport expires in four months and I have a work trip to Canada in ten weeks. Can I renew it here?",
        "chinese": "你好，我的护照四个月后到期，十周后有趟去加拿大的出差。我能在这里换新吗？"
      },
      {
        "speaker": "Post office clerk",
        "english": "Some countries require six months left on your passport, so you should renew now. Do you have a completed form and new photos?",
        "chinese": "有些国家要求护照至少有六个月有效期，所以你应该现在换新。你带填好的表格和新照片了吗？"
      },
      {
        "speaker": "Applicant",
        "english": "I filled in the form online and printed it, but I am not sure whether my photos meet the rules.",
        "chinese": "我在网上填了表并打印了，但不确定照片是否符合规定。"
      },
      {
        "speaker": "Post office clerk",
        "english": "The background must be plain and light, and you cannot wear glasses or a patterned scarf.",
        "chinese": "背景必须为纯净浅色，不能戴眼镜或带花纹的围巾。"
      },
      {
        "speaker": "Applicant",
        "english": "My photos have a light grey background and no glasses. How long will the standard service take?",
        "chinese": "我的照片是浅灰背景，没戴眼镜。普通服务需要多久？"
      },
      {
        "speaker": "Post office clerk",
        "english": "Standard service takes about four weeks, or you can pay extra for the one-week fast track.",
        "chinese": "普通服务大约四周，也可以加钱选一周加急。"
      },
      {
        "speaker": "Applicant",
        "english": "I would rather be safe, so please check my form and tell me the total for fast track.",
        "chinese": "我更想稳妥些，所以请您核对表格并告诉我加急的总费用。"
      },
      {
        "speaker": "Post office clerk",
        "english": "Your form is fine. Keep this receipt with your old passport number, and track the application online.",
        "chinese": "你的表格没问题。请保留这张收据和旧护照号码，并在线追踪申请进度。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the renewing a passport at a post office goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through renewing a passport at a post office in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to renewing a passport at a post office, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during renewing a passport at a post office."
      }
    ]
  },
  {
    "id": "m5-oral-086",
    "title": "Finding a lost umbrella at lost property",
    "titleZh": "在失物招领处寻找雨伞",
    "situation": "You left a green checked umbrella on a bus in Edinburgh during heavy rain, and you visit the lost property office to describe it and ask whether it might be handed in later.",
    "situationZh": "你在大雨中把一把绿色格子雨伞落在爱丁堡一辆公交车上，你去失物招领处描述雨伞并询问之后是否可能有人交上来。",
    "roles": [
      {
        "name": "Passenger",
        "nameZh": "乘客",
        "description": "Opens the exchange about finding a lost umbrella at lost property, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“在失物招领处寻找雨伞”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Lost property staff",
        "nameZh": "失物招领处职员",
        "description": "Responds to the request about finding a lost umbrella at lost property, offers options and confirms the next step.",
        "descriptionZh": "回应关于“在失物招领处寻找雨伞”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I think I left my umbrella on the number eleven bus yesterday afternoon.",
        "chinese": "你好，我想我昨天下午把雨伞落在十一号公交车上了。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "Where were you sitting, and what does the umbrella look like?",
        "chinese": "您当时坐在哪里，雨伞长什么样？",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "I was near the back door, and it is green with a checked pattern and a wooden handle.",
        "chinese": "我坐在后门附近，伞是绿色格子的，有木柄。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "We have a green umbrella handed in this morning, but the handle is black plastic rather than wood.",
        "chinese": "我们今天早上收到一把绿色雨伞，但伞柄是黑色塑料的，不是木头的。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "Could you take my phone number and call me if it appears this week?",
        "chinese": "您能记下我的电话，如果这周出现就给我打电话吗？",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Finding a lost umbrella at lost property” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Finding a lost umbrella at lost property” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Finding a lost umbrella at lost property” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“在失物招领处寻找雨伞”的情境，再练习开场句直到自然流畅。",
      "在“在失物招领处寻找雨伞”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“在失物招领处寻找雨伞”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "daily",
    "modelDialogue": [
      {
        "speaker": "Passenger",
        "english": "Hello, I think I left my umbrella on the number eleven bus yesterday afternoon.",
        "chinese": "你好，我想我昨天下午把雨伞落在十一号公交车上了。"
      },
      {
        "speaker": "Lost property staff",
        "english": "Where were you sitting, and what does the umbrella look like?",
        "chinese": "您当时坐在哪里，雨伞长什么样？"
      },
      {
        "speaker": "Passenger",
        "english": "I was near the back door, and it is green with a checked pattern and a wooden handle.",
        "chinese": "我坐在后门附近，伞是绿色格子的，有木柄。"
      },
      {
        "speaker": "Lost property staff",
        "english": "We have a green umbrella handed in this morning, but the handle is black plastic rather than wood.",
        "chinese": "我们今天早上收到一把绿色雨伞，但伞柄是黑色塑料的，不是木头的。"
      },
      {
        "speaker": "Passenger",
        "english": "Mine had a small brown tag with my initials on the handle. Would you check the shelf again?",
        "chinese": "我的伞柄上有个带姓名首字母的小棕色标签。您能再查一下架子吗？"
      },
      {
        "speaker": "Lost property staff",
        "english": "I will look behind the coats. No, I cannot see it, but new items are added every evening.",
        "chinese": "我看看外套后面。没有，不过每天晚上都会登记新物品。"
      },
      {
        "speaker": "Passenger",
        "english": "Could you take my phone number and call me if it appears this week?",
        "chinese": "您能记下我的电话，如果这周出现就给我打电话吗？"
      },
      {
        "speaker": "Lost property staff",
        "english": "I will add it to the list and give you this reference number. We keep items for one month.",
        "chinese": "我会把它加到清单里，并给您这个参考编号。物品我们保留一个月。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the finding a lost umbrella at lost property goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through finding a lost umbrella at lost property in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to finding a lost umbrella at lost property, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during finding a lost umbrella at lost property."
      }
    ]
  },
  {
    "id": "m5-oral-087",
    "title": "Booking a dental check-up for a child",
    "titleZh": "为孩子预约牙科检查",
    "situation": "Your eight-year-old daughter has had a toothache after school in Birmingham, and you call the dental surgery to arrange an appointment and ask what to do if the pain gets worse at night.",
    "situationZh": "你八岁的女儿在伯明翰放学后牙疼，你打电话给牙科诊所预约，并询问如果夜里疼得更厉害该怎么办。",
    "roles": [
      {
        "name": "Parent",
        "nameZh": "家长",
        "description": "Opens the exchange about booking a dental check-up for a child, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“为孩子预约牙科检查”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Dental receptionist",
        "nameZh": "牙科前台",
        "description": "Responds to the request about booking a dental check-up for a child, offers options and confirms the next step.",
        "descriptionZh": "回应关于“为孩子预约牙科检查”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, my eight-year-old daughter has been complaining of toothache since school finished.",
        "chinese": "你好，我八岁的女儿从放学起就一直说牙疼。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "Is the pain in one tooth, and does she have a temperature or swelling in her face?",
        "chinese": "是一个牙疼吗，她发烧或脸颊肿了吗？",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "No temperature and no swelling, but it hurts when she drinks cold water.",
        "chinese": "没发烧也没肿，但她喝冷水时就疼。",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "We have an appointment with the children's dentist tomorrow at four thirty, or a morning slot at nine.",
        "chinese": "明天下午四点半儿童牙医有空，或者上午九点也有号。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "I will do that. Should she brush the sore tooth gently tonight, or leave it alone?",
        "chinese": "我会照做。今晚那颗疼的牙要轻轻刷吗，还是先不碰？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Booking a dental check-up for a child” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Booking a dental check-up for a child” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Booking a dental check-up for a child” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“为孩子预约牙科检查”的情境，再练习开场句直到自然流畅。",
      "在“为孩子预约牙科检查”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“为孩子预约牙科检查”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "daily",
    "modelDialogue": [
      {
        "speaker": "Parent",
        "english": "Hello, my eight-year-old daughter has been complaining of toothache since school finished.",
        "chinese": "你好，我八岁的女儿从放学起就一直说牙疼。"
      },
      {
        "speaker": "Dental receptionist",
        "english": "Is the pain in one tooth, and does she have a temperature or swelling in her face?",
        "chinese": "是一个牙疼吗，她发烧或脸颊肿了吗？"
      },
      {
        "speaker": "Parent",
        "english": "No temperature and no swelling, but it hurts when she drinks cold water.",
        "chinese": "没发烧也没肿，但她喝冷水时就疼。"
      },
      {
        "speaker": "Dental receptionist",
        "english": "We have an appointment with the children's dentist tomorrow at four thirty, or a morning slot at nine.",
        "chinese": "明天下午四点半儿童牙医有空，或者上午九点也有号。"
      },
      {
        "speaker": "Parent",
        "english": "Tomorrow at four thirty is better because she has school. What can I give her if it hurts tonight?",
        "chinese": "明天四点半更合适，因为她要上学。今晚如果疼我能给她吃什么？"
      },
      {
        "speaker": "Dental receptionist",
        "english": "Children's paracetamol at the dose on the packet is fine, but avoid putting aspirin near the tooth.",
        "chinese": "可以按包装剂量吃儿童扑热息痛，但不要把阿司匹林放到牙齿附近。"
      },
      {
        "speaker": "Parent",
        "english": "I will do that. Should she brush the sore tooth gently tonight, or leave it alone?",
        "chinese": "我会照做。今晚那颗疼的牙要轻轻刷吗，还是先不碰？"
      },
      {
        "speaker": "Dental receptionist",
        "english": "Brush gently with a soft brush. If the pain gets worse or she develops a temperature, call us tomorrow morning.",
        "chinese": "用软毛牙刷轻轻刷。如果疼痛加重或发烧，明天早上给我们打电话。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the booking a dental check-up for a child goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through booking a dental check-up for a child in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to booking a dental check-up for a child, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during booking a dental check-up for a child."
      }
    ]
  },
  {
    "id": "m5-oral-088",
    "title": "Getting a watch battery replaced",
    "titleZh": "更换手表电池",
    "situation": "Your wristwatch stopped working before a job interview in Zürich, and you take it to a small watch repair shop to ask whether the battery can be replaced while you wait and whether the strap needs a new pin.",
    "situationZh": "你的手表在苏黎世一场求职面试前停了，你把它拿到一家钟表维修小店，问能否当场更换电池，以及表带是否需要一个新销钉。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about getting a watch battery replaced, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“更换手表电池”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Watchmaker",
        "nameZh": "钟表匠",
        "description": "Responds to the request about getting a watch battery replaced, offers options and confirms the next step.",
        "descriptionZh": "回应关于“更换手表电池”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, my watch stopped this morning. Could you replace the battery while I wait?",
        "chinese": "你好，我的手表今天早上停了。您能帮我换电池吗，我就在这儿等。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "Let me open the back. Do you know when the battery was last changed?",
        "chinese": "我打开后盖看看。您知道上次换电池是什么时候吗？",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "About two years ago, I think. I also noticed the strap is loose near the buckle.",
        "chinese": "大概两年前。我还注意到表带在扣子附近有点松。",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "The battery is simple, and the strap needs a small new pin, which will cost four euros extra.",
        "chinese": "换电池很简单，表带需要一个小新销钉，另外四欧元。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "I will be careful. Could you also set the date and time after the new battery is in?",
        "chinese": "我会小心。新电池装上后您能顺便把日期和时间调好吗？",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Getting a watch battery replaced” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Getting a watch battery replaced” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Getting a watch battery replaced” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“更换手表电池”的情境，再练习开场句直到自然流畅。",
      "在“更换手表电池”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“更换手表电池”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "daily",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Hello, my watch stopped this morning. Could you replace the battery while I wait?",
        "chinese": "你好，我的手表今天早上停了。您能帮我换电池吗，我就在这儿等。"
      },
      {
        "speaker": "Watchmaker",
        "english": "Let me open the back. Do you know when the battery was last changed?",
        "chinese": "我打开后盖看看。您知道上次换电池是什么时候吗？"
      },
      {
        "speaker": "Customer",
        "english": "About two years ago, I think. I also noticed the strap is loose near the buckle.",
        "chinese": "大概两年前。我还注意到表带在扣子附近有点松。"
      },
      {
        "speaker": "Watchmaker",
        "english": "The battery is simple, and the strap needs a small new pin, which will cost four euros extra.",
        "chinese": "换电池很简单，表带需要一个小新销钉，另外四欧元。"
      },
      {
        "speaker": "Customer",
        "english": "That is fine. Please use a silver pin if you have one, so it matches the buckle.",
        "chinese": "可以。如果您有银色销钉请用银色的，跟扣子更搭。"
      },
      {
        "speaker": "Watchmaker",
        "english": "I have one here. Give me ten minutes, and do not pull the strap hard until the pin is secured.",
        "chinese": "我这儿有一个。给我十分钟，销钉固定牢之前不要用力拉表带。"
      },
      {
        "speaker": "Customer",
        "english": "I will be careful. Could you also set the date and time after the new battery is in?",
        "chinese": "我会小心。新电池装上后您能顺便把日期和时间调好吗？"
      },
      {
        "speaker": "Watchmaker",
        "english": "I will set it to today's date. The battery should last about three years, and here is your watch.",
        "chinese": "我会调到今天的日期。电池大约能用三年，这是您的手表。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the getting a watch battery replaced goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through getting a watch battery replaced in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to getting a watch battery replaced, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during getting a watch battery replaced."
      }
    ]
  },
  {
    "id": "m5-oral-089",
    "title": "Asking a dry cleaner about a stubborn stain",
    "titleZh": "向干洗店咨询顽固污渍",
    "situation": "You spilled coffee on a cream silk blouse at a wedding in Milan, and you take it to a dry cleaner to ask whether the stain can be removed, whether the fabric is safe to clean and when it will be ready.",
    "situationZh": "你在米兰一场婚礼上把咖啡洒到一件米色真丝衬衫上，你把它拿到干洗店，问污渍能否去掉、面料是否适合干洗以及何时能取。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about asking a dry cleaner about a stubborn stain, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“向干洗店咨询顽固污渍”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Dry cleaner",
        "nameZh": "干洗店店员",
        "description": "Responds to the request about asking a dry cleaner about a stubborn stain, offers options and confirms the next step.",
        "descriptionZh": "回应关于“向干洗店咨询顽固污渍”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I spilled coffee on this silk blouse at the weekend. Can the stain be removed?",
        "chinese": "你好，我周末把咖啡洒在这件真丝衬衫上了。污渍能去掉吗？",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "Let me look. It has dried in, but it is not oil-based, so we have a good chance.",
        "chinese": "我看一下。它已经干了，但不是油性的，所以希望很大。",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "I tried a little cold water at home, but I stopped because I was afraid of damaging the silk.",
        "chinese": "我在家试了一点冷水，但怕弄坏真丝就停下了。",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "Cold water was the right first step. Do not rub it, and tell me if it has been near perfume or deodorant.",
        "chinese": "先用冷水是对的。不要搓它，还要告诉我它有没有沾过香水或止汗剂。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "I understand. When can I collect it, and do you need me to sign anything?",
        "chinese": "我明白。我什么时候能取，需要签什么吗？",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Asking a dry cleaner about a stubborn stain” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Asking a dry cleaner about a stubborn stain” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Asking a dry cleaner about a stubborn stain” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“向干洗店咨询顽固污渍”的情境，再练习开场句直到自然流畅。",
      "在“向干洗店咨询顽固污渍”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“向干洗店咨询顽固污渍”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "daily",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Hello, I spilled coffee on this silk blouse at the weekend. Can the stain be removed?",
        "chinese": "你好，我周末把咖啡洒在这件真丝衬衫上了。污渍能去掉吗？"
      },
      {
        "speaker": "Dry cleaner",
        "english": "Let me look. It has dried in, but it is not oil-based, so we have a good chance.",
        "chinese": "我看一下。它已经干了，但不是油性的，所以希望很大。"
      },
      {
        "speaker": "Customer",
        "english": "I tried a little cold water at home, but I stopped because I was afraid of damaging the silk.",
        "chinese": "我在家试了一点冷水，但怕弄坏真丝就停下了。"
      },
      {
        "speaker": "Dry cleaner",
        "english": "Cold water was the right first step. Do not rub it, and tell me if it has been near perfume or deodorant.",
        "chinese": "先用冷水是对的。不要搓它，还要告诉我它有没有沾过香水或止汗剂。"
      },
      {
        "speaker": "Customer",
        "english": "It was near perfume at the wedding, and the sleeve might have touched some cake cream.",
        "chinese": "婚礼上它沾过香水，袖口可能还碰到了一点蛋糕奶油。"
      },
      {
        "speaker": "Dry cleaner",
        "english": "We will treat the coffee first and then check the cuff. Silk can usually take a gentle cleaning, but colours may soften slightly.",
        "chinese": "我们先处理咖啡，再检查袖口。真丝通常可以温和清洗，但颜色可能略微变淡。"
      },
      {
        "speaker": "Customer",
        "english": "I understand. When can I collect it, and do you need me to sign anything?",
        "chinese": "我明白。我什么时候能取，需要签什么吗？"
      },
      {
        "speaker": "Dry cleaner",
        "english": "It will be ready on Thursday afternoon. Please sign here and keep this ticket for collection.",
        "chinese": "周四下午能好。请在这里签名，并保留这张票据取衣。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the asking a dry cleaner about a stubborn stain goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through asking a dry cleaner about a stubborn stain in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to asking a dry cleaner about a stubborn stain, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during asking a dry cleaner about a stubborn stain."
      }
    ]
  },
  {
    "id": "m5-oral-090",
    "title": "Connecting a printer to office Wi-Fi",
    "titleZh": "连接打印机到办公室无线网络",
    "situation": "You have moved to a new desk in a Stockholm office and cannot get the shared printer to appear on your laptop, so you call the IT help desk and follow their steps.",
    "situationZh": "你在斯德哥尔摩办公室搬到了新工位，笔记本电脑上找不到共享打印机，于是你打IT服务台电话并按对方步骤操作。",
    "roles": [
      {
        "name": "Employee",
        "nameZh": "员工",
        "description": "Opens the exchange about connecting a printer to office Wi-Fi, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“连接打印机到办公室无线网络”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "IT support",
        "nameZh": "IT支持人员",
        "description": "Responds to the request about connecting a printer to office Wi-Fi, offers options and confirms the next step.",
        "descriptionZh": "回应关于“连接打印机到办公室无线网络”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I moved desks this morning and now my laptop cannot find the shared printer.",
        "chinese": "你好，我今天上午换了工位，现在笔记本找不到共享打印机了。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "Are you connected to the office Wi-Fi called North Guest, or to the staff network?",
        "chinese": "您连的是叫North Guest的办公无线网，还是员工网络？",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "My laptop shows North Guest in the corner. I must have joined the guest network by mistake.",
        "chinese": "我笔记本角落显示North Guest。我一定是误连了访客网络。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "That network blocks printers. Forget it, then choose Staff Five G and sign in with your work email.",
        "chinese": "那个网络会屏蔽打印机。先忘记它，然后选择Staff 5G，用工作邮箱登录。",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "It is ready now. Could you send me the link for adding the printer to my phone as well?",
        "chinese": "现在准备好了。您能把把打印机添加到手机的链接也发给我吗？",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Connecting a printer to office Wi-Fi” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Connecting a printer to office Wi-Fi” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Connecting a printer to office Wi-Fi” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“连接打印机到办公室无线网络”的情境，再练习开场句直到自然流畅。",
      "在“连接打印机到办公室无线网络”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“连接打印机到办公室无线网络”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "technology",
    "modelDialogue": [
      {
        "speaker": "Employee",
        "english": "Hello, I moved desks this morning and now my laptop cannot find the shared printer.",
        "chinese": "你好，我今天上午换了工位，现在笔记本找不到共享打印机了。"
      },
      {
        "speaker": "IT support",
        "english": "Are you connected to the office Wi-Fi called North Guest, or to the staff network?",
        "chinese": "您连的是叫North Guest的办公无线网，还是员工网络？"
      },
      {
        "speaker": "Employee",
        "english": "My laptop shows North Guest in the corner. I must have joined the guest network by mistake.",
        "chinese": "我笔记本角落显示North Guest。我一定是误连了访客网络。"
      },
      {
        "speaker": "IT support",
        "english": "That network blocks printers. Forget it, then choose Staff Five G and sign in with your work email.",
        "chinese": "那个网络会屏蔽打印机。先忘记它，然后选择Staff 5G，用工作邮箱登录。"
      },
      {
        "speaker": "Employee",
        "english": "I have done that, and I can see the printer now, but it says offline.",
        "chinese": "照做了，现在能看到打印机了，但显示离线。"
      },
      {
        "speaker": "IT support",
        "english": "That usually clears itself in a minute. If not, switch the printer off and on using the button on the right side.",
        "chinese": "通常一分钟内会自动恢复。如果不行，用右侧按钮把打印机开关一次。"
      },
      {
        "speaker": "Employee",
        "english": "It is ready now. Could you send me the link for adding the printer to my phone as well?",
        "chinese": "现在准备好了。您能把把打印机添加到手机的链接也发给我吗？"
      },
      {
        "speaker": "IT support",
        "english": "I will email the setup page. Use the same staff network on your phone, and do not save your password on shared devices.",
        "chinese": "我把设置页面发到您邮箱。手机也连同一个员工网络，不要在共享设备上保存密码。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the connecting a printer to office Wi-Fi goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through connecting a printer to office Wi-Fi in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to connecting a printer to office Wi-Fi, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during connecting a printer to office Wi-Fi."
      }
    ]
  },
  {
    "id": "m5-oral-091",
    "title": "Cancelling a streaming subscription",
    "titleZh": "取消流媒体订阅",
    "situation": "A free trial of a film streaming service you started in Manchester has turned into a monthly charge, and you contact support to cancel it, ask about a refund and check whether your watch history will be deleted.",
    "situationZh": "你在曼彻斯特开始的一个电影流媒体免费试用变成了每月扣费，你联系客服取消订阅、询问能否退款，并确认观看记录是否会被删除。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "客户",
        "description": "Opens the exchange about cancelling a streaming subscription, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“取消流媒体订阅”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Support agent",
        "nameZh": "客服人员",
        "description": "Responds to the request about cancelling a streaming subscription, offers options and confirms the next step.",
        "descriptionZh": "回应关于“取消流媒体订阅”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I was charged nine ninety-nine today for a streaming service I only meant to try for a week.",
        "chinese": "你好，我今天被扣了九点九九英镑，是一个我本来只想试用一周的流媒体服务。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "I can see the account. The free trial ended on Monday and the monthly plan started automatically.",
        "chinese": "我看到账户了。免费试用周一到期的，月度套餐自动开始了。",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "I thought I had cancelled on Sunday, but maybe I only closed the app. Can you cancel it now?",
        "chinese": "我以为周日已经取消了，但可能只是关了应用。您现在能帮我取消吗？",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "I have cancelled it with immediate effect. You can keep watching until the end of today.",
        "chinese": "我已经立即取消。您可以继续看到今天结束。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "I appreciate that. Could you also tell me whether my watch history and payment details are deleted now?",
        "chinese": "非常感谢。您还能告诉我观看记录和付款信息现在是否已删除吗？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Cancelling a streaming subscription” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Cancelling a streaming subscription” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Cancelling a streaming subscription” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“取消流媒体订阅”的情境，再练习开场句直到自然流畅。",
      "在“取消流媒体订阅”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“取消流媒体订阅”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "technology",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Hello, I was charged nine ninety-nine today for a streaming service I only meant to try for a week.",
        "chinese": "你好，我今天被扣了九点九九英镑，是一个我本来只想试用一周的流媒体服务。"
      },
      {
        "speaker": "Support agent",
        "english": "I can see the account. The free trial ended on Monday and the monthly plan started automatically.",
        "chinese": "我看到账户了。免费试用周一到期的，月度套餐自动开始了。"
      },
      {
        "speaker": "Customer",
        "english": "I thought I had cancelled on Sunday, but maybe I only closed the app. Can you cancel it now?",
        "chinese": "我以为周日已经取消了，但可能只是关了应用。您现在能帮我取消吗？"
      },
      {
        "speaker": "Support agent",
        "english": "I have cancelled it with immediate effect. You can keep watching until the end of today.",
        "chinese": "我已经立即取消。您可以继续看到今天结束。"
      },
      {
        "speaker": "Customer",
        "english": "Thank you. Is there any chance of a refund for this month, since I did not use the service?",
        "chinese": "谢谢。既然我没有使用这个服务，这个月有可能退款吗？"
      },
      {
        "speaker": "Support agent",
        "english": "I can request a refund for the first charge as a goodwill gesture; it should reach your card in five days.",
        "chinese": "我可以作为善意补偿申请退还第一笔费用，款项应在五天内退回卡上。"
      },
      {
        "speaker": "Customer",
        "english": "I appreciate that. Could you also tell me whether my watch history and payment details are deleted now?",
        "chinese": "非常感谢。您还能告诉我观看记录和付款信息现在是否已删除吗？"
      },
      {
        "speaker": "Support agent",
        "english": "Payment details are removed, but viewing history stays if you reactivate. I will send you a deletion request link.",
        "chinese": "付款信息已移除，但如果重新激活，观看记录会保留。我把删除申请链接发给您。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the cancelling a streaming subscription goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through cancelling a streaming subscription in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to cancelling a streaming subscription, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during cancelling a streaming subscription."
      }
    ]
  },
  {
    "id": "m5-oral-092",
    "title": "Recovering a locked online account",
    "titleZh": "找回被锁的在线账户",
    "situation": "You tried to log in to your email on a new laptop in Toronto and were locked out after entering the wrong password three times, so you call support to verify your identity and regain access.",
    "situationZh": "你在多伦多一台新笔记本电脑上登录邮箱，输错三次密码后被锁，你打电话给客服验证身份并恢复访问。",
    "roles": [
      {
        "name": "User",
        "nameZh": "用户",
        "description": "Opens the exchange about recovering a locked online account, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“找回被锁的在线账户”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Support agent",
        "nameZh": "客服人员",
        "description": "Responds to the request about recovering a locked online account, offers options and confirms the next step.",
        "descriptionZh": "回应关于“找回被锁的在线账户”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I cannot log in to my email on a new laptop. It says my account is locked after three attempts.",
        "chinese": "你好，我在新笔记本电脑上登录不了邮箱。它说尝试三次后账户已被锁定。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "I can unlock it after verifying your identity. Do you still have access to the recovery phone number ending in eight two?",
        "chinese": "验证身份后我可以解锁。尾号八二的找回手机号还能用吗？",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "Yes, that is my mobile. I changed laptops because my old one was stolen last week.",
        "chinese": "能用，那是我的手机。我换电脑是因为旧电脑上周被偷了。",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "I will send a six-digit code to that phone. Do not read it to me; type it into the verification page.",
        "chinese": "我会往那部手机发一个六位验证码。不要读给我听，请把它输入验证页面。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "I will do that. Could you also check whether anyone logged in from an unknown city last week?",
        "chinese": "我会照做。您还能查一下上周有没有人从未知城市登录过吗？",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Recovering a locked online account” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Recovering a locked online account” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Recovering a locked online account” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“找回被锁的在线账户”的情境，再练习开场句直到自然流畅。",
      "在“找回被锁的在线账户”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“找回被锁的在线账户”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "technology",
    "modelDialogue": [
      {
        "speaker": "User",
        "english": "Hello, I cannot log in to my email on a new laptop. It says my account is locked after three attempts.",
        "chinese": "你好，我在新笔记本电脑上登录不了邮箱。它说尝试三次后账户已被锁定。"
      },
      {
        "speaker": "Support agent",
        "english": "I can unlock it after verifying your identity. Do you still have access to the recovery phone number ending in eight two?",
        "chinese": "验证身份后我可以解锁。尾号八二的找回手机号还能用吗？"
      },
      {
        "speaker": "User",
        "english": "Yes, that is my mobile. I changed laptops because my old one was stolen last week.",
        "chinese": "能用，那是我的手机。我换电脑是因为旧电脑上周被偷了。"
      },
      {
        "speaker": "Support agent",
        "english": "I will send a six-digit code to that phone. Do not read it to me; type it into the verification page.",
        "chinese": "我会往那部手机发一个六位验证码。不要读给我听，请把它输入验证页面。"
      },
      {
        "speaker": "User",
        "english": "I have entered the code and it says verified. Should I choose a new password straight away?",
        "chinese": "我输入了验证码，显示已验证。我应该马上设新密码吗？"
      },
      {
        "speaker": "Support agent",
        "english": "Yes, use a password you have not used elsewhere, and sign out of all devices from the security menu.",
        "chinese": "是的，请用没在其他地方用过的密码，并在安全菜单里退出所有设备。"
      },
      {
        "speaker": "User",
        "english": "I will do that. Could you also check whether anyone logged in from an unknown city last week?",
        "chinese": "我会照做。您还能查一下上周有没有人从未知城市登录过吗？"
      },
      {
        "speaker": "Support agent",
        "english": "There were two attempts from another country, but both failed. Enable two-factor authentication today to block future attempts.",
        "chinese": "有两次来自其他国家的尝试，但都失败了。今天就开启双重验证，阻止以后的尝试。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the recovering a locked online account goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through recovering a locked online account in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to recovering a locked online account, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during recovering a locked online account."
      }
    ]
  },
  {
    "id": "m5-oral-093",
    "title": "Choosing a domain name for a small bakery",
    "titleZh": "为小面包店挑选域名",
    "situation": "You are launching a small bakery in Porto and meet a web designer to choose a domain name, decide between a dot com and a local dot pt address, and check which names are still available.",
    "situationZh": "你即将在波尔图开一家小面包店，与网页设计师见面挑选域名，决定用点com还是本地点pt地址，并查询哪些名字还能注册。",
    "roles": [
      {
        "name": "Small business owner",
        "nameZh": "小企业主",
        "description": "Opens the exchange about choosing a domain name for a small bakery, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“为小面包店挑选域名”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Web designer",
        "nameZh": "网页设计师",
        "description": "Responds to the request about choosing a domain name for a small bakery, offers options and confirms the next step.",
        "descriptionZh": "回应关于“为小面包店挑选域名”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "I need a website for the bakery. Could you explain whether I should choose a dot com or a dot pt domain?",
        "chinese": "我的面包店需要一个网站。您能解释我该选点com还是点pt域名吗？",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "A dot pt address tells local customers you are Portuguese, but a dot com is easier to remember for visitors from abroad.",
        "chinese": "点pt地址能让本地顾客知道你是葡萄牙的，但点com对国外访客更容易记。",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "Most of my customers are on my street, though I hope to sell cakes online later. What do you suggest?",
        "chinese": "我的顾客大多来自这条街，不过我希望以后能网上卖蛋糕。您建议什么？",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "Then register both if you can, and make the local one the main shop while the dot com redirects to it.",
        "chinese": "如果可以，两个都注册，把本地域名作为主站，点com跳转到它。",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "Let us choose the shorter of the two for the shop. How long does registration take, and who owns the name?",
        "chinese": "那给店铺选两个里较短的那个。注册需要多久，域名归谁所有？",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Choosing a domain name for a small bakery” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Choosing a domain name for a small bakery” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Choosing a domain name for a small bakery” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“为小面包店挑选域名”的情境，再练习开场句直到自然流畅。",
      "在“为小面包店挑选域名”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“为小面包店挑选域名”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "technology",
    "modelDialogue": [
      {
        "speaker": "Small business owner",
        "english": "I need a website for the bakery. Could you explain whether I should choose a dot com or a dot pt domain?",
        "chinese": "我的面包店需要一个网站。您能解释我该选点com还是点pt域名吗？"
      },
      {
        "speaker": "Web designer",
        "english": "A dot pt address tells local customers you are Portuguese, but a dot com is easier to remember for visitors from abroad.",
        "chinese": "点pt地址能让本地顾客知道你是葡萄牙的，但点com对国外访客更容易记。"
      },
      {
        "speaker": "Small business owner",
        "english": "Most of my customers are on my street, though I hope to sell cakes online later. What do you suggest?",
        "chinese": "我的顾客大多来自这条街，不过我希望以后能网上卖蛋糕。您建议什么？"
      },
      {
        "speaker": "Web designer",
        "english": "Then register both if you can, and make the local one the main shop while the dot com redirects to it.",
        "chinese": "如果可以，两个都注册，把本地域名作为主站，点com跳转到它。"
      },
      {
        "speaker": "Small business owner",
        "english": "That sounds sensible. Could we check whether a short name like farinha dot pt is free?",
        "chinese": "这听起来合理。我们能查一下像farinha点pt这样短的名字是否还能注册吗？"
      },
      {
        "speaker": "Web designer",
        "english": "It is taken, but farinha bakery dot pt and farinhabakery dot com are both available.",
        "chinese": "已经被注册了，但farinha bakery点pt和farinhabakery点com都还能注册。"
      },
      {
        "speaker": "Small business owner",
        "english": "Let us choose the shorter of the two for the shop. How long does registration take, and who owns the name?",
        "chinese": "那给店铺选两个里较短的那个。注册需要多久，域名归谁所有？"
      },
      {
        "speaker": "Web designer",
        "english": "You will be the legal owner, and registration takes about ten minutes. I will send you the login details once it is active.",
        "chinese": "您将是合法持有人，注册大约十分钟。激活后我把登录信息发给您。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the choosing a domain name for a small bakery goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through choosing a domain name for a small bakery in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to choosing a domain name for a small bakery, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during choosing a domain name for a small bakery."
      }
    ]
  },
  {
    "id": "m5-oral-094",
    "title": "Leading a project handover meeting",
    "titleZh": "主持项目交接会议",
    "situation": "You are handing over a three-year rail signalling project in Rotterdam to a new lead before you move to another department, and you meet to review risks, contacts and unfinished tasks.",
    "situationZh": "你在调去另一个部门前，要把鹿特丹一个为期三年的铁路信号项目交接给新负责人；你们见面梳理风险、联系人和未完成事项。",
    "roles": [
      {
        "name": "Outgoing project lead",
        "nameZh": "离任项目负责人",
        "description": "Opens the exchange about leading a project handover meeting, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“主持项目交接会议”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Incoming project lead",
        "nameZh": "接任项目负责人",
        "description": "Responds to the request about leading a project handover meeting, offers options and confirms the next step.",
        "descriptionZh": "回应关于“主持项目交接会议”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Thanks for taking this on. Let us start with the two risks that could affect the April testing date.",
        "chinese": "谢谢你接手。我们先从可能影响四月测试日期的两个风险开始。",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "I read the risk log. Which of them is more likely to cause a delay, the supplier's software or the station access permits?",
        "chinese": "我看了风险日志。哪一个更可能导致延期，是供应商的软件还是车站准入许可？",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "The permits, because two stations still need approval from the local council and the officer there changes in March.",
        "chinese": "是许可，因为还有两个车站需要当地议会批准，而负责官员三月会换人。",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "Who knows the council process best, and can we meet them before the change of staff?",
        "chinese": "谁最熟悉议会的流程，我们能在人员变动前见他们吗？",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "They are in the shared folder under February tests, but I would ask for written confirmation of each fix.",
        "chinese": "它们在共享文件夹的二月测试目录下，不过我会要求他们对每项修复提供书面确认。",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Leading a project handover meeting” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Leading a project handover meeting” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Leading a project handover meeting” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“主持项目交接会议”的情境，再练习开场句直到自然流畅。",
      "在“主持项目交接会议”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“主持项目交接会议”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "advanced",
    "category": "workplace",
    "modelDialogue": [
      {
        "speaker": "Outgoing project lead",
        "english": "Thanks for taking this on. Let us start with the two risks that could affect the April testing date.",
        "chinese": "谢谢你接手。我们先从可能影响四月测试日期的两个风险开始。"
      },
      {
        "speaker": "Incoming project lead",
        "english": "I read the risk log. Which of them is more likely to cause a delay, the supplier's software or the station access permits?",
        "chinese": "我看了风险日志。哪一个更可能导致延期，是供应商的软件还是车站准入许可？"
      },
      {
        "speaker": "Outgoing project lead",
        "english": "The permits, because two stations still need approval from the local council and the officer there changes in March.",
        "chinese": "是许可，因为还有两个车站需要当地议会批准，而负责官员三月会换人。"
      },
      {
        "speaker": "Incoming project lead",
        "english": "Who knows the council process best, and can we meet them before the change of staff?",
        "chinese": "谁最熟悉议会的流程，我们能在人员变动前见他们吗？"
      },
      {
        "speaker": "Outgoing project lead",
        "english": "Marta in the legal team has handled every permit so far; she can introduce you next Tuesday.",
        "chinese": "法务团队的玛尔塔到目前为止处理过所有许可，她下周二可以把你介绍给他们。"
      },
      {
        "speaker": "Incoming project lead",
        "english": "Good. What about the supplier's testing reports? Where are the latest versions kept?",
        "chinese": "好。供应商的测试报告呢？最新版本放在哪里？"
      },
      {
        "speaker": "Outgoing project lead",
        "english": "They are in the shared folder under February tests, but I would ask for written confirmation of each fix.",
        "chinese": "它们在共享文件夹的二月测试目录下，不过我会要求他们对每项修复提供书面确认。"
      },
      {
        "speaker": "Incoming project lead",
        "english": "Understood. Send me the folder link and a short note on which tasks you will finish before you move.",
        "chinese": "明白。请把文件夹链接和一份说明发给我，写清你调岗前会完成哪些任务。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the leading a project handover meeting goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through leading a project handover meeting in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to leading a project handover meeting, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during leading a project handover meeting."
      }
    ]
  },
  {
    "id": "m5-oral-095",
    "title": "Asking a colleague to cover a client call",
    "titleZh": "请同事代接客户电话",
    "situation": "You have a hospital appointment during a scheduled client review call in London tomorrow, and you ask a teammate in the office to cover the call and explain the three points you need her to raise.",
    "situationZh": "你明天在伦敦预约了医院，正好撞上一个已安排的客户评审电话，你请办公室同事代接，并说明需要她提出的三点。",
    "roles": [
      {
        "name": "Colleague A",
        "nameZh": "同事甲",
        "description": "Opens the exchange about asking a colleague to cover a client call, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“请同事代接客户电话”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Colleague B",
        "nameZh": "同事乙",
        "description": "Responds to the request about asking a colleague to cover a client call, offers options and confirms the next step.",
        "descriptionZh": "回应关于“请同事代接客户电话”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Could you cover the ten o'clock call with our client in Leeds tomorrow? I have a hospital appointment.",
        "chinese": "你明天能替我接和利兹客户十点的电话吗？我预约了医院。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "I can. Has the client sent an agenda, or do we need to set the points ourselves?",
        "chinese": "可以。客户发议程了吗，还是我们需要自己定要点？",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "She sent a short agenda, and there are three points I need you to raise about the delivery date and budget.",
        "chinese": "她发了一个简短议程，我需要你提出三点，涉及交付日期和预算。",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "Send me the agenda and the latest cost sheet before six, and I will read them tonight.",
        "chinese": "请在六点前把议程和最新成本表发给我，我今晚看。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "Leave the exact date open, but confirm that we will send a revised plan by Wednesday noon.",
        "chinese": "先不给出确切日期，但要确认我们会在周三中午前发出修订计划。",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Asking a colleague to cover a client call” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Asking a colleague to cover a client call” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Asking a colleague to cover a client call” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“请同事代接客户电话”的情境，再练习开场句直到自然流畅。",
      "在“请同事代接客户电话”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“请同事代接客户电话”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "workplace",
    "modelDialogue": [
      {
        "speaker": "Colleague A",
        "english": "Could you cover the ten o'clock call with our client in Leeds tomorrow? I have a hospital appointment.",
        "chinese": "你明天能替我接和利兹客户十点的电话吗？我预约了医院。"
      },
      {
        "speaker": "Colleague B",
        "english": "I can. Has the client sent an agenda, or do we need to set the points ourselves?",
        "chinese": "可以。客户发议程了吗，还是我们需要自己定要点？"
      },
      {
        "speaker": "Colleague A",
        "english": "She sent a short agenda, and there are three points I need you to raise about the delivery date and budget.",
        "chinese": "她发了一个简短议程，我需要你提出三点，涉及交付日期和预算。"
      },
      {
        "speaker": "Colleague B",
        "english": "Send me the agenda and the latest cost sheet before six, and I will read them tonight.",
        "chinese": "请在六点前把议程和最新成本表发给我，我今晚看。"
      },
      {
        "speaker": "Colleague A",
        "english": "I will send both now. If she asks about the extra training days, say we are reviewing them and will reply on Friday.",
        "chinese": "我现在就把两份都发过去。如果她问额外的培训日，就说我们正在评估，周五回复。"
      },
      {
        "speaker": "Colleague B",
        "english": "Should I promise anything about the new delivery date, or leave it open?",
        "chinese": "关于新的交付日期我应该承诺什么吗，还是先不表态？"
      },
      {
        "speaker": "Colleague A",
        "english": "Leave the exact date open, but confirm that we will send a revised plan by Wednesday noon.",
        "chinese": "先不给出确切日期，但要确认我们会在周三中午前发出修订计划。"
      },
      {
        "speaker": "Colleague B",
        "english": "That is clear. I will take notes during the call and send you a summary straight afterwards.",
        "chinese": "清楚了。我会在电话里做记录，结束后马上把摘要发给你。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the asking a colleague to cover a client call goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through asking a colleague to cover a client call in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to asking a colleague to cover a client call, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during asking a colleague to cover a client call."
      }
    ]
  },
  {
    "id": "m5-oral-096",
    "title": "Discussing noise in an open-plan office",
    "titleZh": "反映开放式办公室噪音问题",
    "situation": "You sit near the sales phones in an open-plan office in Dublin and find it hard to concentrate on detailed reports, so you ask the office manager about quiet zones and headphones.",
    "situationZh": "你在都柏林一间开放式办公室坐在销售电话区附近，很难专心写详细报告，于是向办公室经理咨询安静区和耳机的事。",
    "roles": [
      {
        "name": "Employee",
        "nameZh": "员工",
        "description": "Opens the exchange about discussing noise in an open-plan office, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“反映开放式办公室噪音问题”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Office manager",
        "nameZh": "办公室经理",
        "description": "Responds to the request about discussing noise in an open-plan office, offers options and confirms the next step.",
        "descriptionZh": "回应关于“反映开放式办公室噪音问题”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Do you have a few minutes? I am finding it hard to concentrate near the sales phones when I write reports.",
        "chinese": "您有几分钟吗？我写报告时坐在销售电话附近很难集中注意力。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "You are not the first person to mention it. Is the problem mainly phone calls, or also people talking across desks?",
        "chinese": "你不是第一个提这件事的人。问题主要是电话，还是大家在工位间交谈？",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "Mostly calls and the printer alarm, especially on Tuesday and Wednesday when the sales team is in.",
        "chinese": "主要是电话和打印机提示音，尤其是销售团队到岗的周二和周三。",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "We have two empty desks in the back room, and we could reserve them as quiet working places for half-day blocks.",
        "chinese": "里间有两张空桌，我们可以把它们作为安静工作位，按半天预约。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "Thank you. When could the quiet desks be available, and how would I book one?",
        "chinese": "谢谢。安静工位什么时候能开放，我怎么预约？",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Discussing noise in an open-plan office” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Discussing noise in an open-plan office” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Discussing noise in an open-plan office” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“反映开放式办公室噪音问题”的情境，再练习开场句直到自然流畅。",
      "在“反映开放式办公室噪音问题”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“反映开放式办公室噪音问题”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "intermediate",
    "category": "workplace",
    "modelDialogue": [
      {
        "speaker": "Employee",
        "english": "Do you have a few minutes? I am finding it hard to concentrate near the sales phones when I write reports.",
        "chinese": "您有几分钟吗？我写报告时坐在销售电话附近很难集中注意力。"
      },
      {
        "speaker": "Office manager",
        "english": "You are not the first person to mention it. Is the problem mainly phone calls, or also people talking across desks?",
        "chinese": "你不是第一个提这件事的人。问题主要是电话，还是大家在工位间交谈？"
      },
      {
        "speaker": "Employee",
        "english": "Mostly calls and the printer alarm, especially on Tuesday and Wednesday when the sales team is in.",
        "chinese": "主要是电话和打印机提示音，尤其是销售团队到岗的周二和周三。"
      },
      {
        "speaker": "Office manager",
        "english": "We have two empty desks in the back room, and we could reserve them as quiet working places for half-day blocks.",
        "chinese": "里间有两张空桌，我们可以把它们作为安静工作位，按半天预约。"
      },
      {
        "speaker": "Employee",
        "english": "That would help a lot. Could people also borrow noise-cancelling headphones from reception?",
        "chinese": "那会帮大忙。大家也能到前台借降噪耳机吗？"
      },
      {
        "speaker": "Office manager",
        "english": "We have six pairs and can add more if people use them regularly. I will ask the sales lead to lower ring volume too.",
        "chinese": "我们有六副，如果大家经常用可以再加。我也会请销售主管把铃声调小。"
      },
      {
        "speaker": "Employee",
        "english": "Thank you. When could the quiet desks be available, and how would I book one?",
        "chinese": "谢谢。安静工位什么时候能开放，我怎么预约？"
      },
      {
        "speaker": "Office manager",
        "english": "From next Monday, using a shared calendar. I will send the link around this afternoon and add a short room guide.",
        "chinese": "下周一开始，用共享日历预约。我今天下午发链接，并附上一份简短使用说明。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the discussing noise in an open-plan office goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through discussing noise in an open-plan office in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to discussing noise in an open-plan office, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during discussing noise in an open-plan office."
      }
    ]
  },
  {
    "id": "m5-oral-097",
    "title": "Ordering a birthday cake from a bakery",
    "titleZh": "在面包店订购生日蛋糕",
    "situation": "You want to order a chocolate birthday cake for your mother at a bakery in Brussels, and you ask about size, message, collection time and whether they can write in English.",
    "situationZh": "你想在布鲁塞尔一家面包店为妈妈订一个巧克力生日蛋糕，询问尺寸、留言、取货时间以及能否用英文写字。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about ordering a birthday cake from a bakery, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“在面包店订购生日蛋糕”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Baker",
        "nameZh": "面包师",
        "description": "Responds to the request about ordering a birthday cake from a bakery, offers options and confirms the next step.",
        "descriptionZh": "回应关于“在面包店订购生日蛋糕”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I would like to order a birthday cake for my mother. Do you have chocolate cakes for eight people?",
        "chinese": "你好，我想为妈妈订一个生日蛋糕。你们有适合八人的巧克力蛋糕吗？",
        "context": "Opening the exchange",
        "contextZh": "开启对话"
      },
      {
        "english": "We do. A twenty-centimetre cake serves eight to ten people and costs twenty-eight euros.",
        "chinese": "有的。二十厘米的蛋糕够八到十人吃，二十八欧元。",
        "context": "Describing the need",
        "contextZh": "说明需求"
      },
      {
        "english": "That sounds right. Could you write \"Happy Birthday, Mum\" on top in white chocolate?",
        "chinese": "那正合适。您能用白巧克力在上面写“Happy Birthday, Mum”吗？",
        "context": "Adding a detail",
        "contextZh": "补充细节"
      },
      {
        "english": "We can write in English or French. Would you like a small decoration, such as flowers or stars?",
        "chinese": "我们可以用英文或法文写。您想要小花或星星之类的小装饰吗？",
        "context": "Checking a condition",
        "contextZh": "核实条件"
      },
      {
        "english": "Eleven works. I should also ask whether the cake contains nuts, because my nephew is allergic.",
        "chinese": "十一点可以。我还想问蛋糕含不含坚果，因为我侄子过敏。",
        "context": "Deciding and confirming",
        "contextZh": "决定并确认"
      }
    ],
    "tips": [
      "Read the “Ordering a birthday cake from a bakery” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Ordering a birthday cake from a bakery” exchange, check the important detail using the phrase about Adding a detail.",
      "Keep each turn in the “Ordering a birthday cake from a bakery” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“在面包店订购生日蛋糕”的情境，再练习开场句直到自然流畅。",
      "在“在面包店订购生日蛋糕”对话中同意前，用与“补充细节”相关的关键句核对重要细节。",
      "“在面包店订购生日蛋糕”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "food",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Hello, I would like to order a birthday cake for my mother. Do you have chocolate cakes for eight people?",
        "chinese": "你好，我想为妈妈订一个生日蛋糕。你们有适合八人的巧克力蛋糕吗？"
      },
      {
        "speaker": "Baker",
        "english": "We do. A twenty-centimetre cake serves eight to ten people and costs twenty-eight euros.",
        "chinese": "有的。二十厘米的蛋糕够八到十人吃，二十八欧元。"
      },
      {
        "speaker": "Customer",
        "english": "That sounds right. Could you write \"Happy Birthday, Mum\" on top in white chocolate?",
        "chinese": "那正合适。您能用白巧克力在上面写“Happy Birthday, Mum”吗？"
      },
      {
        "speaker": "Baker",
        "english": "We can write in English or French. Would you like a small decoration, such as flowers or stars?",
        "chinese": "我们可以用英文或法文写。您想要小花或星星之类的小装饰吗？"
      },
      {
        "speaker": "Customer",
        "english": "Some small stars would be nice. Can I collect it on Saturday morning at ten?",
        "chinese": "加些小星星挺好。我周六上午十点能取吗？"
      },
      {
        "speaker": "Baker",
        "english": "Saturday at ten is fine, but we open at nine and need two hours to finish the writing. Could you come at eleven?",
        "chinese": "周六十点可以，但我们九点开门，写字需要两小时。您能十一点来吗？"
      },
      {
        "speaker": "Customer",
        "english": "Eleven works. I should also ask whether the cake contains nuts, because my nephew is allergic.",
        "chinese": "十一点可以。我还想问蛋糕含不含坚果，因为我侄子过敏。"
      },
      {
        "speaker": "Baker",
        "english": "The chocolate cake has no nuts, but it is made in a kitchen that handles nuts. I will note that on your receipt.",
        "chinese": "巧克力蛋糕不含坚果，但制作厨房也处理坚果。我会在收据上注明。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the ordering a birthday cake from a bakery goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through ordering a birthday cake from a bakery in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to ordering a birthday cake from a bakery, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during ordering a birthday cake from a bakery."
      }
    ]
  },
  {
    "id": "m5-oral-098",
    "title": "Asking about the ingredients in a street food dish",
    "titleZh": "询问街头小吃配料",
    "situation": "You are at a night market in Bangkok and want to try a grilled noodle dish, but you cannot eat shellfish or very spicy food, so you ask the vendor what is in the sauce and how it is cooked.",
    "situationZh": "你在曼谷一个夜市想尝一道烤面，但你不能吃贝类也不能吃太辣，于是问摊主酱汁里有什么以及怎么做的。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about asking about the ingredients in a street food dish, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“询问街头小吃配料”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Street food vendor",
        "nameZh": "小吃摊主",
        "description": "Responds to the request about asking about the ingredients in a street food dish, offers options and confirms the next step.",
        "descriptionZh": "回应关于“询问街头小吃配料”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, that smells wonderful. What is in the brown sauce on the noodles?",
        "chinese": "你好，这闻起来真香。面条上的棕色酱汁里有什么？",
        "context": "Starting the request",
        "contextZh": "提出请求"
      },
      {
        "english": "It has soy sauce, palm sugar, garlic and a little oyster sauce.",
        "chinese": "有酱油、棕榈糖、大蒜和一点蚝油。",
        "context": "Explaining the situation",
        "contextZh": "解释情况"
      },
      {
        "english": "I cannot eat shellfish, so I should avoid the oyster sauce. Is there a version without it?",
        "chinese": "我不能吃贝类，所以得避开蚝油。有不加蚝油的做法吗？",
        "context": "Clarifying the details",
        "contextZh": "澄清细节"
      },
      {
        "english": "I can make it with soy sauce, lime and a little chilli instead. How spicy can you eat?",
        "chinese": "我可以用酱油、青柠和一点辣椒代替。您能吃多辣？",
        "context": "Raising a concern",
        "contextZh": "提出顾虑"
      },
      {
        "english": "Thank you for being so careful. Could I have a small portion with extra vegetables and no peanuts?",
        "chinese": "谢谢你这么细心。我能要小份、多加蔬菜、不要花生吗？",
        "context": "Accepting the plan",
        "contextZh": "接受方案"
      }
    ],
    "tips": [
      "Read the “Asking about the ingredients in a street food dish” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Asking about the ingredients in a street food dish” exchange, check the important detail using the phrase about Clarifying the details.",
      "Keep each turn in the “Asking about the ingredients in a street food dish” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“询问街头小吃配料”的情境，再练习开场句直到自然流畅。",
      "在“询问街头小吃配料”对话中同意前，用与“澄清细节”相关的关键句核对重要细节。",
      "“询问街头小吃配料”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "food",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Hello, that smells wonderful. What is in the brown sauce on the noodles?",
        "chinese": "你好，这闻起来真香。面条上的棕色酱汁里有什么？"
      },
      {
        "speaker": "Street food vendor",
        "english": "It has soy sauce, palm sugar, garlic and a little oyster sauce.",
        "chinese": "有酱油、棕榈糖、大蒜和一点蚝油。"
      },
      {
        "speaker": "Customer",
        "english": "I cannot eat shellfish, so I should avoid the oyster sauce. Is there a version without it?",
        "chinese": "我不能吃贝类，所以得避开蚝油。有不加蚝油的做法吗？"
      },
      {
        "speaker": "Street food vendor",
        "english": "I can make it with soy sauce, lime and a little chilli instead. How spicy can you eat?",
        "chinese": "我可以用酱油、青柠和一点辣椒代替。您能吃多辣？"
      },
      {
        "speaker": "Customer",
        "english": "Only mild, please. Is the grill shared with prawns or other seafood?",
        "chinese": "请只放微辣。烤架和虾或其他海鲜共用吗？"
      },
      {
        "speaker": "Street food vendor",
        "english": "The grill is only for noodles and chicken, but the cutting board is used for everything, so I will wipe it first.",
        "chinese": "烤架只烤面和鸡肉，但砧板什么都切，所以我先擦干净。"
      },
      {
        "speaker": "Customer",
        "english": "Thank you for being so careful. Could I have a small portion with extra vegetables and no peanuts?",
        "chinese": "谢谢你这么细心。我能要小份、多加蔬菜、不要花生吗？"
      },
      {
        "speaker": "Street food vendor",
        "english": "Of course. It will take about five minutes, and I will serve it in a clean paper box.",
        "chinese": "当然。大约五分钟，我会用干净的纸盒装给您。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the asking about the ingredients in a street food dish goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through asking about the ingredients in a street food dish in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to asking about the ingredients in a street food dish, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during asking about the ingredients in a street food dish."
      }
    ]
  },
  {
    "id": "m5-oral-099",
    "title": "Returning a faulty toaster for a refund",
    "titleZh": "退回故障烤面包机并要求退款",
    "situation": "You bought a toaster from an electronics shop in Leeds six days ago and it burns every slice on one side, so you take it back with the receipt and ask for a refund or replacement.",
    "situationZh": "你六天前在利兹一家电子产品商店买了一台烤面包机，烤每片面包都糊一边，你带着收据回去要求退款或换货。",
    "roles": [
      {
        "name": "Customer",
        "nameZh": "顾客",
        "description": "Opens the exchange about returning a faulty toaster for a refund, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“退回故障烤面包机并要求退款”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "Shop assistant",
        "nameZh": "店员",
        "description": "Responds to the request about returning a faulty toaster for a refund, offers options and confirms the next step.",
        "descriptionZh": "回应关于“退回故障烤面包机并要求退款”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "Hello, I bought this toaster here on Saturday, and it burns every slice on one side.",
        "chinese": "你好，我周六在这里买了这台烤面包机，它烤每片面包都糊一边。",
        "context": "Raising the matter",
        "contextZh": "说明来意"
      },
      {
        "english": "Do you have the receipt and the original box? And have you tried it on more than one socket?",
        "chinese": "您有收据和原包装盒吗？试过换一个插座吗？",
        "context": "Giving details",
        "contextZh": "补充细节"
      },
      {
        "english": "I have the receipt and the box, and I tried it in the kitchen and the dining room with the same result.",
        "chinese": "我有收据和盒子，在厨房和餐厅的插座都试过，结果一样。",
        "context": "Asking a follow-up",
        "contextZh": "追问细节"
      },
      {
        "english": "I am sorry about that. You can have a replacement today, or a full refund to your card.",
        "chinese": "很抱歉。您今天可以换一台新的，或者全额退款到您的卡上。",
        "context": "Stating the options",
        "contextZh": "说明选择"
      },
      {
        "english": "That is fine. Could you also confirm that the refund includes the delivery charge I paid?",
        "chinese": "可以。您还能确认退款包含我付的配送费吗？",
        "context": "Agreeing on the next step",
        "contextZh": "商定下一步"
      }
    ],
    "tips": [
      "Read the “Returning a faulty toaster for a refund” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Returning a faulty toaster for a refund” exchange, check the important detail using the phrase about Asking a follow-up.",
      "Keep each turn in the “Returning a faulty toaster for a refund” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“退回故障烤面包机并要求退款”的情境，再练习开场句直到自然流畅。",
      "在“退回故障烤面包机并要求退款”对话中同意前，用与“追问细节”相关的关键句核对重要细节。",
      "“退回故障烤面包机并要求退款”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "beginner",
    "category": "finance",
    "modelDialogue": [
      {
        "speaker": "Customer",
        "english": "Hello, I bought this toaster here on Saturday, and it burns every slice on one side.",
        "chinese": "你好，我周六在这里买了这台烤面包机，它烤每片面包都糊一边。"
      },
      {
        "speaker": "Shop assistant",
        "english": "Do you have the receipt and the original box? And have you tried it on more than one socket?",
        "chinese": "您有收据和原包装盒吗？试过换一个插座吗？"
      },
      {
        "speaker": "Customer",
        "english": "I have the receipt and the box, and I tried it in the kitchen and the dining room with the same result.",
        "chinese": "我有收据和盒子，在厨房和餐厅的插座都试过，结果一样。"
      },
      {
        "speaker": "Shop assistant",
        "english": "I am sorry about that. You can have a replacement today, or a full refund to your card.",
        "chinese": "很抱歉。您今天可以换一台新的，或者全额退款到您的卡上。"
      },
      {
        "speaker": "Customer",
        "english": "I would prefer a refund, because I am not sure this model is reliable. Do you need to test it first?",
        "chinese": "我更希望退款，因为我不确定这个型号是否可靠。你们要先测试吗？"
      },
      {
        "speaker": "Shop assistant",
        "english": "Yes, our technician will check it in the back, which takes about ten minutes.",
        "chinese": "是的，我们的技术员会在后面检查，大约十分钟。"
      },
      {
        "speaker": "Customer",
        "english": "That is fine. Could you also confirm that the refund includes the delivery charge I paid?",
        "chinese": "可以。您还能确认退款包含我付的配送费吗？"
      },
      {
        "speaker": "Shop assistant",
        "english": "Yes, the full amount of thirty-four pounds will go back to your card within three working days.",
        "chinese": "是的，全部三十四英镑会在三个工作日内退回您的卡上。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the returning a faulty toaster for a refund goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through returning a faulty toaster for a refund in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to returning a faulty toaster for a refund, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during returning a faulty toaster for a refund."
      }
    ]
  },
  {
    "id": "m5-oral-100",
    "title": "Asking about a pension contribution at work",
    "titleZh": "咨询工作养老金缴款",
    "situation": "You have just joined a design company in Copenhagen and meet an HR adviser to understand how the company pension scheme works, how much you and the employer pay, and how changing your contribution affects your pay.",
    "situationZh": "你刚加入哥本哈根一家设计公司，与人力资源顾问见面，了解公司养老金方案如何运作、你和雇主各缴多少，以及调整缴款比例对工资的影响。",
    "roles": [
      {
        "name": "Employee",
        "nameZh": "员工",
        "description": "Opens the exchange about asking about a pension contribution at work, explains what they need and asks follow-up questions.",
        "descriptionZh": "在“咨询工作养老金缴款”情境中发起对话，说明需求并提出后续问题。"
      },
      {
        "name": "HR adviser",
        "nameZh": "人力资源顾问",
        "description": "Responds to the request about asking about a pension contribution at work, offers options and confirms the next step.",
        "descriptionZh": "回应关于“咨询工作养老金缴款”的请求，提供选择并确认下一步。"
      }
    ],
    "keyPhrases": [
      {
        "english": "I have received the pension form, but I am not sure how much I should contribute each month.",
        "chinese": "我收到了养老金表格，但不确定每月应该缴多少。",
        "context": "Setting out the goal",
        "contextZh": "说明目的"
      },
      {
        "english": "The company matches up to five percent of your salary, so contributing five percent gives you the full employer contribution.",
        "chinese": "公司最多按你工资的百分之五配缴，所以你缴百分之五就能拿到雇主全额缴款。",
        "context": "Sharing the problem",
        "contextZh": "说明问题"
      },
      {
        "english": "If I contribute five percent, roughly how much comes out of my monthly pay before tax?",
        "chinese": "如果我缴百分之五，每月税前工资大概会扣掉多少？",
        "context": "Confirming a point",
        "contextZh": "确认要点"
      },
      {
        "english": "On your salary, it is about two hundred and fifty euros a month, and the tax deduction reduces the real cost.",
        "chinese": "以你的工资算，每月大约二百五十欧元，税前扣除会降低实际成本。",
        "context": "Explaining the rule",
        "contextZh": "解释规定"
      },
      {
        "english": "Good. Which fund is the default option, and can I choose a lower-risk fund if I plan to retire in twenty-five years?",
        "chinese": "好。默认选项是哪个基金，如果我计划二十五年后退休，可以选风险更低的基金吗？",
        "context": "Closing the exchange",
        "contextZh": "结束对话"
      }
    ],
    "tips": [
      "Read the “Asking about a pension contribution at work” situation aloud once, then practise the opening line until it sounds natural.",
      "Before you agree in the “Asking about a pension contribution at work” exchange, check the important detail using the phrase about Confirming a point.",
      "Keep each turn in the “Asking about a pension contribution at work” exchange short, and finish by confirming the next step in your own words."
    ],
    "tipsZh": [
      "先朗读“咨询工作养老金缴款”的情境，再练习开场句直到自然流畅。",
      "在“咨询工作养老金缴款”对话中同意前，用与“确认要点”相关的关键句核对重要细节。",
      "“咨询工作养老金缴款”对话中每轮发言保持简短，最后用自己的话确认下一步。"
    ],
    "level": "advanced",
    "category": "finance",
    "modelDialogue": [
      {
        "speaker": "Employee",
        "english": "I have received the pension form, but I am not sure how much I should contribute each month.",
        "chinese": "我收到了养老金表格，但不确定每月应该缴多少。"
      },
      {
        "speaker": "HR adviser",
        "english": "The company matches up to five percent of your salary, so contributing five percent gives you the full employer contribution.",
        "chinese": "公司最多按你工资的百分之五配缴，所以你缴百分之五就能拿到雇主全额缴款。"
      },
      {
        "speaker": "Employee",
        "english": "If I contribute five percent, roughly how much comes out of my monthly pay before tax?",
        "chinese": "如果我缴百分之五，每月税前工资大概会扣掉多少？"
      },
      {
        "speaker": "HR adviser",
        "english": "On your salary, it is about two hundred and fifty euros a month, and the tax deduction reduces the real cost.",
        "chinese": "以你的工资算，每月大约二百五十欧元，税前扣除会降低实际成本。"
      },
      {
        "speaker": "Employee",
        "english": "I did not realize the tax advantage was that significant. Can I increase my contribution later in the year?",
        "chinese": "我没意识到税收优惠有这么大。我年内可以再提高缴款比例吗？"
      },
      {
        "speaker": "HR adviser",
        "english": "You can change it twice a year, in January and July, and the change appears in the following month's pay.",
        "chinese": "每年可以改两次，一月和七月，变动会在下个月工资中体现。"
      },
      {
        "speaker": "Employee",
        "english": "Good. Which fund is the default option, and can I choose a lower-risk fund if I plan to retire in twenty-five years?",
        "chinese": "好。默认选项是哪个基金，如果我计划二十五年后退休，可以选风险更低的基金吗？"
      },
      {
        "speaker": "HR adviser",
        "english": "The default is a medium-risk global fund; you can switch funds online, but I will email both fact sheets so you can compare them.",
        "chinese": "默认是中等风险的全球基金；您可以在线转换基金，但我会把两份说明发到您邮箱供比较。"
      }
    ],
    "rubric": [
      {
        "criterion": "Task fulfilment",
        "criterionZh": "任务完成度",
        "maxScore": 25,
        "description": "Completes the asking about a pension contribution at work goal using the details in the situation and reaches a clear next step."
      },
      {
        "criterion": "Fluency and coherence",
        "criterionZh": "流利与连贯",
        "maxScore": 25,
        "description": "Moves through asking about a pension contribution at work in a logical order without long pauses or abrupt topic changes."
      },
      {
        "criterion": "Lexical and grammatical accuracy",
        "criterionZh": "词汇与语法准确性",
        "maxScore": 25,
        "description": "Uses vocabulary and structures suited to asking about a pension contribution at work, forming questions and answers accurately."
      },
      {
        "criterion": "Pronunciation and interaction",
        "criterionZh": "发音与互动",
        "maxScore": 25,
        "description": "Is intelligible, confirms key information and responds naturally to the partner during asking about a pension contribution at work."
      }
    ]
  }
];
