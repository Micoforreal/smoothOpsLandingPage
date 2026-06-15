import { defineType, defineField } from "sanity";

export const categorySchema = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({
      name: "color",
      title: "Accent Color",
      type: "string",
      description: "CSS color value e.g. #ff6b00",
      options: {
        list: [
          { title: "Orange", value: "#ff6b00" },
          { title: "Pink", value: "#e91e8c" },
          { title: "Purple", value: "#7c3aed" },
          { title: "Cyan", value: "#00d4ff" },
          { title: "Blue", value: "#2563eb" },
          { title: "Teal", value: "#00b4d8" },
        ],
      },
    }),
    defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
  ],
  preview: {
    select: { title: "title", subtitle: "slug.current" },
  },
});
