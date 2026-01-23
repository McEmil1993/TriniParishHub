<template>
  <div id="sidebar" class="app-sidebar">
    <div class="app-sidebar-content" data-scrollbar="true" data-height="100%">
      <div class="menu">
        <div class="menu-profile">
          <a class="menu-profile-link">
            <div class="menu-profile-cover with-shadow"></div>
            <div class="menu-profile-image">
              <img src="/coloradmin/img/user/user-13.jpg" />
            </div>
            <div class="menu-profile-info">
              <div class="d-flex align-items-center">
                <div class="flex-grow-1">John</div>
              </div>
              <small>Parish Head</small>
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

        <!-- CHAPEL -->
        <div :class="['menu-item', isActive('/chapel') ? 'active' : '']">
          <router-link to="/chapel" class="menu-link">
            <div class="menu-icon"><i class="fa-solid fa-church"></i></div>
            <div class="menu-text">Chapel</div>
          </router-link>
        </div>

        <!-- CERTIFICATE REQUEST -->
        <div :class="['menu-item', isActive('/certificaterequest') ? 'active' : '']">
          <router-link to="/certificaterequest" class="menu-link">
            <div class="menu-icon"><i class="fa-solid fa-file-signature"></i></div>
            <div class="menu-text">Certificate Request</div>
          </router-link>
        </div>

        <!-- Schedule -->
        <div :class="['menu-item', isActive('/schedule') ? 'active' : '']">
          <router-link to="/schedule" class="menu-link">
            <div class="menu-icon"><i class="fa-solid fa-calendar-days"></i></div>
            <div class="menu-text">Schedule</div>
          </router-link>
        </div>

        <!-- Data Record -->
        <div :class="['menu-item', 'has-sub', isOpen ? 'expand' : '']">
          <div class="menu-link dropdown-toggle" @click="toggleDropdown">
            <div class="menu-icon"><i class="fa-solid fa-database"></i></div>
            <div class="menu-text">Data Record</div>
            <i class="fa-solid fa-chevron-down ms-auto" :class="isOpen ? 'rotate' : ''"></i>
          </div>

          <div class="menu-submenu" :style="{ display: isOpen ? 'block' : 'none' }">
            <div :class="['menu-item', isActive('/baptism') ? 'active' : '']">
              <router-link to="/baptism" class="menu-link">
                <div class="menu-icon"><i class="fa-solid fa-bible"></i></div>
                <div class="menu-text">Baptism</div>
              </router-link>
            </div>
            <div :class="['menu-item', isActive('/confirmation') ? 'active' : '']">
              <router-link to="/confirmation" class="menu-link">
                <div class="menu-icon"><i class="fa-solid fa-hands-praying"></i></div>
                <div class="menu-text">Confirmation</div>
              </router-link>
            </div>
            <div :class="['menu-item', isActive('/marriage') ? 'active' : '']">
              <router-link to="/marriage" class="menu-link">
                <div class="menu-icon"><i class="fa-solid fa-heart"></i></div>
                <div class="menu-text">Marriage</div>
              </router-link>
            </div>
            <div :class="['menu-item', isActive('/death') ? 'active' : '']">
              <router-link to="/death" class="menu-link">
                <div class="menu-icon"><i class="fa-solid fa-book-dead"></i></div>
                <div class="menu-text">Death</div>
              </router-link>
            </div>
          </div>
        </div>

        <!-- Reports Analytics -->
        <div :class="['menu-item', isActive('/reportsanalytics') ? 'active' : '']">
          <router-link to="/reportsanalytics" class="menu-link">
            <div class="menu-icon"><i class="fa-solid fa-chart-line"></i></div>
            <div class="menu-text">Reports Analytics</div>
          </router-link>
        </div>

        <!-- Users Management -->
        <div :class="['menu-item', isActive('/usersmanagement') ? 'active' : '']">
          <router-link to="/usersmanagement" class="menu-link">
            <div class="menu-icon"><i class="fa-solid fa-user-gear"></i></div>
            <div class="menu-text">Users Managemnet</div>
          </router-link>
        </div>

        <!-- Role and Permission -->
        <div :class="['menu-item', isActive('/rolepermission') ? 'active' : '']">
          <router-link to="/rolepermission" class="menu-link">
            <div class="menu-icon"><i class="fa-solid fa-lock"></i></div>
            <div class="menu-text">Role and Permission</div>
          </router-link>
        </div>

        <!-- USERS
        <div :class="['menu-item', isActive('/users') ? 'active' : '']">
          <router-link to="/users" class="menu-link">
            <div class="menu-icon"><i class="fa fa-users"></i></div>
            <div class="menu-text">Users</div>
          </router-link>
        </div> -->

        <!-- ADD MORE MENU BELOW -->
        <slot />
      </div>
    </div>
  </div>

  <div class="app-sidebar-bg"></div>
  <div class="app-sidebar-mobile-backdrop"></div>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isOpen = ref(false)

function isActive(path) {
  return route.path?.startsWith(path)
}

function toggleDropdown() {
  isOpen.value = !isOpen.value
  nextTick(() => {
    const menuItem = document.querySelector('.menu-item.has-sub')
    if (menuItem) {
      if (isOpen.value) {
        menuItem.classList.add('expand')
      } else {
        menuItem.classList.remove('expand')
      }
    }
  })
}
</script>
