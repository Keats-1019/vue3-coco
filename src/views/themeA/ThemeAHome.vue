<template>
  <div class="shell" @mouseenter="stopPlay" @mouseleave="autoPlay">
    <ul class="images" :style="{ left: `-${index * 100}%` }">
      <!-- :style="{ 样式名: 样式值 }" -->
      <!-- :style  ===  v-bind:style -->
      <!-- eg:  <h2 :style="{ color: textColor, fontSize: size }">
    我是 Vue3 动态样式
  </h2> -->

      <li class="img"></li>
      <li class="img"></li>
      <li class="img"></li>
      <li class="img"></li>
      <li class="img"></li>
      <li class="img"></li>
    </ul>
    <ul class="min">
      <!-- v-for遍历小圆点 注意绑定key -->
      <li class="m" v-for="(item, i) in 6" :key="i" @click="spotClick(i)"></li>
    </ul>
    <div class="button">
      <div class="btn1" @click="btnLeftClick">&lt;</div>
      <div class="btn2" @click="btnRightClick">&gt;</div>
    </div>
  </div>
  <div class="content">
    <h1>鬼灭之刃</h1>
    <p>
      日本漫画家吾峠呼世晴创作的少年漫画，讲述少年炭治郎为拯救变成鬼的妹妹祢豆子而加入鬼杀队，与恶鬼战斗的冒险故事。
    </p>
    <h4>主线剧情</h4>
    <p>
      悲剧开端：主人公灶门炭治郎是山间卖炭少年，家人被鬼袭击，母亲与弟妹惨死，妹妹祢豆子被注入鬼血变成鬼。炭治郎在猎鬼人富冈义勇的指引下，立志成为鬼杀队成员，拯救妹妹并讨伐无惨。
      修行与成长：炭治郎拜师水柱鳞泷左近次，学习“水之呼吸”剑术，并通过藤袭山的鬼杀队入队试炼，正式成为鬼杀队一员。执行任务中，他结识了伙伴我妻善逸（雷之呼吸）和嘴平伊之助（兽之呼吸），三人成为生死之交。
    </p>
    <div class="middle">
      <div class="m-left">
        <h4>基本信息</h4>
        <p>
          由吾峠呼世晴创作，于2016年2月15日至2020年5月18日在《周刊少年Jump》连载，
          共205话，单行本共23卷，繁体中文版由东立出版社出版，简体中文版由浙江人民美术出版社出版，
          电子版在哔哩哔哩漫画、腾讯动漫、等平台发布。截至2025年7月，全球累计发行量已突破2.2亿册，
          成为史上增长最快的超级畅销作品之一。
        </p>
      </div>
      <div class="m-right">
        <h4>故事背景</h4>
        <p>
          故事发生在日本大正时期（约1912-1926年），描绘一个恶鬼横行、以人类为食的黑暗时代。
          所有鬼的源头是千年存活的“鬼王”鬼舞辻无惨，他通过注入血液将人类变为鬼，并寻找能克服阳光弱点的“青色彼岸花”，
          企图将世界变为鬼的乐园。人类为对抗恶鬼，组建了秘密组织鬼杀队，成员使用“呼吸法”与“日轮刀”与鬼战斗
        </p>
      </div>
    </div>
    <h4>类型与核心要素</h4>
    <p>
      作品类型为少年漫画、黑暗奇幻、战斗、冒险、和风怪谈，核心要素包括家人、羁绊、死亡与救赎、与绝望对抗的意志。
    </p>
    <h4>衍生作品与影响</h4>
    <p>
      衍生作品与影响
      《鬼灭之刃》被改编为动画、电影、小说、游戏、舞台剧等多种形式。动画由ufotable制作，于2019年4月6日首播。作品不仅在销量上创下多项纪录，还形成庞大的产业链，整体经济规模已突破1万亿日元，单年经济效应超过2000亿日元，被誉为现代“国民级IP”。
    </p>
  </div>
  <div class="zhu">
    <ul>
      <li>炎</li>
      <li>风</li>
      <li>虫</li>
      <li>蛇</li>
      <li>恋</li>
      <li>水</li>
      <li>音</li>
      <li>霞</li>
      <li>岩</li>
    </ul>
  </div>
  <div class="box">
    <ul>
      <li class="item"></li>
      <li class="item"></li>
      <li class="item"></li>
      <li class="item"></li>
      <li class="item"></li>
      <li class="item"></li>
      <li class="item"></li>
      <li class="item"></li>
      <li class="item"></li>
    </ul>
  </div>
