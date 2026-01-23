<template>
  <q-page class="app-content q-pa-lg">
    <ol class="breadcrumb float-xl-end">
      <li class="breadcrumb-item">Home</li>
      <li class="breadcrumb-item">Marriage</li>
      <li class="breadcrumb-item active">Marriage List</li>
    </ol>

    <h1 class="page-header" style="margin: 10px 0 10px 0">Marriage Record</h1>

    <div class="row">
      <ReusableDataTable
        table-id="Marriage-table"
        :headers="userHeaders"
        panelTitle="List of Marriage"
        :rows="userData"
        :total="totalUsers"
        :showListRequestButton="true"
        btntext="List of Request"
        :icon="'fa fa-list-ol'"
        @ListRequest="goToMarriageListRequest"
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
      partxt="Are you sure to request marriage certificate for"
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
  { label: "Groom's Name", key: 'grooms_name' },
  { label: "Bride's Name", key: 'brides_name' },
  { label: 'Date of Marriage', key: 'date_of_marriage' },
  { label: 'Place of Marriage', key: 'place_of_marriage' },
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
    grooms_name: 'Joe Smith',
    grooms_father_name: 'James Smith',
    grooms_mother_name: 'Jenny Smith',
    brides_name: 'Alexa Maiks',
    brides: 'James Smith',
    brides_mother_name: 'Jenny Smith',
    date_of_marriage: 'February 6, 2026',
    place_of_marriage: 'Tagbilaran City',
    assigned_priest: 'Fr. Presciano Boncales',
  },
  {
    id: 2,
    grooms_name: 'Joey Bernard',
    grooms_father_name: 'Jam Bernard',
    grooms_mother_name: 'Lenny Bernard',
    brides_name: 'Siri Shriff',
    brides: 'Han Shriff',
    brides_mother_name: 'Shera Shriff',
    date_of_marriage: 'December 2, 2021',
    place_of_marriage: 'Trinidad',
    assigned_priest: 'Fr. Presciano Boncales',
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

function goToMarriageListRequest() {
  router.push('/marriagelistrequest')
}
</script>
