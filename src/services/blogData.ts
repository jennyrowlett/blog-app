// BlogPost interface representing a blog post object from the API
export interface BlogPost {
  _id: string;
  title: string;
  text: string;
  imageUrl?: string; // optional image URL for the blog post
  tags?: string[]; // optional list of tags for filtering
  wordCount: number; // calculated on the backend
  createdAt: string;
  updatedAt: string;
  [key: string]: any; // allow for additional properties from MongoDB
}

// Base URL for the API
const apiBaseURL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

// Fetch all blog posts from the API
export async function getAllBlogPosts(): Promise<BlogPost[]> {
  const response = await fetch(`${apiBaseURL}/api/blog`, {
    credentials: "include", // send cookies with the request
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch blog posts: ${response.status}`);
  }
  return response.json();
}

// Create a new blog post
export async function createBlogPost(
  title: string,
  text: string,
  tags?: string[],
  imageUrl?: string,
): Promise<BlogPost> {
  const response = await fetch(`${apiBaseURL}/api/blog/`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, text, tags, imageUrl }),
  });
  if (!response.ok) {
    throw new Error(`Failed to create blog post: ${response.status}`);
  }
  return response.json();
}

// Fetch a blog post by ID
export async function getBlogPost(id: string): Promise<BlogPost | undefined> {
  const response = await fetch(`${apiBaseURL}/api/blog/${id}`, {
    credentials: "include",
  });
  if (response.status === 404) {
    return undefined;
  }
  if (!response.ok) {
    throw new Error(`Failed to fetch blog post: ${response.status}`);
  }
  return response.json();
}

// Update an existing blog post by ID
export async function updateBlogPost(
  post: BlogPost,
): Promise<BlogPost | undefined> {
  const response = await fetch(`${apiBaseURL}/api/blog/${post._id}`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(post),
  });
  if (response.status === 404) {
    return undefined;
  }
  if (!response.ok) {
    throw new Error(`Failed to update blog post: ${response.status}`);
  }
  return response.json();
}

// Delete a blog post by ID
export async function deleteBlogPost(id: string): Promise<boolean | undefined> {
  const response = await fetch(`${apiBaseURL}/api/blog/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (response.status === 404) {
    return undefined;
  }
  if (!response.ok) {
    throw new Error(`Failed to delete blog post: ${response.status}`);
  }
  return true;
}

// Filter all blog posts client-side by a given tag
export async function getBlogPostsByTag(tag: string): Promise<BlogPost[]> {
  const all = await getAllBlogPosts();
  return all.filter((post) => post.tags?.includes(tag));
}

// Returns up to 5 of the most used tags across all blog posts
export async function getTop5Tags(): Promise<string[]> {
  const blogPosts = await getAllBlogPosts();

  // Count how many times each tag appears across all posts
  const counts = blogPosts.reduce<Record<string, number>>((acc, post) => {
    post.tags?.forEach((tag) => {
      acc[tag] = (acc[tag] || 0) + 1;
    });
    return acc;
  }, {});

  const entries = Object.entries(counts);

  // Group tags by their count so ties can be shuffled
  const grouped = entries.reduce<Record<number, [string, number][]>>(
    (acc, entry) => {
      const count = entry[1];
      acc[count] = acc[count] || [];
      acc[count].push(entry);
      return acc;
    },
    {},
  );

  // Shuffle tags within the same count group for random ordering of ties
  function shuffle<T>(items: T[]): T[] {
    const array = [...items];
    for (let i = array.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  // Sort by count descending, shuffle within ties, take top 5
  return Object.keys(grouped)
    .map(Number)
    .sort((a, b) => b - a)
    .flatMap((count) => shuffle(grouped[count]))
    .slice(0, 5)
    .map(([tag]) => tag);
}
