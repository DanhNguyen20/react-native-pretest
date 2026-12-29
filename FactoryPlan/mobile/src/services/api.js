import * as SecureStore from 'expo-secure-store';
let baseUrl='http://10.0.2.2:3000';
export const setBaseUrl=(url)=>{baseUrl=url.replace(/\/$/,'')};
export const getBaseUrl=()=>baseUrl;
export async function saveToken(token){await SecureStore.setItemAsync('fp_token',token)}
export async function getToken(){return SecureStore.getItemAsync('fp_token')}
export async function clearToken(){await SecureStore.deleteItemAsync('fp_token')}
export async function api(path,options={}){const token=await getToken();const response=await fetch(`${baseUrl}${path}`,{...options,headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{ } ),...(options.headers||{})}});const data=await response.json().catch(()=>({message:'Phản hồi máy chủ không hợp lệ.'}));if(!response.ok)throw new Error(data.message||`Lỗi ${response.status}`);return data}
