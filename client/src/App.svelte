<script lang="ts">
  import ContractUpload from './components/ContractUpload.svelte';
  import ApprovedClauses from './components/ApprovedClauses.svelte';
  import { onMount } from 'svelte';

  let showApprovedClauses = false;

  onMount(() => {
    // Check API health on mount
    fetch('/api/health')
      .then(res => res.json())
      .then(data => console.log('API Status:', data))
      .catch(err => console.error('API Error:', err));
  });
</script>

<main class="min-h-screen py-12 px-4">
  <div class="max-w-6xl mx-auto">
    <!-- Header -->
    <div class="text-center mb-12">
      <h1 class="text-5xl font-bold text-white mb-4">
        DocuGPT
      </h1>
      <p class="text-xl text-purple-100">
        AI-Powered Contract Review & Redlining
      </p>
    </div>

    <!-- Tab Navigation -->
    <div class="flex justify-center mb-8">
      <div class="bg-white/10 backdrop-blur-lg rounded-lg p-1 inline-flex">
        <button
          class="px-6 py-2 rounded-md transition-all {!showApprovedClauses ? 'bg-white text-purple-600 shadow-lg' : 'text-white hover:bg-white/10'}"
          on:click={() => showApprovedClauses = false}
        >
          Upload Contract
        </button>
        <button
          class="px-6 py-2 rounded-md transition-all {showApprovedClauses ? 'bg-white text-purple-600 shadow-lg' : 'text-white hover:bg-white/10'}"
          on:click={() => showApprovedClauses = true}
        >
          Manage Approved Clauses
        </button>
      </div>
    </div>

    <!-- Content -->
    <div class="bg-white rounded-2xl shadow-2xl p-8">
      {#if !showApprovedClauses}
        <ContractUpload />
      {:else}
        <ApprovedClauses />
      {/if}
    </div>

    <!-- Footer -->
    <div class="text-center mt-8 text-purple-100 text-sm">
      <p>Powered by OpenAI GPT-4 | Built with Svelte & TypeScript</p>
    </div>
  </div>
</main>
