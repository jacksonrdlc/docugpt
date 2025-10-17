<script lang="ts">
  export let status: 'uploading' | 'analyzing';

  const messages = {
    uploading: 'Uploading contract...',
    analyzing: 'Analyzing clauses with AI...'
  };
</script>

<div class="flex flex-col items-center justify-center py-12">
  <!-- Document Icon with Scanner -->
  <div class="relative w-64 h-80 mb-8">
    <!-- Document -->
    <div class="absolute inset-0 bg-white border-4 border-gray-300 rounded-lg shadow-2xl">
      <!-- Document Header -->
      <div class="p-4 border-b-2 border-gray-200">
        <div class="h-3 bg-gray-300 rounded w-3/4 mb-2"></div>
        <div class="h-3 bg-gray-200 rounded w-1/2"></div>
      </div>

      <!-- Document Lines -->
      <div class="p-4 space-y-3">
        {#each Array(8) as _, i}
          <div class="h-2 bg-gray-200 rounded" style="width: {100 - (i % 3) * 10}%"></div>
        {/each}
      </div>
    </div>

    <!-- Scanning Line -->
    <div class="absolute left-0 right-0 h-1 bg-purple-500 shadow-lg shadow-purple-500/50 animate-scan">
      <div class="absolute inset-0 bg-gradient-to-r from-transparent via-purple-400 to-transparent"></div>
    </div>
  </div>

  <!-- Status Message -->
  <div class="text-center">
    <h3 class="text-2xl font-bold text-gray-800 mb-2">{messages[status]}</h3>
    <div class="flex items-center justify-center gap-2">
      <div class="flex gap-1">
        <div class="w-3 h-3 bg-purple-600 rounded-full animate-pulse"></div>
        <div class="w-3 h-3 bg-purple-600 rounded-full animate-pulse" style="animation-delay: 0.2s"></div>
        <div class="w-3 h-3 bg-purple-600 rounded-full animate-pulse" style="animation-delay: 0.4s"></div>
      </div>
    </div>
  </div>

  {#if status === 'analyzing'}
    <div class="mt-6 text-center">
      <p class="text-gray-600 text-sm">This may take a few moments...</p>
      <p class="text-gray-500 text-xs mt-1">Comparing against approved clauses</p>
    </div>
  {/if}
</div>

<style>
  @keyframes scan {
    0%, 100% {
      top: 0;
    }
    50% {
      top: 100%;
    }
  }

  .animate-scan {
    animation: scan 2s ease-in-out infinite;
  }
</style>
