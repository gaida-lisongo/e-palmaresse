import { UserModel } from "@/lib/Models/UserModel";
import UsersClientPage from "./_components/users-client";

export default async function Page() {
  const model = new UserModel();
  const autorisations = await model.readData();

  return <UsersClientPage autorisations={autorisations} />;
}
