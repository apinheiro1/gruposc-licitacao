import useDispatchRouteChangeEvent from '@/hooks/useDispatchRouteChangeEvent'
import { Grid, Stack } from '@mui/system'
import { Button, Card, CardFilter, InputControl } from 'gruposc-ui'
import { useState } from 'react'
import { useForm } from 'react-hook-form';
import { UploadArquivoItens } from '../componente/UploadArquivoItens'
import { NovoItem } from './NovoItem';

const VIEW_FILTRO = 0;
const VIEW_UPLOAD = 1;
const defaultFilters = {
    itemId: '',
    produtoNome: '',
};

export function ImportacaoDadosAdicionaisItensList() {
    useDispatchRouteChangeEvent({ data: { title: "Importação - Dados Adicionais Itens (Propostas)" } });
    const [filters, setFilters] = useState<any>(defaultFilters);
    const [loadingData, setLoadingData] = useState(true);
    const [view, setView] = useState<number>(VIEW_FILTRO);
    const [showModalNovoItem, setShowModalNovoItem] = useState(false);

    const { control, handleSubmit, reset, watch } = useForm<any>({
        defaultValues: defaultFilters,
      });

     async function handleGetData(page: number) {
          setLoadingData(true);

          try {
            /*
            const response = await EmpenhosService.list(filters);

            const { data: rows, hasNextPage } = response;

            let newData = [...rows];

            if (page > currentPage) {
              newData = [...data, ...newData];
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

            setCurrentPage(page);
            setData(newData);
            setCount(newCount);
            setLoadingData(false);*/
          } catch (e) {
            console.log("erro handleGetData", e);
          }
      }

      function handleSearch(data) {
        handleGetData(1);
        setFilters(data);
      }

      function handleClear() {
        reset({ ...defaultFilters,
            dataInicio: '',
            dataFim: '',

         });
        setFilters(defaultFilters);
      }

      function renderHeaderButtons() {
        return (
          <>
            <Button
                variant="outlined"
                color="primary"
                onClick={() => setShowModalNovoItem(true)}
              >
                Novo Item
              </Button>
          </>
        );
      }

      function renderSingleFilter() {
        return (
          <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
            <Grid
              size={{
                lg: 4,
                md: 4,
                xs: 12,
              }}
            >
              <InputControl
                control={control}
                label="Item ID:"
                name="itemId"
              />
            </Grid>
            <Grid
              size={{
                lg: 4,
                md: 4,
                xs: 12,
              }}
            >
              <InputControl
                control={control}
                label="Nome Produto:"
                name="produtoNome"
              />
            </Grid>
          </Grid>
        );
      }

    return (
        <Stack
          direction="column"
          flexGrow={1}
          flexBasis={0}
          gap={"14px"}
          height="100%"
        >
          <Card>
            <Stack
                  direction="row"
                  justifyContent="end"
                  alignItems="center"
                  flexWrap="wrap"
                  gap={1}
                  width="100%"
              >
                    <Button
                        variant="outlined"
                        color="primary"
                        onClick={() => setView(VIEW_UPLOAD)}
                    >
                        Envio de Arquivo
                    </Button>
                    <Button
                        variant="outlined"
                        color="primary"
                        onClick={() => setView(VIEW_FILTRO)}
                    >
                        Visualizar Dados
                    </Button>
              </Stack>
            </Card>

            {view === VIEW_FILTRO && (
                <Stack>
                    <CardFilter
                      title="Selecionar Itens"
                      onClear={handleClear}
                      onSearch={handleSubmit(handleSearch)}
                      headerButtons={renderHeaderButtons()}
                      singleFilter={renderSingleFilter()}
                      />

                  <NovoItem
                    open={showModalNovoItem}
                    onClose={() => setShowModalNovoItem(false)}
                  />
                </ Stack>

            )}

            {view === VIEW_UPLOAD && (
             <UploadArquivoItens />
            )}
          </Stack>
    )

}
