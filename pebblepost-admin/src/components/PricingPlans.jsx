import { useState } from 'react';
import { 
  CheckIcon,
  XMarkIcon,
  StarIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';

const PricingPlans = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  
  const plans = [
    {
      name: 'Starter',
      price: { monthly: 29, yearly: 290 },
      description: 'Perfect for small businesses starting their content journey',
      features: [
        '500 content uploads per month',
        'Basic AI analysis and caption generation',
        '3 brand voice profiles',
        'Standard support',
        '1 user account',
        'Basic analytics'
      ],
      limitations: [
        'No team collaboration',
        'No API access',
        'Limited integrations'
      ],
      popular: false,
      color: 'blue'
    },
    {
      name: 'Professional',
      price: { monthly: 79, yearly: 790 },
      description: 'Ideal for growing businesses and content creators',
      features: [
        '2,000 content uploads per month',
        'Advanced AI analysis with industry insights',
        'Unlimited brand voice profiles',
        'Performance analytics and trends',
        '5 user accounts',
        'Priority support',
        'Team collaboration tools',
        'Cloud storage integration'
      ],
      limitations: [
        'Limited API access',
        'No white-label options'
      ],
      popular: true,
      color: 'purple'
    },
    {
      name: 'Agency',
      price: { monthly: 199, yearly: 1990 },
      description: 'Built for agencies managing multiple client accounts',
      features: [
        '10,000 content uploads per month',
        'White-label options',
        'Client management dashboard',
        'Advanced collaboration tools',
        '25 user accounts',
        'API access (limited)',
        'Dedicated account manager',
        'Custom brand voice training',
        'Advanced analytics and reporting'
      ],
      limitations: [
        'Limited API calls',
        'No on-premise deployment'
      ],
      popular: false,
      color: 'orange'
    },
    {
      name: 'Enterprise',
      price: { monthly: 'Custom', yearly: 'Custom' },
      description: 'Tailored solutions for large organizations',
      features: [
        'Unlimited content uploads',
        'Custom AI training',
        'Full API access',
        'Custom integrations',
        'Unlimited users',
        'SLA guarantees',
        'On-premise deployment options',
        'Dedicated customer success team',
        'Custom reporting and analytics',
        'Advanced security features'
      ],
      limitations: [],
      popular: false,
      color: 'green'
    }
  ];

  const getDiscountPercentage = () => {
    return Math.round(((12 - 10) / 12) * 100);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Choose Your Plan
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Scale your content creation with AI-powered tools designed for your business needs
        </p>
        
        {/* Billing Toggle */}
        <div className="flex items-center justify-center space-x-4">
          <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-gray-900' : 'text-gray-500'}`}>
            Monthly
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
              billingCycle === 'yearly' ? 'bg-blue-600' : 'bg-gray-200'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                billingCycle === 'yearly' ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
          <span className={`text-sm font-medium ${billingCycle === 'yearly' ? 'text-gray-900' : 'text-gray-500'}`}>
            Yearly
          </span>
          {billingCycle === 'yearly' && (
            <span className="text-sm text-green-600 font-medium">
              Save {getDiscountPercentage()}%
            </span>
          )}
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {plans.map((plan, index) => (
          <div
            key={plan.name}
            className={`relative rounded-lg border-2 bg-white p-8 shadow-sm ${
              plan.popular 
                ? 'border-purple-500 ring-2 ring-purple-500 ring-opacity-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="inline-flex items-center px-4 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                  <StarIcon className="h-4 w-4 mr-1" />
                  Most Popular
                </span>
              </div>
            )}

            {plan.name === 'Enterprise' && (
              <div className="absolute -top-4 right-4">
                <SparklesIcon className="h-8 w-8 text-yellow-500" />
              </div>
            )}

            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
              <div className="mt-4 flex items-baseline justify-center">
                <span className="text-4xl font-extrabold text-gray-900">
                  {typeof plan.price[billingCycle] === 'number' ? '$' : ''}
                  {plan.price[billingCycle]}
                </span>
                {typeof plan.price[billingCycle] === 'number' && (
                  <span className="ml-1 text-xl font-medium text-gray-500">
                    /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                  </span>
                )}
              </div>
              <p className="mt-4 text-sm text-gray-500">{plan.description}</p>
            </div>

            <div className="mt-8">
              <button
                className={`w-full rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  plan.popular
                    ? 'bg-purple-600 text-white hover:bg-purple-700'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
              </button>
            </div>

            <div className="mt-8">
              <h4 className="text-sm font-medium text-gray-900 uppercase tracking-wide">
                What's included
              </h4>
              <ul className="mt-4 space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="ml-3 text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              {plan.limitations.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Not included
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {plan.limitations.map((limitation, limitationIndex) => (
                      <li key={limitationIndex} className="flex items-start">
                        <XMarkIcon className="h-5 w-5 text-gray-400 flex-shrink-0" />
                        <span className="ml-3 text-sm text-gray-500">{limitation}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Can I change plans anytime?
            </h3>
            <p className="text-gray-600">
              Yes! You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              What happens to my content if I cancel?
            </h3>
            <p className="text-gray-600">
              You can export all your content and data before canceling. We provide a 30-day grace period to download your files.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Do you offer custom integrations?
            </h3>
            <p className="text-gray-600">
              Enterprise customers can request custom integrations and API endpoints. Contact our sales team for more information.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Is there a free trial?
            </h3>
            <p className="text-gray-600">
              Yes! We offer a 7-day free trial with full access to Professional plan features. No credit card required.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPlans;