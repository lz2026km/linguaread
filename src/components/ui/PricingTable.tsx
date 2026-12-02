import Button from './Button';
import React, { useState } from 'react';
import { Check, Minus, Sparkles } from 'lucide-react';

export interface Plan {
  id: string;
  name: string;
  nameZh: string;
  price: number;
  period: string;
  description?: string;
  features: string[];
  featuresZh: string[];
  popular?: boolean;
  cta?: string;
}

export interface PricingComparisonRow {
  label: string;
  labelZh?: string;
  /** Map of plan id → included value; `true` renders a check, `false` a dash. */
  values: Record<string, string | boolean>;
}

export interface PricingTableProps {
  plans: Plan[];
  onSelect?: (plan: Plan) => void;
  selectedPlanId?: string;
  /** Controlled billing period; omit to manage internally. */
  billingPeriod?: 'monthly' | 'annual';
  onBillingPeriodChange?: (period: 'monthly' | 'annual') => void;
  showBillingToggle?: boolean;
  /** Fraction saved when paying annually, e.g. 0.2 = 20% off. */
  annualDiscount?: number;
  comparisonFeatures?: PricingComparisonRow[];
  /** Feature language for the comparison table. */
  locale?: 'zh' | 'en';
}

const PricingTable: React.FC<PricingTableProps> = ({
  plans,
  onSelect,
  selectedPlanId,
  billingPeriod,
  onBillingPeriodChange,
  showBillingToggle = true,
  annualDiscount = 0.2,
  comparisonFeatures = [],
  locale = 'zh',
}) => {
  const [internalPeriod, setInternalPeriod] = useState<'monthly' | 'annual'>('monthly');
  const period = billingPeriod ?? internalPeriod;
  const isAnnual = period === 'annual';

  const changePeriod = (next: 'monthly' | 'annual') => {
    if (billingPeriod === undefined) setInternalPeriod(next);
    onBillingPeriodChange?.(next);
  };

  const displayPrice = (plan: Plan) =>
    isAnnual ? Math.round(plan.price * 12 * (1 - annualDiscount)) : plan.price;

  return (
    <div className="space-y-8">
      {showBillingToggle && (
        <div className="flex justify-center">
          <div
            role="group"
            aria-label="计费周期"
            className="inline-flex items-center gap-1 rounded-chip surface-raised border border-default p-1 shadow-e1"
          >
            {(['monthly', 'annual'] as const).map((value) => (
              <Button variant="ghost" size="sm"
                key={value}
                type="button"
                aria-pressed={period === value}
                onClick={() => changePeriod(value)}
                className={`px-4 py-1.5 rounded-chip text-sm font-medium transition-colors duration-fast focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  period === value
                    ? 'bg-indigo-600 text-white shadow-e1'
                    : 'text-muted hover:text-text-primary'
                }`}
              >
                {value === 'monthly' ? (locale === 'zh' ? '按月付费' : 'Monthly') : (locale === 'zh' ? '按年付费' : 'Annual')}
                {value === 'annual' && (
                  <span className="ml-1.5 text-xs opacity-80">
                    −{Math.round(annualDiscount * 100)}%
                  </span>
                )}
              </Button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {plans.map((plan) => {
          const highlighted = Boolean(plan.popular) || selectedPlanId === plan.id;
          return (
            <div
              key={plan.id}
              className={`relative rounded-card surface border-2 p-6 flex flex-col transition-all duration-base ${
                highlighted ? 'border-indigo-500 shadow-e3 lg:scale-[1.02]' : 'border-default shadow-e1'
              } ${selectedPlanId === plan.id ? 'ring-2 ring-indigo-500' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-bold px-3 py-1 rounded-chip shadow-e2">
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  {locale === 'zh' ? '最受欢迎' : 'Most popular'}
                </div>
              )}
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-text-primary">{locale === 'zh' ? plan.nameZh : plan.name}</h3>
                <p className="text-sm text-muted">{locale === 'zh' ? plan.name : plan.nameZh}</p>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-text-primary">¥{displayPrice(plan)}</span>
                  <span className="text-muted">/{isAnnual ? (locale === 'zh' ? '年' : 'yr') : plan.period}</span>
                </div>
                {isAnnual && (
                  <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">
                    {locale === 'zh' ? `相比月付节省 ${Math.round(annualDiscount * 100)}%` : `Save ${Math.round(annualDiscount * 100)}% vs monthly`}
                  </p>
                )}
                {plan.description && <p className="text-sm text-muted mt-2">{plan.description}</p>}
              </div>
              <ul className="space-y-3 mb-6 flex-1">
                {(locale === 'zh' ? plan.featuresZh : plan.features).map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                    <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" size="sm"
                type="button"
                onClick={() => onSelect?.(plan)}
                className={`w-full py-3 rounded-control font-medium transition-colors duration-fast focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  highlighted
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-e1'
                    : 'surface-raised text-text-secondary border border-default hover:bg-surface hover:text-text-primary'
                }`}
              >
                {plan.cta || (locale === 'zh' ? '选择方案' : 'Choose plan')}
              </Button>
            </div>
          );
        })}
      </div>

      {comparisonFeatures.length > 0 && (
        <div className="overflow-x-auto rounded-card surface border border-default shadow-e1">
          <table className="w-full text-sm">
            <caption className="sr-only">
              {locale === 'zh' ? '方案功能对比' : 'Plan feature comparison'}
            </caption>
            <thead>
              <tr className="border-b border-subtle">
                <th scope="col" className="text-left px-4 py-3 font-semibold text-text-primary">
                  {locale === 'zh' ? '功能' : 'Feature'}
                </th>
                {plans.map((plan) => (
                  <th key={plan.id} scope="col" className="px-4 py-3 text-center font-semibold text-text-primary">
                    {locale === 'zh' ? plan.nameZh : plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonFeatures.map((row) => (
                <tr key={row.label} className="border-b border-subtle last:border-0">
                  <th scope="row" className="text-left px-4 py-3 font-medium text-text-secondary">
                    {locale === 'zh' && row.labelZh ? row.labelZh : row.label}
                  </th>
                  {plans.map((plan) => {
                    const value = row.values[plan.id];
                    return (
                      <td key={plan.id} className="px-4 py-3 text-center text-text-secondary">
                        {value === true ? (
                          <Check className="w-4 h-4 mx-auto text-green-500" aria-label={locale === 'zh' ? '包含' : 'Included'} />
                        ) : value === false || value === undefined ? (
                          <Minus className="w-4 h-4 mx-auto text-muted" aria-label={locale === 'zh' ? '不包含' : 'Not included'} />
                        ) : (
                          value
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PricingTable;
