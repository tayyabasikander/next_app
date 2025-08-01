"use client";
import { client } from "@/sanity/lib/client";
import { BadgePlus, LogOut } from "lucide-react";
import { useSession, signIn, signOut } from "next-auth/react";

import Image from "next/image";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  const { data: session } = useSession();

  return (
    <header className="px-5 py3 bg-white shadow-sm ">
      <nav className="flex justify-between items-center">
        <link href={"/"} />

        <Image
          loading="eager"
          src="/logo.png"
          alt="logo"
          width={144}
          height={130}
        />
        <div className="flex items-center gap-5 text-black">
          {session && session?.user ? (
            <>
              <Link href="/startup/create">
                <span className="max-sm:hidden">Create</span>
                <BadgePlus className="size-6 sm:hidden" />
              </Link>

              <button
                onClick={async () => {
                  await signOut({ redirect: "/" });
                }}
              >
                <span className="max-sm:hidden">Logout</span>
                <LogOut className="size-6 sm:hidden text-red-500" />
              </button>

              <Link href={`/user/${session?.id}`}>
                <span>{session?.user?.name}</span>
              </Link>
            </>
          ) : (
            <>
              <form
              // action={async () => {
              //   signIn();
              // }}
              >
                <button
                  onClick={async () => {
                    signIn();
                  }}
                  type="submit"
                >
                  sign In
                </button>
              </form>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

// app/components/Navbar.tsx
// import { auth } from "@/auth"; // refers to /auth.ts
// import Image from "next/image";

// const Navbar = async () => {
//   const session = await auth();

//   return (
//     <header>
//       <nav>
//         <Image src="/logo.png" alt="logo" width={100} height={50} />
//         <div>
//           {session?.user ? (
//             <span>Welcome, {session.user.name}</span>
//           ) : (
//             <span>Not signed in</span>
//           )}
//         </div>
//       </nav>
//     </header>
//   );
// };

// export default Navbar;
