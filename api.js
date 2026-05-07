export const fetchUsers = async (count = 20) => {
  try {
    const response = await fetch(
      `https://randomuser.me/api/?results=${count}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch users.");
    }

    const data = await response.json();
    return data.results;
  } catch (error) {
    throw new Error("Could not load users.");
  }
};

export const loginUser = async (username, password) => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Login failed.");
    }

    return await response.json();
  } catch (error) {
    throw new Error("Could not login.");
  }
};