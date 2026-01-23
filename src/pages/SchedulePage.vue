<template>
  <q-page class="app-content q-pa-lg">
    <ol class="breadcrumb float-xl-end">
      <li class="breadcrumb-item">Home</li>
      <li class="breadcrumb-item">Template</li>
      <li class="breadcrumb-item active">User List</li>
    </ol>

    <h1 class="page-header" style="margin: 10px 0 10px 0">
      Schedule <small>List of Schedule</small>
    </h1>

    <div class="row">
      <ReusableDataTable
        table-id="users-table"
        :headers="userHeaders"
        panelTitle="User List"
        btntext="New Schedule"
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
      title="Set Schedule"
      :col="4"
      :form="form"
      :fields="createUserFields"
      @save="createUser"
    />

    <EditForm
      v-model="showEditModal"
      title="Edit User"
      :col="4"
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

    <ViewModal
      v-model="showViewModal"
      :userData="viewUserData"
      title="Schedule Full Details"
      :col="4"
    />
  </q-page>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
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

const form = reactive({
  form_type: '',
})

const baptismFields = [
  { label: 'Child Name', key: 'child_name', type: 'text', required: true },
  { label: 'Place of Birth', key: 'place_of_birth', type: 'text', required: true },
  { label: 'Date of Baptism', key: 'baptism_date', type: 'date', required: true },
  { label: 'Parents Residence', key: 'parents_residence', type: 'text', required: true },
  { label: 'Assign Priest', key: 'assigned_prist', type: 'text', required: true },
  { label: 'Sponsor 1', key: 'sponsor1', type: 'text', required: true },
  { label: 'Sponsor 2', key: 'sponsor2', type: 'text', required: true },
  { label: 'Sponsor 3', key: 'sponsor3', type: 'text', required: true },
  { label: 'Schedule Label', key: 'schedule_label', type: 'text', required: true },
]

const marriageFields = [
  { label: 'Groom Name', key: 'groom_name', type: 'text', required: true },
  { label: 'Bride Name', key: 'bride_name', type: 'text', required: true },
  { label: 'Wedding Date', key: 'wedding_date', type: 'date' },
  { label: 'Wedding Time', key: 'wedding_time', type: 'time' },
  { label: 'Assign Priest', key: 'assigned_prist', type: 'text', required: true },
  { label: 'Sponsor(ninang)', key: 'sponsor_ninang', type: 'text', required: true },
  { label: 'Sponsor(ninong)', key: 'sponsor_ninong', type: 'text', required: true },
  { label: 'Schedule Label', key: 'schedule_label', type: 'text', required: true },
]

const deathFields = [
  { label: 'Deceased Name', key: 'deceased_name', type: 'text', required: true },
  { label: 'Date of Death', key: 'death_date', type: 'date', required: true },
  { label: 'Cause of Death', key: 'cause_of_death', type: 'text', required: true },
  { label: 'Burial Date', key: 'burial_date', type: 'date' },
  { label: 'Burial Time', key: 'burial_time', type: 'time' },
  { label: 'Burial Place', key: 'burial_place', type: 'text' },
  { label: 'Assign Priest', key: 'assigned_prist', type: 'text', required: true },
  { label: 'Schedule Label', key: 'schedule_label', type: 'text', required: true },
]

const regular_massFields = [
  { label: 'Schedule Label', key: 'schedule_label', type: 'text', required: true },
  { label: 'Mass Date', key: 'mass_date', type: 'date' },
  { label: 'Mass Time', key: 'mass_time', type: 'time' },
  { label: 'Assign Priest', key: 'assigned_prist', type: 'text', required: true },
]

const baseFields = [
  {
    label: 'Choose Form Type',
    key: 'form_type',
    type: 'select',
    options: ['Baptism', 'Marriage', 'Death', 'Regular Mass'],
    required: true,
  },
]

/* HEADERS */
const userHeaders = [
  { label: 'ID', key: 'id', width: '5%' },
  { label: 'Schedule Label', key: 'schedule_label' },
  { label: 'Assigned Priest', key: 'assigned_priest' },
  { label: 'Type', key: 'type' },
  { label: 'Date', key: 'date' },
  { label: 'Time', key: 'time' },
  { label: 'Status', key: 'status' },
  {
    label: 'Action',
    key: 'action',
    type: 'actions',
    width: '8%',
    button_action: true,
    buttons: { view: true, edit: true, delete: true },
  },
]

