/**
 * object 对象
 * 创建；1.直接字面量{}
 */
var obj ={
    name:"terry",
    age:20,
    gender:'male',
    sayName(){
        console.log('方法')
    }
};
// Response
// {
    // code,
    // data:[],
    // Message:'请求失败'，
    // timeStamp:123849
// }
//访问i对象中的属性 点访问法 中括号访问法
console.log(obj.name);
console.obj(obj['age']);
//新增/修改属性
obj['name'] ='larry';
obj.weight = '20kg';
console.log(obj);
// 删除对象中的属性
delete obj.age;
console.log(obj)
//遍历对象属性
for(let key in obj){
    console.log(key)
}