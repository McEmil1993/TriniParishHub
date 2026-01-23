<template>
  <q-page class="app-content q-pa-lg">
    <ol class="breadcrumb float-xl-end">
      <li class="breadcrumb-item">Home</li>
      <li class="breadcrumb-item">Template</li>
      <li class="breadcrumb-item active">User List</li>
    </ol>

    <h1 class="page-header" style="margin: 10px 0 10px 0">
      Template <small>List of system Template</small>
    </h1>

    <div class="row">
      <ReusableDataTable
        table-id="users-table"
        :headers="userHeaders"
        panelTitle="User List"
        btntext="template"
        :rows="userData"
        :total="totalUsers"
        :showNewButton="true"
        @new="openCreateUser"
        @view="onView"
        @edit="onEdit"
        @delete="onDelete"
      />
    </div>

    <NewForm
      v-model="showCreateModal"
      title="Create User"
      :initial="{}"
      :fields="createUserFields"
      @save="createUser"
    />

    <EditForm
      v-model="showEditModal"
      title="Edit User"
      :fields="editFields"
      :initial="selectedUser"
      @update="saveEditedUser"
    />

    <DeleteConfirm
      v-model="showDeleteModal"
      :itemName="deleteItemName"
      :itemId="deleteItemId"
      @confirm="deleteUser"
    />

    <ViewModal v-model="showViewModal" title="change title header" :userData="viewUserData" />
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import ReusableDataTable from 'components/ReusableDataTable.vue'
import NewForm from 'components/NewForm.vue'
import EditForm from 'components/EditForm.vue'
import DeleteConfirm from 'components/DeleteConfirm.vue'
import ViewModal from 'components/ViewModal.vue'

const showCreateModal = ref(false)
const totalUsers = 2

const showEditModal = ref(false)
const selectedUser = ref({})

const showDeleteModal = ref(false)
const deleteItemName = ref('')
const deleteItemId = ref(null)

const showViewModal = ref(false)
const viewUserData = ref({})

/* HEADERS */
const userHeaders = [
  { label: '#', key: 'id', width: '1%' },
  { label: 'Photo', key: 'photo', width: '1%', type: 'image' },
  { label: 'Name', key: 'name' },
  { label: 'Email', key: 'email' },
  { label: 'Role', key: 'role' },
  { label: 'Role1', key: 'role1' },
  {
    label: 'Action',
    key: 'action',
    type: 'actions',
    width: '12%',
    button_action: true,
    buttons: { view: true, edit: true, delete: true },
  },
]

/* DATA */
const userData = [
  {
    id: 1,
    photo: '/coloradmin/img/user/user-1.jpg',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Admin',
    role1: 'Admin',
  },
  {
    id: 2,
    photo: '/coloradmin/img/user/user-2.jpg',
    name: 'Maria Santos',
    email: 'maria@example.com',
    role: 'Editor',
  },
]

/* OPEN MODAL */
function openCreateUser() {
  showCreateModal.value = true // 🔥 IMPORTANT FIX
}

/* SAVE NEW USER */
function createUser(data) {
  console.log('New User:', data)
}

/* FORM FIELDS */
const createUserFields = [
  { label: 'First Name', key: 'firstname', type: 'text', required: true },
  { label: 'Middle Name', key: 'middlename', type: 'text', required: true },
  // { label: "Description", key: "description", type: "textarea" }
  // { label: "Profile Picture", key: "profile_image", type: "image" }
]

const editFields = [
  { label: 'First Name', key: 'name', type: 'text', required: true },
  { label: 'Email', key: 'email', type: 'email', required: true },
  {
    label: 'Role',
    key: 'role',
    type: 'select',
    options: ['Admin', 'Editor', 'Viewer'],
    required: true,
  },
]

function onEdit(row) {
  selectedUser.value = { ...row } // load user data into modal
  showEditModal.value = true
}

function saveEditedUser(updatedUser) {
  console.log('UPDATED:', updatedUser)
}

function onDelete(row) {
  deleteItemId.value = row.id
  deleteItemName.value = row.name // dynamic NAME
  showDeleteModal.value = true
}

function deleteUser(id) {
  console.log('Deleting user with ID:', id)

  // TODO: call API here
}

function onView(row) {
  viewUserData.value = { ...row } // send all data
  showViewModal.value = true
}
</script>
