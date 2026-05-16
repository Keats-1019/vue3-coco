<template>
  <div class="b-recommend">
    <div class="bg-layer"></div>
    <div class="navright">
      <div class="box">
        <ul>
          <li class="item">
            <p>费尔班克斯--极光照耀的圣地</p>
          </li>
          <li class="item">
            <p>稻城亚丁--秋天的童话</p>
          </li>
          <li class="item">
            <p>富士山--圣洁而又热烈</p>
          </li>
          <li class="item">
            <p>长白山--十年之约</p>
          </li>
          <li class="item">
            <p>故宫--中国古代皇家宫殿</p>
          </li>
        </ul>
      </div>
      <div class="navright2">
        <div class="nr2-1">
          <img src="/images/费尔班克斯的极光.jpg" alt="" />
          <div class="word">
            <h1 class="title">费尔班克斯--极光照耀的圣地</h1>
            <p class="content">
              费尔班克斯位于阿拉斯加州中央东部，临近切纳河，是阿拉斯加内陆地区最
              大的城市。由于其高纬度，费尔班克斯是北美洲最接近北极圈的主要城市之
              一，冬季寒冷且漫长，夏季则凉爽而短暂，常常出现永昼与永夜的现象。
            </p>
          </div>
        </div>
        <div class="nr2-1">
          <img src="/images/稻城亚丁.jpg" alt="" />
          <div class="word">
            <h1 class="title">稻城亚丁--秋天的童话</h1>
            <p class="content">
              稻城亚丁被誉为“中国香格里拉之魂”，是一个集雪山、冰川、湖泊,
              草甸和森林于一体的自然生态保护区，拥有独特的原始生态环境和壮
              丽的自然风光。稻城亚丁位于中国四川省甘孜藏族自治州稻城县，地处著名的青藏高原东
              部,横断山脉中段。
            </p>
          </div>
        </div>
        <div class="nr2-1">
          <img src="/images/富士山.jpg" alt="" />
          <div class="word">
            <h1 class="title">富士山--圣洁而又热烈</h1>
            <p class="content">
              富士山(也称为不二山、富岳)位于日本本州岛的中部，横跨静冈县与山梨
              县的交界处。它的海拔为3776米,是日本最高的山峰，也是世界上最大的活
              火山之一。富士山的形状几乎是完美的对称圆锥体，山顶常年积雪，宛如一
              把倒悬的玉扇，吸引了无数游客前来观赏和攀登。
            </p>
          </div>
        </div>
        <div class="nr2-1">
          <img src="/images/长白山.jpg" alt="" />
          <div class="word">
            <h1 class="title">长白山--十年之约</h1>
            <p class="content">
              这座神秘而壮美的山脉，宛如一颗璀璨的明珠镶嵌在东北大地。 它以其雄伟
              的山峰、奇特的火山地貌、丰富的自然资源和独特的冰雪景观,以及小说,吸引着无数游客前来探寻它的魅力。它四季各异,冬季更是别有一番风味。
            </p>
          </div>
        </div>
        <div class="nr2-1">
          <img src="/images/故宫.jpg" alt="" />
          <div class="word">
            <h1 class="title">故宫--中国古代皇家宫殿</h1>
            <p class="content">
              故宫，又称紫禁城，是中国明清两代的皇家宫殿，位于北京市中心，
              是世界上现存规模最大、保存最完整的古代木结构建筑群之一。
              故宫的建设始于明永乐四年(1406年)，于永乐十八年(1420年)完工，成
              为明清两代二十四位皇帝的皇宫。故宫见证了明清两代的兴衰更替。
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts"></script>
<style scoped>
.b-recommend {
  position: relative;
  width: 100%;
  height: 100%;
}
.bg-layer {
  position: fixed;
  inset: 0;
  background-image: url('/images/费尔班克斯的极光.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  z-index: -1;
}
.navright {
  width: 745px;
  height: 1000px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.box {
  width: 745px;
  height: 210px;
}

.navright2 {
  width: 750px;
  height: 800px;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
}

.nr2-1 {
  width: 745px;
  height: 145px;
  background-color: #7fffea50;
  border-radius: 10px;
  display: flex;
  justify-content: space-around;
  box-shadow: 0 0 15px #40f1c8a1;
}

.nr2-1:hover {
  transform: scale(1.2);
  transition: all 0.5s;
  box-shadow: 0 0 15px #28ffa2b3;
}

.nr2-1 img {
  width: 300px;
  height: 145px;
  margin-right: 10px;
}

.word {
  width: 445px;
  height: 145px;
  opacity: 0.7;
}

.title {
  font-size: 20px;
  line-height: 30px;
  font-family: 'kai';
  font-weight: 300;
}

.n1td3 a {
  color: black;
}

.content {
  font-size: 14px;
  line-height: 24px;
}

.box ul {
  grid-template-columns: 3fr 1fr 1fr 1fr 1fr;
  grid-template-rows: 196px;
  grid-gap: 3px;
  display: grid;
  list-style: none;
}

.box .item {
  background-image: url(/images/费尔班克斯的极光.jpg);
  background-size: cover;
}

.box ul:has(.item:nth-child(1):hover) {
  grid-template-columns: 3fr 1fr 1fr 1fr 1fr;
  transition: all 1s;
  box-shadow: 0 0 15px #22f79ea8;
}

.box ul:has(.item:nth-child(2):hover) {
  grid-template-columns: 1fr 3fr 1fr 1fr 1fr;
  transition: all 1s;
  box-shadow: 0 0 15px #22f79ea8;
}

.box ul:has(.item:nth-child(3):hover) {
  grid-template-columns: 1fr 1fr 3fr 1fr 1fr;
  transition: all 1s;
  box-shadow: 0 0 15px #22f79ea8;
}

.box ul:has(.item:nth-child(4):hover) {
  grid-template-columns: 1fr 1fr 1fr 3fr 1fr;
  transition: all 1s;
  box-shadow: 0 0 15px #22f79ea8;
}

.box ul:has(.item:nth-child(5):hover) {
  grid-template-columns: 1fr 1fr 1fr 1fr 3fr;
  transition: all 1s;
  box-shadow: 0 0 15px #22f79ea8;
}

.box .item:nth-child(2) {
  background-image: url(/images/稻城亚丁.jpg);
  background-size: cover;
  box-shadow: 0 0 15px #ff84f7b6;
}

.box .item:nth-child(3) {
  background-image: url(/images/富士山.jpg);
  background-size: cover;
  box-shadow: 0 0 15px #22f79ea8;
}

.box .item:nth-child(4) {
  background-image: url(/images/长白山.jpg);
  background-size: cover;
  box-shadow: 0 0 15px #22f79ea8;
  box-shadow: 0 0 15px #ff84f7b6;
}

.box .item:last-child {
  background-image: url(/images/故宫.jpg);
  background-size: cover;
  box-shadow: 0 0 15px #22f79ea8;
}

.box .item p {
  font-size: 8px;
  padding: 10px;
  color: #000000;
}

.box1 {
  width: 730px;
  height: 200px;
}

.nav td:hover {
  color: #ffffff;
}

.n1td1 {
  color: #23d8d8;
  height: 80px;

  position: relative;
}

.n1td1 a {
  color: #23d8d8;
  height: 80px;
  line-height: 80px;
  font-weight: 100;
  font-size: 25px;
  font-family: 'kai';
  text-decoration: none;
  outline: none;
  border: none;
}

.n1td3 a:focus {
  color: #ffffff;
  font-weight: 100;
  font-size: 25px;
  font-family: 'kai';
}

.n1td2 {
  height: 80px;
  line-height: 80px;
  color: black;
  position: relative;
  font-weight: 100;
  font-size: 25px;
  font-family: 'kai';
}

.n1td2img {
  position: absolute;
  left: -35px;
  top: 20px;
}

.n1td2div1 {
  height: 40px;
  width: 100px;
  line-height: 40px;
  background-color: #23d8ab57;
  border-radius: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
}

.navleft tr {
  width: 200px;
  height: 100px;
  display: flex;
  justify-content: left;
  align-items: center;
}

.n1td2tr {
  height: 150px;
}

.n1td2div1 a {
  text-decoration: none;
  color: #ffffffcc;
  font-size: 15px;
}

.n1td2tr:hover .n1td2div1 {
  opacity: 1;
  transition: all 2s;
  transform: translate(60px, -20px);
}

.n1td2tr:hover .n1td2div2 {
  opacity: 1;
  transition: all 2s;
  transform: translate(60px, 30px);
}

.n1td2tr:hover .n1td2div3 {
  opacity: 1;
  transition: all 2s;
  transform: translate(60px, 80px);
}

.n1td2div2 {
  height: 40px;
  line-height: 40px;
  width: 100px;
  position: absolute;
  top: 0px;
  left: 0;
  background-color: #23d8ab6d;
  opacity: 0;
  border-radius: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.n1td2div2 a {
  text-decoration: none;
  color: #ffffffcc;
  font-size: 15px;
  line-height: 40px;
}

.n1td2div3 {
  height: 40px;
  width: 100px;
  line-height: 40px;
  position: absolute;
  top: 0px;
  left: 0;
  background-color: #23d8ab6f;
  border-radius: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 0;
}

.n1td2div3 a {
  text-decoration: none;
  color: #ffffffcc;
  font-size: 15px;
  line-height: 40px;
}

.footer {
  width: 1000px;
  height: 70px;
  margin: 0 auto;
  background-color: rgba(17, 113, 148, 0.5);
  border-radius: 20px;
  position: relative;
  margin-top: 30px;
}

.footer1 {
  font-size: 15px;
  color: #ffffff;
  opacity: 0.8;
  width: 180px;
  height: 20px;
  margin: 0 auto;
  position: absolute;
  top: 10px;
  left: 400px;
}
</style>
