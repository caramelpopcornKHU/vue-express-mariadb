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
          <input type="text" v-model="username" />
        </div>

        <div class="p-2">
          <span class="fs-2 p-2">비밀번호</span>
          <input type="password" v-model="password" />
        </div>

        <!--begin::Form-->
					<div class="d-flex flex-center flex-column flex-lg-row-fluid">
						<!--begin::Wrapper-->
						<div class="w-lg-500px p-10">
							<!--begin::Form-->
							<form class="form w-100" novalidate="novalidate" id="kt_sign_up_form" data-kt-redirect-url="authentication/layouts/corporate/sign-in.html" action="#">
								<!--begin::Heading-->
								<div class="text-center mb-11">
									<!--begin::Title-->
									<h1 class="text-gray-900 fw-bolder mb-3">Sign Up</h1>
									<!--end::Title-->
									<!--begin::Subtitle-->
									<div class="text-gray-500 fw-semibold fs-6">Your Social Campaigns</div>
									<!--end::Subtitle=-->
								</div>
								<!--begin::Heading-->
								<!--begin::Login options-->
								<div class="row g-3 mb-9">
									<!--begin::Col-->
									<div class="col-md-6">
										<!--begin::Google link=-->
										<a href="#" class="btn btn-flex btn-outline btn-text-gray-700 btn-active-color-primary bg-state-light flex-center text-nowrap w-100">
										<img alt="Logo" src="/public/assets/media/svg/brand-logos/google-icon.svg" class="h-15px me-3" />Sign in with Google</a>
										<!--end::Google link=-->
									</div>
									<!--end::Col-->
									<!--begin::Col-->
									<div class="col-md-6">
										<!--begin::Google link=-->
										<a href="#" class="btn btn-flex btn-outline btn-text-gray-700 btn-active-color-primary bg-state-light flex-center text-nowrap w-100">
										<img alt="Logo" src="/public/assets/media/svg/brand-logos/apple-black.svg" class="theme-light-show h-15px me-3" />
										<img alt="Logo" src="/public/assets/media/svg/brand-logos/apple-black-dark.svg" class="theme-dark-show h-15px me-3" />Sign in with Apple</a>
										<!--end::Google link=-->
									</div>
									<!--end::Col-->
								</div>
								<!--end::Login options-->
								<!--begin::Separator-->
								<div class="separator separator-content my-14">
									<span class="w-125px text-gray-500 fw-semibold fs-7">Or with email</span>
								</div>
								<!--end::Separator-->
								<!--begin::Input group=-->
								<div class="fv-row mb-8">
									<!--begin::Email-->
									<input type="text" placeholder="Email" name="email" autocomplete="off" class="form-control bg-transparent" />
									<!--end::Email-->
								</div>
								<!--begin::Input group-->
								<div class="fv-row mb-8" data-kt-password-meter="true">
									<!--begin::Wrapper-->
									<div class="mb-1">
										<!--begin::Input wrapper-->
										<div class="position-relative mb-3">
											<input class="form-control bg-transparent" type="password" placeholder="Password" name="password" autocomplete="off" />
											<span class="btn btn-sm btn-icon position-absolute translate-middle top-50 end-0 me-n2" data-kt-password-meter-control="visibility">
												<i class="ki-duotone ki-eye-slash fs-2"></i>
												<i class="ki-duotone ki-eye fs-2 d-none"></i>
											</span>
										</div>
										<!--end::Input wrapper-->
										<!--begin::Meter-->
										<div class="d-flex align-items-center mb-3" data-kt-password-meter-control="highlight">
											<div class="flex-grow-1 bg-secondary bg-active-success rounded h-5px me-2"></div>
											<div class="flex-grow-1 bg-secondary bg-active-success rounded h-5px me-2"></div>
											<div class="flex-grow-1 bg-secondary bg-active-success rounded h-5px me-2"></div>
											<div class="flex-grow-1 bg-secondary bg-active-success rounded h-5px"></div>
										</div>
										<!--end::Meter-->
									</div>
									<!--end::Wrapper-->
									<!--begin::Hint-->
									<div class="text-muted">Use 8 or more characters with a mix of letters, numbers & symbols.</div>
									<!--end::Hint-->
								</div>
								<!--end::Input group=-->
								<!--end::Input group=-->
								<div class="fv-row mb-8">
									<!--begin::Repeat Password-->
									<input placeholder="Repeat Password" name="confirm-password" type="password" autocomplete="off" class="form-control bg-transparent" />
									<!--end::Repeat Password-->
								</div>
								<!--end::Input group=-->
								<!--begin::Accept-->
								<div class="fv-row mb-8">
									<label class="form-check form-check-inline">
										<input class="form-check-input" type="checkbox" name="toc" value="1" />
										<span class="form-check-label fw-semibold text-gray-700 fs-base ms-1">I Accept the 
										<a href="#" class="ms-1 link-primary">Terms</a></span>
									</label>
								</div>
								<!--end::Accept-->
								<!--begin::Submit button-->
								<div class="d-grid mb-10">
									<button type="submit" id="kt_sign_up_submit" class="btn btn-primary">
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
								<div class="text-gray-500 text-center fw-semibold fs-6">Already have an Account? 
								<a href="authentication/layouts/corporate/sign-in.html" class="link-primary fw-semibold">Sign in</a></div>
								<!--end::Sign up-->
							</form>
							<!--end::Form-->
						</div>
						<!--end::Wrapper-->
					</div>
					<!--end::Form-->

        <div>
          <button class="btn btn-danger" @click="login()">로그인</button>
          <button class="btn btn-primary" @click="signin()">회원가입</button>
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
    } else{
      console.log(`로그인 실패`);
      alert(`로그인 실패`);
      throw new Error('로그인 실패');

    }


    // true면 진행

    //false면 alert

    // user 반응형에 response user 넣기

    // 홈 화면보내기
    goToHome();
  } catch (error) {
    console.error(error);
    console.log(`로그인 실패-catch`);
    router.replace('/');
  }
}

function signin() {
  router.push("/signin");
}

function goToHome() {
  // 전체화면 모드로 변경하기
  fullScreen.value = false;

  router.push("/");
}
</script>

<style scoped></style>
