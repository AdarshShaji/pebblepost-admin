import { useState } from 'react';
import {
  CheckIcon,
  XMarkIcon,
  StarIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';
import { SUBSCRIPTION_TIERS } from '../utils/businessProfiles';

const SubscriptionManager = ({ currentPlan, onPlanChange }) => {
  const [selectedPlan, setSelectedPlan] = useState(currentPlan);
  const [billingCycle, setBillingCycle] = useState('monthly');

  const handlePlanSelect = (planName) => {
    setSelectedPlan(planName);
    if (onPlanChange) {
      onPlanChange(planName);
    }
  };

  const getPlanPrice = (plan) => {
    if (plan.price === 'Custom') return 'Custom pricing';
    const price = billingCycle === 'annual' ? plan.price * 10 : plan.price; // 2 months free on annual
    return `$${price}/${billingCycle === 'annual' ? 'year' : 'month'}`;
  };

  const getPlanSavings = (plan) => {
    if (plan.price === 'Custom' || billingCycle === 'monthly') return null;
    return `Save $${plan.price * 2}`;
  };

  return (
    <div className="space-y-6">
      {/* Billing Toggle */}
      <div className="flex items-center justify-center">
        <div className="bg-gray-100 rounded-lg p-1 flex">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              billingCycle === 'monthly'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('annual')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              billingCycle === 'annual'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Annual
            <span className="ml-1 text-green-600 text-xs">Save 17%</span>
          </button>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(SUBSCRIPTION_TIERS).map(([planName, plan]) => {
          const isCurrentPlan = planName === currentPlan;
          const isSelected = planName === selectedPlan;
          const isPopular = planName === 'Professional';

          return (
            <div
              key={planName}
              className={`relative rounded-xl border-2 p-6 transition-all cursor-pointer ${
                isSelected
                  ? 'border-blue-500 bg-blue-50'
                  : isCurrentPlan
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}
              onClick={() => handlePlanSelect(planName)}
            >
              {/* Popular Badge */}
              {isPopular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Current Plan Badge */}
              {isCurrentPlan && (
                <div className="absolute top-4 right-4">
                  <CheckIcon className="h-5 w-5 text-green-600" />
                </div>
              )}

              <div className="text-center">
                {/* Plan Name */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{planName}</h3>

                {/* Price */}
                <div className="mb-4">
                  <span className="text-3xl font-bold text-gray-900">
                    {getPlanPrice(plan)}
                  </span>
                  {getPlanSavings(plan) && (
                    <div className="text-sm text-green-600 font-medium">
                      {getPlanSavings(plan)}
                    </div>
                  )}
                </div>

                {/* Upload Limit */}
                <div className="mb-4 text-sm text-gray-600">
                  <span className="font-medium">{plan.monthlyUploads}</span> uploads/month
                </div>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {plan.features.slice(0, 4).map((feature, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-600">
                      <CheckIcon className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                  {plan.features.length > 4 && (
                    <div className="text-sm text-gray-500">
                      +{plan.features.length - 4} more features
                    </div>
                  )}
                </div>

                {/* Action Button */}
                <button
                  className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                    isCurrentPlan
                      ? 'bg-green-100 text-green-700 cursor-default'
                      : isSelected
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  disabled={isCurrentPlan}
                >
                  {isCurrentPlan ? 'Current Plan' : planName === 'Enterprise' ? 'Contact Sales' : 'Select Plan'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Feature Comparison Table */}
      <div className="mt-12">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Detailed Feature Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Features</th>
                {Object.keys(SUBSCRIPTION_TIERS).map(planName => (
                  <th key={planName} className="px-4 py-3 text-center text-sm font-medium text-gray-900">
                    {planName}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="px-4 py-3 text-sm text-gray-900">Monthly Uploads</td>
                {Object.values(SUBSCRIPTION_TIERS).map((plan, index) => (
                  <td key={index} className="px-4 py-3 text-center text-sm text-gray-600">
                    {plan.monthlyUploads}
                  </td>
                ))}
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-900">AI Analysis</td>
                {Object.values(SUBSCRIPTION_TIERS).map((plan, index) => (
                  <td key={index} className="px-4 py-3 text-center">
                    {plan.features.some(f => f.includes('AI')) ? (
                      <CheckIcon className="h-4 w-4 text-green-500 mx-auto" />
                    ) : (
                      <XMarkIcon className="h-4 w-4 text-gray-300 mx-auto" />
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-4 py-3 text-sm text-gray-900">Team Collaboration</td>
                {Object.values(SUBSCRIPTION_TIERS).map((plan, index) => (
                  <td key={index} className="px-4 py-3 text-center">
                    {plan.features.some(f => f.includes('User') || f.includes('Collaboration')) ? (
                      <CheckIcon className="h-4 w-4 text-green-500 mx-auto" />
                    ) : (
                      <XMarkIcon className="h-4 w-4 text-gray-300 mx-auto" />
                    )}
                  </td>
                ))}
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-900">API Access</td>
                {Object.values(SUBSCRIPTION_TIERS).map((plan, index) => (
                  <td key={index} className="px-4 py-3 text-center">
                    {plan.features.some(f => f.includes('API')) ? (
                      <CheckIcon className="h-4 w-4 text-green-500 mx-auto" />
                    ) : (
                      <XMarkIcon className="h-4 w-4 text-gray-300 mx-auto" />
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-4 py-3 text-sm text-gray-900">White-label</td>
                {Object.values(SUBSCRIPTION_TIERS).map((plan, index) => (
                  <td key={index} className="px-4 py-3 text-center">
                    {plan.features.some(f => f.includes('White-label')) ? (
                      <CheckIcon className="h-4 w-4 text-green-500 mx-auto" />
                    ) : (
                      <XMarkIcon className="h-4 w-4 text-gray-300 mx-auto" />
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Billing Information */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h4 className="text-md font-semibold text-gray-900 mb-4">Billing Information</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
            <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 bg-white">
              <CreditCardIcon className="h-4 w-4 text-gray-400 mr-2" />
              <span className="text-sm text-gray-600">•••• •••• •••• 4242</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Next Billing Date</label>
            <div className="border border-gray-300 rounded-md px-3 py-2 bg-white">
              <span className="text-sm text-gray-600">March 15, 2025</span>
            </div>
          </div>
        </div>
        
        <div className="mt-4 flex items-center space-x-4">
          <button className="text-sm text-blue-600 hover:text-blue-500">
            Update Payment Method
          </button>
          <button className="text-sm text-blue-600 hover:text-blue-500">
            Download Invoices
          </button>
          <button className="text-sm text-red-600 hover:text-red-500">
            Cancel Subscription
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionManager;