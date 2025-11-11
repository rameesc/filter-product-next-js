import { ProductType } from "../type/type";



export  function ProductCart({title,avalible,category,price}:ProductType){

    return(
        <div className="border-1  rounded-[5px] bg-black text-white w-[220px] p-2">
            <div className="w-[200px] rounded-[10px] h-[200px] bg-blue-400"></div>
            <div className="p-2">
                <span className="bg-gray-700 px-2 rounded-[5px] text-white">{category}</span>
                <p>{title}</p>
                <p>Price : {price}</p>
                <p>{avalible ? 'Avalible':"Not avalible"}</p>

            </div>
            
        </div>
    )
}