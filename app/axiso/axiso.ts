import axios from "axios"


const BASEURL='http://localhost:4000/api' //back end
// const BASEURL='https://dummyjson.com' //back end


export const FETCHDATA=axios.create({
    baseURL:BASEURL
})