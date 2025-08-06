// 请求配置相关 
import axios from "axios";
// 创建请求实例 
const service = axios.create({
    // 请求基础路径
    baseURL:'http://106.14.227.138:7001',
    timeout:10000
});
// 设置响应拦截器
service.interceptors.response.use((response)=>{
    // 只返回后端接口返回的数据  response对象axios封装 
    return response.data
},(error)=>{
    // 如果响应失败返回失败promise实例
    return Promise.reject(error)
})
//等同于 service.interceptors.response.use(response=>response.data,error=>Promise.reject(error))

// 封装get请求  导出get请求
export function get(url,params){
    return service.get(url,{
        params
    })
}