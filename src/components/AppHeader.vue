<template>
  <div id="header" class="app-header" data-bs-theme="dark">
    
    <div class="navbar-header">
      <a class="navbar-brand">
        <i class="fab fa-facebook-square fa-lg"></i>
        <b>Color</b> Admin <small>social</small>
      </a>

      <button class="navbar-mobile-toggler">
        <span class="icon-bar"></span>
        <span class="icon-bar"></span>
        <span class="icon-bar"></span>
      </button>
    </div>

    <!-- RIGHT NAV -->
    <div class="navbar-nav">

      <!-- Search -->
      <div class="navbar-item navbar-form">
        <div class="form-group">
          <input type="text" class="form-control" placeholder="Enter keyword">
          <button class="btn btn-search"><i class="fa fa-search"></i></button>
        </div>
      </div>

      <!-- Notification -->
      <!-- <div class="navbar-item dropdown">
        <a class="navbar-link dropdown-toggle icon" data-bs-toggle="dropdown">
          <i class="fa fa-bell"></i>
          <span class="badge">5</span>
        </a>
      </div> -->

      <!-- User Menu -->
      <div class="navbar-item navbar-user dropdown">
        <a class="navbar-link dropdown-toggle d-flex align-items-center" data-bs-toggle="dropdown">
          <img src="/coloradmin/img/user/user-13.jpg" />
          <span class="d-none d-md-inline">Adam Schwartz</span>
        </a>

        <div class="dropdown-menu dropdown-menu-end me-1">
          <a class="dropdown-item" @click.prevent>Profile</a>
          <a class="dropdown-item">Inbox</a>
          <a class="dropdown-item">Settings</a>
          <div class="dropdown-divider"></div>
          <a class="dropdown-item" @click="logout">Logout</a>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

function logout() {
  localStorage.removeItem('token')
  router.push('/login')
}
</script>
