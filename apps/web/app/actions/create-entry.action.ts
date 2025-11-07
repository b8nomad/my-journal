import { prisma } from "db/client";

async function createEntry(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const location = formData.get("location") as string;
  const time = formData.get("time") as string;
  const closing = formData.get("closing") as string;
  const mood = parseInt(formData.get("mood") as string, 10);
  const tags = (formData.get("tags") as string)
    .split(",")
    .map((tag) => tag.trim());
  const draft = formData.get("draft") === "on";
  const images = formData.getAll("images") as File[];

  
}
