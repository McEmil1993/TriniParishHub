<template>
  <q-page class="app-content q-pa-lg">
    <ol class="breadcrumb float-xl-end">
      <li class="breadcrumb-item">Home</li>
      <li class="breadcrumb-item">Baptism</li>
      <li class="breadcrumb-item active">Baptism List</li>
    </ol>

    <h1 class="page-header" style="margin: 10px 0 10px 0">Baptism Record</h1>

    <div class="row">
      <ReusableDataTable
        table-id="Baptism-table"
        :headers="userHeaders"
        panelTitle="List of Baptism"
        :rows="userData"
        :total="totalUsers"
        :showListRequestButton="true"
        btntext="List of Request"
        :icon="'fa fa-list-ol'"
        @ListRequest="goToBaptismListRequest"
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
      partxt="Are you sure to request baptism certificate for"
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
  // { label: 'Photo', key: 'photo', width: '1%', type: 'image' },
  { label: 'Name of Child', key: 'name_of_child' },
  { label: 'Date of Birth', key: 'date_of_birth' },
  { label: 'Place of Birth', key: 'place_of_birth' },
  { label: 'Date of Baptism', key: 'date_of_baptism' },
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
    name_of_child: 'Joe Smith',
    date_of_birth: 'January 6, 2026',
    place_of_birth: 'Tagbilaran City',
    date_of_baptism: 'February 6, 2026',
    assigned_priest: 'Fr. Presciano Boncales',
    baptismal_sponsor: 'Roland Auntentico, Grace Dela Cruz, James Auza',
    name_of_father: 'Steve Smith',
    name_of_mother: 'Hannah Smith',
    parents_residence: 'Trinidad State',
  },
  {
    id: 2,
    name_of_child: 'Mark Hernandez',
    date_of_birth: 'March 16, 2026',
    place_of_birth: 'Tagbilaran City',
    date_of_baptism: 'April 6, 2026',
    assigned_priest: 'Fr. Presciano Boncales',
    baptismal_sponsor: 'Rolando Aunten, Gracia Cruz, James Yap',
    name_of_father: 'Joseph Hernandez',
    name_of_mother: 'Ira Hernandez',
    parents_residence: 'Trinidad Poblacion',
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

function goToBaptismListRequest() {
  router.push('/baptismlistrequest')
}
</script>
