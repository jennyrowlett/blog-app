<script setup lang="ts">
import { onMounted, ref } from "vue";
import { getTop5Tags } from "../services/blogData.ts";

const tags = ref<string[]>([]);

onMounted(async () => {
  tags.value = await getTop5Tags();
});
</script>

<template>
  <div class="popular-tags card p-3 mb-4">
    <div
      class="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3"
    >
      <div>
        <h2 class="h5 mb-2 mb-sm-0">Popular tags</h2>
        <p class="text-muted mb-0">Browse posts by topic.</p>
      </div>
      <div class="tag-list d-flex flex-wrap gap-2">
        <RouterLink
          v-for="tag in tags"
          :key="tag"
          :to="`/tag/${tag}`"
          class="btn btn-sm btn-outline-secondary"
        >
          #{{ tag }}
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.popular-tags {
  background: var(--bg-secondary, #f8f9fa);
  border: 1px solid rgba(0, 0, 0, 0.06);
}

.tag-list {
  min-width: 0;
}
</style>
