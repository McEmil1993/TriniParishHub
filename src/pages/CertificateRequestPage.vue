<template>
  <q-page class="app-content q-pa-lg">
    <ol class="breadcrumb float-xl-end">
      <li class="breadcrumb-item">Home</li>
      <li class="breadcrumb-item">Template</li>
      <li class="breadcrumb-item active">User List</li>
    </ol>

    <h1 class="page-header" style="margin: 10px 0 10px 0">Certificate Request</h1>

    <div class="row">
      <ReusableDataTable
        table-id="certificaterequest-table"
        :headers="userHeaders"
        panelTitle="List of Certificate Request"
        :rows="userData"
        :total="totalUsers"
        :showNewButton="False"
        @new="openCreateUser"
        @view="onView"
        @edit="onEdit"
        @delete="onDelete"
        @approved="onApproved"
        @declined="onDeclined"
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

    <!-- <ViewModal v-model="showViewModal" :userData="viewUserData" /> -->

    <ApprovedModal v-model="showApprovedModal" :userData="viewApprovedData" />
    <DeclinedModal v-model="showDeclinedModal" :userData="viewDeclinedData" />
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import ReusableDataTable from 'components/ReusableDataTable.vue'
import NewForm from 'components/NewForm.vue'
import EditForm from 'components/EditForm.vue'
import DeleteConfirm from 'components/DeleteConfirm.vue'
// import ViewModal from 'components/ViewModal.vue'
import ApprovedModal from 'components/ApprovedModal.vue'
import DeclinedModal from 'components/DeclinedModal.vue'

const showCreateModal = ref(false)
const totalUsers = 20

const showEditModal = ref(false)
const selectedUser = ref({})

const showDeleteModal = ref(false)
const deleteItemName = ref('')
const deleteItemId = ref(null)

const showViewModal = ref(false)
const viewUserData = ref({})

const showApprovedModal = ref(false)
const viewApprovedData = ref({})

const showDeclinedModal = ref(false)
const viewDeclinedData = ref({})

/* HEADERS */
const userHeaders = [
  { label: 'ID', key: 'id', width: '5%' },
  // { label: 'Photo', key: 'photo', width: '1%', type: 'image' },
  { label: 'Certificate Type', key: 'certificate_type' },
  { label: 'Requested by ', key: 'requested_by' },
  { label: 'Date Requested', key: 'date_requested' },
  { label: 'Status', key: 'status' },
  {
    label: 'Action',
    key: 'action',
    type: 'actions',
    width: '6%',
    button_action: true,
    buttons: { view: false, edit: false, delete: false, approved: true, declined: true },
  },
]

/* DATA */
const userData = [
  {
    id: 1,
    certificate_type: 'Baptismal certificate',
    requested_by: 'James Wade',
    date_requested: 'January 6, 2026',
    status: 'Pending',
  },
  {
    id: 2,
    certificate_type: 'Marriage Certificate',
    requested_by: 'Inn Sy',
    date_requested: 'January 5, 2026',
    status: 'Pending',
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
  { label: 'Cert', key: 'firstname', type: 'text', required: true },
  { label: 'Middle Name', key: 'middlename', type: 'text', required: true },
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

function onApproved(row) {
  viewApprovedData.value = { ...row }
  showApprovedModal.value = true
}

function onDeclined(row) {
  viewDeclinedData.value = { ...row }
  showDeclinedModal.value = true
}
</script>
