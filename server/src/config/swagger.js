export const openapiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Full Stack Portfolio API (MERN)",
    version: "1.0.0",
    description:
      "Versioned REST API for portfolio content, recruiter quick view, GitHub stats caching, contact messages, and admin management.",
  },
  servers: [{ url: "/api/v1", description: "API v1" }],
  components: {
    securitySchemes: {
      bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
    },
  },
  paths: {
    "/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Admin login (access token + httpOnly refresh cookie)",
        responses: { 200: { description: "Authenticated" }, 401: { description: "Invalid credentials" } },
      },
    },
    "/auth/refresh": {
      post: {
        tags: ["Auth"],
        summary: "Issue new access token using httpOnly refresh cookie",
        responses: { 200: { description: "Refreshed" }, 401: { description: "Unauthorized" } },
      },
    },
    "/auth/logout": {
      post: {
        tags: ["Auth"],
        summary: "Clear refresh token and logout",
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: "Logged out" } },
      },
    },
    "/profile": {
      get: { tags: ["Profile"], summary: "Get public profile", responses: { 200: { description: "Profile" } } },
      put: { tags: ["Profile"], summary: "Update profile (admin)", security: [{ bearerAuth: [] }], responses: { 200: { description: "Updated" } } },
    },
    "/projects": {
      get: {
        tags: ["Projects"],
        summary: "List projects (?category=&featured=)",
        parameters: [
          { name: "category", in: "query", schema: { type: "string", enum: ["fullstack", "frontend", "backend", "other"] } },
          { name: "featured", in: "query", schema: { type: "boolean" } },
        ],
        responses: { 200: { description: "Projects list" } },
      },
      post: { tags: ["Projects"], summary: "Create project (admin)", security: [{ bearerAuth: [] }], responses: { 201: { description: "Created" } } },
    },
    "/projects/{slug}": {
      get: {
        tags: ["Projects"],
        summary: "Get project by slug",
        parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Project" }, 404: { description: "Not found" } },
      },
    },
    "/projects/{id}": {
      put: { tags: ["Projects"], summary: "Update project (admin)", security: [{ bearerAuth: [] }], parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }], responses: { 200: { description: "Updated" } } },
      delete: { tags: ["Projects"], summary: "Delete project (admin)", security: [{ bearerAuth: [] }], parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }], responses: { 200: { description: "Deleted" } } },
    },
    "/skills": {
      get: { tags: ["Skills"], summary: "List skills", responses: { 200: { description: "Skills" } } },
      post: { tags: ["Skills"], summary: "Create skill (admin)", security: [{ bearerAuth: [] }], responses: { 201: { description: "Created" } } },
    },
    "/skills/{id}": {
      put: { tags: ["Skills"], summary: "Update skill (admin)", security: [{ bearerAuth: [] }], parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }], responses: { 200: { description: "Updated" } } },
      delete: { tags: ["Skills"], summary: "Delete skill (admin)", security: [{ bearerAuth: [] }], parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }], responses: { 200: { description: "Deleted" } } },
    },
    "/experience": {
      get: { tags: ["Experience"], summary: "List experience entries", responses: { 200: { description: "Experience" } } },
      post: { tags: ["Experience"], summary: "Create experience (admin)", security: [{ bearerAuth: [] }], responses: { 201: { description: "Created" } } },
    },
    "/experience/{id}": {
      put: { tags: ["Experience"], summary: "Update experience (admin)", security: [{ bearerAuth: [] }], parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }], responses: { 200: { description: "Updated" } } },
      delete: { tags: ["Experience"], summary: "Delete experience (admin)", security: [{ bearerAuth: [] }], parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }], responses: { 200: { description: "Deleted" } } },
    },
    "/messages": {
      post: { tags: ["Messages"], summary: "Submit contact form (rate limited)", responses: { 201: { description: "Saved" } } },
      get: { tags: ["Messages"], summary: "List messages (admin)", security: [{ bearerAuth: [] }], responses: { 200: { description: "Messages" } } },
    },
    "/messages/{id}": {
      patch: { tags: ["Messages"], summary: "Mark message read/unread (admin)", security: [{ bearerAuth: [] }], parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }], responses: { 200: { description: "Updated" } } },
      delete: { tags: ["Messages"], summary: "Delete message (admin)", security: [{ bearerAuth: [] }], parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }], responses: { 200: { description: "Deleted" } } },
    },
    "/github/stats": {
      get: { tags: ["GitHub"], summary: "Get cached GitHub stats", responses: { 200: { description: "Stats" } } },
    },
    "/upload": {
      post: { tags: ["Upload"], summary: "Upload image to Cloudinary (admin)", security: [{ bearerAuth: [] }], responses: { 201: { description: "Uploaded" } } },
    },
  },
};
