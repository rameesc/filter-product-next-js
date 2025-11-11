'use client'

import { useEffect } from "react"
import { FETCHDATA } from "../axiso/axiso"
import { useSearchParams } from "next/navigation"
import { FilterOption, ProductType } from "../type/type"
import { ProductCart } from "./ProductCart"
import { FilterItems } from "./FilterItems"


type FilterProductType={
    product:ProductType[],
    filterOption:FilterOption 
}
export function FilterProduct({product,filterOption}:FilterProductType){

   
    return(
        <div className="flex gap-3">

            <div className="w-[200px] mr-[20px] border-1 border-blue-600 rounded-[10px] p-2">
                <h1 className="font-bold text-[22px]">Filter Product</h1>
                  
                  <div className="px-5">
                    <FilterItems
                      title="Price"
                      itmeValue={filterOption.price }
                    />
                    <FilterItems
                      title="Category"
                      itmeValue={filterOption.category }
                    />
                    <FilterItems
                      title="Avalible"
                      itmeValue={filterOption.avalible}
                    />
                    <FilterItems
                      title="Title"
                      itmeValue={filterOption.title }
                    />
                   
                     
                     
                  </div>

            </div>

            <div className="flex  flex-wrap gap-3">
                {product && product?.map((item,i)=>(
                   
                    <ProductCart
                      key={i}
                      title={item?.title}
                      avalible={item?.avalible}
                      category={item?.category}
                      price={item?.price}


                    />

                    
                ))}
            </div>
            
        </div>
    )
}