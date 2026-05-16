<template>
  <div class="b-north">
    <div class="bg-layer"></div>
    <div class="navright">
      <div class="nr1"></div>
      <div class="nr2">
        <div class="nr2-1">
          <div class="yuan1">
            <img src="/images/天津之眼.jpg" alt="" />
            <h1>天津</h1>
          </div>
          <div class="yuan1">
            <img src="/images/北京天安门.jpg" alt="" />
            <h1>北京</h1>
          </div>
          <div class="yuan1">
            <img src="/images/华山.jpg" alt="" />
            <h1>西安</h1>
          </div>
          <div class="yuan1">
            <img src="/images/栈桥.jpg" alt="" />
            <h1>青岛</h1>
          </div>
        </div>
        <div class="nr2-2">
          <h1>—— 热门景点 ——</h1>
        </div>
      </div>
      <div class="grid-container">
        <div class="grid-item">
          <div class="grid-item1">
            <img src="/images/哈尔滨冰雪大世界.jpg" alt="" />
            <p>哈尔滨冰雪大世界--雪国</p>
          </div>
          <div class="grid-item2">
            <p>
              哈尔滨冰雪大世界(Harbin lce and Snow World)位于中国黑龙江省哈尔滨
              市,始创于1999年,最初是为了迎接千年庆典而设立的。该乐园以其独特的
              冰雪艺术和丰富的冬季活动而闻名,至2024年已举办25届,成为世界四大著 名冰雪节之一。
            </p>
          </div>
        </div>
        <div class="grid-item">
          <div class="grid-item1">
            <img src="/images/颐和园.jpg" alt="" />
            <p>颐和园--古代皇家宫殿</p>
          </div>
          <div class="grid-item2">
            <p>
              颐和园是中国清朝时期的皇家园林，位于北京市海淀区，是保存最完
              整的一座皇家行宫御苑，具有重要的历史和文化价值。
              颐和园的前身为清漪园，始建于清朝乾隆十五年(1750年)，最初是为了孝敬
              乾隆皇帝的母亲而建。
            </p>
          </div>
        </div>
        <div class="grid-item">
          <div class="grid-item1">
            <img src="/images/八达岭.jpg" alt="" />
            <p>八达岭--万里长城的精华</p>
          </div>
          <div class="grid-item2">
            <p>
              八达岭长城是中国最著名的长城段之一，位于北京市延庆区，是万里长城的
              重要组成部分，具有深厚的历史和文化价值。八达岭长城的历史可以追溯到春秋战国时期，最初是为了防御外敌而修建。
            </p>
          </div>
        </div>

        <div class="grid-item">
          <div class="grid-item1">
            <img src="/images/平遥古城.jpg" alt="" />
            <p>平遥古城--上古境域古陶地</p>
          </div>
          <div class="grid-item2">
            <p>
              平遥古城是中国保存最为完整的古城之一,拥有2800多年的历史,
              世界文化遗产，展示了丰富的汉民族文化和建筑风格。
              平遥古城位于中国山西省中部，始建于西周宣王时期(公元前827年-公元前
              782年),距今已有2800多年的历史。
            </p>
          </div>
        </div>
        <div class="grid-item">
          <div class="grid-item1">
            <img src="/images/兵马俑.jpg" alt="" />
            <p>兵马俑--世界第八大奇迹</p>
          </div>
          <div class="grid-item2">
            <p>
              兵马俑是秦始皇陵的陪葬品，象征着古代中国的辉煌文
              明，被誉为“世界第八大奇迹”。位于中国陕西省西安市临潼区，是秦始皇(公
              元前259年-公元前210年)陵墓的一部分。
            </p>
          </div>
        </div>
        <div class="grid-item">
          <div class="grid-item1">
            <img src="/images/华山.jpg" alt="" />
            <p>华山--五岳之西岳</p>
          </div>
          <div class="grid-item2">
            <p>
              华山，古称“西岳”，是中国著名的五岳之一，以其险峻的山势和丰富
              的文化底蕴而闻名,是国家5A级旅游景区。
              华山位于陕西省渭南市华阴市,距离省会西安约120公里。华山以
              其“奇险天下第一山”的美誉而著称.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts"></script>
