<template>
  <div id="app">
   
    <router-view/>
  </div>
</template>

<style>
*{
  margin: 0;
  padding: 0;
}
#app{
  width: 100vm;
  height: 100vh;
  background-image: url(./assets/layout/container_bg.png);
  /* 设置背景图片尺寸 */
  background-size: 100% 100%;
}
</style>
