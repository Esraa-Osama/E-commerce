import { IBrand } from "./brand.interface";

export interface IBrandContext {
    brands: IBrand[] | null
    setBrands: React.Dispatch<React.SetStateAction<IBrand[] | null>>
    getBrands: () => Promise<void>
}





