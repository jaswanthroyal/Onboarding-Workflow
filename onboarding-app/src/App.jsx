import React, { useState } from 'react';

const journeysData = {
  whatsapp: {
    name: 'WhatsApp',
    icon: '💬',
    color: '#25D366',
    basicJourneys: [
      { id: 'wa-1', name: 'Welcome Customers WA', status: 'active' },
      { id: 'wa-2', name: 'Browse Products WA', status: 'active' },
      { id: 'wa-3', name: 'Back to Menu WA', status: 'active' },
      { id: 'wa-4', name: 'Website Checkout WA', status: 'active' },
      { id: 'wa-5', name: 'STOP/START Flow', status: 'active' },
      { id: 'wa-6', name: 'Abandon Cart Omnichannel', status: 'active' },
      { id: 'wa-7', name: 'Abandon Checkout Omnichannel', status: 'active' },
      { id: 'wa-8', name: 'Browse Abandon Omnichannel', status: 'active' },
      { id: 'wa-9', name: 'Order Confirm Omnichannel', status: 'active' },
      { id: 'wa-10', name: 'Order Cancel Omnichannel', status: 'active' },
      { id: 'wa-11', name: 'Shipping Updates Automation', status: 'active' },
      { id: 'wa-12', name: 'Assign to Agent WA', status: 'active' },
      { id: 'wa-13', name: 'Where is My Order WA', status: 'active' },
    ],
    inactiveJourneys: [
      { id: 'wa-14', name: 'Winback Automation', status: 'inactive' },
      { id: 'wa-15', name: 'Anniversary Automation', status: 'inactive' },
      { id: 'wa-16', name: 'Reward Popup Automation', status: 'inactive' },
      { id: 'wa-17', name: 'CSAT on Chat Closure (WhatsApp)', status: 'inactive' },
      { id: 'wa-18', name: 'Welcome Omnichannel', status: 'inactive' },
    ]
  },
  instagram: {
    name: 'Instagram',
    icon: '📸',
    color: '#E4405F',
    basicJourneys: [
      { id: 'ig-1', name: 'Welcome Customers IG', status: 'active' },
      { id: 'ig-2', name: 'Browse Products IG', status: 'active' },
      { id: 'ig-3', name: 'Product Inquiry IG', status: 'active' },
      { id: 'ig-4', name: 'Story Reply Automation', status: 'active' },
      { id: 'ig-5', name: 'DM Auto-Response', status: 'active' },
      { id: 'ig-6', name: 'Order Confirm Instagram', status: 'active' },
      { id: 'ig-7', name: 'Shipping Updates IG', status: 'active' },
      { id: 'ig-8', name: 'Assign to Agent IG', status: 'active' },
    ],
    inactiveJourneys: [
      { id: 'ig-9', name: 'Winback Automation IG', status: 'inactive' },
      { id: 'ig-10', name: 'Birthday Special IG', status: 'inactive' },
      { id: 'ig-11', name: 'New Follower Welcome', status: 'inactive' },
      { id: 'ig-12', name: 'CSAT on Chat Closure (Instagram)', status: 'inactive' },
    ]
  },
  email: {
    name: 'Email',
    icon: '📧',
    color: '#0078D4',
    basicJourneys: [
      { id: 'em-1', name: 'Welcome Email Series', status: 'active' },
      { id: 'em-2', name: 'Browse Products Email', status: 'active' },
      { id: 'em-3', name: 'Abandoned Cart Email', status: 'active' },
      { id: 'em-4', name: 'Abandoned Checkout Email', status: 'active' },
      { id: 'em-5', name: 'Order Confirmation Email', status: 'active' },
      { id: 'em-6', name: 'Shipping Update Email', status: 'active' },
      { id: 'em-7', name: 'Delivery Confirmation', status: 'active' },
      { id: 'em-8', name: 'Product Recommendation', status: 'active' },
      { id: 'em-9', name: 'Password Reset Flow', status: 'active' },
      { id: 'em-10', name: 'Account Verification', status: 'active' },
    ],
    inactiveJourneys: [
      { id: 'em-11', name: 'Winback Email Campaign', status: 'inactive' },
      { id: 'em-12', name: 'Anniversary Email', status: 'inactive' },
      { id: 'em-13', name: 'Rewards Program Email', status: 'inactive' },
      { id: 'em-14', name: 'CSAT Survey Email', status: 'inactive' },
      { id: 'em-15', name: 'Newsletter Signup Flow', status: 'inactive' },
    ]
  }
};

function JourneyCard({ journey }) {
  return (
    <div className={`journey-card ${journey.status}`}>
      <div className="journey-name">{journey.name}</div>
      <span className={`journey-status ${journey.status}`}>
        {journey.status}
      </span>
    </div>
  );
}

function ChannelContent({ channelKey }) {
  const channel = journeysData[channelKey];
  
  if (!channel) {
    return (
      <div className="no-journeys">
        <h3>No journeys configured</h3>
        <p>Select a channel to view its journeys</p>
      </div>
    );
  }

  const totalJourneys = channel.basicJourneys.length + channel.inactiveJourneys.length;
  const activeCount = channel.basicJourneys.filter(j => j.status === 'active').length + 
                      channel.inactiveJourneys.filter(j => j.status === 'active').length;
  const inactiveCount = totalJourneys - activeCount;

  return (
    <div>
      <div className="channel-header">
        <div className={`channel-icon ${channelKey}`}>
          {channel.icon}
        </div>
        <h2 className="channel-title">{channel.name} Journeys</h2>
      </div>

      <div className="stats-bar">
        <div className="stat-item">
          <div className="stat-value">{totalJourneys}</div>
          <div className="stat-label">Total Journeys</div>
        </div>
        <div className="stat-item">
          <div className="stat-value" style={{ color: '#25D366' }}>{activeCount}</div>
          <div className="stat-label">Active</div>
        </div>
        <div className="stat-item">
          <div className="stat-value" style={{ color: '#dc3545' }}>{inactiveCount}</div>
          <div className="stat-label">Inactive</div>
        </div>
      </div>

      <div className="section-title">Basic Journeys</div>
      <div className="journeys-grid">
        {channel.basicJourneys.map(journey => (
          <JourneyCard key={journey.id} journey={journey} />
        ))}
      </div>

      <div className="section-title">Inactive Journeys</div>
      <div className="journeys-grid">
        {channel.inactiveJourneys.map(journey => (
          <JourneyCard key={journey.id} journey={journey} />
        ))}
      </div>
    </div>
  );
}

function App() {
  const [activeChannel, setActiveChannel] = useState('whatsapp');

  return (
    <div className="app-container">
      <header className="header">
        <h1>🚀 Onboarding Journey Manager</h1>
        <p>Manage your customer onboarding flows across all channels</p>
      </header>

      <div className="channel-tabs">
        <button 
          className={`channel-tab whatsapp ${activeChannel === 'whatsapp' ? 'active' : ''}`}
          onClick={() => setActiveChannel('whatsapp')}
        >
          💬 WhatsApp
        </button>
        <button 
          className={`channel-tab instagram ${activeChannel === 'instagram' ? 'active' : ''}`}
          onClick={() => setActiveChannel('instagram')}
        >
          📸 Instagram
        </button>
        <button 
          className={`channel-tab email ${activeChannel === 'email' ? 'active' : ''}`}
          onClick={() => setActiveChannel('email')}
        >
          📧 Email
        </button>
      </div>

      <div className="content-area">
        <ChannelContent channelKey={activeChannel} />
      </div>
    </div>
  );
}

export default App;
