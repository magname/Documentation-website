<script>
  export let variant = 'default'; // default, success, warning, error, info
  export let size = 'medium'; // small, medium
</script>

<span class="nxp-tag nxp-tag--{variant} nxp-tag--{size}">
  <slot />
</span>

<style>
  .nxp-tag {
    display: inline-flex;
    align-items: center;
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.2;
  }

  .nxp-tag--small {
    padding: 0.125rem 0.5rem;
    font-size: 0.75rem;
  }

  .nxp-tag--default {
    background-color: var(--nxp-tag-bg, #f0f0f0);
    color: var(--nxp-tag-text, #333);
  }

  .nxp-tag--success {
    background-color: var(--nxp-success-bg, #e6f4ea);
    color: var(--nxp-success-text, #1e7e34);
  }

  .nxp-tag--warning {
    background-color: var(--nxp-warning-bg, #fff3cd);
    color: var(--nxp-warning-text, #856404);
  }

  .nxp-tag--error {
    background-color: var(--nxp-error-bg, #f8d7da);
    color: var(--nxp-error-text, #721c24);
  }

  .nxp-tag--info {
    background-color: var(--nxp-info-bg, #d1ecf1);
    color: var(--nxp-info-text, #0c5460);
  }
</style>