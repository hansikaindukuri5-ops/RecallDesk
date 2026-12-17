export type AccountType = "Premium" | "Standard" | "Enterprise";
export type IssueStatus = "Open" | "Pending" | "Resolved";

export const ACCOUNT_TYPES: AccountType[] = ["Premium", "Standard", "Enterprise"];
export const ISSUE_STATUSES: IssueStatus[] = ["Open", "Pending", "Resolved"];

export interface Customer {
  id: string;
  name: string;
  email: string;
  accountType: AccountType;
  since: string;
  interactions: number;
  issues: number;
  status: IssueStatus;
}

type Row = [string, string, AccountType, string, number, number, IssueStatus];

const rows: Row[] = [
  ["C1045", "Alex Morgan", "Premium", "Jan 2024", 12, 3, "Open"],
  ["C1089", "Riya Kapoor", "Standard", "Mar 2024", 8, 2, "Resolved"],
  ["C1102", "Daniel Park", "Premium", "Nov 2023", 15, 4, "Pending"],
  ["C1120", "Emma Wilson", "Standard", "Jun 2024", 6, 1, "Resolved"],
  ["C1156", "Arjun Mehta", "Premium", "Feb 2024", 9, 2, "Open"],
  ["C1163", "Sofia Alvarez", "Enterprise", "Aug 2023", 21, 5, "Pending"],
  ["C1171", "Liam O'Connor", "Standard", "Sep 2024", 4, 1, "Resolved"],
  ["C1184", "Mei Tanaka", "Premium", "Apr 2024", 11, 2, "Resolved"],
  ["C1190", "Noah Fischer", "Enterprise", "Oct 2023", 18, 3, "Open"],
  ["C1203", "Priya Nair", "Standard", "Jul 2024", 5, 1, "Resolved"],
  ["C1217", "Lucas Martin", "Premium", "May 2024", 7, 2, "Pending"],
  ["C1224", "Hannah Schmidt", "Standard", "Oct 2024", 3, 0, "Resolved"],
  ["C1238", "Omar Haddad", "Enterprise", "Jun 2023", 26, 6, "Open"],
  ["C1246", "Chloe Bennett", "Standard", "Nov 2024", 2, 1, "Resolved"],
  ["C1259", "Kenji Watanabe", "Premium", "Feb 2024", 10, 2, "Resolved"],
  ["C1265", "Isabella Rossi", "Standard", "Apr 2024", 6, 2, "Pending"],
  ["C1272", "Ethan Brooks", "Premium", "Dec 2023", 13, 3, "Resolved"],
  ["C1288", "Fatima Zahra", "Enterprise", "Sep 2023", 17, 4, "Open"],
  ["C1294", "Mateo Silva", "Standard", "Aug 2024", 4, 1, "Resolved"],
  ["C1301", "Grace Lee", "Premium", "Mar 2024", 8, 1, "Resolved"],
  ["C1315", "Vikram Rao", "Standard", "May 2024", 5, 2, "Pending"],
  ["C1322", "Olivia Turner", "Enterprise", "Jul 2023", 22, 4, "Resolved"],
  ["C1337", "Jonas Berg", "Standard", "Oct 2024", 3, 1, "Open"],
  ["C1344", "Aisha Khan", "Premium", "Jan 2024", 9, 2, "Resolved"],
];

export const mockCustomers: Customer[] = rows.map(
  ([id, name, accountType, since, interactions, issues, status]) => ({
    id,
    name,
    email: `${name.toLowerCase().replace(/[^a-z ]/g, "").replace(/ /g, ".")}@email.com`,
    accountType,
    since,
    interactions,
    issues,
    status,
  }),
);
