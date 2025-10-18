<template>
    <div class="max-w-2xl mx-auto mt-10 bg-white p-6 rounded-xl shadow-md">
        <h2 class="text-2xl font-bold text-gray-800 mb-4 text-center">Uploaded PDF Files</h2>

        <div v-if="loading" class="text-center text-gray-500">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-indigo-500 inline-block" xmlns="http://www.w3.org/2000/svg"
                fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                </path>
            </svg>
            Loading files...
        </div>

        <div v-else-if="files.length === 0" class="text-center text-gray-500 p-4 border border-dashed rounded-lg mt-6">
            No files uploaded yet.
        </div>

        <ul v-else class="divide-y divide-gray-200 border border-gray-100 rounded-lg">
            <!-- Iterate over file objects and use the MongoDB ID as the key -->
            <li v-for="file in files" :key="file._id"
                class="py-3 px-4 flex justify-between items-center hover:bg-indigo-50/50 transition duration-150">
                <div class="flex flex-col">
                    <!-- Display the user-friendly file name -->
                    <span class="text-base font-medium text-gray-800">{{ file.fileName }}</span>
                    <!-- Optional: Display file size and upload date -->
                    <span class="text-xs text-gray-500 mt-1">
                        {{ formatBytes(file.size) }} | Uploaded: {{ formatDate(file.uploadDate) }}
                    </span>
                </div>

                <a :href="fileUrl(file.storageFileName)" target="_blank"
                    class="text-indigo-600 hover:text-indigo-800 text-sm font-semibold p-2 rounded-lg bg-indigo-100 hover:bg-indigo-200 transition">
                    View / Download
                </a>
            </li>
        </ul>
    </div>
</template>

<script>
import axios from 'axios';

// Define the base URL using the IP provided in the original request
const BASE_URL = 'http://172.23.1.130:3000';

export default {
    name: 'FilesView',
    data() {
        return {
            files: [],
            loading: true,
        };
    },
    methods: {
        async fetchFiles() {
            this.loading = true;
            try {
                // --- CORRECTED API ENDPOINT ---
                const res = await axios.get(`${BASE_URL}/api/v1/files`);
                // The response data is an array of file metadata objects
                this.files = res.data;
            } catch (err) {
                console.error('Failed to fetch files:', err);
            } finally {
                this.loading = false;
            }
        },
        fileUrl(storageFileName) {
            // --- CORRECTED FILE URL ---
            // Points to the new static serving route created in server.js
            return `${BASE_URL}/api/v1/public/files/${storageFileName}`;
        },
        formatBytes(bytes, decimals = 2) {
            if (bytes === 0) return '0 Bytes';
            const k = 1024;
            const dm = decimals < 0 ? 0 : decimals;
            const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
            const i = Math.floor(Math.log(bytes) / Math.log(k));
            return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
        },
        formatDate(dateString) {
            const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
            return new Date(dateString).toLocaleDateString(undefined, options);
        }
    },
    mounted() {
        this.fetchFiles();
    },
};
</script>