<style scoped>
.b-north {
  position: relative;
  width: 100%;
  height: 100%;
}
.bg-layer {
  position: fixed;
  inset: 0;
  background-image: url('/images/长白山.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  z-index: -1;
}
@keyframes lunbo {
  0% {
    background-image: url('/images/长白山.jpg');
    background-size: 100% 100%;
    content: '长白山--十年之约';
  }

  12.5% {
    background-image: url('/images/故宫.jpg');
    background-size: 100% 100%;
    transition: all 1s;
  }

  25% {
    background-image: url('/images/颐和园.jpg');
    background-size: 100% 100%;
    transition: all 1s;
  }

  37.5% {
    background-image: url('/images/八达岭.jpg');
    background-size: 100% 100%;
    transition: all 1s;
  }

  50% {
    background-image: url('/images/哈尔滨冰雪大世界.jpg');
    background-size: 100% 100%;
    transition: all 1s;
  }

  62.5% {
    background-image: url('/images/大雁塔.jpg');
    background-size: 100% 100%;
    transition: all 1s;
  }

  75% {
    background-image: url('/images/山海关.jpg');
    background-size: 100% 100%;
    transition: all 1s;
  }

  87.5% {
    background-image: url('/images/云冈石窟.jpg');
    background-size: 100% 100%;
    transition: all 1s;
  }

  100% {
    background-image: url('/images/平遥古城.jpg');
    background-size: 100% 100%;
    transition: all 1s;
  }
}
@keyframes circle {
  0% {
    clip-path: circle(20% at 0% 50%);
  }

  50% {
    clip-path: circle(20% at 100% 50%);
  }

  100% {
    clip-path: circle(20% at 0% 50%);
  }
}

.nr1 {
  width: 745px;
  height: 300px;
  animation: lunbo 14s infinite alternate backwards;
  transition: all 2s;
  box-shadow: 0 0 10px rgba(39, 56, 244, 0.705);
}

.n1td2 {
  color: #23d8d8;
}

.n1td3 a {
  color: black;
}

.n1td1 a {
  height: 80px;
  line-height: 80px;
  font-weight: bold;
  font-size: 20px;
  text-decoration: none;
  outline: none;
  border: none;
  color: black;
}

.nr2 {
  width: 750px;
  height: 230px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-top: 25px;
}

.nr2-1 {
  width: 750px;
  height: 130px;
  display: flex;
  justify-content: space-evenly;
}

.yuan1 {
  width: 130px;
  height: 180px;
  border-radius: 65px;
}

.yuan1 h1 {
  font-size: 16px;
  font-weight: bold;
  color: #030b69;
}

@font-face {
  font-family: 'kai';
  src: url(./阿里妈妈东方大楷/AlimamaDongFangDaKai-Regular.woff2);
}

.yuan1 h1 {
  font-family: 'kai';
  font-size: 20px;
  font-weight: 100;
  color: #dad9f7;
  text-align: center;
  text-shadow: 0 0 10px #142abc;
}

@keyframes yuan1 {
  0% {
    transform: translate(0, 0);
  }

  50% {
    transform: translate(0, -10px);
    scale: 1.1;
  }

  100% {
    transform: translate(0, 0);
  }
}

.yuan1:hover {
  animation: yuan1 0.5s alternate linear backwards;
  transition: all 0.5s;
}

.yuan1 img {
  width: 130px;
  height: 130px;
  border-radius: 50%;
  box-shadow: 0 0 5px #0937b4;
  border: 5px solid #8284fb;
}

.nr2-2 {
  width: 750px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.nr2-2 h1 {
  font-size: 28px;
  font-weight: 300;
  font-family: 'kai';
  color: #8284fb;
  position: relative;
  margin-top: -20px;
}

.nr2-2 h1::after {
  content: '—— 热门景点 ——';
  font-size: 28px;
  font-weight: 300;
  position: absolute;
  top: 0;
  left: 0;
  color: transparent;
  background: linear-gradient(to right, #95ff4f, #4dc4e8, #e89aef, #c2f05f, #56f7dc);
  background-clip: text;
  clip-path: circle(20% at 0% 50%);
  animation: circle 3s infinite alternate backwards;
  transition: all 0.5s;
}

.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 10px;
  perspective: 1000px;
}

.grid-item {
  width: 250px;
  height: 220px;
  position: relative;
  transform-style: preserve-3d;
  transition: transform 1s;
}

.grid-item1 {
  width: 250px;
  height: 220px;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  backface-visibility: hidden;
  background-color: transparent;
}

.grid-item:hover {
  transform: rotateY(180deg);
  transition: all 1s;
}

.grid-item2 {
  width: 250px;
  height: 220px;
  display: flex;
  justify-content: center;
  align-items: center;
  transform: rotateY(180deg);
  position: absolute;
  top: 0;
  left: 0;
  backface-visibility: hidden;
}

.grid-item2 p {
  font-size: 13px;
  line-height: 20px;
  color: #0a276a;
  width: 180px;
  margin: 0 auto;
  height: 150px;
  border-radius: 10px;
  transform-style: preserve-3d;
  transform: translateZ(-10px);
}

.grid-item1 img {
  width: 250px;
  height: 200px;
  border-radius: 10px;
  margin: 0 auto;
  box-shadow: 0 0 10px rgba(29, 214, 242, 0.747);
}

.grid-item1 p {
  font-weight: 550;
  font-size: 20px;
  font-family: 'lidao';
  color: #0e043dde;
  width: 230px;
  margin: 0 auto;
}

@media screen and (max-width: 1000px) {
  .grid-container {
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: repeat(3, 1fr);
    transition: all 0.3s;
  }
}
</style>
