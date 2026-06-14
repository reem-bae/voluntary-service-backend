export const getActivities = async (token) => {
  const response = await fetch("/api/activities");

  if (!response.ok) {
    throw new Error("Failed to fetch activities");
  }

  return await response.json();
};
