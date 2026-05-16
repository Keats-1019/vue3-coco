<template>
  <div class="bbooddyy">
    <div class="denglu">
      <router-view />
      <!-- 全局 要是<RouterView />、<RouterLink></RouterLink>还得导入 -->
    </div>
  </div>
</template>
<script lang="ts" setup></script>
<style scoped>
* {
  margin: 0;
  padding: 0;
}

:root {
  --yellow: #7fc9ff;
  --pink: #aad0ff;
  --purple: #9d8cff;
  --meipink1: #6db3ff;
  --meipinik2: #4682b4;
  --meipink3: #4e6ef2;
}

@keyframes body {
  0% {
    background: #aad0ff;
  }
  20% {
    background: #7fc9ff;
  }
  50% {
    background: #6db3ff;
  }
  70% {
    background: #9d8cff;
  }
  99.999% {
    background: #5f9eff;
  }
  100% {
    background: #4e6ef2;
  }
}
@keyframes ktkuang {
  0% {
    box-shadow: 0 0 50px var(--purple);
  }

  50% {
    box-shadow: 0 0 50px var(--meipink1);
  }

  100% {
    box-shadow: 0 0 50px var(--yellow);
  }
}

@keyframes tou {
  0% {
    opacity: 0;
  }

  100% {
    opacity: 100%;
  }
}
.bbooddyy {
  width: 100vw;
  height: 100vh;
  background: url(/images/冷色2.jpg);
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  overflow: hidden;
}
.denglu {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  perspective: 1000px;
  animation: tou 3s 1 alternate forwards;
}
</style>
