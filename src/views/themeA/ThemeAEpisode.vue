<template>
  <div class="a">
    <div class="b" :style="{ backgroundImage: `url(${currentImage})` }"></div>
    <div class="c">
      <!-- <div class="d dd"><img src="/images/1.jpg" alt="" /></div>
      <div class="d"><img src="/images/2.jpg" alt="" /></div>
      <div class="d"><img src="/images/3.jpg" alt="" /></div>
      <div class="d"><img src="/images/4.jpg" alt="" /></div>
      <div class="d"><img src="/images/5.jpg" alt="" /></div>
      <div class="d"><img src="/images/6.jpg" alt="" /></div> -->
      <div
        v-for="(img, idx) in imageList"
        :key="idx"
        class="d"
        :class="{ dd: activeIndex === idx }"
        @mouseenter="handleThumbMouseEnter(idx)"
      >
        <!-- 索引等于idx显示dd样式 -->
        <img :src="img" alt="" />
      </div>
    </div>
  </div>
  <div class="nr2h">
    <h1>—— 剧集介绍 ——</h1>
  </div>
  <div class="nr2">
    <div class="nr2-1">
      <img src="/images/1.jpg" alt="" />
      <h1>立志篇</h1>
      <p>
        讲述了在大正时期，一个吃人恶鬼横行的世界里，主人公炭治郎因家人被鬼杀害，妹妹祢豆子变成鬼，
        而在义勇的指引下加入鬼猎人组织“鬼杀队”。为了找回人类的妹妹、讨伐杀害家人的恶鬼以及斩断悲伤的连锁，与伙伴们一同战斗。
      </p>
    </div>
    <div class="nr2-1">
      <img src="/images/2.jpg" alt="" />
      <h1>无限列车篇</h1>
      <p>
        讲述是炭治郎等人以及炎柱炼狱杏寿郎和下弦之一魇梦&上弦之三猗窝座的战斗.
        由于下弦之一魇梦已经和火车融为一体,
        炭治郎、善逸和伊之助以及炎柱炼狱杏寿郎必须面对火车本身的鬼！
        炎柱炼狱杏寿郎在和上弦之三猗窝座的激烈战斗中不幸牺牲.
      </p>
    </div>
    <div class="nr2-1">
      <img src="/images/3.jpg" alt="" />
      <h1>游郭篇</h1>
      <p>
        讲述炭治郎一行人在吉原游郭调查上弦之鬼堕姬的故事，展开激烈战斗与救援行动。
        故事承接《无限列车篇》，围绕炎柱炼狱杏寿郎战死后的剧情展开，炭治郎、祢豆子、善逸和伊之助经过四个月的休养与训练后，再次执行任务。
      </p>
    </div>
  </div>
  <div class="navright">
    <div class="nr1item">
      <img src="/images/4.jpg" alt="" />
      <div class="nr1item-content">
        <h1 class="nr1item-title">锻刀村篇</h1>
        <p class="nr1item-p">
          《鬼灭之刃》系列的第三季，讲述了炭治郎在锻刀村的冒险故事，首播于2023年4月9日。 剧情概述,
          改编自吾峠呼世晴创作的同名漫画，主要围绕主角炭治郎前往锻刀村以修复他的日轮刀展开。
          在锻刀村，炭治郎遇到了恋柱甘露寺蜜璃和霞柱时透无一郎，并与上弦之四和上弦之五展开激烈的战斗。
          故事中，炭治郎不仅要面对强大的敌人，还要通过训练人偶来提升自己的实力，最终获得一把三百年前的宝刀进行翻新
        </p>
      </div>
    </div>
    <div class="nr1item">
      <img src="/images/5.jpg" alt="" />
      <div class="nr1item-content">
        <h1 class="nr1item-title">柱练篇</h1>
        <p class="nr1item-p">
          《鬼灭之刃柱训练篇》主要讲述了鬼杀队的九位柱在面对即将到来的与鬼舞辻无惨的决战前进行的集训。
          故事围绕炭治郎与各位柱的互动展开，展现了他们各自的信念与成长。主要角色包括岩柱悲鸣屿行冥、炎柱炼狱杏寿郎、霞柱时透无一郎等。
          改编自吾峠呼世晴创作的漫画系列《鬼灭之刃》的第十五卷至第十六卷（第128话至第139话）的故事。
        </p>
      </div>
    </div>
    <div class="nr1item">
      <img src="/images/6.jpg" alt="" />
      <div class="nr1item-content">
        <h1 class="nr1item-title">无限城篇</h1>
        <p class="nr1item-p">
          根据吾峠呼世晴的漫画改编的剧场版动画，分为三章，于2025年7月18日在日本上映，讲述了炭治郎与鬼杀队成员们与鬼王无惨的最终决战。
          故事背景，承接了前作柱训练篇的剧情，主要围绕炭治郎、善逸、伊之助等鬼杀队成员与鬼王无惨的对抗展开。
          在这一篇章中，炭治郎和他的伙伴们被传送到无惨的基地“无限城”，面临着与众多恶鬼的激烈战斗。
        </p>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'

// 图片列表（6张）
const imageList = ref([
  '/images/1.jpg',
  '/images/2.jpg',
  '/images/3.jpg',
  '/images/4.jpg',
  '/images/5.jpg',
  '/images/6.jpg',
])

