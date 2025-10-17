<script lang="ts">
  import { onMount } from 'svelte';

  interface ApprovedClause {
    id: string;
    filename: string;
    uploadedAt: string;
    size: number;
  }

  let clauses: ApprovedClause[] = [];
  let isUploading = false;
  let uploadError = '';

  onMount(() => {
    loadClauses();
  });

  async function loadClauses() {
    try {
      const response = await fetch('/api/approved/list');
      const data = await response.json();
      clauses = data.clauses || [];
    } catch (error) {
      console.error('Failed to load clauses:', error);
    }
  }

  async function handleFileUpload(e: Event) {
    const input = e.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];
    if (file.type !== 'application/pdf') {
      uploadError = 'Please upload a PDF file';
      return;
    }

    isUploading = true;
    uploadError = '';

    try {
      const formData = new FormData();
      formData.append('clause', file);

      const response = await fetch('/api/approved/upload', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        await loadClauses();
        input.value = '';
      } else {
        throw new Error(data.error || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      uploadError = error instanceof Error ? error.message : 'Upload failed';
    } finally {
      isUploading = false;
    }
  }

  async function deleteClause(id: string) {
    if (!confirm('Are you sure you want to delete this approved clause?')) {
      return;
    }

    try {
      const response = await fetch(`/api/approved/${id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (data.success) {
        await loadClauses();
      } else {
        throw new Error(data.error || 'Delete failed');
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete approved clause');
    }
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  function formatSize(bytes: number) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }
</script>

<div class="space-y-6">
  <div class="text-center">
    <h2 class="text-3xl font-bold text-gray-800 mb-2">Approved Clause Documents</h2>
    <p class="text-gray-600">Upload reference documents with approved contract clauses</p>
  </div>

  <!-- Upload Section -->
  <div class="bg-purple-50 border-2 border-purple-200 rounded-xl p-6">
    <h3 class="text-lg font-semibold text-purple-900 mb-4">Upload New Approved Clause</h3>

    <label class="cursor-pointer block">
      <div class="border-2 border-dashed border-purple-300 rounded-lg p-6 text-center hover:border-purple-400 transition-colors">
        <svg class="mx-auto h-12 w-12 text-purple-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>

        {#if isUploading}
          <p class="text-purple-700 font-semibold">Uploading...</p>
        {:else}
          <p class="text-purple-700 font-semibold">Click to upload PDF</p>
          <p class="text-purple-600 text-sm mt-1">or drag and drop</p>
        {/if}
      </div>

      <input
        type="file"
        accept=".pdf"
        class="hidden"
        on:change={handleFileUpload}
        disabled={isUploading}
      />
    </label>

    {#if uploadError}
      <p class="text-red-600 text-sm mt-2">{uploadError}</p>
    {/if}
  </div>

  <!-- Clauses List -->
  <div>
    <h3 class="text-lg font-semibold text-gray-800 mb-4">
      Uploaded Clauses ({clauses.length})
    </h3>

    {#if clauses.length === 0}
      <div class="bg-gray-50 border-2 border-gray-200 rounded-xl p-12 text-center">
        <svg class="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p class="text-gray-600 text-lg">No approved clauses uploaded yet</p>
        <p class="text-gray-500 text-sm mt-1">Upload PDF documents containing your approved contract clauses</p>
      </div>
    {:else}
      <div class="space-y-3">
        {#each clauses as clause}
          <div class="bg-white border-2 border-gray-200 rounded-lg p-4 flex items-center justify-between hover:border-purple-300 transition-colors">
            <div class="flex items-center gap-4">
              <div class="bg-purple-100 rounded-lg p-3">
                <svg class="h-6 w-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>

              <div>
                <h4 class="font-semibold text-gray-800">{clause.filename}</h4>
                <div class="flex gap-4 text-sm text-gray-600 mt-1">
                  <span>Uploaded: {formatDate(clause.uploadedAt)}</span>
                  <span>Size: {formatSize(clause.size)}</span>
                </div>
              </div>
            </div>

            <button
              on:click={() => deleteClause(clause.id)}
              class="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        {/each}
      </div>
    {/if}
  </div>

  <!-- Info Box -->
  <div class="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
    <h4 class="font-semibold text-blue-900 mb-2">ℹ️ How it works</h4>
    <ul class="text-blue-800 text-sm space-y-1">
      <li>• Upload PDF documents containing your approved contract clauses</li>
      <li>• When you upload a contract, it will be compared against these approved clauses</li>
      <li>• The AI will identify deviations and suggest changes to align with your standards</li>
      <li>• Keep your approved clauses up to date for best results</li>
    </ul>
  </div>
</div>
