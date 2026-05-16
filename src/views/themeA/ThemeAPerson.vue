<template>
  <div class="containerr">
    <div class="tab_box">
      <!-- vue表示tab切换思路
       首先给tab两个主题内容和主题题目绑定class样式 以及点击事件
       只要点击就触发active 实现主题题目（高亮样式触发）和内容改变
        -->
      <div class="tab_btn" :class="{ active: activeIndex === 0 }" @click="activeIndex = 0">
        <!-- <div class="tab_btn active"> -->
        鬼<br />杀<br />队
      </div>
      <div class="tab_btn" :class="{ active: activeIndex === 1 }" @click="activeIndex = 1">
        十<br />二<br />鬼<br />月
      </div>
    </div>
    <div class="content_box">
      <div class="content" :class="{ active: activeIndex === 0 }">
        <div class="zhu">
          <h1>—— 柱 ——</h1>
          <p>鬼杀队中最高级别的九位剑士，拥有独特呼吸法和强大实力，是支撑整个组织的中流砥柱。</p>
        </div>
        <div class="grid-container">
          <div class="grid-item">
            <img src="/images/shezhu4.jpg" alt="" width="270px" height="370px" />
            <h1>伊黑小芭内</h1>
            <p>善用蛇之呼吸</p>
          </div>
          <div class="grid-item">
            <img src="/images/lianzhu4.jpg" alt="" width="270px" height="370px" />
            <h1>甘露寺蜜璃</h1>
            <p>善用恋之呼吸</p>
          </div>
          <div class="grid-item">
            <img src="/images/dage4.jpg" alt="" width="270px" height="370px" />
            <h1>炼狱杏寿郎</h1>
            <p>善用炎之呼吸</p>
          </div>
          <div class="grid-item">
            <img src="/images/yinzhu2.jpg" alt="" width="270px" height="370px" />
            <h1>宇髓天元</h1>
            <p>善用音之呼吸</p>
          </div>
          <div class="grid-item">
            <img src="/images/dieren4.jpg" alt="" width="270px" height="370px" />
            <h1>伊黑小芭内</h1>
            <p>善用蛇之呼吸</p>
          </div>
          <div class="grid-item">
            <img src="/images/shitou4.jpg" alt="" width="270px" height="370px" />
            <h1>时透无一郎</h1>
            <p>善用霞之呼吸</p>
          </div>
          <div class="grid-item">
            <img src="/images/yiyong4.jpg" alt="" width="270px" height="370px" />
            <h1>富冈义勇</h1>
            <p>善用水之呼吸</p>
          </div>
          <div class="grid-item">
            <img src="/images/fengzhu4.jpg" alt="" width="270px" height="370px" />
            <h1>不死川实弥</h1>
            <p>善用风之呼吸</p>
          </div>
          <div class="grid-item">
            <img src="/images/beiming4.jpg" alt="" width="270px" height="370px" />
            <h1>悲鸣屿行冥</h1>
            <p>善用岩之呼吸</p>
          </div>
        </div>
        <div class="guishadui">
          <h1>—— 鬼杀队 ——</h1>
          <p>
            主公——产屋敷耀哉，管理鬼杀队，由数百名成员构成
            其中祢豆子，炭治郎，善逸，伊之助常常与柱一起执行任务
          </p>
          <div class="nr1">
            <div class="item">
              <img src="/images/tanzhilang4.jpg" alt="" />
              <p>灶门炭治郎</p>
            </div>
            <div class="item">
              <img src="/images/，祢豆子4.jpg" alt="" />
              <p>灶门祢豆子</p>
            </div>
            <div class="item">
              <img src="/images/主公.jpg" alt="" />
              <p>产屋敷耀哉</p>
            </div>
            <div class="item">
              <img src="/images/猪4.jpg" alt="" />
              <p>嘴平伊之助</p>
            </div>
            <div class="item">
              <img src="/images/shanyi4.jpg" alt="" />
              <p>我妻善逸</p>
            </div>
          </div>
        </div>
      </div>
      <div class="content" :class="{ active: activeIndex === 1 }">
        <div class="wucan">
          <img src="/images/wucan.jpg" alt="" />
          <div class="wucan-content">
            <h1>鬼舞辻无惨</h1>
            <p>
              鬼舞辻无惨是漫画与动画《鬼灭之刃》中所有鬼的始祖与终极反派，统御黑夜中横行的全部恶鬼，也是鬼杀队和产屋敷一族延续千年的绝对宿敌。
              他诞生于千年以上前的平安时代，原本是产屋敷家血脉的贵族男子，却在求生的执念中成为第一只鬼，制造了世界上几乎所有的鬼与无数悲剧。
            </p>
          </div>
        </div>
        <div class="shangxian">
          <h1>—— 上弦 ——</h1>
          <p>上弦之鬼是十二鬼月中最强的存在，数年未曾改变</p>
        </div>
        <div class="shang">
          <div class="nr3">
            <ul>
              <li>
                <span class="front"><img src="/images/xian1.jpg" alt="" /> </span>
                <span class="bottom">
                  <h1>上弦一——黑死牟</h1>
                  <p>
                    上弦之壹，剑之鬼。还是人类时名为继国岩胜，战国时期继国家族的长子。化身为鬼后是最强的上弦，使用月之呼吸，
                    手中的刀名为虚哭神去。是时透无一郎的先祖。留着黑色高马尾，长了六只眼的剑士，
                    其左额与右下巴分别有着和继国缘壹一样的深红色火焰斑纹，是继国缘壹的双胞胎哥哥。
                  </p>
                </span>
              </li>
              <li>
                <span class="front"><img src="/images/xian2.jpg" alt="" /></span>
                <span class="bottom">
                  <h1>上弦二——童磨</h1>
                  <p>
                    上弦之贰，冰之鬼。原上弦之陆。白橡的发色，七彩的眼眸。头上如泼了血一般，时常面露无忧无虑的微笑，
                    话语沉稳而柔和，有着天真、爱玩的一面，会在战斗中故意不尽全力，只为戏耍对手或者估测实力。
                  </p>
                </span>
              </li>
              <li>
                <span class="front"><img src="/images/xian3.jpg" alt="" /></span>
                <span class="bottom">
                  <h1>上弦三——猗窝座</h1>
                  <p>
                    上弦之叁，斗之鬼。桃红色短发，浑身布满深蓝色刺青。崇尚强者，厌恶弱者，身为鬼却非常反感吃人，
                    只有在饥饿到无法忍耐时才会吃人，同时由于出于强者的信条，绝对不杀、不吃女人，与上弦之贰童磨形同水火。
                  </p>
                </span>
              </li>
            </ul>
          </div>
          <div class="nr3">
            <ul>
              <li>
                <span class="front"><img src="/images/xian4.jpg" alt="" /> </span>
                <span class="bottom">
                  <h1>上弦四——半天狗</h1>
                  <p>
                    前上弦之肆，分身之鬼。平日眼中无数字，额头肿大，头上长了两只角，面容有如般若的老者样貌示人，思考相当负面，说话会加上赌博的用语。
                    拥有的血鬼术“具现化・分裂”是作为本体的“怯”每到被逼入绝境，保护他的强烈情感（喜怒哀乐）就会化为实体出现扭转劣势
                  </p>
                </span>
              </li>
              <li>
                <span class="front"><img src="/images/xian5.jpg" alt="" /></span>
                <span class="bottom">
                  <h1>上弦五——玉壶</h1>
                  <p>
                    上弦之伍，壶之鬼。藏身于壶中，与壶相连，嘴巴长在双眼位置，眼睛长在额头和嘴巴位置，从头等处长出几个小手臂的异型鬼，
                    脱皮后进化为完全体的身躯比金刚石更强更坚硬。
                    自诩为艺术家，喜欢制作壶，将自己制作的壶视为艺术，并且对此抱有极高的自信，无法原谅打碎壶及对壶进行恶评的行为。
                  </p>
                </span>
              </li>
              <li>
                <span class="front"><img src="/images/xian6.jpg" alt="" /></span>
                <span class="bottom">
                  <h1>上弦六——妓夫太郎&堕姬</h1>
                  <p>
                    前上弦之陆，双子之鬼。妓夫太郎上半身赤裸，留着黑绿相间中短发的青年鬼，驼背，外型骨瘦如柴，身上有许多黑斑。堕姬是妓夫太郎的妹妹，
                    头上插着花髻，左脸与右额各有着花朵刺青的女性，一旦带子分身回到自己本体，头发就会放下并由黑色转为银色，眼睛则变成黄色。
                  </p>
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div class="shangxian">
          <h1>—— 下弦 ——</h1>
          <p>弱于上弦，常被更换</p>
        </div>
        <div class="nr2-1">
          <div class="yuan1">
            <img src="/images/xia1.jpg" alt="" />
            <h1>魇梦</h1>
          </div>
          <div class="yuan1">
            <img src="/images/xia2.jpg" alt="" />
            <h1>辘轳</h1>
          </div>
          <div class="yuan1">
            <img src="/images/xia3.jpg" alt="" />
            <h1>病叶</h1>
          </div>
          <div class="yuan1">
            <img src="/images/xia4.jpg" alt="" />
            <h1>零余子</h1>
          </div>
        </div>
        <div class="nr2-2">
          <div class="yuan1">
            <img src="/images/xia5.jpg" alt="" />
            <h1>累</h1>
          </div>
          <div class="yuan1">
            <img src="/images/xia6.jpg" alt="" />
            <h1>响凯</h1>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { ref } from 'vue'

