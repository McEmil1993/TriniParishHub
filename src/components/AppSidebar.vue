<template>
  <div id="sidebar" class="app-sidebar">

    <div class="app-sidebar-content" data-scrollbar="true" data-height="100%">
      
      <div class="menu">

        <div class="menu-profile">
          <a class="menu-profile-link">
            <div class="menu-profile-cover with-shadow"></div>
            <div class="menu-profile-image">
              <img src="/coloradmin/img/user/user-13.jpg">
            </div>
            <div class="menu-profile-info">
              <div class="d-flex align-items-center">
                <div class="flex-grow-1">Sean Ngu</div>
              </div>
              <small>Frontend developer</small>
            </div>
          </a>
        </div>

        <div class="menu-header">Navigation</div>

        <!-- DASHBOARD -->
        <div :class="['menu-item', isActive('/dashboard') ? 'active' : '']">
          <router-link to="/dashboard" class="menu-link">
            <div class="menu-icon"><i class="fa fa-sitemap"></i></div>
            <div class="menu-text">Dashboard</div>
          </router-link>
        </div>

        
        <!-- PARISHIONERS -->
        <div :class="['menu-item', isActive('/parishioners') ? 'active' : '']">
          <router-link to="/parishioners" class="menu-link">
            <div class="menu-icon"><i class="fa fa-users"></i></div>
            <div class="menu-text">Parishioners</div>
          </router-link>
        </div>

        <!-- USERS -->
        <div :class="['menu-item', isActive('/users') ? 'active' : '']">
          <router-link to="/users" class="menu-link">
            <div class="menu-icon"><i class="fa fa-users"></i></div>
            <div class="menu-text">Users</div>
          </router-link>
        </div>

        

        <!-- ADD MORE MENU BELOW -->
        <slot/>

      </div>

    </div>

  </div>

  <div class="app-sidebar-bg"></div>
  <div class="app-sidebar-mobile-backdrop"></div>
</template>

<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()

function isActive(path) {
  return route.path.startsWith(path)
}
</script>
