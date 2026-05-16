<template>
  <div
    class="denglu min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900/30 to-purple-900/30"
  >
    <div
      class="ktkuang relative w-[600px] h-[600px] rounded-[10%] overflow-hidden transition-all duration-[1s]"
      :style="{ animation: 'ktkuang 2s infinite alternate backwards' }"
    >
      <div class="absolute top-[95px] left-[220px] w-[240px]">
        <h3 class="font-['kai'] font-[250] text-[40px] text-[#4973ffdc] relative">账号登录</h3>
      </div>

      <div class="absolute top-[160px] left-[430px]">
        <a
          href="#"
          class="zhu text-[20px] text-[#4682b4] font-['kai'] hover:scale-110 transition-transform duration-300"
          >注册</a
        >
      </div>

      <form
        @submit.prevent="submitthing"
        class="absolute top-[200px] left-[110px] w-[380px] h-[130px] rounded-[30px] p-5 transition-all duration-[2s] hover:scale-105 hover:bg-[rgba(79,109,155,0.3)]"
        :style="{
          boxShadow: '0 0 25px #6150a1e2',
          border: '3px solid #6982a4d7',
          backgroundColor: '#759fe749',
        }"
      >
        <ul class="list-none space-y-[10px]">
          <li class="flex items-center gap-2 text-[30px] font-['lidao'] font-[560] text-[#358af3]">
            <span>账号：</span>
            <input
              type="text"
              placeholder="请输入账号"
              v-model="username"
              class="absolute left-[120px] top-[20px] w-[200px] h-[35px] outline-none border border-[#7badff] rounded-[20px] font-['lidao'] text-[20px] bg-[#9bb6e5a7] pl-3"
            />
          </li>
          <li class="flex items-center gap-2 text-[30px] font-['lidao'] font-[560] text-[#358af3]">
            <span>密码：</span>
            <input
              type="password"
              placeholder="请输入密码"
              v-model="password"
              class="absolute left-[120px] top-[70px] w-[200px] h-[35px] outline-none border border-[#7badff] rounded-[20px] font-['lidao'] text-[20px] bg-[#9bb6e5a7] pl-3"
            />
          </li>
        </ul>

        <button
          type="submit"
          class="absolute top-[185px] left-[130px] w-[120px] h-[55px] text-[30px] font-['lidao'] font-[560] border-none rounded-[15px] overflow-hidden transition-all duration-200 hover:scale-110 hover:-translate-y-0.5"
          :style="{
            boxShadow: '0 0 10px #4e6ef2',
            color: '#90b2e1',
            background: 'linear-gradient(to right, #4e8fff9b, #6a85ffa4, #4e6ff2a1)',
          }"
        >
          登 录
        </button>
      </form>

      <a
        href="#"
        class="forget absolute top-[340px] left-[370px] text-[20px] font-['kai'] text-[#4e6ef2]"
        >忘记密码？</a
      >
    </div>

    <div
      v-if="showright"
      class="absolute top-[10%] left-1/2 -translate-x-1/2 w-[200px] h-[60px] text-[30px] font-['lidao'] font-[560] text-center leading-[60px] text-[#00b944] bg-[#bbf0f0b5] rounded-[20px]"
    >
      密码正确
    </div>
    <div
      v-if="showerror"
      class="absolute top-[10%] left-1/2 -translate-x-1/2 w-[200px] h-[60px] text-[30px] font-['lidao'] font-[560] text-center leading-[60px] text-[#d61717ea] bg-[#ffb8c5bb] rounded-[20px]"
    >
      密码错误
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const username = ref('')
const password = ref('')
const showright = ref(false)
const showerror = ref(false)

watch([username, password], ([newuser, newpass]) => {
  if ((newuser === '001' || newuser === '002') && newpass === '') {
    showright.value = false
    showerror.value = false
  } else if ((newuser === '001' || newuser === '002') && newpass !== '123456') {
    showright.value = false
    showerror.value = true
  } else if ((newuser === '001' || newuser === '002') && newpass === '123456') {
    showright.value = true
    showerror.value = false
  } else {
    showright.value = false
    showerror.value = false
  }
})

function submitthing() {
  const success = authStore.login(username.value, password.value)
  if (success) {
    router.push({ name: authStore.getRouteName() })
  } else {
    alert('账号不存在')
  }
}
</script>

<style>
@keyframes ktkuang {
  0% {
    box-shadow: 0 0 50px #9d8cff;
  }
  50% {
    box-shadow: 0 0 50px #6db3ff;
  }
  100% {
    box-shadow: 0 0 50px #7fc9ff;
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

.denglu .ktkuang {
  z-index: 1;
  background-size: cover;
  background-color: #1c25325d;
}

h3::after {
  content: '账号登录';
  position: absolute;
  top: 0px;
  left: 0;
  color: transparent;
  background: linear-gradient(to right, #4e8eff, #7f6cff, #4e6ef2, #5fc9ff, #6aafff);
  background-clip: text;
  clip-path: circle(20% at 0% 50%);
  animation: circle 3s infinite alternate backwards;
  transition: all 0.5s;
}

.zhu::after {
  content: '注册';
  position: absolute;
  top: 0;
  left: 0;
  color: transparent;
  background: linear-gradient(to right, #4e8eff, #7f6cff, #4e6ef2, #3d95c2, #477bb8);
  background-clip: text;
  font-family: 'kai';
}

.forget::after {
  content: '忘记密码？';
  position: absolute;
  top: 0;
  left: 0;
  color: transparent;
  background: linear-gradient(to right, #4e8eff, #7f6cff, #4e6ef2, #3a91bd, #6a85ff);
  background-clip: text;
  font-size: 20px;
  font-family: 'kai';
}

.ktkuang form input::placeholder {
  font-size: 20px;
  color: rgb(88, 100, 230);
  font-family: 'lidao';
}

.ktkuang form input:hover::placeholder {
  transform: translateX(60px);
  transition: all 0.5s;
}

.ktkuang button:hover {
  box-shadow: 0 0 20px #8a4fd2e1;
}
</style>
