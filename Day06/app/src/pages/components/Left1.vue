<template>
    <div>
        <!-- 使用组件 -->
        <Title :title="title"></Title>
        <!-- 1.提供折线图表容器 ref 模板引用 类似于id -->
        <div ref="left1" style="height: 150px;"></div>
    </div>
</template>
<script>
//2.引入折线图表函数

import { Line } from '@antv/g2plot';
import { get } from '@/utils/request';
//引入moment 处理时间
import moment from 'moment';
export default {
    // 存放vue变量
    data() {
        return {
            title: "实时温度曲线",
            // 存放温度数据的数组1
            tempData: []
        }
    },
    methods: {
        // 封装一个加载图标的方法
        loadLine() {


            const line = new Line(this.$refs.left1, {
                data: this.tempData,
                xField: 'insert_time',
                yField: 'temperature',
                //配置x轴字段
                xAxis: {
                    label: {
                        // 逆时针旋转-45°
                        rotate: -45,
                        style: {
                            fill: 'white'
                        }
                    }
                },
                // 配置Y轴字段
                yAxis: {
                    label: {

                        style: {
                            fill: 'white'
                        }
                    }
                },
                // 文本
                label: {
                    style: {
                        fill: "white"
                    }
                },
                // 动画
                animation: {
                    appear: {
                        animation: 'wave-in',
                        duration: 5000,
                    },
                },
                point: {
                    size: 5,
                    shape: 'diamond',
                    style: {
                        fill: 'white',
                        stroke: '#5B8FF9',
                        lineWidth: 2,
                    },

                },
                tooltip: {
                    showMarkers: false,
                    domStyles: {
                        "g2-tooltip": {
                            background: "#147",
                            color: "white",
                            fontSize: "20px"
                        }
                    } // 添加逗号分隔属性
                    // 如果后续还有其他配置项，这里也需要逗号
                },
                state: {
                    active: {
                        style: {
                            shadowBlur: 4,
                            stroke: '#000',
                            fill: 'red',
                        },
                    },
                },
                interactions: [{ type: 'marker-active' }],
            });

            line.render();

        },
        async getTempData() {
            let res = await get('/dashboard/pageQueryTodayData', { page: 1, pageSize: 100 });
            console.log(res, '获取响应');
            // 声明一个临时数组存放处理好的数据
            let temp = [];
            //将后端获取数据设置给tempData
            res.data.list.forEach((item, index, arr) => {
                // 因为Y轴刻度混乱
                arr[0].temperature = 15.4;
                item.insert_time = moment(item.insert_time).format('HH:mm');
                //  处理数据每个十条取一条
                if (index % 10 == 0) {
                    temp.push(arr[index])
                }
            });

            this.tempData = temp;
        }
    },


    // 生命周期 vue实列与模板绑定完成 此时可以获取dom元素
    async mounted() {
        // 隐式创建微任务
        await this.getTempData();
        this.loadLine();
    },
}
</script>
<style scoped></style>