</template>
<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'
// 挂在和清除（销毁）生命周期的知识点
// 变量换成响应式的 ref（记得。value和import引入）/reative
const index = ref(0)
// 1. 修复：显式声明 timer 的类型
const timer = ref<number | null>(null)
// 用来保存 setInterval 返回的 ID，方便暂停 / 清除。
function btnRightClick() {
  index.value++
}
function btnLeftClick() {
  index.value--
}
function spotClick(i: number) {
  // function handleDotClick(i) 显示参数“i”隐式具有“any”类型。给他定义类型
  // 显式写 any 也能解决，但等于放弃了类型检查，但是省事啊哈哈
  index.value = i
}
// 离开图片在自动播放
const autoPlay = () => {
  timer.value = setInterval(() => {
    // timer.value = setInterval(() => {
    // 报错信息：不能将类型“number”分配给类型“null”
    // 因为定时器返回值是数字我们定义的是null
    index.value++
    if (index.value >= 6) {
      index.value = 0
    }
  }, 2000)
}
// 悬停停止播放
const stopPlay = () => {
  if (timer.value !== null) {
    clearInterval(timer.value)
    timer.value = null
  }
}
onMounted(() => autoPlay()) // 打开页面就自动播
onUnmounted(() => stopPlay()) // 离开页面清空定时器
</script>
<style scoped>
* {
  margin: 0;
  padding: 0;
}

.shell {
  height: 500px;
  width: 950px;
  position: relative;
  margin: 0 auto;
  top: 50px;
  border-radius: 30px;
  background-color: #010000d3;
  box-shadow: 0 0 10px #ac0505;
  overflow: hidden;
}

.images {
  height: 100%;
  width: 600%;
  display: flex;
  position: absolute;
  left: 0;
  transition: 0.2s;
}

.img {
  width: 100%;
  border-radius: 30px;
  background-size: cover;
}

.img:nth-child(1) {
  background-image: url(./images/hezhao2.jpg);
}

.img:nth-child(2) {
  background-image: url(./images/合照2.jpeg);
}

.img:nth-child(3) {
  background-image: url(./images/hezhao3.jpg);
}

.img:nth-child(4) {
  background-image: url(./images/hezhao5.jpg);
}

.img:nth-child(5) {
  background-image: url(./images/合照.png);
}

.img:nth-child(6) {
  background-image: url(./images/hezhao.jpg);
}

.min {
  display: flex;
  justify-content: space-evenly;
  position: absolute;
  bottom: 40px;
  width: 30%;
  z-index: 999;
  left: 50%;
  transform: translateX(-50%);
  list-style: none;
}

.m {
  width: 15px;
  height: 15px;
  background-color: #fff;
  border-radius: 50%;
  cursor: pointer;
  /* 手型指针（就是你平时把鼠标放到链接、按钮上时，会变成的那个小手图标 */
  border: solid #3a0101c2;
  background-color: rgb(147, 50, 50);
}

.m:hover {
  background-color: #ce3d45;
  transition: all 0.2s;
}

.button {
  width: 100%;
  height: 100%;
  position: absolute;
  display: flex;
  justify-content: space-between;
  border-radius: 30px;
  user-select: none;
  /* 无法被鼠标拖动选中、也无法复制 */
}

.btn1,
.btn2 {
  font-size: 50px;
  background-color: rgba(39, 6, 6, 0.39);
  padding: 0 20px;
  color: rgb(161, 53, 53);
  line-height: 500px;
}

.btn1:hover,
.btn2:hover {
  color: #e4373f;
  transition: all 0.2s;
}

.content {
  height: 1000px;
  width: 1000px;
  position: relative;
  margin: 0 auto;
  top: 70px;
  border-radius: 30px;
  overflow: hidden;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
}

.content h1 {
  font-size: 50px;
  font-weight: 500;
  color: #f5e6e6a2;
  font-family: 'kai';
  text-shadow: 0 0 10px #e80e0e;
  text-align: center;
  line-height: 70px;
}

.content h4 {
  font-size: 30px;
  font-weight: 300;
  color: #efecec9e;
  font-family: 'kai';
  text-shadow: 0 0 10px #db0a0ad0;
  margin: 0 auto;
  line-height: 50px;
  line-height: 40px;
}

.content p {
  font-size: 18px;
  color: #efe9e998;
  margin: 0 auto;
  line-height: 30px;
  text-shadow: 0 0 10px #5e0202af;
  line-height: 40px;
}

.middle {
  display: flex;
  justify-content: space-evenly;
  margin: 0 auto;
  height: 300px;
  width: 1000px;
}

.middle .m-left {
  width: 480px;
  display: flex;
  justify-content: space-around;
}

.middle .m-right {
  width: 480px;
  display: flex;
  justify-content: space-around;
}

.middle .m-left h4 {
  margin-right: 20px;
}

.middle .m-left p {
  margin-right: 20px;
}

.middle .m-right h4 {
  margin-right: 20px;
}

.middle .m-right p {
  margin-right: 20px;
}

.box {
  width: 1000px;
  height: 400px;
  position: relative;
  margin: 0 auto;
  top: 180px;
  border-radius: 20px;
  overflow: hidden;
  text-align: center;
  box-shadow: 0 0 15px #690404c3;
}

.box ul {
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
  grid-template-rows: 400px;
  grid-gap: 5px;
  display: grid;
  list-style: none;
  box-shadow: 0 0 15px #690404c3;
}

.box .item {
  background-image: url(./images/dage.jpg);
  background-size: cover;
  border-radius: 20px;
  box-shadow: 0 0 15px #690404c3;
}

