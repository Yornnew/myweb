<template>
  <header class="bg-white dark:bg-gray-700">
    <div class="mx-auto flex h-16 max-w-screen-xl items-center gap-8 px-4 sm:px-6 lg:px-8">
      <router-link class="block text-teal-600 dark:text-teal-300" to="/">
        <span class="sr-only">Home</span>
       <img src="https://img.freepik.com/premium-vector/cool-stylized-rabbit-logo-design-with-bold-black-white-lines-bright-blue-circle_1142-172715.jpg" alt="Logo" class="h-8 w-auto rounded-full"/>
      </router-link>

      <div class="flex flex-1 items-center justify-end md:justify-between">
        <nav aria-label="Global" class="hidden md:block">
          <ul class="flex items-center gap-6 text-sm">
            <li>
              <router-link
                class="text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                to="/about">
                {{ $t('about') }}
              </router-link>
            </li>

            <li>
              <router-link
                class="text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                to="/careers">
                {{ $t('careers') }}
              </router-link>
            </li>

            <li>
              <router-link
                class="text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                to="/history">
                {{ $t('history') }}
              </router-link>
            </li>

            <li>
              <router-link
                class="text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                to="/services">
                {{ $t('services') }}
              </router-link>
            </li>

            <li>
              <router-link
                class="text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                to="/project">
                {{ $t('projects') }}
              </router-link>
            </li>

            <li>
              <router-link
                class="text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                to="/setting">
                {{ $t('setting') }}
              </router-link>
            </li>

            <li>
              <router-link
                class="text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                to="/user">
                {{ $t('users') }}
              </router-link>
            </li>


          </ul>
        </nav>

        <div class="flex items-center gap-4">
          <!-- Language Switcher -->
          <button v-if="$i18n.locale === 'en'" @click="changeLanguage('khm')"
            class="hover:cursor-pointer bg-blue-500 rounded-3xl px-3 py-2 text-white hover:bg-blue-300 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
            aria-label="Switch to Khmer language">
            ខ្មែរ
          </button>
          <button v-else @click="changeLanguage('en')"
            class="hover:cursor-pointer bg-blue-500 rounded-3xl px-3 py-2 text-white hover:bg-blue-300 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
            aria-label="Switch to English language">
            English
          </button>


          <div class="sm:flex sm:gap-4">
            <a class="block rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700 dark:hover:bg-teal-500"
              href="#">
              {{ $t('login') }}
            </a>

            <router-link
              class="hidden rounded-md bg-gray-100 px-5 py-2.5 text-sm font-medium text-teal-600 transition hover:text-teal-600/75 sm:block dark:bg-gray-800 dark:text-white dark:hover:text-white/75"
              to="/register">
              {{ $t('register') }}
            </router-link>
          </div>

          <button
            class="block rounded-sm bg-gray-100 p-2.5 text-gray-600 transition hover:text-gray-600/75 md:hidden dark:bg-gray-800 dark:text-white dark:hover:text-white/75">
            <span class="sr-only">Toggle menu</span>
            <svg xmlns="http://www.w3.org/2000/svg" class="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"
              stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>


<script>
export default {
  methods: {
    changeLanguage(lang) {
      this.$i18n.locale = lang;
    }
  }
}
</script>
