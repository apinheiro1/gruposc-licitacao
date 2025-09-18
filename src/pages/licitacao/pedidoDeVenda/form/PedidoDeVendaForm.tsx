import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import Stack from "@mui/material/Stack";

import Typography from "@mui/material/Typography";
import {
  AgTable,
  AutocompleteControl,
  Button,
  Card,
  InputControl,
  SelectOptionType,
  SubHeader,
  useDialogConfirm,
  DialogConfirm,
  InputNumberControl,
  InputMoneyControl,
  CheckboxControl,
  SelectControl,
  AsyncAutocompleteControl,
  AsyncAutocompleteOdataRef,
} from "gruposc-ui";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useParams } from "react-router";
import { RouterLink } from "@/components";
import { GrSchedule } from "react-icons/gr";
import productTableService from "../services/ProductTableService";
import { useQuery } from "@tanstack/react-query";

import {
  Grid2 as Grid,
  Tooltip,
} from "@mui/material";
import {
  PedidoDeVendaFormData,
  PedidoDeVendaFormSchema,
} from "./PedidoDeVendaForm.Schema";
// import { ProductTableViewModel } from "../types/Pedido";
import { HiOutlineMagnifyingGlass } from "react-icons/hi2";
import { FaBoxOpen, FaHistory, FaInfoCircle, FaPlus } from "react-icons/fa";
import { blue } from "@mui/material/colors";
// import { PedidoDeVendaFormConstants } from "./component/ProductTableColumns";
import ModalInformacoesCliente from "./modals/InformacoesCliente/ModalInformacoesCliente";
import ModalInformacoesEndereco from "./modals/InformacoesEndereco/ModalInformacoesEndereco";
import ModalPesquisarCliente from "./modals/PesquisarCliente/ModalPesquisarCliente";
import { CondicaoPagamentoModel, EstabelecimentoModel, TipoEnderecoModel, TipoPedidoModel } from "../types/PedidoParams";
import { PedidoCompletoModel } from "../types/Pedido";
import ModalFollowUp from "../list/modals/ModalFollowUp";
import ModalCancelarPedido from "../list/modals/ModalCancelar";

