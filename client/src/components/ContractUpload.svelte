<script lang="ts">
  import { onMount } from 'svelte';
  import ScanningAnimation from './ScanningAnimation.svelte';

  type Status = 'idle' | 'uploading' | 'analyzing' | 'complete' | 'error';

  let status: Status = 'idle';
  let errorMessage = '';
  let contractFile: File | null = null;
  let contractId = '';
  let documentId = '';
  let analysisResult: any = null;
  let isDragging = false;

  function handleDragOver(e: DragEvent) {
    e.preventDefault();
    isDragging = true;
  }

  function handleDragLeave(e: DragEvent) {
    e.preventDefault();
    isDragging = false;
  }

  async function handleDrop(e: DragEvent) {
    e.preventDefault();
    isDragging = false;

    const files = e.dataTransfer?.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type === 'application/pdf') {
        contractFile = file;
        await uploadContract(file);
      } else {
        errorMessage = 'Please upload a PDF file';
        status = 'error';
      }
    }
  }

  function handleFileSelect(e: Event) {
    const input = e.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      if (file.type === 'application/pdf') {
        contractFile = file;
        uploadContract(file);
      } else {
        errorMessage = 'Please upload a PDF file';
        status = 'error';
      }
    }
  }

  async function uploadContract(file: File) {
    status = 'uploading';
    errorMessage = '';

    try {
      const formData = new FormData();
      formData.append('contract', file);

      const response = await fetch('/api/contract/upload', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        contractId = data.contractId;
        await analyzeContract(data.contractId, data.filename);
      } else {
        throw new Error(data.error || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      errorMessage = error instanceof Error ? error.message : 'Upload failed';
      status = 'error';
    }
  }

  async function analyzeContract(id: string, filename: string) {
    status = 'analyzing';

    try {
      const response = await fetch('/api/contract/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ contractId: id, filename })
      });

      const data = await response.json();

      if (data.success) {
        documentId = data.documentId;
        analysisResult = data.analysis;
        status = 'complete';
      } else {
        throw new Error(data.error || 'Analysis failed');
      }
    } catch (error) {
      console.error('Analysis error:', error);
      errorMessage = error instanceof Error ? error.message : 'Analysis failed';
      status = 'error';
    }
  }

  function downloadDocument() {
    window.location.href = `/api/contract/download/${documentId}`;
  }

  function reset() {
    status = 'idle';
    contractFile = null;
    contractId = '';
    documentId = '';
    analysisResult = null;
    errorMessage = '';
  }

  function getSeverityColor(severity: string) {
    switch (severity) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-orange-600';
      case 'low': return 'text-yellow-600';
      default: return 'text-gray-600';
    }
  }

  function getRiskBadgeColor(risk: string) {
    switch (risk) {
      case 'high': return 'bg-red-100 text-red-800 border-red-300';
      case 'medium': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  }
</script>

<div class="space-y-6">
  <div class="text-center">
    <h2 class="text-3xl font-bold text-gray-800 mb-2">Upload Contract for Review</h2>
    <p class="text-gray-600">Drag and drop your PDF contract or click to browse</p>
  </div>

  {#if status === 'idle'}
    <!-- Upload Area -->
    <div
      class="border-3 border-dashed rounded-xl p-12 text-center transition-all {isDragging ? 'border-purple-500 bg-purple-50' : 'border-gray-300 bg-gray-50 hover:border-purple-400'}"
      on:dragover={handleDragOver}
      on:dragleave={handleDragLeave}
      on:drop={handleDrop}
    >
      <svg class="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>

      <p class="text-xl font-semibold text-gray-700 mb-2">Drop your contract here</p>
      <p class="text-gray-500 mb-4">or</p>

      <label class="cursor-pointer inline-block">
        <span class="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors">
          Browse Files
        </span>
        <input
          type="file"
          accept=".pdf"
          class="hidden"
          on:change={handleFileSelect}
        />
      </label>

      <p class="text-sm text-gray-500 mt-4">PDF files only, max 10MB</p>
    </div>
  {:else if status === 'uploading' || status === 'analyzing'}
    <!-- Scanning Animation -->
    <ScanningAnimation status={status} />
  {:else if status === 'complete' && analysisResult}
    <!-- Results -->
    <div class="space-y-6">
      <!-- Success Header -->
      <div class="bg-green-50 border-2 border-green-200 rounded-xl p-6">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-2xl font-bold text-green-800 mb-1">Analysis Complete!</h3>
            <p class="text-green-700">Your redlined document is ready for download</p>
          </div>
          <svg class="h-12 w-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </div>

      <!-- Risk Level -->
      <div class="bg-gray-50 rounded-xl p-6">
        <h4 class="text-lg font-semibold text-gray-700 mb-3">Overall Risk Assessment</h4>
        <span class="inline-block px-6 py-2 rounded-full text-lg font-bold border-2 {getRiskBadgeColor(analysisResult.overallRisk)}">
          {analysisResult.overallRisk.toUpperCase()} RISK
        </span>
      </div>

      <!-- Summary -->
      <div class="bg-blue-50 rounded-xl p-6">
        <h4 class="text-lg font-semibold text-blue-900 mb-3">Executive Summary</h4>
        <p class="text-blue-800">{analysisResult.summary}</p>
      </div>

      <!-- Issues -->
      {#if analysisResult.issues && analysisResult.issues.length > 0}
        <div class="space-y-4">
          <h4 class="text-lg font-semibold text-gray-800">Issues Found: {analysisResult.issues.length}</h4>

          {#each analysisResult.issues as issue, i}
            <div class="border-2 border-gray-200 rounded-xl p-6 hover:border-purple-300 transition-colors">
              <div class="flex justify-between items-start mb-3">
                <h5 class="text-lg font-bold text-gray-800">Issue {i + 1}: {issue.section}</h5>
                <span class="px-3 py-1 rounded-full text-sm font-semibold {getSeverityColor(issue.severity)} bg-opacity-10">
                  {issue.severity.toUpperCase()}
                </span>
              </div>

              <div class="space-y-3 text-sm">
                <div>
                  <span class="font-semibold text-gray-700">Problem:</span>
                  <p class="text-gray-600 mt-1">{issue.issue}</p>
                </div>

                <div class="bg-red-50 p-3 rounded-lg">
                  <span class="font-semibold text-red-800">Current Contract:</span>
                  <p class="text-red-700 mt-1 italic">{issue.contractVersion}</p>
                </div>

                <div class="bg-blue-50 p-3 rounded-lg">
                  <span class="font-semibold text-blue-800">Approved Version:</span>
                  <p class="text-blue-700 mt-1">{issue.approvedVersion}</p>
                </div>

                <div class="bg-green-50 p-3 rounded-lg">
                  <span class="font-semibold text-green-800">💡 Recommendation:</span>
                  <p class="text-green-700 mt-1">{issue.suggestion}</p>
                </div>
              </div>
            </div>
          {/each}
        </div>
      {/if}

      <!-- Actions -->
      <div class="flex gap-4">
        <button
          on:click={downloadDocument}
          class="flex-1 px-6 py-4 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download Redlined Document (.docx)
        </button>

        <button
          on:click={reset}
          class="px-6 py-4 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
        >
          Upload Another
        </button>
      </div>
    </div>
  {:else if status === 'error'}
    <!-- Error -->
    <div class="bg-red-50 border-2 border-red-200 rounded-xl p-6">
      <div class="flex items-start gap-4">
        <svg class="h-8 w-8 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <div class="flex-1">
          <h3 class="text-xl font-bold text-red-800 mb-1">Error</h3>
          <p class="text-red-700">{errorMessage}</p>
          <button
            on:click={reset}
            class="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  {/if}
</div>
