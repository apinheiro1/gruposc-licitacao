import dayjs from "dayjs";
import type { TableColumnDef } from "gruposc-ui";

export interface Customer {
  id: string;
  name: string;
  avatar?: string;
  email: string;
  phone?: string;
  quota: number;
  status: "pending" | "active" | "blocked";
  createdAt: Date;
}

const customers = [
  {
    id: "USR-005",
    name: "Fran Perez",
    avatar: "/assets/avatar-5.png",
    email: "fran.perez@domain.com",
    phone: "(815) 704-0045",
    quota: 50,
    status: "active",
    createdAt: dayjs().subtract(1, "hour").toDate(),
  },
  {
    id: "USR-004",
    name: "Penjani Inyene",
    avatar: "/assets/avatar-4.png",
    email: "penjani.inyene@domain.com",
    phone: "(803) 937-8925",
    quota: 100,
    status: "active",
    createdAt: dayjs().subtract(3, "hour").toDate(),
  },
  {
    id: "USR-003",
    name: "Carson Darrin",
    avatar: "/assets/avatar-3.png",
    email: "carson.darrin@domain.com",
    phone: "(715) 278-5041",
    quota: 10,
    status: "blocked",
    createdAt: dayjs().subtract(1, "hour").subtract(1, "day").toDate(),
  },
  {
    id: "USR-002",
    name: "Siegbert Gottfried",
    avatar: "/assets/avatar-2.png",
    email: "siegbert.gottfried@domain.com",
    phone: "(603) 766-0431",
    quota: 0,
    status: "pending",
    createdAt: dayjs().subtract(7, "hour").subtract(1, "day").toDate(),
  },
  {
    id: "USR-001",
    name: "Miron Vitold",
    avatar: "/assets/avatar-1.png",
    email: "miron.vitold@domain.com",
    phone: "(425) 434-5535",
    quota: 50,
    status: "active",
    createdAt: dayjs().subtract(2, "hour").subtract(2, "day").toDate(),
  },
] satisfies Customer[];

const columns: TableColumnDef<Customer>[] = [
  //   {
  //     formatter: (row: Customer, index: number): React.JSX.Element => (
  //       <Stack direction="column" spacing={0.5}>
  //           <Link
  //             color="inherit"
  //             sx={{ whiteSpace: "nowrap" }}
  //             variant="subtitle2"
  //           >
  //             {row.name}
  //           </Link>
  //           <Typography color="text.secondary" variant="body2">
  //             {row.email}
  //           </Typography>
  //       </Stack>
  //     ),
  //     name: "Name",
  //     width: "250px",
  //   },
  //   {
  //     formatter: (row: Customer, index: number): React.JSX.Element => (
  //       <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
  //         <LinearProgress
  //           sx={{ flex: "1 1 auto" }}
  //           value={row.quota}
  //           variant="determinate"
  //         />
  //         <Typography color="text.secondary" variant="body2">
  //           {new Intl.NumberFormat("en-US", {
  //             style: "percent",
  //             maximumFractionDigits: 2,
  //           }).format(row.quota / 100)}
  //         </Typography>
  //       </Stack>
  //     ),
  //     name: "Quota",
  //     width: "200px",
  //   },
  { field: "name", name: "Name" },
  { field: "email", name: "E-mail" },
  { field: "phone", name: "Phone number" },
  { field: "status", name: "Status" },
  //   {
  //     formatter: (row: Customer, index: number): React.JSX.Element => (
  //       <Button >
  //         <PiPencil />
  //       </Button>
  //     ),
  //     name: "Actions",
  //     hideName: true,
  //     width: "100px",
  //     align: "right",
  //   },
];

export const MockTable = {
  customers,
  columns,
};
