<template>
  <div class="wrap">
    <h1>今日学习清单</h1>
    <van-checkbox-group
      v-model="checked"
      :bind-group="false"
      class="check-wrap"
      @change="onChange"
    >
      <van-checkbox
        v-for="(item, index) in songCiList"
        :key="index"
        :name="index"
      >
        <p>《{{ item.title }}》{{ item.author }}</p>
        <div v-show="!checked.includes(index)">
          <p class="content" v-html="item.content"></p>
          <img :src="`/public/images/${index + 1}.jpg`" alt="" />
        </div>
      </van-checkbox>
    </van-checkbox-group>
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref } from "vue";
import { showImagePreview, showToast } from "vant";
import { $get } from "../service";

const songCiList = ref([]);
const checked = ref([]);

const getSongCi = async () => {
  try {
    const { code, result } = await $get("/songci/index", {
      num: 5,
    });
    if (code === 200) {
      songCiList.value = result.list;
    }
  } catch (error) {
    console.log("error :>> ", error);
  }
};

const onChange = () => {
  if (checked.value.length === songCiList.value.length) {
    showToast({
      message: "恭喜你\n全部完成啦",
      icon: "good-job",
    });
  }
};

onMounted(() => {
  getSongCi();
});
</script>
<style lang="less" scoped>
.wrap {
  background: var(--light-color) url(/public/images/2.jpg) no-repeat;
  background-size: cover;
  background-blend-mode: soft-light;
}
h1 {
  font-size: 20px;

  &::after {
    content: "记住后【点击】完成它吧~";
    display: block;
    margin-top: 3px;
    font-weight: normal;
    font-size: 15px;
  }
}
.check-wrap {
  margin-top: 20px;
  &:deep(.van-checkbox) {
    align-items: flex-start;
  }

  &:deep(.van-checkbox + .van-checkbox) {
    margin-top: 10px;
  }

  &:deep(.van-checkbox[aria-checked="true"]) {
    text-decoration: line-through;
  }

  .content {
    padding-top: 5px;
    text-indent: 2em;
  }

  img {
    margin: 5px auto;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
