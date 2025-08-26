function SignalsPanel() {
  try {
    const [activeFilter, setActiveFilter] = React.useState('all');
    
    const mockSignals = [
      {
        id: 1,
        channel: 'CryptoKing VIP',
        pair: 'BTC/USDT',
        type: 'LONG',
        entry: '$42,350',
        target: '$45,200',
        stopLoss: '$40,100',
        status: 'active',
        profit: '+5.2%',
        time: '2 мин назад'
      },
      {
        id: 2,
        channel: 'AltSeason Pro',
        pair: 'ETH/USDT',
        type: 'SHORT',
        entry: '$2,580',
        target: '$2,420',
        stopLoss: '$2,680',
        status: 'profit',
        profit: '+8.7%',
        time: '15 мин назад'
      },
      {
        id: 3,
        channel: 'DeFi Signals',
        pair: 'AVAX/USDT',
        type: 'LONG',
        entry: '$38.50',
        target: '$42.00',
        stopLoss: '$36.20',
        status: 'loss',
        profit: '-3.1%',
        time: '1 час назад'
      }
    ];

    const filters = [
      { id: 'all', label: 'Все сигналы', count: mockSignals.length },
      { id: 'active', label: 'Активные', count: 1 },
      { id: 'profit', label: 'В прибыли', count: 1 },
      { id: 'loss', label: 'В убытке', count: 1 }
    ];

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-name="signals-panel" data-file="components/SignalsPanel.js">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">
              Торговые сигналы
            </h1>
            <p className="text-[var(--text-secondary)]">
              Управляйте копированием сигналов из Telegram каналов
            </p>
          </div>
          
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <button className="btn-secondary">
              <div className="flex items-center space-x-2">
                <div className="icon-plus text-lg"></div>
                <span>Добавить канал</span>
              </div>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                activeFilter === filter.id
                  ? 'bg-[var(--primary-color)] text-white'
                  : 'bg-[var(--surface-dark)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-color)]'
              }`}
            >
              {filter.label} ({filter.count})
            </button>
          ))}
        </div>

        {/* Signals Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {mockSignals.map(signal => (
            <div key={signal.id} className="card hover:card-glow transition-all duration-300">
              {/* Signal Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[var(--primary-color)] to-[var(--secondary-color)] rounded-lg flex items-center justify-center">
                    <div className="icon-trending-up text-white"></div>
                  </div>
                  <div>
                    <div className="font-semibold text-[var(--text-primary)]">{signal.channel}</div>
                    <div className="text-sm text-[var(--text-secondary)]">{signal.time}</div>
                  </div>
                </div>
                
                <div className={`px-2 py-1 rounded text-xs font-medium ${
                  signal.status === 'active' ? 'bg-[var(--accent-color)]/20 text-[var(--accent-color)]' :
                  signal.status === 'profit' ? 'bg-[var(--secondary-color)]/20 text-[var(--secondary-color)]' :
                  'bg-[var(--danger-color)]/20 text-[var(--danger-color)]'
                }`}>
                  {signal.status === 'active' ? 'Активен' :
                   signal.status === 'profit' ? 'Прибыль' : 'Убыток'}
                </div>
              </div>

              {/* Trading Pair */}
              <div className="mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-[var(--text-primary)]">{signal.pair}</span>
                  <span className={`px-2 py-1 rounded text-sm font-medium ${
                    signal.type === 'LONG' ? 'bg-[var(--secondary-color)]/20 text-[var(--secondary-color)]' : 'bg-[var(--danger-color)]/20 text-[var(--danger-color)]'
                  }`}>
                    {signal.type}
                  </span>
                </div>
              </div>

              {/* Signal Details */}
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">Вход:</span>
                  <span className="text-[var(--text-primary)] font-medium">{signal.entry}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">Цель:</span>
                  <span className="text-[var(--text-primary)] font-medium">{signal.target}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">Стоп-лосс:</span>
                  <span className="text-[var(--text-primary)] font-medium">{signal.stopLoss}</span>
                </div>
              </div>

              {/* Profit/Loss */}
              <div className="mt-4 pt-4 border-t border-[var(--border-color)]">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-secondary)]">P&L:</span>
                  <span className={`font-bold ${
                    signal.profit.startsWith('+') ? 'text-[var(--secondary-color)]' : 'text-[var(--danger-color)]'
                  }`}>
                    {signal.profit}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-4 flex space-x-2">
                <button className="flex-1 px-3 py-2 bg-[var(--primary-color)]/10 text-[var(--primary-color)] rounded-lg text-sm hover:bg-[var(--primary-color)]/20 transition-colors">
                  Детали
                </button>
                <button className="flex-1 px-3 py-2 bg-[var(--danger-color)]/10 text-[var(--danger-color)] rounded-lg text-sm hover:bg-[var(--danger-color)]/20 transition-colors">
                  Закрыть
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {mockSignals.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-[var(--surface-dark)] rounded-xl flex items-center justify-center mx-auto mb-4">
              <div className="icon-inbox text-2xl text-[var(--text-secondary)]"></div>
            </div>
            <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">Нет активных сигналов</h3>
            <p className="text-[var(--text-secondary)] mb-6">Добавьте Telegram каналы для получения торговых сигналов</p>
            <button className="btn-primary">
              Добавить первый канал
            </button>
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error('SignalsPanel component error:', error);
    return null;
  }
}
