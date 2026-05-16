<template>
  <div class="b-mid">
    <div class="bg-layer"></div>
    <div class="navright">
      <div class="nr1item">
        <img src="/images/二里头遗址.jpg" alt="" />
        <p>
          二里头遗址被认为是东亚大陆最早的广域王权国家遗存，通常被誉为“华夏第
          一王都”。它是探索中国早期文明和国家起源的重要遗址，揭示了夏朝的政
          治、经济和文化发展。该遗址的发现为研究夏文化、夏商王朝的历史提供了 重要的实证依据。
        </p>
      </div>
      <div class="nr1item">
        <img src="/images/龙门石窟2.jpg" alt="" />
        <p>
          龙门石窟位于河南省洛阳市，是中国三大石窟之一，拥有丰富的佛教
          艺术和深厚的历史文化价值，被联合国教科文组织列为世界文化遗
          产。龙门石窟的开凿始于北魏孝文帝迁都洛阳之际(公元493年)，历经东魏、西
          魏、北齐、隋、唐、五代、宋等多个朝代,持续了超过400年。至今,龙门石
        </p>
      </div>
      <div class="nr1item">
        <img src="/images/老君山.jpg" alt="" />
        <p>
          老君山，本名景室山,位于河南省洛阳市栾川县,海拔2297米,是八百里伏牛山脉的主峰。它是道教主流全真派的圣地，历史上被尊称为太上老君的李耳曾在此修炼。自北魏以来,老君山一直是香客朝拜的重要地点,山顶的太清观始建于北魏时期
        </p>
      </div>
      <div class="nr1item">
        <img src="/images/开封府.jpg" alt="" />
        <p>
          北宋京都官吏行政、司法的衙署
          开封府位于河南省开封市鼓楼区包公东湖北岸，是北宋京都官吏行政、司法的衙署
          被誉为天下首府。开封府始建于五代(公元907年), 历史上，这
          里曾是北宋的都城，包拯(包青天)曾在此任职，执法严明，清正洁，使得开封府名 垂青史。
        </p>
      </div>
      <div class="nr1item">
        <img src="/images/嵩山少林.jpg" alt="" />
        <p>
          嵩山少林寺是中国佛教禅宗的祖庭和武术的发源地
          嵩山少林寺是中国佛教禅宗的祖庭和武术的发源地，位于河南省登封市嵩山
          五乳峰下。少林寺始建于北魏太和十九年(公元495年)，因其坐落在少室山
          的密林之中而得名。少林寺不仅是佛教的重要寺院，也是中国功夫的象征，
          享有“天下第一名刹”的美誉。
        </p>
      </div>
      <div class="nr1item">
        <img src="/images/清明上河园.jpg" alt="" />
        <p>
          清明上河园位于河南省开封市，是一座以宋代画家张择端的名画《清明上河
          图》为蓝本,按照1:1的比例复原的大型历史文化主题公园。是国家首批5A级旅游
          景区和中国非物质文化遗产展演基地。清明上河园始建于北宋仁宗皇祐四年
          (公元1042年)，曾是北宋首都汴京的皇家园林之一.
        </p>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts"></script>
<style scoped>
.b-mid {
  position: relative;
  width: 100%;
  height: 100%;
}
.bg-layer {
  position: fixed;
  inset: 0;
  background-image: url('/images/老君山2.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  z-index: -1;
}
.n1td2 {
  color: #23d8d8;
}
.n1td3 a {
  color: black;
}

.navright {
  display: flex;
  flex-direction: column;
  margin-left: 10px;
}

.nr1item {
  height: 160px;
  width: 740px;
  background-color: #ededed3b;
  display: flex;
  justify-content: space-between;
  border-radius: 10px;
  background-color: #ffffff46;
  border-radius: 10px;
  display: flex;
  justify-content: space-around;
  box-shadow: 0 0 15px #1659e88c;
  margin-top: 10px;
}

.nr1item:hover {
  transform: scale(1.2);
  box-shadow: 0 0 15px #748ffc;
  z-index: 1;
  transition: all 0.5s;
}

.n1td1 a {
  color: black;
}

.navright:hover .nr1item:not(:hover) {
  transform: perspective(500px) scale(0.9) rotateX(-6deg);
  transition: all 0.5s;
}

.navright .nr1item:hover ~ .nr1item {
  transform: perspective(500px) scale(0.9) rotateX(6deg);
  transition: all 0.5s;
}

.nr1item p {
  font-size: 14px;
  color: #000000;
  width: 390px;
  height: 140px;
  margin-top: 10px;
  line-height: 25px;
}

.nr1item img {
  width: 340px;
  height: 160px;
  border-radius: 5px;
}

.nr2-1 {
  width: 745px;
  height: 150px;
}

.nr2-1:hover {
  transform: scale(1.2);
  transition: all 0.5s;
}

.nr2-1 img {
  width: 300px;
  height: 150px;
  margin-right: 10px;
}

.word {
  width: 445px;
  height: 145px;
}

.title {
  font-size: 20px;
  line-height: 30px;
}
</style>
