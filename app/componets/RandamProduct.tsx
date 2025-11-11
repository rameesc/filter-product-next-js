'use client'

import axios from "axios"
import { useEffect, useState } from "react"
import { FETCHDATA } from "../axiso/axiso"
import { ProductCart } from "./ProductCart"
import { ProductType } from "../type/type"


export function RandamProduct(){

    const [dataProduct,setDateProduct]=useState([])


    console.log(dataProduct)


     async function fetchData(){

        try{
            const value=await FETCHDATA.get('/product?page=1')

           setDateProduct(value?.data?.product)



        }catch(e){
            console.log(e)
        }

     }

    useEffect(()=>{

        fetchData()

    },[])
    return(
        <div className="flex  flex-wrap gap-3">
           {dataProduct?.map((item:ProductType,i)=>(
            <ProductCart
             key={i}
             title={item?.title}
             avalible={item?.avalible}
             category={item?.category}
             price={item?.price}


            />
           ))}
        </div>
    )
}