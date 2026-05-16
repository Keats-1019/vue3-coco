<template>
  <div class="bbooddyya">
    <button class="btn" @click="goHome">登录</button>
    <div class="containerone">
      <div class="container">
        <div class="header">
          <ul id="nav">
            <li class="line" ref="lineEl"></li>
            <!-- <li><router-link to="/theme-a">背景</router-link></li>
            <li><router-link to="/theme-a/person">角色</router-link></li>
            <li><router-link to="/capsule">经典海报</router-link></li>
            <li><router-link to="/theme-a/episode">剧集介绍</router-link></li> -->
            <li v-for="item in navItems" :key="item.path">
              <!-- 路由两种写法
               每个栏path都是不同的 可以作为key
字符串写法：<RouterLink to="/home">首页</RouterLink>
对象写法：<RouterLink :to="{ path: '/home', query: { id: 1 } }">首页</RouterLink>，
对象写法可以携带参数（query 或 params） -->
              <router-link
                :to="item.path"
                @mouseenter="handleMouseEnter"
                @mouseleave="handleMouseLeave"
                >{{ item.title }}</router-link
              >
              <!-- 绑定鼠标事件（移入移出） 实现line追踪 -->
            </li>
          </ul>
        </div>
        <router-view />
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { useRouter } from 'vue-router'
import { ref } from 'vue'

const router = useRouter()

// 导航菜单配置
const navItems = [
  { title: '背景', path: '/theme-a' },
  { title: '角色', path: '/theme-a/person' },
  { title: '经典海报', path: '/capsule' },
  { title: '剧集介绍', path: '/theme-a/episode' },
]
// 防止类型报错，这指的是null和html元素都可以
const lineEl = ref<HTMLElement | null>(null)

// lineEl.value === null 只判断 null。
// 但 !lineEl.value 会判断所有“假值”，包括：
// null
// undefined
// false
// 0
// ''（空字符串）
// NaN

const handleMouseEnter = (event: MouseEvent) => {
  const target = event.currentTarget as HTMLElement
  // 拿到当前移入的 router-link
  // ts中的类型判断：as HTMLElement
  if (!lineEl.value) return
  // 如果下划线为

  // 获取宽和相对于左边偏移量
  const width = target.offsetWidth
  const left = target.offsetLeft

  // 使用
  lineEl.value.style.width = `${width}px`
  lineEl.value.style.left = `${left}px`
}

// 鼠标移出时，下划线消失，也就是前面获取的宽左为0
const handleMouseLeave = () => {
  if (!lineEl.value) return
  // 假值跳出，详细解释看鼠标移入函数里面注释
  lineEl.value.style.width = '0'
  lineEl.value.style.left = '0'
}

function goHome() {
  router.push({ name: 'login' }) // 跳转到登录页
}
</script>
<style scoped>
* {
  margin: 0;
  padding: 0;
}

.bbooddyya {
  background-image: url(./images/hezhao2.jpg);
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  overflow-x: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  width: 100vw;
  height: 100vh;
}

@font-face {
  font-family: 'lidao';
  src: url(./阿里妈妈刀隶体/AlimamaDaoLiTi.woff2);
}

@font-face {
  font-family: 'kai';
  src: url(./阿里妈妈东方大楷/AlimamaDongFangDaKai-Regular.woff2);
}

.btn {
  position: absolute;
  top: 2%;
  left: 5%;
  width: 120px;
  height: 60px;
  background-color: #57070cd6;
  border-radius: 20px;
  box-shadow: 0 0 10px #ac0505;
  color: #f11822;
  border: none;
  font-family: 'kai';
  font-size: 25px;
  font-weight: 100;
  cursor: pointer;
}

.btn:hover {
  scale: calc(1.2);
}

.containerone {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
}

.container {
  height: 2300px;
  width: 1300px;
  margin: 0 auto;
  background-color: #010000d3;
  box-shadow: 0 0 60px #ac0505;
  border-radius: 70px;
}

.header {
  height: 120px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #150101ad;
  border-radius: 70px;
}

/* 为 ul 设置相对定位，作为下划线的定位参考 */
.header ul {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 130px;
  list-style: none;
}

/* 下划线样式 - 绝对定位相对于 ul */
.line {
  position: absolute;
  bottom: -5px;
  height: 3px;
  background-color: #f11822;
  transition: all 0.3s ease;
  width: 0;
  left: 0;
  z-index: 2;
  border-radius: 2px;
  box-shadow: 0 0 6px #ff4444;
}

.header ul li {
  list-style: none;
  font-size: 40px;
  color: #dc0d0daf;
  font-family: 'lidao';
  text-shadow: 0 0 10px #5e0202af;
}

.header ul li a {
  text-decoration: none;
  color: #dc0d0daf;
  transition: all 0.2s;
  display: inline-block;
}

.header ul li a:hover {
  color: #f11822;
  text-shadow: 0 0 8px #ff0000;
}
</style>
