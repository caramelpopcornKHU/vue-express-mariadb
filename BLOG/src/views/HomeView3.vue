<template>
  <!-----가장바깥 start----->
  <div class="d-flex flex-column">
    <!-----오늘의 등산로 민원 신청 긴급 start----->
    <div class="d-flex justify-content-center">
      <!-----등산로 왼쪽-긴급 오른쪽 start----->
      <div class="d-flex flex-row">
        <!-----오늘의 등산로 start----->
        <div
          class="m-2 p-2 border border-warning card hover-elevate-up bgi-size-cover bgi-position-center"
          style="background-image: url('/public/assets/media/project/ai.jpg')"
          @click="goToSearch()"
        >
          <span class="ms-5 fs-1 text text-gray-200">이미지 분류기</span>
          <div class="card-body d-flex flex-column">
            <span class="p-2 fs-5 text text-gray-200">python</span>
            <span class="p-2 fs-5 text text-gray-200">tensorflow</span>
            <span class="p-2 fs-5 text text-gray-200">convnext</span>
            <span class="p-2 fs-5 text text-gray-200">docker image</span>
          </div>
        </div>
        <!-----오늘의 등산로 end----->
        <!-----민원신청 + 긴급 start----->
        <div class="m-2 p-2 card">
          <!-----민원신청 start----->
          <div
            class="w-70 m-2 p-2 border border card hover-elevate-up bgi-size-cover bgi-position-center"
            style="
              background-image: url('/public/assets/media/project/rubbercone.png');
            "
          >
            <a href="#" class="shadow-sm parent-hover">
              <span class="ms-5 mb-6 fs-1 text-gray-200">민원신청</span>
              <div class="card-body d-flex align-items-start">
                <span class="fs-2 text-white">불편,개선사항 접수</span>
              </div>
            </a>
          </div>
          <!-----민원신청 end----->
          <!-----긴급 start----->

          <div
            class="w-30 m-2 p-7 border border-warning card hover-elevate-up bgi-size-cover bgi-position-center"
            style="
              background-image: url('/public/assets/media/project/sos.webp');
            "
          >
            <a
              href="https://www.119.go.kr/Center119/main.do"
              class="shadow-sm parent-hover"
            >
              <span class="ms-5 mb-6 fs-1 text-gray-200"></span>

              <div class="card-body d-flex align-items-start">
                <span class="fs-1 text-secondary"></span>
              </div>
            </a>
          </div>
          <!-----긴급 end----->
        </div>
        <!-----민원신청 + 긴급 end----->
      </div>
      <!-----등산로 왼쪽-긴급 오른쪽 end----->
    </div>
    <!-----오늘의 등산로 민원 신청 긴급 end----->

    <!-----등산 + 커뮤니티 start----->
    <div class="d-flex justify-content-center">
      <!----- 왼쪽 등산 + 오른쪽 커뮤니티 start----->
      <div class="d-flex flex-row">
        <!-----등산 start----->
        <div
          class="m-2 p-2 border border-warning card hover-elevate-up bgi-size-auto bgi-no-repeat bgi-position-center"
          style="
            background-image: url('/public/assets/media/project/scope.jpg');
          "
        >
          <a href="#" class="shadow-sm parent-hover">
            <span class="ms-5 mb-6 fs-1 text-gray-200">등산</span>
            <div class="card-body d-flex align-items-start">
              <span class="fs-1 text-gray-200">나만의 등산기록</span>
            </div>
          </a>
        </div>
        <!-----등산 end----->
        <!-----커뮤니티 start----->
        <div
          class="m-2 p-2 border border-danger card hover-elevate-up bgi-size-cover bgi-position-center"
          style="background-image: url('/public/assets/media/project/main.png')"
        >
          <a class="shadow-sm parent-hover" @click="goToPost()">
            <span class="mb-6 fs-1 text-gray-200">Moti-Media</span>
            <div class="card-body d-flex flex-column">
              <span class="fs-1 text-dark"></span>
            </div>
          </a>
        </div>
        <!-----커뮤니티 end----->
      </div>
      <!----- 왼쪽 등산 + 오른쪽 커뮤니티 end----->
    </div>
    <!-----등산 + 커뮤니티 end----->
    <!-----어서와 등산은 처음이지 start----->
    <div class="d-flex justify-content-center">
      <div class="ps-20 pe-20 pt-5 pb-5 m-7 card">
        <h4 class="fw-bolder mb-4">🚩명예의 전당 Top 4🔥</h4>
        <div class="d-flex gap-5">
          <!--여기를 user 받아와서 v-for로 부르기 -->
          <div
            v-for="(item, index) in topUsers"
            class="symbol symbol-50px symbol-circle"
          >
            <span
              class="symbol-label bg-light-danger text-danger fw-semibold"
              >{{ item.USER }}</span
            >
          </div>
        </div>
      </div>
    </div>
    <!-----어서와 등산은 처음이지 end----->
    <!-----지금 가장 핫한 게시물 start----->
    <div class="d-flex justify-content-center">
      <div class="px-5 m-5 card">
        <h4 class="fw-bolder pt-5 mb-4">지금 가장 핫한 게시물 🔥</h4>
        <div class="d-flex flex-column gap-3">
          <div
            v-for="(item, index) in posts"
            :key="item.id"
            class="card postcard"
          >
            <div
              class="d-flex align-items-center bg-white p-3 rounded shadow-sm text-dark text-hover-primary"
              @click="goToPost()"
            >
              <span class="me-3 fw-bolder text-primary">{{ index + 1 }}등</span>
              <span class="p-7">{{ item.likes }} likes </span>
              <span>{{ item.title }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-----지금 가장 핫한 게시물 end----->
  </div>
  <!-----가장바깥 end----->
  <div class="mt-5 mb-20"></div>
</template>

<script setup>
import { ref, onMounted } from "vue";

// 스토어 불러오기
import { storeToRefs } from "pinia";

import { useAppStore } from "@/stores/app";
const appStore = useAppStore();
const { title } = storeToRefs(appStore);

import { useRouter } from "vue-router";
const router = useRouter();

import { usePostStore } from "@/stores/post";

const postStore = usePostStore();
const { posts, mode, selectedIndex, user } = storeToRefs(postStore);

const topUsers = ref([]);

// api 불러오기
import { api } from "@/util/api";

onMounted(() => {
  console.log(`HomeView::onMounted 호출됨`);

  if (user.value == "anonymous") {
    router.replace("/");
    return;
  }
  title.value = "홈";

  requestPostListAll();
  requestTopUser();
});

function goToSearch() {
  router.push("/search");
  console.log(`goToSearch`);
}

async function requestTopUser() {
  console.log(`requestTopUser 호출됨`);

  try {
    const response = await api.post("/list-user-like");
    console.log(`TOP USER 응답 -> ${JSON.stringify(response.data.data.data)}`);
    topUsers.value = response.data.data.data;
  } catch (error) {
    console.error(`에러 -> ${error}`);
  }
}

async function requestPostListAll() {
  console.log(`requestPostListAll 호출됨`);

  try {
    const response = await api.post("/list-like");
    console.log(`응답 -> ${JSON.stringify(response.data)}`);
    posts.value = response.data.data.data;
  } catch (err) {
    console.error(`에러 -> ${err}`);
  }
}

function goToPost() {
  router.push("/document");
}
</script>

<style scoped>
/* 모바일 화면을 위한 래퍼 스타일 */
.mobile-wrapper {
  max-width: 420px;
  margin: 0 auto;
  background-color: #f8f9fa; /* 배경색을 약간 회색으로 */
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
}

/* 하단 고정 네비게이션 바 */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  border-top: 1px solid #eee;
  background-color: #ffffff;
  z-index: 1000;
}

.bottom-nav .nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px 0;
  color: #a1a5b7;
  text-decoration: none;
}

.bottom-nav .nav-item.active {
  color: #009ef7; /* Metronic primary color */
}

.bottom-nav .nav-text {
  font-size: 0.8rem;
  margin-top: 2px;
}
</style>
