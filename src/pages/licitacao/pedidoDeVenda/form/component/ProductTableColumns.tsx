// import {
//   AgColDef,
//   AsyncAutocomplete,
//   formatCurrency,
//   Input,
//   InputNumber,
//   Select,
//   SelectCheckboxRenderer,
//   // useCellAsyncAutoComplete,
//   useCellInputWithDebounce,
// } from "gruposc-ui";
// import { useCellCheckboxOnChange } from "@/pages/licitacao/checklist/form/useCellCheckboxOnChange";
// import { Box } from "@mui/system";
// import { Checkbox, Chip, IconButton, Stack, Tooltip } from "@mui/material";
// import { IoSearchSharp } from "react-icons/io5";
// import { BsCircleFill, BsTrashFill } from "react-icons/bs";
// import ProductTableService from "../../services/ProductTableService";
// import { FaCircle } from "react-icons/fa";
// import { PedidoModel } from "../../types/Pedido";

// const columns: AgColDef<PedidoModel>[] = [
//   {
//     field: "codigo",
//     headerName: "Código",
//   },
//   {
//     field: "secondCol",
//     headerName: "",
//     minWidth: 150,
//     cellRenderer: () => {
//       return (
//         <Stack justifyContent="center" alignItems="center" height="100%">
//           <Chip
//             icon={
//               <FaCircle
//                 size={14}
//                 color="var(--mui-palette-neutral-800)"
//                 height="fill"
//               />
//             }
//             label={"Neutro"}
//             size="small"
//             variant="outlined"
//           />
//         </Stack>
//       );
//     },
//   },
//   {
//     field: "item",
//     headerName: "Item",
//     minWidth: 200,
//   },
//   {
//     field: "controlado",
//     headerName: "Controlado",
//     cellRenderer: (params) => {
//       return params.data.controlado ? "Sim" : "Não";
//     },
//     minWidth: 125,
//   },
//   {
//     field: "un",
//     headerName: "UN",
//   },
//   {
//     field: "familiaComercial",
//     headerName: "Família Comercial",
//     minWidth: 150,
//   },
//   {
//     field: "qtd",
//     headerName: "Qtd",
//     cellRenderer: (params) => {
//       const { value, ...inputProps } =
//         useCellInputWithDebounce<PedidoModel>(
//           "number",
//           params,
//           params.context.setStateMockData
//         );

//       return (
//         <Box
//           height="100%"
//           display="flex"
//           justifyContent="center"
//           alignItems="center"
//         >
//           <InputNumber
//             decimalScale={0}
//             value={value as number}
//             {...inputProps}
//           />
//         </Box>
//       );
//     },
//   },
//   {
//     field: "valor",
//     headerName: "Valor",
//     minWidth: 150,
//     cellRenderer: (params) => {
//       const { value, ...inputProps } =
//         useCellInputWithDebounce<PedidoModel>(
//           "number",
//           params,
//           params.context.setStateMockData
//         );

//       return (
//         <Box
//           height="100%"
//           display="flex"
//           justifyContent="center"
//           alignItems="center"
//         >
//           <InputNumber value={value as number} {...inputProps} />
//         </Box>
//       );
//     },
//   },
//   {
//     field: "descontoNf",
//     headerName: "Desconto NF",
//     minWidth: 150,
//     cellRenderer: (params) => {
//       const { value, ...inputProps } =
//         useCellInputWithDebounce<PedidoModel>(
//           "number",
//           params,
//           params.context.setStateMockData
//         );

//       return (
//         <Box
//           height="100%"
//           display="flex"
//           justifyContent="center"
//           alignItems="center"
//         >
//           <InputNumber value={value as number} {...inputProps} />
//         </Box>
//       );
//     },
//   },
//   {
//     field: "desconto",
//     headerName: "Desconto",
//     cellRenderer: (params) => {
//       return formatCurrency(params.data.desconto);
//     },
//   },
//   {
//     field: "descontoBoleto",
//     headerName: "Desconto Boleto",
//     minWidth: 150,
//     cellRenderer: (params) => {
//       const { value, ...inputProps } =
//         useCellInputWithDebounce<PedidoModel>(
//           "number",
//           params,
//           params.context.setStateMockData
//         );

//       return (
//         <Box
//           height="100%"
//           display="flex"
//           justifyContent="center"
//           alignItems="center"
//         >
//           <InputNumber value={value as number} {...inputProps} />
//         </Box>
//       );
//     },
//   },
//   {
//     field: "od",
//     headerName: "OD%",
//   },
//   {
//     field: "descontoComercial",
//     headerName: "Desconto Comercial",
//     minWidth: 150,
//     cellRenderer: (params) => {
//       const { value, ...inputProps } =
//         useCellInputWithDebounce<PedidoModel>(
//           "number",
//           params,
//           params.context.setStateMockData
//         );

//       return (
//         <Box
//           height="100%"
//           display="flex"
//           justifyContent="center"
//           alignItems="center"
//         >
//           <InputNumber value={value as number} {...inputProps} />
//         </Box>
//       );
//     },
//   },
//   {
//     field: "valorDifRepasse",
//     headerName: "Valor Dif Repasse",
//     minWidth: 150,
//     cellRenderer: (params) => {
//       const { value, ...inputProps } =
//         useCellInputWithDebounce<PedidoModel>(
//           "number",
//           params,
//           params.context.setStateMockData
//         );

