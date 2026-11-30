<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { createBlogPost } from "../services/blogData.ts";

const router = useRouter();

const title = ref("");
const text = ref("");
const imageUrl = ref("");
const tags = ref("");

async function submitNewBlog() {
  const tagList = tags.value
    ? tags.value
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  console.log("sending to backend:", {
    title: title.value,
    text: text.value,
    tags: tagList,
    imageUrl: imageUrl.value || undefined,
  });

  await createBlogPost(
    title.value,
    text.value,
    tagList.length ? tagList : undefined,
    imageUrl.value || undefined,
  );
  router.push("/");
}
</script>

<template>
  <section class="container py-3">
    <h1 class="h3 mb-3">New Blog Post</h1>

    <form @submit.prevent="submitNewBlog" class="card p-3">
      <div class="mb-3">
        <label for="imageUrl" class="form-label">Image URL</label>
        <input
          id="imageUrl"
          v-model="imageUrl"
          type="url"
          class="form-control"
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <div v-if="imageUrl" class="mb-3">
        <img
          :src="imageUrl"
          :alt="title || 'Blog post image'"
          class="card-img-top rounded"
        />
      </div>

      <div class="mb-3">
        <label for="title" class="form-label">Title</label>
        <input
          id="title"
          v-model="title"
          type="text"
          class="form-control"
          required
        />
      </div>

      <div class="mb-3">
        <label for="text" class="form-label">Content</label>
        <textarea
          id="text"
          v-model="text"
          class="form-control"
          rows="6"
          required
        ></textarea>
      </div>

      <div class="mb-3">
        <label for="tags" class="form-label">Tags (comma separated)</label>
        <input
          id="tags"
          v-model="tags"
          type="text"
          class="form-control"
          placeholder="travel, food, life"
        />
      </div>

      <div class="d-flex justify-content-center flex-wrap gap-2">
        <RouterLink to="/" class="btn btn-outline-secondary">Cancel</RouterLink>
        <button type="submit" class="btn btn-primary">Create Post</button>
      </div>
    </form>
  </section>
</template>

<style scoped>
.card-img-top {
  max-height: 420px;
  object-fit: contain;
}
</style>
