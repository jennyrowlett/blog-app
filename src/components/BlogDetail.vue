<script setup lang="ts">
import type { BlogPost } from "../services/blogData.ts";
import { getBlogPost } from "../services/blogData.ts";
import { useRoute } from "vue-router";
import { computed, watch, ref } from "vue";

const route = useRoute();
const blog = ref<BlogPost | undefined>(undefined);
const editPath = computed(() => `/blog/${String(route.params.id)}/edit`);

watch(
  () => route.params.id,
  async (newId) => {
    blog.value = await getBlogPost(String(newId));
  },
  { immediate: true },
);

const formatDate = (dateString?: string) => {
  if (!dateString) return "N/A";
  return new Date(dateString).toLocaleString();
};
</script>

<template>
  <section class="container py-3">
    <h1 class="h3 mb-3 text-center">Blog Post Details</h1>

    <div v-if="blog" class="row g-3 justify-content-center">
      <div class="col-12 col-lg-8">
        <article class="card mx-auto">
          <img
            v-if="blog.imageUrl"
            :src="blog.imageUrl"
            :alt="blog.title || 'Blog post image'"
            class="card-img-top"
          />

          <div class="card-body">
            <h2 class="h4 card-title mb-2">
              {{ blog.title || "Untitled post" }}
            </h2>
            <p class="card-text mb-3">
              {{ blog.text || "No content yet." }}
            </p>
            <small class="text-body-secondary">
              {{ blog.tags?.join(", ") || "No tags" }} ·
              {{ blog.wordCount }} words
            </small>

            <div
              class="d-flex flex-column flex-sm-row gap-2 gap-sm-3 mt-4 metadata-row"
            >
              <span class="metadata-pill">
                <strong>Published:</strong> {{ formatDate(blog.createdAt) }}
              </span>
              <span class="metadata-pill">
                <strong>Updated:</strong> {{ formatDate(blog.updatedAt) }}
              </span>
            </div>
          </div>
        </article>
      </div>
      <div class="col-12 d-flex justify-content-center flex-wrap gap-2">
        <RouterLink to="/" class="btn btn-outline-secondary"
          >Back to Posts</RouterLink
        >
        <RouterLink :to="editPath" class="btn btn-primary"
          >Edit Post</RouterLink
        >
      </div>
    </div>

    <p v-else class="alert alert-warning mb-0">
      Could not find a blog post with id {{ String(route.params.id) }}.
    </p>
  </section>
</template>

<style scoped>
.card-img-top {
  max-height: 420px;
  object-fit: contain;
}

.metadata-row {
  align-items: center;
}

.metadata-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1rem;
  border-radius: 999px;
  background: rgba(248, 249, 250, 0.9);
  color: var(--text-muted, #6c757d);
  border: 1px solid rgba(0, 0, 0, 0.06);
  font-size: 0.95rem;
}
</style>
