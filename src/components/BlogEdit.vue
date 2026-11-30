<script setup lang="ts">
import { ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import type { BlogPost } from "../services/blogData.ts";
import {
  deleteBlogPost,
  getBlogPost,
  updateBlogPost,
} from "../services/blogData.ts";

const route = useRoute();
const router = useRouter();

const blog = ref<BlogPost | undefined>(undefined);
const editedTitle = ref("");
const editedText = ref("");
const editedImageUrl = ref("");
const editedTags = ref(""); // comma-separated string for easy editing

watch(
  () => route.params.id,
  async (newId) => {
    blog.value = await getBlogPost(String(newId));
    editedTitle.value = blog.value?.title || "";
    editedText.value = blog.value?.text || "";
    editedImageUrl.value = blog.value?.imageUrl || "";
    // convert tags array to comma-separated string for the input field
    editedTags.value = blog.value?.tags?.join(", ") || "";
  },
  { immediate: true },
);

async function submitBlogEdit() {
  if (!blog.value) return;

  // convert comma-separated string back to array before saving
  const tagsArray = editedTags.value
    ? editedTags.value
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  await updateBlogPost({
    ...blog.value,
    title: editedTitle.value,
    text: editedText.value,
    imageUrl: editedImageUrl.value || undefined,
    tags: tagsArray,
  });

  router.push(`/blog/${blog.value._id}`);
}

async function onDeleteBlog() {
  if (!blog.value) return;

  const confirmed = window.confirm(
    "Are you sure you want to delete this blog post?",
  );
  if (!confirmed) return;

  await deleteBlogPost(blog.value._id);
  router.push("/");
}
</script>

<template>
  <section class="container py-3">
    <h1 class="h3 mb-3">Edit Blog Post</h1>

    <form v-if="blog" @submit.prevent="submitBlogEdit" class="card p-3">
      <div class="mb-3">
        <label for="imageUrl" class="form-label">Image URL</label>
        <input
          id="imageUrl"
          v-model="editedImageUrl"
          type="url"
          class="form-control"
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <div v-if="editedImageUrl" class="mb-3">
        <img
          :src="editedImageUrl"
          :alt="editedTitle || 'Blog post image'"
          class="card-img-top rounded"
        />
      </div>

      <div class="mb-3">
        <label for="title" class="form-label">Title</label>
        <input
          id="title"
          v-model="editedTitle"
          type="text"
          class="form-control"
        />
      </div>

      <div class="mb-3">
        <label for="text" class="form-label">Content</label>
        <textarea
          id="text"
          v-model="editedText"
          class="form-control"
          rows="6"
        ></textarea>
      </div>

      <div class="mb-3">
        <label for="tags" class="form-label">Tags</label>
        <input
          id="tags"
          v-model="editedTags"
          type="text"
          class="form-control"
          placeholder="travel, food, life"
        />
        <small class="text-muted">Separate tags with commas</small>
      </div>

      <div class="d-flex justify-content-center flex-wrap gap-2">
        <RouterLink to="/" class="btn btn-outline-secondary"
          >Back to Posts</RouterLink
        >
        <button type="submit" class="btn btn-primary">Save</button>
        <button type="button" class="btn btn-danger" @click="onDeleteBlog">
          Delete Post
        </button>
        <RouterLink
          :to="`/blog/${String(route.params.id)}`"
          class="btn btn-outline-secondary"
        >
          Cancel
        </RouterLink>
      </div>
    </form>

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
</style>
