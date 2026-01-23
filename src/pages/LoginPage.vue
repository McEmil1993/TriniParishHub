<template>
  <q-page class="pace-top q-pa-none">
    <!-- Loader -->
    <!-- <div id="loader" class="app-loader">
      <span class="spinner"></span>
    </div> -->

    <!-- App Wrapper -->
    <div id="app" class="app">
      <div class="login login-with-news-feed bg-">
        <!-- LEFT SIDE IMAGE -->
        <div class="news-feed">
          <div
            class="news-image"
            :style="`background-image: url('/coloradmin/img/login-bg/st.isidortrinidad.jpg')`"
          ></div>

          <div class="news-caption">
            <h4 class="caption-title"><b>TriniParish</b>Hub</h4>
            <p>
              TriniParish Hub is a digital system created to help manage parish services in an easy
              and organized way. It allows parishioners to request certificates, view schedules, and
              access important records without difficulty. The system helps the parish serve the
              community better by making church services faster, clearer, and more accessible.
            </p>
          </div>
        </div>

        <!-- LOGIN PANEL -->
        <div
          class="login-container"
          :style="{
            backgroundImage: 'url(/coloradmin/img/login-bg/logBG.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }"
        >
          <!-- HEADER -->
          <div class="login-header mb-30px">
            <div class="brand">
              <div class="d-flex align-items-center">
                <i class="fas fa-place-of-worship"></i>
                <b>TriniParish</b> Hub
              </div>
              <small>One Parish. One Platform. One Faith.</small>
            </div>

            <div class="icon">
              <i class="fa fa-sign-in-alt"></i>
            </div>
          </div>

          <!-- FORM -->
          <div class="login-content">
            <form @submit.prevent="login" class="fs-13px">
              <!-- Email -->
              <div class="form-floating mb-15px">
                <input
                  v-model="email"
                  type="text"
                  class="form-control h-45px fs-13px"
                  placeholder="Email Address"
                />
                <label class="d-flex align-items-center fs-13px text-gray-600">
                  Email Address
                </label>
              </div>

              <!-- Password + Show/Hide -->
              <div class="form-floating mb-15px position-relative">
                <input
                  :type="showPassword ? 'text' : 'password'"
                  v-model="password"
                  class="form-control h-45px fs-13px"
                  placeholder="Password"
                />

                <label class="d-flex align-items-center fs-13px text-gray-600"> Password </label>

                <i
                  :class="showPassword ? 'fa fa-eye-slash' : 'fa fa-eye'"
                  class="position-absolute"
                  style="right: 15px; top: 15px; cursor: pointer"
                  @click="showPassword = !showPassword"
                ></i>
              </div>

              <!-- Remember Me -->
              <div class="form-check mb-30px">
                <input class="form-check-input" type="checkbox" v-model="rememberMe" />
                <label class="form-check-label"> Remember Me </label>
              </div>

              <!-- Button -->
              <div class="mb-15px">
                <button
                  type="submit"
                  class="btn btn-theme d-block h-45px w-100 btn-lg fs-14px"
                  :disabled="loading"
                >
                  <span v-if="loading"> <i class="fa fa-spinner fa-spin"></i> Signing in... </span>
                  <span v-else> Sign me in </span>
                </button>
              </div>

              <div class="mb-40px pb-40px text-dark">
                Not a member yet?
                <a class="text-primary">Click here</a> to register.
              </div>

              <hr class="bg-gray-600 opacity-2" />

              <!-- <div class="text-gray-600 text-center mb-0">
                © Color Admin All Right Reserved 2024
              </div> -->
            </form>
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'

const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const showPassword = ref(false)
const loading = ref(false)
const router = useRouter()

// LOAD SAVED CREDENTIALS
onMounted(() => {
  const savedEmail = localStorage.getItem('saved_email')
  const savedPassword = localStorage.getItem('saved_password')

  if (savedEmail && savedPassword) {
    email.value = savedEmail
    password.value = savedPassword
    rememberMe.value = true
  }
})

function login() {
  if (!email.value || !password.value) {
    Swal.fire({
      icon: 'error',
      title: 'Missing Fields',
      text: 'Please enter your email and password.',
    })
    return
  }

  loading.value = true

  setTimeout(() => {
    loading.value = false

    // Remember Me Logic
    if (rememberMe.value) {
      localStorage.setItem('saved_email', email.value)
      localStorage.setItem('saved_password', password.value)
    } else {
      localStorage.removeItem('saved_email')
      localStorage.removeItem('saved_password')
    }

    // Login token
    localStorage.setItem('token', 'dummy_token')

    Swal.fire({
      icon: 'success',
      title: 'Login Successful!',
      timer: 1200,
      showConfirmButton: false,
    })

    router.push('/dashboard')
  }, 900)
}
</script>

<style>
.q-page {
  padding: 0 !important;
}
</style>
