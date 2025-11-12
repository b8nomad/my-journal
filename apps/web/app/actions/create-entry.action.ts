import { uploadToS3 } from "cf-s3";
import { getSessionCache } from "cache-db";
import { prisma } from "db/client";

export async function createEntry(formData: FormData) {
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

  let buffer = [];
  for (let i = 0; i < images.length; i++) {
    const arrayBuffer = await images[i].arrayBuffer();
    buffer.push(Buffer.from(arrayBuffer));
  }

  const upload = await uploadToS3(
    `entries/${title}-${Date.now()}`,
    Buffer.concat(buffer),
    "image/jpeg"
  );

  const session = await cookieStore.get("sessionId");
  const sessionData = await getSessionCache(session?.value || "");
  if (!sessionData || !sessionData.email) {
    throw new Error("User not authenticated");
  }

  const entry = await prisma.entry.create({
    data: {
      title,
      content,
      location,
      time,
      closing,
      mood,
      tags,
      draft,
      user: {
        connect: { id: sessionData.id },
      },
    },
  });

  const imageDB = await prisma.image.create({
    data: {
      url: upload,
      entryId: entry.id,
    },
  });

  await prisma.entry.update({
    where: { id: entry.id },
    data: {
      images: {
        connect: { id: imageDB.id },
      },
    },
  });

  return entry;
}
