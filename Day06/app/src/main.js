import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

//引入组件
import Title from './pages/components/Title.vue';
Vue.config.productionTip = false

// 组件全局注册
Vue.component('Title',Title);

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
