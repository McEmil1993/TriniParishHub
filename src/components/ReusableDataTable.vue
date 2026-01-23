<template>
  <div>
    <div class="panel panel-inverse">
      <!-- PANEL HEADER -->
      <div class="panel-heading d-flex justify-content-between align-items-center">
        <h4 class="panel-title">{{ props.panelTitle ?? 'Data Table' }}</h4>

        <!-- NEW BUTTON -->
        <button
          v-if="props.showNewButton"
          class="btn btn-success btn-sm modal-title"
          @click="$emit('new')"
        >
          <i :class="props.icon"></i> {{ btntext }}
        </button>

        <button
          v-if="props.showListRequestButton"
          class="btn btn-success btn-sm modal-title"
          @click="$emit('ListRequest')"
        >
          <i :class="props.icon"></i> {{ btntext }}
        </button>
      </div>

      <!-- PANEL BODY -->
      <div class="panel-body">
        <!-- TOP CONTROLS -->
        <div class="d-flex justify-content-between align-items-center mb-3">
          <!-- PAGE SIZE -->
          <div class="d-flex align-items-center">
            <select v-model="pageSize" class="form-select form-select-sm w-auto me-2">
              <option v-for="s in pageSizes" :key="s" :value="s">{{ s }}</option>
            </select>
            <span>entries per page</span>
          </div>

          <!-- SEARCH -->
          <div class="d-flex align-items-center gap-2">
            <input
              v-model="searchText"
              type="text"
              class="form-control form-control-sm"
              placeholder="Search..."
              autocomplete="off"
              :name="search_name"
              autocorrect="off"
            />
          </div>
        </div>

        <!-- TABLE -->
        <table class="table table-striped table-bordered align-middle text-nowrap">
          <thead>
            <tr>
              <th v-for="(h, index) in visibleHeaders" :key="index" :width="h.width">
                {{ h.label }}
              </th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="(row, rIndex) in paginatedRows" :key="rIndex">
              <td v-for="(h, index) in visibleHeaders" :key="index">
                <!-- IMAGE -->
                <template v-if="h.type === 'image'">
                  <img :src="row[h.key]" class="rounded h-30px" />
                </template>

                <!-- ACTION BUTTONS -->
                <template v-else-if="h.type === 'actions'">
                  <div class="btn-group">
                    <button
                      v-if="h.buttons?.view"
                      class="btn btn-info btn-sm"
                      @click="$emit('view', row)"
                    >
                      <i class="fa fa-eye"></i>
                    </button>

                    <button
                      v-if="h.buttons?.edit"
                      class="btn btn-warning btn-sm"
                      @click="$emit('edit', row)"
                    >
                      <i class="fa fa-edit"></i>
                    </button>

                    <button
                      v-if="h.buttons?.delete"
                      class="btn btn-danger btn-sm"
                      @click="$emit('delete', row)"
                    >
                      <i class="fa fa-trash"></i>
                    </button>

                    <button
                      v-if="h.buttons?.approved"
                      class="btn btn-success btn-sm"
                      @click="$emit('approved', row)"
                    >
                      <i class="fa-solid fa-circle-check"></i>
                    </button>

                    <button
                      v-if="h.buttons?.declined"
                      class="btn btn-danger btn-sm"
                      @click="$emit('declined', row)"
                    >
                      <i class="fa-solid fa-circle-xmark"></i>
                    </button>

                    <button
                      v-if="h.buttons?.sendrequest"
                      class="btn btn-success btn-sm"
                      @click="$emit('sendrequest', row)"
                    >
                      <i class="fa-solid fa-paper-plane"></i>
                    </button>

                    <button
                      v-if="h.buttons?.generate"
                      class="btn btn-success btn-sm"
                      @click="$emit('generate', row)"
                    >
                      <i class="fa-solid fa-bolt"></i>
                      <span class="btn-text"> Generate</span>
                    </button>
                  </div>
                </template>

                <!-- DEFAULT VALUE -->
                <template v-else>
                  {{ row[h.key] }}
                </template>
              </td>
            </tr>

            <!-- NO DATA -->
            <tr v-if="paginatedRows.length === 0">
              <td :colspan="visibleHeaders.length" class="text-center text-muted py-3">
                No matching records found.
              </td>
            </tr>
          </tbody>
        </table>

        <!-- PAGINATION -->
        <div class="d-flex justify-content-between align-items-center">
          <span class="text-muted">
            Showing {{ startRow + 1 }} to {{ endRow }} of {{ totalDisplay }} entries
          </span>

          <ul class="pagination mb-0">
            <li class="page-item" :class="{ disabled: page === 1 }">
              <a class="page-link" @click="prevPage">&laquo;</a>
            </li>

            <li v-for="p in totalPages" :key="p" class="page-item" :class="{ active: p === page }">
              <a class="page-link" @click="goToPage(p)">{{ p }}</a>
            </li>

            <li class="page-item" :class="{ disabled: page === totalPages }">
              <a class="page-link" @click="nextPage">&raquo;</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

defineEmits([
  'view',
  'edit',
  'delete',
  'new',
  'approved',
  'declined',
  'sendrequest',
  'ListRequest',
  'generate',
])

const props = defineProps({
  headers: Array,
  rows: Array,
  btntext: String,
  total: { type: Number, default: null },
  serverPaging: { type: Boolean, default: false },
  showNewButton: { type: Boolean, default: false },
  showListRequestButton: { type: Boolean, default: false },
  panelTitle: { type: String, default: 'Table' },

  icon: {
    type: String,
    default: 'fa fa-plus', // default icon
  },
})

/* HEADERS */
const visibleHeaders = computed(() =>
  props.headers.filter((h) => h.type !== 'actions' || h.button_action === true),
)

/* SEARCH */
const searchText = ref('')

/* PAGE SIZE */
const pageSizes = [10, 25, 50, 100]
const pageSize = ref(10)

/* PAGE NUMBER */
const page = ref(1)

/* FILTERING */
const filteredRows = computed(() => {
  if (props.serverPaging) return props.rows

  if (!searchText.value) return props.rows

  return props.rows.filter((row) =>
    Object.values(row).some((v) =>
      String(v).toLowerCase().includes(searchText.value.toLowerCase()),
    ),
  )
})

/* TOTAL DISPLAYED */
const totalDisplay = computed(() => props.total ?? filteredRows.value.length)

/* PAGINATION */
const totalPages = computed(() => Math.ceil(totalDisplay.value / pageSize.value))

const startRow = computed(() => (page.value - 1) * pageSize.value)

const endRow = computed(() => Math.min(startRow.value + pageSize.value, totalDisplay.value))

const paginatedRows = computed(() => {
  if (props.serverPaging) return props.rows
  return filteredRows.value.slice(startRow.value, endRow.value)
})

/* PAGINATION ACTIONS */
function goToPage(p) {
  if (p >= 1 && p <= totalPages.value) page.value = p
}
function prevPage() {
  if (page.value > 1) page.value--
}
function nextPage() {
  if (page.value < totalPages.value) page.value++
}

watch([searchText, pageSize], () => (page.value = 1))
</script>
