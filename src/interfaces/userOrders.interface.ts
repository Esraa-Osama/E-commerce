import { IBrand } from "./brand.interface"
import { ICategory } from "./categories.interface"
import { ISubcategory } from "./subcategory.interface"

export interface IUserOrdersResponse {
  data: IUserOrder[]
  success: boolean
  message: string
}

export interface IUserOrder {
  shippingAddress: IShippingAddress
  taxPrice: number
  shippingPrice: number
  totalOrderPrice: number
  paymentMethodType: string
  isPaid: boolean
  isDelivered: boolean
  _id: string
  user: User
  cartItems: ICartItem[]
  createdAt: string
  updatedAt: string
  id: number
  __v: number
}

export interface IShippingAddress {
  details: string
  phone: string
  city: string
}

export interface User {
  _id: string
  name: string
  email: string
  phone: string
}

export interface ICartItem {
  count: number
  _id: string
  product: IProduct
  price: number
}

export interface IProduct {
  subcategory: ISubcategory[]
  ratingsQuantity: number
  _id: string
  title: string
  imageCover: string
  category: ICategory
  brand: IBrand
  ratingsAverage: number
  id: string
}

