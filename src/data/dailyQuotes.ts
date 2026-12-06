import { expandedQuotes } from './dailyQuotes/expanded';
import { expandedQuotes2 } from './dailyQuotes/expanded-set-2';
import { expandedQuotes3 } from './dailyQuotes/expanded-set-3';
import { expandedQuotes4 } from './dailyQuotes/expanded-set-4';
import { expandedQuotes5 } from './dailyQuotes/expanded-set-5';
import { megaQuotes } from './dailyQuotes/mega-quotes';
import { megaQuotes2 } from './dailyQuotes/mega-quotes-2';
import { megaQuotes3 } from './dailyQuotes/mega-quotes-3';
import { enhanceQuotes } from './dailyQuotes/quoteQualityFix';

export interface DailyQuote {
  id: number;
  text: string;
  author: string;
  category: string;
  /** Optional bilingual annotations added for the mega quote sets. */
  translationZh?: string;
  commentary?: string;
  commentaryZh?: string;
}

const allDailyQuotes: DailyQuote[] = [
  { id: 1, text: "The only thing we have to fear is fear itself.", author: "Franklin D. Roosevelt", category: "Courage" },
  { id: 2, text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein", category: "Wisdom" },
  { id: 3, text: "Life is what happens when you're busy making other plans.", author: "John Lennon", category: "Life" },
  { id: 4, text: "The journey of a thousand miles begins with one step.", author: "Lao Tzu", category: "Motivation" },
  { id: 5, text: "To be or not to be, that is the question.", author: "William Shakespeare", category: "Philosophy" },
  { id: 6, text: "I think, therefore I am.", author: "René Descartes", category: "Philosophy" },
  { id: 7, text: "That which does not kill us makes us stronger.", author: "Friedrich Nietzsche", category: "Strength" },
  { id: 8, text: "The unexamined life is not worth living.", author: "Socrates", category: "Wisdom" },
  { id: 9, text: "Knowledge is power.", author: "Francis Bacon", category: "Knowledge" },
  { id: 10, text: "Imagination is more important than knowledge.", author: "Albert Einstein", category: "Creativity" },
  { id: 11, text: "Be the change you wish to see in the world.", author: "Mahatma Gandhi", category: "Change" },
  { id: 12, text: "The only thing necessary for the triumph of evil is for good men to do nothing.", author: "Edmund Burke", category: "Courage" },
  { id: 13, text: "To err is human; to forgive, divine.", author: "Alexander Pope", category: "Forgiveness" },
  { id: 14, text: "Fortune favors the bold.", author: "Virgil", category: "Courage" },
  { id: 15, text: "Actions speak louder than words.", author: "Abraham Lincoln", category: "Actions" },
  { id: 16, text: "The pen is mightier than the sword.", author: "Edward Bulwer-Lytton", category: "Wisdom" },
  { id: 17, text: "When you reach the end of your rope, tie a knot in it and hang on.", author: "Franklin D. Roosevelt", category: "Perseverance" },
  { id: 18, text: "The greatest glory in living lies not in never falling, but in rising every time we fall.", author: "Nelson Mandela", category: "Resilience" },
  { id: 19, text: "In three words I can sum up everything I've learned about life: it goes on.", author: "Robert Frost", category: "Life" },
  { id: 20, text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb", category: "Motivation" },
  { id: 21, text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs", category: "Life" },
  { id: 22, text: "Stay hungry, stay foolish.", author: "Steve Jobs", category: "Motivation" },
  { id: 23, text: "The only impossible journey is the one you never begin.", author: "Tony Robbins", category: "Motivation" },
  { id: 24, text: "Darkness cannot drive out darkness: only light can do that.", author: "Martin Luther King Jr.", category: "Peace" },
  { id: 25, text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt", category: "Dreams" },
  { id: 26, text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle", category: "Hope" },
  { id: 27, text: "The mind is everything. What you think you become.", author: "Buddha", category: "Mind" },
  { id: 28, text: "Two things are infinite: the universe and human stupidity.", author: "Albert Einstein", category: "Humor" },
  { id: 29, text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky", category: "Opportunity" },
  { id: 30, text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford", category: "Belief" },
  { id: 31, text: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas Edison", category: "Perseverance" },
  { id: 32, text: "The greatest way to live with honor in this world is to be what we pretend to be.", author: "Socrates", category: "Integrity" },
  { id: 33, text: "If you want to lift yourself up, lift up someone else.", author: "Booker T. Washington", category: "Kindness" },
  { id: 34, text: "I am not a product of my circumstances. I am a product of my decisions.", author: "Stephen Covey", category: "Decisions" },
  { id: 35, text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair", category: "Fear" },
  { id: 36, text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt", category: "Doubt" },
  { id: 37, text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt", category: "Action" },
  { id: 38, text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", category: "Courage" },
  { id: 39, text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt", category: "Belief" },
  { id: 40, text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius", category: "Perseverance" },
  { id: 41, text: "Quality is not an act, it is a habit.", author: "Aristotle", category: "Quality" },
  { id: 42, text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe", category: "Action" },
  { id: 43, text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson", category: "Inner strength" },
  { id: 44, text: "The best revenge is massive success.", author: "Frank Sinatra", category: "Success" },
  { id: 45, text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau", category: "Hard work" },
  { id: 46, text: "Don't be afraid to give up the good to go for the great.", author: "John D. Rockefeller", category: "Ambition" },
  { id: 47, text: "I find that the harder I work, the more luck I seem to have.", author: "Thomas Jefferson", category: "Hard work" },
  { id: 48, text: "Success is walking from failure to failure with no loss of enthusiasm.", author: "Winston Churchill", category: "Perseverance" },
  { id: 49, text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney", category: "Action" },
  { id: 50, text: "If you really look closely, most overnight successes took a long time.", author: "Steve Jobs", category: "Patience" },
  { id: 51, text: "The secret of getting ahead is getting started.", author: "Mark Twain", category: "Action" },
  { id: 52, text: "Don't let yesterday take up too much of today.", author: "Will Rogers", category: "Present" },
  { id: 53, text: "You learn more from failure than from success. Don't let it stop you. Failure builds character.", author: "Unknown", category: "Failure" },
  { id: 54, text: "People who are crazy enough to think they can change the world, are the ones who do.", author: "Rob Siltanen", category: "Ambition" },
  { id: 55, text: "The only person you are destined to become is the person you decide to be.", author: "Ralph Waldo Emerson", category: "Destiny" },
  { id: 56, text: "Knowing is not enough; we must apply. Willing is not enough; we must do.", author: "Johann Wolfgang von Goethe", category: "Action" },
  { id: 57, text: "We generate fears while we sit. We overcome them by action.", author: "Dr. Henry Link", category: "Fear" },
  { id: 58, text: "Security is mostly a superstition. Life is either a daring adventure or nothing.", author: "Helen Keller", category: "Adventure" },
  { id: 59, text: "The man who has confidence in himself gains the confidence of others.", author: "Hasidic Proverb", category: "Confidence" },
  { id: 60, text: "Definiteness of purpose is the starting point of all achievement.", author: "W. Clement Stone", category: "Purpose" },
  { id: 61, text: "The only place where success comes before work is in the dictionary.", author: "Vidal Sassoon", category: "Hard work" },
  { id: 62, text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde", category: "Individuality" },
  { id: 63, text: "Tell me and I forget. Teach me and I remember. Involve me and I learn.", author: "Benjamin Franklin", category: "Learning" },
  { id: 64, text: "It is not the strongest of the species that survives, nor the most intelligent, but the one most responsive to change.", author: "Charles Darwin", category: "Adaptation" },
  { id: 65, text: "A person who never made a mistake never tried anything new.", author: "Albert Einstein", category: "Mistakes" },
  { id: 66, text: "The greatest failure is the failure to try.", author: "William Jennings Bryan", category: "Failure" },
  { id: 67, text: "Nothing is impossible, the word itself says 'I'm possible'!", author: "Audrey Hepburn", category: "Possibility" },
  { id: 68, text: "Limitations live only in our minds. But if we use our imaginations, our possibilities become limitless.", author: "Jamie Paolinetti", category: "Imagination" },
  { id: 69, text: "What we achieve inwardly will change outer reality.", author: "Plutarch", category: "Inner change" },
  { id: 70, text: "Setting goals is the first step in turning the invisible into the visible.", author: "Tony Robbins", category: "Goals" },
  { id: 71, text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis", category: "Dreams" },
  { id: 72, text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "Passion" },
  { id: 73, text: "Opportunity does not knock, it presents itself when you beat down the door.", author: "Kyle Chandler", category: "Opportunity" },
  { id: 74, text: "The best way to predict the future is to create it.", author: "Peter Drucker", category: "Future" },
  { id: 75, text: "If you look at what you have in life, you'll always have more.", author: "Oprah Winfrey", category: "Gratitude" },
  { id: 76, text: "Everything has beauty, but not everyone sees it.", author: "Confucius", category: "Beauty" },
  { id: 77, text: "Keep your face always toward the sunshine—and shadows will fall behind you.", author: "Walt Whitman", category: "Positivity" },
  { id: 78, text: "The pessimist sees difficulty in every opportunity. The optimist sees opportunity in every difficulty.", author: "Winston Churchill", category: "Optimism" },
  { id: 79, text: "Don't count the days, make the days count.", author: "Muhammad Ali", category: "Motivation" },
  { id: 80, text: "A journey of a thousand miles begins with a single step.", author: "Lao Tzu", category: "Beginnings" },
  { id: 81, text: "With the new day comes new strength and new thoughts.", author: "Eleanor Roosevelt", category: "New day" },
  { id: 82, text: "The purpose of our lives is to be happy.", author: "Dalai Lama", category: "Happiness" },
  { id: 83, text: "Life is really simple, but we insist on making it complicated.", author: "Confucius", category: "Simplicity" },
  { id: 84, text: "In the end, it's not the years in your life that count. It's the life in your years.", author: "Abraham Lincoln", category: "Life" },
  { id: 85, text: "May you live all the days of your life.", author: "Jonathan Swift", category: "Life" },
  { id: 86, text: "Life itself is the most wonderful fairy tale.", author: "Hans Christian Andersen", category: "Life" },
  { id: 87, text: "Do one thing every day that scares you.", author: "Eleanor Roosevelt", category: "Courage" },
  { id: 88, text: "If you want to achieve greatness stop asking for permission.", author: "Anonymous", category: "Greatness" },
  { id: 89, text: "Everything you can imagine is real.", author: "Pablo Picasso", category: "Imagination" },
  { id: 90, text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci", category: "Simplicity" },
  { id: 91, text: "The best is yet to come.", author: "Frank Sinatra", category: "Future" },
  { id: 92, text: "Take care of your body. It's the only place you have to live.", author: "Jim Rohn", category: "Health" },
  { id: 93, text: "An investment in knowledge pays the best interest.", author: "Benjamin Franklin", category: "Knowledge" },
  { id: 94, text: "Learning is never done without errors and defeat.", author: "Vladimir Lenin", category: "Learning" },
  { id: 95, text: "The power of imagination makes us infinite.", author: "John Muir", category: "Imagination" },
  { id: 96, text: "There is no substitute for hard work.", author: "Thomas Edison", category: "Hard work" },
  { id: 97, text: "Dream big and dare to fail.", author: "Norman Vaughan", category: "Dreams" },
  { id: 98, text: "What you get by achieving your goals is not as important as what you become by achieving your goals.", author: "Zig Ziglar", category: "Growth" },
  { id: 99, text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama", category: "Happiness" },
  { id: 100, text: "The only true wisdom is in knowing you know nothing.", author: "Socrates", category: "Wisdom" },
  ...expandedQuotes,
  ...expandedQuotes2,
  ...expandedQuotes3,
  ...expandedQuotes4,
  ...expandedQuotes5,
];

// 按规范化文本去重（大小写/空白不敏感），保留首次出现的条目。
// 基础语录与 expanded 系列中的正确署名优先于后续集合中的重复条目。
const seenQuoteTexts = new Set<string>();
export const dailyQuotes: DailyQuote[] = enhanceQuotes(
  [...allDailyQuotes, ...megaQuotes, ...megaQuotes2, ...megaQuotes3].filter((q) => {
    const key = (q.text || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (!key) return true;
    if (seenQuoteTexts.has(key)) return false;
    seenQuoteTexts.add(key);
    return true;
  }),
);

export default dailyQuotes;