const activeIndex = ref<number>(0)

</script>
<style scoped>
.containerr {
  width: 1100px;
  height: 1300px;
  margin: 0 auto;
  display: flex;
}

.tab_box {
  height: 400px;
  width: 100px;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  background-color: #0b010166;
  box-shadow: 0 0 10px #6a0808c5;
  border-radius: 20px;
  margin-top: 150px;
  margin-left: -50px;
}

.tab_box .tab_btn {
  font-size: 35px;
  font-family: 'lidao';
  color: #c20f0f;
  border: none;
  background: none;
  cursor: pointer;
}

.content_box {
  padding: 20px;
  margin-top: 15px;
  margin-left: 30px;
  width: 1000px;
  height: 1300px;
}

.content_box .content {
  display: none;
}

.content_box .content.active {
  display: block;
}

.tab_btn.active {
  color: #ff000d;
  transition: all 0.2s;
}

.zhu {
  width: 100%;
  height: 100px;
  line-height: 50px;
}

.zhu h1 {
  margin-bottom: 20px;
  font-size: 50px;
  line-height: 50px;
  font-weight: 500;
  font-family: 'kai';
  text-align: center;
  color: #df0b0be5;
  text-shadow: 0 0 10px #0f0000f3;
}

.zhu p {
  font-size: 20px;
  font-weight: 500;
  color: #f2d8d871;
  text-shadow: 0 0 10px #320202c5;
  text-align: center;
}

