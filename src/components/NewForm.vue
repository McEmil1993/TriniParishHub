<template>
  <!-- Bootstrap Modal -->
  <div class="modal fade" id="dynamicFormModal" tabindex="-1" aria-hidden="true" ref="modalRef">
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <!-- HEADER -->
        <div style="background-color: #800000" class="modal-header">
          <h5 class="modal-title text-light">{{ title }}</h5>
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

              <!-- PASSWORD -->
              <div v-if="field.type === 'password'">
                <label class="form-label">{{ field.label }}</label>
                <div class="input-group">
                  <input
                    :type="field.show ? 'text' : 'password'"
                    class="form-control"
                    v-model="form[field.key]"
                    :class="{ 'is-invalid': hasError(field.key) }"
                  />
                  <button
                    class="btn btn-outline-secondary"
                    type="button"
                    @click="toggleShow(field)"
                  >
                    <i :class="field.show ? 'fa fa-eye-slash' : 'fa fa-eye'"></i>
                  </button>
                </div>
                <div
                  class="text-danger"
                  style="width: 100%; margin-top: 0.25rem; font-size: 0.7125rem; color: #ff1b30"
                >
                  {{ errors[field.key] }}
                </div>
              </div>

              <!-- PASSWORD CONFIRM -->
              <div v-if="field.type === 'password_confirm'">
                <label class="form-label">{{ field.label }}</label>
                <div class="input-group">
                  <input
                    :type="field.show ? 'text' : 'password'"
                    class="form-control"
                    v-model="form[field.key]"
                    :class="{ 'is-invalid': hasError(field.key) }"
                  />
                  <button
                    class="btn btn-outline-secondary"
                    type="button"
                    @click="toggleShow(field)"
                  >
                    <i :class="field.show ? 'fa fa-eye-slash' : 'fa fa-eye'"></i>
                  </button>
                </div>
                <div
                  class="text-danger"
                  style="width: 100%; margin-top: 0.25rem; font-size: 0.7125rem; color: #ff1b30"
                >
                  {{ errors[field.key] }}
                </div>
              </div>

              <!-- TEXTAREA -->
              <div v-if="field.type === 'textarea'">
                <label class="form-label">{{ field.label }}</label>
                <textarea rows="3" class="form-control" v-model="form[field.key]"></textarea>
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
                  @change="$emit('update:form', form)"
                  :class="{ 'is-invalid': hasError(field.key) }"
                >
                  <option disabled value="">-- Select --</option>
                  <option v-for="o in field.options" :key="o" :value="o">
                    {{ o }}
                  </option>
                </select>
                <div class="invalid-feedback">{{ errors[field.key] }}</div>
              </div>

              <!-- IMAGE UPLOAD -->
              <div v-if="field.type === 'image'">
                <label class="form-label">{{ field.label }}</label>
                <input
                  type="file"
                  class="form-control"
                  @change="handleImageUpload($event, field.key)"
                />
                <img
                  v-if="form[field.key]"
                  :src="form[field.key]"
                  class="rounded mt-2"
                  style="max-width: 120px"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- FOOTER -->
        <div class="modal-footer">
          <button class="btn btn-secondary" @click="closeModal">Cancel</button>
          <button class="btn btn-success" @click="submitForm">Save</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, watch, onMounted } from 'vue'
import * as bootstrap from 'bootstrap/dist/js/bootstrap.bundle.min.js'

const props = defineProps({
  modelValue: Boolean,
  title: String,
  fields: Array,

  form: {
    type: Object,
    default: null,
  },

  initial: {
    type: Object,
    default: () => ({}),
  },

  col: {
    type: Number,
    default: 6,
  },
})

const emit = defineEmits(['update:modelValue', 'save'])

const modalRef = ref(null)
let modalInstance = null

const form = props.form ?? reactive({})
const errors = reactive({})

// 🔥 LOCAL REACTIVE COPY OF FIELDS (Fixes delay!!)
const localFields = ref([])

watch(
  () => props.fields,
  (val) => {
    localFields.value = val.map((f) => ({
      ...f,
      show: false, // ensures reactive show/hide
    }))
  },
  { immediate: true },
)

// INIT BOOTSTRAP MODAL
onMounted(() => {
  modalInstance = new bootstrap.Modal(modalRef.value, {
    backdrop: 'static',
    keyboard: false,
  })

  // CLEAR ALL VALIDATION ERRORS
  Object.keys(errors).forEach((k) => delete errors[k])

  // CLEAR ALL FORM FIELDS
  props.fields.forEach((f) => {
    form[f.key] = '' // reset values
  })

  // CLEAR IMAGE PREVIEW
  props.fields.filter((f) => f.type === 'image').forEach((f) => (form[f.key] = null))

  // RESET PASSWORD SHOW/HIDE TO DEFAULT
  localFields.value.forEach((f) => {
    if (f.type === 'password' || f.type === 'password_confirm') {
      f.show = false
    }
  })
})

// OPEN/CLOSE SYNC
watch(
  () => props.modelValue,
  (val) => {
    val ? modalInstance.show() : modalInstance.hide()
  },
)

// LOAD initial values into form
watch(
  () => props.initial,
  (val) => {
    if (!props.form) {
      Object.assign(form, val)
    }
  },
  { immediate: true },
)

function toggleShow(field) {
  field.show = !field.show // instant reactivity
}

function hasError(key) {
  return !!errors[key]
}

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])

  props.fields.forEach((f) => {
    const value = form[f.key]

    if (f.required && !value) errors[f.key] = `${f.label} is required`

    if (f.type === 'email' && value && !/.+@.+\..+/.test(value))
      errors[f.key] = 'Invalid email format'

    if (f.type === 'password_confirm' && value !== form[f.match])
      errors[f.key] = 'Passwords do not match'
  })

  return Object.keys(errors).length === 0
}

function submitForm() {
  if (!validate()) return
  emit('save', { ...form })
  closeModal()
}

// function closeModal() {

//   Object.keys(errors).forEach(k => delete errors[k]);
//   emit("update:modelValue", false);
// }

function closeModal() {
  // CLEAR ALL VALIDATION ERRORS
  Object.keys(errors).forEach((k) => delete errors[k])

  // CLEAR ALL FORM FIELDS
  props.fields.forEach((f) => {
    form[f.key] = '' // reset values
  })

  // CLEAR IMAGE PREVIEW
  props.fields.filter((f) => f.type === 'image').forEach((f) => (form[f.key] = null))

  // RESET PASSWORD SHOW/HIDE TO DEFAULT
  localFields.value.forEach((f) => {
    if (f.type === 'password' || f.type === 'password_confirm') {
      f.show = false
    }
  })

  // CLOSE MODAL
  emit('update:modelValue', false)
}

function handleImageUpload(e, key) {
  const file = e.target.files[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = () => (form[key] = reader.result)
  reader.readAsDataURL(file)
}
</script>
