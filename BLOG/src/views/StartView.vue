<template>
  <div
    class="d-flex justify-content-center align-items-center h-100vh w-100 bgi-size-cover bgi-no-repeat bgi-position-center card"
    style="background-image: url('/public/assets/media/project/main.png')"
  >
    <div class="h-800px d-flex flex-column">
      <div class="mb-20">
        <img
          src="/public/assets/media/project/moti_logo.png"
          class="img-fluid"
        />
      </div>
      <div class="p-20 d-flex justify-content-center align-items-cente">
        <button
          class="btn btn-primary d-flex justify-content-center align-items-center"
          @click="login()"
        >
          로그인
        </button>
        <button
          class="btn btn-primary d-flex justify-content-center align-items-center"
          @click="signUp()"
        >
          회원가입
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
// vue
import { onMounted } from "vue";

import { useRouter } from "vue-router";
const router = useRouter();

// 스토어 불러오기
import { storeToRefs } from "pinia";

import { useAppStore } from "@/stores/app";
const appStore = useAppStore();
const { fullScreen } = storeToRefs(appStore);

// pinia 저장소
import { usePostStore } from "@/stores/post";

const postStore = usePostStore();
const { user } = storeToRefs(postStore);



onMounted(() =>{
  user.value = 'anonymous';
});

function login() {
  router.push("/login");
}

function signUp() {
  router.push("/signup");
}

function goToHome() {
  // 전체화면 모드로 변경하기
  fullScreen.value = false;

  router.push("/");
}
</script>

<style></style>
