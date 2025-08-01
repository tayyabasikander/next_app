
// import NextAuth, { type NextAuthOptions } from "next-auth";

// export const authOptions: NextAuthOptions = {
//     // Configure one or more authentication providers
//     providers: [
//         // GithubProvider,
//         // ...add more providers here
//     ],
//     // callbacks: {
//     //     // async signIn({ user: { name, image, email }, profile: { id, login, bio } }) {
//     //     //     const existingUser = await client.fetch(AUTHOR_BY_GITHUB_ID, { id: id })
//     //     //     if (!existingUser) {
//     //     //         await writeClient.create({
//     //     //             _type: 'author',
//     //     //             id: id,
//     //     //             name: name,
//     //     //             username: login,
//     //     //             image: image,
//     //     //             bio: bio || ' ',
//     //     //             email: email
//     //     //         })
//     //     //     }
//     //     //     return true
//     //     // },
//     //     // async jwt({ token, account, profile }) {
//     //     //     if (account && profile) {
//     //     //         const user = await client.fetch(AUTHOR_BY_GITHUB_ID, { id: profile?.id })
//     //     //         token.id = user._id
//     //     //     }
//     //     //     return true
//     //     // },
//     //     // async session({ session, token }) {
//     //     //     Object.assign(session, { id: token.id })
//     //     //     return session
//     //     // }
//     // }
// };

// export default NextAuth(authOptions);





// lib/auth.ts
import { NextAuthOptions } from "next-auth";
import GitHub from "next-auth/providers/github";
import { client } from "@/sanity/lib/client";
import { writeClient } from "@/sanity/lib/write-client";
import { AUTHOR_BY_GITHUB_ID_QUERY } from "@/sanity/lib/queries";

export const authOptions: NextAuthOptions = {
    providers: [
        GitHub({
            clientId: process.env.AUTH_GITHUB_ID!,
            clientSecret: process.env.AUTH_GITHUB_SECRET!,
        }),
    ],
    callbacks: {
        async signIn({ user: { name, email, image }, profile: { id, login, bio } }) {
            const existingUser = await client.withConfig({ useCdn: false }).fetch(AUTHOR_BY_GITHUB_ID_QUERY, {
                id,
            });

            if (!existingUser) {
                await writeClient.create({
                    _type: "author",
                    id,
                    name,
                    username: login,
                    email,
                    image,
                    bio: bio || "",
                });
            }

            return true;
        },
        async jwt({ token, account, profile }) {
            if (account && profile) {
                const user = await client.withConfig({ useCdn: false }).fetch(AUTHOR_BY_GITHUB_ID_QUERY, {
                    id: profile?.id,
                });

                token.id = user?._id;
            }

            return token;
        },
        async session({ session, token }) {
            session.id = token.id as string;
            return session;
        },
    },
    session: {
        strategy: "jwt",
    },
};





// import NextAuth from "next-auth";
// import GitHub from "next-auth/providers/github";

// import { client } from "@/sanity/lib/client";
// import { writeClient } from "@/sanity/lib/write-client";
// import { AUTHOR_BY_GITHUB_ID } from "./sanity/lib/queries";

// export const { handlers, auth, signIn, signOut } = NextAuth({
//     providers: [GitHub],
//     callbacks: {
//         async signIn({
//             user: { name, email, image },
//             profile: { id, login, bio },
//         }) {
//             const existingUser = await client
//                 .withConfig({ useCdn: false })
//                 .fetch(AUTHOR_BY_GITHUB_ID, {
//                     id,
//                 });

//             if (!existingUser) {
//                 await writeClient.create({
//                     _type: "author",
//                     id,
//                     name,
//                     username: login,
//                     email,
//                     image,
//                     bio: bio || "",
//                 });
//             }

//             return true;
//         },
//         async jwt({ token, account, profile }) {
//             if (account && profile) {
//                 const user = await client
//                     .withConfig({ useCdn: false })
//                     .fetch(AUTHOR_BY_GITHUB_ID_QUERY, {
//                         id: profile?.id,
//                     });

//                 token.id = user?._id;
//             }

//             return token;
//         },
//         async session({ session, token }) {
//             Object.assign(session, { id: token.id });
//             return session;
//         },
//     },
// });
