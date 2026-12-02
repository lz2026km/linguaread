import React from 'react';
import { Check } from 'lucide-react';

interface Plan { id: string; name: string; nameZh: string; price: number; period: string; description?: string; features: string[]; featuresZh: string[]; popular?: boolean; cta?: string; }
interface PricingTableProps { plans: Plan[]; onSelect?: (plan: Plan) => void; selectedPlanId?: string; }

const PricingTable: React.FC<PricingTableProps> = ({ plans, onSelect, selectedPlanId }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {plans.map((plan) => (
      <div key={plan.id} className={`relative bg-white dark:bg-gray-800 rounded-2xl p-6 border-2 transition-all ${plan.popular ? 'border-indigo-500 shadow-lg scale-105' : 'border-gray-200 dark:border-gray-700'} ${selectedPlanId === plan.id ? 'ring-2 ring-indigo-500' : ''}`}>
        {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">最受欢迎</div>}
        <div className="text-center mb-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">{plan.nameZh}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">{plan.name}</p>
          <div className="mt-4">
            <span className="text-4xl font-bold text-gray-800 dark:text-gray-100">¥{plan.price}</span>
            <span className="text-gray-500 dark:text-gray-400">/{plan.period}</span>
          </div>
          {plan.description && <p className="text-sm text-gray-500 mt-2">{plan.description}</p>}
        </div>
        <ul className="space-y-3 mb-6">
          {plan.featuresZh.map((f, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
              <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <button onClick={() => onSelect?.(plan)} className={`w-full py-3 rounded-xl font-medium transition-colors ${plan.popular ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}`}>
          {plan.cta || '选择方案'}
        </button>
      </div>
    ))}
  </div>
);

export default PricingTable;