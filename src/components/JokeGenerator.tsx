import { useEffect, useState, useCallback } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";

import type { Joke } from "../types/joke";
import {
  fetchRandomJoke,
  fetchJokeByCategory,
  JOKE_CATEGORIES,
} from "../utils/jokeApi";

const JokeGenerator = () => {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [category, setCategory] = useState<string>("random");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const loadJoke = useCallback(async (): Promise<void> => {
    setLoading(true);
    setError("");

    try {
      const data =
        category === "random"
          ? await fetchRandomJoke()
          : await fetchJokeByCategory(category);

      setJoke(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Oops! Joke machine broke 🤖💥");
      }
    } finally {
      setLoading(false);
    }
  }, [category]);

  useEffect(() => {
    loadJoke();
  }, [loadJoke]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #ffecd2, #fcb69f)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Card
        sx={{
          width: 420,
          borderRadius: "24px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
          animation: "pop 0.6s ease",
        }}
      >
        <CardContent sx={{ textAlign: "center" }}>
          {/* Header */}
          <Typography
            variant="h4"
            fontWeight="bold"
            gutterBottom
            sx={{ display: "flex", justifyContent: "center", gap: 1 }}
          >
            😂 Joke Machine
          </Typography>

          <Typography variant="body2" color="text.secondary" mb={2}>
            Warning: May cause laughter 🤭
          </Typography>

          {/* Category */}
          <Select
            fullWidth
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            sx={{
              mb: 2,
              borderRadius: "12px",
              backgroundColor: "#fff7f0",
            }}
          >
            <MenuItem value="random">🎲 Random</MenuItem>
            {JOKE_CATEGORIES.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat === "programming" && "💻 Programming"}
                {cat === "general" && "😂 General"}
                {cat === "knock-knock" && "🚪 Knock Knock"}
              </MenuItem>
            ))}
          </Select>

          {/* Joke Area */}
          {loading && <CircularProgress sx={{ my: 4 }} />}

          {error && (
            <Typography color="error" mt={2}>
              {error}
            </Typography>
          )}

          {joke && !loading && (
            <Box
              sx={{
                background: "#fff",
                borderRadius: "16px",
                p: 2,
                mt: 2,
                boxShadow: "inset 0 0 10px rgba(0,0,0,0.05)",
                animation: "bounce 0.4s ease",
              }}
            >
              <Typography fontWeight="bold">
                {joke.setup}
              </Typography>
              <Typography mt={1}>{joke.punchline}</Typography>
            </Box>
          )}

          {/* Button */}
          <Button
            fullWidth
            variant="contained"
            startIcon={<RefreshIcon />}
            onClick={loadJoke}
            disabled={loading}
            sx={{
              mt: 3,
              borderRadius: "999px",
              fontSize: "16px",
              textTransform: "none",
              background:
                "linear-gradient(135deg, #ff6f91, #ff9671)",
            }}
          >
            {loading ? "Cooking joke..." : "Make me laugh 🤣"}
          </Button>

          {/* Footer */}
          <Typography
            variant="caption"
            color="text.secondary"
            mt={2}
            display="block"
          >
            Powered by dad jokes & bad decisions 😜
          </Typography>
        </CardContent>
      </Card>

      {/* Animations */}
      <style>
        {`
          @keyframes pop {
            from { transform: scale(0.9); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }

          @keyframes bounce {
            0% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
            100% { transform: translateY(0); }
          }
        `}
      </style>
    </Box>
  );
};

export default JokeGenerator;
