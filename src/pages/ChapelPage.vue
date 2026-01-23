<template>
  <q-page class="app-content q-pa-lg">
    <ol class="breadcrumb float-xl-end">
      <li class="breadcrumb-item">Home</li>
      <li class="breadcrumb-item">Template</li>
      <li class="breadcrumb-item active">User List</li>
    </ol>

    <h1 class="page-header" style="margin: 10px 0 10px 0">Chapel <small>List of Chapel</small></h1>

    <div class="row">
      <ReusableDataTable
        table-id="chapel-table"
        :headers="userHeaders"
        panelTitle="Chapel List"
        btntext="New Chapel"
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

    <ViewModal v-model="showViewModal" :userData="viewUserData" />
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
  { label: 'ID', key: 'id', width: '1%' },
  { label: 'Chapel Name', key: 'chapelname' },
  { label: 'Patron Saint', key: 'patronsaint' },
  { label: 'Feast Day', key: 'feastday' },
  { label: 'Sitio', key: 'sitio' },
  { label: 'Barangay', key: 'barangay' },
  {
    label: 'Action',
    key: 'action',
    type: 'actions',
    width: '7%',
    button_action: true,
    buttons: { view: false, edit: true, delete: true },
  },
]

/* DATA */
const userData = [
  {
    id: 1,
    chapelname: 'Immaculada Conception Chapel',
    patronsaint: 'Immaculada Conception',
    feastday: 'December 8',
    sitio: 'Zone 1 Centro',
    barangay: 'Poblacion',
  },

  {
    id: 2,
    chapelname: 'San Vicente Ferrer Chapel',
    patronsaint: 'San Vicente Ferrer',
    feastday: 'November 24',
    sitio: 'Centro',
    barangay: 'San Vicente',
  },

  {
    id: 3,
    chapelname: 'Sto. Niño Chapel',
    patronsaint: 'Sto. Niño',
    feastday: 'January 15',
    sitio: 'Centro',
    barangay: 'Kinan-oan',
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
  { label: 'Chapel Name', key: 'chapelname', type: 'text', required: true },
  { label: 'Patron Saint', key: 'patronsaint', type: 'text', required: true },
  { label: 'Feast Day', key: 'feastday', type: 'date', required: true },
  { label: 'Sitio', key: 'sitio', type: 'text', required: true },
  { label: 'Barangay', key: 'barangay', type: 'text', required: true },

  // { label: "Description", key: "description", type: "textarea" }
  // { label: "Profile Picture", key: "profile_image", type: "image" }
]

const editFields = [
  { label: 'Chapel Name', key: 'chapelname', type: 'text', required: true },
  { label: 'Patron Saint', key: 'patronsaint', type: 'text', required: true },
  { label: 'Feast Day', key: 'feastday', type: 'date', required: true },
  { label: 'Sitio', key: 'sitio', type: 'text', required: true },
  { label: 'Barangay', key: 'barangay', type: 'text', required: true },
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