//       return (
//         <Box
//           height="100%"
//           display="flex"
//           justifyContent="center"
//           alignItems="center"
//         >
//           <InputNumber value={value as number} {...inputProps} />
//         </Box>
//       );
//     },
//   },
//   {
//     field: "precoBruto",
//     headerName: "Preço Bruto",
//     cellRenderer: (params) => {
//       return formatCurrency(params.data.precoBruto);
//     },
//   },
//   {
//     field: "saldo",
//     headerName: "Saldo",
//   },
//   {
//     field: "margem",
//     headerName: "Margem",
//     minWidth: 150,
//     cellRenderer: (params) => {
//       return (
//         <Stack justifyContent="center" alignItems="center" height="100%">
//           <Chip
//             icon={
//               <FaCircle
//                 size={14}
//                 color="var(--mui-palette-neutral-800)"
//                 height="fill"
//               />
//             }
//             label={"Neutro"}
//             size="small"
//             variant="outlined"
//           />
//         </Stack>
//       );
//     },
//   },
//   {
//     field: "validades",
//     headerName: "Validades",
//     cellRenderer: (params) => {
//       return (
//         <Stack justifyContent="center" alignItems="center" height="100%">
//           <Tooltip title="Abrir Validades" arrow>
//             <IconButton
//               sx={{
//                 transition: "transform 0.2s ease-in-out",
//                 color: "text.secondary",
//                 "&:hover": {
//                   transform: "scale(1.2)",
//                   color: "primary.main",
//                 },
//               }}
//             >
//               <IoSearchSharp size={25} />
//             </IconButton>
//           </Tooltip>
//         </Stack>
//       );
//     },
//   },
//   {
//     field: "negociado",
//     headerName: "Negociado",
//     minWidth: 200,
//     cellRenderer: (params) => {
//       const { value, ...inputProps } =
//         useCellInputWithDebounce<PedidoModel>(
//           "string",
//           params,
//           params.context.setStateMockData
//         );

//       return (
//         <Box
//           height="100%"
//           display="flex"
//           justifyContent="center"
//           alignItems="center"
//         >
//           <Input type="date" value={value as number} {...inputProps} />
//         </Box>
//       );
//     },
//   },
//   {
//     field: "estoque",
//     headerName: "Estoque",
//     cellRenderer: (params) => {
//       return (
//         <Stack justifyContent="center" alignItems="center" height="100%">
//           <Tooltip title="Abrir Estoque" arrow>
//             <IconButton
//               sx={{
//                 transition: "transform 0.2s ease-in-out",
//                 color: "text.secondary",
//                 "&:hover": {
//                   transform: "scale(1.2)",
//                   color: "primary.main",
//                 },
//               }}
//             >
//               <IoSearchSharp size={25} />
//             </IconButton>
//           </Tooltip>
//         </Stack>
//       );
//     },
//   },
//   {
//     field: "cartaGarantia",
//     headerName: "Carta Garantia",
//     cellRenderer: (params) => {
//       const {
//         data: row,
//         node: { rowIndex },
//         context,
//       } = params;
//       // const inputProps = useCellCheckboxOnChange<PedidoModel>(
//       //   row!,
//       //   "cartaGarantia",
//       //   rowIndex,
//       //   true,
//       //   context.setStateMockData
//       // );
//       return (
//         <Box
//           height="100%"
//           display="flex"
//           justifyContent="center"
//           alignItems="center"
//         >
//           {/* <Checkbox {...inputProps} /> */}
//         </Box>
//       );
//     },
//   },
//   {
//     field: "tipo",
//     headerName: "Tipo",
//     minWidth: 200,
//     // cellRenderer: (params) => {
//     //   const { value, ...inputProps } =
//     //     useCellAsyncAutoComplete<PedidoModel>({
//     //       gridParams: params,
//     //       updateList: params.context.setStateMockData,
//     //       fetchOptions: ProductTableService.getAll,
//     //       getOptionLabel: (option: { id: number; descricao: string }) =>
//     //         option.descricao ?? "",
//     //       getOptionKey: (option: { id: number; descricao: string }) =>
//     //         option.id ?? "",
//     //     });

//     //   return <AsyncAutocomplete value={value} {...inputProps} />;
//     // },
//   },
//   {
//     field: "actions",
//     headerName: "",
//     cellRenderer: (params) => {
//       return (
//         <Tooltip title="Excluir" arrow>
//           <IconButton
//             sx={{
//               transition: "transform 0.2s ease-in-out",
//               color: "text.secondary",
//               "&:hover": {
//                 transform: "scale(1.2)",
//                 color: "primary.main",
//               },
//             }}
//           >
//             <BsTrashFill size={25} />
//           </IconButton>
//         </Tooltip>
//       );
//     },
//   },
// ];

// // export const PedidoDeVendaFormConstants = {
// //   columns,
// // };
