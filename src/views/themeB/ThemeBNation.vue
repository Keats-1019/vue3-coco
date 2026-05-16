<template>
  <div class="b-nation">
    <div class="bg-layer"></div>
    <div class="navright">
      <div class="nr1">
        <div class="nr1-1"></div>
        <div class="nr1-2">
          <div class="grid-item">
            <div class="grid-item1">
              <img src="/images/魁北克.jpg" alt="" />
              <p>魁北克--枫叶之国🍁</p>
            </div>
            <div class="grid-item2">
              <p>
                魁北克省是加拿大最大的省份，以其独特的法语文化、丰
                富的历史和美丽的自然景观而闻名。《鬼怪》的取景地
                魁北克省位于加拿大东部,是加拿大面积最大的省份,面积约为166.7万平方
                公里。法语是该省的官方语言。魁北克省的文化深受法国影响，法语在日常生活中占主导地位。该省的教育
                系统与其他省份有所不同，绝大多数高校以法语授课。
              </p>
            </div>
          </div>
          <div class="grid-item">
            <div class="grid-item1">
              <img src="/images/圣托里尼小岛.jpg" alt="" />
              <p>圣托里尼小岛--温馨之岛</p>
            </div>
            <div class="grid-item2">
              <p>
                圣托里尼岛是希腊爱琴海中的一座梦幻岛屿，古名为希拉(Thera)，因纪念 圣·爱莲(Saint
                lrene)而于1207年改名为圣托里尼。它是基克拉迪群岛中最
                南端的岛屿,主要由变质灰岩和片岩组成,形成于阿尔卑斯
                造山期。圣托里尼以其白墙蓝顶的建筑、绝美的日落和壮丽的火山景观而闻
                名，吸引了众多游客前来度蜜月、浪漫旅行或家庭出游。
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="nr2">
        <div class="nr2-1">
          <img src="/images/罗马斗兽场.jpg" alt="" />
          <div class="word">
            <h1 class="title">罗马斗兽场🐂</h1>
            <p class="content">
              罗马斗兽场是古罗马文明的象征,建于公元72年至80年间, 能够容纳
              近九万观众，是古代最大的圆形露天剧场之一。
              罗马斗兽场(Colosseum)，原名弗拉维圆形剧场(Amphitheatrum
              Flavium)，是由韦斯帕芗皇帝下令建造的，旨在为罗马市民提供娱乐。斗兽
            </p>
          </div>
        </div>
        <div class="nr2-1">
          <img src="/images/曼谷大皇宫.jpg" alt="" />
          <div class="word">
            <h1 class="title">曼谷大皇宫👑</h1>
            <p class="content">
              曼谷大皇宫是泰国最重要的历史建筑之一，融合了泰式和西方建筑风
              格，是游客了解泰国文化和历史的必游之地。
              曼谷大皇宫建于1782年,由拉玛一世国王建立，作为泰国新首都的皇家宫
              殿。大皇宫是泰国王室的象征，历代国王均在此居住，直到拉玛八世遇刺 后。
            </p>
          </div>
        </div>
        <div class="nr2-1">
          <img src="/images/冰岛瀑布.jpg" alt="" />
          <div class="word">
            <h1 class="title">冰岛瀑布</h1>
            <p class="content">
              冰岛以其壮丽的瀑布而闻名,拥有超过10,000个瀑布,其中最著名
              包括黄金瀑布、斯科加瀑布和塞里雅兰瀑布等。晴天时，瀑布上常常会出现彩虹，是摄影爱好者的天堂
              冬季结冰时更显美丽，是许多游客的热门拍照地点。夏季是游览冰岛瀑布的最佳时机，尤其是在冰川融水时
              瀑布的水流最为壮观。
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts"></script>
<style scoped>
.b-nation {
  position: relative;
  width: 100%;
  height: 100%;
}
.bg-layer {
  position: fixed;
  inset: 0;
  background-image: url('/images/冰岛瀑布.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  z-index: -1;
}
.n1td1 a {
  color: black;
}
.n1td3 a {
  color: #23d8d8;
}
.navright {
  width: 930px;
  height: 1000px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.nr1 {
  width: 745px;
  height: 600px;
  display: flex;
  justify-content: space-between;
  margin-left: 10px;
}

@keyframes bg {
  0% {
    background-image: url(/images/魁北克.jpg);
    background-size: 100% 100%;
    transition: all 0.5s;
  }

  25% {
    background-image: url(/images/圣托里尼小岛1.jpg);
    background-size: 100% 100%;
    transition: all 0.5s;
  }

  50% {
    background-image: url(/images/毛里求斯.jpg);
    background-size: 100% 100%;
    transition: all 0.5s;
  }

  75% {
    background-image: url(/images/卡帕多奇亚热气球.jpg);
    background-size: 100% 100%;
    transition: all 0.5s;
  }

  100% {
    background-image: url('./images/魁北克jpg');
    background-size: 100% 100%;
    transition: all 0.5s;
  }
}

.nr1-1 {
  width: 400px;
  height: 580px;
  animation: bg 8s linear infinite forwards;
  border-radius: 20px;
  box-shadow: 0 0 10px rgba(240, 27, 201, 0.418);
}

.nr1-2 {
  width: 330px;
  height: 580px;
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  grid-template-rows: repeat(2, 1fr);
  grid-gap: 30px;
  perspective: 1000px;
}

.grid-item {
  width: 330px;
  height: 250px;
  position: relative;
  transform-style: preserve-3d;
}

.grid-item1 {
  width: 330px;
  height: 180px;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  box-shadow: 0 0 10px #e614c076;
  border-radius: 10px;
  backface-visibility: hidden;
}

.grid-item:hover {
  transform: rotateY(180deg);
  box-shadow: 0 0 10px #ff49ded6;
  transition: all 1s;
  perspective: 500px;
}

.grid-item2 {
  width: 330px;
  height: 250px;
  display: flex;
  justify-content: center;
  align-items: center;
  transform: rotateY(180deg);
  backface-visibility: hidden;
  border-radius: 10px;
  position: absolute;
  top: 0;
  left: 0;
}

.grid-item2 p {
  font-size: 15px;
  line-height: 20px;
  color: #ffffffbd;
  width: 300px;
  margin: 0 auto;
  height: 250px;
  line-height: 25px;
  border-radius: 10px;
  margin-top: 20px;
}

.grid-item1 img {
  width: 330px;
  height: 250px;
  border-radius: 10px;
  margin: 0 auto;
}

.grid-item1 p {
  font-size: 18px;
  font-weight: 300;
  color: #ffffffde;
  line-height: 25px;
  width: 300px;
  margin: 0 auto;
  font-family: 'kai';
}

@font-face {
  font-family: 'kai';
  src: url(./阿里妈妈东方大楷/AlimamaDongFangDaKai-Regular.woff2);
}

.nr2 {
  width: 745px;
  height: 415px;
  display: flex;
  justify-content: space-around;
  margin-left: 10px;
}

.nr2-1 {
  width: 230px;
  height: 370px;
  background-color: #ffffff49;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  margin-top: 20px;
  box-shadow: 0 0 5px #f70ecc70;
}

.nr2-1:hover {
  transform: scale(1.1);
  transition: all 0.5s;
  box-shadow: 0 0 10px #f70ecccb;
  z-index: 999;
}

.nr2-1 img {
  width: 230px;
  height: 150px;
  border-radius: 10px;
}

.word {
  width: 230px;
  height: 250px;
}

.title {
  font-size: 20px;
  line-height: 30px;
  font-family: 'kai';
  font-weight: 10;
  text-align: center;
  color: #171717;
}

.content {
  font-size: 13px;
  line-height: 20px;
  width: 220px;
  margin: 0 auto;
  text-align: justify;
}
</style>
