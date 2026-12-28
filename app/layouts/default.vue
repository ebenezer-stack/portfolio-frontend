<template>
  <div class="flex min-h-svh w-full max-w-full flex-col overflow-x-clip">
    <AppHeader />

    <main class="w-full max-w-full flex-1 overflow-x-clip">
      <slot />
    </main>

    <AppFooter />
  </div>
</template>
