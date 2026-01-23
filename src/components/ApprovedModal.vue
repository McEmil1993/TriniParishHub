<template>
  <!-- BOOTSTRAP MODAL -->
  <div class="modal fade" id="approvedModal" tabindex="-1" ref="modalRef" aria-hidden="true">
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <!-- HEADER -->
        <div class="modal-header btn btn-success">
          <h5 class="modal-title">Approve Request</h5>
          <button type="button" class="btn-close btn-close-white" @click="closeModal"></button>
        </div>

        <!-- BODY -->
        <div class="modal-body">
          <div class="row">
            <!-- FIXED LOOP + CONDITIONAL -->
            <template v-for="(value, key) in userData" :key="key">
              <div v-if="!isHiddenField(key)" class="col-md-6 mb-3">
                <!-- LABEL -->
                <label class="fw-bold text-uppercase small">{{ formatKey(key) }}</label>

                <!-- IMAGE -->
                <div
                  v-if="isImage(key)"
                  class="d-flex justify-content-center align-items-center w-100"
                >
                  <img :src="value" class="rounded mt-2" style="max-width: 150px" />
                </div>

                <!-- TEXT DISPLAY -->
                <p v-else class="form-control-plaintext border p-2 rounded bg-light">
                  {{ value }}
                </p>
              </div>
            </template>
          </div>
        </div>

        <!-- FOOTER -->
        <div class="modal-footer">
          <button class="btn btn-secondary" @click="closeModal">Close</button>
          <button class="btn btn-success" @click="approvedRequest">Approve</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import * as bootstrap from 'bootstrap/dist/js/bootstrap.bundle.min.js'

const props = defineProps({
  modelValue: Boolean,
  userData: Object,
})

const emit = defineEmits(['update:modelValue', 'approved'])

const modalRef = ref(null)
let modalInstance = null

// INIT MODAL
onMounted(() => {
  modalInstance = new bootstrap.Modal(modalRef.value, {
    backdrop: 'static',
    keyboard: false,
  })
})

// SHOW/HIDE MODAL
watch(
  () => props.modelValue,
  (val) => (val ? modalInstance.show() : modalInstance.hide()),
)

// 🚫 Hide fields like ID
function isHiddenField(key) {
  return key.toLowerCase() === 'id'
}

// Format key label
function formatKey(key) {
  return key.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())
}

// Detect image fields
function isImage(key) {
  return (
    key.toLowerCase().includes('photo') ||
    key.toLowerCase().includes('image') ||
    key.toLowerCase().includes('avatar')
  )
}

function approvedRequest() {
  emit('approve', props.userData)
  closeModal()
}

function closeModal() {
  emit('update:modelValue', false)
}
</script>
