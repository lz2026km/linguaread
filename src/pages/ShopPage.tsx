import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import { useEffect, useRef, useState } from 'react';
import Header from '../components/Header';
import { Coins, Crown, Gift, CheckCircle } from 'lucide-react';
import { getCoinService } from '../services/shop/coinService';
import type { CoinTransaction } from '../services/shop/coinService';
import { getCurrentLevel } from '../services/gamification/xp';

type Rarity = '普通' | '稀有' | '史诗' | '传说';

interface ShopItem {
  id: string;
  icon: string;
  name: string;
  description: string;
  price: number;
  rarity: Rarity;
  category: string;
}

const CATEGORIES = ['全部', '头像框', '主题皮肤', '功能道具', '学习加速', '实物奖励'];

const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'avatar-1',
    icon: '🌸',
    name: '樱花头像框',
    description: '粉色樱花飘落，浪漫又清新',
    price: 150,
    rarity: '普通',
    category: '头像框',
  },
  {
    id: 'avatar-2',
    icon: '🌟',
    name: '星光头像框',
    description: '闪耀渐变光环，展示学习热情',
    price: 200,
    rarity: '稀有',
    category: '头像框',
  },
  {
    id: 'avatar-3',
    icon: '👑',
    name: '皇冠头像框',
    description: '尊贵皇冠装饰，学霸的象征',
    price: 500,
    rarity: '史诗',
    category: '头像框',
  },
  {
    id: 'avatar-4',
    icon: '🐉',
    name: '神龙头像框',
    description: '传说神龙环绕，全站稀有展示',
    price: 1200,
    rarity: '传说',
    category: '头像框',
  },
  {
    id: 'theme-1',
    icon: '🌙',
    name: '暗夜星空主题',
    description: '深蓝星空界面，护眼又高级',
    price: 300,
    rarity: '稀有',
    category: '主题皮肤',
  },
  {
    id: 'theme-2',
    icon: '🌊',
    name: '清新海洋主题',
    description: '海洋蓝配色，学习更专注',
    price: 280,
    rarity: '稀有',
    category: '主题皮肤',
  },
  {
    id: 'theme-3',
    icon: '🎨',
    name: '七彩彩虹主题',
    description: '七彩渐变界面，活力满满',
    price: 600,
    rarity: '史诗',
    category: '主题皮肤',
  },
  {
    id: 'item-1',
    icon: '❄️',
    name: '连续打卡冻结卡',
    description: '忙碌一天也能保住连续记录',
    price: 100,
    rarity: '普通',
    category: '功能道具',
  },
  {
    id: 'item-2',
    icon: '🔍',
    name: '答题提示卡',
    description: '测验时获得一次关键提示',
    price: 80,
    rarity: '普通',
    category: '功能道具',
  },
  {
    id: 'item-3',
    icon: '⏰',
    name: '学习时长双倍卡',
    description: '24小时内学习时长统计翻倍',
    price: 250,
    rarity: '稀有',
    category: '功能道具',
  },
  {
    id: 'boost-1',
    icon: '⚡',
    name: '双倍经验卡',
    description: '24小时内经验值翻倍获取',
    price: 400,
    rarity: '史诗',
    category: '学习加速',
  },
  {
    id: 'boost-2',
    icon: '🚀',
    name: '三天加速器',
    description: '连续三天经验提升 50%',
    price: 900,
    rarity: '传说',
    category: '学习加速',
  },
  {
    id: 'boost-3',
    icon: '📚',
    name: '单词速记包',
    description: '解锁高频词速记专项课程',
    price: 350,
    rarity: '稀有',
    category: '学习加速',
  },
  {
    id: 'gift-1',
    icon: '🎁',
    name: '学习礼盒',
    description: '精美文具礼盒一份，包邮到家',
    price: 1500,
    rarity: '史诗',
    category: '实物奖励',
  },
  {
    id: 'gift-2',
    icon: '📓',
    name: '定制笔记本',
    description: '老刘爱英语限量学习笔记本',
    price: 2000,
    rarity: '传说',
    category: '实物奖励',
  },
];

