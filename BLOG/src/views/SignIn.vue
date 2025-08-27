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
        <div class="p-2">
          <span class="fs-2 p-2">UserName</span>
          <input type="text" v-model="username" required/>
        </div>
        <div class="p-2">
          <span class="fs-2 p-2">비밀번호</span>
          <input type="password" v-model="password" />
        </div>
        <div class="p-2">
          <span class="fs-2 p-2">email</span>
          <input type="email" v-model="email" />
        </div>
        <div>
          <button class="btn btn-primary" @click="signin()">
            회원가입 진행
          </button>
        </div>
        <div>
          <button class="btn btn-primary" @click="login()">
            로그인 화면으로
          </button>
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

// api불러오기
import { api } from "@/util/api";

// 비밀번호는 해쉬화해야 햄
import bcrypt from "bcryptjs";

const saltRounds = 10;

// 반응형 v-model 친구랑 반응을 해보장
const username = ref("");
const password = ref("");
const email = ref("");

onMounted(() => {
  console.log(`${user.value}`);
});

function hashPassword(plainPassword) {
  return new Promise((resolve, reject) => {
    bcrypt.hash(plainPassword, saltRounds, (err, hash) => {
      if (err) reject(err);
      resolve(hash);
    });
  });
}

function login() {
  router.push("/login");
}

async function signin() {
  try {
    // 해쉬화 진행 - promise 여서 fulfilled되면 넘겨줘
    const hashedPassword = await hashPassword(password.value);
    console.log(`해쉬화된 password: ${hashedPassword}`);

    // 회원가입 request보내기
    const response = await api.post("/sign-in", {
      username: username.value,
      password: hashedPassword,
      email: email.value,
    });

    console.log(`회원가입 request에 대한 결과: ${response}`);
    router.replace("/login");
  } catch (error) {
    console.error(error);

    alert(`회원가입에 실패하셨습니다`);
    router.replace("/");
  }
}
</script>

<style scoped></style>
