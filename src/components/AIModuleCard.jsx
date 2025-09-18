import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';
import { Badge } from './ui/Badge';
import { useApp } from '../contexts/AppContext';
import { usePaymentContext } from '../hooks/usePaymentContext';

export const AIModuleCard = ({ module, variant = 'brief' }) => {
  const { useCredits, logUsage } = useApp();
  const { createSession } = usePaymentContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [paid, setPaid] = useState(false);
  const [result, setResult] = useState(null);

  const handlePayAndUse = async () => {
    try {
      setIsLoading(true);
      await createSession(`$${(module.costPerUse * 0.001).toFixed(3)}`);
      setPaid(true);
      
      // Simulate AI processing
      setTimeout(() => {
        const mockResult = generateMockResult(module.moduleId);
        setResult(mockResult);
        logUsage(module.moduleId, module.costPerUse, mockResult);
        setIsLoading(false);
      }, 2000);
    } catch (error) {
      console.error('Payment failed:', error);
      setIsLoading(false);
    }
  };

  const handleUseCredits = () => {
    if (useCredits(module.costPerUse)) {
      setIsLoading(true);
      setTimeout(() => {
        const mockResult = generateMockResult(module.moduleId);
        setResult(mockResult);
        logUsage(module.moduleId, module.costPerUse, mockResult);
        setIsLoading(false);
        setPaid(true);
      }, 2000);
    } else {
      alert('Insufficient credits!');
    }
  };

  const generateMockResult = (moduleId) => {
    const results = {
      'market-sizing': {
        tam: '$2.5B',
        sam: '$500M',
        som: '$50M',
        growthRate: '15%',
        trends: ['AI adoption', 'Digital transformation', 'Remote work']
      },
      'competitive-intel': {
        competitors: ['CompanyA', 'CompanyB', 'CompanyC'],
        avgPricing: '$99/month',
        marketShare: '25%',
        threats: ['New entrant', 'Price war']
      },
      'demand-forecast': {
        nextQuarter: '+23%',
        nextYear: '+45%',
        seasonality: 'High in Q4',
        confidence: '87%'
      },
      'pricing-optimization': {
        recommendedPrice: '$149',
        elasticity: '0.8',
        revenue: '+12%',
        adoption: '95%'
      },
      'automated-outreach': {
        generated: 50,
        openRate: '34%',
        responseRate: '12%',
        conversion: '8%'
      },
      'content-summarization': {
        wordCount: 1250,
        keyPoints: 8,
        sentiment: 'Positive',
        readingTime: '5 min'
      }
    };
    return results[moduleId] || { status: 'completed' };
  };

  return (
    <>
      <Card variant="elevated" className="hover:scale-105 transition-transform cursor-pointer">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{module.icon}</span>
              <div>
                <CardTitle className="text-lg">{module.name}</CardTitle>
                <Badge variant="secondary" className="mt-1">
                  {module.category}
                </Badge>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-white/60">Cost</p>
              <p className="text-lg font-semibold text-white">
                {module.costPerUse} credits
              </p>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <p className="text-white/80 mb-4">{module.description}</p>
          <Button 
            onClick={() => setIsModalOpen(true)}
            className="w-full"
          >
            Use AI Tool
          </Button>
        </CardContent>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setPaid(false);
          setResult(null);
        }}
        title={module.name}
        className="max-w-2xl"
      >
        {!paid ? (
          <div className="space-y-4">
            <p className="text-white/80">{module.description}</p>
            <div className="bg-white/5 p-4 rounded-lg">
              <p className="text-sm text-white/60 mb-2">Cost: {module.costPerUse} credits</p>
              <div className="flex space-x-3">
                <Button onClick={handleUseCredits} disabled={isLoading}>
                  Use Credits
                </Button>
                <Button variant="secondary" onClick={handlePayAndUse} disabled={isLoading}>
                  Pay with Crypto
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {isLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                <p className="text-white">Processing with AI...</p>
              </div>
            ) : result ? (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Results</h3>
                <div className="bg-white/5 p-4 rounded-lg">
                  <pre className="text-white/80 text-sm whitespace-pre-wrap">
                    {JSON.stringify(result, null, 2)}
                  </pre>
                </div>
              </div>
            ) : null}
          </div>
        )}
      </Modal>
    </>
  );
};