// 右边小图片
const activeIndex = ref(0)

// 当前大图展示的图片的索引对应小兔索引
const currentImage = computed(() => imageList.value[activeIndex.value])
let timer: ReturnType<typeof setInterval> | null = null
// ReturnType<typeof setInterval> 实际上就是 number 类型。 ts用法

// 停止自动轮播
const stopAutoPlay = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

// 启动自动轮播
const startAutoPlay = () => {
  stopAutoPlay()
  timer = setInterval(() => {
    // 索引循环递增
    let nextIndex = activeIndex.value + 1
    if (nextIndex >= imageList.value.length) {
      nextIndex = 0
    }
    activeIndex.value = nextIndex
  }, 1500) // 1.5秒切换
}

// 更新当前展示的图片（通过索引）
const updateSlide = (index: number) => {
  activeIndex.value = index
}

// 鼠标进去 定时器关闭 手动更新图
const handleThumbMouseEnter = (index: number) => {
  stopAutoPlay()
  updateSlide(index)
  startAutoPlay()
}
// 挂载!!!关闭（切记）定时器
onMounted(() => {
  startAutoPlay()
})

onUnmounted(() => {
  stopAutoPlay()
})
</script>
<style scoped>
.a {
  width: 1000px;
  position: relative;
  display: flex;
  justify-content: space-evenly;
  top: 50px;
  margin: 0 auto;
}

.b {
  width: 700px;
  height: 800px;
  transition: all 0.5s;
  background-size: cover;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 0 10px #ac0505;
  background-image: url(/images/6.jpg);
}

.c {
  width: 200px;
  height: 800px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.d {
  position: relative;
  width: 200px;
  height: 100px;
  right: o;
  transition: 0.5s;
  overflow: hidden;
  border-radius: 20px;
  box-shadow: 0 0 10px #ac0505;
}

.d img {
  position: absolute;
  width: 200px;
  transform: translateX(0, -50px);
  transition: 0.5s;
  right: 0;
  border-radius: 20px;
}

.d.dd {
  opacity: 0;
  right: 200px;
}

.d:hover img {
  opacity: 0;
  right: 200px;
}

.nr2 {
  width: 1200px;
  height: 500px;
  top: 60px;
  margin: 0 auto;
  position: relative;
  display: flex;
  justify-content: space-evenly;
}

.nr2h {
  width: 1000px;
  height: 70px;
  word-wrap: break-word;
  text-align: center;
  top: 60px;
  margin: 0 auto;
  position: relative;
}

@keyframes jieshao {
  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
}

.nr2h h1 {
  font-size: 35px;
  font-family: 'kai';
  color: #ff0000;
  text-shadow: 0 0 15px #b30707;
  font-weight: 300;
  margin-top: 10px;
  animation: jieshao 1s linear;
}

.nr2-1 {
  width: 280px;
  height: 500px;
  background-color: #f4dada34;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 0 10px #a30505b3;
  text-align: center;
}

.nr2-1:hover {
  transform: scale(1.1);
  transition: all 0.5s;
  box-shadow: 0 0 10px #8e0505d0;
}

.nr2-1 img {
  width: 280px;
  height: 280px;
  border-radius: 20px;
}

.nr2-1 h1 {
  font-size: 25px;
  line-height: 35px;
  font-family: 'kai';
  color: #efd5d5b1;
  text-shadow: 0 0 10px #720303;
  height: 35px;
  font-weight: 300;
  text-align: center;
}

.nr2-1 p {
  font-size: 16px;
  line-height: 25px;
  margin-right: 5px;
  margin-left: 5px;
  height: 150px;
  color: rgba(249, 231, 231, 0.518);
  text-shadow: 0 0 5px #2e0202e8;
}

.navright {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  height: 700px;
  width: 950px;
  position: relative;
  top: 80px;
  margin: 0 auto;
}

.nr1item {
  height: 200px;
  width: 950px;
  background-color: #e7dbdb3b;
  border-radius: 10px;
  background-color: #ecd9d946;
  border-radius: 10px;
  display: flex;
  box-shadow: 0 0 15px #810101d6;
}

.nr1item:hover {
  transform: scale(1.1);
  box-shadow: 0 0 15px #920707;
  z-index: 1;
  transition: all 0.5s;
}

.n1td1 a {
  color: rgba(234, 230, 230, 0.5);
}

.navright:hover .nr1item:not(:hover) {
  transform: perspective(500px) scale(0.9) rotateX(-6deg);
  transition: all 0.5s;
}

.navright .nr1item:hover ~ .nr1item {
  transform: perspective(500px) scale(0.9) rotateX(6deg);
  transition: all 0.5s;
}

.nr1item img {
  width: 200px;
  height: 200px;
  border-radius: 5px;
}

.nr1item-content {
  margin-left: 30px;
  margin-top: 20px;
}

.nr1item-title {
  font-size: 30px;
  line-height: 30px;
  font-family: 'kai';
  font-weight: 300;
  color: #efd5d5b1;
  text-shadow: 0 0 10px #720303;
}

.nr1item-p {
  font-size: 20px;
  line-height: 30px;
  font-size: 18px;
  color: rgba(249, 231, 231, 0.518);
  text-shadow: 0 0 5px #2e0202e8;
  width: 700px;
  height: 200px;
  margin-top: 10px;
  line-height: 25px;
}
</style>
