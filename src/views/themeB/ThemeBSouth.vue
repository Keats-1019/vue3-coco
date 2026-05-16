<template>
  <div class="b-south">
    <div class="bg-layer"></div>
    <div class="navright">
      <div class="nr1">
        <div class="item">
          <img src="/images/洪崖洞.jpg" alt="" />
          <p>洪崖洞</p>
        </div>
        <div class="item">
          <img src="/images/珠海.jpg" alt="" />
          <p>珠海</p>
        </div>
        <div class="item">
          <img src="/images/德天跨国瀑布.jpg" alt="" />
          <p>德天跨国瀑布</p>
        </div>
        <div class="item">
          <img src="/images/大理古城.png" alt="" />
          <p>大理古城</p>
        </div>
        <div class="item">
          <img src="/images/丹霞山.jpg" alt="" />
          <p>丹霞山</p>
        </div>
      </div>
      <div class="nr2">
        <div class="nr2h">
          <h1>| 景点介绍 |</h1>
        </div>
        <div class="nr2-1">
          <img src="/images/九赛沟.jpg" alt="" />
          <h1>九赛沟</h1>
          <p>
            九寨沟，位于四川省西北部岷山山脉南段的阿坝藏族羌族自治州九寨沟县漳扎镇境
            内，地处岷山南段弓杆岭的东北侧，被世人誉为
            “童话世界”，号称“水景之王”，故有“九寨归来不看水”之说。
          </p>
        </div>
        <div class="nr2-1">
          <img src="/images/张家界.jpg" alt="" />
          <h1>张家界</h1>
          <p>
            张家界是中国湖南省的一座著名旅游城市, 以其独特的自然风光和丰富的文化遗产而闻名。
            地理位置张家界市位于湖南省西北部,属于武陵山区。
            因其丰富的自然资源和旅游潜力而被设立为市,原名大庸市。
          </p>
        </div>
      </div>
      <div class="nr3">
        <ul>
          <li>
            <span class="front">
              <img src="/images/鼓浪屿.jpg" alt="" />
            </span>
            <span class="bottom">
              <p>
                鼓浪屿，是中国福建省厦门市的一座小岛， 以其独特的自然风光和丰富
                的历史文化而闻名，被誉为“海上花园”。鼓浪屿位于福建省厦门市西南隅,面积约1.88平方公里，四周环海，气候宜
                人,属于亚热带海洋性季风气候
              </p>
            </span>
          </li>
          <li>
            <span class="front"><img src="/images/桂林山水.jpg" alt="" /></span>
            <span class="bottom">
              <p>
                桂林山水以其独特的喀斯特地貌和秀美的自然风光而闻 名，被誉为“桂林山水甲天下”。
                桂林位于中国广西壮族自治区东北部，是湘桂走廊的南端，东、北与湖南省
                相邻。拥有丰富的自然资源和独特的地理环境。
              </p>
            </span>
          </li>
          <li>
            <span class="front"><img src="/images/西双版纳.jpg" alt="" /></span>
            <span class="bottom">
              <p>
                西双版纳傣族自治州是中国云南省的一个自治州，以其丰
                富的热带生态和多样的民族文化而闻名。与老挝和缅甸接壤。该地区的气候属于热带季风气候，四季温暖
                雨量充沛，适合热带植物的生长。
              </p>
            </span>
          </li>
        </ul>
      </div>
      <div class="nr4">
        <div class="nr4-1">
          <img src="/images/天涯海角.jpg" alt="" />
          <div class="word">
            <h1 class="title">天涯海角</h1>
            <p class="content">
              天涯海角位于海南省三亚市，是一个以美丽的热带海滨风光和丰富的地方。
              天涯海角游览区位于海南省三亚市西南方向,距离市中心约23公里。景区总
              面积为16.5平方公里,其中陆地面积10.4平方公里,海域面积6平方公里,背
              靠马岭山，面向浩瀚的南海。
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts"></script>
<style scoped>
.b-south {
  position: relative;
  width: 100%;
  height: 100%;
}
.bg-layer {
  position: fixed;
  inset: 0;
  background-image: url('/images/稻城亚丁3.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  z-index: -1;
}
.n1td3 a {
  color: black;
}

.n1td2 {
  color: #23d8d8;
}

.n1td1 a {
  color: black;
}

.navright {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.nr1 {
  width: 760px;
  height: 180px;
  border-radius: 10px;
  display: flex;
  justify-content: center;
  perspective: 500px;
}

.item {
  width: 145px;
  height: 145px;
  border-radius: 10px;
  -webkit-box-reflect: below 1px linear-gradient(transparent, #d0cccc5f);
  margin: 0 3px;
  box-shadow: 0 0 20px #38f7d1a8;
}

.item:hover {
  scale: calc(1.1);
  transition: all 0.5s;
  z-index: 100;
  box-shadow: 0 0 20px #ffde49a8;
}

.nr1:hover .item:not(:hover) {
  transform: perspective(500px) scale(0.9) rotateY(20deg);
  transition: all 0.5s;
  margin: 0 -5px;
}

.nr1 .item:hover ~ .item {
  transform: perspective(500px) scale(0.9) rotateY(-20deg);
  transition: all 0.5s;
  margin: 0 -5px;
}

.item img {
  width: 145px;
  height: 145px;
  border-radius: 10px;
}

.item p {
  font-size: 22px;
  font-weight: 500;
  width: 145px;
  height: 20px;
  line-height: 20px;
  text-align: center;
  font-family: 'lidao';
  color: #000000;
}

.nr2 {
  width: 760px;
  height: 400px;
  display: flex;
  justify-content: space-around;
  margin-top: 10px;
}

.nr2h {
  width: 60px;
  height: 300px;
  word-wrap: break-word;
  text-align: center;
  margin-top: 30px;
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
  font-size: 43px;
  font-family: 'kai';
  color: #ffcd2a;
  text-shadow: 0 0 15px #000000;
  font-weight: 300;
  margin-top: 10px;

  animation: jieshao 1s linear;
}

.nr2-1 {
  width: 280px;
  height: 380px;
  background-color: #f4f5f57c;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-shadow: 0 0 10px #28ffdfb3;
}

.nr2-1:hover {
  transform: scale(1.1);
  transition: all 0.5s;
  box-shadow: 0 0 10px #e2ff28b3;
}

.nr2-1 img {
  width: 280px;
  height: 200px;
  border-radius: 20px;
}

.nr2-1 h1 {
  font-size: 25px;
  line-height: 30px;
  font-family: 'kai';
  height: 30px;
  font-weight: 300;
  margin-top: 5px;
  text-align: right;
}

.nr2-1 p {
  font-size: 16px;
  line-height: 25px;
  margin-right: 5px;
  margin-left: 5px;
  height: 150px;
}

.nr3 {
  width: 760px;
  height: 200px;
  margin-top: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.nr3 ul {
  list-style: none;
  width: 760px;
  height: 200px;
  display: flex;
  justify-content: space-around;
}

.nr3 li {
  width: 240px;
  height: 180px;
  border-radius: 10px;
  border-radius: 10px;
  transform-style: preserve-3d;
  position: relative;
  transition: all 0.5s;
  box-shadow: 0 0 10px #f4f754b3;
}

.nr3 li:hover {
  transform: rotateX(90deg);
  transition: all 0.5s;
}

ul li span {
  width: 240px;
  height: 180px;
  position: absolute;
  top: 0;
  left: 0;
}

.bottom {
  width: 240px;
  height: 180px;
  border-radius: 10px;
  background-color: #ffffffa7;
  display: flex;
  justify-content: center;
  align-items: center;
  transform: translateY(90px) rotateX(-90deg);

  box-shadow: 0 0 10px #f4f754b3;
}

.front {
  width: 240px;
  height: 180px;
  border-radius: 10px;
  transform: translateZ(90px);
}

.front img {
  width: 240px;
  height: 180px;
  border-radius: 10px;
}

.bottom p {
  font-size: 15px;
  line-height: 25px;
  color: #1e1e1e;
  width: 230px;
  height: 180px;
}

.nr4 {
  width: 760px;
  height: 160px;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  margin-top: 10px;
}

.nr4-1 {
  width: 760px;
  height: 150px;
  background-color: #ffffff8e;
  border-radius: 10px;
  display: flex;
  justify-content: space-around;
  box-shadow: 0 0 10px #28ffdfb3;
  margin-left: 10px;
}

.nr4-1:hover {
  transform: scale(1.2);
  transition: all 0.5s;
  box-shadow: 0 0 10px #e2ff28b3;
}

.nr4-1 img {
  width: 300px;
  height: 150px;
  border-radius: 10px;
}

.word {
  width: 445px;
  height: 145px;
  margin-left: 10px;
}

@font-face {
  font-family: 'kai';
  src: url(./阿里妈妈东方大楷/AlimamaDongFangDaKai-Regular.ttf);
}

.title {
  font-size: 20px;
  line-height: 30px;
  font-family: 'kai';
  font-weight: 300;
}
</style>
