import { createRouter, createWebHistory } from "vue-router";
import BlogGallery from "../components/BlogGallery.vue";
import BlogDetail from "../components/BlogDetail.vue";
import BlogEdit from "../components/BlogEdit.vue";
import BlogAdd from "../components/BlogAdd.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: BlogGallery },
    { path: "/tag/:tag", component: BlogGallery },
    { path: "/blog/:id", component: BlogDetail },
    { path: "/blog/:id/edit", component: BlogEdit },
    { path: "/blog/new", component: BlogAdd },
  ],
});

export default router;
