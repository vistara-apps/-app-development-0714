import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { Modal } from './ui/Modal';
import { CreditCard, Plus, Zap } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { usePaymentContext } from '../hooks/usePaymentContext';

export const Credits = () => {
  const { user, addCredits } = useApp();
  const { createSession } = usePaymentContext();
  const [isPurchaseModalOpen, setIsPurchaseModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const creditPackages = [
    { id: 'starter', name: 'Starter Pack', credits: 500, price: 9.99, popular: false },
    { id: 'pro', name: 'Pro Pack', credits: 1500, price: 24.99, popular: true },
    { id: 'enterprise', name: 'Enterprise Pack', credits: 5000, price: 79.99, popular: false },
    { id: 'unlimited', name: 'Unlimited', credits: 'Unlimited', price: 199.99, popular: false },
  ];

  const handlePurchase = async (pkg) => {
    try {
      setIsLoading(true);
      await createSession(`$${pkg.price}`);
      
      // Simulate purchase completion
      setTimeout(() => {
        if (pkg.credits !== 'Unlimited') {
          addCredits(pkg.credits);
        }
        setIsPurchaseModalOpen(false);
        setSelectedPackage(null);
        setIsLoading(false);
        alert(`Successfully purchased ${pkg.name}!`);
      }, 2000);
    } catch (error) {
      console.error('Purchase failed:', error);
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Credits & Billing</h2>
        <p className="text-white/80">
          Manage your credits and purchase additional capacity for AI tools
        </p>
      </div>

      {/* Current Balance */}
      <Card variant="elevated" className="text-center">
        <CardContent className="py-8">
          <CreditCard className="h-16 w-16 text-blue-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">Current Balance</h3>
          <p className="text-4xl font-bold text-white mb-4">
            {user.creditsBalance.toLocaleString()} Credits
          </p>
          <p className="text-white/60">
            Estimated usage: ~{Math.floor(user.creditsBalance / 35)} AI tool runs
          </p>
        </CardContent>
      </Card>

      {/* Credit Packages */}
      <div>
        <h3 className="text-xl font-semibold text-white mb-4">Purchase Credits</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {creditPackages.map(pkg => (
            <Card 
              key={pkg.id} 
              variant={pkg.popular ? 'elevated' : 'default'}
              className={pkg.popular ? 'ring-2 ring-blue-400' : ''}
            >
              <CardHeader>
                <div className="text-center">
                  {pkg.popular && (
                    <Badge variant="primary" className="mb-2">
                      Most Popular
                    </Badge>
                  )}
                  <CardTitle className="text-lg">{pkg.name}</CardTitle>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-white">${pkg.price}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="text-center">
                <div className="mb-4">
                  <Zap className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
                  <p className="text-2xl font-semibold text-white">
                    {pkg.credits === 'Unlimited' ? 'Unlimited' : `${pkg.credits.toLocaleString()}`}
                  </p>
                  <p className="text-white/60 text-sm">
                    {pkg.credits === 'Unlimited' ? 'credits/month' : 'credits'}
                  </p>
                </div>
                
                <Button
                  onClick={() => {
                    setSelectedPackage(pkg);
                    setIsPurchaseModalOpen(true);
                  }}
                  className="w-full"
                  variant={pkg.popular ? 'primary' : 'secondary'}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Purchase
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Purchase Confirmation Modal */}
      <Modal
        isOpen={isPurchaseModalOpen}
        onClose={() => {
          setIsPurchaseModalOpen(false);
          setSelectedPackage(null);
        }}
        title="Confirm Purchase"
      >
        {selectedPackage && (
          <div className="space-y-4">
            <div className="text-center p-4 bg-white/5 rounded-lg">
              <h3 className="text-lg font-semibold text-white">
                {selectedPackage.name}
              </h3>
              <p className="text-2xl font-bold text-white mt-2">
                ${selectedPackage.price}
              </p>
              <p className="text-white/60">
                {selectedPackage.credits === 'Unlimited' 
                  ? 'Unlimited credits per month' 
                  : `${selectedPackage.credits.toLocaleString()} credits`
                }
              </p>
            </div>
            
            <Button
              onClick={() => handlePurchase(selectedPackage)}
              disabled={isLoading}
              className="w-full"
            >
              {isLoading ? 'Processing...' : 'Confirm Purchase'}
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
};