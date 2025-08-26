function ChannelManager() {
  try {
    const [channels, setChannels] = React.useState([
      {
        id: 1,
        name: 'CryptoKing VIP',
        url: '@cryptoking_vip',
        status: 'active',
        subscribers: 15420,
        totalSignals: 387,
        successRate: 89.3,
        avgProfit: 5.7,
        positionSize: 100,
        stopLoss: 5,
        takeProfit: 10,
        connected: new Date('2024-01-15')
      },
      {
        id: 2,
        name: 'AltSeason Pro',
        url: '@altseason_pro',
        status: 'active',
        subscribers: 8950,
        totalSignals: 234,
        successRate: 76.8,
        avgProfit: 3.2,
        positionSize: 150,
        stopLoss: 3,
        takeProfit: 8,
        connected: new Date('2024-02-03')
      },
      {
        id: 3,
        name: 'DeFi Signals',
        url: '@defi_signals',
        status: 'paused',
        subscribers: 12100,
        totalSignals: 156,
        successRate: 68.5,
        avgProfit: 1.8,
        positionSize: 75,
        stopLoss: 4,
        takeProfit: 12,
        connected: new Date('2024-02-20')
      }
    ]);

    const [showModal, setShowModal] = React.useState(false);
    const [editingChannel, setEditingChannel] = React.useState(null);
    const [formData, setFormData] = React.useState({
      name: '',
      url: '',
      positionSize: 100,
      stopLoss: 5,
      takeProfit: 10
    });

    const toggleChannelStatus = (channelId) => {
      setChannels(prev => prev.map(channel => 
        channel.id === channelId 
          ? { ...channel, status: channel.status === 'active' ? 'paused' : 'active' }
          : channel
      ));
    };

    const openAddModal = () => {
      setEditingChannel(null);
      setFormData({
        name: '',
        url: '',
        positionSize: 100,
        stopLoss: 5,
        takeProfit: 10
      });
      setShowModal(true);
    };

    const openEditModal = (channel) => {
      setEditingChannel(channel);
      setFormData({
        name: channel.name,
        url: channel.url,
        positionSize: channel.positionSize,
        stopLoss: channel.stopLoss,
        takeProfit: channel.takeProfit
      });
      setShowModal(true);
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      
      if (editingChannel) {
        // Edit existing channel
        setChannels(prev => prev.map(channel =>
          channel.id === editingChannel.id
            ? { ...channel, ...formData }
            : channel
        ));
      } else {
        // Add new channel
        const newChannel = {
          id: Math.max(...channels.map(c => c.id)) + 1,
          ...formData,
          status: 'active',
          subscribers: 0,
          totalSignals: 0,
          successRate: 0,
          avgProfit: 0,
          connected: new Date()
        };
        setChannels(prev => [...prev, newChannel]);
      }
      
      setShowModal(false);
    };

    const deleteChannel = (channelId) => {
      if (confirm('Вы уверены, что хотите удалить этот канал?')) {
        setChannels(prev => prev.filter(channel => channel.id !== channelId));
      }
    };

    return (
      <div data-name="channel-manager" data-file="components/ChannelManager.js">
        {/* Add Channel Button */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">Подключенные каналы</h2>
          <button 
            onClick={openAddModal}
            className="btn-secondary"
          >
            <div className="flex items-center space-x-2">
              <div className="icon-plus text-lg"></div>
              <span>Добавить канал</span>
            </div>
          </button>
        </div>

        {/* Channels Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {channels.map(channel => (
            <div key={channel.id} className="card hover:card-glow transition-all duration-300">
              {/* Channel Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[var(--primary-color)] to-[var(--secondary-color)] rounded-lg flex items-center justify-center">
                    <div className="icon-message-circle text-white text-xl"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)]">{channel.name}</h3>
                    <p className="text-sm text-[var(--text-secondary)]">{channel.url}</p>
                  </div>
                </div>
                
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  channel.status === 'active' 
                    ? 'bg-[var(--secondary-color)]/20 text-[var(--secondary-color)]'
                    : 'bg-[var(--accent-color)]/20 text-[var(--accent-color)]'
                }`}>
                  {channel.status === 'active' ? 'Активен' : 'Приостановлен'}
                </div>
              </div>

              {/* Channel Stats */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="text-sm text-[var(--text-secondary)]">Подписчики</div>
                  <div className="font-semibold text-[var(--text-primary)]">{channel.subscribers.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-sm text-[var(--text-secondary)]">Всего сигналов</div>
                  <div className="font-semibold text-[var(--text-primary)]">{channel.totalSignals}</div>
                </div>
                <div>
                  <div className="text-sm text-[var(--text-secondary)]">Успешность</div>
                  <div className="font-semibold text-[var(--secondary-color)]">{channel.successRate}%</div>
                </div>
                <div>
                  <div className="text-sm text-[var(--text-secondary)]">Средняя прибыль</div>
                  <div className="font-semibold text-[var(--secondary-color)]">+{channel.avgProfit}%</div>
                </div>
              </div>

              {/* Channel Actions */}
              <div className="flex space-x-2 pt-4 border-t border-[var(--border-color)]">
                <button 
                  onClick={() => toggleChannelStatus(channel.id)}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    channel.status === 'active'
                      ? 'bg-[var(--accent-color)]/10 text-[var(--accent-color)] hover:bg-[var(--accent-color)]/20'
                      : 'bg-[var(--secondary-color)]/10 text-[var(--secondary-color)] hover:bg-[var(--secondary-color)]/20'
                  }`}
                >
                  {channel.status === 'active' ? 'Приостановить' : 'Активировать'}
                </button>
                <button 
                  onClick={() => openEditModal(channel)}
                  className="flex-1 px-3 py-2 bg-[var(--primary-color)]/10 text-[var(--primary-color)] rounded-lg text-sm hover:bg-[var(--primary-color)]/20 transition-colors"
                >
                  Настроить
                </button>
                <button 
                  onClick={() => deleteChannel(channel.id)}
                  className="px-3 py-2 bg-[var(--danger-color)]/10 text-[var(--danger-color)] rounded-lg text-sm hover:bg-[var(--danger-color)]/20 transition-colors"
                >
                  <div className="icon-trash-2 text-sm"></div>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Form */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="card max-w-md w-full">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  {editingChannel ? 'Редактировать канал' : 'Добавить канал'}
                </h3>
                <button 
                  onClick={() => setShowModal(false)}
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <div className="icon-x text-xl"></div>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                    Название канала
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="input-field w-full"
                    placeholder="Введите название канала"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                    URL канала
                  </label>
                  <input
                    type="text"
                    value={formData.url}
                    onChange={(e) => setFormData({...formData, url: e.target.value})}
                    className="input-field w-full"
                    placeholder="@channel_name или https://t.me/channel"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                    Размер позиции ($)
                  </label>
                  <input
                    type="number"
                    value={formData.positionSize}
                    onChange={(e) => setFormData({...formData, positionSize: Number(e.target.value)})}
                    className="input-field w-full"
                    min="10"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                      Стоп-лосс (%)
                    </label>
                    <input
                      type="number"
                      value={formData.stopLoss}
                      onChange={(e) => setFormData({...formData, stopLoss: Number(e.target.value)})}
                      className="input-field w-full"
                      min="1"
                      max="50"
                      step="0.5"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                      Тейк-профит (%)
                    </label>
                    <input
                      type="number"
                      value={formData.takeProfit}
                      onChange={(e) => setFormData({...formData, takeProfit: Number(e.target.value)})}
                      className="input-field w-full"
                      min="1"
                      max="100"
                      step="0.5"
                      required
                    />
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-4 py-2 bg-[var(--surface-dark)] text-[var(--text-secondary)] rounded-lg border border-[var(--border-color)] hover:bg-[var(--background-dark)] transition-colors"
                  >
                    Отмена
                  </button>
                  <button
                    type="submit"
                    className="flex-1 btn-primary"
                  >
                    {editingChannel ? 'Сохранить' : 'Добавить'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error('ChannelManager component error:', error);
    return null;
  }
}