const RARITY_STYLES: Record<Rarity, string> = {
  普通: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300',
  稀有: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-300',
  史诗: 'bg-violet-100 text-violet-600 dark:bg-violet-900/50 dark:text-violet-300',
  传说: 'bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-300',
};

// A fake starting balance would misrepresent the user's real credits. The
// offline wallet always starts empty and is clearly labelled as a demo.
const FALLBACK_BALANCE = 0;
const SHOP_WALLET_KEY = 'linguaread_shop_wallet';
const SHOP_INVENTORY_KEY = 'linguaread_shop_inventory';

interface ShopInventory {
  owned: string[];
  stock: Record<string, number>;
}

const loadInventory = (): ShopInventory => {
  try {
    const raw = localStorage.getItem(SHOP_INVENTORY_KEY);
    if (!raw) return { owned: [], stock: {} };
    const parsed = JSON.parse(raw) as Partial<ShopInventory>;
    return {
      owned: Array.isArray(parsed.owned) ? parsed.owned : [],
      stock: parsed.stock && typeof parsed.stock === 'object' ? parsed.stock : {},
    };
  } catch (error) {
    console.error('[Shop] Could not load inventory:', error);
    return { owned: [], stock: {} };
  }
};

const saveInventory = (inventory: ShopInventory) => {
  try {
    localStorage.setItem(SHOP_INVENTORY_KEY, JSON.stringify(inventory));
  } catch (error) {
    console.error('[Shop] Could not save inventory:', error);
  }
};

const initialStock = (): Record<string, number> =>
  Object.fromEntries(SHOP_ITEMS.map((item, index) => [item.id, 3 + ((index * 7) % 18)]));

interface ShopWallet {
  credit: number;
  spent: number;
}

const loadShopWallet = (): ShopWallet => {
  try {
    const raw = localStorage.getItem(SHOP_WALLET_KEY);
    if (!raw) return { credit: 0, spent: 0 };
    const parsed = JSON.parse(raw) as Partial<ShopWallet>;
    return {
      credit: Number(parsed.credit) || 0,
      spent: Number(parsed.spent) || 0,
    };
  } catch (error) {
    console.error('[Shop] Could not load wallet:', error);
    return { credit: 0, spent: 0 };
  }
};

const saveShopWallet = (wallet: ShopWallet) => {
  try {
    localStorage.setItem(SHOP_WALLET_KEY, JSON.stringify(wallet));
  } catch (error) {
    console.error('[Shop] Could not save wallet:', error);
  }
};

