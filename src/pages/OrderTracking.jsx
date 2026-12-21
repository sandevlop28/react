import { useState, useEffect } from 'react';
import { Link } from 'react-router';

function OrderTracking() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log('Timer Started');

    const timer = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timer);

      console.log('Timer Stopped');
    };
  }, []);

  return (
    <main className="app">
      <div className="tracking-box">

        <div className="delivery-icon">
          🛵
        </div>

        <h1>Order Placed Successfully!</h1>

        <p>Your order is on the way</p>

        <h2>Tracking Time</h2>

        <div className="tracking-time">
          {seconds} seconds
        </div>

        <Link to="/" className="primary-btn">
          Back to Home
        </Link>

      </div>
    </main>
  );
}

export default OrderTracking;