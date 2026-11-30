<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { getAllBlogPosts, getBlogPostsByTag } from "../services/blogData.ts";
import type { BlogPost } from "../services/blogData.ts";
import BlogCard from "./BlogCard.vue";
import PopularTags from "./PopularTags.vue";

const route = useRoute();
const selectedTag = computed(() => String(route.params.tag || ""));
const blogPosts = ref<BlogPost[]>([]);

watch(
  selectedTag,
  async (tag) => {
    if (tag) {
      blogPosts.value = await getBlogPostsByTag(tag);
    } else {
      blogPosts.value = await getAllBlogPosts();
    }
  },
  { immediate: true },
);

const pageTitle = computed(() =>
  selectedTag.value ? `Posts tagged "${selectedTag.value}"` : "Blog Posts",
);

const pageSubtitle = computed(() =>
  selectedTag.value
    ? `Filtering posts for ${selectedTag.value}`
    : "My latest musings",
);

const favoriteBlogId = ref<string | null>(null);

function handleUpvote(blogId: string) {
  favoriteBlogId.value = blogId;
}
</script>

<template>
  <div class="container py-5">
    <div class="row mb-5">
      <div class="col-12 text-center">
        <h1 class="display-4 fw-bold mb-2">{{ pageTitle }}</h1>
        <p class="lead text-muted">{{ pageSubtitle }}</p>
        <RouterLink to="/blog/new" class="btn btn-primary mt-3">
          + New Blog Post
        </RouterLink>
      </div>
    </div>
    <PopularTags />
    <div class="row g-4">
      <BlogCard
        v-for="blog in blogPosts"
        :key="blog._id"
        :blog="blog"
        @upvote="handleUpvote"
      />
    </div>
    <div v-if="favoriteBlogId">You favorite blog post {{ favoriteBlogId }}</div>
    <div
      v-if="selectedTag && blogPosts.length === 0"
      class="alert alert-warning mt-4"
    >
      No posts found for tag "{{ selectedTag }}".
    </div>
  </div>
</template>

<style scoped>
:deep(.card-title) {
  font-weight: 600;
}
</style>
