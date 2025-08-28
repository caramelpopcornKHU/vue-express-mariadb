<template>
  <div class="px-4 py-2" style="background-color: #eeeeee; margin-bottom: 80px">
    <div>
      <div v-for="(item, index) in posts" :key="item.id" class="card postcard">
        <div class="card-body m-0 p-0">
          <!-- 사진url이 있거나 url시작이 http일 경우에만 실행 -->
          <img
            class="rounded"
            v-if="item.thumbnail && item.thumbnail.startsWith('http')"
            :src="item.thumbnail"
            width="50%"
          />
          <div class="p-4">
            <h5 class="fw-bold fs-3">{{ item.title }}</h5>
            <span class="text-muted">{{ item.contents }}</span>
          </div>
        </div>

        <div
          class="card-footer d-flex justify-content-between align-items-center py-5"
        >
          <span
            class="d-flex align-items-center text-gray-600 fs-5"
            @click="pressedLike(item.id)"
          >
            <i class="ki-duotone ki-like text-primary fs-2x me-2">
              <span class="path1"></span>
              <span class="path2"></span>
            </i>
            <span>{{ item.likes }}</span>
          </span>

          <span class="d-flex align-items-center text-gray-600 fs-5">
            <i class="ki-duotone ki-message-notif text-primary fs-2x me-2">
              <span class="path1"></span>
              <span class="path2"></span>
              <span class="path3"></span>
              <span class="path4"></span>
              <span class="path5"></span>
            </i>

            <span>{{ item.comments }}</span>
          </span>

          <span class="badge badge-light-warning px-4 py-2 fs-5">{{
            item.category
          }}</span>
          <span class="text-muted">{{ item.createDate }}</span>
          <span
            class="badge badge-light-info px-4 py-2 fs-5"
            @click="modifyPost(index, item.user)"
            >수정</span
          >
          <span
            class="badge badge-light-danger px-4 py-2 fs-5"
            @click="removePost(item.id, item.user)"
            >삭제</span
          >
        </div>
      </div>

      <div style="margin-top: 1em">
        <pagination :requestFunc="requestPostList" :pagination="pagination1" />
      </div>
    </div>

    <div class="mb-10">
      <button
        class="btn btn-light-primary w-100 mt-3 fs-1"
        @click="goToPostWrite()"
      >
        <i class="ki-duotone ki-plus"> </i>
        <span>새 게시물 작성</span>
      </button>
    </div>
  </div>
</template>

<script setup>
// vue componet
import { ref, onMounted } from "vue";

// 라우터
import { useRouter } from "vue-router";
const router = useRouter();

// pinia 스토어 불러오기
import { storeToRefs } from "pinia";

import { useAppStore } from "@/stores/app";

const appStore = useAppStore();
const { title } = storeToRefs(appStore);

import { usePostStore } from "@/stores/post";

const postStore = usePostStore();
const { posts, mode, selectedIndex, user } = storeToRefs(postStore);

// 부트스트랩
import { Modal } from "bootstrap";

// Axios 불러오기
import axios from "axios";
import { api } from "@/util/api"; // axios 객체 불러오기 - "http://localhost:8001/api/post"

// 페이지네이션
import Pagination from "@/components/Pagination.vue";
import { usePagination } from "@/util/pagination";
const { makePagination } = usePagination();
const pagination1 = ref({});

// utcDateString <- 협정 세계시를 포멧에 맞게 변경하기
import { format } from "date-fns";

onMounted(() => {
  console.log(`DocumentView::onMounted 호출됨`);

  // pinia store - header 게시물
  title.value = "게시물";

  if (user.value == "anonymous") {
    router.replace("/");
    return;
  }

  // 웹서버로 요청하기
  requestPostList(1, 4);
});

async function requestPostList(page, perPage) {
  console.log(`requestPostList 호출됨`);

  try {
    const response = await api.post("/list", {
      page: page,
      perPage: perPage,
    });
    console.log(`응답 -> ${JSON.stringify(response.data)}`);

    posts.value = response.data.data.data;

    console.log(posts.value);

    // posts의 시간을 협정 세계시 -> yyyy-MM-dd HH:mm:ss 형식으로 바꾸기
    posts.value.forEach(function (val, idx) {
      val.createDate = format(val.createDate, "yyyy-MM-dd HH:mm:ss");
    });

    //const utcDateString = post.value

    pagination1.value = makePagination(response.data.data.header);
  } catch (err) {
    console.error(`에러 -> ${err}`);
  }
}

async function pressedLike(id) {
  console.log(`PostView::pressedLike 호출됨`);
  try {
    const response = await api.post("/modify/like", { id: id });
    console.log(`응답: ${JSON.stringify(response.data)}`);
  } catch (error) {
    console.error(`에러 -> ${error}`);
  }

  requestPostList(pagination1.value.page, 4);
}

async function removePost(id, username) {
  console.log(`PostView::removePost 호출됨`);

  if (username == user.value) {
    try {
      const response = await api.post("/remove", { id: id });
      console.log(`응답: ${JSON.stringify(response.data)}`);
    } catch (err) {
      console.error(`에러 -> ${err}`);
    }
  } else {
    alert(`다른 사람 게시물을 삭제할 수 없습니다.`);
  }

  requestPostList(pagination1.value.page, 4);
}

// parameter의 username은 posts에서 각 포스트의 작성자 값 들어옴
// username과 현재 로그인된 user를 비교해서 맞다면 수정하러 갈 수가 있음
function modifyPost(index, username) {
  console.log(`parameter username: ${username}`);
  console.log(`현재 로그인  유저 : ${user.value}`);

  if (username == user.value) {
    mode.value = "modify";
    selectedIndex.value = index;
    router.push("/post-write");
  } else {
    alert(`다른사람의 게시물을 수정할 수 없습니다.`);
  }
}

// 새 게시글 작성 화면으로
function goToPostWrite() {
  mode.value = "add";
  router.push("/post-write");
}
</script>

<style scoped>
.post-card {
  border: none;
  border-radius: 0.75rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin-bottom: 1rem;
  transition: transform 0.2s;
}

.post-card:hover {
  transform: translateY(-5px);
}

.post-card img {
  border-radius: 0.5rem;
  object-fit: cover;
  height: 180px;
  width: 100%;
}
</style>