.box ul:has(.item:nth-child(1):hover) {
  grid-template-columns: 3fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
  transition: all 1s;
  box-shadow: 0 0 15px #5f0303c3;
}

.box ul:has(.item:nth-child(2):hover) {
  grid-template-columns: 1fr 3fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
  transition: all 1s;
  box-shadow: 0 0 15px #5f0303c3;
}

.box ul:has(.item:nth-child(3):hover) {
  grid-template-columns: 1fr 1fr 3fr 1fr 1fr 1fr 1fr 1fr 1fr;
  transition: all 1s;
  box-shadow: 0 0 15px #5f0303c3;
}

.box ul:has(.item:nth-child(4):hover) {
  grid-template-columns: 1fr 1fr 1fr 3fr 1fr 1fr 1fr 1fr 1fr;
  transition: all 1s;
  box-shadow: 0 0 15px #5f0303c3;
}

.box ul:has(.item:nth-child(5):hover) {
  grid-template-columns: 1fr 1fr 1fr 1fr 3fr 1fr 1fr 1fr 1fr;
  transition: all 1s;
  box-shadow: 0 0 15px #5f0303c3;
}

.box ul:has(.item:nth-child(6):hover) {
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr 3fr 1fr 1fr 1fr;
  transition: all 1s;
  box-shadow: 0 0 15px #5f0303c3;
}

.box ul:has(.item:nth-child(7):hover) {
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 3fr 1fr 1fr;
  transition: all 1s;
  box-shadow: 0 0 15px #5f0303c3;
}

.box ul:has(.item:nth-child(8):hover) {
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 3fr 1fr;
  transition: all 1s;
  box-shadow: 0 0 15px #5f0303c3;
}

.box ul:has(.item:nth-child(9):hover) {
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 3fr;
  transition: all 1s;
  box-shadow: 0 0 15px #950e0ea8;
}

.box .item:nth-child(2) {
  background-image: url(./images/fengzhu.jpg);
  background-size: cover;
  box-shadow: 0 0 15px #680303b6;
}

.box .item:nth-child(3) {
  background-image: url(./images/dieren.jpg);
  background-size: cover;
  box-shadow: 0 0 15px #680303b6;
}

.box .item:nth-child(4) {
  background-image: url(./images/shezhu2.jpg);
  background-size: cover;
  box-shadow: 0 0 15px #680303b6;
}

.box .item:nth-child(5) {
  background-image: url(./images/lianzhu.jpg);
  background-size: cover;
  box-shadow: 0 0 15px #8a0606a8;
}

.box .item:nth-child(6) {
  background-image: url(./images/yiyong2.jpg);
  background-size: cover;
  box-shadow: 0 0 15px #600404a8;
}

.box .item:nth-child(7) {
  background-image: url(./images/yinzhu.jpg);
  background-size: cover;
  box-shadow: 0 0 15px #600404a8;
}

.box .item:nth-child(8) {
  background-image: url(./images/shitou.jpg);
  background-size: cover;
  box-shadow: 0 0 15px #600404a8;
}

.box .item:last-child {
  background-image: url(./images/beiming.jpg);
  background-size: cover;
  box-shadow: 0 0 15px #600404a8;
}

.zhu {
  width: 900px;
  height: 40px;
  position: relative;
  top: 120px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
}

.zhu ul {
  width: 900px;
  height: 40px;
  font-size: 40px;
  font-weight: 500;
  color: #efecec9e;
  font-family: 'kai';
  list-style: none;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
  gap: 50px;
}

.zhu ul li {
  line-height: 40px;
  display: inline;
}

.zhu ul :first-child {
  color: #ae0000d0;
  text-shadow: 0 0 10px #ae0000d0;
}

.zhu ul :nth-child(2) {
  color: #3d8300d0;
  text-shadow: 0 0 10px #ae0000d0;
}

.zhu ul :nth-child(3) {
  color: #8201add0;
  text-shadow: 0 0 10px #ae0000d0;
}

.zhu ul :nth-child(4) {
  color: #0f002cd0;
  text-shadow: 0 0 10px #ae0000d0;
}

.zhu ul :nth-child(5) {
  color: #ff03a77e;
  text-shadow: 0 0 10px #ae0000d0;
}

.zhu ul :nth-child(6) {
  color: #0cbbebd0;
  text-shadow: 0 0 10px #ae0000d0;
}

.zhu ul :nth-child(7) {
  color: #38023dd0;
  text-shadow: 0 0 10px #ae0000d0;
}

.zhu ul :nth-child(8) {
  color: #1d577bd0;
  text-shadow: 0 0 10px #ae0000d0;
}

.zhu ul :nth-child(9) {
  color: #752d00d0;
  text-shadow: 0 0 10px #ae0000d0;
}

.slider1,
.slider2 {
  position: absolute;
  height: 70px;
  border-radius: 30px;
  transition: all 0.8s cubic-bezier(0.23, 0.67, 0.32, 1.05);
}
</style>
