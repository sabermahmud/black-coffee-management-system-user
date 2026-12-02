import AdminDashboard from "./dashboard/page";



export interface userDataType {
  createdAt: string;
  email: string;
  emailVerified: boolean;
  image: string;
  name: string;
  updatedAt: string;
  _id: string;
}

const usersDataPromise = async (): Promise<userDataType[]> => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/admin`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  return res.json();
};

export default async function AdminPage() {
  const userData = await usersDataPromise();

  return (
    <main className="mx-auto w-full max-w-[1600px] px-3 py-5 sm:px-6 sm:py-7 lg:px-8">
      <AdminDashboard userData={userData} />
    </main>
  );
}
