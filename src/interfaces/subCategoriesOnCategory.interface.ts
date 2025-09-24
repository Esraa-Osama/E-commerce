import { IPagination } from "./pagination.interface"

export interface ISubCategoriesOnCategoryResponse {
  results: number
  metadata: IPagination
  data: ISubCategoryOnCategory[]
}

export interface ISubCategoryOnCategory {
  _id: string
  name: string
  slug: string
  category: string
  createdAt: string
  updatedAt: string
}
