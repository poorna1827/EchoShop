import axios, { AxiosError, AxiosResponse } from "axios";
import { toast } from "react-toastify";
import { router } from "../router/Routes";
import { PaginatedResponse } from "../models/pagination";
import { store } from "../store/configureStore";



//  // if (process.env.NODE_ENV === 'production') {

 
//      axios.defaults.baseURL = "";
//  //   }

const REACT_APP_PRODUCT_LIST='https://productmicroservice.azurewebsites.net/api/rest/v1/products'
const REACT_APP_PRODUCT_DETAILS='https://productmicroservice.azurewebsites.net/api/rest/v1/'
const REACT_APP_PRODUCT_FETCHFILTERS='https://productmicroservice.azurewebsites.net/api/rest/v1/filters'
const REACT_APP_PRODUCT_REGISTER='https://productmicroservice.azurewebsites.net/api/rest/v1/product/register'
const REACT_APP_PRODUCT_UPDATE='https://productmicroservice.azurewebsites.net/api/rest/v1/product/update/'
const REACT_APP_PRODUCT_DELETE='https://productmicroservice.azurewebsites.net/api/rest/v1/product/delete/'


const REACT_APP_BASKET_GET= 'https://cartmicroservice.azurewebsites.net/api/rest/v1/cart/items'
const REACT_APP_BASKET_ADDITEM= 'https://cartmicroservice.azurewebsites.net/api/rest/v1/cart/add'
const REACT_APP_BASKET_REMOVEITEM= 'https://cartmicroservice.azurewebsites.net/api/rest/v1/cart/delete/'
const REACT_APP_BASKET_REDUCEQUANTITY= 'https://cartmicroservice.azurewebsites.net/api/rest/v1/cart/reduce/'
const REACT_APP_BASKET_CLEARCART= 'https://cartmicroservice.azurewebsites.net/api/rest/v1/cart/clearAll'


const REACT_APP_ACCOUNT_LOGIN= 'https://identitymicroservicee.azurewebsites.net/api/rest/v1/user/login'
const REACT_APP_ACCOUNT_AdminLOGIN= 'https://identitymicroservicee.azurewebsites.net/api/rest/v1/admin/login'
const REACT_APP_ACCOUNT_REGISTER= 'https://identitymicroservicee.azurewebsites.net/api/rest/v1/user/register'
const REACT_APP_ACCOUNT_CURRENTUSER= 'https://identitymicroservicee.azurewebsites.net/api/rest/v1/user/currentuser'

const REACT_APP_ORDERS_LIST= 'https://ordermicroservicee.azurewebsites.net/api/rest/v1/order/items'
const REACT_APP_ORDERS_CREATE= 'https://ordermicroservicee.azurewebsites.net/api/rest/v1/order/product'
const REACT_APP_GET_ALL_ORDERS= 'https://ordermicroservicee.azurewebsites.net/api/rest/v1/order/all'
const REACT_APP_GET_ALL_ORDERS_ByOrderId= 'https://ordermicroservicee.azurewebsites.net/api/rest/v1/order/products/'
const REACT_APP_UPDATE_ORDERS= 'https://ordermicroservicee.azurewebsites.net/api/rest/v1/order/status/'

const responseBody = (response: AxiosResponse) => response.data;

axios.interceptors.request.use(config => {
    const token = store.getState().account.user?.token;
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
})

axios.interceptors.response.use(response => {
    const pagination = response.headers['pagination'];
    if(pagination){
        response.data = new PaginatedResponse(response.data,JSON.parse(pagination));
        return response;
    }
    return response
}, (error: AxiosError) => {
    const {data, status} = error.response as AxiosResponse;
    switch (status) {
        case 400:
            if (data.errors) {
                toast.error(data.title || '400 bad request');
                const modelStateErrors: string[] = [];
                for (const key in data.errors) {
                    if (data.errors[key]) {
                        modelStateErrors.push(data.errors[key])
                    }
                }
                throw modelStateErrors.flat();
            }
            
            break;
        case 401:
            toast.error(data.title || 'Unauthorised');
            break;
        case 403:
            toast.error('This Action is Allowed-Forbidden')
            break;

        case 500:
            router.navigate('/server-error', {state: {error: data}});
            break;
        default:
            break;
    }

    return Promise.reject(error.response);
})


const requests = {
    get: (url: string, params?: URLSearchParams) => axios.get(url,{params}).then(responseBody),
    post: (url: string, body: {}) => axios.post(url, body).then(responseBody),
    put: (url: string, body: {}) => axios.put(url, body).then(responseBody),
    del: (url: string) => axios.delete(url).then(responseBody),


}


const Catalog = {
    list: (params: URLSearchParams) => requests.get(REACT_APP_PRODUCT_LIST || "",params),
    details: (id: string) => requests.get(REACT_APP_PRODUCT_DETAILS+id || ""),
    fetchFilters: () => requests.get(REACT_APP_PRODUCT_FETCHFILTERS || "")
}
const Admin = {
    createProduct: (product: any) => requests.post(REACT_APP_PRODUCT_REGISTER || "", product),
    updateProduct: (product: any) => requests.put(REACT_APP_PRODUCT_UPDATE+product.pId || "", product),
    deleteProduct: (id: string) => requests.del(REACT_APP_PRODUCT_DELETE + id || "")
}

const Basket = {
    get: () => requests.get(REACT_APP_BASKET_GET || ""),
    addItem: (productId: string) => requests.post(REACT_APP_BASKET_ADDITEM || "", {pId : productId}),
    removeItem: (cartId: string) => requests.del(REACT_APP_BASKET_REMOVEITEM + cartId || ""),
    reduceQuantity: (cartId: string) => requests.del(REACT_APP_BASKET_REDUCEQUANTITY + cartId || ""),
    clearCart: () => requests.del(REACT_APP_BASKET_CLEARCART || "")
}

const Account = {
    login: (values: any) => requests.post(REACT_APP_ACCOUNT_LOGIN || "", values),
    adminlogin: (values: any) => requests.post(REACT_APP_ACCOUNT_AdminLOGIN || "", values),
    register: (values: any) => requests.post(REACT_APP_ACCOUNT_REGISTER || "", values),
    currentUser: () => requests.get(REACT_APP_ACCOUNT_CURRENTUSER || "")
}

const Orders = {
    list : () => requests.get(REACT_APP_ORDERS_LIST  || ""),
    create: (values: any) => requests.post(REACT_APP_ORDERS_CREATE  || "", values),
    getAllOrders: () => requests.get(REACT_APP_GET_ALL_ORDERS  || ""),
    getProductsByOrderId: (id:string ) => requests.get(REACT_APP_GET_ALL_ORDERS_ByOrderId +id  || ""),
    updateOrder: (id:string , values: any)  => requests.put(REACT_APP_UPDATE_ORDERS+id  || "", values),
}


const agent ={
    Catalog,
    Basket,
    Account,
    Orders,
    Admin
}

export default agent;