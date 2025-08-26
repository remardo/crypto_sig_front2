function AdminPanel() {
  try {
    const [activeSection, setActiveSection] = React.useState('channels');

    const sections = [
      { id: 'channels', label: 'Управление каналами', icon: 'message-circle' },
      { id: 'pnl', label: 'Аналитика PnL', icon: 'trending-up' }
    ];

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-name="admin-panel" data-file="components/AdminPanel.js">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">
            Административная панель
          </h1>
          <p className="text-[var(--text-secondary)]">
            Управление каналами и анализ торговых результатов
          </p>
        </div>

        {/* Section Navigation */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-[var(--border-color)] pb-4">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                activeSection === section.id
                  ? 'bg-[var(--primary-color)] text-white'
                  : 'bg-[var(--surface-dark)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-color)]'
              }`}
            >
              <div className={`icon-${section.icon} text-lg`}></div>
              <span>{section.label}</span>
            </button>
          ))}
        </div>

        {/* Content Sections */}
        {activeSection === 'channels' && <ChannelManager />}
        {activeSection === 'pnl' && <PnLDashboard />}
      </div>
    );
  } catch (error) {
    console.error('AdminPanel component error:', error);
    return null;
  }
}