/* DATA */
const userData = [
  {
    id: 1,
    schedule_label: 'Baby Jane Christening',
    assigned_priest: 'Fr. Dioszalde A. Cutas',
    type: 'Baptism',
    date: 'January 30, 2026',
    time: '10:00 AM',
    status: 'Upcoming',
  },
  {
    id: 2,
    schedule_label: 'Mr. and Mrs. Smith Wedding',
    assigned_priest: 'Fr. Presciano Boncales',
    type: 'Marriage',
    date: 'March 10, 2026',
    time: '9:00 AM',
    status: 'Upcoming',
  },
  {
    id: 3,
    schedule_label: 'Burial for BBM',
    assigned_priest: 'Fr. Presciano ',
    type: 'Death',
    date: 'april 20, 2026',
    time: '9:00 AM',
    status: 'Upcoming',
  },
  {
    id: 4,
    schedule_label: 'Sunday Mass',
    assigned_priest: 'Fr. Boncales',
    type: 'Regular Mass',
    date: 'January 18, 2026',
    time: '9:00 AM',
    status: 'Upcoming',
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
const createUserFields = computed(() => {
  console.log('Form type:', form.form_type) // 🔍 DEBUG

  if (form.form_type === 'Baptism') {
    return [...baseFields, ...baptismFields]
  }

  if (form.form_type === 'Marriage') {
    return [...baseFields, ...marriageFields]
  }

  if (form.form_type === 'Death') {
    return [...baseFields, ...deathFields]
  }

  if (form.form_type === 'Regular Mass') {
    return [...baseFields, ...regular_massFields]
  }
  return baseFields
})

// { label: "Description", key: "description", type: "textarea" }
// { label: "Profile Picture", key: "profile_image", type: "image" }

const editFields = computed(() => {
  if (!selectedUser.value.type) return []

  if (selectedUser.value.type === 'Baptism') {
    return [
      { label: 'Child Name', key: 'child_name', type: 'text', required: true },
      { label: 'Place of Birth', key: 'place_of_birth', type: 'text', required: true },
      { label: 'Date of Baptism', key: 'baptism_date', type: 'date', required: true },
      { label: 'Parents Residence', key: 'parents_residence', type: 'text', required: true },
      { label: 'Assign Priest', key: 'assigned_prist', type: 'text', required: true },
      { label: 'Sponsor 1', key: 'sponsor1', type: 'text', required: true },
      { label: 'Sponsor 2', key: 'sponsor2', type: 'text', required: true },
      { label: 'Sponsor 3', key: 'sponsor3', type: 'text', required: true },
      { label: 'Schedule Label', key: 'schedule_label', type: 'text', required: true },
    ]
  }

  if (selectedUser.value.type === 'Marriage') {
    return [
      { label: 'Groom Name', key: 'groom_name', type: 'text', required: true },
      { label: 'Bride Name', key: 'bride_name', type: 'text', required: true },
      { label: 'Wedding Date', key: 'wedding_date', type: 'date' },
      { label: 'Wedding Time', key: 'wedding_time', type: 'time' },
      { label: 'Assign Priest', key: 'assigned_prist', type: 'text', required: true },
      { label: 'Sponsor(ninang)', key: 'sponsor_ninang', type: 'text', required: true },
      { label: 'Sponsor(ninong)', key: 'sponsor_ninong', type: 'text', required: true },
      { label: 'Schedule Label', key: 'schedule_label', type: 'text', required: true },
    ]
  }

  if (selectedUser.value.type === 'Death') {
    return [
      { label: 'Date of Death', key: 'death_date', type: 'date', required: true },
      { label: 'Cause of Death', key: 'cause_of_death', type: 'text', required: true },
      { label: 'Burial Date', key: 'burial_date', type: 'date' },
      { label: 'Burial Time', key: 'burial_time', type: 'time' },
      { label: 'Burial Place', key: 'burial_place', type: 'text' },
      { label: 'Assign Priest', key: 'assigned_prist', type: 'text', required: true },
      { label: 'Schedule Label', key: 'schedule_label', type: 'text', required: true },
    ]
  }

  if (selectedUser.value.type === 'Regular Mass') {
    return [
      { label: 'Schedule Label', key: 'schedule_label', type: 'text', required: true },
      { label: 'Mass Date', key: 'mass_date', type: 'date' },
      { label: 'Mass Time', key: 'mass_time', type: 'time' },
      { label: 'Assign Priest', key: 'assigned_prist', type: 'text', required: true },
    ]
  }

  return []
})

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
