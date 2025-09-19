import { Stack } from "@mui/system";
import {
    Button,
    AgTable,
    AgColDef,
    Card
} from "gruposc-ui";
import { Grid2 as Grid, IconButton, Checkbox,Box } from "@mui/material";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import React, { useEffect, useState, useMemo } from "react";
import { ResponsavelApiList, ResponsavelDefaultFilters, ResponsavelFilterForm } from "../../types/ResponsaveisTypes";
import analistaService from "../services/AnalistaService";
import AutoSizer from "react-virtualized-auto-sizer";
import { useNavigate } from 'react-router';
import { PiPencilSimple } from 'react-icons/pi';
import { RouterLink } from "../../../../../components";
import { roleConstants, useRolePermissions } from "@gruposc/auth";

const componentRoles = {
    visualizar:
    roleConstants.licitacao.analista
      .ocx_vendas_licitacoes_analistas_visualizar,
    criar:
    roleConstants.licitacao.analista
      .ocx_vendas_licitacoes_analistas_criar,
    editar:
    roleConstants.licitacao.analista
      .ocx_vendas_licitacoes_analistas_editar,
} as const;

function getApiFilters(filters: ResponsavelFilterForm) {
    const { ...apiFilters } = filters;
    return apiFilters;
}

export function AnalistaList() {
    const { permissions } = useRolePermissions(componentRoles);

    const navigate = useNavigate();
    useDispatchRouteChangeEvent({ data: { title: "Analistas de Propostas de Licitação" } });
    const [data, setData] = useState([]);
    const [loadingData, setLoadingData] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [count, setCount] = useState(0);
    const pageSize = 50;



    const [filters, setFilters] = useState<ResponsavelFilterForm>(ResponsavelDefaultFilters);
    const handleEdit = (responsavelFilterForm: ResponsavelFilterForm) => {
        navigate(`/analistaresponsavel/edit`, {
            state: { responsavelFilterForm },
        });
    };



    useEffect(() => {
        handleGetData(1);
        setData([]);
        setCount(0);
    }, [filters]);


    function calcularPaginacao<T>(
        rows: T[],
        hasNextPage: boolean,
        page: number,
        currentPage: number,
        pageSize: number,
        previousData: T[]
    ) {
        let newData = [...rows];

        if (page > currentPage) {
            newData = [...previousData, ...newData];
        }

        let newCount = 0;

        if (hasNextPage) {
            const rowWithFullPages = pageSize * page;
            newCount = rowWithFullPages + 1;
        } else {
            if (page <= 1) {
                newCount = rows.length;
            } else {
                const fullPages = page - 1;
                const rowWithFullPages = fullPages * pageSize;
                newCount = rowWithFullPages + rows.length;
            }
        }

        return { newData, newCount };
    }



    async function handleGetData(page: number) {
        const apiFilters = getApiFilters(filters);
        setLoadingData(true);

        try {
            apiFilters.pageNumber = page;
            apiFilters.pageSize = pageSize;
            const response = await analistaService.list({ ...apiFilters });
            const { data: rows, hasNextPage } = response;

            const { newData, newCount } = calcularPaginacao(
                rows,
                hasNextPage,
                page,
                currentPage,
                pageSize,
                data
            );

            setCurrentPage(page);
            setData(newData);
            setCount(newCount);
        } catch (e) {
            console.log("erro handleGetData", e);
        } finally {
            setLoadingData(false);
        }
    }

    function getTableColumns() {
        const columns: AgColDef<ResponsavelApiList>[] = [
            { field: "cpf", headerName: "Cpf", minWidth: 220, maxWidth: 220 },
            { field: "nome", headerName: "Nome", minWidth: 220 },
            { field: "rg", headerName: "Rg", minWidth: 220 },
            { field: "cargo", headerName: "Cargo", minWidth: 220 },
            {
                field: "ativo", headerName: "Status", maxWidth:80,
                cellRenderer: (params) => (
                    <Box alignItems={"center"} justifyContent={"end"}>
                    <Checkbox checked={!!params.data.ativo} disabled />
                    </Box>
                )
            },
            {
                field: 'cpf',
                headerName: 'Actions',
                minWidth: 140,
                maxWidth: 140,
                cellRenderer: ({ data: row }): React.JSX.Element | null => {
                    if (
                    permissions.editar
                    ) {
                    return (
                        <Stack direction="row" gap="4px">
                        <IconButton onClick={() => handleEdit(row)}>
                            <PiPencilSimple />
                        </IconButton>
                        </Stack>
                    );
                    }

                    return null;
                },
                },


        ];

        return columns;
    }

    return (
        <Stack flexGrow={1} height="100%" gap={2} >
            <Card>
                <Stack
                    direction='row'
                    justifyContent='end'
                    alignItems='center'
                    flexWrap='wrap'
                    gap={1}
                    width='100%'
                >
                    <Button
                        component={RouterLink}
                        href="/analistaresponsavel/novo"
                        variant="outlined"
                        color="primary"
                    >
                        Novo
                    </Button>
                </Stack>
            </Card>
            <Stack flexGrow={1}>
                <AutoSizer>
                    {({ height, width }) => (
                        <AgTable<ResponsavelApiList>
                            columnDefs={getTableColumns()}
                            rowData={data}
                            totalCount={count}
                            paginationType="infinite"
                            onGetData={handleGetData}
                            pageSize={pageSize}
                            loading={loadingData}
                            page={currentPage}
                            autoFireFirstTime={false}
                            height={height}
                            width={width}
                            minHeight={height}
                        />
                    )}
                </AutoSizer>
            </Stack>
        </Stack>
    );

}
