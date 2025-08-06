<!-- html代码 -->
<template>
  <div >
    <!-- 标题 -->
    <div class="header">智慧城市大气监测平台</div>
    
    <!-- 主体 -->
    <div class="content">
      <!-- 内容区域 -->
       <!-- 上边2部分 -->
        <div class="top">
            <!-- 将上边分为左中右3部分 -->
             <div class="left">
                <div class="charts">
                    <Left1></Left1>
                </div>
               
                <div class="charts">
                    <Left2></Left2>
                </div>
             </div>
             <div class="center">
                <Map></Map>
             </div>
             <div class="right">
                <div class="charts">
                    <Right1></Right1>
                </div>
                <div class="charts">
                    <Right2></Right2>
                </div>
             </div>
        </div>
        <!-- 下边一部分 --> 
        <div class="bottom">
            <div class="charts">
                <Bottom1></Bottom1>
            </div>
            <div class="charts">
                <Bottom2></Bottom2>
            </div>
            <div class="charts">
                <Bottom3></Bottom3>
            </div>
            <div class="charts">
                <Bottom4></Bottom4>
            </div>
        </div>

    </div>
  </div>
</template>
<!-- js代码 -->
<script>
import Left1 from './components/Left1.vue';
import Left2 from './components/Left2.vue';
import Right1 from './components/Right1.vue';
import Right2 from './components/Right2.vue';
import Map from './components/Map.vue';
import Bottom1 from './components/Bottom1.vue'
import Bottom2 from './components/Bottom2.vue'
import Bottom3 from './components/Bottom3.vue'
import Bottom4 from './components/Bottom4.vue'


export default {
   components:{
     Left1,
    Left2,
    Right1,
    Right2,
    Map,
    Bottom1,
    Bottom2,
    Bottom3,
    Bottom4,
   }
}
</script>
<!-- css样式 -->
 <style lang="less" scoped>
 .header{
    // 头部样式
    height: 60px;
    background-image: url(../assets/layout/header.png);
    background-size: 100% 200px;
    text-align:center;
    color:white;
    font-size: 28px;
    font-family: "楷体";
    font-weight: bold;
    line-height: 50px;
 }
//  主体样式
.content{
    height:calc(100vh - 60px);
    // background-color: red;
    //给父元素设置弹性盒
    display: flex;
    // 更改为垂直方向
    flex-direction: column;
    .top{
        flex: 2;
        // background-color: pink;
        // 将top设置为弹性盒
        display: flex;
        .left,.right{
            flex: 1;
            // background-color: blue;
            display: flex;
            flex-direction: column;
            //直接父元素
            &>div{
                flex: 1;
            }
        }
        .center{
            flex: 2;
            
            background-image: url(../assets/layout/chart_center_box_bg.png);
            background-size:  100% 100%;
            margin: 5px;
        }
    }
    .bottom{
        flex: 1;
        // background-color: orange;
        display: flex;
        &>div{
            flex: 1;
        }

    }
    .charts{
        background-image: url(../assets/layout/chart_box_bg.png);
        background-size: 100% 100%;
        margin: 5px;
        padding: 10px 5px 5px 10px;
        
        color: white;
    }
}
</style>