.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 10px;
  width: 900px;
  perspective: 1000px;
  gap: 50px;
  margin-top: 30px;
}

.grid-item {
  width: 270px;
  height: 370px;
  position: relative;
  transform-style: preserve-3d;
  transition: transform 1s;
  border-radius: 20px;
  position: relative;
}

.grid-item h1 {
  font-size: 40px;
  font-weight: 500;
  color: #d70909cf;
  font-family: 'lidao';
  text-align: center;
  position: absolute;
  bottom: 100px;
  right: 60px;
  display: none;
  text-shadow: 0 0 10px #6a0808c5;
}

.grid-item p {
  font-size: 30px;
  font-weight: 500;
  color: #f2d8d8c9;
  text-shadow: 0 0 10px #320202c5;
  font-family: 'lidao';
  text-align: center;
  position: absolute;
  right: 20px;
  bottom: 50px;
  display: none;
}

.grid-item img {
  width: 270px;
  height: 370px;
  border-radius: 20px;
  box-shadow: 0 0 10px #820101c5;
}

.grid-item:hover img {
  width: 280px;
  height: 280px;
  transform: scale(0.5) translateY(-50px);
  transition: all 0.5s;
  clip-path: circle(50% at center center);
  box-shadow: 0 0 10px #800000c5;
}

.grid-item:hover h1 {
  display: block;
}

.grid-item:hover p {
  display: block;
}

.guishadui h1 {
  font-size: 45px;
  line-height: 50px;
  font-weight: 500;
  font-family: 'kai';
  text-align: center;
  color: #df0b0be5;
  text-shadow: 0 0 10px #0f0000f3;
  margin-top: 50px;
}

.guishadui p {
  font-size: 20px;
  font-weight: 500;
  color: #f2d8d871;
  text-shadow: 0 0 10px #320202c5;
  text-align: center;
  margin-top: 20px;
}

.nr1 {
  width: 900px;
  height: 300px;
  border-radius: 10px;
  display: flex;
  justify-content: center;
  perspective: 500px;
  margin-top: 40px;
}

