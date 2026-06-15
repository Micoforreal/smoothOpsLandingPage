export const postFields = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  featuredImage,
  publishedAt,
  readingTime,
  featured,
  "author": author->{
    _id,
    name,
    role,
    image,
    "slug": slug.current
  },
  "categories": categories[]->{
    _id,
    title,
    "slug": slug.current,
    color
  },
  tags
`;

export const allPostsQuery = `
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    ${postFields}
  }
`;

export const featuredPostQuery = `
  *[_type == "post" && featured == true && defined(slug.current)] | order(publishedAt desc)[0] {
    ${postFields}
  }
`;

export const postsByCategoryQuery = `
  *[_type == "post" && defined(slug.current) && $category in categories[]->slug.current] | order(publishedAt desc) {
    ${postFields}
  }
`;

export const postBySlugQuery = `
  *[_type == "post" && slug.current == $slug][0] {
    ${postFields},
    body,
    seoTitle,
    seoDescription
  }
`;

export const relatedPostsQuery = `
  *[_type == "post" && slug.current != $slug && defined(slug.current) && count((categories[]->slug.current)[@ in $categories]) > 0] | order(publishedAt desc)[0...3] {
    ${postFields}
  }
`;

export const allCategoriesQuery = `
  *[_type == "category"] | order(title asc) {
    _id,
    title,
    "slug": slug.current,
    color
  }
`;

export const allPostSlugsQuery = `
  *[_type == "post" && defined(slug.current)] {
    "slug": slug.current
  }
`;
