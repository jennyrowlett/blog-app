<script setup lang="ts">
import type { BlogPost } from "../services/blogData.ts";

const props = defineProps<{
  blog: BlogPost;
}>();

console.log(props.blog.title);

const emit = defineEmits<{ upvote: [id: string] }>();
</script>

<template>
  <div class="col-12 col-sm-6 col-lg-4">
    <div class="card h-100 blog-card rounded-3 border-0 shadow-sm">
      <img
        :src="blog.imageUrl"
        :alt="blog.title"
        class="card-img-top rounded-top"
      />

      <div class="card-body d-flex flex-column">
        <h2 class="card-title h5 fw-600">
          <RouterLink :to="`/blog/${blog._id}`">{{
            blog.title || "Untitled post"
          }}</RouterLink>
        </h2>
        <p class="card-text text-muted flex-grow-1">
          {{ blog.text || "No description yet." }}
        </p>
        <small class="text-secondary d-block mt-2">
          <span class="badge bg-light text-dark"
            >{{ blog.wordCount }} words</span
          >
          <span class="ms-2">{{
            new Date(blog.createdAt).toLocaleDateString()
          }}</span>
        </small>
        <button
          @click="emit('upvote', blog._id)"
          class="btn btn-sm btn-outline-primary mt-3 align-self-start"
        >
          Like
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.blog-card {
  border: 1px solid var(--border);
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: var(--bg);
}

.blog-card:hover {
  transform: translateY(-8px);
  box-shadow:
    rgba(0, 0, 0, 0.15) 0 20px 25px -5px,
    rgba(0, 0, 0, 0.1) 0 10px 10px -5px !important;
}

.card-img-top {
  width: 100%;
  height: 220px;
  object-fit: cover;
  transition: transform 0.3s ease-in-out;
}

.blog-card:hover .card-img-top {
  transform: scale(1.05);
}

.card-title {
  font-weight: 600 !important;
  color: var(--text-h);
  margin-bottom: 0.75rem;
  line-height: 1.4;
}

.card-text {
  font-size: 0.95rem;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.badge {
  font-size: 0.75rem;
  padding: 0.35rem 0.65rem;
  font-weight: 500;
}
</style>
