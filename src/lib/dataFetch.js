export const getNewsCategories = async () => {
  const res = await fetch('https://openapi.programming-hero.com/api/news/categories');
  const data = await res.json();
  return data.data;

};


export const getNewsCategory = async (category_id ) => {
  const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${category_id}`);
  const data = await res.json();
  return data.data;

}

export const getNewsDetails = async (category_id) => {
  const res = await fetch(`https://openapi.programming-hero.com/api/news/${category_id}`);
  const data = await res.json();
  return data.data[0];

}