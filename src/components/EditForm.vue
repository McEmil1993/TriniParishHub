<template>
  <!-- Bootstrap Modal -->
  <div class="modal fade" id="editFormModal" tabindex="-1" aria-hidden="true" ref="modalRef">
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <!-- HEADER -->
        <div class="modal-header btn btn-warning">
          <h5 class="modal-title">{{ title }}</h5>
          <button type="button" class="btn-close" @click="closeModal"></button>
        </div>

        <!-- BODY -->
        <div class="modal-body">
          <div class="row">
            <div
              :class="['mb-3', `col-md-${col ? col : 6}`]"
              v-for="field in localFields"
              :key="field.key"
            >
              <!-- TEXT -->
              <div v-if="field.type === 'text'">
                <label class="form-label">{{ field.label }}</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="form[field.key]"
                  :class="{ 'is-invalid': hasError(field.key) }"
                />
                <div class="invalid-feedback">{{ errors[field.key] }}</div>
              </div>

              <!-- EMAIL -->
              <div v-if="field.type === 'email'">
                <label class="form-label">{{ field.label }}</label>
                <input
                  type="email"
                  class="form-control"
                  v-model="form[field.key]"
                  :class="{ 'is-invalid': hasError(field.key) }"
                />
                <div class="invalid-feedback">{{ errors[field.key] }}</div>
              </div>

              <!-- NUMBER -->
              <div v-if="field.type === 'number'">
                <label class="form-label">{{ field.label }}</label>
                <input
                  type="number"
                  class="form-control"
                  v-model="form[field.key]"
                  :class="{ 'is-invalid': hasError(field.key) }"
                />
                <div class="invalid-feedback">{{ errors[field.key] }}</div>
              </div>

              <!-- DATE -->
              <div v-if="field.type === 'date'">
                <label class="form-label">{{ field.label }}</label>
                <input
                  type="date"
                  class="form-control"
                  v-model="form[field.key]"
                  :class="{ 'is-invalid': hasError(field.key) }"
                />
                <div class="invalid-feedback">{{ errors[field.key] }}</div>
              </div>

              <!-- TIME -->
              <div v-if="field.type === 'time'">
                <label class="form-label">{{ field.label }}</label>
                <input
                  type="time"
                  class="form-control"
                  v-model="form[field.key]"
                  :class="{ 'is-invalid': hasError(field.key) }"
                />
                <div class="invalid-feedback">{{ errors[field.key] }}</div>
              </div>

              <!-- SELECT -->
              <div v-if="field.type === 'select'">
                <label class="form-label">{{ field.label }}</label>
                <select
                  class="form-select"
                  v-model="form[field.key]"
                  :class="{ 'is-invalid': hasError(field.key) }"
                >
                  <option disabled value="">-- Select --</option>
                  <option v-for="o in field.options" :value="o" :key="o">
                    {{ o }}
                  </option>
                </select>
                <div class="invalid-feedback">{{ errors[field.key] }}</div>
              </div>

              <!-- TEXTAREA -->
              <div v-if="field.type === 'textarea'">
                <label class="form-label">{{ field.label }}</label>
                <textarea class="form-control" rows="3" v-model="form[field.key]"></textarea>
              </div>
            </div>
          </div>
        </div>

        <!-- FOOTER -->
        <div class="modal-footer">
          <button class="btn btn-secondary" @click="closeModal">Cancel</button>
          <button class="btn btn-success" @click="saveEdit">Update</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, watch, onMounted } from 'vue'
import * as bootstrap from 'bootstrap/dist/js/bootstrap.bundle.min.js'

const props = defineProps({
  modelValue: Boolean, // open / close modal
  title: String,
  fields: Array,
  initial: Object, // static pre-loaded data for editing
  col: {
    type: Number,
    default: 6,
  },
})

const emit = defineEmits(['update:modelValue', 'update'])

// Modal reference
const modalRef = ref(null)
let modalInstance = null

// form data + errors
const form = reactive({})
const errors = reactive({})

// create local copy of fields (reactive)
const localFields = ref([])

watch(
  () => props.fields,
  (fields) => {
    localFields.value = fields.map((f) => ({ ...f }))
  },
  { immediate: true },
)

// Init Bootstrap modal
onMounted(() => {
  modalInstance = new bootstrap.Modal(modalRef.value, {
    backdrop: 'static',
    keyboard: false,
  })
})

// Open/close modal by parent
watch(
  () => props.modelValue,
  (val) => {
    if (val) modalInstance.show()
    else modalInstance.hide()
  },
)

// Load initial data from parent when clicking EDIT
watch(
  () => props.initial,
  (val) => {
    Object.assign(form, val)
  },
  { immediate: true },
)

// VALIDATION
function hasError(key) {
  return !!errors[key]
}

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])

  props.fields.forEach((f) => {
    const value = form[f.key]

    if (f.required && !value) {
      errors[f.key] = `${f.label} is required`
    }
  })

  return Object.keys(errors).length === 0
}

// Save edited user
function saveEdit() {
  if (!validate()) return

  emit('update', { ...form })
  closeModal()
}

// Close modal + clear errors only (keep form data!)
function closeModal() {
  Object.keys(errors).forEach((k) => delete errors[k])
  emit('update:modelValue', false)
}
</script>
