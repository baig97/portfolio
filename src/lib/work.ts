import { getCollection } from "astro:content";

export async function getWork() {
  const projects = await getCollection("work");
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export const contact = {
  upwork: "https://www.upwork.com/freelancers/baig97",
  linkedin: "https://www.linkedin.com/in/muhammad-abdullah-baig-173132200/",
};
