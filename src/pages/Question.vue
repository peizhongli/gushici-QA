<template>
  <div class="wrap">
    <van-notice-bar
      scrollable
      left-icon="fire-o"
      :text="`当前有${count}人正在参与知识问答!`"
    />
    <div class="progress-wrap">
      作答进度：
      <van-progress :percentage="percentage" />
    </div>
    <div class="content-wrap">
      <van-button round type="primary" :class="btnClass" @click="handleClick">{{
        btnText
      }}</van-button>
    </div>
    <van-dialog
      v-model:show="answerShow"
      :title="progress"
      confirm-button-text="下一题"
      :before-close="checkAll"
      @confirm="handleConfirm"
    >
      <van-loading v-if="loading" vertical color="#b57e34">
        <template #icon>
          <van-icon name="star-o" size="30" color="#b57e34" />
        </template>
        题目加载中...
      </van-loading>
      <div class="question-wrap" v-else>
        <van-count-down class="counter" :time="time" />
        <p>{{ question.question }}</p>
        <van-radio-group
          v-model="checked"
          :bind-group="false"
          class="check-wrap"
          :disabled="disabled"
          @change="onChange"
        >
          <van-radio
            v-for="(item, index) in ['a', 'b', 'c']"
            :key="index"
            :name="item"
            shape="dot"
            :checked-color="checkCorrect(item) ? '#348ee9' : '#e46962'"
          >
            {{ item.toUpperCase() }}.
            {{ question[`answer_${item}`] }}
          </van-radio>
        </van-radio-group>
        <p v-show="disabled">
          <span
            :style="{
              color: checkCorrect(checked) ? '#348ee9' : '#e46962',
            }"
            >{{ checkCorrect(checked) ? "回答正确！" : "回答错误！" }}</span
          >{{ question.analytic }}
        </p>
      </div>
    </van-dialog>
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref, computed } from "vue";
import { showToast, showSuccessToast } from "vant";
import { $get } from "../service";

const count = Math.floor(Math.random() * 100);
const total = 5;

const question = ref({ correct: "" });
const done = ref(0);
const answerShow = ref(false);
const time = ref(60 * 1000);
const countDown = ref(null);
const loading = ref(false);
const disabled = ref(false);
const checked = ref("");
const prized = ref(false);

const percentage = computed(() => (done.value / total) * 100);
const progress = computed(() => `${done.value + 1} / ${total}`);
const btnText = computed(() => {
  if (prized.value) {
    return "已开奖";
  } else if (done.value === total) {
    return "待开奖";
  } else {
    return "立即开始";
  }
});
const btnClass = computed(() => {
  const classList = ["start-btn"];
  if (prized.value) {
    classList.push("done");
  } else if (done.value === total) {
    classList.push("scale", "success");
  } else {
    classList.push("scale");
  }
  return classList;
});

const checkCorrect = (val) => val === question.value.correct;
const getBtnClick = () => {};
const getQuestion = async () => {
  loading.value = true;
  question.value = { correct: "" };
  try {
    const { code, result } = await $get("/scwd/index");
    if (code === 200) {
      question.value = { ...result, correct: result.answer.toLowerCase() };
    }
  } catch (error) {
    console.log("error :>> ", error);
  } finally {
    loading.value = false;
  }
};

const onChange = () => {
  disabled.value = true;
};

const startAnswer = () => {
  answerShow.value = true;
  getQuestion();
};

const handleClick = () => {
  if (percentage.value < 100) {
    startAnswer();
  } else {
    showToast({
      message: "恭喜获得\n小红花 × 1",
      icon: "gift",
    });
  }
};

const handleConfirm = () => {
  if (done.value + 1 === total) {
    showSuccessToast("全部完成！");
    answerShow.value = false;
  } else {
    disabled.value = false;
    checked.value = "";
    getQuestion();
  }
  done.value += 1;
};

const checkAll = () => done.value === total;
</script>
<style lang="less" scoped>
.wrap {
  padding: 0;
  background: var(--light-color) url(/public/images/5.jpg) no-repeat;
  background-size: cover;
  background-blend-mode: soft-light;
}

.progress-wrap {
  display: flex;
  align-items: center;
  padding: 0 10px;
  margin: 10px 0;

  &:deep(.van-progress) {
    flex: 1;
  }
}

.start-btn {
  margin-top: 200px;
  width: 150px;
  height: 150px;
  font-size: 18px;
  border: 0;

  &.scale {
    animation: scale 0.5s linear infinite alternate;
  }

  &.success {
    background-color: #348ee9;
  }

  &.done {
    background-color: #999;
  }
}

.content-wrap {
  margin: 10px auto;
  text-align: center;
}

.question-wrap {
  padding: 10px 20px;

  p {
    margin-top: 10px;
    text-indent: 2em;
  }
}

.counter {
  text-align: center;
  font-size: 16px;
  color: #e46962;
}

.check-wrap {
  padding-left: 2em;
  font-size: 16px;

  &:deep(.van-radio) {
    margin-top: 15px;
  }
}

@keyframes scale {
  from {
    transform: scale(0.9);
  }
}
</style>
