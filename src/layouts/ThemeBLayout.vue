<template>
  <div class="theme-b-layout">
    <div class="bg-layer"></div>
    <div class="container">
      <div class="header">
        <div class="head1">
          <h1 class="jieshao">coco旅游介绍</h1>
          <img src="/images/指示牌.png" alt="" width="40px" height="40px" />
        </div>
        <div class="head2">
          <input type="text" placeholder="请输入搜索内容" />
          <a href=""><img src="/images/搜索.png" alt="" width="30px" height="30px" /></a>
        </div>
        <div class="head3">
          <router-link to="/login">登录→</router-link>
        </div>
      </div>
      <div class="nav">
        <div class="navleft">
          <table>
            <tbody>
              <tr>
                <td class="n1td1">
                  <img
                    class="n1td2img"
                    src="/images/推荐 (1).png"
                    alt=""
                    width="30px"
                    height="30px"
                  />
                  <router-link to="/theme-b">推荐</router-link>
                </td>
              </tr>
              <tr class="n1td2tr">
                <td class="n1td2">
                  <img
                    class="n1td2img"
                    src="/images/国内游.png"
                    alt=""
                    width="30px"
                    height="30px"
                  />国内游
                  <div class="n1td2div1">
                    <router-link to="/theme-b/north">北方地区</router-link>
                  </div>
                  <div class="n1td2div2"><router-link to="/theme-b/mid">中原地区</router-link></div>
                  <div class="n1td2div3">
                    <router-link to="/theme-b/south">南方地区</router-link>
                  </div>
                </td>
              </tr>
              <tr>
                <td class="n1td3">
                  <img
                    class="n1td2img"
                    src="/images/国际游.png"
                    alt=""
                    width="30px"
                    height="30px"
                  />
                  <router-link to="/theme-b/nation">国际游</router-link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <router-view />
      </div>
      <div class="footer">
        <div class="footer1">
          <p>联系电话:010-66666666</p>
          <p>邮箱:coco@coco.com</p>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup></script>
<style scoped>
.bg-layer {
  position: fixed;
  inset: 0;
  background-image: url('/images/费尔班克斯的极光.jpg/');
  background-size: cover;
  background-repeat: no-repeat;
  z-index: -1;
}

.theme-b-layout {
  width: 100vw;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow-x: hidden;
}
* {
  margin: 0;
  padding: 0;
}

@font-face {
  font-family: 'lidao';
  src: url(./阿里妈妈刀隶体/AlimamaDaoLiTi.woff2);
}

@font-face {
  font-family: 'kai';
  src: url(./阿里妈妈东方大楷/AlimamaDongFangDaKai-Regular.woff2);
}

.container {
  width: 1000px;
  height: 1200px;
  border-radius: 20px;
  background-color: #ffffff3d;
}

.header {
  width: 900px;
  height: 70px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  border-bottom: 2px dashed #52edac;
}

.head1 {
  height: 70px;
  width: 300px;
  line-height: 70px;
  position: relative;
}

.head1 h1 {
  font-size: 30px;
  line-height: 70px;
  position: relative;
}

.head1 img {
  position: absolute;
  top: 15px;
  left: 180px;
}

.jieshao {
  color: #8bf8c0;
  font-family: 'lidao';
  font-weight: 500;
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

.jieshao::after {
  content: 'coco旅游介绍';
  position: absolute;
  top: 0;
  left: 0;
  color: transparent;
  background-image: linear-gradient(to right, #f87ae7, #f2c849, #2ec67a);
  background-clip: text;
  clip-path: circle(20% at 0% 50%);
  animation: circle 3s infinite alternate backwards;
  transition: all 0.3s;
}

.head2 {
  height: 70px;
  width: 400px;
  line-height: 70px;
  position: relative;
}

.head3 {
  width: 120px;
  height: 50px;
  margin-top: 10px;
  color: #ffffff;
  background-color: #1be5e536;
  border-radius: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 0 10px #40f8cd;
}

.head3 a {
  text-decoration: none;
  font-size: 33px;
  font-family: 'lidao';
  line-height: 50px;
  position: relative;
}

.head3 a::after {
  content: '登录→';
  position: absolute;
  top: 0;
  left: 0;
  color: transparent;
  background: linear-gradient(to right, #bdfa95, #93e6ff, #f2f490, #ee8fff, #6efbe3);
  background-clip: text;
}

.head3:hover {
  transform: scale(1.1) translate(0, -5px);
  transition: all 0.5s;
  box-shadow: 0 0 10px #ffffff;
}

.head2 input {
  width: 400px;
  height: 35px;
  border-radius: 20px;
  border: 2px solid #34960a;
  margin-right: 100px;
  line-height: 70px;
  background-color: #ffffff;
  outline: none;
}

.head2 input::placeholder {
  font-size: 16px;
  margin-top: 10px;
  color: #094985;
  opacity: 0.8;
  padding-left: 70px;
}

.head2 a {
  position: absolute;
  top: 10px;
  left: 20px;
  width: 30px;
  height: 30px;
}
.head2 img {
  position: absolute;
  top: 10px;
  left: 5px;
}

.nav {
  width: 900px;
  height: 1000px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  margin-top: 30px;
}

.navright {
  width: 750px;
  height: 1000px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.navleft {
  width: 150px;
  height: 1000px;
  border-right: 2px dashed #23d8d8;
}

.nav td:hover {
  color: #ffffff;
}

.n1td1 {
  height: 80px;
  position: relative;
}

.n1td1 a {
  height: 80px;
  line-height: 80px;
  line-height: 80px;
  font-weight: 100;
  font-size: 25px;
  font-family: 'kai';
  text-decoration: none;
  outline: none;
  border: none;
}

.n1td1 a:hover {
  color: #ffffff;
}

.n1td2:hover {
  color: #ffffff;
}

.n1td3 a:hover {
  color: #ffffff;
}

.n1td2img {
  position: absolute;
  left: -35px;
  top: 20px;
}

.n1td3 a {
  text-decoration: none;
  height: 80px;
  line-height: 80px;
  font-weight: 100;
  font-size: 25px;
  font-family: 'kai';
}

.n1td3 {
  position: relative;
}

.n1td3 a:focus {
  color: #ffffff;
}

.n1td2 {
  height: 80px;
  line-height: 80px;
  position: relative;
  font-weight: 100;
  font-size: 25px;
  font-family: 'kai';
  position: relative;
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

.n1td2div1 a {
  text-decoration: none;
  color: #ffffffcc;
  font-size: 15px;
}

.n1td2tr {
  height: 150px;
}

.navleft tr {
  width: 200px;
  height: 100px;
  display: flex;
  justify-content: left;
  align-items: center;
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
  width: 200px;
  margin: 0 auto;
  height: 20px;
  position: absolute;
  top: 10px;
  left: 400px;
}
</style>
