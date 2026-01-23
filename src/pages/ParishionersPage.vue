<template>
  <q-page class="app-content q-pa-lg">
    <ol class="breadcrumb float-xl-end">
      <li class="breadcrumb-item">Home</li>
      <li class="breadcrumb-item">Parishioner</li>
      <li class="breadcrumb-item active">User List</li>
    </ol>

    <h1 class="page-header" style="margin: 10px 0 10px 0">
      Parishioner <small>List of Parishioner</small>
    </h1>

    <div class="row">
      <ReusableDataTable
        table-id="parishioner-table"
        :headers="userHeaders"
        panelTitle="Parishioner List"
        btntext="New Parishioner"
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
      title="Create new parishioner"
      :initial="{}"
      :col="3"
      :fields="createUserFields"
      @save="createUser"
    />

    <EditForm
      v-model="showEditModal"
      title="Edit parishioner"
      :col="3"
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

    <ViewModal v-model="showViewModal" title="Parishioner Details" :userData="viewUserData" />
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
  { label: 'Fullname', key: 'fullname' },
  { label: 'Suffix', key: 'suffix', width: '5%' },
  { label: 'Father Name', key: 'father_name' },
  { label: 'Mother Name', key: 'mother_name' },
  {
    label: 'Action',
    key: 'action',
    type: 'actions',
    width: '10%',
    button_action: true,
    buttons: { view: true, edit: true, delete: true },
  },
]

/* DATA */
const userData = [
  {
    id: 1001,
    fullname: 'John Doe Smith',
    suffix: 'Jr.',
    father_name: 'Patrick',
    mother_name: 'Natalie',
  },
  {
    id: 1002,
    fullname: 'John Doe Smith',
    suffix: '',
    father_name: 'Patrick',
    mother_name: 'Natalie',
  },
  {
    id: 1003,
    fullname: 'Mart Santos',
    suffix: 'Jr.',
    father_name: 'Patrick',
    mother_name: 'Natalie',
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
  { label: 'Last Name', key: 'lastname', type: 'text', required: true },
  { label: 'Suffix', key: 'suffix', type: 'text' },
  { label: 'Province', key: 'province', type: 'text', required: true },
  { label: 'Municipal', key: 'municipal', type: 'text', required: true },
  { label: 'Barangay', key: 'barangay', type: 'text', required: true },
  { label: 'Purok', key: 'purok', type: 'text', required: true },
  { label: 'Contact', key: 'contact', type: 'number', required: true },
  { label: 'Birthdate', key: 'birthdate', type: 'date', required: true },
  {
    label: 'Martial Status',
    key: 'martial_status',
    type: 'select',
    options: ['Single', 'Married', 'widow'],
    required: true,
  },
  { label: 'Gender', key: 'gender', type: 'select', options: ['Male', 'Female'], required: true },
  { label: 'Mother Name', key: 'mother_name', type: 'text', required: true },
  { label: 'Father Name', key: 'father_name', type: 'text', required: true },
]

const editFields = [
  { label: 'First Name', key: 'firstname', type: 'text', required: true },
  { label: 'Middle Name', key: 'middlename', type: 'text', required: true },
  { label: 'Last Name', key: 'lastname', type: 'text', required: true },
  { label: 'Suffix', key: 'suffix', type: 'text' },
  { label: 'Province', key: 'province', type: 'text', required: true },
  { label: 'Municipal', key: 'municipal', type: 'text', required: true },
  { label: 'Barangay', key: 'barangay', type: 'text', required: true },
  { label: 'Purok', key: 'purok', type: 'text', required: true },
  { label: 'Contact', key: 'contact', type: 'number', required: true },
  { label: 'Birthdate', key: 'birthdate', type: 'date', required: true },
  {
    label: 'Martial Status',
    key: 'martial_status',
    type: 'select',
    options: ['Single', 'Married', 'widow'],
    required: true,
  },
  { label: 'Gender', key: 'gender', type: 'select', options: ['Male', 'Female'], required: true },
  { label: 'Mother Name', key: 'mother_name', type: 'text', required: true },
  { label: 'Father Name', key: 'father_name', type: 'text', required: true },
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
