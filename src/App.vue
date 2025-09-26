<template>
   <!--show the the header and footer only if the route's name
   is not NotFound by using : v-if="$route.name != 'NotFound'" -->
   <HyHeader v-if="$route.name != 'NotFound'"/>
   <router-view/>
   <HyFooter v-if="$route.name != 'NotFound'"/>
</template>

<script>

import HyFooter from './components/HyFooter.vue';
import HyHeader from './components/HyHeader.vue';

export default {
  components : {
    HyHeader,
    HyFooter
  }
}
</script>
