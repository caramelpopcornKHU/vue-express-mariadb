<template>
  <div class="px-10 py-10" style="margin-bottom: 80px">
    <div class="card">
      <div class="card-body">
        <div class="mb-3">
          <label class="form-lable fw-bold">분야</label>
          <input
            type="text"
            class="form-control"
            v-model="postCategory"
            placeholder="분야 입력"
          />
        </div>

        <div class="mb-3">
          <label class="form-lable fw-bold">제목</label>
          <input
            type="text"
            class="form-control"
            v-model="postTitle"
            placeholder="제목 입력"
          />
        </div>

        <div class="mb-3">
          <label class="form-lable fw-bold">내용</label>
          <input
            type="text"
            class="form-control"
            rows="3"
            v-model="postContents"
            placeholder="내용 입력"
          />
        </div>

        <div>
          <label class="form-lable fw-bold">이미지</label>
          <div class="image-upload-wrap">
            <p class="text-muted m-0">이미지 선택</p>
            <input type="file" class="d-none" />
            <input
              type="file"
              id="uploadImage"
              hidden
              @change="getFilename($event.target.files)"
            />
            <label for="uploadImage" class="d-flex justify-content-center">
              <img
                src="/public/assets/media/avatars/blank.png"
                id="preview"
                width="50%"
              />
            </label>
          </div>

          <div class="image-preview">
            <img :src="imagePreviewUri" />
          </div>
        </div>
      </div>

      <div class="card-footer">
        <div class="d-flex justify-content-around mb-10">
          <button class="btn btn-light-primary w-45 px-20 py-5" @click="save()">
            <span class="fs-3 fw-bold">저장</span>
          </button>

          <button
            class="btn btn-light-secondary w-45 px-20 py-5"
            @click="goToPost()"
          >
            <span class="fs-3 fw-bold">취소</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

// 라우터
import { useRouter } from "vue-router";
const router = useRouter();

// 스토어 불러오기
import { storeToRefs } from "pinia";

import { useAppStore } from "@/stores/app";

import { usePostStore } from "@/stores/post";

const postStore = usePostStore();
const { posts, mode, selectedIndex, user } = storeToRefs(postStore);

// Axios 불러오기
import axios from "axios";
import { api } from "@/util/api";

// 부트스트랩
import { Modal } from "bootstrap";

// 업로드
import { useUpload } from "@/util/upload";
const { upload } = useUpload();

import { requestConfig } from "../../app.config";

const appStore = useAppStore();
const { title } = storeToRefs(appStore);

const postCategory = ref("");
const postTitle = ref("");
const postContents = ref("");

// 선택된 파일
const selectedFile = ref("");

onMounted(() => {
  console.log(`PostWriteView::onMounted 호출됨`);

  if(user.value == 'anonymous'){
    router.replace('/');
  }

  if (mode.value == "add") {
    // 앱 헤더 제목
    title.value = "새 게시물 작성";
  } else if (mode.value == "modify") {
    // 앱 헤더 제목
    title.value = "게시물 수정";
    const selected = posts.value[selectedIndex.value];

    postCategory.value = selected.category;
    postTitle.value = selected.title;
    postContents.value = selected.contents;
  }
});

function save() {
  console.log(`PostWriteView::save() <- 호출`);
  
  const category = postCategory.value;
  const title = postTitle.value;
  const contents = postContents.value;

  const item = {
    user: user.value,
    category: category,
    title: title,
    contents: contents,
  };

  if (mode.value == "add") {
    requestPostAdd(item);
  } else if (mode.value == "modify") {
    item.id = posts.value[selectedIndex.value].id;
    requestPostModify(item);
  }
}

async function requestPostAdd(item) {
  console.log(`PostWriteView::requestPostAdd() <- 호출`);
  console.log(`thumbnail정보 없는 data -> ${JSON.stringify(item)}`);
  console.log(selectedFile.value.length);

  let response;

  if (selectedFile.value.length == 0) {
    console.log(`썸네일 없는거 실행`);
    try {
      response = await api.post("/add/vue1", item);
      console.log(`응답 -> ${JSON.stringify(response.data)}`);
      goToPost();
    } catch (error) {
      console.error(error);
    }
  } else {
    console.log(`썸네일 있는거 실행`);
    try {
      response = await upload(selectedFile.value, (progress) => {
        console.log(`업로드 진행률 : ${progress}`);
      });
      console.log(`업로드 응답 -> ${JSON.stringify(response)}`);
      item.thumbnail = `${requestConfig.baseUrl}${response.data.filename}`;
      console.log(`thumbnail정보 있는 data -> ${JSON.stringify(item)}`);
      response = await api.post("/add/vue2", item);
      console.log(`응답 -> ${JSON.stringify(response.data)}`);
      goToPost();
    } catch (error) {
      console.error(error);
    }
  }
}

async function requestPostModify(item) {
  console.log(`PostWriteView::requestPostModify() <- 호출`);
  console.log(`thumbnail정보 없는 data -> ${JSON.stringify(item)}`);
  console.log(selectedFile.value);
  console.log(`${selectedFile.value}`);
  console.log(`${selectedFile.value.length}`);
  let response;
  if (selectedFile.value.length == 0) {
    response = await api.post("/modify/vue1", item);
    console.log(`응답 -> ${JSON.stringify(response.data)}`);
    goToPost();
  } else {
    try {
      response = await upload(selectedFile.value, (progress) => {
        console.log(`업로드 진행률 : ${progress}`);
      });
      console.log(`업로드 응답 -> ${JSON.stringify(response)}`);
      item.thumbnail = `${requestConfig.baseUrl}${response.data.filename}`;
      console.log(`thumbnail정보 있는 data -> ${JSON.stringify(item)}`);
      response = await api.post("/modify/vue2", item);
      console.log(`응답 -> ${JSON.stringify(response.data)}`);
      goToPost();
    } catch (error) {
      console.error(error);
    }
  }
}

// 새 게시글 작성 화면으로
function goToPost() {
  router.push("/document");
}

async function getFilename(files) {
  selectedFile.value = files[0];
  await base64();
}

function base64() {
  return new Promise((resolve, reject) => {
    let reader = new FileReader();
    reader.onload = (e) => {
      resolve(e.target.result);

      const previewImage = document.querySelector("#preview");
      previewImage.src = e.target.result;
    };

    reader.readAsDataURL(selectedFile.value);
  });
}

async function uploadFile() {
  console.log(`uploadFile 함수 호출됨 -> ${selectedFile.value.name}`);
  try {
    const response = await upload(selectedFile.value, (progress) => {
      console.log(`업로드 진행률 : ${progress}`);
    });
    console.log(`업로드 응답 -> ${JSON.stringify(response)}`);
  } catch (error) {
    console.error(`업로드 중 에러 -> ${error}`);
  }
}
</script>

<style scoped></style>
