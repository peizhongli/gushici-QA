import { createMemoryHistory, createRouter } from "vue-router";
import Entry from "../pages/Entry.vue";
import Daily from "../pages/Daily.vue";
import Question from "../pages/Question.vue";

const routes = [
  { path: "/", component: Entry },
  { path: "/daily", component: Daily },
  { path: "/question", component: Question },
];

const router = createRouter({
  history: createMemoryHistory(),
  routes,
});

export default router;
