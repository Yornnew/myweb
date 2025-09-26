<template>
    <p>Hello world {{ $route.params.name }}</p>


    <div>
        <p>{{ project.name }}</p>
    </div>

</template>


<script>
import axios from 'axios';
export default {
    async mounted() {
        const name = this.$route.params.name;
        const response = await axios.get('https://api.github.com/repos/Yornnew/' + name, {
            headers: {
                'Authorization': `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`
            }
        }
        )
        this.project = response.data;
    },
    data() {
        return {
            project: {}
        }
    }
};
</script>
