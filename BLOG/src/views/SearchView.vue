<template>
  <div class="bg-light-primary p-10">
    <h1 class="mb-5">이미지 분류기</h1>

    <button class="btn btn-lg btn-primary" @click="showDialog()">
      분류할 이미지 선택하기 🚀
    </button>

    <div v-if="classificationResult" class="mt-10 card">
      <div class="card-header">
        <h3 class="card-title">🔍 분석 결과</h3>
      </div>
      <div class="card-body">
        <div class="d-flex align-items-center">
          <img
            :src="previewImageSrc"
            class="me-5 rounded"
            style="width: 150px; height: 150px; object-fit: cover"
          />
          <table class="table table-hover">
            <thead>
              <tr class="fw-bold fs-6 text-gray-800">
                <th>항목</th>
                <th>예측 확률</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="item in classificationResult.predictions"
                :key="item.label"
              >
                <td>{{ item.description }}</td>
                <td>
                  <div class="d-flex align-items-center">
                    <div class="progress h-10px w-100 me-3">
                      <div
                        class="progress-bar bg-success"
                        :style="{ width: item.probability }"
                      ></div>
                    </div>
                    <span class="fw-bold">{{ item.probability }}</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>

  <div class="modal fade" id="myDialog" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content rounded">
        <div class="modal-header">
          <h3 class="modal-title fw-bold">파일 업로드</h3>
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          ></button>
        </div>
        <div class="modal-body p-10 text-center">
          <input
            type="file"
            id="uploadImage"
            hidden
            accept="image/*"
            @change="previewFile($event.target.files)"
          />

          <label for="uploadImage" class="cursor-pointer">
            <img
              :src="previewImageSrc"
              class="rounded"
              style="width: 300px; height: 300px; object-fit: cover"
            />
          </label>
          <div class="form-text mt-3">
            이미지를 클릭하여 파일을 변경할 수 있습니다.
          </div>
        </div>

        <div class="modal-footer">
          <div
            v-if="isLoading"
            class="spinner-border text-primary"
            role="status"
          >
            <span class="visually-hidden">Loading...</span>
          </div>
          <button
            class="btn btn-primary"
            @click="uploadFile()"
            :disabled="!selectedFile || isLoading"
          >
            분석 시작
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios"; // axios 임포트
import { Modal } from "bootstrap";

// 스토어 불러오기
import { storeToRefs } from "pinia";
import { usePostStore } from "@/stores/post";

const postStore = usePostStore();
const { user } = storeToRefs(postStore);

// 라우터 불러오기
import { useRouter } from "vue-router";
const router = useRouter();

// 상태 변수들
const myDialog = ref(null);
const selectedFile = ref(null); // 선택된 파일 객체
const classificationResult = ref(null); // API 결과 저장
const isLoading = ref(false); // 로딩 상태
const previewImageSrc = ref("/assets/media/svg/files/blank-image.svg"); // 기본 이미지 경로

// 컴포넌트가 마운트될 때 Bootstrap Modal 인스턴스 생성
onMounted(() => {
  if (user.value == "anonymous") {
    router.replace("/");
  }

  const elem = document.querySelector("#myDialog");
  myDialog.value = new Modal(elem);
});

// 대화상자 열기
function showDialog() {
  myDialog.value.show();
}

// 파일 선택 시 미리보기 업데이트
function previewFile(files) {
  if (files.length === 0) return;

  selectedFile.value = files[0];

  // FileReader를 사용해 이미지 미리보기 생성
  const reader = new FileReader();
  reader.onload = (e) => {
    previewImageSrc.value = e.target.result;
  };
  reader.readAsDataURL(selectedFile.value);
}

// 파일 업로드 및 API 호출 함수
async function uploadFile() {
  if (!selectedFile.value) {
    alert("이미지를 선택해주세요.");
    return;
  }

  // FormData 객체 생성
  const formData = new FormData();
  // 'file'이라는 키 값으로 선택된 파일 추가 (FastAPI에서 받을 때 사용)
  formData.append("file", selectedFile.value);

  isLoading.value = true; // 로딩 시작
  classificationResult.value = null; // 이전 결과 초기화

  try {
    // axios를 사용해 FastAPI 서버로 POST 요청
    const response = await axios.post(
      "http://172.168.10.29:8000/classify-image",
      formData,
      {
        //const response = await axios.post("http://172.168.10.29/:8000/classify-image", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    // 성공적으로 응답을 받으면 결과 저장
    classificationResult.value = response.data;
    console.log("분석 결과:", response.data);

    // 성공 후 대화상자 닫기
    myDialog.value.hide();
  } catch (error) {
    console.error("업로드 중 에러 발생:", error);
    alert("이미지 분석 중 오류가 발생했습니다. 서버 상태를 확인해주세요.");
  } finally {
    isLoading.value = false; // 로딩 종료
  }
}
</script>