export default function PedidoDeVendaForm() {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  if (isEdit) {
    useDispatchRouteChangeEvent({
      data: { title: "Edição de Pedido de Venda" },
    });
  } else {
    useDispatchRouteChangeEvent({
      data: { title: "Cadastrar Pedido de Venda" },
    });
  }

  const { data: pedidoData, isLoading } = useQuery({
    queryKey: ["pedido", id],
    queryFn: () => productTableService.getPedido(id!),
    enabled: isEdit,
  });
  const { control, handleSubmit, reset } = useForm<PedidoCompletoModel>({
    defaultValues: null,
  });



  const estabelecimentoRef = useRef<AsyncAutocompleteOdataRef>(null);

  const [pedidoFollowUp, openPedidoFollowUp] = useState<[number, string]>([0, ""]);
  const [pedidoCancelamento, openPedidoCancelamento] = useState(0);





  async function onSubmit() { // TODO implement
  }

  const renderActions = useMemo(() => {
    return (
      <>
        <Button
          component={RouterLink}
          onClick={() => openPedidoFollowUp([Number(pedidoData.pedidoId), pedidoData.usuarioId])}
          variant="outlined"
          color="primary"
        >
          Follow Up
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={handleSubmit(onSubmit)}
        >
          Salvar
        </Button>
      </>
    );
  }, []);

  function renderInformacoesPedido() {
    return (
      <Card>
        <Grid container spacing="14px">
          <Grid
            size={{
              lg: 3,
              md: 3,
              xs: 6,
            }}
          >
            <Stack gap={1} direction="row">
              <Typography variant="body2" color="#000" component="span">
                Código:
              </Typography>
              <Typography component="span" variant="body2" color="#001EFF">
                VALOR
              </Typography>
            </Stack>
            <Stack gap={1} direction="row">
              <Typography variant="body2" color="#000" component="span">
                Emissão:
              </Typography>
              <Typography component="span" variant="body2" color="#001EFF">
                VALOR
              </Typography>
            </Stack>
          </Grid>
          <Grid
            size={{
              lg: 3,
              md: 3,
              xs: 6,
            }}
          >
            <Stack gap={1} direction="row">
              <Typography variant="body2" color="#000" component="span">
                Status:
              </Typography>
              <Typography component="span" variant="body2" color="#001EFF">
                VALOR
              </Typography>
            </Stack>
            <Stack gap={1} direction="row">
              <Typography variant="body2" color="#000" component="span">
                Enviar Motivo:
              </Typography>
              <Typography component="span" variant="body2" color="#001EFF">
                VALOR
              </Typography>
            </Stack>
          </Grid>
          <Grid
            size={{
              lg: 3,
              md: 3,
              xs: 6,
            }}
          >
            <Stack gap={1} direction="row">
              <Typography variant="body2" color="#000" component="span">
                Data Implantação:
              </Typography>
              <Typography component="span" variant="body2" color="#001EFF">
                VALOR
              </Typography>
            </Stack>
            <Stack gap={1} direction="row">
              <Typography variant="body2" color="#000" component="span">
                Data Integração:
              </Typography>
              <Typography component="span" variant="body2" color="#001EFF">
                VALOR
              </Typography>
            </Stack>
          </Grid>
          <Grid
            size={{
              lg: 3,
              md: 3,
              xs: 6,
            }}
          >
            <Stack gap={1} direction="row">
              <Typography variant="body2" color="#000" component="span">
                Grupo Cliente:
              </Typography>
              <Typography component="span" variant="body2" color="#001EFF">
                VALOR
              </Typography>
            </Stack>
          </Grid>
        </Grid>
      </Card>
    );
  }

  function renderInformacoesCliente() {
    return (
      <Card>
        <Grid container spacing="14px">
          <Grid
            size={{
              lg: 4,
              md: 4,
              xs: 4,
            }}
          >
            <Stack
              direction="row"
              gap="4px"
              justifyContent="center"
              alignItems="center"
            >
              {/* <InputControl
                control={control}
                label="Cliente"
                name="codClient"
                helperText="Cliente RP: 3432423"
                endButton={{
                  color: "primary",
                  icon: <HiOutlineMagnifyingGlass />,
                  onClick: handleSearchClient,
                  tooltip: "Pesquisar",
                }}
              /> */}
              <Tooltip title="Adicionar">
                <Button variant="text">
                  <FaPlus size="20px" />
                </Button>
              </Tooltip>
              {/* talvez tenha que mudar a forma que é validado o dado do cliente selecionado */}
              {/* <Tooltip
                title={
                  !clientId ? "Selecione um cliente" : "Informações do cliente"
                }
              >
                <Button
                  variant="text"
                  onClick={() =>
                    clientId && setOpenModalInformacoesCliente(true)
                  }
                >
                  <FaInfoCircle size="20px" />
                </Button>
              </Tooltip> */}
              <Tooltip title="Histórico de compra">
                <Button variant="text">
                  <FaHistory size="20px" />
                </Button>
              </Tooltip>
            </Stack>
            <Stack
              direction="row"
              gap="4px"
              justifyContent="center"
              alignItems="center"
            >
              <AsyncAutocompleteControl<EstabelecimentoModel>
                control={control}
                label="CD"
                name="estabelecimentoId"
                fetchOptions={productTableService.listEstabelecimentos}
                getOptionLabel={(opt: EstabelecimentoModel) => opt.estabelecimentoRazaoSocial}
                getOptionKey={(opt: EstabelecimentoModel) => opt.estabelecimentoId}
                paginated
                ref={estabelecimentoRef}
              />
              <Tooltip title="Dados Pharma System">
                <Button variant="text">
                  <FaInfoCircle size="20px" color={blue["600"]} />
                </Button>
              </Tooltip>
              <Tooltip title="Dados EPharma">
                <Button variant="text">
                  <FaInfoCircle size="20px" />
                </Button>
              </Tooltip>
            </Stack>
            {/* <AsyncAutocompleteControl<TipoPedidoModel>
              control={control}
              label="Tipo pedido"
              name="tpPedido"
              fetchOptions={productTableService.listTiposPedido}
              getOptionLabel={(opt: TipoPedidoModel) => opt.tpPedidoDescricao}
              getOptionKey={(opt: TipoPedidoModel) => opt.tpPedidoId}
              paginated
              ref={estabelecimentoRef}
            /> */}
          </Grid>
          <Grid
            size={{
              lg: 4,
              md: 4,
              xs: 4,
            }}
          >
            <Stack direction="row" gap="4px" justifyContent="center" alignItems="center">
              {/* Entender o motivo que isso está dando erro */}
              {/* <Tooltip title={!clientId ? "Selecione um cliente" : null}> */}
              {/* <AsyncAutocompleteControl<TipoEnderecoModel>
                control={control}
                label="Tipo Endereço"
                name="tpEndereco"
                fetchOptions={productTableService.listTiposEndereco}
                getOptionLabel={(opt: TipoEnderecoModel) => opt.tpEnderecoDescricao}
                getOptionKey={(opt: TipoPedidoModel) => opt.tpPedidoId}
                paginated
                ref={estabelecimentoRef}
                disabled={!clientId}
              /> */}
              {/* </Tooltip> */}

              {/* <Tooltip title={renderInformacoesEnderecoTooltipLabel()}>
                <Button variant="text" onClick={handleOpenModalInformacoesEndereco}>
                  <FaInfoCircle size="20px" />
                </Button>
              </Tooltip> */}
            </Stack>
            {/* <AsyncAutocompleteControl<CondicaoPagamentoModel>
              control={control}
              label="Condição de pagamento"
              name="cndcPagamento"
              fetchOptions={productTableService.listCondicoesPagamento}
              getOptionLabel={(opt: CondicaoPagamentoModel) => opt.cndcPagamentoDescricao}
              getOptionKey={(opt: CondicaoPagamentoModel) => opt.cndcPagamentoId}
              paginated
              ref={estabelecimentoRef}
            />
            <AsyncAutocompleteControl<UnidadeNegociosModel>
              control={control}
              label="Unidade de negócios"
              name="undNegocios"
              fetchOptions={productTableService.listUnidadesNegocios}
              getOptionLabel={(opt: UnidadeNegociosModel) => opt.undNegociosDescricao}
              getOptionKey={(opt: UnidadeNegociosModel) => opt.undNegociosId}
              paginated
              ref={estabelecimentoRef}
            /> */}
          </Grid>
          <Grid
            size={{
              lg: 4,
              md: 4,
              xs: 4,
            }}
          >
            <Stack>
              <Stack justifyContent="center" height="74px">
                {/* <CheckboxControl
                  control={control}
                  label="Reservar?"
                  name="reservar"
                /> */}
              </Stack>
              {/* {reservar && (
                <AutocompleteControl
                  control={control}
                  label="Tipo da reserva"
                  name="tpReserva"
                  options={tpReservas}
                />
              )} */}
            </Stack>
          </Grid>
        </Grid>
      </Card>
    );
  }

  function renderGrid() {
    // return (
    //   <AgTable<ProductTableViewModel>
    //     columnDefs={PedidoDeVendaFormConstants.columns}
    //     rowData={stateMockData}
    //     getRowId={(row) => row.codigo}
    //     context={{
    //       setStateMockData,
    //     }}
    //   />
    // );
  }

  function renderInformacoesRepresentante() {
    return (
      <Card>
        <Grid container spacing="14px">
          <Grid
            size={{
              lg: 4,
              md: 4,
              xs: 4,
            }}
          >
            <Stack
              direction="row"
              gap="4px"
              justifyContent="center"
              alignItems="center"
            >
              {/* <InputControl
                control={control}
                label="Representante"
                name="representante"
                helperText="Cód: 2231"
              /> */}
            </Stack>
          </Grid>
          <Grid
            size={{
              lg: 2,
              md: 2,
              xs: 2,
            }}
          >
            <Stack justifyContent="center" height="74px">
              {/* <CheckboxControl
                control={control}
                label="Emergencial"
                name="emergencial"
              /> */}
            </Stack>
          </Grid>
          <Grid
            size={{
              lg: 3,
              md: 3,
              xs: 3,
            }}
          >
            <Stack justifyContent="center" height="74px">
              {/* <CheckboxControl
                control={control}
                label="Cotação Transportadora"
                name="cotacaoTransp"
              /> */}
            </Stack>
          </Grid>
          <Grid
            size={{
              lg: 3,
              md: 3,
              xs: 3,
            }}
          >
            <Stack justifyContent="center" height="74px">
              {/* <CheckboxControl
                control={control}
                label="Programar Entrega"
                name="programarEntrega"
              /> */}
            </Stack>
          </Grid>
        </Grid>
      </Card>
    );
  }

  function renderInformacoesItem() {
    return (
      <Card>
        <Grid container spacing="14px">
          <Grid
            size={{
              lg: 4,
              md: 4,
              xs: 4,
            }}
          >
            <Stack
              direction="row"
              gap="4px"
              justifyContent="center"
              alignItems="center"
            >
              {/* <InputControl
                control={control}
                label="Item"
                name="codItem"
                helperText="Cliente RP: 3432423"
                endButton={{
                  color: "primary",
                  icon: <HiOutlineMagnifyingGlass />,
                  onClick: handleSearchItem,
                  tooltip: "Pesquisar",
                }}
              /> */}
              <Tooltip title="Estoque">
                <Button variant="text">
                  <FaBoxOpen size="20px" />
                </Button>
              </Tooltip>
            </Stack>
          </Grid>
          <Grid
            size={{
              lg: 2,
              md: 2,
              xs: 2,
            }}
          >
            <Stack
              direction="row"
              gap="4px"
              justifyContent="center"
              alignItems="center"
            >
              {/* <InputControl
                control={control}
                label="Data Expedição"
                name="dtExpedicao"
                type="date"
              /> */}
            </Stack>
          </Grid>
          <Grid
            size={{
              lg: 2,
              md: 2,
              xs: 2,
            }}
          >
            <Stack
              direction="row"
              gap="4px"
              justifyContent="center"
              alignItems="center"
            >
              {/* <InputControl
                control={control}
                label="Data Entrega"
                name="dtEntrega"
                disabled={!programarEntrega}
                endButton={
                  programarEntrega
                    ? {
                      color: "primary",
                      icon: <GrSchedule />,
                      onClick: handleScheduleDelivery,
                      tooltip: "Agendar",
                    }
                    : null
                }
              /> */}
            </Stack>
          </Grid>
          <Grid
            size={{
              lg: 2,
              md: 2,
              xs: 2,
            }}
          >
            <Stack
              direction="row"
              gap="4px"
              justifyContent="center"
              alignItems="center"
            >
              {/* <SelectControl
                control={control}
                label="Período"
                name="periodo"
                options={pediodosEntrega}
              /> */}
            </Stack>
          </Grid>
          <Grid
            size={{
              lg: 2,
              md: 2,
              xs: 2,
            }}
          >
            <Stack
              direction="row"
              gap="4px"
              justifyContent="center"
              alignItems="center"
            >
              {/* <SelectControl
                control={control}
                label="Prazo"
                name="prazo"
                options={prazosEntrega}
              /> */}
            </Stack>
          </Grid>
        </Grid>
      </Card>
    );
  }

  function renderInformacoesLaudo() {
    return (
      <Card>
        <Grid container spacing="14px">
          <Grid
            size={{
              lg: 3,
              md: 3,
              xs: 3,
            }}
          >
            <Stack justifyContent="center" height="44px">
              {/* <CheckboxControl control={control} label="Laudo" name="laudo" /> */}
            </Stack>
          </Grid>
          <Grid
            size={{
              lg: 3,
              md: 3,
              xs: 3,
            }}
          >
            <Stack justifyContent="center" height="44px">
              {/* <CheckboxControl
                control={control}
                label="Termômetro"
                name="termometro"
              /> */}
            </Stack>
          </Grid>
          <Grid
            size={{
              lg: 3,
              md: 3,
              xs: 3,
            }}
          >
            <Stack justifyContent="center" height="44px">
              {/* <CheckboxControl
                control={control}
                label="Caixas Carimbadas"
                name="cxsCarimbadas"
              /> */}
            </Stack>
          </Grid>
          <Grid
            size={{
              lg: 3,
              md: 3,
              xs: 3,
            }}
          >
            <Stack justifyContent="center" height="44px">
              {/* <CheckboxControl
                control={control}
                label="Caixa Retornável"
                name="cxRetornavel"
              /> */}
            </Stack>
          </Grid>
        </Grid>
      </Card>
    );
  }

  function renderObservacoes() {
    return (
      <Card>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
          container
          spacing="14px"
          direction={"row"}
        >
          <Stack flexGrow={1}>
            <InputControl
              control={control}
              name={"observacoesInternas" as never}
              label="Observações Internas"
              multiline
              rows={4}
            />
          </Stack>
          <Stack flexGrow={1}>
            <InputControl
              control={control}
              name={"observacoesNotaFiscal" as never}
              label="Observações da nota fiscal"
              multiline
              rows={4}
            />
          </Stack>
          <Stack flexGrow={1}>
            <InputControl
              control={control}
              name={"observacoesEtiqueta" as never}
              label="Observação da Etiqueta"
              multiline
              rows={4}
            />
          </Stack>
        </Grid>
      </Card>
    );
  }

  function renderDadosFrete() {
    return (
      <Card>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 6,
          }}
          container
          spacing="14px"
          direction={"row"}
          alignItems={"center"}
        >
          <Stack flexGrow={1}>
            <CheckboxControl
              control={control}
              name={"informarFrete" as never}
              label="Informar frete ?"
            />
          </Stack>
          <Stack flexGrow={1}>
            <InputNumberControl
              control={control}
              name={"qtdItens" as never}
              label="Qtd. Itens"
            />
          </Stack>
          <Stack flexGrow={1}>
            <InputMoneyControl
              control={control}
              name={"vlrItensBruto" as never}
              label="Vlr. Itens Bruto"
            />
          </Stack>
          <Stack flexGrow={1}>
            <InputMoneyControl
              control={control}
              name={"vlrItens" as never}
              label="Vlr. Itens"
            />
          </Stack>
          <Stack flexGrow={1}>
            <InputMoneyControl
              control={control}
              name={"vlrTotal" as never}
              label="Total"
            />
          </Stack>
          <Stack flexGrow={1}>
            <InputMoneyControl
              control={control}
              name={"vlrTotalComImposto" as never}
              label="Vlr. Total com Imposto"
            />
          </Stack>
          <Stack flexGrow={1}>
            <InputMoneyControl
              control={control}
              name={"totalDescontoBoleto" as never}
              label="Total desconto boleto"
            />
          </Stack>
          <Stack flexGrow={1}>
            <InputMoneyControl
              control={control}
              name={"totalDescontoNF" as never}
              label="Total"
            />
          </Stack>
          <Stack flexGrow={1}>
            <InputMoneyControl
              control={control}
              name={"descontoNF" as never}
              label="Desconto NF"
            />
          </Stack>
          <Stack flexGrow={1}>
            <InputMoneyControl
              control={control}
              name={"totalDescontoRepasse" as never}
              label="Total Desconto Repasse"
            />
          </Stack>
          <Stack flexGrow={1}>
            <Button variant="outlined" color="primary">
              Margem Ponderada
            </Button>
          </Stack>
        </Grid>
      </Card>
    );
  }

  return (
    <>
      <Stack direction="column" flexGrow={1} gap={"14px"}>
        <SubHeader
          actions={renderActions}
          goToBackLabel="Voltar"
          goToBackHref="/pedido-venda"
          routerLink={RouterLink}
        />
        {renderInformacoesPedido()}
        {renderInformacoesCliente()}
        {renderInformacoesRepresentante()}
        {renderInformacoesItem()}
        {renderInformacoesLaudo()}
        {/* {renderGrid()} */}

        {renderDadosFrete()}
        {renderObservacoes()}
      </Stack>


      <ModalFollowUp
        pedido={pedidoFollowUp}
        onClose={() => {
          openPedidoFollowUp([0, ""]);
        }}
      />;
        <ModalCancelarPedido
          pedido={pedidoCancelamento}
          onClose={(saved: boolean) => {
            openPedidoCancelamento(0);
            if (saved) {
              // TODO reload
            }
          }}
        />;
    </>
  );
}
