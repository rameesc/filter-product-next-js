'use client'

import { useSearchParams,useRouter } from "next/navigation"



export function FilterItems({title,itmeValue}:{title:string,itmeValue:any[]}){

    const query=useSearchParams()
    const rounter=useRouter()

    function selectFilter(v:string){
       
        const params= new URLSearchParams(query.toString())
      

        if(query.get(title)==v.toString()){
            params.delete(title,v)
        }else{
              params.set(title,v)
        }

        rounter.push(`/?${params.toString()}`)

    }

    return(
        <div className="py-1 ">
            <p className="font-[600]">{title}</p>
                <div className="flex gap-2 flex-col">
                {itmeValue?.map((item,i)=>(
                    <span onClick={()=>selectFilter(item)} className={`${query.get(title)==item?.toString() ?'bg-red-400':'bg-[#9dc1c7]' } border-1 border-white px-2 rounded-[5px] cursor-pointer `} key={i}>
                        {title=="Avalible"? `${item?'avalible':"not-avalible"}`:item}</span>
                ))}
                </div>
        </div>
    )
}