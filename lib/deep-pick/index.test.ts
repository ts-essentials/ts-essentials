import { AssertTrue as Assert, IsExact } from "conditional-type-checks";
import { DeepPick } from "..";

function testGenericDeepPick() {
  type DeepPickId<T> = DeepPick<T, { admin: { id: never }; engineers: { id: never }[]; managers: { id: never }[] }>;

  type User = { id: string; right: "read" | "readwrite" };

  const rights: DeepPickId<{ admin: User; engineers: User[]; managers: User[] }> = {
    admin: { id: "admin_id" },
    engineers: [{ id: "engineer_id" }],
    managers: [{ id: "manager_id" }],
  };
}

function testDeepPickReadonlyArrays() {
  type User = { id: string; right: string };
  type Filter = { id: never };
  type Result = { id: string };

  type cases = [
    Assert<IsExact<DeepPick<readonly User[], readonly Filter[]>, readonly Result[]>>,
    Assert<IsExact<DeepPick<{ users: readonly User[] }, { users: readonly Filter[] }>, { users: readonly Result[] }>>,
    Assert<IsExact<DeepPick<readonly User[], Filter[]>, readonly Result[]>>,
    Assert<IsExact<DeepPick<readonly [User, User], readonly Filter[]>, readonly [Result, Result]>>,
    Assert<IsExact<DeepPick<User[], Filter[]>, Result[]>>,
  ];
}
