<template>
        <div>
                <Title :title="title"></Title>
                <div ref="left2" style="height: 150px;"></div>
        </div>
</template>
<script>
import { Pie } from '@antv/g2plot';
import { get } from '@/utils/request';
export default {
        data() {
                return {
                        title: '设备状态分布',
                        //粗暴放射必备数据数组
                        empData:[]
                }
        },
        methods: {
                loadPie() {
                       

                        const piePlot = new Pie(this.$refs.left2, {
                                appendPadding: 10,
                                data:this.empData,
                                angleField: 'value',
                                colorField: 'type',
                                color: ({ type }) => {
                                        if (type === '在线') {
                                                return 'cyan';
                                        }
                                        return 'pink';
                                },
                                radius: 0.8,
                                label: {
                                        type: 'outer',
                                        content: '{name} {value}个',
                                        style: {
                                                fill: 'white'
                                        }
                                },
                                // 设置图例
                                legend: {
                                        position: 'right',
                                        itenName: {
                                                style: {
                                                        fill: 'white'
                                                }
                                        }
                                },
                                interactions: [{ type: 'pie-legend-active' }, { type: 'element-active' }],
                        });

                        piePlot.render();
                },
                async getEmpData() {
                        let res = await get('/dashboard/queryDeviceOnlineNumber');
                        console.log(res,'11111');
                        this.empData = res.data;
                }
        },
        async mounted() {
                await this.getEmpData();
                // 封装一个加载拼图函数（这里应该是“调用”加载拼图的方法）
                //将后端获取设别数据设置给empData
                this.loadPie(); // 正确：调用方法，加括号和分号
        },

}
</script>
<style scoped></style>