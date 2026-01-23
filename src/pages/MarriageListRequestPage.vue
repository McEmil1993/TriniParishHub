<template>
  <q-page class="app-content q-pa-lg">
    <ol class="breadcrumb float-xl-end">
      <li class="breadcrumb-item">Home</li>
      <li class="breadcrumb-item">Mariiage List Of Request</li>
      <li class="breadcrumb-item active">List of Request</li>
    </ol>

    <h1 class="page-header" style="margin: 10px 0 10px 0">List Of Request</h1>

    <div class="row">
      <ReusableDataTable
        table-id="ListofRequest-table"
        :headers="userHeaders"
        panelTitle="Mariiage List Of Request"
        btntext="Approved History"
        :icon="'fa fa-check'"
        :rows="userData"
        :total="totalUsers"
        :showNewButton="true"
        @new="k"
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
const totalUsers = 20

const showEditModal = ref(false)
const selectedUser = ref({})

const showDeleteModal = ref(false)
const deleteItemName = ref('')
const deleteItemId = ref(null)

const showViewModal = ref(false)
const viewUserData = ref({})

/* HEADERS */
const userHeaders = [
  { label: 'ID', key: 'id', width: '5%' },
  { label: 'Requested by', key: 'requested_by' },
  { label: 'Date Request', key: 'date_request' },
  { label: 'Status', key: 'status' },
  {
    label: 'Action',
    key: 'action',
    type: 'actions',
    width: '8%',
    button_action: true,
    buttons: { generate: true },
  },
]

/* DATA */
const userData = [
  {
    id: 1,
    requested_by: 'John Doe',
    date_request: 'January 5, 2026',
    status: 'pending',
  },
  {
    id: 2,
    requested_by: 'Inn Buns',
    date_request: 'January 2, 2026',
    status: 'Approved',
  },
]

/* OPEN MODAL */
// function openCreateUser() {
//   showCreateModal.value = true // 🔥 IMPORTANT FIX
// }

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
