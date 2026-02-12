import React, { useState } from 'react';
import './AdminPanel.css';

const AdminPanel = ({ orders, products, updateOrderStatus, updateProduct }) => {
  const [filter, setFilter] = useState('All');
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [editingProduct, setEditingProduct] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Invalid password');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getFilteredOrders = () => {
    if (filter === 'All') return orders;
    return orders.filter(order => order.status === filter);
  };

  const calculateStats = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayOrders = orders.filter(order => {
      const orderDate = new Date(order.date);
      orderDate.setHours(0, 0, 0, 0);
      return orderDate.getTime() === today.getTime();
    });

    const todayEarnings = todayOrders.reduce((sum, order) => sum + order.total, 0);
    const totalEarnings = orders.reduce((sum, order) => sum + order.total, 0);
    const totalSales = orders.length;
    const todaySales = todayOrders.length;
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;
    const deliveredOrders = orders.filter(o => o.status === 'Delivered').length;

    return {
      todayEarnings,
      totalEarnings,
      totalSales,
      todaySales,
      pendingOrders,
      deliveredOrders
    };
  };

  const stats = calculateStats();

  const statuses = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];
  const statusColors = {
    'Pending': '#F39C12',
    'Confirmed': '#3498DB',
    'Preparing': '#9B59B6',
    'Out for Delivery': '#E67E22',
    'Delivered': '#2ECC71',
    'Cancelled': '#E74C3C'
  };

  const handleProductUpdate = (productId, field, value) => {
    updateProduct(productId, { [field]: value });
  };

  const handleImageUpload = (productId, event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleProductUpdate(productId, 'image', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageChange = (productId, currentImage) => {
    const newImage = prompt('Enter new image URL:', currentImage);
    if (newImage) {
      handleProductUpdate(productId, 'image', newImage);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-login">
        <div className="login-box">
          <div className="login-icon">👨‍💼</div>
          <h1>Admin Login</h1>
          <p className="login-subtitle">Capital Cuts Management Panel</p>
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label htmlFor="admin-password">Password</label>
              <input
                id="admin-password"
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>
            <button type="submit" className="btn btn-primary">Login to Dashboard</button>
          </form>
          <div className="login-help">
            <p className="help-text">👉 Default Password: <code>admin123</code></p>
            <p className="help-note">For security, change this password in the code before deployment</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <div className="container">
          <h1>Admin Panel - Capital Cuts</h1>
          <button className="btn btn-outline" onClick={() => setIsAuthenticated(false)}>
            Logout
          </button>
        </div>
      </div>

      <div className="container">
        <div className="admin-tabs">
          <button
            className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Dashboard
          </button>
          <button
            className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            📦 Orders ({orders.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            🛍️ Products ({products.length})
          </button>
        </div>

        {activeTab === 'dashboard' && (
          <div className="dashboard-content">
            <h2 className="section-heading">Sales & Earnings Overview</h2>
            
            <div className="admin-stats">
              <div className="stat-card earnings">
                <div className="stat-icon">💰</div>
                <div className="stat-info">
                  <div className="stat-value">Rs. {stats.todayEarnings.toLocaleString()}</div>
                  <div className="stat-label">Today's Earnings</div>
                </div>
              </div>
              <div className="stat-card total-earnings">
                <div className="stat-icon">💵</div>
                <div className="stat-info">
                  <div className="stat-value">Rs. {stats.totalEarnings.toLocaleString()}</div>
                  <div className="stat-label">Total Earnings</div>
                </div>
              </div>
              <div className="stat-card sales">
                <div className="stat-icon">📈</div>
                <div className="stat-info">
                  <div className="stat-value">{stats.todaySales}</div>
                  <div className="stat-label">Today's Sales</div>
                </div>
              </div>
              <div className="stat-card total-sales">
                <div className="stat-icon">🎯</div>
                <div className="stat-info">
                  <div className="stat-value">{stats.totalSales}</div>
                  <div className="stat-label">Total Sales</div>
                </div>
              </div>
              <div className="stat-card pending">
                <div className="stat-icon">⏳</div>
                <div className="stat-info">
                  <div className="stat-value">{stats.pendingOrders}</div>
                  <div className="stat-label">Pending Orders</div>
                </div>
              </div>
              <div className="stat-card delivered">
                <div className="stat-icon">✅</div>
                <div className="stat-info">
                  <div className="stat-value">{stats.deliveredOrders}</div>
                  <div className="stat-label">Delivered</div>
                </div>
              </div>
            </div>

            <div className="recent-orders-preview">
              <h3>Recent Orders (Last 5)</h3>
              <div className="orders-table">
                {orders.slice(-5).reverse().map(order => (
                  <div key={order.id} className="order-row-mini">
                    <div className="order-info-mini">
                      <span className="order-id">#{order.id}</span>
                      <span className="order-customer">{order.name}</span>
                    </div>
                    <div className="order-details-mini">
                      <span className="order-total">Rs. {order.total}</span>
                      <span className="order-status-mini" style={{ background: statusColors[order.status] }}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="orders-content">
            <h2 className="section-heading">Order Management</h2>
            
            <div className="filter-tabs">
              {['All', ...statuses].map(status => (
                <button
                  key={status}
                  className={`filter-tab ${filter === status ? 'active' : ''}`}
                  onClick={() => setFilter(status)}
                >
                  {status}
                  {status !== 'All' && <span className="count">
                    {orders.filter(o => o.status === status).length}
                  </span>}
                </button>
              ))}
            </div>

            <div className="orders-table">
              {getFilteredOrders().length === 0 ? (
                <div className="no-orders">No orders found</div>
              ) : (
                getFilteredOrders().reverse().map(order => (
                  <div key={order.id} className="order-row">
                    <div className="order-info">
                      <h3>Order #{order.id}</h3>
                      <p className="order-date">{formatDate(order.date)}</p>
                      <div className="customer-info">
                        <p><strong>{order.name}</strong></p>
                        <p>{order.phone}</p>
                        <p className="address">{order.address}, {order.city}</p>
                      </div>
                    </div>
                    <div className="order-items">
                      <strong>Items:</strong>
                      {order.items.map(item => (
                        <div key={item.id}>{item.name} x{item.quantity}</div>
                      ))}
                    </div>
                    <div className="order-total">
                      <strong>Rs. {order.total}</strong>
                    </div>
                    <div className="order-status-control">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                        style={{ borderColor: statusColors[order.status] }}
                      >
                        {statuses.map(status => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="products-content">
            <h2 className="section-heading">Product Management</h2>
            
            <div className="products-grid-admin">
              {products.map(product => (
                <div key={product.id} className="product-card-admin">
                  <div className="product-image-admin">
                    <img src={product.image} alt={product.name} />
                    <div className="image-buttons">
                      <input
                        type="file"
                        accept="image/*"
                        id={`upload-${product.id}`}
                        style={{ display: 'none' }}
                        onChange={(e) => handleImageUpload(product.id, e)}
                      />
                      <button 
                        className="change-image-btn upload-btn"
                        onClick={() => document.getElementById(`upload-${product.id}`).click()}
                        title="Upload Image"
                      >
                        📁 Upload
                      </button>
                      <button 
                        className="change-image-btn url-btn"
                        onClick={() => handleImageChange(product.id, product.image)}
                        title="Enter URL"
                      >
                        🔗 URL
                      </button>
                    </div>
                  </div>
                  <div className="product-details-admin">
                    <h3>{product.name}</h3>
                    <p className="product-category">{product.category}</p>
                    
                    <div className="product-edit-field">
                      <label>Price (Rs.):</label>
                      <input
                        type="number"
                        value={product.price}
                        onChange={(e) => handleProductUpdate(product.id, 'price', parseInt(e.target.value))}
                        className="price-input"
                      />
                    </div>

                    <div className="product-edit-field">
                      <label>Stock Status:</label>
                      <select
                        value={product.inStock ? 'in-stock' : 'out-of-stock'}
                        onChange={(e) => handleProductUpdate(product.id, 'inStock', e.target.value === 'in-stock')}
                        className="stock-select"
                      >
                        <option value="in-stock">In Stock</option>
                        <option value="out-of-stock">Out of Stock</option>
                      </select>
                    </div>

                    <div className="stock-indicator">
                      {product.inStock ? (
                        <span className="in-stock">✅ In Stock</span>
                      ) : (
                        <span className="out-of-stock">❌ Out of Stock</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
