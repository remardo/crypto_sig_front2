function PnLDashboard() {
  try {
    const [selectedPeriod, setSelectedPeriod] = React.useState('7d');
    const [selectedChannel, setSelectedChannel] = React.useState('all');

    const periods = [
      { id: '1d', label: '24ч' },
      { id: '7d', label: '7 дней' },
      { id: '30d', label: '30 дней' },
      { id: '90d', label: '3 месяца' }
    ];

    const channels = [
      { id: 'all', label: 'Все каналы' },
      { id: 'crypto_king', label: 'CryptoKing VIP' },
      { id: 'alt_season', label: 'AltSeason Pro' },
      { id: 'defi_signals', label: 'DeFi Signals' }
    ];

    const pnlSummary = {
      totalPnL: 2847.50,
      totalTrades: 156,
      winRate: 68.6,
      avgProfit: 4.2,
      bestTrade: 156.30,
      worstTrade: -89.20
    };

    const channelPerformance = [
      { name: 'CryptoKing VIP', pnl: 1456.20, trades: 87, winRate: 73.5, color: 'var(--primary-color)' },
      { name: 'AltSeason Pro', pnl: 892.80, trades: 45, winRate: 66.7, color: 'var(--secondary-color)' },
      { name: 'DeFi Signals', pnl: 498.50, trades: 24, winRate: 58.3, color: 'var(--accent-color)' }
    ];

    const recentTrades = [
      { id: 1, channel: 'CryptoKing VIP', pair: 'BTC/USDT', type: 'LONG', pnl: 156.30, percentage: 5.2, time: '2 часа назад' },
      { id: 2, channel: 'AltSeason Pro', pair: 'ETH/USDT', type: 'SHORT', pnl: 89.45, percentage: 3.1, time: '4 часа назад' },
      { id: 3, channel: 'DeFi Signals', pair: 'AVAX/USDT', type: 'LONG', pnl: -45.20, percentage: -2.8, time: '6 часов назад' },
      { id: 4, channel: 'CryptoKing VIP', pair: 'ADA/USDT', type: 'LONG', pnl: 67.80, percentage: 4.5, time: '8 часов назад' }
    ];

    return (
      <div data-name="pnl-dashboard" data-file="components/PnLDashboard.js">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex gap-2">
            {periods.map(period => (
              <button
                key={period.id}
                onClick={() => setSelectedPeriod(period.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedPeriod === period.id
                    ? 'bg-[var(--primary-color)] text-white'
                    : 'bg-[var(--surface-dark)] text-[var(--text-secondary)] border border-[var(--border-color)]'
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>
          
          <select 
            value={selectedChannel}
            onChange={(e) => setSelectedChannel(e.target.value)}
            className="input-field"
          >
            {channels.map(channel => (
              <option key={channel.id} value={channel.id}>{channel.label}</option>
            ))}
          </select>
        </div>

        {/* PnL Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <div className="stats-card">
            <div className="text-2xl font-bold text-[var(--secondary-color)] mb-1">
              ${pnlSummary.totalPnL.toFixed(2)}
            </div>
            <div className="text-[var(--text-secondary)] text-sm">Общий P&L</div>
          </div>
          
          <div className="stats-card">
            <div className="text-2xl font-bold text-[var(--text-primary)] mb-1">
              {pnlSummary.totalTrades}
            </div>
            <div className="text-[var(--text-secondary)] text-sm">Сделок</div>
          </div>
          
          <div className="stats-card">
            <div className="text-2xl font-bold text-[var(--secondary-color)] mb-1">
              {pnlSummary.winRate}%
            </div>
            <div className="text-[var(--text-secondary)] text-sm">Win Rate</div>
          </div>
          
          <div className="stats-card">
            <div className="text-2xl font-bold text-[var(--accent-color)] mb-1">
              {pnlSummary.avgProfit}%
            </div>
            <div className="text-[var(--text-secondary)] text-sm">Средняя прибыль</div>
          </div>
          
          <div className="stats-card">
            <div className="text-2xl font-bold text-[var(--secondary-color)] mb-1">
              ${pnlSummary.bestTrade}
            </div>
            <div className="text-[var(--text-secondary)] text-sm">Лучшая сделка</div>
          </div>
          
          <div className="stats-card">
            <div className="text-2xl font-bold text-[var(--danger-color)] mb-1">
              ${pnlSummary.worstTrade}
            </div>
            <div className="text-[var(--text-secondary)] text-sm">Худшая сделка</div>
          </div>
        </div>

        {/* Channel Performance */}
        <div className="card mb-8">
          <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-6">Производительность по каналам</h3>
          <div className="space-y-4">
            {channelPerformance.map((channel, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-[var(--background-dark)] rounded-lg">
                <div className="flex items-center space-x-4">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: channel.color }}
                  ></div>
                  <div>
                    <div className="font-medium text-[var(--text-primary)]">{channel.name}</div>
                    <div className="text-sm text-[var(--text-secondary)]">{channel.trades} сделок • {channel.winRate}% win rate</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-bold ${channel.pnl > 0 ? 'text-[var(--secondary-color)]' : 'text-[var(--danger-color)]'}`}>
                    ${channel.pnl.toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Trades */}
        <div className="card">
          <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-6">Последние сделки</h3>
          <div className="space-y-3">
            {recentTrades.map(trade => (
              <div key={trade.id} className="flex items-center justify-between p-4 bg-[var(--background-dark)] rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`px-2 py-1 rounded text-xs font-medium ${
                    trade.type === 'LONG' ? 'bg-[var(--secondary-color)]/20 text-[var(--secondary-color)]' : 'bg-[var(--danger-color)]/20 text-[var(--danger-color)]'
                  }`}>
                    {trade.type}
                  </div>
                  <div>
                    <div className="font-medium text-[var(--text-primary)]">{trade.pair}</div>
                    <div className="text-sm text-[var(--text-secondary)]">{trade.channel} • {trade.time}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-bold ${trade.pnl > 0 ? 'text-[var(--secondary-color)]' : 'text-[var(--danger-color)]'}`}>
                    ${trade.pnl.toFixed(2)}
                  </div>
                  <div className={`text-sm ${trade.percentage > 0 ? 'text-[var(--secondary-color)]' : 'text-[var(--danger-color)]'}`}>
                    {trade.percentage > 0 ? '+' : ''}{trade.percentage}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('PnLDashboard component error:', error);
    return null;
  }
}