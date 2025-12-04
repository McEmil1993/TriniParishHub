<template>
  <!-- BOOTSTRAP MODAL -->
  <div
    class="modal fade"
    id="deleteConfirmModal"
    tabindex="-1"
    aria-hidden="true"
    ref="modalRef"
  >
    <div class="modal-dialog">
      <div class="modal-content">

        <!-- HEADER -->
        <div class="modal-header">
          <h5 class="modal-title">Confirm Delete</h5>
          <button type="button" class="btn-close btn-close-white" @click="closeModal"></button>
        </div>

        <!-- BODY -->
        <div class="modal-body">
          <p class="fs-5">
            Are you sure want to delete 
            <strong class="text-danger">{{ itemName }}</strong>?
          </p>
        </div>

        <!-- FOOTER -->
        <div class="modal-footer">
          <button class="btn btn-secondary" @click="closeModal">Cancel</button>
          <button class="btn btn-danger" @click="confirmDelete">Delete</button>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from "vue";
import * as bootstrap from "bootstrap/dist/js/bootstrap.bundle.min.js";

const props = defineProps({
  modelValue: Boolean,     // open/close modal
  itemName: String,        // dynamic label
  itemId: Number           // id of the item to delete
});

const emit = defineEmits(["update:modelValue", "confirm"]);

const modalRef = ref(null);
let modalInstance = null;

// INIT BOOTSTRAP MODAL
onMounted(() => {
  modalInstance = new bootstrap.Modal(modalRef.value, {
    backdrop: "static",
    keyboard: false
  });
});

// SHOW / HIDE SYNC
watch(
  () => props.modelValue,
  (val) => {
    if (val) modalInstance.show();
    else modalInstance.hide();
  }
);

function closeModal() {
  emit("update:modelValue", false);
}

function confirmDelete() {
  emit("confirm", props.itemId);  // send ID to parent
  closeModal();
}
</script>
