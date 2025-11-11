

export type ProductType={
    _id?:string,
    tags?:string[]
    title:string,
    avalible:boolean,
    category:string,
    price:number,
    createdAt?: string,
	updatedAt?: string,
		
}
export type FilterOption={
    price:number[],
    category:string[],
    avalible:boolean[],
    title:string[]
}