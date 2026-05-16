<template>
  <div class="capsule">
    <section>
      <div class="content">
        <h1>鬼灭之刃</h1>
        <p>柱-鬼杀队实力最强的剑士</p>
        <button @click="goHome">HELLO</button>
      </div>
      <div class="sliders">
        <div class="slider-container" id="slider1">
          <div class="slider-track">
            <!-- track足迹，跟踪，小道 -->
            <div class="slider">
              <img src="/images/yinzhu6.jpg" alt="" />
            </div>
            <div class="slider">
              <img src="/images/yiyong6.jpg" alt="" />
            </div>
            <div class="slider">
              <img src="/images/fengzhu6.jpg" alt="" />
            </div>
            <div class="slider">
              <img src="/images/yinzhu6.jpg" alt="" />
            </div>
            <div class="slider">
              <img src="/images/yiyong6.jpg" alt="" />
            </div>
          </div>
        </div>
        <div class="slider-container" id="slider2">
          <div class="slider-track">
            <!-- track足迹，跟踪，小道 -->
            <div class="slider">
              <img src="/images/shezhu6.jpg" alt="" />
            </div>
            <div class="slider">
              <img src="/images/lianzhu6.jpg" alt="" />
            </div>
            <div class="slider">
              <img src="/images/悲悯6.jpg" alt="" />
            </div>
            <div class="slider">
              <img src="/images/shezhu6.jpg" alt="" />
            </div>
            <div class="slider">
              <img src="/images/lianzhu6.jpg" alt="" />
            </div>
          </div>
        </div>
        <div class="slider-container" id="slider3">
          <div class="slider-track">
            <!-- track足迹，跟踪，小道 -->
            <div class="slider">
              <img src="/images/dage6.jpg" alt="" />
            </div>
            <div class="slider">
              <img src="/images/shitou6.jpg" alt="" />
            </div>
            <div class="slider">
              <img src="/images/dieren6.jpg" alt="" />
            </div>
            <div class="slider">
              <img src="/images/dage6.jpg" alt="" />
            </div>
            <div class="slider">
              <img src="/images/shitou6.jpg" alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

function goHome() {
  router.push({ name: 'homeA' })
}
</script>

<style scoped>
:root {
  --slider-count: 3;
  --slider-width: 200px;
  --slider-height: 400px;
  --gap: 20px;
  --time: 5s;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

@font-face {
  font-family: 'kai';
  src: url(./阿里妈妈东方大楷/AlimamaDongFangDaKai-Regular.woff2);
}

@font-face {
  font-family: 'lidao';
  src: url(./阿里妈妈刀隶体/AlimamaDaoLiTi.woff2);
}

.capsule {
  font-family: 'kai';
  background-color: #390303;
  height: 100vh;
}

section {
  display: grid;
  grid-template-columns: 50% 50%;
  place-items: center;
  overflow: hidden;
  background: #3d040a;
  height: 100vh;
  width: 100%;
}

.content {
  padding-left: 30px;
  color: white;
}

.sliders {
  display: flex;
  gap: 40px;
  transform: rotate(8deg);
}

.slider-container {
  width: var(--slider-width);
  height: 100vh;
  background: transparent;
  position: relative;
}

/* .slider-track {
  display: flex;
  flex-direction: column;
  position: absolute;
  top: 0;
  animation: moveup calc(var(--time) * var(--slider-count)) linear infinite;
}

#slider2 .slider-track {
  animation: movedown calc(var(--time) * var(--slider-count)) linear infinite;
} */

.slider-track {
  display: flex;
  flex-direction: column;
  animation: slide 8s linear infinite;
}

/* 第二行轨道反向滚动 */
#slider2 .slider-track {
  animation-direction: reverse;
}
.slider {
  height: var(--slider-height);
  width: var(--slider-width);
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(#ed2f2f80, #ef9a9a80, transparent, #e7212180);
  box-shadow: 0 0 10px #c82b38;
  margin: 15px 0;
  border-radius: 100px;
  padding: 10px;
  transition: all 0.2s;
}

@keyframes shadow {
  0% {
    text-shadow: 0 0 5px #b41414;
  }

  50% {
    text-shadow: 0 0 5px #e96b9d;
  }

  100% {
    text-shadow: 0 0 5px #d63946;
  }
}

.slider:hover {
  scale: calc(1.2);
  translate: 1px -1px;
  box-shadow: 0 0 20px #f11822;
  transition: all 0.2s;
}

.slider img {
  display: block;
  height: 400px;
  width: 200px;
  border-radius: 100px;
  box-shadow: 0 0 10px #eb747e;
}
/* @keyframes moveup {
  0% {
    transform: translateY(-200px);
  }

  100% {
    transform: translateY(-1800px);
  }
}

@keyframes movedown {
  0% {
    transform: translateY(-1800px);
  }

  100% {
    transform: translateY(200px);
  }
} */
@keyframes slide {
  0% {
    transform: translateY(0);
  }
  100% {
    transform: translateY(-50%);
  }
}

.content h1 {
  font-size: 80px;
  letter-spacing: 5px;
  font-weight: 500;
  background: linear-gradient(to right, #f05d5f, #ea5a79, #f14883, #ff7d7d, #f44c5a);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: shadow 3s linear infinite;
  transition: 2s;
  -webkit-box-reflect: below 0px linear-gradient(transparent, transparent, #0004);
}

.content p {
  font-weight: 700;
  font-size: 35px;
  margin-top: 50px;
  color: #ed8c94;
}

button {
  margin-top: 50px;
  padding: 10px 20px;
  font-size: 30px;
  font-family: 'kai';
  font-weight: 560;
  border: none;
  border-radius: 60px;
  width: 150px;
  height: 70px;
  overflow: hidden;
  box-shadow: 0 0 10px #5f1219;
  color: #3d040a;
  background: linear-gradient(to right, #c15563, #9c3939);
}

button:hover {
  scale: calc(1.1);
  translate: 1px -1px;
  box-shadow: 0 0 20px #f11822;
  transition: all 0.2s;
}
</style>
