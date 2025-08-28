// themes/default/user-dashboard.tsx
'use client';

import { UserDashboardProps } from '@/types/user';
import { OrderItem } from '@/types/api-types';

// Stats Card Component
const StatsCard = ({ 
  title, 
  value, 
  icon, 
  color = 'blue',
  onClick 
}: {
  title: string;
  value: number | string;
  icon: string;
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
  onClick?: () => void;
}) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    yellow: 'bg-yellow-50 text-yellow-600 border-yellow-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
  };

  return (
    <div 
      className={`
        p-6 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow
        ${onClick ? 'cursor-pointer hover:border-gray-300' : ''}
      `}
      onClick={onClick}
    >
      <div className="flex items-center">
        <div className={`flex-shrink-0 p-3 rounded-lg ${colorClasses[color]}`}>
          <span className="text-2xl">{icon}</span>
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-semibold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );
};

// Recent Order Item Component
const RecentOrderItem = ({ 
  order, 
  onOrderClick 
}: {
  order: OrderItem;
  onOrderClick: (orderId: string) => void;
}) => {
  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'pending':
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'shipped':
      case 'out_for_delivery':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
      case 'refunded':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div 
      className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:shadow-sm cursor-pointer transition-shadow"
      onClick={() => onOrderClick(order.orderNumber || order.id?.toString() || '')}
    >
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-gray-900">
            Order #{order.orderNumber || order.id}
          </p>
          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
            {order.status}
          </span>
        </div>
        <p className="text-sm text-gray-600 mt-1">
          {formatDate(order.createdAt?.toString() || '')} • ${order.totalAmount || 0}
        </p>
      </div>
      <svg className="w-5 h-5 text-gray-400 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </div>
  );
};

// Quick Actions Component
const QuickActions = ({
  onNavigate
}: {
  onNavigate: (href: string) => void;
}) => {
  const actions = [
    { title: 'Shop Now', href: '/', icon: '🛍️', color: 'bg-blue-600 hover:bg-blue-700' },
    { title: 'Track Order', href: '/user/orders', icon: '📦', color: 'bg-green-600 hover:bg-green-700' },
    { title: 'Add Address', href: '/user/addresses', icon: '📍', color: 'bg-purple-600 hover:bg-purple-700' },
    { title: 'Contact Support', href: '/contact', icon: '💬', color: 'bg-orange-600 hover:bg-orange-700' },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {actions.map((action, index) => (
        <button
          key={index}
          onClick={() => onNavigate(action.href)}
          className={`p-4 text-white rounded-lg transition-colors ${action.color}`}
        >
          <div className="text-center">
            <span className="text-2xl block mb-2">{action.icon}</span>
            <span className="text-sm font-medium">{action.title}</span>
          </div>
        </button>
      ))}
    </div>
  );
};

// Main User Dashboard Component
const UserDashboard = ({
  user,
  stats,
  recentOrders,
  loading,
  error,
  onNavigate,
}: UserDashboardProps & {
  onNavigate: (href: string) => void;
}) => {
  if (loading) {
    return (
      <div className="user-dashboard">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-6 w-1/3"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="user-dashboard">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="user-dashboard space-y-8">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Welcome back, {user?.firstName || user?.name || 'User'}!
            </h1>
            <p className="text-gray-600 mt-1">
              Here's what's happening with your account today.
            </p>
          </div>
          <div className="hidden md:block">
            <QuickActions onNavigate={onNavigate} />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Orders"
          value={stats.totalOrders}
          icon="📦"
          color="blue"
          onClick={() => onNavigate('/user/orders')}
        />
        <StatsCard
          title="Pending Orders"
          value={stats.pendingOrders}
          icon="⏳"
          color="yellow"
          onClick={() => onNavigate('/user/orders')}
        />
        <StatsCard
          title="Total Spent"
          value={`$${stats.totalSpent.toFixed(2)}`}
          icon="💰"
          color="green"
        />
        <StatsCard
          title="Reward Points"
          value={stats.rewardPoints}
          icon="🎁"
          color="purple"
          onClick={() => onNavigate('/user/rewards')}
        />
      </div>

      {/* Mobile Quick Actions */}
      <div className="md:hidden">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <QuickActions onNavigate={onNavigate} />
      </div>

      {/* Recent Orders */}
      {recentOrders && recentOrders.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
            <button
              onClick={() => onNavigate('/user/orders')}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              View All Orders
            </button>
          </div>
          <div className="space-y-3">
            {recentOrders.slice(0, 5).map((order) => (
              <RecentOrderItem
                key={order.id || order.orderNumber}
                order={order}
                onOrderClick={(orderId) => onNavigate(`/user/orders/${orderId}`)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty State for Orders */}
      {recentOrders && recentOrders.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <div className="text-6xl mb-4">📦</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
          <p className="text-gray-600 mb-6">
            Start shopping to see your orders here.
          </p>
          <button
            onClick={() => onNavigate('/')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Start Shopping
          </button>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;