"use server"
import { authOptions } from "@/auth";
import { getServerSession } from "next-auth";
import { parseServerActionResponse } from "./utils";
import slugify from 'slugify'
import { writeClient } from "@/sanity/lib/write-client";

export const createPitch = async (state: any, form: FormData, pitch: string) => {
    const session = await getServerSession(authOptions);
    console.log("sesioons is ", session)
    if (!session) return parseServerActionResponse({ error: "Not signed in", status: "ERROR" })
    const { title, description, category, link } = Object.fromEntries(
        Array.from(form).filter(([key]) => key !== 'pitch')
    )

    const slug = slugify(title as string, { strict: true, lower: true })
    try {
        const startup = {
            title,
            description,
            category,
            image: link,
            pitch,
            slug: {
                _type: slug,
                current: slug
            },
            author: {
                _type: "reference",
                _ref: session?.id
            }

        }
        console.log("startup", startup)
        const result = await writeClient.create({ _type: "startup", ...startup })
        return parseServerActionResponse({
            status: 'SUCCESS', error: "", ...result
        })

    } catch (error) {
        console.log("error", error)
        return parseServerActionResponse({ error: JSON.stringify(error), status: 'ERROR' })

    }
}