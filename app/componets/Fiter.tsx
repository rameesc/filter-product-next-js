'use client'
import { useSearchParams } from "next/navigation";
import { RandamProduct } from "./RandamProduct";
import { SearchBar } from "./SearchBar";
import { FilterProduct } from "./ProductFilter";
import { FETCHDATA } from "../axiso/axiso";
import { useEffect, useState } from "react";
import { FilterOption, ProductType } from "../type/type";



export function Filter(){

    const [filterProduct,setProductFilter]=useState<ProductType[]|[]>([])
    const [filterOption,setFilterOption]=useState<FilterOption | {}>({})

    const searchV=useSearchParams()
//Price=1000&Category=skating&Title=skating
    const searchValue=searchV.get("search")
    const paramPrice=searchV.get("Price")
    const paramCategory=searchV.get("Category")
    const paramsTitle=searchV.get("Title")
    const paramsAv=searchV.get("Avalible")

    console.log(filterProduct)


    async function fetchsearchData(){
                 
              const paramsv= new URLSearchParams()
              //pricehig,pricelow,category,isAvalible,search
                 if(searchValue){
                    paramsv.append("search",searchValue)
                 }
                if(paramPrice){
                    paramsv.append("pricehig",paramPrice)
                }
                if(paramCategory){
                    paramsv.append("category",paramCategory)
                }
                if(paramsAv){
                    paramsv.append("isAvalible",paramsAv)
                }
                try{
        
                    const getdata=await FETCHDATA.get(`/product/filter?${paramsv.toString()}`)
        
                  
                    setProductFilter(getdata?.data?.filterProduct)
        
        
                }catch(e){
                    console.log(e)
                }
    }

        async function fetchFitlteOpdationData(){
    
            try{
    
                const filter=await FETCHDATA.get(`/product/search?search=${searchValue}`)

                 setFilterOption(filter?.data?.filterOption)
    
            }catch(e){
                console.log(e)
            }
        }

    useEffect(()=>{
        fetchFitlteOpdationData()

    },[searchValue])

     useEffect(()=>{

        fetchsearchData()

    },[paramPrice,paramsAv,paramCategory,searchValue])

    return(
        <div className="w-full h-auto flex justify-center flex-col items-center py-5">
            <div className=" container border-1 p-2">
                <SearchBar/>

                <div className=" w-full mt-[50px]">
                   
                {searchValue && filterProduct.length > 0 ? (
                    <FilterProduct 
                     product={filterProduct}
                     filterOption={filterOption as FilterOption }
                    />
                 ):(
                    <RandamProduct/>

                 )}  

                </div>

            </div>
        </div>
    )
}