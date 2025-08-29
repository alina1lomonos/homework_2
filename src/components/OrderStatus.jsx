import React from 'react'
import Order from './Order'

function OrderStatus({ordersData}) {
  return (
    <div className='OrderStatus'>
        {ordersData.map((orderData) => (
        <Order
          key={orderData.orderId}
          orderId={orderData.orderId}
          status={orderData.status}
        />
      ))}
    </div>
  )
}

export default OrderStatus