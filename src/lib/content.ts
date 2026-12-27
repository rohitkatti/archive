import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import glob from "fast-glob";
import { marked } from "marked";

const CONTENT_PATH = path.join(
    process.cwd(),
    "content"
);

export type Essay = {
    slug: string;
    title: string;
    created: string;
    status: string;
    themes?: string[];
    body: string;
};


export async function getEssays(): Promise<Essay[]> {

    const files = await glob(
        "essays/**/*.md",
        {
            cwd: CONTENT_PATH
        }
    );


    console.log("CONTENT PATH:", CONTENT_PATH);
    console.log("FILES FOUND:", files);


    const essays = await Promise.all(
        files.map(async (file) => {

            const fullPath =
                path.join(
                    CONTENT_PATH,
                    file
                );


            const raw =
                fs.readFileSync(
                    fullPath,
                    "utf-8"
                );


            const parsed =
                matter(raw);


            return {
                slug: path.basename(file, ".md"),

                title: parsed.data.title,
                created: parsed.data.created,
                status: parsed.data.status,
                themes: parsed.data.themes,

                body: await marked(parsed.content)
            };

        })
    );


    return essays;
}