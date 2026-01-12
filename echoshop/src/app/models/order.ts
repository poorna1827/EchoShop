export interface Order {
  array: OrderItem[]
}

export interface OrderItem {
  orderId: string
  cId: string
  products: products[]
  totalAmount: number
  orderDate: string
  status: string
}

export interface Product {
  array: products[]
}

export interface products {

  pId: string
  productName: string
  quantity: number
  price: number

}