<script>
  import DocPage from '$lib/components/docs/DocPage.svelte';

  export let data;
</script>

<DocPage title={data.title} description={data.description}>
  <svelte:component this={data.Content} />
</DocPage>