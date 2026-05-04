<template>
  <van-sidebar v-model="active" @change="onChange" class="tabbar">
    <van-sidebar-item title="进度" />
    <van-sidebar-item title="每日" />
    <van-sidebar-item title="问答" />
  </van-sidebar>
  <van-floating-bubble icon="star" @click="handleRate" />
  <van-dialog
    v-model:show="show"
    title="评价"
    show-cancel-button
    @confirm="onConfirm"
    @closed="onClose"
    class="dialog"
  >
    <van-rate
      v-model="score"
      :size="25"
      color="#ffd21e"
      void-icon="star"
      void-color="#eee"
      allow-half
    />
  </van-dialog>
  <main>
    <RouterView />
  </main>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { showToast } from "vant";

const router = useRouter();
const active = ref();
const show = ref(false);
const score = ref(0);

const sideMap = {
  0: "/",
  1: "/daily",
  2: "/question",
};

const onChange = (index) => {
  router.push(sideMap[index]);
};

const handleRate = () => {
  show.value = true;
};

const onConfirm = () => {
  showToast({
    message: "感谢您的评价",
    icon: "smile",
  });
};

const onClose = () => {
  score.value = 0;
};
</script>

<style lang="less">
.tabbar {
  position: relative;
  z-index: 2;
  flex-shrink: 0;
  height: 100vh;
  padding-top: 80px;
  border-right: 1px dashed var(--main-color);
  background: url(./assets/images/logo.png) top 290px center no-repeat;
  background-size: 88% auto;
  overflow-y: initial;

  .van-sidebar-item {
    border-top: 1px dashed var(--main-color);
    border-bottom: 1px dashed var(--main-color);
    overflow: initial;
  }

  .van-sidebar-item--select {
    &:before {
      left: auto;
      right: 0;
      box-shadow: 3px 0 2px rgba(181, 126, 52, .2);
    }
  }
}

.dialog {
  .van-dialog__content {
    display: flex;
    justify-content: center;
    padding: 20px 0 20px;
  }
}

main {
  flex: 1;
  height: 100vh;
}

.wrap {
  width: 100%;
  height: 100%;
  overflow: auto;
  padding: 30px 16px 80px;
}
</style>
