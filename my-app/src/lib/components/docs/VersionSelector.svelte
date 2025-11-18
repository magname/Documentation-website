<script>
// @ts-nocheck

  import { selectedVersion, setVersion } from '$lib/stores/version';
  import { getVersions } from '$lib/data/versions';

  const versions = getVersions();

  function handleChange(event) {
    setVersion(event.target.value);
    // TODO: Trigger documentation reload for new version
  }
</script>

<div class="nxp-version-selector">
  <label for="version-select" class="nxp-version-selector__label">
    Version:
  </label>
  <select
    id="version-select"
    class="nxp-version-selector__select"
    value={$selectedVersion}
    on:change={handleChange}
  >
    {#each versions as version}
      <option value={version.value}>
        {version.label}
      </option>
    {/each}
  </select>
</div>

<style>
  .nxp-version-selector {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .nxp-version-selector__label {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--nxp-text, #333);
  }

  .nxp-version-selector__select {
    padding: 0.375rem 2rem 0.375rem 0.75rem;
    border: 1px solid var(--nxp-border, #ddd);
    border-radius: 0.25rem;
    background-color: var(--nxp-input-bg, #ffffff);
    color: var(--nxp-text, #333);
    font-size: 0.875rem;
    font-family: inherit;
    cursor: pointer;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 12 12' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M3 4.5L6 7.5L9 4.5' stroke='%23666' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 0.5rem center;
    transition: border-color 0.2s ease;
  }

  .nxp-version-selector__select:hover {
    border-color: var(--nxp-primary, #0066cc);
  }

  .nxp-version-selector__select:focus {
    outline: none;
    border-color: var(--nxp-primary, #0066cc);
    box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
  }
</style>