import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || 'dummy-key' });

async function generateBlogPost() {
  console.log('Generating new blog post...');
  
  if (!process.env.GEMINI_API_KEY) {
    console.warn('No GEMINI_API_KEY found. Skipping actual generation and creating dummy file.');
    const title = 'How AI is Changing the Future of Work';
    const slug = 'ai-future-of-work';
    const text = `---
title: "${title}"
date: "${new Date().toISOString()}"
excerpt: "This is a sample generated post."
---

This is a sample generated post. Set your API key in GitHub Secrets to generate real content!`;

    const filePath = path.join(rootDir, 'content/blog', `${slug}.md`);
    fs.writeFileSync(filePath, text);
    return { title, slug, content: text };
  }

  const prompt = `
    You are an expert SEO content writer in the "AI Software & Productivity Tools" niche.
    Write a 500-word blog post about a new or trending AI productivity tool.
    Format the output EXACTLY like this (including the frontmatter):
    
    ---
    title: "[Catchy SEO Title]"
    date: "${new Date().toISOString()}"
    excerpt: "[1-2 sentence meta description]"
    ---
    
    [Blog content in Markdown format with subheadings, bullet points, and a professional but engaging tone. Make sure to occasionally include placeholder affiliate links formatted like this: [Try Tool Name Here](#)]
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    const text = response.text;
    
    // Extract title to create a slug
    const titleMatch = text.match(/title:\s*"([^"]+)"/);
    const title = titleMatch ? titleMatch[1] : `ai-tool-review-${Date.now()}`;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    
    const filePath = path.join(rootDir, 'content/blog', `${slug}.md`);
    fs.writeFileSync(filePath, text);
    console.log(`Successfully generated and saved blog post: ${slug}.md`);
    
    return { title, slug, content: text };
  } catch (error) {
    console.error('Error generating blog post:', error);
    return null;
  }
}

async function generateSocialPost(blogData) {
  if (!blogData) return;
  console.log('Generating social media post for X (Twitter)...');

  if (!process.env.GEMINI_API_KEY) {
    console.warn('No GEMINI_API_KEY found. Mocking social post.');
    console.log(`Mock Tweet: Check out my new article on ${blogData.title}! Link: https://YOUR_DOMAIN.com/blog/${blogData.slug}`);
    return;
  }

  const prompt = `
    Write a highly engaging, click-worthy tweet (under 280 characters) to promote this new blog post:
    Title: ${blogData.title}
    Include 2 relevant hashtags and end with a call to action to read the article.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    const tweet = response.text;
    console.log('--- GENERATED TWEET ---');
    console.log(tweet);
    console.log(`Link to append: https://YOUR_DOMAIN.com/blog/${blogData.slug}`);
    console.log('-----------------------');
    
    // Note: In a production environment, you would use the Twitter API here:
    // const { TwitterApi } = require('twitter-api-v2');
    // const client = new TwitterApi({ ...keys });
    // await client.v2.tweet(`${tweet} https://YOUR_DOMAIN.com/blog/${blogData.slug}`);
    
  } catch (error) {
    console.error('Error generating social post:', error);
  }
}

async function run() {
  console.log('Starting Daily AI Automation...');
  const blogData = await generateBlogPost();
  await generateSocialPost(blogData);
  console.log('Automation complete.');
}

run();
