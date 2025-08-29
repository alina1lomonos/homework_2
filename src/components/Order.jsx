import React from 'react'

function Order({orderId, status}) {
  return (
    <p>Заказ {orderId}: {status}</p>
  )
}

export default Order