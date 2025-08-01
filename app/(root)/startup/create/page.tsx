import { authOptions } from "@/auth";
import StartupForm from "@/components/StartupForm";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

const Create = async () => {
  const session = await getServerSession(authOptions);

  //   const session = useSession();
  if (!session) redirect("/");
  return (
    <>
      <section className="pink_container !min-h-[230px]">
        <h1 className="heading">Submit your startup </h1>
      </section>
      <StartupForm />
    </>
  );
};

export default Create;
