/**
 * 函数作用封装 可复用
 */
// function 函数名(形参){
    // 函数体
// }
// 函数名(实际参数);12
// function add(a,b){
    // console.log(a+b);
    // arguments 保存实际参数列表对象
    // console.log(arguments[5]);
    // return a+b;
// }
// add(10,20,50,60,70,80);
// add(30,40);
// 箭头函数
let add = (a,b)=>{
    console.log(a+b);
}
add(10,20);