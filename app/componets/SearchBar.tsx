'use client'
import { ChangeEvent, FormEvent, useState } from "react";
import { FETCHDATA } from "../axiso/axiso";
import { useSearchParams ,useRouter} from "next/navigation";




export function SearchBar(){

    const [search,setSearch]=useState('')

    const searchParam=  useSearchParams()
    const router=useRouter()


    function onSeachHanhle(e:ChangeEvent<HTMLInputElement>){

        
    
          
        setSearch(e.target.value)

    }


    

    

    function submitHandle(e:FormEvent<HTMLFormElement>){
        e.preventDefault()

      

        router.push(`/?search=${search}`)
        

    }

    return(
        <div>
            <form action="" onSubmit={submitHandle}>
                <input type="text" onChange={onSeachHanhle}  className="border-1 border-[#797474]  rounded-[5px] p-2 w-[300px]" />
               {search &&  
                 <button   
                 className="px-5 ml-2 py-2 bg-green-600  cursor-pointer text-white rounded-[5px] font-bold " 
                 type="submit">
                    Search
                 </button>
                }
            </form>
        </div>
    )
}