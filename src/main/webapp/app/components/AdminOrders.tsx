import React, { useEffect, useState } from 'react';
import { useAppSelector } from '../config/store';
import axios from 'axios';
import { IOrder } from '../types';
import './admin-orders.scss';

export default function AdminOrders() {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState<number | null>(null);

  const account = useAppSelector(state => state.authentication.account);
  const isAdmin = account?.authorities?.includes('ROLE_ADMIN');

  useEffect(() => {
    const fetchOrders = async () => {
      if (!isAdmin) return;

      try {
        const res = await axios.get('/api/orders');
        const data = Array.isArray(res.data) ? res.data : (res.data?.content ?? []);
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [isAdmin]);

  const toggleOrder = (id?: number) => {
    if (!id) return;
    setExpandedOrderId(prev => (prev === id ? null : id));
  };

  if (!isAdmin) {
    return (
      <div className="admin-orders-page">
        <div className="admin-orders-container">
          <div className="empty-state">You are not authorized to view this page.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-orders-page">
      <div className="admin-orders-container">
        <h1 className="admin-title">Orders Dashboard</h1>

        {loading ? (
          <div className="empty-state">Loading orders...</div>
        ) : orders.length === 0 ? (
          <div className="empty-state">No orders found</div>
        ) : (
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>User</th>
                <th>Date</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <React.Fragment key={order.id}>
                  {/* Main Row */}
                  <tr className="order-row">
                    <td className="text-secondary-amazon">#{order.id}</td>
                    <td className="text-secondary-amazon">{order.user?.login ?? 'N/A'}</td>
                    <td className="text-secondary-amazon">{order.createdDate ? new Date(order.createdDate).toLocaleDateString() : ''}</td>
                    <td className="price">${order.total?.toFixed(2) ?? '0.00'}</td>
                  </tr>

                  {/* Expand Button Row */}
                  <tr className="expand-button-row">
                    <td colSpan={4}>
                      <button className="expand-full-btn" onClick={() => toggleOrder(order.id)}>
                        {expandedOrderId === order.id ? '▲ Hide details' : '▼ View details'}
                      </button>
                    </td>
                  </tr>

                  {/* Expanded Content */}
                  {expandedOrderId === order.id && (
                    <tr className="expanded-row">
                      <td colSpan={4}>
                        <div className="order-details">
                          {order.items && order.items.length > 0 ? (
                            order.items.map(item => (
                              <div key={item.id} className="order-item">
                                <span>{item.product?.name ?? 'Product'}</span>
                                <span>Qty: {item.quantity}</span>
                                <span>${item.price?.toFixed(2) ?? '0.00'}</span>
                              </div>
                            ))
                          ) : (
                            <div>No items available</div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
