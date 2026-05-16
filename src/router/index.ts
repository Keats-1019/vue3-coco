import { createRouter, createWebHistory } from 'vue-router'

import LoginLayout from '@/layouts/LoginLayout.vue'
import ThemeALayout from '@/layouts/ThemeALayout.vue'
import ThemeBLayout from '@/layouts/ThemeBLayout.vue'
import ThemeACapsule from '@/layouts/ThemeACapsule.vue'

import LoginView from '@/views/LoginView.vue'

import ThemeAHome from '@/views/themeA/ThemeAHome.vue'

import ThemeAEpisode from '@/views/themeA/ThemeAEpisode.vue'
import ThemeAPerson from '@/views/themeA/ThemeAPerson.vue'

import ThemeBRecommend from '@/views/themeB/ThemeBRecommend.vue'
import ThemeBNorth from '@/views/themeB/ThemeBNorth.vue'
import ThemeBSouth from '@/views/themeB/ThemeBSouth.vue'
import ThemeBMid from '@/views/themeB/ThemeBMid.vue'
import ThemeBNation from '@/views/themeB/ThemeBNation.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/login' },
    { path: '/capsule', name: 'capsuleA', component: ThemeACapsule },
    {
      path: '/login',
      component: LoginLayout,
      children: [{ path: '', name: 'login', component: LoginView }],
    },
    {
      path: '/theme-a',
      component: ThemeALayout,
      children: [
        { path: '', name: 'homeA', component: ThemeAHome },

        { path: 'episode', name: 'episodeA', component: ThemeAEpisode },
        { path: 'person', name: 'personA', component: ThemeAPerson },
      ],
    },
    {
      path: '/theme-b',
      component: ThemeBLayout,
      children: [
        { path: '', name: 'recommendB', component: ThemeBRecommend },
        { path: 'north', name: 'northB', component: ThemeBNorth },
        { path: 'south', name: 'southB', component: ThemeBSouth },
        { path: 'mid', name: 'midB', component: ThemeBMid },
        { path: 'nation', name: 'nationB', component: ThemeBNation },
      ],
    },
  ],
})

export default router