.item {
  width: 200px;
  height: 280px;
  border-radius: 10px;
  -webkit-box-reflect: below 1px linear-gradient(transparent, #d0cccc5f);
  margin: 0 10px;
  box-shadow: 0 0 20px #980000ce;
}

.item:hover {
  scale: calc(1.1);
  transition: all 0.5s;
  z-index: 100;
  box-shadow: 0 0 20px #970404ce;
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
  width: 200px;
  height: 280px;
  border-radius: 20px;
}

.item p {
  font-size: 22px;
  font-weight: 500;
  width: 145px;
  height: 20px;
  line-height: 20px;
  text-align: center;
  font-family: 'lidao';
  color: #f2c5c5b3;
}

.container {
  height: 2150px;
  width: 1300px;
  margin-top: 120px;
  margin-bottom: 150px;
  background-color: #010000d3;
  box-shadow: 0 0 60px #ac0505;
  border-radius: 70px;
}

.wucan {
  height: 200px;
  width: 950px;
  background-color: #e7dbdb3b;
  border-radius: 10px;
  background-color: #61333395;
  border-radius: 10px;
  display: flex;
  justify-content: space-between;
  box-shadow: 0 0 15px #810101d6;
}

.wucan:hover {
  transform: scale(1.1);
  transition: all 0.5s;
}

.wucan img {
  width: 180px;
  height: 180px;
  border-radius: 95px;
  box-shadow: 0 0 10px #820101c5;
}

.wucan-content {
  margin-left: 30px;
  margin-top: 20px;
  width: 700px;
  height: 200px;
}

.wucan-content h1 {
  font-size: 30px;
  line-height: 30px;
  font-family: 'kai';
  font-weight: 300;
  color: #c50606fb;
  text-shadow: 0 0 2px #720303;
}

.wucan-content p {
  font-size: 20px;
  font-size: 18px;
  color: rgba(249, 231, 231, 0.518);
  text-shadow: 0 0 5px #2e0202e8;
  margin-top: 10px;
  line-height: 25px;
}

.shangxian {
  width: 100%;
  height: 100px;
  line-height: 50px;
}

.shangxian h1 {
  margin-bottom: 20px;
  font-size: 50px;
  line-height: 50px;
  font-weight: 500;
  font-family: 'kai';
  text-align: center;
  color: #c10000ed;
  text-shadow: 0 0 1px #0f0000f3;
  margin-top: 30px;
}

.shangxian p {
  font-size: 20px;
  font-weight: 500;
  color: #f2d8d871;
  text-shadow: 0 0 10px #320202c5;
  text-align: center;
}

.shang {
  margin-top: 40px;
  height: 850px;
  flex-direction: column;
  display: flex;
  justify-content: space-between;
}

.nr3 {
  width: 1000px;
  height: 400px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
}

.nr3 ul {
  list-style: none;
  width: 1000px;
  height: 400px;
  display: flex;
  justify-content: space-evenly;
}

.nr3 li {
  width: 280px;
  height: 380px;
  border-radius: 20px;
  transform-style: preserve-3d;
  position: relative;
  transition: all 0.5s;
  box-shadow: 0 0 10px #640202ec;
}

.nr3 li:hover {
  transform: rotateX(90deg);
  transition: all 0.5s;
}

ul li span {
  width: 280px;
  height: 380px;
  position: absolute;
  top: 0;
  left: 0;
}

.bottom {
  width: 280px;
  height: 380px;
  border-radius: 20px;
  background-color: #07000066;
  display: flex;
  flex-direction: column;
  transform: translateY(90px) rotateX(-90deg);
  box-shadow: 0 0 10px #800505b3;
}

.front {
  width: 280px;
  height: 380px;
  border-radius: 20px;
  transform: translateZ(90px);
}

.front img {
  width: 280px;
  height: 380px;
  border-radius: 20px;
}

.bottom h1 {
  font-size: 30px;
  line-height: 30px;
  font-family: 'kai';
  font-weight: 300;
  color: #c10707fb;
  text-shadow: 0 0 10px #720303;
  text-align: center;
  margin-top: 20px;
}

.bottom p {
  font-size: 20px;
  line-height: 30px;
  font-size: 18px;
  color: rgba(249, 231, 231, 0.518);
  text-shadow: 0 0 5px #2e0202e8;
  margin-top: 10px;
  line-height: 25px;
  text-align: center;
}

.nr2-1 {
  width: 1000px;
  height: 230px;
  display: flex;
  justify-content: space-evenly;
  margin-top: 20px;
  -webkit-box-reflect: below 0px linear-gradient(transparent, #00000049);
}

.nr2-2 {
  width: 540px;
  height: 230px;
  display: flex;
  justify-content: space-evenly;
  margin-top: 70px;
  -webkit-box-reflect: below 0px linear-gradient(transparent, #00000048);
}

.yuan1 {
  width: 180px;
  height: 230px;
  border-radius: 65px;
}

.yuan1 h1 {
  font-size: 16px;
  font-weight: bold;
  color: #a00707;
}

@font-face {
  font-family: 'kai';
  src: url(./阿里妈妈东方大楷/AlimamaDongFangDaKai-Regular.woff2);
}

.yuan1 h1 {
  font-family: 'kai';
  font-size: 25px;
  font-weight: 100;
  color: #a70303dc;
  margin-top: 10px;
  text-align: center;
  text-shadow: 0 0 10px #9a0909;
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
  width: 180px;
  height: 180px;
  border-radius: 50%;
  box-shadow: 0 0 5px #980000;
  border: 5px solid #5f0404;
}
</style>
