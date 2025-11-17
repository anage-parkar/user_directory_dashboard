export const getPosts = async (limit = 12, skip = 0, query = '') => {
  const url = query
    ? `https://dummyjson.com/users/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`
    : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;

  const response = await fetch(url);
  return await response.json();
};