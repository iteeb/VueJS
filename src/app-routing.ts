import { createRouter, createWebHistory } from 'vue-router';
import Home from './components/Home.vue';
import Login from './components/Login.vue';
import Register from './components/Register.vue';

const myRoutes = [
  {
    path: "/",
    name: "pageAccueil",
    component: Home,
  },
  {
    path:"/login",
    name:"pageLogin",
    component: Login,
  },
  {
    path: "/register",
    name: "pageRegister",
    component: Register,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes: myRoutes,
})

export default router