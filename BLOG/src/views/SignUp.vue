<template>
  <div
    class="d-flex justify-content-center align-items-center h-100vh w-100 bgi-size-cover bgi-no-repeat bgi-position-center card"
    style="background-image: url('/public/assets/media/project/main.png')"
  >
   
        <!--begin::Form-->
					<div class="d-flex flex-center flex-column flex-lg-row-fluid">
						<!--begin::Wrapper-->
						<div class="w-lg-500px p-10">
							<!--begin::Form-->
							<div class="form w-100" novalidate="novalidate" id="kt_sign_up_form" data-kt-redirect-url="authentication/layouts/corporate/sign-in.html" >
								<!--begin::Heading-->
								<div class="text-center mb-11">
									<!--begin::Title-->
									<h1 class="text-gray-200 fw-bolder mb-3">Sign Up</h1>
									<!--end::Title-->
									<!--begin::Subtitle-->
									<div class="text-gray-500 fw-semibold fs-6">Moti-media</div>
									<!--end::Subtitle=-->
								</div>
								<!--begin::Heading-->
								<!--begin::Login options-->
								<div class="row g-3 mb-9">
									<!--begin::Col-->
									<div class="col-md-6">
										<!--begin::Google link=-->
										<div class="btn btn-secondary btn-flex btn-outline btn-text-dark btn-active-color-dark bg-state-light flex-center text-nowrap w-100" @click="workingOnIt()">
										<img alt="Logo" src="/public/assets/media/svg/brand-logos/google-icon.svg" class="h-15px me-3" />Sign in with Google</div>
										<!--end::Google link=-->
									</div>
									<!--end::Col-->
									<!--begin::Col-->
									<div class="col-md-6">
										<!--begin::Google link=-->
										<div class="btn btn-secondary btn-flex btn-outline btn-text-dark btn-active-color-dark bg-state-light flex-center text-nowrap w-100" @click="workingOnIt()">
										<img alt="Logo" src="/public/assets/media/svg/brand-logos/apple-black.svg" class="theme-light-show h-15px me-3" />
										<img alt="Logo" src="/public/assets/media/svg/brand-logos/apple-black-dark.svg" class="theme-dark-show h-15px me-3" />Sign in with Apple</div>
										<!--end::Google link=-->
									</div>
									<!--end::Col-->
								</div>
								<!--end::Login options-->
								<!--begin::Separator-->
								<div class="separator separator-content my-14">
									<span class="w-125px text-dark fw-semibold fs-7">Or with email</span>
								</div>
								<!--end::Separator-->
								<!--begin::Input group=-->
								<div class="fv-row mb-8">
									<!--begin::Email-->
									<input type="text" placeholder="Username" name="username" autocomplete="off" class="form-control " v-model="username"/>
									<!--end::Email-->
								</div>
                <div class="fv-row mb-8">
									<!--begin::Email-->
									<input type="text" placeholder="Email" name="email" autocomplete="off" class="form-control " v-model="email"/>
									<!--end::Email-->
								</div>
								<!--begin::Input group-->
								<div class="fv-row mb-8" data-kt-password-meter="true">
									<!--begin::Wrapper-->
									<div class="mb-1">
										<!--begin::Input wrapper-->
										<div class="position-relative mb-3">
											<input class="form-control " type="password" placeholder="Password" name="password" autocomplete="off" v-model="password"/>
											<span class="btn btn-sm btn-icon position-absolute translate-middle top-50 end-0 me-n2" data-kt-password-meter-control="visibility">
												<i class="ki-duotone ki-eye-slash fs-2"></i>
												<i class="ki-duotone ki-eye fs-2 d-none"></i>
											</span>
										</div>
										<!--end::Input wrapper-->
										
									</div>
									<!--end::Wrapper-->
									
								</div>
								<!--end::Input group=-->
								<!--end::Input group=-->
								
								<!--end::Input group=-->
								
								<!--begin::Submit button-->
								<div class="d-grid mb-10">
									<button type="" id="kt_sign_up_submit" class="btn btn-primary" @click="signup()">
										<!--begin::Indicator label-->
										<span class="indicator-label">Sign up</span>
										<!--end::Indicator label-->
										<!--begin::Indicator progress-->
										<span class="indicator-progress">Please wait... 
										<span class="spinner-border spinner-border-sm align-middle ms-2"></span></span>
										<!--end::Indicator progress-->
									</button>
								</div>
								<!--end::Submit button-->
								<!--begin::Sign up-->
								<div class="text-gray-700 text-center fw-semibold fs-6">Already have an Account? 
								<a href="/login" class="link-primary fw-semibold">Sign in</a></div>
								<!--end::Sign up-->
							</div>
							<!--end::Form-->
						</div>
						<!--end::Wrapper-->
					</div>
					<!--end::Form-->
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

function workingOnIt(){
	alert(`소셜 로그인 기능 준비중`);
}

function login() {
  router.push("/login");
}

async function signup() {
  try {
    // 해쉬화 진행 - promise 여서 fulfilled되면 넘겨줘
    const hashedPassword = await hashPassword(password.value);
    console.log(`해쉬화된 password: ${hashedPassword}`);

    // 회원가입 request보내기
    const response = await api.post("/sign-up", {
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
