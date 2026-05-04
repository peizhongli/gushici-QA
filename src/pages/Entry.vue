<template>
  <div class="wrap">
    <h1>
      <div class="title"><van-icon name="smile-o" />欢迎回来</div>
      <p>{{ today }}</p>
    </h1>
    <van-search
      v-model="searchValue"
      placeholder="请输入诗词关键词"
      clearable
      :maxlength="10"
      @search="handleSearch"
    />
    <div class="circle-wrap">
      <p>每日学习进度</p>
      <van-circle
        :current-rate="progress.daily"
        :clockwise="false"
        :stroke-width="60"
        size="120px"
        :text="dailyProgressText"
      />
    </div>
    <div class="circle-wrap">
      <p>问答测试进度</p>
      <van-circle
        :current-rate="progress.test"
        :clockwise="false"
        :stroke-width="60"
        size="120px"
        :text="testProgressText"
      />
    </div>
    <div class="today-wrap">
      <p class="title">- 历史上的今天 -</p>
      <ul>
        <li v-for="(item, index) in todayList" :key="index" class="today-item">
          <p>{{ item.date }}</p>
          <p>{{ item.title }}</p>
        </li>
      </ul>
    </div>
    <van-action-sheet
      v-model:show="show"
      :title="`【${searchValue}】的结果`"
      @closed="handleClose"
    >
      <div class="content-wrap">
        <div class="content" v-for="(item, index) in searchRes" :key="index">
          <p>《{{ item.title }}》{{ item.author }}</p>
          <p>{{ item.content }}</p>
        </div>
      </div>
    </van-action-sheet>
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref, computed } from "vue";
import { showFailToast } from "vant";
import dayjs from "dayjs";
import { $get } from "../service";

const todayList = ref([]);
const progress = ref({ daily: 0, test: 0 });
const searchValue = ref("");
const searchRes = ref([]);
const show = ref(false);

const dailyProgressText = computed(() => `${progress.value.daily.toFixed(0)}%`);
const testProgressText = computed(() => `${progress.value.test.toFixed(0)}%`);
const today = dayjs().format("YYYY年MM月DD日");

const getToday = async () => {
  try {
    const { code, result } = await $get("/lishi/index", {
      date: dayjs().format("MMDD"),
    });
    if (code === 200) {
      todayList.value = result.list.map((i) => ({
        ...i,
        date: dayjs(i.lsdate).format("YYYY年MM月DD日"),
      }));
    }
  } catch (error) {
    console.log("error :>> ", error);
  }
};

const initProgress = async () => {
  const dailyProgress = Math.floor(Math.random() * 100);
  const testProgress = Math.floor(Math.random() * 100);
  progress.value = {
    daily: dailyProgress,
    test: testProgress,
  };
};

const handleSearch = async () => {
  if (!searchValue.value) {
    showFailToast("请输入关键字");
    return;
  }
  show.value = true;
  try {
    const { code, result } = await $get("/poetries/index", {
      word: searchValue.value,
      num: 10,
    });
    if (code === 200) {
      searchRes.value = result.list;
    }
  } catch (error) {
    console.log("error :>> ", error);
  }
};

const handleClose = () => {
  show.value = false;
  searchRes.value = [];
};

onMounted(() => {
  initProgress();
  getToday();
});
</script>
<style lang="less" scoped>
.wrap {
  background: var(--light-color) url(/public/images/1.jpg) no-repeat;
  background-size: cover;
  background-blend-mode: soft-light;

  &:deep(.van-search) {
    margin: 10px 0;
  }
}

.circle-wrap {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 20px;

  p {
    margin-right: 30px;
    font-size: 18px;
    color: var(--main-color);
    writing-mode: vertical-rl;
  }
}

h1 {
  display: flex;
  justify-content: space-between;
  align-items: center;

  .title {
    font-size: 22px;
  }

  p {
    font-size: 16px;
    font-weight: normal;
  }

  &:deep(.van-icon) {
    margin-right: 4px;
  }
}

.today-wrap {
  margin-top: 30px;
  padding-top: 20px;
  box-shadow: 0 0 3px 0 var(--main-color);
  border-radius: 3px;
  background-color: rgba(255, 255, 255, 0.15);

  .title {
    text-align: center;
    font-size: 20px;
  }

  ul {
    padding: 10px 25px 25px;
  }

  .today-item {
    p {
      text-align: center;
      padding: 2px 0;
      font-size: 16px;
      border-bottom: 1px solid var(--main-color);
    }
  }
}

.content-wrap {
  height: 60vh;
  padding: 0 20px 10px;
  overflow: auto;

  .content {
    padding: 10px 0;

    & + .content {
      border-top: 1px dashed var(--main-color);
    }
  }

  p {
    & + p {
      margin-top: 5px;
      text-indent: 2em;
    }
  }
}
</style>
