export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  addressNumber: number;
  birthDay: string;
  gender: "M" | "W" | "unknown";
}