const ShopPage = () => {
  const [serviceBalance, setServiceBalance] = useState(0);
  const [wallet, setWallet] = useState<ShopWallet>({ credit: 0, spent: 0 });
  const [serviceUnavailable, setServiceUnavailable] = useState(false);
  const [level, setLevel] = useState(1);
  const [checkedIn, setCheckedIn] = useState(false);
  const [owned, setOwned] = useState<string[]>(() => loadInventory().owned);
  const [stock, setStock] = useState<Record<string, number>>(() => {
    const saved = loadInventory().stock;
    return Object.keys(saved).length > 0 ? saved : initialStock();
  });
  const [transactions, setTransactions] = useState<CoinTransaction[]>([]);
  const [weeklyEarnings, setWeeklyEarnings] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const coins = Math.max(0, serviceBalance + wallet.credit - wallet.spent);

  useEffect(() => {
    try {
      const service = getCoinService();
      const balance = service.getBalance();
      const hasServiceData = balance > 0 || service.getTransactions(1).length > 0;
      const stored = loadShopWallet();
      const initialWallet =
        hasServiceData || stored.credit > 0 || stored.spent > 0
          ? stored
          : { credit: FALLBACK_BALANCE, spent: 0 };

      setServiceBalance(balance);
      setWallet(initialWallet);
      saveShopWallet(initialWallet);
      setCheckedIn(service.getDailyCount('daily_checkin') > 0);
      setTransactions(service.getTransactions(20));
      setWeeklyEarnings(service.getWeeklyEarnings());
      setLevel(getCurrentLevel());
      setServiceUnavailable(false);
    } catch (error) {
      console.error('[Shop] Coin service unavailable:', error);
      setServiceUnavailable(true);
      setWallet({ credit: FALLBACK_BALANCE, spent: 0 });
      setTransactions([]);
      setToast('积分服务暂不可用，已切换到本地演示钱包（余额 0）');
    }
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimer.current !== null) {
      window.clearTimeout(toastTimer.current);
    }
    toastTimer.current = window.setTimeout(() => setToast(null), 2500);
  };

  const filteredItems =
    selectedCategory === '全部'
      ? SHOP_ITEMS
      : SHOP_ITEMS.filter((item) => item.category === selectedCategory);

  const handleCheckIn = () => {
    if (checkedIn) return;
    try {
      const service = getCoinService();
      const result = service.earnCoins('daily_checkin');
      if (result.success) {
        setServiceBalance(service.getBalance());
        setTransactions(service.getTransactions(6));
        setCheckedIn(true);
        showToast(`签到成功，获得 ${result.amount} 金币！`);
      } else {
        setCheckedIn(service.getDailyCount('daily_checkin') > 0);
        showToast(result.message);
      }
    } catch (error) {
      console.error('[Shop] Check-in service unavailable:', error);
      setServiceUnavailable(true);
      setWallet((prev) => ({ ...prev, credit: prev.credit + 10 }));
      setCheckedIn(true);
      showToast('签到服务暂不可用，已发放 10 枚本地演示金币');
    }
  };

  const handleBuy = (item: ShopItem) => {
    if (owned.includes(item.id)) {
      showToast('你已拥有该商品');
      return;
    }
    if (coins < item.price) {
      showToast('金币不足，请先签到或完成任务');
      return;
    }
    if ((stock[item.id] ?? 0) <= 0) {
      showToast('该商品已售罄');
      return;
    }

    let serviceHandled = false;
    try {
      const service = getCoinService();
      const options = service.getSpendOptions();
      const matched = Object.keys(options).find(
        (key) => options[key].amount === item.price
      );
      if (matched) {
        const result = service.spendCoins(matched);
        if (result.success) {
          serviceHandled = true;
          setServiceBalance(service.getBalance());
          setTransactions(service.getTransactions(20));
        }
      }
    } catch (error) {
      console.error('[Shop] Spend service unavailable:', error);
      setServiceUnavailable(true);
      showToast('积分服务暂不可用，本次兑换已记入本地演示钱包');
    }

    if (!serviceHandled) {
      const nextWallet = { ...wallet, spent: wallet.spent + item.price };
      setWallet(nextWallet);
      saveShopWallet(nextWallet);
    }

    const nextOwned = [...owned, item.id];
    const nextStock = { ...stock, [item.id]: Math.max(0, (stock[item.id] ?? 0) - 1) };
    setOwned(nextOwned);
    setStock(nextStock);
    saveInventory({ owned: nextOwned, stock: nextStock });
    showToast(`成功兑换「${item.name}」！`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header title="积分商城" />

      <PageContainer width="default">
        <PageHeader
          title="积分商城"
          subtitle="用学习赚来的金币兑换奖励"
          icon={<Coins aria-hidden="true" />}
          className="mb-5"
        />
        {/* 金币余额卡片 */}
        <div className="bg-gradient-to-r from-indigo-500 to-violet-600 rounded-card p-5 text-white shadow-lg mb-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-indigo-100 text-sm mb-1">我的金币</p>
              <div className="flex items-center gap-2">
                <Coins className="w-6 h-6 text-yellow-300" />
                <span className="text-3xl font-bold">{coins.toLocaleString()}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-indigo-100 text-sm mb-1">我的等级</p>
              <div className="flex items-center justify-end gap-2">
                <Crown className="w-5 h-5 text-yellow-300" />
                <span className="text-xl font-bold">Lv.{level}</span>
              </div>
              <p className="text-xs text-indigo-100 mt-1">英语达人</p>
            </div>
          </div>
          <Button variant="soft" size="sm"
            onClick={handleCheckIn}
            disabled={checkedIn}
            className={`mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              checkedIn
                ? 'bg-white/20 text-white/85 cursor-not-allowed'
                : 'bg-white text-indigo-600 hover:bg-indigo-50 active:scale-[0.98]'
            }`}
          >
            <Gift className="w-4 h-4" />
            {checkedIn ? '今日已签到' : '每日签到 +10 金币'}
          </Button>
          <p className="mt-2 text-center text-xs text-indigo-100/80">
            本周获得 {weeklyEarnings} 金币 · 累计消费 {wallet.spent} 金币
          </p>
          {serviceUnavailable && (
            <p className="mt-3 text-center text-xs text-indigo-100/90">
              金币服务暂不可用，已切换本地演示模式
            </p>
          )}
        </div>

        {/* 分类筛选 */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <Button variant="ghost" size="sm"
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-indigo-100 dark:hover:bg-gray-600'
              }`}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* 结果统计 */}
        <p className="text-sm text-gray-500 dark:text-gray-300 mb-4">
          共 {SHOP_ITEMS.length} 件商品 · 已拥有 {owned.length} 件
        </p>

        {/* 商品网格 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 xl:gap-4">
          {filteredItems.map((item) => {
            const isOwned = owned.includes(item.id);
            const canAfford = coins >= item.price;
            const disabled = isOwned || !canAfford;

            return (
              <div
                key={item.id}
                className="flex flex-col bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-900/40 dark:to-violet-900/40 flex items-center justify-center text-2xl">
                    {item.icon}
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${RARITY_STYLES[item.rarity]}`}
                  >
                    {item.rarity}
                  </span>
                </div>

                <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-1">
                  {item.name}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-300 leading-relaxed mb-3 flex-1">
                  {item.description}
                </p>

                <div className="flex items-center justify-between mb-3">
                  <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400 text-sm font-bold">
                    <Coins className="w-3.5 h-3.5" />
                    {item.price}
                  </span>
                  {isOwned ? (
                    <span className="text-xs text-green-600 dark:text-green-400">已入账</span>
                  ) : (
                    <span className={`text-[10px] ${(stock[item.id] ?? 0) > 0 ? 'text-gray-600 dark:text-gray-300' : 'text-red-500'}`}>
                      库存 {stock[item.id] ?? 0}
                    </span>
                  )}
                </div>

                <Button variant="soft" size="sm"
                  onClick={() => handleBuy(item)}
                  disabled={disabled || (stock[item.id] ?? 0) <= 0}
                  className={`w-full py-2 rounded-lg text-xs font-semibold transition-colors ${
                    isOwned
                      ? 'bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-300 cursor-not-allowed'
                      : canAfford
                        ? 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-[0.98]'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 dark:text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {isOwned
                    ? '已拥有'
                    : (stock[item.id] ?? 0) <= 0
                      ? '已售罄'
                      : canAfford
                        ? '兑换'
                        : '金币不足'}
                </Button>
              </div>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12 text-gray-600 dark:text-gray-300 dark:text-gray-500">
            <p>该分类暂无商品</p>
          </div>
        )}

        {transactions.length > 0 && (
          <section className="mt-6 bg-white dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 p-4 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-100">最近金币记录</h2>
              <span className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">共 {transactions.length} 条</span>
            </div>
            <ul className="space-y-2.5">
              {transactions.map((tx) => (
                <li key={tx.id} className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs text-gray-700 dark:text-gray-200 truncate">{tx.reason}</p>
                    <p className="text-[10px] text-gray-600 dark:text-gray-300 dark:text-gray-500">
                      {new Date(tx.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <span
                    className={`text-sm font-semibold flex-shrink-0 ${
                      tx.type === 'earn'
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-red-500 dark:text-red-400'
                    }`}
                  >
                    {tx.type === 'earn' ? '+' : '-'}
                    {tx.amount}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </PageContainer>

      {/* 兑换成功提示 */}
      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-900/90 dark:bg-white/90 text-white dark:text-gray-900 text-sm shadow-lg">
          <CheckCircle className="w-4 h-4 text-green-400 dark:text-green-600" />
          {toast}
        </div>
      )}

    </div>
  );
};

export default ShopPage;
