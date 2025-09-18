import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Badge } from './ui/Badge';
import { Modal } from './ui/Modal';
import { Settings, Check, X, ExternalLink } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export const Integrations = () => {
  const { integrations, updateIntegration } = useApp();
  const [selectedIntegration, setSelectedIntegration] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [apiKey, setApiKey] = useState('');

  const handleConnect = () => {
    if (selectedIntegration && apiKey.trim()) {
      updateIntegration(selectedIntegration.id, {
        connected: true,
        apiKey: apiKey,
        connectedAt: new Date().toISOString()
      });
      setIsModalOpen(false);
      setApiKey('');
      setSelectedIntegration(null);
    }
  };

  const handleDisconnect = (integration) => {
    updateIntegration(integration.id, {
      connected: false,
      apiKey: '',
      connectedAt: null
    });
  };

  const integrationDetails = {
    'HubSpot': {
      description: 'Connect to sync contact data and automate outreach campaigns',
      features: ['Contact sync', 'Automated outreach', 'Lead scoring'],
      docUrl: 'https://developers.hubspot.com/docs/api/overview'
    },
    'Shopify': {
      description: 'Integrate with your e-commerce store for sales and inventory analysis',
      features: ['Sales data', 'Inventory tracking', 'Customer analytics'],
      docUrl: 'https://shopify.dev/docs/api/admin-rest'
    },
    'Stripe': {
      description: 'Connect payment processing for automated billing and revenue tracking',
      features: ['Payment processing', 'Revenue analytics', 'Subscription management'],
      docUrl: 'https://stripe.com/docs/api'
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Integrations</h2>
        <p className="text-white/80">
          Connect your business tools to unlock powerful AI-driven insights
        </p>
      </div>

      {/* Integration Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map(integration => {
          const details = integrationDetails[integration.platform];
          
          return (
            <Card key={integration.id} variant="elevated">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{integration.platform}</CardTitle>
                    <Badge 
                      variant={integration.connected ? 'success' : 'secondary'}
                      className="mt-2"
                    >
                      {integration.connected ? 'Connected' : 'Not Connected'}
                    </Badge>
                  </div>
                  <Settings className="h-6 w-6 text-white/60" />
                </div>
              </CardHeader>
              
              <CardContent>
                <p className="text-white/80 text-sm mb-4">
                  {details?.description}
                </p>
                
                {details?.features && (
                  <div className="mb-4">
                    <p className="text-white/60 text-xs mb-2">Features:</p>
                    <ul className="space-y-1">
                      {details.features.map((feature, index) => (
                        <li key={index} className="text-white/70 text-xs flex items-center">
                          <Check size={12} className="mr-2 text-green-400" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <div className="space-y-2">
                  {integration.connected ? (
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDisconnect(integration)}
                      className="w-full"
                    >
                      <X size={16} className="mr-2" />
                      Disconnect
                    </Button>
                  ) : (
                    <Button
                      onClick={() => {
                        setSelectedIntegration(integration);
                        setIsModalOpen(true);
                      }}
                      className="w-full"
                      size="sm"
                    >
                      Connect
                    </Button>
                  )}
                  
                  {details?.docUrl && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(details.docUrl, '_blank')}
                      className="w-full"
                    >
                      <ExternalLink size={16} className="mr-2" />
                      Documentation
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Connect Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedIntegration(null);
          setApiKey('');
        }}
        title={`Connect ${selectedIntegration?.platform}`}
      >
        {selectedIntegration && (
          <div className="space-y-4">
            <div className="bg-white/5 p-4 rounded-lg">
              <p className="text-white/80 text-sm">
                {integrationDetails[selectedIntegration.platform]?.description}
              </p>
            </div>
            
            <Input
              label="API Key"
              type="password"
              placeholder="Enter your API key..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
            
            <div className="bg-blue-500/10 border border-blue-400/30 p-3 rounded-lg">
              <p className="text-blue-300 text-sm">
                💡 Your API key is encrypted and stored securely. We only use it to access the specified features.
              </p>
            </div>
            
            <Button
              onClick={handleConnect}
              disabled={!apiKey.trim()}
              className="w-full"
            >
              Connect Integration
            </Button>
          </div>
        )}
      </Modal>

      {/* Integration Benefits */}
      <Card>
        <CardHeader>
          <CardTitle>Why Connect Your Tools?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-500/20 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <Check className="h-6 w-6 text-blue-400" />
              </div>
              <h4 className="text-white font-medium mb-2">Automated Insights</h4>
              <p className="text-white/70 text-sm">
                Get AI-powered insights directly from your business data
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-500/20 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <Settings className="h-6 w-6 text-purple-400" />
              </div>
              <h4 className="text-white font-medium mb-2">Seamless Workflow</h4>
              <p className="text-white/70 text-sm">
                AI results flow directly into your existing business processes
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-500/20 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="h-6 w-6 text-green-400" />
              </div>
              <h4 className="text-white font-medium mb-2">Better Decisions</h4>
              <p className="text-white/70 text-sm">
                Make data-driven decisions with real-time business intelligence
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};