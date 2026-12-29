import { AssertTrue as Assert, IsExact } from "conditional-type-checks";
import { DeepOmit } from "..";

function testGenericDeepOmit() {
  type DeepOmitId<T> = DeepOmit<T, { admin: { id: never }; engineers: { id: never }[]; managers: { id: never }[] }>;

  type User = { id: string; right: "read" | "readwrite" };

  const rights: DeepOmitId<{ admin: User; engineers: User[]; managers: User[] }> = {
    admin: { right: "readwrite" },
    engineers: [{ right: "read" }],
    managers: [{ right: "read" }],
  };
}

function testDeepOmitReadonlyArrays() {
  type User = { id: string; right: string };
  type Filter = { id: never };
  type Result = { right: string };

  type cases = [
    Assert<IsExact<DeepOmit<readonly User[], readonly Filter[]>, readonly Result[]>>,
    Assert<IsExact<DeepOmit<{ users: readonly User[] }, { users: readonly Filter[] }>, { users: readonly Result[] }>>,
    Assert<IsExact<DeepOmit<readonly User[], Filter[]>, readonly Result[]>>,
    Assert<IsExact<DeepOmit<readonly [User, User], readonly Filter[]>, readonly [Result, Result]>>,
    Assert<IsExact<DeepOmit<User[], Filter[]>, Result[]>>,
  ];
}
