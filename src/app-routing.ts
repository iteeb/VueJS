import { createRouter, createWebHistory } from 'vue-router';
import Home from './components/Home.vue';
import Login from './components/Login.vue';
import Register from './components/Register.vue';
import AddBook from './components/AddBook.vue';
import AllBooks from './components/AllBooks.vue';
import Favorite from './components/Favorite.vue';
import AdminDashboard from './components/AdminDashboard.vue';
import EditBook from './components/EditBook.vue';
 
const myRoutes = [
  {
    path: "/",
    name: "pageAccueil",
    component: Home,
  },
  {
    path: "/login",
    name: "pageLogin",
    component: Login,
  },
  {
    path: "/register",
    name: "pageRegister",
    component: Register,
  },
  {
    path: "/addBook",
    name: "pageAddBook",
    component: AddBook,
  },
  {
    path: "/allBooks",
    name: "pageAllBooks",
    component: AllBooks,
  },
  {
    path: "/favorites",
    name: "pageFavoriteBooks",
    component: Favorite,
  },
  {
    path: "/admin/dashboard",
    name: "pageAdminDashboard",
    component: AdminDashboard,
  },
  {
    path: "/admin/edit-book/:id",
    name: "pageAdminEditBook",
    component: EditBook,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes: myRoutes,
})

export default router