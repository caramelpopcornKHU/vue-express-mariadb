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
      <div class="p-20 d-flex flex-column">
        <div class="border border card">
          <div class="p-2">
            <span class="text-light-dark bg-dark card fs-2 p-2">UserName</span>
            <input type="text" v-model="username" />
          </div>
  
          <div class="p-2">
            <span class="text-light-dark bg-dark card fs-2 p-2">비밀번호</span>
            <input type="password" v-model="password" />
          </div>
        </div>
        <div>
          <button class="btn btn-danger" @click="login()">로그인</button>
        </div>
        <div>
          <button class="btn btn-primary" @click="signup()">회원가입</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";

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

// 로그인 시 헤쉬화 된 값을 풀어야해
import bcrypt from "bcryptjs";

// api 불러오기 //baseURL: "http://localhost:8001/api/post",
import { api } from "@/util/api";

// 반응형 v-model로 보고있어~ ref: 웅 오빠~
const username = ref("");
const password = ref("");

onMounted(() => {
  console.log(`${user.value}`);
});
user.value = 'anonymous';
// 비밀번호를 검증하는 함수
function comparePassword(plainPassword, hashedPassword) {
  return new Promise((resolve, reject) => {
    bcrypt.compare(plainPassword, hashedPassword, (err, result) => {
      if (err) reject(err);
      resolve(result); // true 또는 false 반환
    });
  });
}

async function login() {
  try {
    // 로그인 request보내고
    const response = await api.post('/login',{
      username: username.value
    })
    // OK뜨면
    
    //console.log(`응답: ${JSON.stringify(response['data']['data']['data'][0]['password'])}`);
    
    // DB에서 꺼내온 해쉬
    const hashedPassword = response['data']['data']['data'][0]['password'];

    // db의 password와 현재 입력된 ref-vmodel password 비교
    // bcrypt는 해쉬화 되어있어서 unhash는 없음
    // bcrypt compare함수가 블랙박스에서 비교 계산 후에 True False만 알려줌
    if(await comparePassword(password.value,hashedPassword)){
      console.log(`로그인 성공`);
	  user.value = username.value;
	  console.log(`현재 유저 ${user.value}`);
	  router.push('/start');
    } else{
      console.log(`로그인 실패`);
      alert(`로그인 실패`);
      throw new Error('로그인 실패');

    }

  } catch (error) {
    console.error(error);
    alert(`로그인 실패`);
    console.log(`로그인 실패-catch`);
    router.replace('/');
  }
}

function signup() {
  router.push("/signup");
}

function goToHome() {
  // 전체화면 모드로 변경하기
  fullScreen.value = false;

  router.push("/");
}
</script>

<style scoped></style>
