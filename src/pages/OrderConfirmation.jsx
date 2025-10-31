import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import useAuth from '../context/useAuth';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

function OrderConfirmation() {
  const { id } = useParams();
  const { token } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/api/orders/my`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(orders => {
        const foundOrder = orders.find(o => o._id === id);
        setOrder(foundOrder);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id, token]);

  if (loading) return <div style={{textAlign: 'center', marginTop: '2rem'}}>Loading...</div>;
  if (!order) return <div style={{textAlign: 'center', marginTop: '2rem'}}>Order not found</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '3rem auto', padding: '2rem', border: '1px solid #ddd', borderRadius: '10px' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: '#27ae60' }}>✓ Order Placed Successfully!</h1>
        <p>Order ID: {order._id}</p>
      </div>
      
      <h3>Order Details</h3>
      {order.items && order.items.map((item, idx) => (
        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
          <span>{item.product?.name || 'Product'} × {item.qty}</span>
          <span>Rs{(item.price * item.qty).toFixed(2)}</span>
        </div>
      ))}
      
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', fontSize: '1.25rem', fontWeight: 'bold', marginTop: '1rem' }}>
        <span>Total:</span>
        <span>Rs{order.total.toFixed(2)}</span>
      </div>

      <p style={{ marginTop: '2rem', textAlign: 'center' }}>
        <strong>Status:</strong> {order.status || 'Pending'}
      </p>
      <p style={{ textAlign: 'center', color: '#666' }}>
        Thank you for your order! We'll send you updates via email.
      </p>
    </div>
  );
}

export default OrderConfirmation;
