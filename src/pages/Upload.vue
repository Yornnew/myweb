<template>
    <div class="max-w-md mx-auto mt-10 bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
        <Toast />
        <h2 class="text-2xl font-semibold text-gray-800 mb-4 text-center">PDF File Upload</h2>

        <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-1">Choose a PDF file (Max 10MB):</label>
            <input type="file" ref="fileInput" accept="application/pdf" @change="handleFileChange" class="block w-full text-sm file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-indigo-50 file:text-indigo-700
                hover:file:bg-indigo-100 transition" />
        </div>

        <div v-if="file" class="mb-4 bg-gray-50 p-4 rounded-md border border-gray-200">
            <p class="text-sm text-gray-700"><strong>File Name:</strong> {{ file.name }}</p>
            <p class="text-sm text-gray-700"><strong>File Size:</strong> {{ formattedFileSize }}</p>
        </div>

        <button :disabled="!file || uploading" @click="uploadFile"
            class="w-full py-2 px-4 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed">
            <span v-if="uploading">Uploading...</span>
            <span v-else>Upload</span>
        </button>

        <RouterLink to="/uploadfile">
            <button
                class="mt-4 w-full py-2 px-4 bg-gray-200 text-gray-800 rounded-lg shadow hover:bg-gray-300 transition">
                View Uploaded Files
            </button>
        </RouterLink>


    </div>
</template>

<script>
import axios from "axios";
import Toast from 'primevue/toast'; // Ensure Toast is correctly imported/registered globally
export default {
    name: "FileUpload",
    components: {
        Toast
    },
    data() {
        return {
            file: null,
            uploading: false,
        };
    },
    computed: {
        formattedFileSize() {
            if (!this.file) return "";
            const sizeInKB = this.file.size / 1024;
            return sizeInKB < 1024
                ? `${sizeInKB.toFixed(2)} KB`
                : `${(sizeInKB / 1024).toFixed(2)} MB`;
        },
    },
    methods: {
        // Method to display notifications using PrimeVue Toast
        showToast(severity, summary, detail) {
            if (this.$toast) {
                this.$toast.add({ severity, summary, detail, life: 3000 });
            } else {
                console.warn(`Toast missing: ${detail}`);
            }
        },

        handleFileChange(event) {
            this.file = null; // Clear previous file
            const selectedFile = event.target.files[0];

            if (selectedFile) {
                // Client-side validation for file type and size
                if (selectedFile.type !== 'application/pdf') {
                    this.showToast('error', 'Invalid Type', 'Only PDF files are allowed.');
                    this.$refs.fileInput.value = ''; // Clear input field
                    return;
                }
                if (selectedFile.size > 10 * 1024 * 1024) { // 10MB limit
                    this.showToast('error', 'Too Large', 'File size exceeds 10MB limit.');
                    this.$refs.fileInput.value = ''; // Clear input field
                    return;
                }
                this.file = selectedFile;
            }
        },

        async uploadFile() {
            if (!this.file) {
                this.showToast('warn', 'Selection Required', 'Please select a file to upload.');
                return;
            }

            this.uploading = true;
            const formData = new FormData();
            // The key 'file' must match the argument used in Multer setup: upload.single('file')
            formData.append('file', this.file);

            try {
                // --- CORRECTED API ENDPOINT ---
                const API_URL = 'http://localhost:3000/api/v1/files/upload';

                const response = await axios.post(API_URL, formData, {
                    headers: {
                        // Axios automatically sets the correct Content-Type boundary for FormData
                        // so setting it manually is often unnecessary and can cause issues.
                    }
                });

                this.showToast('success', 'Upload Successful', `File ${response.data.file.fileName} uploaded successfully!`);
                console.log("Upload response:", response.data);

                // Reset state after successful upload
                this.file = null;
                this.$refs.fileInput.value = '';

            } catch (err) {
                const errorMessage = err.response?.data?.message || err.message || "An unknown error occurred during upload.";
                this.showToast('error', 'Upload Failed', errorMessage);
                console.error("Upload failed:", err);
            } finally {
                this.uploading = false;
            }
        },
    },
    // Removed message/error data properties as Toast is now handling messages
};
</script>
