<template>
  <q-page class="app-content q-pa-lg">
    <ol class="breadcrumb float-xl-end">
      <li class="breadcrumb-item">Home</li>
      <li class="breadcrumb-item">Death</li>
      <li class="breadcrumb-item active">Death List</li>
    </ol>

    <h1 class="page-header" style="margin: 10px 0 10px 0">Death Record</h1>

    <div class="row">
      <ReusableDataTable
        table-id="Death-table"
        :headers="userHeaders"
        panelTitle="List of Death"
        :rows="userData"
        :total="totalUsers"
        :showListRequestButton="true"
        btntext="List of Request"
        :icon="'fa fa-list-ol'"
        @ListRequest="goToDeathListRequest"
        @view="onView"
        @edit="onEdit"
        @delete="onDelete"
        @sendrequest="onSendRequest"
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

    <ViewModal v-model="showViewModal" :userData="viewUserData" :col="4" title="View Deatails" />

    <SendRequestModal
      v-model="showSendRequestModal"
      :userData="viewSendRequestData"
      partxt="Are you sure to request death certificate for"
    />
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import ReusableDataTable from 'components/ReusableDataTable.vue'
import NewForm from 'components/NewForm.vue'
import EditForm from 'components/EditForm.vue'
import DeleteConfirm from 'components/DeleteConfirm.vue'
import ViewModal from 'components/ViewModal.vue'
import SendRequestModal from 'components/SendRequestModal.vue'
import { useRouter } from 'vue-router'

const showCreateModal = ref(false)
const totalUsers = 20

const showEditModal = ref(false)
const selectedUser = ref({})

const showDeleteModal = ref(false)
const deleteItemName = ref('')
const deleteItemId = ref(null)

const showViewModal = ref(false)
const viewUserData = ref({})

const showSendRequestModal = ref(false)
const viewSendRequestData = ref({})

const router = useRouter()

/* HEADERS */
const userHeaders = [
  { label: 'ID', key: 'id', width: '5%' },
  { label: 'Deceased Name', key: 'deceased_name' },
  { label: 'Address', key: 'address' },
  { label: 'Date of Death', key: 'date_of_Death' },
  { label: 'Burial Date', key: 'burial_date' },
  { label: 'Assigned Priest', key: 'assigned_priest' },
  {
    label: 'Action',
    key: 'action',
    type: 'actions',
    width: '6%',
    button_action: true,
    buttons: { view: true, edit: false, delete: true, sendrequest: true },
  },
]

/* DATA */
const userData = [
  {
    id: 1,
    deceased_name: 'Joe Smith',
    address: 'Poblacion Trinidad',
    date_of_Death: 'January 8, 2026',
    cause_of_date: 'Accident',
    burial_date: 'January 13, 2026',
    burial_time: '2:00 PM',
    burial_palce: 'Trinidad Cemetery',
    assigned_priest: 'Fr. Presciano Boncales',
  },
  {
    id: 2,
    deceased_name: 'Allan Roses',
    address: 'Tagum Trinidad',
    date_of_Death: 'January 10, 2026',
    cause_of_date: 'Accident',
    burial_date: 'January 16, 2026',
    burial_time: '2:00 PM',
    burial_palce: 'Trinidad Cemetery',
    assigned_priest: 'Fr. Boncales',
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

function onSendRequest(row) {
  viewSendRequestData.value = { ...row }
  showSendRequestModal.value = true
}

function goToDeathListRequest() {
  router.push('/deathlistrequest')
}
</script>
