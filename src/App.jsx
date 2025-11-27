 import React, { useState, useEffect, useMemo } from 'react';

// ==========================================
// 1. SHARED COMPONENTS (Header, Cards, etc.)
// ==========================================

const Logo = () => (
  <div className="flex items-center gap-4 text-secondary dark:text-white">
    <div className="size-8 text-primary">
      <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path>
      </svg>
    </div>
    <h2 className="text-xl font-bold leading-tight tracking-tight font-display">UniSpace</h2>
  </div>
);

const Header = ({ darkMode, toggleDarkMode, activeTab, setActiveTab, setIsMenuOpen, isMenuOpen }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'marketplace', label: 'Marketplace' },
    { id: 'wallet', label: 'Wallet' },
    { id: 'settings', label: 'Settings' }
  ];

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 dark:border-slate-700 px-4 sm:px-10 py-3 bg-white dark:bg-dark-card shadow-sm">
      <div className="flex items-center gap-8">
        <Logo />
        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`text-sm font-medium transition-colors ${activeTab === item.id ? 'text-primary font-bold' : 'text-secondary dark:text-slate-300 hover:text-primary'}`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <button onClick={toggleDarkMode} className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:opacity-80 text-secondary dark:text-white">
          <span className="material-symbols-outlined text-xl">{darkMode ? 'light_mode' : 'dark_mode'}</span>
        </button>
        
        <button className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-secondary dark:text-white relative">
          <span className="material-symbols-outlined text-xl">notifications</span>
          <span className="absolute top-1 right-1 size-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Mobile Menu Toggle */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden text-secondary dark:text-white">
          <span className="material-symbols-outlined text-3xl">{isMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white dark:bg-dark-card border-b border-slate-200 dark:border-slate-700 lg:hidden flex flex-col p-4 gap-4 shadow-xl">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setIsMenuOpen(false); }}
              className={`text-left py-2 px-4 rounded-lg ${activeTab === item.id ? 'bg-primary/10 text-primary font-bold' : 'text-secondary dark:text-white'}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

// ==========================================
// 2. DASHBOARD VIEW COMPONENTS
// ==========================================

const ProgressCircle = ({ percentage }) => (
  <div className="relative size-32">
    <svg className="size-full" width="36" height="36" viewBox="0 0 36 36">
      <path className="text-slate-200 dark:text-slate-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
      <path className="text-primary" strokeDasharray={`${percentage}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
    <div className="absolute inset-0 flex items-center justify-center">
      <span className="text-2xl font-bold text-primary">{percentage}%</span>
    </div>
  </div>
);

const DashboardView = ({ setActiveTab }) => {
  const marketplaceItems = [
    { id: 1, name: 'Nike Air Max 270', status: 'Active', price: '₦25,000', statusColor: 'text-green-500' },
    { id: 2, name: 'Beats by Dre', status: 'Sold', price: '₦18,500', statusColor: 'text-red-500' },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
      <h1 className="text-2xl sm:text-3xl font-bold dark:text-white">Good morning, Adekunle!</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* UniWallet Summary */}
        <div className="bg-white dark:bg-dark-card rounded-xl shadow-md p-6 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-xl dark:text-white">UniWallet</h3>
            <span className="material-symbols-outlined text-primary">account_balance_wallet</span>
          </div>
          <div className="text-center py-4">
            <p className="text-sm text-slate-500">Available Balance</p>
            <p className="text-4xl font-bold text-primary">₦15,000.00</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setActiveTab('wallet')} className="flex-1 bg-primary text-white py-2 rounded-lg font-bold hover:bg-primary-dark">Fund Wallet</button>
            <button onClick={() => setActiveTab('wallet')} className="flex-1 bg-slate-100 dark:bg-slate-700 dark:text-white py-2 rounded-lg font-bold">Transfer</button>
          </div>
        </div>

        {/* Study Progress */}
        <div className="bg-white dark:bg-dark-card rounded-xl shadow-md p-6 flex flex-col items-center gap-4">
          <h3 className="font-bold text-xl w-full text-left dark:text-white">Study Progress</h3>
          <ProgressCircle percentage={85} />
          <div className="text-center">
            <p className="font-semibold dark:text-white">Intro to Digital Marketing</p>
            <p className="text-xs text-slate-500">Module 4 of 6 Completed</p>
          </div>
        </div>

        {/* Recent Marketplace */}
        <div className="bg-white dark:bg-dark-card rounded-xl shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-xl dark:text-white">My Listings</h3>
            <button onClick={() => setActiveTab('marketplace')} className="text-primary text-sm font-bold">View All</button>
          </div>
          <div className="space-y-4">
            {marketplaceItems.map(item => (
              <div key={item.id} className="flex justify-between items-center border-b border-slate-100 dark:border-slate-700 pb-2 last:border-0">
                <div>
                  <p className="font-medium dark:text-white">{item.name}</p>
                  <p className={`text-xs ${item.statusColor}`}>{item.status}</p>
                </div>
                <p className="font-bold dark:text-white">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 3. WALLET VIEW COMPONENTS
// ==========================================

const WalletView = () => {
  const [amount, setAmount] = useState('');
  const [balance, setBalance] = useState(15000);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleFund = (e) => {
    e.preventDefault();
    if (!amount) return;
    const val = parseFloat(amount);
    setBalance(prev => prev + val);
    setShowSuccess(true);
    setAmount('');
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const transactions = [
    { id: 1, title: 'Sent to @bisi', date: 'June 15', amount: '-₦2,500', type: 'debit' },
    { id: 2, title: 'Wallet Funding', date: 'June 14', amount: '+₦5,000', type: 'credit' },
    { id: 3, title: 'Mkt Purchase', date: 'June 12', amount: '-₦18,500', type: 'debit' },
  ];

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold mb-6 dark:text-white">My UniWallet</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Balance & Fund Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-primary text-white rounded-2xl p-8 shadow-lg text-center">
            <p className="opacity-90 text-sm">Total Balance</p>
            <h2 className="text-5xl font-bold my-2">₦{balance.toLocaleString()}</h2>
            <p className="text-sm opacity-90">Secure & Encrypted</p>
          </div>

          <div className="bg-white dark:bg-dark-card rounded-xl shadow-md p-6">
            <h3 className="text-xl font-bold mb-4 dark:text-white">Fund Wallet</h3>
            {showSuccess && (
              <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg flex items-center gap-2">
                <span className="material-symbols-outlined">check_circle</span> Funding Successful!
              </div>
            )}
            <form onSubmit={handleFund} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1 dark:text-slate-300">Amount (₦)</label>
                <input 
                  type="number" 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="form-input w-full rounded-lg border-slate-300 dark:border-slate-600 dark:bg-slate-800 dark:text-white focus:border-primary focus:ring-primary"
                  placeholder="0.00" 
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {['card', 'account_balance', 'dialpad'].map(icon => (
                  <button type="button" key={icon} className="p-3 border border-slate-200 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 flex justify-center text-slate-500 dark:text-slate-300">
                    <span className="material-symbols-outlined">{icon}</span>
                  </button>
                ))}
              </div>
              <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-lg transition-colors">
                Proceed to Fund
              </button>
            </form>
          </div>
        </div>

        {/* Transaction History */}
        <div className="bg-white dark:bg-dark-card rounded-xl shadow-md p-6 h-fit">
          <h3 className="text-xl font-bold mb-4 dark:text-white">Recent Transactions</h3>
          <div className="space-y-4">
            {transactions.map(tx => (
              <div key={tx.id} className="flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`size-10 rounded-full flex items-center justify-center ${tx.type === 'credit' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                    <span className="material-symbols-outlined">{tx.type === 'credit' ? 'arrow_downward' : 'arrow_upward'}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-sm dark:text-white">{tx.title}</p>
                    <p className="text-xs text-slate-500">{tx.date}</p>
                  </div>
                </div>
                <span className={`font-bold ${tx.type === 'credit' ? 'text-green-600' : 'text-red-500'}`}>{tx.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 4. MARKETPLACE VIEW COMPONENTS
// ==========================================

const MarketplaceView = () => {
  const [filter, setFilter] = useState('All');
  const products = [
    { id: 1, name: 'HP Elitebook 840 G5', cat: 'Electronics', price: '150,000', img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
    { id: 2, name: 'Eng. Mechanics Textbook', cat: 'Books', price: '5,000', img: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
    { id: 3, name: 'Graphic Design Service', cat: 'Services', price: '3,000', img: 'https://images.unsplash.com/photo-1626785774573-4b799314346d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
    { id: 4, name: 'Vintage Leather Jacket', cat: 'Fashion', price: '8,500', img: 'https://images.unsplash.com/photo-1551028919-ac7bcb7d01b9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
  ];

  const filtered = filter === 'All' ? products : products.filter(p => p.cat === filter);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold dark:text-white">UniMarket</h1>
        <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
          {['All', 'Electronics', 'Books', 'Fashion', 'Services'].map(cat => (
            <button 
              key={cat} 
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap font-medium transition-colors ${filter === cat ? 'bg-primary text-white' : 'bg-white dark:bg-dark-card text-secondary dark:text-white hover:bg-slate-100'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map(product => (
          <div key={product.id} className="bg-white dark:bg-dark-card rounded-xl shadow-md overflow-hidden group cursor-pointer">
            <div className="h-48 overflow-hidden">
              <img src={product.img} alt={product.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div className="p-4">
              <p className="text-xs text-slate-500 mb-1">{product.cat}</p>
              <h3 className="font-bold text-lg truncate dark:text-white">{product.name}</h3>
              <div className="flex justify-between items-center mt-3">
                <span className="text-primary font-bold text-xl">₦{product.price}</span>
                <button className="p-2 bg-primary/10 text-primary rounded-full hover:bg-primary hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-lg">add_shopping_cart</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 5. SETTINGS VIEW COMPONENTS
// ==========================================

const ToggleSwitch = ({ label, checked, onChange }) => (
  <div className="flex items-center justify-between py-3">
    <span className="text-sm font-medium dark:text-white">{label}</span>
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only peer" />
      <div className="w-11 h-6 bg-slate-200 dark:bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
    </label>
  </div>
);

const SettingsView = () => {
  const [notifs, setNotifs] = useState({ email: true, push: true, marketing: false });
  
  const toggle = (key) => setNotifs(p => ({ ...p, [key]: !p[key] }));

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold mb-8 dark:text-white">Settings</h1>
      
      <div className="space-y-8">
        {/* Account Section */}
        <div className="bg-white dark:bg-dark-card rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2 dark:text-white">
            <span className="material-symbols-outlined text-primary">person</span> Account
          </h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-500 mb-1">Display Name</label>
                <input type="text" defaultValue="Adekunle Adebayo" className="form-input w-full rounded-lg border-slate-300 dark:bg-slate-800 dark:border-slate-600 dark:text-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-500 mb-1">Email</label>
                <input type="email" defaultValue="adekunle@uni.edu.ng" className="form-input w-full rounded-lg border-slate-300 dark:bg-slate-800 dark:border-slate-600 dark:text-white" disabled />
              </div>
            </div>
            <button className="px-4 py-2 bg-slate-100 dark:bg-slate-700 dark:text-white rounded-lg text-sm font-bold hover:bg-slate-200">Change Password</button>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="bg-white dark:bg-dark-card rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2 dark:text-white">
            <span className="material-symbols-outlined text-primary">notifications</span> Notifications
          </h2>
          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            <ToggleSwitch label="Email Notifications" checked={notifs.email} onChange={() => toggle('email')} />
            <ToggleSwitch label="Push Notifications" checked={notifs.push} onChange={() => toggle('push')} />
            <ToggleSwitch label="Marketing Emails" checked={notifs.marketing} onChange={() => toggle('marketing')} />
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 6. MAIN APP COMPONENT (Router Logic)
// ==========================================

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Toggle Dark Mode Class on Body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Simple Router
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView setActiveTab={setActiveTab} />;
      case 'wallet': return <WalletView />;
      case 'marketplace': return <MarketplaceView />;
      case 'settings': return <SettingsView />;
      default: return <DashboardView setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans transition-colors duration-200">
      <Header 
        darkMode={darkMode} 
        toggleDarkMode={() => setDarkMode(!darkMode)} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />
      <main className="relative">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
 


