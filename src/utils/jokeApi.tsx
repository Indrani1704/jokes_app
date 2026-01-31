import type { Joke } from ".././types/joke";

const BASE_URL = "https://official-joke-api.appspot.com";

// Fetch random joke
export const fetchRandomJoke = async (): Promise<Joke> => {
  const res = await fetch(`${BASE_URL}/random_joke`);

  if (!res.ok) {
    throw new Error("Failed to fetch random joke");
  }

  return res.json();
};

// Fetch joke by category
export const fetchJokeByCategory = async (
  category: string
): Promise<Joke> => {
  const res = await fetch(`${BASE_URL}/jokes/${category}/random`);

  if (!res.ok) {
    throw new Error("Failed to fetch joke by category");
  }

  const data = await res.json();
  return data[0]; // API returns array
};

// Supported categories
export const JOKE_CATEGORIES = [
  "general",
  "programming",
  "knock-knock",
];
